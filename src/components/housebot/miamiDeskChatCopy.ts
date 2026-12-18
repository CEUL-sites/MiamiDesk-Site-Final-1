// Public copy for the Miami Desk chat window (registration gate, limits,
// progress, history review). Reviewed against CLAUDE.md compliance rules:
// no statistics, no time promises, no superlatives, no exclamation marks.

export type ChatLang = "en" | "es";

export const CHAT_COPY = {
  en: {
    opening: "Hello, I'm the Miami Desk, Carlos's assistant. What can I help you with today?",
    openingHint: "Pick one or type your question.",
    talkToCarlos: "Talk to Carlos",
    whatsapp: "WhatsApp",
    online: "Carlos replies personally",
    finePrintToggle: "Licensing",
    leadNote: "Carlos receives this conversation with your details.",
    backToChat: "Back to the chat",
    placeholderFirst: "Type your question…",
    placeholderNext: "Type a reply…",
    inputLabel: "Ask the Miami Desk a question",
    send: "Send question",
    freeLeft: (n: number) => (n === 1 ? "1 question left before Carlos takes over" : `${n} questions left before Carlos takes over`),
    regLeft: (n: number) => (n === 1 ? "1 question left" : `${n} questions left`),
    footer: "AI intake · Our licensed team responds",
    networkError: "Network error. Please try again or contact us directly.",
    verifyError: "We could not verify this browser. Please reload the page and try again.",
    tooLong: "Please keep your question under 600 characters.",
    // Registration gate
    regTitle: "Connect with Carlos",
    regBody: "Leave your details and Carlos will reply to you personally with a summary of this conversation.",
    name: "Full name",
    email: "Email",
    phone: "Phone / WhatsApp",
    contactHint: "Email or phone is required.",
    interest: "I'm interested in",
    interests: [
      ["selling", "Selling a property"],
      ["buying", "Buying a property"],
      ["investing", "Investing"],
      ["referral", "Agent referral"],
      ["other", "Something else"],
    ] as const,
    consent:
      "Optional: I agree to receive WhatsApp/SMS updates about my inquiry from Carlos Uzcategui, United Realty Group, at this number. Message frequency varies. Msg & data rates may apply. Reply STOP to opt out. Consent is not a condition of service.",
    privacy: "Your details are used to respond to this inquiry and, if you opt in above, to send updates.",
    privacyLink: "Privacy Policy",
    submit: "Send to Carlos",
    submitting: "Sending…",
    unlocked: "Thank you. Carlos will follow up directly. You can continue the conversation below.",
    // History review during registration / limit / handoff
    reviewHistory: (n: number) => (n === 1 ? "Review chat history (1)" : `Review chat history (${n})`),
    returnToForm: "Return to form",
    returnToSummary: "Return to summary",
    returnToOptions: "Return to contact options",
    pendingQuestionNote: "Your last question is saved and ready to send once you continue.",
    // Handoff
    handoffTitle: "Inquiry routed to Carlos",
    handoffBody: "Carlos reviews every inquiry personally. To speak with him now, use WhatsApp or call.",
    handoffWhatsapp: "Continue on WhatsApp",
    handoffCall: "Call",
    // Limits
    dailyTitle: "Today's question limit has been reached",
    dailyBody: "The Miami Desk has reached its question limit for today. Reach Carlos directly on WhatsApp or through the contact form.",
    contactForm: "Contact form",
  },
  es: {
    opening: "Hola, soy el Miami Desk, el asistente de Carlos. ¿En qué le puedo ayudar hoy?",
    openingHint: "Elija una opción o escriba su pregunta.",
    talkToCarlos: "Hablar con Carlos",
    whatsapp: "WhatsApp",
    online: "Carlos responde personalmente",
    finePrintToggle: "Licencia",
    leadNote: "Carlos recibe esta conversación junto con sus datos.",
    backToChat: "Volver al chat",
    placeholderFirst: "Escriba su pregunta…",
    placeholderNext: "Escriba su respuesta…",
    inputLabel: "Haga una pregunta al Miami Desk",
    send: "Enviar pregunta",
    freeLeft: (n: number) => (n === 1 ? "Le queda 1 pregunta antes de pasar con Carlos" : `Le quedan ${n} preguntas antes de pasar con Carlos`),
    regLeft: (n: number) => (n === 1 ? "Le queda 1 pregunta" : `Le quedan ${n} preguntas`),
    footer: "Asistente de IA · Nuestro equipo con licencia responde",
    networkError: "Error de conexión. Inténtelo de nuevo o contáctenos directamente.",
    verifyError: "No pudimos verificar este navegador. Recargue la página e inténtelo de nuevo.",
    tooLong: "Su pregunta debe tener menos de 600 caracteres.",
    regTitle: "Conectar con Carlos",
    regBody: "Deje sus datos y Carlos le responderá personalmente con un resumen de esta conversación.",
    name: "Nombre completo",
    email: "Correo electrónico",
    phone: "Teléfono / WhatsApp",
    contactHint: "Se requiere correo electrónico o teléfono.",
    interest: "Me interesa",
    interests: [
      ["selling", "Vender una propiedad"],
      ["buying", "Comprar una propiedad"],
      ["investing", "Invertir"],
      ["referral", "Referencia de agente"],
      ["other", "Otro asunto"],
    ] as const,
    consent:
      "Opcional: acepto recibir actualizaciones por WhatsApp/SMS sobre mi consulta de parte de Carlos Uzcategui, United Realty Group, en este número. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para darse de baja. El consentimiento no es una condición del servicio.",
    privacy: "Sus datos se usan para responder a esta consulta y, si lo acepta arriba, para enviarle actualizaciones.",
    privacyLink: "Política de privacidad",
    submit: "Enviar a Carlos",
    submitting: "Enviando…",
    unlocked: "Gracias. Carlos le contactará directamente. Puede continuar la conversación a continuación.",
    reviewHistory: (n: number) => (n === 1 ? "Revisar historial (1)" : `Revisar historial (${n})`),
    returnToForm: "Volver al formulario",
    returnToSummary: "Volver al resumen",
    returnToOptions: "Volver a opciones de contacto",
    pendingQuestionNote: "Su última pregunta queda guardada para enviarla en cuanto continúe.",
    handoffTitle: "Consulta trasladada a Carlos",
    handoffBody: "Carlos revisa personalmente cada consulta. Para hablar con él ahora, escríbale por WhatsApp o llámele.",
    handoffWhatsapp: "Continuar por WhatsApp",
    handoffCall: "Llamar",
    dailyTitle: "Se ha alcanzado el límite de preguntas de hoy",
    dailyBody: "El Miami Desk ha alcanzado su límite de preguntas por hoy. Contacte a Carlos directamente por WhatsApp o mediante el formulario de contacto.",
    contactForm: "Formulario de contacto",
  },
} as const;

// ── Guided buttons ─────────────────────────────────────────────────────────
// Start buttons send a plain first message and pre-select the lead form's
// interest. Follow-up chips are chosen from the visitor type the server
// classified on the last reply, so every answer ends with one obvious next step.

export type LeadInterest = "selling" | "buying" | "investing" | "referral" | "other";

export interface StartOption {
  label: string;
  message: string;
  interest: LeadInterest;
}

export type FollowUpChip =
  | { kind: "ask"; label: string; message: string }
  | { kind: "lead"; label: string; interest: LeadInterest };

export const START_OPTIONS: Record<ChatLang, StartOption[]> = {
  en: [
    { label: "Sell my home", message: "I'm thinking about selling my home.", interest: "selling" },
    { label: "What's my home worth?", message: "What could my home sell for?", interest: "selling" },
    { label: "Buy in South Florida", message: "I'm looking to buy in South Florida.", interest: "buying" },
    { label: "Spain & Latin America", message: "I have a question about property in Spain or Latin America.", interest: "investing" },
    { label: "I'm an agent", message: "I'm an agent and would like to discuss a referral.", interest: "referral" },
  ],
  es: [
    { label: "Vender mi casa", message: "Estoy pensando en vender mi casa.", interest: "selling" },
    { label: "¿Cuánto vale mi casa?", message: "¿Por cuánto podría venderse mi casa?", interest: "selling" },
    { label: "Comprar en el sur de Florida", message: "Busco comprar en el sur de Florida.", interest: "buying" },
    { label: "España y Latinoamérica", message: "Tengo una consulta sobre una propiedad en España o Latinoamérica.", interest: "investing" },
    { label: "Soy agente", message: "Soy agente y quisiera hablar de una referencia.", interest: "referral" },
  ],
};

type ChipGroup = "seller" | "buyer" | "global" | "agent" | "general";

const CHIP_GROUP: Record<string, ChipGroup> = {
  south_florida_seller: "seller",
  spanish_property_owner: "global",
  past_client: "seller",
  sphere_of_influence: "seller",
  south_florida_buyer: "buyer",
  relocation_inquiry: "buyer",
  investor: "global",
  spain_investment_inquiry: "global",
  latam_cross_border_inquiry: "global",
  developer_new_construction: "agent",
  agent_referral_partner: "agent",
  broker_agency_partner: "agent",
  spanish_real_estate_agency: "agent",
};

const CHIPS: Record<ChatLang, Record<ChipGroup, FollowUpChip[]>> = {
  en: {
    seller: [
      { kind: "lead", label: "Book a seller strategy review", interest: "selling" },
      { kind: "ask", label: "How should I price it?", message: "How would you approach pricing my home?" },
      { kind: "ask", label: "What would I net?", message: "How do I estimate what I would net after selling costs?" },
    ],
    buyer: [
      { kind: "lead", label: "Have Carlos set up my search", interest: "buying" },
      { kind: "ask", label: "Which areas fit my budget?", message: "Which areas could fit my budget?" },
    ],
    global: [
      { kind: "lead", label: "Talk to Carlos", interest: "investing" },
      { kind: "ask", label: "How does the Global Desk work?", message: "How does the Global Desk work?" },
    ],
    agent: [
      { kind: "lead", label: "Send a referral", interest: "referral" },
      { kind: "ask", label: "How do referrals work?", message: "How does a referral with Carlos work?" },
    ],
    general: [
      { kind: "lead", label: "Talk to Carlos", interest: "other" },
      { kind: "ask", label: "I want to sell", message: "I'm thinking about selling my home." },
      { kind: "ask", label: "I want to buy", message: "I'm looking to buy in South Florida." },
    ],
  },
  es: {
    seller: [
      { kind: "lead", label: "Reservar revisión de venta", interest: "selling" },
      { kind: "ask", label: "¿Cómo fijar el precio?", message: "¿Cómo plantearía el precio de mi casa?" },
      { kind: "ask", label: "¿Cuánto me quedaría?", message: "¿Cómo calculo lo que me quedaría después de los gastos de venta?" },
    ],
    buyer: [
      { kind: "lead", label: "Que Carlos prepare mi búsqueda", interest: "buying" },
      { kind: "ask", label: "¿Qué zonas encajan?", message: "¿Qué zonas podrían encajar con mi presupuesto?" },
    ],
    global: [
      { kind: "lead", label: "Hablar con Carlos", interest: "investing" },
      { kind: "ask", label: "¿Cómo funciona la Mesa España?", message: "¿Cómo funciona la Mesa España?" },
    ],
    agent: [
      { kind: "lead", label: "Enviar una referencia", interest: "referral" },
      { kind: "ask", label: "¿Cómo funcionan las referencias?", message: "¿Cómo funciona una referencia con Carlos?" },
    ],
    general: [
      { kind: "lead", label: "Hablar con Carlos", interest: "other" },
      { kind: "ask", label: "Quiero vender", message: "Estoy pensando en vender mi casa." },
      { kind: "ask", label: "Quiero comprar", message: "Busco comprar en el sur de Florida." },
    ],
  },
};

/** Follow-up chips for the visitor type the server returned (unknown → general). */
export function followUpChips(lang: ChatLang, visitorType: string | null | undefined): FollowUpChip[] {
  const group = (visitorType && CHIP_GROUP[visitorType]) || "general";
  return CHIPS[lang][group];
}

/** Interest to pre-select in the lead form for a visitor type. */
export function interestForVisitor(visitorType: string | null | undefined): LeadInterest {
  const lead = followUpChips("en", visitorType).find((c) => c.kind === "lead");
  return lead && lead.kind === "lead" ? lead.interest : "other";
}
