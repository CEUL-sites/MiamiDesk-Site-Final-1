// Who the assistant says it is: launcher, window header and page card.
//
// It carries Carlos's photograph, so every one of these says in plain words
// that it is an AI assistant. It never speaks as Carlos and never suggests he
// is online. Kept apart from assistantCopy.ts because every page loads this.

import type { AssistantLang } from "./registrationModel";

/** Carlos's own photograph, cropped square and resized. Not retouched. */
export const ASSISTANT_PHOTO = "/images/ceul-headshot-assistant-v1.webp";

/** The site's compliance line (CLAUDE.md rule 7). */
export { COMPLIANCE_FOOTER } from "../housebot/houseBotModel";

export const IDENTITY = {
  en: {
    launcherTop: "Carlos’s",
    launcherBottom: "AI assistant",
    launcherLabel: "Open Carlos’s AI assistant. Register a property or ask a question.",
    title: "Carlos’s AI assistant",
    subtitle: "Automated. This is not Carlos in person.",
    close: "Close the assistant",
    hide: "Hide the assistant button on this visit",
    disclosure: "AI assistant, not a licensed agent. Answers are general information.",
  },
  es: {
    launcherTop: "Asistente de IA",
    launcherBottom: "de Carlos",
    launcherLabel: "Abrir el asistente de IA de Carlos. Registre una propiedad o haga una pregunta.",
    title: "Asistente de IA de Carlos",
    subtitle: "Automático. No es Carlos en persona.",
    close: "Cerrar el asistente",
    hide: "Ocultar el botón del asistente en esta visita",
    disclosure: "Asistente de IA, no es un agente inmobiliario con licencia. Sus respuestas son información general.",
  },
} as const;

// ── The card on a page (home, Spanish home, contact) ──────────────────────

export const CARD: Record<AssistantLang, { title: string; body: string; register: string; ask: string }> = {
  en: {
    title: "Carlos’s AI assistant",
    body: "Register your property in a few questions, or ask one first. Answers are automated. Every registration goes to Carlos for follow-up.",
    register: "Register my property",
    ask: "Ask a question",
  },
  es: {
    title: "Asistente de IA de Carlos",
    body: "Registre su propiedad en pocas preguntas, o haga una antes. Las respuestas son automáticas. Cada registro llega a Carlos para su seguimiento.",
    register: "Registrar mi propiedad",
    ask: "Hacer una pregunta",
  },
};
