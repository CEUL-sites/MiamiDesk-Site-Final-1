// The registration the assistant takes: which questions, in which order, and
// what is sent to the lead pipeline.
//
// One question at a time. Address or city, what they want to do, timing if
// known, name, and one phone or email. Everything else is optional.
//
// Pure: no DOM, no network. tests/assistant-registration.test.ts covers it, and
// the same test feeds the payload to the HubSpot classifier so a chat lead can
// never again arrive with the wrong segment or without its property.

import type { ChatMessage } from "./chatMessageModel";
import { describePlace, placeInConversation, readPlace, resolvePlace, type Place, type PropertyRegion } from "./placeModel";

export type AssistantLang = "en" | "es";

/** "talk" is the short form: name and one contact, for a visitor who has only asked questions. */
export type Topic = "sell" | "value" | "global" | "buy" | "refer" | "talk";
export const TOPICS: Topic[] = ["sell", "value", "global", "buy", "refer", "talk"];

export type StepId = "role" | "clientNeed" | "location" | "region" | "country" | "timing" | "name" | "contact";
export type ContactMethod = "WhatsApp" | "Phone" | "Email";

export interface Answers {
  role: string;
  clientNeed: string;
  location: string;
  region: PropertyRegion | "";
  country: string;
  timing: string;
  name: string;
  method: ContactMethod;
  phone: string;
  email: string;
  consent: boolean;
  note: string;
  listingUrl: string;
}

export const EMPTY_ANSWERS: Answers = {
  role: "", clientNeed: "", location: "", region: "", country: "", timing: "", name: "",
  method: "WhatsApp", phone: "", email: "", consent: false, note: "", listingUrl: "",
};

/** Values stored in the CRM. Labels are translated; these are not, so every record reads the same. */
export const ROLES = ["Owner", "Agent or agency", "Developer"] as const;
export const CLIENT_NEEDS = ["seller", "buyer", "unsure"] as const;
export const REGIONS: PropertyRegion[] = ["florida", "other_us", "international"];
/** Same wording as the site's other forms, so lead scoring reads them alike. */
export const TIMINGS = ["Immediately", "30-90 days", "3-6 months", "6+ months", "Exploring, no fixed date"] as const;

const ownerTopic = (topic: Topic) => topic === "sell" || topic === "value" || topic === "global";

export const placeFor = (a: Pick<Answers, "location" | "region" | "country">): Place => resolvePlace(a.location, a.region, a.country);

/** The questions still needed, given what the visitor already said. */
export function stepsFor(topic: Topic, a: Answers): StepId[] {
  if (topic === "talk") return ["name", "contact"];
  if (topic === "buy") return ["location", "timing", "name", "contact"];
  if (topic === "refer") return ["clientNeed", "location", "name", "contact"];
  const steps: StepId[] = topic === "global" ? ["role", "location"] : ["location"];
  if (a.location.trim()) {
    const read = readPlace(a.location);
    // "Where is it?" only when the text does not say. The Global Desk goes straight to the country.
    if (topic !== "global" && !read.region) steps.push("region");
    const region = a.region || read.region;
    if (topic === "global" ? !region || (region === "international" && !read.country) : region === "international" && !read.country) steps.push("country");
  }
  return [...steps, "timing", "name", "contact"];
}

export const isOptional = (step: StepId) => step === "timing";

export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[a-z]{2,}$/i;

/** E.164, or "" when the country cannot be known. Asking for the code beats guessing a wrong number. */
export function normalizePhone(raw: string, place?: Pick<Place, "region" | "country">): string {
  const cleaned = raw.trim().replace(/^00/, "+");
  const digits = cleaned.replace(/\D/g, "");
  if (cleaned.startsWith("+")) return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : "";
  const abroad = place?.region === "international";
  if (abroad && place?.country === "Spain" && /^[6789]\d{8}$/.test(digits)) return `+34${digits}`;
  if (abroad) return "";
  if (/^1[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return `+${digits}`;
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits) ? `+1${digits}` : "";
}

/** "+1 954 865 6622". Spanish numbers are spaced too; other countries keep the plain international form. */
export function displayPhone(e164: string): string {
  const us = e164.match(/^\+1(\d{3})(\d{3})(\d{4})$/);
  if (us) return `+1 ${us[1]} ${us[2]} ${us[3]}`;
  return e164.replace(/^\+34(\d{3})(\d{3})(\d{3})$/, "+34 $1 $2 $3");
}

export type StepError = "required" | "name" | "phone" | "email" | "url" | "";

export function validateStep(step: StepId, a: Answers): StepError {
  if (step === "location") return a.location.trim().length >= 2 ? "" : "required";
  if (step === "region") return a.region ? "" : "required";
  if (step === "country") return a.country.trim().length >= 2 ? "" : "required";
  if (step === "role") return a.role ? "" : "required";
  if (step === "clientNeed") return a.clientNeed ? "" : "required";
  if (step === "name") return a.name.trim().length >= 2 && /\p{L}/u.test(a.name) ? "" : "name";
  if (step === "contact") {
    const place = placeFor(a);
    if (a.method === "Email") {
      if (!EMAIL_RE.test(a.email.trim())) return "email";
      if (a.phone.trim() && !normalizePhone(a.phone, place)) return "phone";
    } else {
      if (!normalizePhone(a.phone, place)) return "phone";
      if (a.email.trim() && !EMAIL_RE.test(a.email.trim())) return "email";
    }
    if (a.listingUrl.trim() && !cleanUrl(a.listingUrl)) return "url";
  }
  return "";
}

export function cleanUrl(raw: string): string {
  const typed = raw.trim();
  if (!typed) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(typed) ? typed : `https://${typed}`);
    return /\./.test(url.hostname) && !url.username && !url.password ? url.href.slice(0, 500) : "";
  } catch {
    return "";
  }
}

// ── What HubSpot reads ────────────────────────────────────────────────────

export type Interest = "selling" | "valuation" | "global" | "buying" | "investing" | "referral" | "other";

/** What a visitor who only asked questions seems to need, from the server's reading of the conversation. */
const VISITOR_INTEREST: Record<string, Interest> = {
  south_florida_seller: "selling",
  spanish_property_owner: "global",
  spanish_real_estate_agency: "global",
  south_florida_buyer: "buying",
  relocation_inquiry: "buying",
  investor: "investing",
  agent_referral_partner: "referral",
  broker_agency_partner: "referral",
};
const VISITOR_ROLE: Record<string, string> = {
  spanish_real_estate_agency: "Agent or agency",
};

const SELL_RE = /(?:^|[^\p{L}])(?:sell|selling|list|listing|vender|vendo|venderla|venta)(?![\p{L}])/iu;
const BUY_RE = /(?:^|[^\p{L}])(?:buy|buying|purchase|invest|investing|investment|comprar|compra|invertir|inversi[oó]n)(?![\p{L}])/iu;

// The server says "developer" for anyone who writes "new construction", and "Spain
// investment" for most questions that name Spain. The visitor's own words decide.
const DEVELOPER_RE =
  /(?:^|[^\p{L}])(?:i am|i['’]m|we are|we['’]re|as|soy|somos|como)\s+(?:(?:an?|the|una?|unos|el|la)\s+)?(?:(?!software|web|app|game|mobile|data|full|front|back)[\p{L}-]+\s+){0,2}?(?:developers?|builders?|desarrollador(?:a|es|as)?|promotor(?:a|es|as)?)(?![\p{L}])/iu;
const SEARCHING_RE =
  /(?:want|looking|like|need|hoping|planning|quiero|queremos|busco|buscamos)\s+(?:to\s+)?(?:buy|purchase|comprar)|(?:looking for|interested in|busco|buscamos|me interesa)\s+(?:an?|my|una?|mi)\s+(?:[\p{L}-]+\s+){0,2}?(?:home|house|condo|apartment|property|place|villa|casa|piso|apartamento|propiedad)(?![\p{L}])/iu;
const NEW_BUILD_RE = /new construction|pre-?construction|obra nueva/i;
const DESK_RE = /global desk|mesa españa/i;

export interface ConversationNeed {
  interest: Interest;
  role: string;
  place: Place;
}

/** What someone who only chatted wants, and where, from their own words. The server uses it too. */
export function conversationNeed(visitorType: string | null | undefined, userTexts: string[]): ConversationNeed {
  const place = readPlace(placeInConversation(userTexts));
  const text = userTexts.join("\n");
  const known = VISITOR_INTEREST[visitorType ?? ""];
  const searching = SEARCHING_RE.test(text);
  const developer = !known && !searching && DEVELOPER_RE.test(text);
  const role = developer ? "Developer" : VISITOR_ROLE[visitorType ?? ""] ?? "";
  let interest: Interest | undefined = developer ? "global" : known;
  if (!interest) {
    const investing =
      (visitorType === "developer_new_construction" && NEW_BUILD_RE.test(text)) || (visitorType === "spain_investment_inquiry" && !DESK_RE.test(text));
    interest = SELL_RE.test(text) ? "selling" : searching || BUY_RE.test(text) ? "buying" : investing ? "investing" : "other";
  }
  if (!role && (interest === "selling" || interest === "global")) {
    if (place.region === "florida") interest = "selling";
    else if (place.region === "international") interest = "global";
  }
  return { interest, role: interest === "global" ? role || "Owner" : "", place };
}

/** The registration to offer after a chat answer. */
export function topicForVisitor(visitorType: string | null | undefined, userTexts: string[] = []): Topic {
  const { interest } = conversationNeed(visitorType, userTexts);
  if (interest === "selling") return "sell";
  if (interest === "global") return "global";
  if (interest === "buying" || interest === "investing") return "buy";
  if (interest === "referral") return "refer";
  return "talk";
}

export function interestFor(topic: Topic, place: Place, visitorType?: string | null): Interest {
  if (topic === "refer") return "referral";
  if (topic === "buy") return visitorType === "investor" ? "investing" : "buying";
  if (topic === "talk") return conversationNeed(visitorType, []).interest;
  // The place decides, not the button: a Weston home is a Florida sale even
  // from the Global Desk, and a Marbella home is a Global Desk owner even
  // from "Sell a property".
  if (place.region === "florida") return topic === "value" ? "valuation" : "selling";
  if (topic === "global" || place.region === "international") return "global";
  return topic === "value" ? "valuation" : "selling";
}

const REQUEST_LABEL: Record<Topic, string> = {
  sell: "Sell a property",
  value: "Home value review",
  global: "Present a property outside Florida (Global Desk)",
  buy: "Buy a property",
  refer: "Refer a client",
  talk: "Talk with Carlos",
};
const CLIENT_NEED_LABEL: Record<string, string> = { seller: "Sell a property", buyer: "Buy a property", unsure: "Not sure yet" };

/** Both sides of the conversation, newest last, bounded. Never includes the contact details typed in the form. */
export function conversationSummary(history: ChatMessage[], max = 1400): string {
  const clip = (s: string, n: number) => {
    const flat = s.replace(/\s+/g, " ").trim();
    return flat.length > n ? `${flat.slice(0, n - 1).trimEnd()}…` : flat;
  };
  const lines = history
    .slice(-10)
    .map((m) => (m.role === "user" ? `Visitor: ${clip(m.content, 300)}` : `Assistant: ${clip(m.content, 160)}`));
  while (lines.join("\n").length > max && lines.length > 1) lines.shift();
  return lines.join("\n").slice(0, max);
}

export interface RegistrationContext {
  lang: AssistantLang;
  pagePath: string;
  history?: ChatMessage[];
  visitorType?: string | null;
}

/**
 * The flat record sent down both lead paths. Keys are letters only: the backup
 * path drops anything else. Every key is declared in the hidden Netlify form in
 * index.html, or Netlify would silently discard it.
 */
export function buildRegistration(topic: Topic, a: Answers, ctx: RegistrationContext): Record<string, string> {
  const talk = topic === "talk";
  const referral = topic === "refer";
  const chat = conversationNeed(ctx.visitorType, (ctx.history ?? []).filter((m) => m.role === "user").map((m) => m.content));
  const place = talk ? chat.place : placeFor(a);
  const interest = talk ? chat.interest : interestFor(topic, place, ctx.visitorType);
  const hasProperty = interest === "selling" || interest === "valuation" || interest === "global";
  const where = talk && !hasProperty ? "" : describePlace(place);
  // Read exactly as validateStep read it, so an accepted number is never dropped.
  const phone = normalizePhone(a.phone, placeFor(a));
  const path = ctx.pagePath.replace(/[^a-z0-9/_-]/gi, "").replace(/\/+$/, "") || "/";
  const role = topic === "global" ? a.role : talk ? chat.role : "";
  const listingUrl = cleanUrl(a.listingUrl);
  const talked = conversationSummary(ctx.history ?? []);
  const lines = [
    "Registered with Carlos's AI assistant on the website.",
    `Request: ${REQUEST_LABEL[topic]}`,
    role && `Role: ${role}`,
    referral && a.clientNeed && `Client wants to: ${CLIENT_NEED_LABEL[a.clientNeed] ?? a.clientNeed}`,
    where && `${referral ? "Client's area" : topic === "buy" ? "Looking in" : "Property"}: ${where}`,
    a.timing && `Timing: ${a.timing}`,
    `Prefers: ${a.method === "Phone" ? "Phone call" : a.method}`,
    `Language: ${ctx.lang === "es" ? "Spanish" : "English"}`,
    listingUrl && `Listing link: ${listingUrl}`,
    a.note.trim() && `Note: ${a.note.trim().slice(0, 600)}`,
    talked && `Conversation:\n${talked}`,
  ];
  const record: Record<string, string> = {
    name: a.name.trim().slice(0, 120),
    email: a.email.trim().toLowerCase().slice(0, 254),
    phone,
    interest,
    // A client's area belongs to the client, not to the person referring them.
    propertyAddress: hasProperty ? place.address : "",
    city: topic === "buy" ? a.location.trim().slice(0, 120) : hasProperty ? place.city : "",
    country: hasProperty ? place.country : "",
    propertyRegion: hasProperty ? place.region ?? "" : "",
    timeline: a.timing,
    submitterType: role,
    clientNeed: referral ? a.clientNeed : "",
    clientLocation: referral ? a.location.trim().slice(0, 120) : "",
    registrationPurpose: referral ? "client_referral" : "",
    preferredContact: a.method,
    listingUrl,
    messagingConsent: a.consent && phone ? "yes" : "no",
    message: lines.filter(Boolean).join("\n").slice(0, 3000),
    pagePath: path,
    sourcePage: `ai-desk${path === "/" ? "" : path.replace(/\//g, "-")}`.slice(0, 80),
    language: ctx.lang,
  };
  return record;
}

// ── Saved progress ────────────────────────────────────────────────────────

export interface SavedFlow {
  topic: Topic;
  step: StepId;
  answers: Answers;
}

/** Progress survives a page change, but never the name, phone, email or note. */
export function toSavedFlow(flow: SavedFlow): SavedFlow {
  const { role, clientNeed, location, region, country, timing } = flow.answers;
  return { topic: flow.topic, step: flow.step, answers: { ...EMPTY_ANSWERS, role, clientNeed, location, region, country, timing } };
}

export function restoreFlow(raw: unknown): SavedFlow | null {
  if (!raw || typeof raw !== "object") return null;
  const { topic, step, answers } = raw as Partial<SavedFlow>;
  if (!topic || !TOPICS.includes(topic) || !answers || typeof answers !== "object") return null;
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
  const safe: Answers = {
    ...EMPTY_ANSWERS,
    role: str(answers.role, 40),
    clientNeed: str(answers.clientNeed, 20),
    location: str(answers.location, 200),
    region: REGIONS.includes(answers.region as PropertyRegion) ? (answers.region as PropertyRegion) : "",
    country: str(answers.country, 60),
    timing: str(answers.timing, 40),
  };
  const steps = stepsFor(topic, safe);
  // The name is never stored, so a visitor past that point resumes there.
  const wanted = step === "contact" ? "name" : step;
  return { topic, step: wanted && steps.includes(wanted) ? wanted : steps[0], answers: safe };
}
