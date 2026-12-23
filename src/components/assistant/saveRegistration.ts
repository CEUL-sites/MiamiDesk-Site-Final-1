// Sends one registration to the lead pipeline and reports honestly whether it
// arrived. Order of operations:
//   1. ai-desk-register: the server screens the details and, when they are
//      clean, unlocks more questions for this session.
//   2. The standard two paths every website form uses (Netlify Forms plus
//      lead-notify), which reach HubSpot, the Sheet and Carlos's email once.
// A held submission stays on the server for Carlos's daily digest with the
// whole registration, so it is not sent again.

import { getAttribution, getLeadSource } from "../../lib/attribution";
import { submitWithBackup } from "../../lib/leadNotify";

export const FORM_NAME = "ai-desk-registration";
const REGISTER_TIMEOUT_MS = 12_000;

export interface SaveContext {
  sessionToken: string | null;
  turnstileToken?: string | null;
  /** When the registration started; identifies it on both paths. */
  renderedAt: number;
  botField: string;
}

export interface SaveResult {
  status: "saved" | "rejected" | "failed";
  unlocked: boolean;
  turnsLeft: number | null;
  sessionToken: string | null;
}

export async function saveRegistration(record: Record<string, string>, ctx: SaveContext): Promise<SaveResult> {
  const formRenderedAt = String(ctx.renderedAt);
  let data: Record<string, unknown> = {};
  let rejected = false;
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), REGISTER_TIMEOUT_MS);
  try {
    const res = await fetch("/.netlify/functions/ai-desk-register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...record,
        sessionToken: ctx.sessionToken,
        turnstileToken: ctx.turnstileToken ?? undefined,
        botField: ctx.botField,
        formRenderedAt,
      }),
      signal: abort.signal,
    });
    data = await res.json().catch(() => ({}));
    rejected = res.status === 400 && data.expired !== true;
  } catch {
    /* The unlock call failed. The registration itself is still delivered below. */
  } finally {
    clearTimeout(timer);
  }

  const result = (status: SaveResult["status"]): SaveResult => ({
    status,
    unlocked: data.unlocked === true,
    turnsLeft: typeof data.turnsLeft === "number" ? data.turnsLeft : null,
    sessionToken: typeof data.sessionToken === "string" ? data.sessionToken : null,
  });
  if (rejected) return result("rejected");
  if (data.handoff === true) return result("saved");

  const attribution = getAttribution();
  const { name, email, phone, propertyAddress, city, timeline, message, sourcePage, messagingConsent, ...structured } = record;
  try {
    await submitWithBackup(
      () =>
        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ "form-name": FORM_NAME, "bot-field": ctx.botField, formRenderedAt, ...record, ...attribution }).toString(),
        }),
      {
        name, email, phone, propertyAddress, city, timeline, message, sourcePage, messagingConsent,
        formName: FORM_NAME,
        leadSource: getLeadSource(),
        crmFields: { ...structured, landingPage: attribution.landing_page ?? "" },
        botField: ctx.botField,
        formRenderedAt,
      },
    );
    return result("saved");
  } catch {
    return result("failed");
  }
}
