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
const LANDMARK_HOME_RE = new RegExp(`(?<![\\p{L}\\p{N}])(?:near|nearby|close to|next to|around|by|than|like|similar to|cerca de|junto a|al lado de|parecid[oa]s? a|similar(?:es)? a)\\s+${OWN_HOME_RE.source}`, "giu");
const homeIsOnlyLandmark = (text: string) => !OWN_HOME_RE.test(text.replace(LANDMARK_HOME_RE, " "));

// Spanish buyers type "en venta" ("¿Qué casas hay en venta en Weston?"), but so do owners ("tengo la casa en
// venta y no hay ofertas"). "Venta" stays a seller's word unless one message is a home search from its first
// word to its last, and nothing else the visitor wrote sounds like an owner. An unknown word keeps the seller
// reading: quoting other owners' prices to a seller is the worse mistake.
const HOMES_ES = "casas?|casitas?|apartamentos?|aptos?|departamentos?|deptos?|condominios?|condos?|townhouses?|townhomes?|propiedad(?:es)?|viviendas?|inmuebles?|pisos?|penthouses?|villas?|estudios?";
const FOR_SALE_ES_RE = new RegExp(`(?<![\\p{L}\\p{N}])(?:(?:en|a\\s+la)\\s+venta|(?:${HOMES_ES})\\s+(?:de|para(?:\\s+la)?)\\s+venta)(?![\\p{L}\\p{N}])`, "giu");
const plainEs = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const HOME_SEARCH_WORDS_ES = new Set(
  [
    "a al algo algun alguna algunas alguno algunos con cual cuales cuantas cuantos de del desde donde e el en entre es estan hasta hay la las los mas me menos muy nos o para por que son su sus tan tiene tienen tienes todas todos un una unas uno unos y ya",
    "hola buen buena buenas bueno buenos dia dias tarde tardes noche noches gracias favor saludos ahora ahorita hoy actualmente disponible disponibles",
    "ayudame ayudenme avisame busca buscan buscando buscamos buscar busco comprar compramos compro dame deme desea deseo ensename enseneme enviame gustaria interesa interesan mandame mostrarme muestrame muestreme necesita necesitamos necesito opcion opciones queremos quiere quieren quiero quisiera quisieramos ver",
    "agua alberca amplia amplias bano banos barata baratas barato baratos bonita bonitas buenas cerca cochera comunidad cerrada cuarto cuartos cuadrados dormitorio dormitorios economica economicas economico economicos escuelas estacionamiento familia familiar familiares frente garage garaje grande grandes habitacion habitaciones jardin lago lujo mar metros moderna modernas nueva nuevas nuevo nuevos patio pequena pequenas pequeno pequenos pies piscina planta plantas playa primera recamara recamaras remodelada remodeladas segura terraza unifamiliar unifamiliares vista vistas",
    "area ciudad condado norte sur este oeste zona florida broward dade miami",
    "dos tres cuatro cinco alrededor cuesta cuestan dolar dolares k m m2 maximo mil millon millones minimo presupuesto usd",
  ].join(" ").split(" ").concat(SOUTH_FLORIDA_CITIES.flatMap((city) => city.toLowerCase().split(" "))),
);
/** Every word belongs to a home search: "Busco casas en venta en Doral con piscina hasta 900 mil". */
const isHomeSearchEs = (message: string) => {
  // Phrases about the buyer, not about a home they own.
  const text = plainEs(message.replace(LANDMARK_HOME_RE, " "))
    .replace(/\bestoy (?:buscando|(?:muy )?interesad[oa] en)\b/g, " ")
    .replace(/\btengo (?:un )?presupuesto\b/g, " ")
    .replace(/\bmi (?:espos[oa]|marido|mujer|pareja|familia) (?=y yo |(?:busca|quiere|necesita)\b)(?:y yo )?/g, " ")
    .replace(/\bmi (?=(?:primer|proxim|futur)[ao]? )/g, " ")
    .replace(/\b(primera|primer|proxima|proximo|futura|futuro) (?=[a-z])/g, " ");
  if (!new RegExp(`\\b(?:${HOMES_ES}|algo|que hay)\\b`).test(text)) return false;
  // "La casa", "el apartamento": one particular home. "En venta casa en Doral": an owner's ad. So is a phone number.
  if (new RegExp(`\\b(?:la|el|su) (?:${HOMES_ES})\\b`).test(text) || /^\W*en venta\b/.test(text) || /\d{3}\D{0,2}\d{3}\D{0,2}\d{4}/.test(text)) return false;
  return hasOnlySearchWordsEs(text);
};
const hasOnlySearchWordsEs = (message: string) =>
  (plainEs(message).replace(FOR_SALE_ES_RE, " ").match(/[a-z0-9.,]*[a-z0-9]/g) ?? []).every(
    (word) => /^\d[\d.,]*(?:k|m|mil)?$/.test(word) || HOME_SEARCH_WORDS_ES.has(word) || new RegExp(`^(?:${HOMES_ES})$`).test(word),
  );
const OWNER_TALK_ES_RE = new RegExp(
  `\\b(?:(?:mis?|nuestr[oa]s?) (?!(?:primer|proxim|futur|nuev))(?:(?!(?:busca|quiere|necesita)n?\\b)[a-z0-9]+ ){0,2}(?:${HOMES_ES})|(?:la|el|las|los) (?:mi[oa]s?|nuestr[oa]s?|actual)|(?:es|son) nuestr[oa]s?|mi[oa]s?|duen[oa]s?|propietari[oa]s?|hered[a-z]+|herencia|inquilin[oa]s?|vend[a-z]+|ofrez[a-z]+|ofrec[a-z]+|pon(?:er|go|ga|dr|ie)[a-z]*|puse|puest[oa]|sacar[a-z]*|publicar[a-z]*|anunciar[a-z]*|listar[a-z]*|comprador(?:es)?|nadie|competencia|compit[a-z]+|tasacion|avaluo|comision|cuanto (?:pedir|pido|pediria)|vivo ahi|(?:la|lo) (?:tengo|tenemos|tenia)|(?:tengo|tenemos|tenia|teniamos|tuve) (?:en venta|(?:(?:una?|la|el|dos|tres|[0-9]+) (?:[a-z]+ )?)?(?:${HOMES_ES})))\\b`,
);
// "Casa en venta en Doral 3 cuartos" is a search, but also how an owner words an ad. On its own it counts as a
// search; beside other messages, only if they are searches too.
const ASKS_TO_SEE_HOMES_ES_RE =
  /\b(?:casas|apartamentos|aptos|departamentos|deptos|condominios|condos|townhouses|propiedades|viviendas|inmuebles|penthouses|estudios|que|cuales|cuantas|cuantos|hay|tienen?|algun[oa]?|busc[a-z]+|compr[a-z]+|quier[a-z]+|queremos|quisier[a-z]+|necesit[a-z]+|interes[a-z]+|ver|muestr[a-z]+|ensen[a-z]+)\b/;
const talksLikeOwnerEs = (texts: string[]) => texts.some((text) => OWNER_TALK_ES_RE.test(plainEs(text.replace(LANDMARK_HOME_RE, " "))));
const userTexts = (messages: DeskMessage[]) => messages.filter((message) => message.role === "user").map((message) => message.content);
const searchesForSaleEs = (messages: DeskMessage[]) => {
  const texts = userTexts(messages);
  const searches = texts.filter((text) => text.search(FOR_SALE_ES_RE) >= 0 && isHomeSearchEs(text));
  if (!searches.length || talksLikeOwnerEs(texts)) return false;
  return searches.some((text) => ASKS_TO_SEE_HOMES_ES_RE.test(plainEs(text))) || texts.every((text) => isHomeSearchEs(text) || hasOnlySearchWordsEs(text));
};

/** "Quiero comprar una casa en Doral por unos 800.000 dólares". Read only from a clean home search, so a down payment, fee or past sale never counts. */
const budgetFromSearchEs = (messages: DeskMessage[]): Pick<AiDeskIntent, "budgetMin" | "budgetMax"> => {
  const texts = userTexts(messages);
  if (talksLikeOwnerEs(texts)) return {};
  for (const text of texts) {
    const found = plainEs(text).match(/\bpor (?:unos|alrededor de) \$?\s*(\d[\d.,]*\d|\d)\s*(millones|millon|mil|k)?\b(?!\s*(?:\d|pies|metros|m2|m\b))/);
    if (!found || !isHomeSearchEs(text)) continue;
    const digits = /^\d{1,3}(?:[.,]\d{3})+$/.test(found[1]) ? found[1].replace(/[.,]/g, "") : found[1].replace(",", ".");
    const amount = Number(digits) * (found[2]?.startsWith("millon") ? 1_000_000 : found[2] ? 1_000 : 1);
    if (amount >= 50_000 && amount <= 100_000_000) return { budgetMin: Math.round(amount * 0.85), budgetMax: Math.round(amount * 1.15) };
  }
  return {};
};

// "Quiero poner mi casa en venta", "mi casa lleva seis meses en venta": an owner, also when moving away.
const OFFERS_OWN_HOME_ES_RE = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:poner|pongo|pondr[eé]|sacar|publicar|anunciar|listar)\\s+(?:(?:en|a\\s+la)\\s+venta\\s+)?${OWN_HOME_RE.source}|${OWN_HOME_RE.source}(?:\\s+[\\p{L}\\p{N}]+){0,4}?\\s+(?:est[aá]|lleva|sigue|estuvo|estaba)(?:\\s+[\\p{L}\\p{N}]+){0,4}?\\s+(?:en|a\\s+la)\\s+venta`,
  "iu",
);

/** The visitor owns the home and asks about selling it or what it is worth. */
const asksAboutOwnSale = (text: string) => {
  if (!OWN_HOME_RE.test(text)) return false;
  if (OFFERS_OWN_HOME_ES_RE.test(text)) return true;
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
  const stated = parseBudget(userText);
  const budget = stated.budgetMin || stated.budgetMax ? stated : budgetFromSearchEs(messages);
  const searchingEs = searchesForSaleEs(messages);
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
    hasWord(searchingEs ? userText.replace(FOR_SALE_ES_RE, " ") : userText, ["sell", "selling", "seller", "listing", "valuation", "vender", "venta", "valorar", "valoración", "valoracion"]) ||
    hasAny(userText, ["list my", "home worth", "value my", "property value", "cuanto vale", "cuánto vale", "seller strategy"]) ||
    asksAboutOwnSale(userText)
  ) {
    return { visitorType: "south_florida_seller", mlsNeed: city ? "seller_context" : "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (
    hasWord(userText, ["buy", "buyer", "buying", "purchase", "showing", "comprar", "comprador", "busco", "buscando"]) ||
    hasAny(userText, ["looking for", "searching for", "homes for sale", "condos for sale"]) ||
    searchingEs
  ) {
    return { visitorType: "south_florida_buyer", mlsNeed: city ? "buyer_search" : "none", language, city, propertyType, ...budget, confidence: "high" };
  }

  if (city || hasWord(userText, ["market", "mls", "property", "real estate", "mercado", "inmobiliario", "price", "median", "precio"])) {
    return { visitorType: "general_real_estate_question", mlsNeed: city ? "general_market" : "none", language, city, propertyType, ...budget, confidence: "medium" };
  }

  return { visitorType: "potential_client", mlsNeed: "none", language, city, propertyType, ...budget, confidence: "low" };
};
