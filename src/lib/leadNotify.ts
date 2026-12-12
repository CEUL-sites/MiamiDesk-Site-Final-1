// ──────────────────────────────────────────────────────────────────────────
// Direct backup lead alert.
//
// Every form POSTs to Netlify Forms, which asynchronously fires the
// submission-created function to alert Carlos (Sheets + email + WhatsApp).
// That async hop can be lost: Netlify may spam-file a submission, and the
// function only runs for "verified" submissions. To guarantee a lead is never
// lost, the forms ALSO call the lead-notify function directly with this helper.
//
// The two paths de-duplicate server-side (see netlify/functions/_shared/
// leadDedup.ts), so Carlos is alerted once when both succeed.
//
// `keepalive` lets the request complete even though most forms redirect to a
// /thanks page immediately after submitting.
// ──────────────────────────────────────────────────────────────────────────

export interface DirectLead {
  name?: string;
  email?: string;
  phone?: string;
  propertyAddress?: string;
  city?: string;
  timeline?: string;
  message?: string;
  sourcePage?: string;
  leadSource?: string;
  desk?: string;
  /**
   * The Netlify `form-name`, passed explicitly rather than inferred from
   * `sourcePage`. The two are NOT interchangeable: sourcePage carries the page
   * ("hero-en", "sell-brickell", "referral-intake-es") while form-name
   * identifies the form. Lead triage scores intent off the form, so sending it
   * verbatim is what keeps this backup path scoring a lead identically to the
   * Netlify Forms path — whichever one wins the dedup race.
   * See netlify/functions/_shared/leadScore.ts.
   */
  formName?: string;
  /** Scoring signals. Optional — only the forms that collect them send them. */
  valueBand?: string;
  occupancy?: string;
  /** Google Places id, set only when the address came from autocomplete. */
  placeId?: string;
  /** "yes" when the lead opted into WhatsApp/SMS follow-up. */
  messagingConsent?: string;
  /**
   * Structured answers the HubSpot sync needs when Netlify spam-files the full
   * submission (client referral details, who is submitting, inventory). Not used
   * in alerts. Send only what the Netlify Forms path also sends.
   */
  crmFields?: Record<string, string>;
  /** Honeypot value + form-render timestamp — see requestGuard spam check in lead-notify.ts. */
  botField?: string;
  formRenderedAt?: string;
}

/**
 * Backup alert. Never throws and never rejects: resolves `true` when
 * lead-notify accepted the lead, `false` on any failure. Callers that only
 * need fire-and-forget can ignore the result.
 */
export function notifyLeadDirect(lead: DirectLead, onAccepted?: () => void): Promise<boolean> {
  try {
    return fetch("/.netlify/functions/lead-notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
    }).then(async (res) => {
      if (!res.ok) return false;
      // Spam handling deliberately returns a generic 200. Only a positive
      // receipt can count as a conversion. Keep delivery independent of analytics.
      if (onAccepted) {
        try {
          const receipt = await res.json();
          if (receipt.accepted === true) onAccepted();
        } catch {
          // A missing receipt or analytics error must not prompt a duplicate POST.
        }
      }
      return true;
    }, () => false);
  } catch {
    return Promise.resolve(false);
  }
}

/**
 * Submit a lead down BOTH paths independently.
 *
 * The backup is started first, before the Netlify Forms POST, so a failing,
 * timing-out or aborted primary POST can no longer take the backup down with
 * it — that coupling is exactly the failure the redundancy exists to survive.
 * Resolves when either path accepted the lead; rejects with the primary error
 * only when both failed. Server-side dedup (leadDedup + the delayed HubSpot
 * copy keyed on form, contact and formRenderedAt) absorbs the duplicate when
 * both succeed. `npm run verify:lead-backup` guards this contract.
 */
export async function submitWithBackup(
  primary: () => Promise<Response>,
  lead: DirectLead,
  onAccepted?: () => void,
): Promise<void> {
  const backup = notifyLeadDirect(lead, onAccepted);
  let primaryError: unknown;
  try {
    const res = await primary();
    if (res.ok) return;
    primaryError = new Error(String(res.status));
  } catch (err) {
    primaryError = err;
  }
  if (await backup) return;
  throw primaryError;
}
