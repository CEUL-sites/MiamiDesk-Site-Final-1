import type { Handler, HandlerEvent } from "@netlify/functions";
import { corsHeaders, isForbiddenOrigin, rateLimit } from "./_shared/requestGuard";
import { connectBlobs } from "./_shared/connectBlobs";
import { assessLeadSpam, storeQuarantine } from "./_shared/leadSpam";
import { clientIp, loadIpDay, loadSession, saveIpDay, saveSession, turnstileEnabled, verifyTurnstile } from "./_shared/aiDeskQuota";
import { IP_DAILY_SESSIONS, newSessionId, sessionSecret, signSession, turnsLeft, verifySession } from "./_shared/aiDeskQuotaModel";

// Registration with Carlos's AI assistant.
//
// Visitors may register first, without asking anything, or register after
// FREE_TURNS questions to keep asking. This endpoint screens the registration
// and unlocks more questions; the lead itself is delivered by the browser down
// the normal two paths (Netlify Forms "ai-desk-registration" + lead-notify),
// which screen and de-duplicate it.
//
//   - drop       → 400, nothing unlocked
//   - quarantine → the whole registration, property included, is held for
//                  Carlos's daily digest; no more questions are unlocked
//   - ok         → session.registered = true
//
// A visitor with no chat session yet gets one here, under the same daily limit
// per connection and the same human check as a first question. When that limit
// is reached the registration is still accepted: only the extra questions are
// not unlocked.

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[a-z]{2,}$/i;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** What a held registration keeps for the digest. Same names as the lead pipeline. */
const REGISTRATION_FIELDS = [
  "interest", "propertyAddress", "city", "country", "propertyRegion", "timeline", "submitterType", "clientNeed",
  "clientLocation", "preferredContact", "listingUrl", "message", "pagePath", "sourcePage", "language", "messagingConsent",
];
const registrationFields = (body: Record<string, unknown>) =>
  Object.fromEntries(REGISTRATION_FIELDS.map((key) => [key, str(body[key], key === "message" ? 3000 : 500)]).filter(([, value]) => value));

export const handler: Handler = async (event: HandlerEvent) => {
  const headers = corsHeaders(event);
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers, body: "" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  if (isForbiddenOrigin(event)) return { statusCode: 403, headers, body: JSON.stringify({ error: "Forbidden origin." }) };

  const retryAfter = rateLimit(event, "ai-desk-register", 5, 600_000);
  if (retryAfter !== null) {
    return { statusCode: 429, headers: { ...headers, "Retry-After": String(retryAfter) }, body: JSON.stringify({ error: "Too many attempts. Please wait a moment." }) };
  }

  const secret = sessionSecret(process.env);
  if (!secret) return { statusCode: 500, headers, body: JSON.stringify({ error: "Not configured." }) };

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid request." }) };
  }

  const name = str(body.name, 120);
  const email = str(body.email, 254);
  const phone = str(body.phone, 40);
  if (name.length < 2 || (!email && !phone) || (email && !EMAIL_RE.test(email))) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Please enter your name and a valid email or phone number.", field: true }) };
  }

  connectBlobs(event);
  const spam = assessLeadSpam({
    name,
    email,
    phone,
    botField: str(body.botField, 200),
    formRenderedAt: str(body.formRenderedAt, 20),
    propertyAddress: str(body.propertyAddress, 200),
    userAgent: event.headers["user-agent"] ?? "",
    timestampExpected: true,
  });
  if (spam.verdict === "drop") {
    console.log("ai-desk-register: dropped", { reasons: spam.reasons });
    return { statusCode: 400, headers, body: JSON.stringify({ error: "We could not verify this submission." }) };
  }
  if (spam.verdict === "quarantine") {
    console.log("ai-desk-register: quarantined", { reasons: spam.reasons });
    await storeQuarantine("ai-desk-register", { ...registrationFields(body), name, email, phone }, spam);
    return { statusCode: 200, headers, body: JSON.stringify({ unlocked: false, handoff: true }) };
  }

  const now = Date.now();
  const verified = verifySession(secret, body.sessionToken, now);
  const existing = verified ? await loadSession(verified.sid) : null;
  if (verified && existing) {
    existing.registered = true;
    await saveSession(verified.sid, existing);
    return { statusCode: 200, headers, body: JSON.stringify({ unlocked: true, turnsLeft: turnsLeft(existing) }) };
  }

  const ip = clientIp(event);
  const ipDay = await loadIpDay(secret, ip, now);
  const human = !turnstileEnabled() || (await verifyTurnstile(body.turnstileToken, ip));
  if (ipDay.rec.sessions >= IP_DAILY_SESSIONS || !human) {
    return { statusCode: 200, headers, body: JSON.stringify({ unlocked: false }) };
  }
  const sid = newSessionId();
  const session = { turns: 0, registered: true, createdAt: now };
  ipDay.rec.sessions += 1;
  await Promise.all([saveSession(sid, session), saveIpDay(ipDay.key, ipDay.rec)]);
  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ unlocked: true, turnsLeft: turnsLeft(session), sessionToken: signSession(secret, sid, now) }),
  };
};
