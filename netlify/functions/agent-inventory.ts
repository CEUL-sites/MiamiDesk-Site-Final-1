import type { Handler } from "@netlify/functions";

// No verified agent session provider or approved partner store is connected.
// Never trust browser role claims, a form receipt or a supplied license number.
// The isolated local simulator is a separate process, not a bypass in this handler.
export const handler: Handler = async () => ({
  statusCode: 403,
  headers: { "Content-Type": "application/json", "Cache-Control":"private, no-store" },
  body: JSON.stringify({error:"verified_agent_required"}),
});
