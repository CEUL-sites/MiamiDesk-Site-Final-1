import type { Handler, HandlerEvent } from "@netlify/functions";
import { GoogleGenAI } from "@google/genai";
import { classifyAiDeskIntent, type DeskMessage } from "./_shared/aiDeskIntentRouter";
import { getBridgeMlsContextForAi } from "./_shared/bridgeMlsForAi";
import { buildAiDeskSystemInstruction, HANDOFF_SIGNAL } from "./_shared/aiDeskSystemPrompt";
import { formatLeadCaptureSummary } from "./_shared/leadCaptureFormatter";
import { guardAiDeskResponse } from "./_shared/aiDeskResponseGuardrails";
import { keepSuppliedFigures } from "./_shared/aiDeskFigureCheck";
import { buildKnowledgeContext } from "./_shared/aiDeskKnowledge";
import {
  classifyGeminiError,
  geminiModels,
  resolveVertexAiConfig,
  supportsThinkingBudget,
  vertexModels,
  type GeminiErrorCode,
} from "./_shared/aiDeskGemini";
import { corsHeaders, isForbiddenOrigin, rateLimit } from "./_shared/requestGuard";
import { deliverChatHandoffLead } from "./_shared/aiDeskHandoffLead";
import { isSpainMarketRoute } from "../../src/constants";
import { connectBlobs } from "./_shared/connectBlobs";
import {
  clientIp,
  loadGlobalDay,
  loadIpDay,
  loadSession,
  saveGlobalDay,
  saveIpDay,
  saveSession,
  turnstileEnabled,
  verifyTurnstile,
} from "./_shared/aiDeskQuota";
import {
  IP_DAILY_SESSIONS,
  decideTurn,
  messagesWithinLimits,
  newSessionId,
  parseGlobalCap,
  sessionSecret,
  signSession,
  turnsLeft,
  verifySession,
  type SessionRecord,
} from "./_shared/aiDeskQuotaModel";

const GEMINI_API_KEY = (process.env.GEMINI_API_KEY ?? process.env.Gemini_API_Key ?? "").trim();
const VERTEX_CONFIG = resolveVertexAiConfig(process.env);
const ACTIVE_MODELS = VERTEX_CONFIG ? vertexModels(process.env) : geminiModels(process.env);
const EMPTY_REPLY_EN =
  "I was unable to generate a response. Please contact Carlos directly at contact@carlosre.com or via WhatsApp at +1 954-865-6622.";
const EMPTY_REPLY_ES =
  "No pude generar una respuesta. Puede contactar con Carlos directamente en contact@carlosre.com o por WhatsApp al +1 954-865-6622.";
/** Time limits for the model call(s), kept well under the 30s gateway timeout. */
const PER_CALL_MS = 9_000;
const TOTAL_BUDGET_MS = 18_000;

/** A quota gate: no model call; the browser renders the matching panel. */
function gateResponse(
  headers: Record<string, string>,
  gate: string,
  sessionToken: string | null,
  session: SessionRecord | null,
) {
  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      gate,
      sessionToken,
      turnsLeft: session ? turnsLeft(session) : 0,
      registered: session?.registered ?? false,
    }),
  };
}

export const handler: Handler = async (event: HandlerEvent) => {
  console.log("[ai-desk] Function invoked");
  const jsonHeaders = corsHeaders(event);

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: jsonHeaders, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: jsonHeaders, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  if (isForbiddenOrigin(event)) {
    return { statusCode: 403, headers: jsonHeaders, body: JSON.stringify({ error: "Forbidden origin." }) };
  }

  const retryAfter = rateLimit(event, "ai-desk", 10, 60_000) ?? rateLimit(event, "ai-desk-h", 60, 3_600_000);
  if (retryAfter !== null) {
    return {
      statusCode: 429,
      headers: { ...jsonHeaders, "Retry-After": String(retryAfter) },
      body: JSON.stringify({ error: "Too many requests. Please wait a moment and try again." }),
    };
  }

  if (!VERTEX_CONFIG && !GEMINI_API_KEY) {
    console.error("[ai-desk] Gemini/Vertex credentials are not configured");
    return {
      statusCode: 500,
      headers: jsonHeaders,
      body: JSON.stringify({ error: "AI desk is not configured. Contact contact@carlosre.com directly." }),
    };
  }

  const secret = sessionSecret(process.env);
  if (!secret) {
    return { statusCode: 500, headers: jsonHeaders, body: JSON.stringify({ error: "AI desk is not configured." }) };
  }

  let messages: DeskMessage[];
  let sessionToken: unknown;
  let turnstileToken: unknown;
  let pagePath: string | undefined;
  try {
    const parsed = JSON.parse(event.body || "{}");
    // Cost cap: refuse oversized conversations rather than forwarding them to Gemini.
    if (!messagesWithinLimits(parsed.messages)) throw new Error("oversized");
    if (parsed.messages[parsed.messages.length - 1].role !== "user") throw new Error("no question");
    messages = parsed.messages as DeskMessage[];
    sessionToken = parsed.sessionToken;
    turnstileToken = parsed.turnstileToken;
    pagePath = typeof parsed.pagePath === "string" ? parsed.pagePath : undefined;
  } catch {
    return { statusCode: 400, headers: jsonHeaders, body: JSON.stringify({ error: "Message too long or invalid." }) };
  }

  // ── Server-enforced quota (see _shared/aiDeskQuotaModel.ts) ─────────────
  connectBlobs(event);
  const ip = clientIp(event);
  const ipDay = await loadIpDay(secret, ip);
  const now = Date.now();
  let sid: string;
  let session: SessionRecord | null = null;
  const verified = verifySession(secret, sessionToken, now);
  if (verified) {
    sid = verified.sid;
    session = await loadSession(sid);
  } else {
    sid = newSessionId();
  }
  if (!session) {
    // New conversation: bounded per IP per day, and Turnstile-checked when enabled.
    if (ipDay.rec.sessions >= IP_DAILY_SESSIONS) {
      return gateResponse(jsonHeaders, "ip_daily", null, null);
    }
    if (turnstileEnabled() && !(await verifyTurnstile(turnstileToken, ip))) {
      return { statusCode: 403, headers: jsonHeaders, body: JSON.stringify({ error: "Verification failed. Please reload the page and try again.", verification: true }) };
    }
    session = { turns: 0, registered: false, createdAt: now };
    ipDay.rec.sessions += 1;
  }
  const token = signSession(secret, sid, verified?.iat ?? now);
  const globalDay = await loadGlobalDay(now);
  const decision = decideTurn({
    session,
    ipTurnsToday: ipDay.rec.turns,
    globalTurnsToday: globalDay.rec.turns,
    globalCap: parseGlobalCap(process.env.AI_DESK_DAILY_CAP),
  });
  if ("gate" in decision) {
    await Promise.all([saveSession(sid, session), saveIpDay(ipDay.key, ipDay.rec)]);
    return gateResponse(jsonHeaders, decision.gate, token, session);
  }
  // Count the question before calling the model, so a failed or aborted
  // request still spends quota (a bot cannot retry its way past the cap).
  session.turns += 1;
  ipDay.rec.turns += 1;
  globalDay.rec.turns += 1;
  await Promise.all([saveSession(sid, session), saveIpDay(ipDay.key, ipDay.rec), saveGlobalDay(globalDay.key, globalDay.rec)]);
  const turnCount = session.turns;

  const intent = classifyAiDeskIntent(messages, pagePath);
  console.log(`[ai-desk] Visitor type detected: ${intent.visitorType}`);
  console.log(`[ai-desk] MLS need detected: ${intent.mlsNeed}`);
  console.log(`[ai-desk] Turn count: ${turnCount}`);

  const mlsContext = await getBridgeMlsContextForAi(intent);
  if (mlsContext.used) {
    console.log(`[ai-desk] AI MLS lookup used: ${mlsContext.available ? "available" : "unavailable"}`);
  }

  const leadSummary = formatLeadCaptureSummary(intent, mlsContext);
  const systemInstruction = [
    buildAiDeskSystemInstruction(intent, mlsContext, leadSummary, turnCount),
    buildKnowledgeContext(messages, intent.language, pagePath, intent.city),
  ].join("\n\n");

  try {
    const ai = VERTEX_CONFIG
      ? new GoogleGenAI({
          vertexai: true,
          project: VERTEX_CONFIG.project,
          location: VERTEX_CONFIG.location,
          googleAuthOptions: {
            credentials: {
              client_email: VERTEX_CONFIG.clientEmail,
              private_key: VERTEX_CONFIG.privateKey,
            },
          },
        })
      : new GoogleGenAI({ apiKey: GEMINI_API_KEY });

    const contents = messages.map((message) => ({
      role: message.role === "user" ? "user" : "model",
      parts: [{ text: message.content }],
    }));

    // Try each model in order: retry a transient/upstream failure once on the
    // first model, and fall through on per-model quota, unavailability, or transient spikes.
    let result: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
    let lastError: unknown = null;
    const startedAt = Date.now();
    const provider = VERTEX_CONFIG ? "vertex" : "aistudio";
    for (let i = 0; i < ACTIVE_MODELS.length; i++) {
      // Never let retries/fallbacks outlast the platform's request timeout.
      if (i > 0 && Date.now() - startedAt > TOTAL_BUDGET_MS - 2_000) break;
      const model = ACTIVE_MODELS[i];
      const useThinkingBudget = supportsThinkingBudget(model);
      for (let retry = 0; retry < (i === 0 ? 2 : 1); retry++) {
        try {
          console.log(`[ai-desk] Gemini request sent (${provider}:${model})`);
          result = await ai.models.generateContent({
            model,
            contents,
            config: {
              // Hard per-call limit: a stalled call must not hold the visitor
              // until the platform's 30s gateway timeout.
              abortSignal: AbortSignal.timeout(
                Math.max(2_000, Math.min(PER_CALL_MS, TOTAL_BUDGET_MS - (Date.now() - startedAt))),
              ),
              systemInstruction,
              // Homes for sale carry a tax estimate, a county link and a disclaimer, which must fit.
              maxOutputTokens: 450,
              temperature: 0.25,
              ...(useThinkingBudget ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
            },
          });
          break;
        } catch (err) {
          lastError = err;
          const code = classifyGeminiError(err instanceof Error ? err.message : String(err));
          console.error(`[ai-desk] Gemini error (${provider}:${model}): ${code}`);
          if (code === "key_invalid" || code === "key_restricted") throw err;
          if ((code === "transient" || code === "upstream") && i === 0 && retry === 0) {
            await new Promise((r) => setTimeout(r, 400));
            continue;
          }
          break;
        }
      }
      if (result) break;
    }
    if (!result) throw lastError ?? new Error("no model available");
    console.log("[ai-desk] Gemini response received");

    const rawText = result.text ?? result.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

    const handoffReady = rawText.includes(HANDOFF_SIGNAL);
    const cleanedText  = rawText.split(HANDOFF_SIGNAL).join("").trim();
    // An empty reply (blocked, truncated, or a bare handoff token) must never
    // reach the browser: the next request would carry an empty assistant turn,
    // fail validation, and lock the visitor out of the conversation.
    // Only the visitor's own numbers count beside ours: earlier replies come back from the browser and prove nothing.
    const supplied = [systemInstruction, ...messages.filter((message) => message.role === "user").map((message) => message.content)].join("\n");
    const sourcedText = keepSuppliedFigures(cleanedText, supplied);
    const text = guardAiDeskResponse(sourcedText) || (intent.language === "spanish" ? EMPTY_REPLY_ES : EMPTY_REPLY_EN);

    // A registered visitor's lead was already delivered by the registration. An
    // unregistered one who typed contact details goes to HubSpot + email here.
    // leadSaved tells the browser whether it may say the details were received.
    let leadSaved = false;
    if (handoffReady && !session.registered) {
      const delivery = await deliverChatHandoffLead(intent, messages, pagePath, isSpainMarketRoute(pagePath ?? "/"));
      leadSaved = delivery !== "no_contact" && delivery !== "dropped";
      console.log(`[ai-desk] Handoff lead: ${delivery}`);
    }

    return {
      statusCode: 200,
      headers: jsonHeaders,
      body: JSON.stringify({
        response: text,
        visitorType: intent.visitorType,
        mlsContextUsed: mlsContext.used,
        handoffReady,
        leadSaved,
        sessionToken: token,
        turnsLeft: turnsLeft(session),
        registered: session.registered,
      }),
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    const errorCode: GeminiErrorCode = classifyGeminiError(message);
    console.error(`[ai-desk] Gemini error: ${errorCode} — ${message}`);
    return {
      statusCode: 500,
      headers: jsonHeaders,
      body: JSON.stringify({
        error: "The AI desk is temporarily unavailable. Please try again or reach Carlos directly on WhatsApp.",
        // Safe diagnostic category only (no key, no provider text).
        errorCode,
        sessionToken: token,
      }),
    };
  }
};
