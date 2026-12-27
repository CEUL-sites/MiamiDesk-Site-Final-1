/**
 * Which South Florida city a chat visitor is asking about, spelled as the MLS files it.
 */

// Spelled as the MLS files them (each one checked against the live MLS, December 27, 2026): the lookup
// matches the name exactly. "El Portal" and "Medley" are left out, as they are also ordinary words.
export const SOUTH_FLORIDA_CITIES = [
  "Aventura", "Bal Harbour", "Bay Harbor Islands", "Biscayne Park", "Boca Raton", "Boynton Beach", "Coconut Creek",
  "Cooper City", "Coral Gables", "Coral Springs", "Cutler Bay", "Dania Beach", "Davie", "Deerfield Beach",
  "Delray Beach", "Doral", "Florida City", "Fort Lauderdale", "Golden Beach", "Hallandale Beach", "Hialeah",
  "Hialeah Gardens", "Highland Beach", "Hollywood", "Homestead", "Jupiter", "Key Biscayne", "Lake Worth",
  "Lantana", "Lauderdale By The Sea", "Lauderdale Lakes", "Lauderhill", "Lighthouse Point", "Margate", "Miami",
  "Miami Beach", "Miami Gardens", "Miami Lakes", "Miami Shores", "Miami Springs", "Miramar", "North Bay Village",
  "North Lauderdale", "North Miami", "North Miami Beach", "North Palm Beach", "Oakland Park", "Opa-Locka",
  "Palm Beach", "Palm Beach Gardens", "Palmetto Bay", "Parkland", "Pembroke Park", "Pembroke Pines", "Pinecrest",
  "Plantation", "Pompano Beach", "Riviera Beach", "Royal Palm Beach", "South Miami", "Southwest Ranches",
  "Sunny Isles Beach", "Sunrise", "Surfside", "Tamarac", "Virginia Gardens", "Wellington", "West Miami",
  "West Palm Beach", "West Park", "Weston", "Wilton Manors",
  // Neighborhoods: bridgeMlsForAi looks these up by ZIP code.
  "Brickell", "Coconut Grove", "Downtown Miami", "Kendall",
];
/** Cities and neighborhoods with no price report of their own, so the chat can quote their county instead. */
export const COUNTY_WITHOUT_REPORT: Record<string, string> = {
  "Biscayne Park": "Miami-Dade", "Florida City": "Miami-Dade", "Golden Beach": "Miami-Dade", "Hialeah Gardens": "Miami-Dade",
  "Miami Shores": "Miami-Dade", "Miami Springs": "Miami-Dade", "North Bay Village": "Miami-Dade", "Opa-Locka": "Miami-Dade",
  "Pembroke Park": "Broward", Brickell: "Miami-Dade", "Coconut Grove": "Miami-Dade", "Downtown Miami": "Miami-Dade", "Virginia Gardens": "Miami-Dade", "West Miami": "Miami-Dade",
};
/** Other ways visitors write a city → the MLS name. */
const CITY_ALIASES: Record<string, string> = {
  "Boca Ratón": "Boca Raton", "Miami Dade": "Miami", "North Miami Dade": "Miami", "South Miami Dade": "Miami", "West Miami Dade": "Miami",
  "N Miami": "North Miami", "N. Miami": "North Miami", "N Miami Beach": "North Miami Beach", "N. Miami Beach": "North Miami Beach",
  "W Palm Beach": "West Palm Beach", "W. Palm Beach": "West Palm Beach", "West Palm": "West Palm Beach",
  "Bal Harbor": "Bal Harbour", "Bay Harbor": "Bay Harbor Islands", Boynton: "Boynton Beach", Dania: "Dania Beach",
  Deerfield: "Deerfield Beach", Delray: "Delray Beach", "Ft Lauderdale": "Fort Lauderdale", "Ft. Lauderdale": "Fort Lauderdale",
  Hallandale: "Hallandale Beach", "Lake Worth Beach": "Lake Worth", Pompano: "Pompano Beach", "Sunny Isles": "Sunny Isles Beach",
};

const cityKey = (name: string) => name.toLowerCase().replace(/[\s-]+/g, " ");
const CITY_BY_NAME = new Map([
  ...SOUTH_FLORIDA_CITIES.map((city) => [cityKey(city), city] as const),
  ...Object.entries(CITY_ALIASES).map(([alias, city]) => [cityKey(alias), city] as const),
]);
// Longest name first, so "North Miami Beach" is never read as "Miami Beach" or "Miami".
const CITY_RE = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:${[...CITY_BY_NAME.keys()].sort((a, b) => b.length - a.length).map((name) => name.replace(/\./g, "\\.").replace(/ /g, "[\\s-]+")).join("|")})(?![\\p{L}\\p{N}])`,
  "giu",
);
const words = (list: string) => `(?<![\\p{L}\\p{N}])(?:${list})(?![\\p{L}\\p{N}])`;

const HOME = "homes?|houses?|condos?|condominiums?|townhouses?|townhomes?|apartments?|penthouses?|villas?|duplex|property|properties|casas?|apartamentos?|aptos?|condominios?|propiedad(?:es)?|viviendas?|inmuebles?|pisos?";

// "Homestead exemption", "my homestead": the tax benefit, not the city.
const HOMESTEAD_PLACE_BEFORE_RE = new RegExp(`(?:${words(`${HOME}|sale|venta|buy|buying|comprar|live|living|vivo|vivir|moving|move|mudo|mudamos|mudarme|mudarnos|located|listings`)})\\s+(?:in|en|to|a)\\s+(?:el\\s+)?$`, "iu");
const HOMESTEAD_PLACE_AFTER_RE = new RegExp(`^(?:,?\\s*(?:fl|florida)(?![\\p{L}])|\\s+(?:\\d|market|mercado|area|listings?|place|rental|${HOME})(?![\\p{L}])(?!\\s+(?:in|en)\\s))`, "iu");
const HOMESTEAD_TAX_AFTER_RE = /^[\s-]+(?:(?:tax|property tax)\s+)?(?:exemptions?|exenci[oó]n|portability|portabilidad|cap|benefits?|status|discounts?|savings|breaks?|application|laws?|rules?|protection|assessment|differential|transfers?|works?|filing|worth\s+filing|funciona|aplica|(?:property|home|house|exempt)\s+(?:in|en))(?![\p{L}])/iu;
const HOMESTEAD_TAX_BEFORE_RE = /(?<![\p{L}])(?:my|our|your|the|claim|claiming|file|filing|filed|(?:apply|applying|qualify) for|keep|lose|losing|transfer|port|with|without|con|sin|mi|el|del|(?:exemption|exenci[oó]n|descuento|beneficios?|benefits?|discount|portability|portabilidad)(?:\s+(?:de|del|of|for|por))?)\s+$/iu;
const HOMESTEAD_HAVE_RE = /(?<![\p{L}])(?:have|has|got|tengo|tiene|tenemos)\s+$/iu;
const isHomesteadTax = (before: string, after: string) => {
  if (HOMESTEAD_PLACE_BEFORE_RE.test(before)) return false;
  if (HOMESTEAD_TAX_AFTER_RE.test(after)) return true;
  if (HOMESTEAD_PLACE_AFTER_RE.test(after)) return false;
  return HOMESTEAD_TAX_BEFORE_RE.test(before) || (HOMESTEAD_HAVE_RE.test(before) && !/^\s+(?:and|or|y|o)\s/iu.test(after));
};

const LAKE_WORTH_PLACE_RE = new RegExp(`^\\s+(?:area|market|${HOME})(?![\\p{L}])`, "iu");

type Mention = { city: string; before: string; after: string };
const mentionAt = (text: string, name: string, index: number): Mention | null => {
  const city = CITY_BY_NAME.get(cityKey(name));
  const before = text.slice(Math.max(0, index - 80), index);
  const after = text.slice(index + name.length, index + name.length + 40);
  if (!city) return null;
  if (city === "Homestead" && isHomesteadTax(before, after)) return null;
  // "My house on the lake, worth 900k?" and "on the lake worth".
  if (city === "Lake Worth" && !LAKE_WORTH_PLACE_RE.test(after) && /(?<![\p{L}])(?:the|our|this)\s+$/iu.test(before)) return null;
  return { city, before, after };
};

/** The text with every city name replaced by one plain name, so the name itself never changes how a visitor is read. */
export const withPlainCities = (text: string) => text.replace(CITY_RE, (name, index: number) => (mentionAt(text, name, index) ? "Weston" : name));

// What the visitor says about a city. The closest of these before its name decides, and on a tie the later group:
// "want to live in" over "live", "no quiero" over "quiero".
const CUES: Record<"thatHome" | "owns" | "aside" | "wants" | "rejects", RegExp> = {
  thatHome: new RegExp(words("(?:the|this) (?:house|home|condo|property)|(?:la|esta) (?:casa|propiedad)|(?:el|este) (?:apartamento|condominio)"), "giu"),
  owns: new RegExp(
    words(
      `(?:my|our|mi|nuestr[oa])\\s+(?!(?:next|new|first|future|dream|pr[oó]xim[ao]|nuev[ao]|primera?|futur[ao])(?![\\p{L}]))(?:[\\p{L}\\p{N}-]+\\s+){0,3}?(?:${HOME}|place|rental|listing)|mine|la m[ií]a|el m[ií]o|sell|selling|sold|vender|vendo|vendemos|vend[ií]|own|owned|(?:my|our)(?=\\s*$)`,
    ),
    "giu",
  ),
  aside: new RegExp(
    words(
      "live|lives|living|reside|work|works|working|job|office|rent|renting|based|from|leaving|commute|school|sister|brother|mother|father|mom|dad|parents|son|daughter|friend|friends|family|agent|realtor|name is|named|" +
        "how long|the drive|close to|closer to|near|far|distance|minutes|flying|fly|vivo|vivimos|vive|viven|trabajo|trabajamos|resido|alquilo|rento|estoy en|estamos en|desde|soy de|somos de|(?:mudarme|mudarnos|mudo|mudamos|salir|salgo) de|hermana|hermano|madre|padre|mam[aá]|pap[aá]|hij[oa]|familia|amig[oa]s?|agente|me llamo|soy|cerca de|cerca|lejos|minutos",
    ),
    "giu",
  ),
  wants: new RegExp(
    words(
      "buy|buying|purchase|looking|searching|search|find|show me|see|interested in|prefer|sale|move to|moving to|relocat[a-z]+ to|(?:want|like|love|hope|plan|decided|going)[a-z]*(?:\\s+(?:to|on))?\\s+(?:live|living)|what about|how about|and in|" +
        "homes|houses|condos|townhouses|townhomes|apartments|properties|listings|busco|buscamos|buscando|comprar|compro|venta|ver|quiero|queremos|quisiera|interesa[n]?|(?:quiero|queremos|quisiera)\\s+vivir|(?:me mudo|nos mudamos|mudarme|mudarnos) a|casas|apartamentos|propiedades|viviendas|y en|que tal|want|wants|need",
    ),
    "giu",
  ),
  rejects: new RegExp(words("not interested in|not looking (?:in|for|at)|(?:not|don['’]?t) show(?: me)?|not|no quiero|no busco|no me interesa|no me gusta|no en|don['’]?t (?:want|like)|instead of|rather than|except|other than|en vez de|en lugar de|menos en"), "giu"),
};
const ASIDE_AFTER_RE = /^(?:\s+(?:(?:international|executive)\s+)?(?:airport|aeropuerto)|\s+(?:dr|drive|rd|road|blvd|boulevard|ave|avenue|street|hwy|highway)(?![\p{L}])|\s+here(?![\p{L}]))/iu;
const AIRPORT_BEFORE_RE = /(?<![\p{L}])aeropuerto\s+(?:internacional\s+)?de\s+$/iu;
const OWN_AROUND_RE = new RegExp(`^\\s+(?:\\d\\s*\\w+\\s+)?(?:${HOME}|place|rental|listing)(?![\\p{L}])`, "iu");

const cueOf = ({ city, before, after }: Mention, clause: string): keyof typeof CUES | "none" => {
  if (ASIDE_AFTER_RE.test(after) || AIRPORT_BEFORE_RE.test(before)) return "aside";
  // "Sunrise views", "I love the sunrise".
  if (city === "Sunrise" && (/^\s+(?:views?|and sunset|over)(?![\p{L}])/iu.test(after) || /(?<![\p{L}])(?:the|at|every)\s+$/iu.test(before))) return "aside";
  if (city === "Plantation" && /^\s+(?:shutters?|style)(?![\p{L}])/iu.test(after)) return "aside";
  if (/(?<![\p{L}])(?:my|our)\s+$/iu.test(before) && OWN_AROUND_RE.test(after)) return "owns";
  let best: keyof typeof CUES | "none" = "none";
  let end = -1;
  for (const [cue, re] of Object.entries(CUES) as [keyof typeof CUES, RegExp][]) {
    for (const match of clause.matchAll(re)) {
      const at = match.index + match[0].length;
      if (at >= end) [best, end] = [cue, at];
    }
  }
  return best;
};

/** Higher is better. A buyer's city is where they want to be; a seller's is where their home is. */
const SCORES = {
  search: { wants: 3, thatHome: 3, none: 2, owns: -1, aside: -2, rejects: -3 },
  sale: { owns: 3, thatHome: 3, aside: 2, none: 1, wants: 0, rejects: -2 },
} as const;

export const cityFor = (purpose: "search" | "sale", texts: string[]): string | undefined => {
  const mentions: { city: string; score: number; turn: number }[] = [];
  texts.forEach((text, turn) => {
    let from = 0;
    for (const match of text.matchAll(CITY_RE)) {
      const mention = mentionAt(text, match[0], match.index);
      if (!mention) continue;
      // Only the words since the last city or sentence say something about this one.
      const clause = text.slice(Math.max(from, match.index - 80), match.index).split(/[.!?;\n]\s/).pop() ?? "";
      from = match.index + match[0].length;
      // "Doral, Weston or Davie": the later names carry on from the first.
      const carriesOn = /^\s*(?:,|and|or|y|o|\/|&)?\s*(?:in|en)?\s*$/iu.test(clause) && mentions.at(-1)?.turn === turn;
      const cue = cueOf(mention, clause);
      // "Homestead deadline in Miami-Dade": with nothing said about it, any other city comes first.
      const base = mention.city === "Homestead" && cue === "none" ? 1 : SCORES[purpose][cue];
      const score = carriesOn && cueOf(mention, "") === "none" ? mentions.at(-1)!.score : base;
      mentions.push({ city: mention.city, score, turn });
    }
  });
  if (!mentions.length) return undefined;
  // Searching: the latest message that names a place they want. Selling: the best match, earliest first.
  const wanted = purpose === "search" ? mentions.filter((item) => item.score > 0) : mentions;
  const turn = purpose === "search" && wanted.length ? Math.max(...wanted.map((item) => item.turn)) : undefined;
  const pool = turn === undefined ? mentions : wanted.filter((item) => item.turn === turn);
  const top = Math.max(...pool.map((item) => item.score));
  const best = pool.filter((item) => item.score === top);
  // "Kendall, Miami" is about Kendall: Miami alone often means the whole area.
  return (best.find((item) => item.city !== "Miami") ?? best[0]).city;
};
