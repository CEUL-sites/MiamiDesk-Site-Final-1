export type AiDeskVisitorType =
  | "south_florida_seller"
  | "south_florida_buyer"
  | "investor"
  | "past_client"
  | "sphere_of_influence"
  | "new_website_visitor"
  | "potential_client"
  | "agent_referral_partner"
  | "broker_agency_partner"
  | "spanish_real_estate_agency"
  | "spanish_property_owner"
  | "developer_new_construction"
  | "spain_investment_inquiry"
  | "latam_cross_border_inquiry"
  | "relocation_inquiry"
  | "general_real_estate_question"
  | "press_vendor_unrelated";

export type AiDeskMlsNeed = "none" | "buyer_search" | "seller_context" | "investor_context" | "general_market";

export type AiDeskIntent = {
  visitorType: AiDeskVisitorType;
  mlsNeed: AiDeskMlsNeed;
  language: "english" | "spanish" | "unknown";
  city?: string;
  budgetMin?: number;
  budgetMax?: number;
  propertyType?: string;
  confidence: "low" | "medium" | "high";
};

export type DeskMessage = {
  role: string;
  content: string;
};

const SOUTH_FLORIDA_CITIES = [
  "Miami",
  "Weston",
  "Coral Gables",
  "Doral",
  "Brickell",
  "Aventura",
  "Miami Beach",
  "Sunny Isles",
  "Bal Harbour",
  "Key Biscayne",
  "Coconut Grove",
  "Pinecrest",
  "Fort Lauderdale",
  "Hollywood",
  "Pembroke Pines",
  "Miramar",
  "Plantation",
  "Coral Springs",
  "Parkland",
  "Boca Raton",
  "Palm Beach",
  "Pompano Beach",
  "Hallandale",
  "Homestead",
  "Kendall",
  "Miami Lakes",
  "Sunrise",
];

const hasAny = (text: string, terms: string[]) => terms.some((term) => text.includes(term));
const hasWord = (text: string, terms: string[]) =>
  terms.some((term) => new RegExp(`(?:^|[^\\p{L}\\p{N}])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:$|[^\\p{L}\\p{N}])`, "iu").test(text));

/**
 * Only visitor ("user") messages may drive intent, city, property-type, and
 * budget classification. Scanning assistant replies causes Turn 2+ to inherit
 * keywords from the AI's own wording (e.g. "Miami", "agent", "inventory").
 */
const normalizeUserText = (messages: DeskMessage[]) =>
  messages
    .filter((message) => message.role === "user")
    .map((message) => message.content)
    .join(" ")
    .toLowerCase();

// Language of a message, judged from its grammar — never from place names
// ("Madrid", "España", "Coral Gables" appear in English questions too).
const ES_WORDS = ["el", "la", "los", "las", "de", "del", "que", "en", "mi", "mis", "para", "por", "con", "una", "un", "es", "son", "como", "quiero", "tengo", "puedo", "propiedad", "vender", "comprar", "piso", "casa", "precio", "usted", "cuánto", "cuanto", "dónde", "donde", "hola", "gracias"];
const EN_WORDS = ["the", "is", "are", "my", "and", "can", "what", "how", "for", "of", "to", "in", "a", "an", "do", "does", "you", "i", "it", "with", "home", "house", "sell", "buy", "price", "hello", "thanks"];
export const detectLanguage = (text: string): AiDeskIntent["language"] => {
  const t = text.toLowerCase();
  if (!t.trim()) return "unknown";
  if (/[¿¡ñ]/.test(t)) return "spanish";
  const words = t.normalize("NFC").split(/[^\p{L}]+/u).filter(Boolean);
  const es = words.filter((w) => ES_WORDS.includes(w)).length + (/[áéíóú]/.test(t) ? 1 : 0);
  const en = words.filter((w) => EN_WORDS.includes(w)).length;
  return es > en ? "spanish" : "english";
};

const detectCity = (text: string) =>
  SOUTH_FLORIDA_CITIES.find((city) => hasWord(text, [city.toLowerCase()]));

const NON_MONEY_UNIT_RE =
  /^\s*(?:bed(?:room)?s?|bath(?:room)?s?|br\b|ba\b|sq\.?\s*ft|sqft|square\s*feet|m2|months?|mes(?:es)?|weeks?|semanas?|days?|d[ií]as?|years?|a[ñn]os?|habitacion(?:es)?|dormitorios?|ba[ñn]os?|agents?|agentes?|offices?|oficinas?|languages?|idiomas?|questions?|preguntas?|minutes?|minutos?|hours?|horas?)/i;

const parseBudget = (text: string): Pick<AiDeskIntent, "budgetMin" | "budgetMax"> => {
  const normalized = text.toLowerCase().replace(/,/g, "");

  const toNumber = (value: string, unit?: string, hasCurrency = false): number | undefined => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0) return undefined;
    if (unit === "m" || unit === "million" || unit === "millon" || unit === "millón" || unit === "millones") {
      return Math.round(parsed * 1_000_000);
    }
    if (unit === "k" || unit === "thousand" || unit === "mil") {
      return Math.round(parsed * 1_000);
    }
    if (parsed >= 50_000) return Math.round(parsed);
    if (hasCurrency && parsed >= 100) return Math.round(parsed * 1_000);
    return undefined;
  };

  // Range: requires currency symbol or scale unit (e.g. "$1.5M - $2M", "800k to 1.2m", "$900,000 - $1,200,000")
  const rangeRe =
    /(?:([$€])\s*)?(\d+(?:\.\d+)?)\s*(?:(m|million|mill[oó]n|millones|k|thousand|mil)\b)?\s*(?:-|–|to|a)\s*(?:([$€])\s*)?(\d+(?:\.\d+)?)\s*(?:(m|million|mill[oó]n|millones|k|thousand|mil)\b)?/gi;
  for (const m of normalized.matchAll(rangeRe)) {
    const after = normalized.slice((m.index ?? 0) + m[0].length);
    if (NON_MONEY_UNIT_RE.test(after)) continue;
    const hasSignal = Boolean(m[1] || m[3] || m[4] || m[6] || Number(m[2]) >= 50_000 || Number(m[5]) >= 50_000);
    if (!hasSignal) continue;
    const min = toNumber(m[2], m[3] || m[6], Boolean(m[1] || m[4]));
    const max = toNumber(m[5], m[6] || m[3], Boolean(m[4] || m[1]));
    if (min || max) return { budgetMin: min, budgetMax: max };
  }

  // Single budget phrase: requires explicit budget keyword + currency/scale or >= $50k
  const singleRe =
    /(?:budget|under|up to|around|price|worth|valued at|presupuesto|hasta|sobre|valor|aprox(?:\.|imadamente)?)\s*(?:of|de|is|es)?\s*(?:([$€])\s*)?(\d+(?:\.\d+)?)\s*(?:(m|million|mill[oó]n|millones|k|thousand|mil)\b)?/gi;
  for (const m of normalized.matchAll(singleRe)) {
    const after = normalized.slice((m.index ?? 0) + m[0].length);
    if (NON_MONEY_UNIT_RE.test(after)) continue;
    const amount = toNumber(m[2], m[3], Boolean(m[1]));
    if (!amount) continue;
    const prefix = m[0];
    return /\b(under|up to|hasta)\b/.test(prefix)
      ? { budgetMax: amount }
      : { budgetMin: Math.round(amount * 0.85), budgetMax: Math.round(amount * 1.15) };
  }

  return {};
};

const detectPropertyType = (text: string) => {
  if (hasWord(text, ["condo", "condominium", "apartment", "apartamento", "piso", "penthouse", "unit"])) return "Residential";
  if (hasWord(text, ["house", "home", "single family", "single-family", "casa", "villa", "townhouse", "townhome"])) return "Residential";
  if (hasWord(text, ["commercial", "retail", "office", "industrial", "comercial", "local"])) return "Commercial Sale";
  return undefined;
};

// "my home in Weston", "our Doral condo", "mi casa": a property the visitor owns.
// "my next home" or "mi primera casa" is one they want to buy.
const OWN_HOME_RE =
  /(?<![\p{L}\p{N}])(?:my|our|mi|nuestra|nuestro)\s+(?!(?:next|new|first|future|dream|pr[oó]xim[ao]|nuev[ao]|primera?|futur[ao])(?![\p{L}]))(?:[\p{L}\p{N}-]+\s+){0,2}?(?:home|house|condo|condominium|townhouse|townhome|apartment|penthouse|villa|property|casa|apartamento|condominio|propiedad|vivienda|inmueble|piso)(?![\p{L}\p{N}])/iu;
const OWN_SALE_WORDS = ["sell", "selling", "worth", "valued", "valuation", "appraisal", "appraised", "vender", "vendo", "venderla", "venderlo", "vale", "valorar", "valoración", "valoracion", "avalúo", "avaluo", "tasar", "tasación", "tasacion"];
// These also fit someone buying near the home they have now, so a word about buying overrules them.
const PRICE_WORDS = ["price", "value", "ask for", "go for", "precio", "valor", "pedir"];
const BUY_WORDS = ["buy", "buying", "purchase", "looking for", "searching for", "for sale", "comprar", "busco", "buscando", "en venta"];

// "List" is the owner's word too ("my house is ready to list for sale"), so it counts as selling
// unless the visitor is buying and their home is only a landmark ("list homes for sale near my apartment").
const LIST_WORDS = ["list", "listing", "get for"];
const LANDMARK_HOME_RE = new RegExp(`(?<![\\p{L}\\p{N}])(?:near|nearby|close to|next to|around|by|than|like|similar to)\\s+${OWN_HOME_RE.source}`, "giu");
const homeIsOnlyLandmark = (text: string) => !OWN_HOME_RE.test(text.replace(LANDMARK_HOME_RE, " "));

/** The visitor owns the home and asks about selling it or what it is worth. */
const asksAboutOwnSale = (text: string) => {
  if (!OWN_HOME_RE.test(text)) return false;
  if (hasWord(text, OWN_SALE_WORDS)) return true;
  const buying = hasWord(text, BUY_WORDS);
  if (hasWord(text, LIST_WORDS) && !(buying && homeIsOnlyLandmark(text))) return true;
  return hasWord(text, PRICE_WORDS) && !buying;
};

/**
 * An owner who is moving, lives abroad or rents the home out is still a seller for the
 * listing lookup: seller_context never puts other owners' asking prices in the reply.
 */
export const classifyAiDeskIntent = (messages: DeskMessage[], pagePath?: string): AiDeskIntent => {
  const intent = classifyVisitor(messages, pagePath);
  return intent.mlsNeed !== "none" && asksAboutOwnSale(normalizeUserText(messages)) ? { ...intent, mlsNeed: "seller_context" } : intent;
};

const classifyVisitor = (messages: DeskMessage[], pagePath?: string): AiDeskIntent => {
  const userText = normalizeUserText(messages);
  const pageHint = typeof pagePath === "string" ? pagePath.split(/[?#]/)[0].replace(/[-/_]+/g, " ") : "";
  const city = detectCity(userText) ?? (pageHint ? detectCity(pageHint) : undefined);
  const budget = parseBudget(userText);
  // Reply language follows the visitor's LATEST message, not the whole thread or the page.
  const latestUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? userText;
  const language = detectLanguage(latestUser);
  const propertyType = detectPropertyType(userText);

  if (hasWord(userText, ["press", "media", "vendor", "seo", "advertising", "solicitation", "partnership proposal"])) {
    return { visitorType: "press_vendor_unrelated", mlsNeed: "none", language, city, propertyType, ...budget, confidence: "medium" };
  }

  if (hasAny(userText, ["past client", "carlos helped me", "helped me before", "i know carlos", "friend told me", "referral for carlos", "wanted to ask carlos", "conozco a carlos", "cliente anterior"])) {
    return { visitorType: "past_client", mlsNeed: city ? "general_market" : "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (hasWord(userText, ["developer", "new construction", "pre-construction", "preconstruction", "builder", "desarrollador", "promotor", "obra nueva"])) {
    return { visitorType: "developer_new_construction", mlsNeed: "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (
    hasAny(userText, ["spanish agency", "agencia española", "real estate agency in spain", "inmobiliaria en españa", "agency in madrid"]) ||
    (hasWord(userText, ["agencia", "inmobiliaria", "agency"]) && hasWord(userText, ["madrid", "spain", "españa", "espana", "marbella"]))
  ) {
    return { visitorType: "spanish_real_estate_agency", mlsNeed: "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (
    hasAny(userText, [
      "referral agreement",
      "refer a client",
      "refer my client",
      "referring a",
      "i am an agent",
      "i'm an agent",
      "i am a realtor",
      "i'm a realtor",
      "i am a broker",
      "i'm a broker",
      "soy agente",
      "soy corredor",
      "brokerage move",
      "join united realty",
      "unirme a united",
      "cambiar de inmobiliaria",
      "co-broke",
      "cobroke",
    ]) ||
    hasWord(userText, ["brokerage", "referido", "referir", "derivación", "derivacion", "cooperation", "cooperacion", "cooperación"])
  ) {
    return { visitorType: "agent_referral_partner", mlsNeed: city ? "general_market" : "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (
    hasWord(userText, ["madrid", "spain", "españa", "espana", "marbella", "sotogrande", "benahavís", "benahavis", "barcelona", "ibiza", "valencia"]) ||
    hasAny(userText, ["spanish property", "property in spain", "invest in spain", "comprar en españa", "invertir en españa", "propiedad española", "mesa españa", "global desk"])
  ) {
    const visitorType = hasWord(userText, ["sell", "selling", "vender", "owner", "propietario", "activar", "activate"])
      ? "spanish_property_owner"
      : "spain_investment_inquiry";
    return { visitorType, mlsNeed: "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (hasWord(userText, ["latam", "latin america", "venezuela", "colombia", "argentina", "mexico", "méxico", "peru", "perú", "chile", "latinoamerica", "latinoamérica"])) {
    return { visitorType: "latam_cross_border_inquiry", mlsNeed: city ? "buyer_search" : "none", language, city, propertyType, ...budget, confidence: "medium" };
  }

  if (hasAny(userText, ["relocat", "moving to", "move to", "mudanza", "me mudo", "traslado"])) {
    return { visitorType: "relocation_inquiry", mlsNeed: city ? "buyer_search" : "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (hasWord(userText, ["invest", "investor", "investing", "investment", "rental", "roi", "cap rate", "appreciation", "portfolio", "inversion", "inversión", "inversor", "renta", "rentabilidad"])) {
    return { visitorType: "investor", mlsNeed: city ? "investor_context" : "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (
    hasWord(userText, ["sell", "selling", "seller", "listing", "valuation", "vender", "venta", "valorar", "valoración", "valoracion"]) ||
    hasAny(userText, ["list my", "home worth", "value my", "property value", "cuanto vale", "cuánto vale", "seller strategy"]) ||
    asksAboutOwnSale(userText)
  ) {
    return { visitorType: "south_florida_seller", mlsNeed: city ? "seller_context" : "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (
    hasWord(userText, ["buy", "buyer", "buying", "purchase", "showing", "comprar", "comprador", "busco", "buscando"]) ||
    hasAny(userText, ["looking for", "searching for", "homes for sale", "condos for sale"])
  ) {
    return { visitorType: "south_florida_buyer", mlsNeed: city ? "buyer_search" : "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (city || hasWord(userText, ["market", "mls", "property", "real estate", "mercado", "inmobiliario", "price", "median", "precio"])) {
    return { visitorType: "general_real_estate_question", mlsNeed: city ? "general_market" : "none", language, city, propertyType, ...budget, confidence: "medium" };
  }

  return { visitorType: "potential_client", mlsNeed: "none", language, city, propertyType, ...budget, confidence: "low" };
};
