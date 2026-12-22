// The chat shows Carlos's photograph, so a reply may never read as if he wrote it
// or were there. "Carlos’s ..." and "Carlos Uzcategui’s ..." are left alone.
const AS_CARLOS = "Carlos\\b(?:\\s+Uzc[aá]tegui\\b)?(?!\\s+Uzc[aá]tegui|['’])(?:,\\s*(?:realtor|your|an?|the|florida|su|tu|un|el|agente|asesor)\\b[^.!?\\n]*)?";
const PRESENT_EN = "(?:(?:currently|now|right here)\\s+)?(?:typing|writing to you|online|available(?: right)? now|here now|reading (?:this|along))(?:\\s+(?:right )?now)?";
const PRESENT_ES = "(?:ahora\\s+)?(?:escribiendo|escribiéndole|en línea|conectado(?!\\s+(?:con|a)\\b)|disponible ahora|leyendo(?: esto)?)(?:\\s+ahora(?: mismo)?)?";

const RESTRICTED_PATTERNS: Array<{ pattern: RegExp; replacement: string }> = [
  { pattern: new RegExp(`\\b(I am|I['’]m|this is)\\s+${AS_CARLOS}`, "gi"), replacement: "$1 Carlos’s AI assistant" },
  { pattern: new RegExp(`\\bmy name is\\s+${AS_CARLOS}`, "gi"), replacement: "I am Carlos’s AI assistant" },
  { pattern: new RegExp(`\\b(soy)\\s+${AS_CARLOS}`, "gi"), replacement: "$1 el asistente de IA de Carlos" },
  { pattern: new RegExp(`\\b(?:me llamo|mi nombre es|le habla)\\s+${AS_CARLOS}`, "gi"), replacement: "Soy el asistente de IA de Carlos" },
  { pattern: new RegExp(`\\bCarlos is\\s+${PRESENT_EN}(?![\\p{L}])`, "giu"), replacement: "Carlos will follow up" },
  { pattern: new RegExp(`\\bCarlos está\\s+${PRESENT_ES}(?![\\p{L}])`, "giu"), replacement: "Carlos le dará seguimiento" },
  {
    pattern: /\b(this is legal advice|as legal advice|you should sue|you should file a lawsuit)\b/gi,
    replacement: "This is general information only and should be reviewed with a qualified attorney",
  },
  {
    pattern: /\b(this is tax advice|you will pay exactly|your tax will be)\b/gi,
    replacement: "A qualified tax professional should review the tax result",
  },
  {
    pattern: /\b(guaranteed return|guaranteed roi|risk-free|safe investment|guaranteed appreciation|guaranteed rental income)\b/gi,
    replacement: "investment outcome that requires independent due diligence",
  },
  {
    pattern: /\b(your home is worth exactly|guaranteed value|this is an appraisal|you should list at|will sell for)\b/gi,
    replacement: "Carlos can review MLS context before any pricing recommendation",
  },
  {
    pattern: /\b(guaranteed commission|referral fee is guaranteed|commission will be)\b/gi,
    replacement: "referral or compensation terms require a written agreement",
  },
  {
    pattern: /\b(good for venezuelans|family neighborhood|young professionals|safe area for women|mostly\s+[a-z]+\s+people)\b/gi,
    replacement: "area details should be evaluated through property features, budget, commute, amenities, and independent third-party sources",
  },
  {
    pattern: /\b(#\s?1|number one|top producer|best agent|top agent|highest[- ]rated agent)\b/gi,
    replacement: "an experienced Florida-licensed listing agent",
  },
  {
    pattern: /\b(from day one|on day one|within 24 hours|within \d+ hours|same[- ]day|instant(?:ly)?)\b/gi,
    replacement: "as part of the listing process",
  },
  {
    // The association's transaction volume is never attributed in chat (CLAUDE.md rule 1).
    pattern: /\$\s?69(?:[.,]\d+)?\s?(?:b\b|bn\b|billion\b)|\b69(?:[.,]\d+)?\s?(?:billion|mil millones)\b/gi,
    replacement: "the association network's scale",
  },
  {
    // Carlos's license number is fixed. The model has been seen to alter a
    // digit ("SL705571"); any SL-number that is not SL705771 is corrected.
    pattern: /\bSL\s?-?\s?(?!705771\b)\d{6,7}\b/gi,
    replacement: "SL705771",
  },
  {
    // One phone and WhatsApp number everywhere. Older site pages still show this
    // Spanish line, so the model may quote it. Only this line: a visitor's own
    // Spanish number must be read back to them unchanged.
    pattern: /(?:(?:\+|\b00)\s?34[\s.()-]*|\b)6[\s.()-]*4[\s.()-]*6[\s.()-]*8[\s.()-]*5[\s.()-]*3[\s.()-]*0[\s.()-]*7[\s.()-]*8\b/g,
    replacement: "+1 954-865-6622",
  },
  {
    pattern: /\bRealtor\s?\(R\)/gi,
    replacement: "Realtor®",
  },
  {
    // Banned vocabulary (CLAUDE.md rule 5), EN + ES. Removed rather than swapped
    // so no new claim is introduced; whitespace is collapsed afterwards.
    pattern: /\b(?:stunning|amazing|world-class|rare gem|dream(?:s|y)?)\s*|\s*\bde (?:sus|tus) sueños\b|\b(?:increíble|increíbles|soñada|soñado)\s*/gi,
    replacement: "",
  },
  {
    pattern: /\bpassionate\b/gi,
    replacement: "committed",
  },
  {
    pattern: /\bexcited\b/gi,
    replacement: "glad",
  },
  {
    pattern: /\bbest\b(?! practices?)/gi,
    replacement: "most suitable",
  },
  // Spanish "mejor" as a superlative, matched as a phrase to keep gender/number.
  { pattern: /\bel mejor\b/gi, replacement: "el más adecuado" },
  { pattern: /\bla mejor\b/gi, replacement: "la más adecuada" },
  { pattern: /\blos mejores\b/gi, replacement: "los más adecuados" },
  { pattern: /\blas mejores\b/gi, replacement: "las más adecuadas" },
];

/** Exclamation marks are banned in all public copy, including chat. */
const stripExclamations = (s: string) => s.replace(/¡/g, "").replace(/!+/g, ".").replace(/\.{2,}/g, ".");
/** Strip markdown headings and excessive blank lines so chat replies stay clean. */
const normalizeStructure = (s: string) =>
  s
    .replace(/\r\n?/g, "\n")
    .replace(/^[ \t]*#{1,6}[ \t]+/gm, "")
    .replace(/\n{3,}/g, "\n\n");
const tidy = (s: string) => s.replace(/[ \t]{2,}/g, " ").replace(/ +([.,;:])/g, "$1").replace(/[,;:]+\./g, ".");

export const guardAiDeskResponse = (text: string) => {
  let guarded = text;
  for (const { pattern, replacement } of RESTRICTED_PATTERNS) {
    guarded = guarded.replace(pattern, replacement);
  }
  return tidy(stripExclamations(normalizeStructure(guarded))).trim();
};
