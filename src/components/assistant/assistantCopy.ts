// What Carlos's AI assistant says inside its window, in English and Spanish.
// The name, photograph and page card are in assistantIdentity.ts.
//
// Rules (CLAUDE.md): it always says it is an AI assistant, never speaks as
// Carlos and never suggests he is typing. No statistics, no time promises, no
// superlatives, no exclamation marks, no promise of a price, a buyer, an
// approval or a placement. One WhatsApp number, +1 954 865 6622.

import type { AssistantLang, StepError, StepId, Topic } from "./registrationModel";
import { topicForVisitor } from "./registrationModel";

export const COPY = {
  en: {
    back: "Back",
    menu: "Main options",
    opening:
      "Hello. I am Carlos’s AI assistant, an automated tool. I can register your property or your request so Carlos can follow up, or answer a question.",
    openingAsk: "What would you like to do?",
    orAsk: "Or ask a question. You do not need to register.",
    placeholderFirst: "Type your question",
    placeholderNext: "Type your next question",
    inputLabel: "Your question for the AI assistant",
    send: "Send question",
    thinking: "The assistant is writing an answer",
    you: "You",
    assistant: "AI assistant",
    freeLeft: (n: number) => (n === 1 ? "1 question left before you register" : `${n} questions left before you register`),
    regLeft: (n: number) => (n === 1 ? "1 question left" : `${n} questions left`),
    networkError: "The assistant could not answer. Please try again, or contact Carlos below.",
    verifyError: "We could not verify this browser. Please reload the page and try again.",
    tooLong: "Please keep your question under 600 characters.",
    whatsappCarlos: "WhatsApp +1 954 865 6622",
    callCarlos: "Call (954) 865-6622",
    // Registration
    stepOf: (n: number, total: number) => `Question ${n} of ${total}`,
    skip: "Skip this question",
    continue: "Continue",
    askInstead: "Ask a question instead",
    resume: "Continue my registration",
    name: "Full name",
    location: "Address or city",
    area: "City or area",
    country: "Country",
    method: "How should Carlos reach you?",
    methods: { WhatsApp: "WhatsApp", Phone: "Phone call", Email: "Email" },
    phone: "Phone number",
    phoneHint: "Outside the United States, start with the country code. For example: +34.",
    email: "Email address",
    more: "Add more details (optional)",
    otherPhone: "Phone number (optional)",
    otherEmail: "Email address (optional)",
    listingUrl: "Link to the property (optional)",
    note: "Anything Carlos should know (optional)",
    consent:
      "Optional: I agree to receive WhatsApp/SMS updates about my inquiry from Carlos Uzcategui, United Realty Group, at this number. Message frequency varies. Msg & data rates may apply. Reply STOP to opt out. Consent is not a condition of service.",
    privacy: "Your details are used to respond to this request.",
    privacyLink: "Privacy Policy",
    save: "Save my registration",
    saving: "Saving",
    gate: "To keep asking questions, please register. Your last question is kept and you can send it after.",
    // Receipt
    saved: "Your registration is saved",
    savedBody: "This is what Carlos will see:",
    savedNext: "What would you like to do next?",
    savedNote: "Registering is free and is not a listing or buyer agreement. Carlos will follow up with you. This assistant will not send you messages.",
    saveFailed: "Your registration was not saved. Please try again, or contact Carlos directly:",
    askMore: "Ask a question",
    another: "Register something else",
    rowRequest: "Request",
    rowRole: "Registered as",
    rowClient: "Your client wants",
    rowProperty: "Property",
    rowArea: "Area",
    rowTiming: "Timing",
    rowName: "Name",
    rowContact: "Contact",
    rowNote: "Note",
    // Limits and handoff
    limitTitle: "The assistant has reached today’s question limit",
    limitBody: "You can still register your property or request here, or contact Carlos directly.",
    handoffTitle: "This conversation is complete",
    handoffBody: "Register so Carlos can follow up, or contact him directly.",
    handoffDone: "Carlos will follow up with you. You can also contact him directly.",
    pageLinks: {
      sell: ["How Carlos sells your home", "/sell"],
      value: ["About your home value review", "/home-value"],
      global: ["How the Global Desk works", "/global-desk"],
      buy: ["Buying in South Florida", "/buy"],
      refer: ["Working with Carlos as an agent", "/agents"],
      talk: ["Contact page", "/contact"],
    },
  },
  es: {
    back: "Atrás",
    menu: "Opciones principales",
    opening:
      "Hola. Soy el asistente de IA de Carlos, una herramienta automática. Puedo registrar su propiedad o su solicitud para que Carlos le dé seguimiento, o responder a una pregunta.",
    openingAsk: "¿Qué desea hacer?",
    orAsk: "También puede hacer una pregunta. No hace falta registrarse.",
    placeholderFirst: "Escriba su pregunta",
    placeholderNext: "Escriba otra pregunta",
    inputLabel: "Su pregunta para el asistente de IA",
    send: "Enviar pregunta",
    thinking: "El asistente está escribiendo una respuesta",
    you: "Usted",
    assistant: "Asistente de IA",
    freeLeft: (n: number) => (n === 1 ? "Le queda 1 pregunta antes de registrarse" : `Le quedan ${n} preguntas antes de registrarse`),
    regLeft: (n: number) => (n === 1 ? "Le queda 1 pregunta" : `Le quedan ${n} preguntas`),
    networkError: "El asistente no pudo responder. Inténtelo de nuevo o contacte a Carlos aquí abajo.",
    verifyError: "No pudimos verificar este navegador. Recargue la página e inténtelo de nuevo.",
    tooLong: "Su pregunta debe tener menos de 600 caracteres.",
    whatsappCarlos: "WhatsApp +1 954 865 6622",
    callCarlos: "Llamar al +1 954 865 6622",
    stepOf: (n: number, total: number) => `Pregunta ${n} de ${total}`,
    skip: "Omitir esta pregunta",
    continue: "Continuar",
    askInstead: "Prefiero hacer una pregunta",
    resume: "Continuar mi registro",
    name: "Nombre completo",
    location: "Dirección o ciudad",
    area: "Ciudad o zona",
    country: "País",
    method: "¿Cómo prefiere que Carlos le contacte?",
    methods: { WhatsApp: "WhatsApp", Phone: "Llamada", Email: "Correo" },
    phone: "Número de teléfono",
    phoneHint: "Si no es de Estados Unidos, empiece con el código del país. Por ejemplo: +34.",
    email: "Correo electrónico",
    more: "Añadir más datos (opcional)",
    otherPhone: "Número de teléfono (opcional)",
    otherEmail: "Correo electrónico (opcional)",
    listingUrl: "Enlace de la propiedad (opcional)",
    note: "Algo que Carlos deba saber (opcional)",
    consent:
      "Opcional: acepto recibir actualizaciones por WhatsApp/SMS sobre mi consulta de parte de Carlos Uzcategui, United Realty Group, en este número. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para darse de baja. El consentimiento no es una condición del servicio.",
    privacy: "Sus datos se usan para responder a esta solicitud.",
    privacyLink: "Política de privacidad",
    save: "Guardar mi registro",
    saving: "Guardando",
    gate: "Para seguir preguntando, regístrese. Su última pregunta queda guardada y podrá enviarla después.",
    saved: "Su registro está guardado",
    savedBody: "Esto es lo que verá Carlos:",
    savedNext: "¿Qué desea hacer ahora?",
    savedNote: "Registrarse es gratis y no es un contrato de venta ni de compra. Carlos le dará seguimiento. Este asistente no le enviará mensajes.",
    saveFailed: "Su registro no se guardó. Inténtelo de nuevo o contacte a Carlos directamente:",
    askMore: "Hacer una pregunta",
    another: "Registrar otra cosa",
    rowRequest: "Solicitud",
    rowRole: "Se registra como",
    rowClient: "Su cliente quiere",
    rowProperty: "Propiedad",
    rowArea: "Zona",
    rowTiming: "Plazo",
    rowName: "Nombre",
    rowContact: "Contacto",
    rowNote: "Nota",
    limitTitle: "El asistente llegó al límite de preguntas de hoy",
    limitBody: "Todavía puede registrar su propiedad o su solicitud aquí, o contactar a Carlos directamente.",
    handoffTitle: "Esta conversación ha terminado",
    handoffBody: "Regístrese para que Carlos le dé seguimiento, o contáctelo directamente.",
    handoffDone: "Carlos le dará seguimiento. También puede contactarlo directamente.",
    pageLinks: {
      sell: ["Cómo vende Carlos su casa", "/es/vender"],
      value: ["Cómo vende Carlos su casa", "/es/vender"],
      global: ["Cómo funciona la Mesa España", "/es/spain-desk"],
      buy: ["Comprar en el sur de Florida", "/es/comprar"],
      refer: ["Trabajar con Carlos como agente", "/es/agentes"],
      talk: ["Formulario de contacto", "/contact"],
    },
  },
} as const;

export interface MenuOption {
  topic: Topic | "ask";
  label: string;
  hint?: string;
}

/** The opening choices. Registration first, a plain question always available. */
export const MENU: Record<AssistantLang, MenuOption[]> = {
  en: [
    { topic: "sell", label: "Sell a property" },
    { topic: "value", label: "Find out what my home is worth" },
    { topic: "global", label: "Present a property from another country", hint: "Global Desk" },
    { topic: "buy", label: "Buy a property" },
    { topic: "refer", label: "Refer a client" },
    { topic: "ask", label: "Ask a question" },
  ],
  es: [
    { topic: "sell", label: "Vender una propiedad" },
    { topic: "value", label: "Saber cuánto vale mi casa" },
    { topic: "global", label: "Presentar una propiedad de otro país", hint: "Global Desk" },
    { topic: "buy", label: "Comprar una propiedad" },
    { topic: "refer", label: "Referir a un cliente" },
    { topic: "ask", label: "Hacer una pregunta" },
  ],
};

export const TOPIC_LABEL: Record<AssistantLang, Record<Topic, string>> = {
  en: { sell: "Sell a property", value: "Home value review", global: "Global Desk", buy: "Buy a property", refer: "Refer a client", talk: "Talk with Carlos" },
  es: { sell: "Vender una propiedad", value: "Valor de mi casa", global: "Global Desk", buy: "Comprar una propiedad", refer: "Referir a un cliente", talk: "Hablar con Carlos" },
};

export interface Question {
  title: string;
  help?: string;
}

type TopicText = Partial<Record<Topic, Question>> & { default: Question };

const QUESTIONS: Record<AssistantLang, Record<StepId, TopicText>> = {
  en: {
    role: { default: { title: "Which describes you?" } },
    clientNeed: { default: { title: "What does your client need?", help: "Please do not share your client’s phone or email here." } },
    location: {
      default: { title: "What is the address of the property?", help: "The city or ZIP code is enough if you prefer." },
      value: { title: "What is the address of your home?", help: "Carlos starts from recent sales nearby. The city or ZIP code is enough if you prefer." },
      global: { title: "Where is the property?", help: "City and country. For example: Marbella, Spain." },
      buy: { title: "Where would you like to buy?", help: "One city or area, or more than one." },
      refer: { title: "Which city or area is it about?" },
    },
    region: { default: { title: "Where is that?" } },
    country: { default: { title: "Which country is it in?" } },
    timing: {
      default: { title: "When would you like to sell?" },
      buy: { title: "When would you like to buy?" },
    },
    name: { default: { title: "What is your name?" } },
    contact: { default: { title: "How should Carlos reach you?", help: "One phone number or one email is enough." } },
  },
  es: {
    role: { default: { title: "¿Cuál es su caso?" } },
    clientNeed: { default: { title: "¿Qué necesita su cliente?", help: "Por favor, no comparta aquí el teléfono ni el correo de su cliente." } },
    location: {
      default: { title: "¿Cuál es la dirección de la propiedad?", help: "Si lo prefiere, basta con la ciudad o el código postal." },
      value: { title: "¿Cuál es la dirección de su casa?", help: "Carlos parte de ventas recientes cercanas. Si lo prefiere, basta con la ciudad o el código postal." },
      global: { title: "¿Dónde está la propiedad?", help: "Ciudad y país. Por ejemplo: Marbella, España." },
      buy: { title: "¿Dónde le gustaría comprar?", help: "Una ciudad o zona, o más de una." },
      refer: { title: "¿De qué ciudad o zona se trata?" },
    },
    region: { default: { title: "¿Dónde queda?" } },
    country: { default: { title: "¿En qué país está?" } },
    timing: {
      default: { title: "¿Cuándo le gustaría vender?" },
      buy: { title: "¿Cuándo le gustaría comprar?" },
    },
    name: { default: { title: "¿Cómo se llama?" } },
    contact: { default: { title: "¿Cómo prefiere que Carlos le contacte?", help: "Basta con un teléfono o un correo." } },
  },
};

export const questionFor = (lang: AssistantLang, topic: Topic, step: StepId): Question =>
  QUESTIONS[lang][step][topic] ?? QUESTIONS[lang][step].default;

/** Labels for the stored values, keyed by the value itself. */
export const OPTION_LABEL: Record<AssistantLang, Record<string, string>> = {
  en: {
    Owner: "I own the property",
    "Agent or agency": "I am an agent or an agency",
    Developer: "I am a developer",
    seller: "To sell a property",
    buyer: "To buy a property",
    unsure: "Not sure yet",
    florida: "In Florida",
    other_us: "In another U.S. state",
    international: "In another country",
    Immediately: "As soon as possible",
    "30-90 days": "In 1 to 3 months",
    "3-6 months": "In 3 to 6 months",
    "6+ months": "In more than 6 months",
    "Exploring, no fixed date": "I am only exploring",
  },
  es: {
    Owner: "Soy el propietario",
    "Agent or agency": "Soy agente o agencia",
    Developer: "Soy promotor",
    seller: "Vender una propiedad",
    buyer: "Comprar una propiedad",
    unsure: "Aún no lo sabe",
    florida: "En Florida",
    other_us: "En otro estado de EE. UU.",
    international: "En otro país",
    Immediately: "Lo antes posible",
    "30-90 days": "En 1 a 3 meses",
    "3-6 months": "En 3 a 6 meses",
    "6+ months": "En más de 6 meses",
    "Exploring, no fixed date": "Solo estoy explorando",
  },
};

/** The same roles as a short label, for the receipt. */
export const ROLE_LABEL: Record<AssistantLang, Record<string, string>> = {
  en: { Owner: "Owner", "Agent or agency": "Agent or agency", Developer: "Developer" },
  es: { Owner: "Propietario", "Agent or agency": "Agente o agencia", Developer: "Promotor" },
};

/** Quick answers for the country question. Any other country can be typed. */
export const COUNTRY_CHOICES: Record<AssistantLang, string[]> = {
  en: ["Spain", "Mexico", "Colombia", "Venezuela", "Argentina"],
  es: ["España", "México", "Colombia", "Venezuela", "Argentina"],
};

export const ERRORS: Record<AssistantLang, Record<Exclude<StepError, "">, string>> = {
  en: {
    required: "Please answer this question to continue.",
    name: "Please enter your name.",
    phone: "Please enter a valid phone number. Outside the United States, start with the country code, such as +34.",
    email: "Please enter a valid email address.",
    url: "Please check the link to the property.",
  },
  es: {
    required: "Responda a esta pregunta para continuar.",
    name: "Escriba su nombre.",
    phone: "Escriba un número de teléfono válido. Si no es de Estados Unidos, empiece con el código del país, como +34.",
    email: "Escriba un correo electrónico válido.",
    url: "Revise el enlace de la propiedad.",
  },
};

/** What Carlos's Florida licence means for a property elsewhere. Shown with the receipt. */
export const REGION_NOTE: Record<AssistantLang, Record<"other_us" | "international", string>> = {
  en: {
    other_us: "Carlos is licensed in Florida only. For a property in another state, he can discuss a referral to a local agent.",
    international:
      "Carlos is licensed in Florida only. A property in another country is reviewed first and needs a qualified professional there. Registering does not promise acceptance, placement or a buyer.",
  },
  es: {
    other_us: "Carlos tiene licencia solo en Florida. Para una propiedad en otro estado, puede hablar de una referencia a un agente local.",
    international:
      "Carlos tiene licencia solo en Florida. Una propiedad en otro país se revisa primero y necesita un profesional cualificado allí. Registrarse no promete aceptación, publicación ni comprador.",
  },
};

// ── After a chat answer ───────────────────────────────────────────────────

export interface FollowUps {
  topic: Topic;
  register: string;
  ask: { label: string; message: string }[];
}

const REGISTER_LABEL: Record<AssistantLang, Record<Topic, string>> = {
  en: {
    sell: "Register my property",
    value: "Register my home",
    global: "Register my property",
    buy: "Register what I am looking for",
    refer: "Register a referral",
    talk: "Leave my details for Carlos",
  },
  es: {
    sell: "Registrar mi propiedad",
    value: "Registrar mi casa",
    global: "Registrar mi propiedad",
    buy: "Registrar lo que busco",
    refer: "Registrar una referencia",
    talk: "Dejar mis datos a Carlos",
  },
};

const ASK: Record<AssistantLang, Record<Topic, FollowUps["ask"]>> = {
  en: {
    sell: [
      { label: "How is the price decided?", message: "How would you approach pricing my home?" },
      { label: "What would I net?", message: "How do I estimate what I would net after selling costs?" },
    ],
    value: [{ label: "How is the price decided?", message: "How would you approach pricing my home?" }],
    global: [{ label: "How does the Global Desk work?", message: "How does the Global Desk work?" }],
    buy: [{ label: "Which areas fit my budget?", message: "Which areas could fit my budget?" }],
    refer: [{ label: "How do referrals work?", message: "How does a referral with Carlos work?" }],
    talk: [
      { label: "I want to sell", message: "I am thinking about selling my home." },
      { label: "I want to buy", message: "I am looking to buy in South Florida." },
    ],
  },
  es: {
    sell: [
      { label: "¿Cómo se decide el precio?", message: "¿Cómo plantearía el precio de mi casa?" },
      { label: "¿Cuánto me quedaría?", message: "¿Cómo calculo lo que me quedaría después de los gastos de venta?" },
    ],
    value: [{ label: "¿Cómo se decide el precio?", message: "¿Cómo plantearía el precio de mi casa?" }],
    global: [{ label: "¿Cómo funciona la Mesa España?", message: "¿Cómo funciona la Mesa España?" }],
    buy: [{ label: "¿Qué zonas encajan?", message: "¿Qué zonas podrían encajar con mi presupuesto?" }],
    refer: [{ label: "¿Cómo funcionan las referencias?", message: "¿Cómo funciona una referencia con Carlos?" }],
    talk: [
      { label: "Quiero vender", message: "Estoy pensando en vender mi casa." },
      { label: "Quiero comprar", message: "Busco comprar en el sur de Florida." },
    ],
  },
};

/** One registration button and one or two questions, chosen from what the visitor has said. */
export function followUps(lang: AssistantLang, visitorType: string | null | undefined, userTexts: string[] = []): FollowUps {
  const topic = topicForVisitor(visitorType, userTexts);
  // Never offer a question the visitor has just asked.
  const asked = userTexts.map((text) => text.trim().toLowerCase());
  const ask = ASK[lang][topic].filter((q) => !asked.includes(q.message.toLowerCase()) && !asked.includes(q.label.toLowerCase()));
  return { topic, register: REGISTER_LABEL[lang][topic], ask };
}
