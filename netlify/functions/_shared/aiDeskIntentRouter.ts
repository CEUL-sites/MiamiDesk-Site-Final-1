import { cityFor, withPlainCities } from "./aiDeskCities";
import { toAmount } from "./aiDeskMoney";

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
  /** Set when the visitor asks for one kind of home, as the MLS names it. */
  homeKind?: "Condominium" | "Townhouse" | "Single Family Residence";
  /** Asked for luxury homes. */
  luxury?: boolean;
  /** Asked for a space to rent, not to buy. */
  toRent?: boolean;
  confidence: "low" | "medium" | "high";
};

export type DeskMessage = {
  role: string;
  content: string;
};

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

const NON_MONEY_UNIT_RE =
  /^\s*(?:bed(?:room)?s?|bath(?:room)?s?|br\b|ba\b|sq\.?\s*ft|sqft|square\s*feet|m2|months?|mes(?:es)?|weeks?|semanas?|days?|d[ií]as?|years?|a[ñn]os?|habitacion(?:es)?|dormitorios?|ba[ñn]os?|(?:dollars |d[oó]lares )?(?:in |de |(?:for|para) (?:an?|the|my|el|la|un|mi)? ?)?(?:cash )?(?:down|deposit|inicial|enganche|entrada)|a year|per year|al a[ñn]o|income|salary|agents?|agentes?|offices?|oficinas?|languages?|idiomas?|questions?|preguntas?|minutes?|minutos?|hours?|horas?)/i;

const MONEY = "([$€])?\\s*(\\d[\\d.,]*)\\s*(?:(millones|mill[oó]n|million|thousand|mil|[mk])(?![\\p{L}\\d]))?";
const AMOUNT_RE = new RegExp(`(?<![\\p{L}\\d.,$])${MONEY}`, "giu");
const RANGE_RE = new RegExp(`(?<![\\p{L}\\d.,$])${MONEY}\\s*(?:-|–|to|a|hasta|(?<=\\bbetween\\b.{0,24})and|(?<=\\bentre\\b.{0,24})y)\\s*${MONEY}`, "giu");
const cue = (words: string) => new RegExp(`(?<!\\p{L})(?:${words})(?:\\s+(?:budget|price|presupuesto|precio))?(?:\\s*:|\\s+(?:of|de|is|es|a|los|las|unos|the))*\\s*$`, "iu");
const AT_MOST_RE = cue("under|below|less than|no(?:t)? (?:more than|over|above)|max(?:imum)?|up to|hasta|menos de|no m[aá]s de|(?:por )?debajo de|m[aá]ximo|tope|afford|(?:pre-?)?approved (?:for|at|up to)|(?:pre-?)?aprobad[oa]s? (?:por|para|en)|(?:get|buy|find)(?: \\w+)? (?:for|with)|comprar con|invest|invertir");
const AT_LEAST_RE = cue("over|above|more than|at least|min(?:imum)?|starting at|m[aá]s de|(?:por )?encima de|m[ií]nimo|desde|a partir de");
const ABOUT_RE = cue("budget|around|about|approx(?:\\.|imately)?|roughly|price|worth|valued at|presupuesto|precio|alrededor|cerca|sobre|valor|aprox(?:\\.|imadamente)?");
const AT_MOST_AFTER_RE = /^\s*(?:max|or less|m[aá]ximo|tope|o menos)(?!\p{L})/iu;
// Money that is not the price of the home they want: "HOA under $900", "ingresos de 95 mil", "we paid 380k".
const OTHER_MONEY_RE = /(?<!\p{L})(?:hoa|fees?|payments?|rent|monthly|mensual(?:es)?|cuotas?|mantenimiento|alquiler|renta|down|deposit|inicial|enganche|entrada|income|ingresos|salary|salario|earn|gano|ganamos|paid|bought|sold|pagu[eé]|pagamos|compr[eé]|vend[ií])(?!\p{L})(?:(?!\s(?:and|y|but|pero)\s)[^.,;!?]){0,25}$/iu;
const HOME_BUDGETS = { lowest: 50_000, highest: 150_000_000 };

const parseBudget = (text: string): Pick<AiDeskIntent, "budgetMin" | "budgetMax"> => {
  const said = text.toLowerCase().replace(/(?<!\p{L})(?:un|one|a) (?=mill[oó]n(?!\p{L})|million)/gu, "1 ");
  /** Undefined when it is not the size of a home price. "$700" is short for $700,000; "$3,500" is not. */
  const amountOf = (digits: string, unit?: string, hasCurrency = false) => {
    const amount = Math.round(toAmount(digits, unit));
    const short = hasCurrency && !unit && /^\d{3}$/.test(digits.replace(/[.,]+$/, ""));
    const value = short ? amount * 1_000 : amount;
    return Number.isFinite(value) && value >= HOME_BUDGETS.lowest && value <= HOME_BUDGETS.highest ? value : undefined;
  };

  for (const m of said.matchAll(RANGE_RE)) {
    if (NON_MONEY_UNIT_RE.test(said.slice(m.index + m[0].length)) || OTHER_MONEY_RE.test(said.slice(0, m.index))) continue;
    const hasCurrency = Boolean(m[1] || m[4]);
    const min = amountOf(m[2], m[3] || m[6], hasCurrency);
    const max = amountOf(m[5], m[6] || m[3], hasCurrency);
    if (min && max && min <= max) return { budgetMin: min, budgetMax: max };
  }

  let budgetMin: number | undefined;
  let budgetMax: number | undefined;
  let about: number | undefined;
  for (const m of said.matchAll(AMOUNT_RE)) {
    const before = said.slice(0, m.index);
    const after = said.slice(m.index + m[0].length);
    const amount = amountOf(m[2], m[3], Boolean(m[1]));
    if (!amount || NON_MONEY_UNIT_RE.test(after) || OTHER_MONEY_RE.test(before)) continue;
    if (AT_MOST_RE.test(before) || AT_MOST_AFTER_RE.test(after)) budgetMax ??= amount;
    else if (AT_LEAST_RE.test(before)) budgetMin ??= amount;
    else if (ABOUT_RE.test(before)) about ??= amount;
  }
  if (budgetMin && budgetMax && budgetMin > budgetMax) budgetMin = undefined;
  if (budgetMin || budgetMax) return { ...(budgetMin && { budgetMin }), ...(budgetMax && { budgetMax }) };
  return about ? { budgetMin: Math.round(about * 0.85), budgetMax: Math.round(about * 1.15) } : {};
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
const LANDMARK_HOME_RE = new RegExp(`(?<![\\p{L}\\p{N}])(?:near|nearby|close to|next to|around|by|(?:street|blocks?|miles?|minutes|far|across) from|than|like|similar to|cerca de|junto a|al lado de|parecid[oa]s? a|similar(?:es)? a)\\s+${OWN_HOME_RE.source}`, "giu");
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
    "area ciudad condado norte sur este oeste zona florida broward dade miami weston beach aventura bal harbour biscayne boca brickell coconut coral doral fort gables grove hallandale hollywood homestead isles kendall key lakes lauderdale miramar palm parkland pembroke pinecrest pines plantation pompano raton springs sunny sunrise",
    "dos tres cuatro cinco alrededor cuesta cuestan dolar dolares k m m2 maximo mil millon millones minimo presupuesto usd",
  ].join(" ").split(" "),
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

// Every city now has a lookup, so an owner the rules miss would be shown other owners' prices. Two more ways to
// see one, both read without accents and without homes that are only landmarks ("next to my apartment").
const OWNER_HOMES = "homes?|houses?|condos?|condominiums?|townhouses?|townhomes?|apartments?|duplex(?:es)?|propert(?:y|ies)|villas?|ranch(?:es)?|ranchos?|quintas?|units?|penthouses?|rentals?|listings?|casas?|casitas?|apartamentos?|aptos?|deptos?|condominios?|propiedad(?:es)?|inmuebles?|viviendas?|edificio";
// 1. They say they are selling. "Buy a house, fix it and sell it" is not this, nor "nothing we need to sell first".
const SELLS_OWN_RE = new RegExp(
  "\\b(?:" +
    [
      `(?:sell|selling|list|listing|put|putting) (?:my|our) (?:[a-z0-9-]+ ){0,4}?(?:${OWNER_HOMES}|place)`,
      `(?:vend(?:o|emos) en|venda (?:mi|la|el) (?:[a-z]+ )?(?:${OWNER_HOMES})|(?:vender|vendo|vendemos) (?:(?:mi|nuestr[oa]|la|el|un|una) )?(?:[a-z]+ )?(?:${OWNER_HOMES})(?! (?:para|si) comprar))`,
      "(?:tengo|tenemos) [^.!?;]{0,60}para vender",
      "(?:la|lo|las|los) (?:mia |mio )?(?:vendo|(?:quiero|queremos|necesito|voy a|vamos a) vender)",
      `(?:buy|buying|pay for|comprar|compren?) (?:my|our|mi|nuestr[oa]) (?!(?:next|new|first|future|dream|proxim[ao]|nuev[ao]|primera?|futur[ao])\\b)(?:(?!an? |una? )[a-z0-9-]+ ){0,3}?(?:${OWNER_HOMES})(?! propia)`,
      "(?:looking for|find|need) a buyer for|we listed (?:in|with|our)|busco (?:un )?comprador(?:es)?|do you (?:guys )?buy (?:houses|homes)|compran casas",
    ].join("|") +
    ")\\b",
);
const WANTS_TO_SELL_RE =
  /\b(?:i|we|i['’]?m|we['’]?re|i['’]?d|we['’]?d)\b(?: [a-z]+){0,4} (?:to|of|about) sell(?:ing)?\b|\b(?:need|want|ready|like) to sell\b|\b(?:quiero|queremos|quisiera|quisieramos|necesito|necesitamos|pienso|pensando en|pensamos|deseo|voy a|vamos a)(?: [a-z]+)? vender(?:l[ao]s?)?\b/;
const NOT_SELLING_RE = /\b(?:nothing|landlord|seller|owners?|not?|don['’]?t|without|sin|no)\b[^.!?;|]{0,60}\b(?:sell|vender)/;
const STRICT_BUY_RE = /\b(?:buy|buying|purchase|comprar|compro|compramos)\b/;
// 2. They mention a home they own and nothing about buying, moving in or paying for one.
const OWNS_HOME_RE = new RegExp(
  "\\b(?:" +
    [
      `(?:my|our|mi|mis|nuestr[oa]s?) (?!(?:next|new|first|future|dream|friends?|sister|brother|proxim[ao]|nuev[ao]|primera?|futur[ao])\\b)(?:[a-z0-9-]+ ){0,3}?(?:${OWNER_HOMES}|place|building|street|community|neighborhood|calle|comunidad|urbanizacion)(?! (?:propia|nueva|ideal|sonada))`,
      `(?:i|we)(?: [a-z]+)? own|own an? (?:[a-z0-9-]+ ){0,2}?(?:${OWNER_HOMES})`,
      `(?:i|we)(?: [a-z]+)? have (?:an?|one|two|three|\\d) (?:[a-z0-9-]+ ){0,2}?(?:${OWNER_HOMES})`,
      `(?:tengo|tenemos) (?:una?|dos|tres|\\d) (?:[a-z0-9]+ )?(?:${OWNER_HOMES})`,
      "mine|ours|(?:la|el) mi[ao]|(?:la|el) nuestr[ao]|home ?owner here|as (?:an|a home) ?owner|(?:i['’]?m|i am|we are|we['’]?re) (?:the |an? )?(?:home ?)?owners?|para el vendedor|(?:my|our|mi) homestead",
      "(?<!por )(?<!por su )duen[oa]|propietari[oa]",
      `(?:inherited|left (?:us|me)|herede|heredamos|me dejo|nos dejo) (?:[a-z0-9]+ ){0,3}?(?:${OWNER_HOMES})`,
      "no se (?:ha |me )?vend(?:e|io|ido)|cuanto me (?:dan|darian|pagan|pagarian|pueden (?:dar|pagar))",
      "zestimate|home value estimate|commission to (?:list|sell)|to list a (?:home|house|condo)|cash offer on",
    ].join("|") +
    ")\\b",
);
const BUYING_RE = new RegExp(
  "\\b(?:buy|buying|buyers?|purchase|looking (?:for|at|to)|searching|show me|see (?:homes|houses|condos)|tour|for sale|moving|move to|relocat[a-z]*|budget|afford|mortgage|loan|lender|down ?payment|monthly payment|closing costs?|make an offer|offer on an?|paying cash|sold my|i (?:like|love|saw)|me gust[a-z]+|interested in|second home|winter home|vacation home|" +
    `(?:want|need|find) (?:an?|another) (?:(?!my |our )[a-z0-9-]+ ){0,3}?(?:${OWNER_HOMES})|` +
    "comprar|compro|compramos|comprador[ae]?|busc[a-z]+|en venta|a la venta|mudar[a-z]*|mudo|mudamos|muestr[a-z]+|ver (?:casas|apartamentos)|presupuesto|hipoteca|prestamo|credito|banco|cuota|enganche|inicial|casa propia|alquilar|rent an?|to rent)\\b",
);
const readPlain = (text: string) => plainEs(text.replace(LANDMARK_HOME_RE, " ")).replace(/\s+/g, " ");
const saysTheyAreSelling = (text: string) => {
  const plain = readPlain(text);
  return SELLS_OWN_RE.test(plain) || (WANTS_TO_SELL_RE.test(plain) && !NOT_SELLING_RE.test(plain) && !STRICT_BUY_RE.test(plain));
};
const isOwnerNotBuying = (text: string) => {
  const plain = readPlain(text);
  return OWNS_HOME_RE.test(plain) && !BUYING_RE.test(plain);
};

const HOME_KINDS = [
  ["Townhouse", /(?<!\p{L})(?:town\s?(?:house|home)s?)(?!\p{L})/iu],
  ["Condominium", /(?<!\p{L})(?:condos?|condominiums?|condominios?|apartments?|apartamentos?|aptos?|departamentos?|deptos?|penthouses?)(?!\p{L})/iu],
  ["Single Family Residence", /(?<!\p{L}|town\s|open\s)(?:houses?|single[\s-]family|casas?)(?!\p{L})/iu],
] as const;
const KIND_WORDS = "town\\s?(?:house|home)s?|condos?|condominiums?|condominios?|apartments?|apartamentos?|aptos?|departamentos?|deptos?|penthouses?|houses?|casas?";
// Where they live now, or what they rule out: "we live in a condo right now", "no condos please".
const NOT_WANTED_RE = new RegExp(
  `(?<!\\p{L})(?:(?:i|we)(?:['’]?(?:m|re))?\\s+(?:(?:currently|now|still|am|are)\\s+)*(?:live|living|rent|renting|have|own)|(?:tengo|tenemos|vivo|vivimos|alquilo|alquilamos|rento|rentamos))(?:\\s+(?:in|en|an?|una?|the|el|la|this|small|now|ahora))*\\s+(?:${KIND_WORDS})(?!\\p{L})|(?<!\\p{L})(?:no|not|don['’]?t|sin|except|excepto|salvo|menos|(?:any|every)thing but|other than|nada de|instead of|en vez de)\\s+(?:(?:an?|any|una?|the|el|la|los|las|for|want|interested in|looking for|quiero|queremos|busco|me interesan?)\\s+)*(?:${KIND_WORDS})(?!\\p{L})`,
  "giu",
);
/** What the visitor asks for, without the home they own, live in, rule out or only use as a landmark. */
const wantedText = (text: string) => text.replace(LANDMARK_HOME_RE, " ").replace(new RegExp(OWN_HOME_RE.source, "giu"), " ").replace(NOT_WANTED_RE, " ");
/** The latest message that names a kind decides, unless it names several. */
const homeKindOf = (texts: string[]): AiDeskIntent["homeKind"] => {
  for (const text of [...texts].reverse()) {
    const wanted = wantedText(text);
    const kinds = HOME_KINDS.filter(([, words]) => words.test(wanted));
    if (kinds.length) return kinds.length === 1 ? kinds[0][0] : undefined;
  }
  return undefined;
};

/** The MLS's own names: "Land" alone matches nothing there. */
const LAND = "Land/Boat Docks";
const COMMERCIAL_LAND = "Commercial Land";
const MULTI_UNIT_WORDS = "d[uú]plex(?:es)?|triplex(?:es)?|fourplex(?:es)?|multi[\\s-]?family|multifamiliar(?:es)?";
const HOME_WORDS = `${KIND_WORDS}|homes?|single[\\s-]family|villas?|units?|pisos?`;
const PROPERTY_TYPES = [
  // The land itself, not a home near it or a "warehouse on industrial land".
  [COMMERCIAL_LAND, new RegExp(`^(?![\\s\\S]*(?<!\\p{L})(?:${MULTI_UNIT_WORDS}|${HOME_WORDS})(?!\\p{L}))[\\s\\S]*(?<!(?<!\\p{L})(?:on|with|near|en|con|sobre|cerca de)\\s+(?:(?:an?|the|una?|el|la)\\s+)?)(?<!\\p{L})(?:(?:commercial|industrial)\\s+(?:vacant\\s+)?(?:land|lots?|parcels?)|(?:terrenos?|lotes?|parcelas?)\\s+(?:comercial(?:es)?|industrial(?:es)?))(?!\\p{L})`, "iu")],
  [LAND, /(?<!\p{L})(?:land|lots?|terrenos?|lotes?|parcelas?)(?!\p{L})[^.!?]{0,30}(?<!\p{L})(?:to build|para construir)(?!\p{L})/iu],
  ["Residential Income", new RegExp(`(?<!\\p{L})(?:${MULTI_UNIT_WORDS})(?!\\p{L})`, "iu")],
  ["Residential", new RegExp(`(?<!\\p{L})(?:${HOME_WORDS})(?!\\p{L})`, "iu")],
  // Not "my office is in Doral" or "the local market".
  ["Commercial Sale", /(?<!\p{L})(?:commercial|retail|restaurant space|industrial|warehouses?|comercial(?:es)?|bodegas?|offices|(?:an?|buy|small|medical)\s+office|office\s+(?:space|building|condo|unit|for sale)|(?<!(?:mi|nuestra|la|su)\s)oficinas?|locales|(?:un|busco|buscando|comprar|alg[uú]n)\s+local)(?!\p{L})/iu],
  [LAND, /(?<!\p{L})(?:land|vacant lots?|lots? for sale|terrenos?|lotes?|parcelas?)(?!\p{L})/iu],
] as const;
/** As the MLS files it. The latest message that names a property decides. */
const detectPropertyType = (texts: string[]) => {
  for (const text of [...texts].reverse()) {
    const wanted = wantedText(text);
    const type = PROPERTY_TYPES.find(([, words]) => words.test(wanted));
    if (type) return type[0];
  }
  return undefined;
};

const TO_RENT_RE =
  /(?<!\p{L})(?:(?:for|to) (?:rent|lease)|renting|leasing|(?:a|per) month|monthly|alquilar|(?:en|de) (?:alquiler|renta|arriendo)|rentar|arrendar|al mes|mensual(?:es)?)(?!\p{L})/iu;

/** The visitor owns the home and asks about selling it or what it is worth. */
const asksAboutOwnSale = (text: string) => {
  if (saysTheyAreSelling(text)) return true;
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
  // Every city sorts the same way: "Lake Worth" is not "what is it worth", nor "Lauderdale By The Sea" English.
  const plain = messages.map((message) => (message.role === "user" ? { ...message, content: withPlainCities(message.content) } : message));
  const texts = userTexts(messages);
  const pageHint = typeof pagePath === "string" ? pagePath.split(/[?#]/)[0].replace(/[-/_]+/g, " ") : "";
  const city = cityFor("search", texts) ?? cityFor("search", [pageHint]);
  const intent = classifyVisitor(plain, city);
  if (!intent.propertyType || intent.propertyType === "Residential") intent.homeKind = homeKindOf(userTexts(plain));
  intent.luxury = /(?<!\p{L})(?:luxury|luxurious|high[\s-]end|mansions?|lujo|lujos[oa]s?|mansi[oó]n(?:es)?)(?!\p{L})/iu.test(normalizeUserText(plain));
  const userText = normalizeUserText(plain);
  intent.toRent = TO_RENT_RE.test(userText) && !/(?<!\p{L})(?:buy|buying|purchase|for sale|invest|comprar|en venta|inver)/iu.test(userText);
  if (intent.mlsNeed !== "none" && asksAboutOwnSale(userText)) intent.mlsNeed = "seller_context";
  if (intent.mlsNeed === "general_market" && intent.visitorType === "general_real_estate_question" && isOwnerNotBuying(userText)) intent.mlsNeed = "seller_context";
  return intent.mlsNeed === "seller_context" ? { ...intent, city: cityFor("sale", texts) ?? city } : intent;
};

const classifyVisitor = (messages: DeskMessage[], city: string | undefined): AiDeskIntent => {
  const userText = normalizeUserText(messages);
  const stated = parseBudget(userText);
  const budget = stated.budgetMin || stated.budgetMax ? stated : budgetFromSearchEs(messages);
  const searchingEs = searchesForSaleEs(messages);
  // Reply language follows the visitor's LATEST message, not the whole thread or the page.
  const latestUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? userText;
  const language = detectLanguage(latestUser);
  const propertyType = detectPropertyType(userTexts(messages));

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
