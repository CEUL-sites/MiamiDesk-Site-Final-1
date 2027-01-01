import type { Handler, HandlerEvent } from "@netlify/functions";
import { connectBlobs } from "./_shared/connectBlobs";
import { dedupKey, markAlerted, wasAlerted } from "./_shared/leadDedup";
import { privateMatchAlertKey } from "./_shared/privateMatchAlertKey.mjs";
import { storeDeadLetter } from "./_shared/leadDeadLetter";
import { corsHeaders as buildCorsHeaders, isForbiddenOrigin, rateLimit } from "./_shared/requestGuard";
import { assessLeadSpam, storeQuarantine } from "./_shared/leadSpam";
import { scoreLead, formatLeadEmail, formatLeadEmailSubject } from "./_shared/leadScore";
import { getLeadMarketContext, shouldFetchMarketContext } from "./_shared/leadMarketContext";
import { backupInquiryInput, enqueueBackupLead } from "./_shared/hubspotQueue.mjs";
import { classifyInquiry } from "./_shared/hubspotSync.mjs";

// Synchronous backup notifier. The forms call this directly (keepalive) at the
// same time they POST to Netlify Forms, so a lead is delivered even if Netlify
// drops or spam-files the submission and never fires submission-created.
// Delivers the same three channels as submission-created: Google Sheets, email
// (Resend). WhatsApp is sent only by the post-HubSpot-sync worker. Writes a
// dedup marker on a successful email so submission-created will not duplicate it.
//
// Env vars (Netlify → Site settings → Environment variables):
//   GOOGLE_SHEETS_WEBHOOK_URL — Apps Script web app URL
//   RESEND_API_KEY            — Resend API key for email
const SHEET_WEBHOOK = process.env.GOOGLE_SHEETS_WEBHOOK_URL ?? "";
const RESEND_API_KEY = process.env.RESEND_API_KEY ?? "";
const TO_EMAIL = "contact@carlosre.com";
const FROM_EMAIL = process.env.RESEND_FROM ?? "leads@homesprofessional.com";

interface LeadPayload {
  name?: string;
  licenseeName?: string;
  agentName?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  propertyAddress?: string;
  city?: string;
  timeline?: string;
  message?: string;
  clientSummary?: string;
  registrationPurpose?: string;
  language?: string;
  sourcePage?: string;
  leadSource?: string;
  desk?: string;
  botField?: string;
  formRenderedAt?: string;
  // Lead-triage signals — see _shared/leadScore.ts. formName is the Netlify
  // form-name and is distinct from sourcePage (the page the form sat on).
  formName?: string;
  valueBand?: string;
  occupancy?: string;
  placeId?: string;
  messagingConsent?: string;
  /** Structured answers used only by the HubSpot copy — see enqueueBackupLead. */
  crmFields?: Record<string, string>;
}

interface NormalizedLead {
  name: string;
  email: string;
  phone: string;
  propertyAddress: string;
  city: string;
  timeline: string;
  message: string;
  registrationPurpose: string;
  language: string;
  sourcePage: string;
  leadSource: string;
  desk: string;
  formName: string;
  valueBand: string;
  occupancy: string;
  placeId: string;
  messagingConsent: string;
}

function normalize(p: LeadPayload): NormalizedLead {
  return {
    name: p.name || p.licenseeName || p.agentName || "",
    email: (p.email || "").trim(),
    phone: p.phone || p.whatsapp || "",
    propertyAddress: p.propertyAddress || "",
    city: p.city || "",
    timeline: p.timeline || "",
    message: p.message || p.clientSummary || "",
    registrationPurpose: p.registrationPurpose || "",
    language: p.language || "",
    sourcePage: p.sourcePage || "homesprofessional.com",
    leadSource: p.leadSource || "",
    desk: p.desk || "",
    // Fall back to sourcePage so older cached bundles — which POST without
    // formName — still score on their best available signal instead of
    // dropping to the unknown-form bucket.
    formName: p.formName || p.sourcePage || "",
    valueBand: p.valueBand || "",
    occupancy: p.occupancy || "",
    placeId: p.placeId || "",
    messagingConsent: p.messagingConsent || "",
  };
}

export const handler: Handler = async (event: HandlerEvent) => {
  connectBlobs(event);
  const corsHeaders = buildCorsHeaders(event);

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders, body: "" };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: corsHeaders, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  // This endpoint is publicly reachable by URL (it's a fetch target baked into
  // the client bundle, not a Netlify Forms submission), so unlike the forms
  // themselves it gets none of Netlify's own bot filtering for free. Reject
  // requests spoofing a foreign Origin, throttle by IP, and re-run the same
  // honeypot + submit-time heuristic submission-created.ts applies.
  if (isForbiddenOrigin(event)) {
    return { statusCode: 403, headers: corsHeaders, body: JSON.stringify({ error: "Forbidden origin." }) };
  }

  const retryAfter = rateLimit(event, "lead-notify", 5, 10 * 60_000);
  if (retryAfter !== null) {
    return {
      statusCode: 429,
      headers: { ...corsHeaders, "Retry-After": String(retryAfter) },
      body: JSON.stringify({ error: "Too many requests." }),
    };
  }

  let raw: LeadPayload;
  try {
    raw = JSON.parse(event.body ?? "{}");
  } catch {
    return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  // Same assessment as submission-created, so both racing paths agree.
  // lead-notify is only called by the site's own forms, which always send
  // formRenderedAt — a missing one is a hard fail here, as before.
  // Agency / referral forms pass brokerage name in `propertyAddress` for email
  // display, while submission-created leaves `propertyAddress` blank on those forms.
  const isBrokerageField =
    raw.formName === "agency-partner-intake" ||
    raw.sourcePage === "agency-partner-intake" ||
    raw.formName === "referral-intake" ||
    raw.formName === "referral-intake-es";
  const spam = assessLeadSpam({
    name: raw.name || raw.licenseeName || raw.agentName || "",
    email: raw.email || "",
    phone: raw.phone || raw.whatsapp || "",
    propertyAddress: isBrokerageField ? "" : (raw.propertyAddress || ""),
    botField: raw.botField || "",
    formRenderedAt: raw.formRenderedAt || "",
    userAgent: event.headers["user-agent"] || "",
  });
  if (spam.verdict === "drop" || !Number(raw.formRenderedAt || 0)) {
    console.log("lead-notify: rejected as spam", { reasons: spam.reasons, hasTimestamp: !!raw.formRenderedAt });
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ success: true }) };
  }
  if (spam.verdict === "quarantine") {
    console.log("lead-notify: quarantined", { reasons: spam.reasons });
    await storeQuarantine("lead-notify", { ...raw }, spam);
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ success: true }) };
  }

  const lead = normalize(raw);

  // Need at least one way to reach the lead, otherwise there's nothing to alert.
  if (!lead.email.includes("@") && !lead.phone) {
    return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: "Missing email and phone" }) };
  }

  const inquiry = backupInquiryInput(raw);
  const scored = scoreLead({
    ...lead,
    inquiryCategory: classifyInquiry(inquiry.form || lead.formName, inquiry.fields),
  });
  // P1/P2 only — P3 is nurture-track, so it skips the Bridge lookup entirely.
  // Never blocks: getLeadMarketContext has its own hard timeout + try/catch
  // and resolves to null on anything short of a clean result.
  const marketContext = shouldFetchMarketContext(scored.tier) ? await getLeadMarketContext(lead) : null;
  const timestamp = new Date().toLocaleString("en-US", { timeZone: "America/New_York" });
  const results: Record<string, string> = {};
  const contactKey = dedupKey(lead.email, lead.phone);
  const requestKey = privateMatchAlertKey(inquiry.form || lead.formName, inquiry.fields, raw.formRenderedAt, contactKey);
  const alertKey = requestKey ?? contactKey;

  // ── 0. HubSpot queue ────────────────────────────────────────────────────
  // Netlify fires submission-created only for submissions it does not spam-file,
  // and that was the only route to HubSpot. Queue a delayed copy here; the sync
  // discards it when the full submission also arrived. Never blocks the alert.
  try {
    results.hubspot = (await enqueueBackupLead(raw)).status;
  } catch (err) {
    results.hubspot = "failed";
    console.error("lead-notify: HubSpot backup queue failed:", err instanceof Error ? err.name : "unknown");
  }

  let alerted = false; // true only when Resend accepts an email to Carlos

  // ── 1. Google Sheets via Apps Script webhook ────────────────────────────
  if (requestKey && await wasAlerted(requestKey, "sheets")) {
    results.sheets = "ok";
  } else if (SHEET_WEBHOOK) {
    try {
      const res = await fetch(SHEET_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timestamp,
          // Same column value as submission-created, whichever path wins dedup.
          formType: lead.formName,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          propertyAddress: lead.propertyAddress,
          city: lead.city,
          timeline: lead.timeline,
          message: lead.message,
          sourcePage: lead.sourcePage,
          leadSource: lead.leadSource,
          desk: lead.desk,
          // Priority columns so the sheet can be sorted by what to work first.
          tier: scored.tier,
          score: scored.score,
          via: "lead-notify-backup",
        }),
      });
      results.sheets = res.ok ? "ok" : `error ${res.status}`;
      // Mark the Sheets channel so submission-created doesn't write a 2nd row.
      if (res.ok) await markAlerted(alertKey, "sheets");
    } catch (err) {
      results.sheets = `failed: ${err instanceof Error ? err.message : "unknown"}`;
    }
  } else {
    results.sheets = "not configured";
  }

  // ── 2. Email notification via Resend ────────────────────────────────────
  const alreadyAlerted = !!requestKey && await wasAlerted(requestKey, "alert");
  if (alreadyAlerted) {
    alerted = true;
    results.email = "already delivered";
  } else if (RESEND_API_KEY) {
    const text = formatLeadEmail(lead, scored, {
      timestamp,
      via: "backup notifier (lead-notify)",
    }, marketContext);
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: TO_EMAIL,
          subject: formatLeadEmailSubject(lead, scored),
          text,
        }),
      });
      results.email = res.ok ? "ok" : `error ${res.status}`;
      if (res.ok) alerted = true;
      else console.error("lead-notify Resend error:", res.status, await res.text());
    } catch (err) {
      results.email = `failed: ${err instanceof Error ? err.message : "unknown"}`;
    }
  } else {
    results.email = "not configured";
  }

  // Only suppress the primary path's alert if one actually reached Carlos.
  if (alerted && !alreadyAlerted) {
    await markAlerted(alertKey, "alert");
  }

  // If nothing reached Carlos and the Sheets row wasn't written either, the
  // lead would otherwise only exist in these logs — preserve it.
  if (!alerted && results.sheets !== "ok") {
    await storeDeadLetter("lead-notify", { ...lead, results });
    results.deadLetter = "stored";
  }

  return {
    statusCode: 200,
    headers: corsHeaders,
    body: JSON.stringify({
      success: true,
      accepted: alerted || results.sheets === "ok" || ["queued", "synced"].includes(results.hubspot),
      alerted, tier: scored.tier, score: scored.score, results,
    }),
  };
};

