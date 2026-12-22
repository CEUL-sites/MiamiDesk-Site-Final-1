import { getStore } from "@netlify/blobs";
import { classifyInquiry, eligibleForSellerNurture } from "./_shared/hubspotSync.mjs";
import { enqueueSubmission } from "./_shared/hubspotQueue.mjs";
import { NURTURE_STORE, type NurtureLead } from "./_shared/nurture";
import { dedupKey, wasAlerted, markAlerted } from "./_shared/leadDedup";
import { privateMatchAlertKey } from "./_shared/privateMatchAlertKey.mjs";
import { storeDeadLetter } from "./_shared/leadDeadLetter";
import { scoreLead, formatLeadEmail, formatLeadEmailSubject } from "./_shared/leadScore";
import { assessLeadSpam, storeQuarantine } from "./_shared/leadSpam";
import { getLeadMarketContext, shouldFetchMarketContext } from "./_shared/leadMarketContext";
import { sendServerLeadToGA4 } from "./_shared/ga4Measurement";

// Env var names — set these in Netlify → Site settings → Environment variables.
// GOOGLE_SHEETS_WEBHOOK_URL  — Google Apps Script web app URL (doPost webhook)
// RESEND_API_KEY             — Resend API key for email notifications
// GA4_MEASUREMENT_ID         — GA4 Web Stream Measurement ID (G-XXXXXXXXXX)
// GA4_API_SECRET             — GA4 Measurement Protocol API secret for verified leads
const GOOGLE_SHEETS_WEBHOOK_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL ?? "";
const RESEND_API_KEY = process.env.RESEND_API_KEY ?? "";
const TO_EMAIL = "contact@carlosre.com";
const FROM_EMAIL = process.env.RESEND_FROM ?? "leads@homesprofessional.com";

// Modern functions retain the automatic uncached Blobs endpoint for strong reads.
export default async (request: Request) => {
  try {
    const body = await request.json();
    // Netlify wraps the submission event in { payload: { data: {...}, form_name: "..." } }
    const payload = body.payload || body;
    const fields: Record<string, string> = payload.data || {};

    const formName = payload.form_name || fields["form-name"] || "unknown";
    const timestamp = new Date().toLocaleString("en-US", { timeZone: "America/New_York" });

    // ── Spam screening (shared with lead-notify — see _shared/leadSpam.ts) ──
    // Hard fails (honeypot, sub-1.5s submit) are dropped. Content signals
    // (machine-generated name, non-existent place, invalid phone, Gmail dot
    // trick) quarantine the lead BEFORE it reaches HubSpot, Sheets, the alert
    // email or the nurture drip, so bot-entered victims are never contacted.
    // Quarantined leads are kept in Blobs and listed in the daily digest.
    const spam = assessLeadSpam({
      name: fields.name || fields.licenseeName || fields.agentName || "",
      email: fields.email || "",
      phone: fields.phone || fields.whatsapp || "",
      propertyAddress: fields.propertyAddress || fields.location || "",
      botField: fields["bot-field"] || "",
      formRenderedAt: fields.formRenderedAt || "",
      userAgent: fields.user_agent || "",
      timestampExpected: true,
    });
    if (spam.verdict === "drop") {
      console.log("submission-created: dropped as spam", { formName, reasons: spam.reasons });
      return new Response("OK", { status: 200 });
    }
    if (spam.verdict === "quarantine") {
      console.log("submission-created: quarantined", { formName, reasons: spam.reasons });
      await storeQuarantine("submission-created", { formName, ...fields }, spam);
      return new Response("OK", { status: 200 });
    }

    // Persist complete inquiry before optional notification channels.
    // All registered forms flow through this event; address-only steps are excluded.
    await enqueueSubmission(payload);

    // ── Normalised fields (shared across all forms) ──────────────────────
    const name    = fields.name || fields.licenseeName || fields.agentName || "";
    const email   = fields.email || "";
    const phone   = fields.phone || fields.whatsapp || "";
    // propertyAddress covers seller/LeadForm; targetNeighborhoods covers buyer
    // form; location covers spain-seller and global-desk-listing (an
    // international enquiry gives a city/area, not a street address)
    const propertyAddress = fields.propertyAddress || fields.targetNeighborhoods || fields.location || "";
    const city    = fields.city || fields.country || fields.jurisdiction || fields.location || "";
    // timeline covers seller/buyer; referralType covers referral form
    const timeline = fields.timeline || fields.referralType || "";
    // message covers LeadForm; priorListing covers seller; clientSummary covers referral;
    // valueBand covers seller (secondary fallback)
    // spain-seller carries its context across role/propertyType/valueBand
    // rather than one free-text field — compose them so the alert Carlos gets
    // is actionable instead of blank.
    const spainContext = [fields.role, fields.propertyType, fields.valueBand]
      .filter((v) => v && v.trim() !== "")
      .join(" · ");
    const matchSummary = formName === "global-desk-listing" && /^private_(?:property|portfolio|campaign|exclusive)$/.test(fields.listPath || "") ? fields.description : "";
    const message =
      fields.message || matchSummary || fields.priorListing || fields.clientSummary || spainContext || fields.valueBand || "";

    // ── Lead source attribution (first-touch UTM / referrer) ─────────────
    // Captured client-side on landing and attached to every submission, so
    // Carlos sees which channel & campaign produced each lead.
    const utmSource   = fields.utm_source || "";
    const utmMedium   = fields.utm_medium || "";
    const utmCampaign = fields.utm_campaign || "";
    const landingPage = fields.landing_page || "";
    const leadSource = [
      utmSource || "direct",
      utmMedium,
      utmCampaign,
    ].filter(Boolean).join(" / ") || "direct";

    // ── Form-specific extra fields (sent to Sheets as readable detail block) ──
    // Capture everything the narrow mapping above would otherwise drop.
    const extraParts: string[] = [];
    const SKIP_KEYS = new Set([
      "bot-field", "form-name", "source", "sourcePage", "formRenderedAt",
      // upload id for the optional property photos; photoCount stays in the alert
      "photoBatch",
      // attribution surfaced separately as leadSource — don't duplicate in dump
      "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
      "gclid", "fbclid", "msclkid", "li_fat_id", "landing_page", "first_seen", "referrer",
    ]);
    for (const [k, v] of Object.entries(fields)) {
      if (!SKIP_KEYS.has(k) && v) {
        extraParts.push(`${k}: ${v}`);
      }
    }
    const fullDetails = extraParts.join(" | ");

    // ── Lead triage ──────────────────────────────────────────────────────
    // Built from the same signals the backup notifier sends, so a lead scores
    // identically whichever path wins the dedup race. See _shared/leadScore.ts.
    const scorable = {
      name, email, phone, propertyAddress, city, timeline, message,
      formName,
      sourcePage: fields.sourcePage || formName,
      inquiryCategory: classifyInquiry(formName, fields),
      leadSource,
      valueBand: fields.valueBand || "",
      occupancy: fields.occupancy || "",
      placeId: fields.placeId || "",
      messagingConsent: fields.messagingConsent || "",
      desk: fields.desk || "",
      registrationPurpose: fields.registrationPurpose || "",
      language: fields.language || "",
    };
    const scored = scoreLead(scorable);

    // The synchronous backup notifier (lead-notify) may have already delivered
    // some of these channels. Each channel is deduped independently so that, for
    // example, a backup run that logged to Sheets but failed to email Carlos
    // doesn't block the email here (and never produces a duplicate Sheets row).
    const contactKey = dedupKey(email, phone);
    const alertKey = privateMatchAlertKey(formName, fields, fields.formRenderedAt, contactKey) ?? contactKey;
    let sheetsOk = false;   // true once a Sheets row exists for this lead (this run or the backup)
    let alerted = false;    // true once the email notification was delivered

    // ── 1. Google Sheets via Apps Script webhook ─────────────────────────
    if (await wasAlerted(alertKey, "sheets")) {
      console.log("submission-created: Sheets row already written by backup notifier — skipping", alertKey);
      sheetsOk = true;
    } else if (GOOGLE_SHEETS_WEBHOOK_URL) {
      try {
        const sheetsRes = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            timestamp,
            formType: formName,
            name,
            email,
            phone,
            propertyAddress,
            city,
            timeline,
            message,
            details: fullDetails, // full field dump — nothing is discarded
            sourcePage: formName,
            leadSource,            // channel / medium / campaign
            landingPage,
            // Priority columns so the sheet can be sorted by what to work first.
            tier: scored.tier,
            score: scored.score,
          }),
        });
        if (!sheetsRes.ok) {
          console.error("Google Sheets webhook returned", sheetsRes.status, await sheetsRes.text());
        } else {
          await markAlerted(alertKey, "sheets");
          sheetsOk = true;
        }
      } catch (sheetErr) {
        console.error("Google Sheets error:", sheetErr);
      }
    } else {
      console.error("GOOGLE_SHEETS_WEBHOOK_URL is not set — submission not logged to Sheets.");
    }

    // ── 2. Email backup alert to Carlos (independent of CRM sync) ──────────
    if (await wasAlerted(alertKey, "alert")) {
      console.log("submission-created: Carlos already alerted by backup notifier — skipping email/WhatsApp", alertKey);
      alerted = true;
    } else {
      // P1/P2 only — P3 is nurture-track, so it skips the Bridge lookup
      // entirely. Fetched once and reused for both channels below so Carlos
      // sees identical numbers in the email and the WhatsApp alert. Never
      // blocks: getLeadMarketContext has its own hard timeout + try/catch and
      // resolves to null on anything short of a clean result.
      const marketContext = shouldFetchMarketContext(scored.tier) ? await getLeadMarketContext(scorable) : null;

      // ── 2. Email notification via Resend ──────────────────────────────
      if (RESEND_API_KEY) {
        const emailBody = formatLeadEmail(scorable, scored, {
          timestamp,
          landingPage,
          fullDetails,
        }, marketContext);

        try {
          const resendRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
              from: FROM_EMAIL,
              to: TO_EMAIL,
              subject: formatLeadEmailSubject(scorable, scored),
              text: emailBody,
            }),
          });
          if (!resendRes.ok) {
            console.error("Resend error:", resendRes.status, await resendRes.text());
          } else {
            alerted = true;
          }
        } catch (emailErr) {
          console.error("Email send error:", emailErr);
        }
      } else {
        console.error("RESEND_API_KEY is not set — email notification skipped.");
      }

            // Only mark the email alert channel if an email was accepted, so a
      // total failure here doesn't suppress a later retry.
      if (alerted) await markAlerted(alertKey, "alert");
    }

    // If neither a Sheets row nor an alert to Carlos exists for this lead
    // (this run or the backup notifier), the submission would otherwise only
    // live in these function logs — preserve it so it can be recovered.
    if (!sheetsOk && !alerted && (email.includes("@") || phone)) {
      await storeDeadLetter("submission-created", {
        formName,
        name,
        email,
        phone,
        propertyAddress,
        city,
        timeline,
        message,
      });
    }

    // ── 3. Server-side GA4 Measurement Protocol (verified, spam-screened) ─
    try {
      if (await wasAlerted(alertKey, "ga4")) {
        console.log("submission-created: GA4 MP already sent — skipping", alertKey);
      } else {
        const sourcePage = fields.sourcePage || formName;
        const detectedLanguage =
          fields.language ||
          (/(?:^|-)es(?:-|$)/i.test(sourcePage) ||
          sourcePage.toLowerCase().startsWith("es") ||
          sourcePage.toLowerCase().startsWith("/es")
            ? "es"
            : "en");

        const ga4Result = await sendServerLeadToGA4({
          alertKey,
          formName,
          leadTier: scored.tier,
          leadScore: scored.score,
          inquiryDivision: classifyInquiry(formName, fields),
          language: detectedLanguage,
          sourcePage,
          utmSource,
          utmMedium,
          utmCampaign,
          landingPage,
        });
        if (ga4Result.sent) {
          await markAlerted(alertKey, "ga4");
        }
      }
    } catch (ga4Err) {
      console.error("submission-created: GA4 MP error:", ga4Err);
    }

    // ── 4. Seller nurture enrollment (Netlify Blobs) ─────────────────────
    // First submission wins — a repeat submission never resets a lead's
    // position in the sequence.
    if (process.env.SELLER_NURTURE_ENABLED === "true" && eligibleForSellerNurture(formName, fields) && email.includes("@")) {
      try {
        const store = getStore(NURTURE_STORE);
        const key = email.trim().toLowerCase();
        const existing = await store.get(key, { type: "json" });
        if (!existing) {
          // Detect language at enrollment time. Treat missing as "en".
          // "es" when: sourcePage contains "-es" or starts with "es",
          //            name contains Spanish diacritics/punctuation, or
          //            city/market value names a Spanish-speaking location.
          const sourcePage = fields.sourcePage || "";
          const isSpanish =
            /(?:^|-)es(?:-|$)/i.test(sourcePage) ||
            sourcePage.toLowerCase().startsWith("es") ||
            /[áéíóúüñ¿¡]/i.test(name) ||
            /\b(?:España|Madrid|Marbella|Sur de Florida)\b/i.test(city);
          const language: "en" | "es" = isSpanish ? "es" : "en";

          const lead: NurtureLead = {
            email: key,
            name,
            city,
            timeline,
            formName,
            enrolledAt: new Date().toISOString(),
            stage: 0,
            lastSentAt: null,
            unsubscribed: false,
            language,
          };
          await store.setJSON(key, lead);
        }
      } catch (nurtureErr) {
        console.error("Nurture enrollment error:", nurtureErr);
      }
    }

    return new Response("OK", { status: 200 });
  } catch (err) {
    console.error("submission-created fatal error:", err);
    // Retain the failed delivery as an error rather than report a CRM queue failure as success.
    return new Response("Submission processing failed", { status: 500 });
  }
};

