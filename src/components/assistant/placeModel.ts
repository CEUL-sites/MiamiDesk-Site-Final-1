// Reads the place a visitor types ("123 Main St, Weston FL", "Marbella, España")
// into an address, a city, a country and a region.
//
// Why it exists: a chat registration used to reach HubSpot without its property,
// and every owner was filed as a South Florida seller. The region decides the
// segment, so it is only set when the text says it plainly. Anything unclear
// returns region null and the assistant asks one short question instead.
//
// Pure: no DOM, no network. tests/assistant-registration.test.ts covers it.

export type PropertyRegion = "florida" | "other_us" | "international";

export interface Place {
  /** The full text as typed, only when it holds a street address. */
  address: string;
  /** City or area, without the state, postal code or country. */
  city: string;
  /** Country in English ("Spain"), so every record reads the same. */
  country: string;
  region: PropertyRegion | null;
}

const FLORIDA_CITIES = [
  "Aventura", "Bal Harbour", "Bay Harbor Islands", "Boca Raton", "Boynton Beach", "Brickell", "Coconut Creek",
  "Coconut Grove", "Cooper City", "Coral Gables", "Coral Springs", "Cutler Bay", "Dania Beach", "Davie",
  "Deerfield Beach", "Delray Beach", "Doral", "Edgewater", "El Portal", "Fisher Island", "Florida City",
  "Fort Lauderdale", "Ft Lauderdale", "Ft. Lauderdale", "Golden Beach", "Greenacres", "Hallandale Beach", "Hallandale",
  "Hialeah Gardens", "Hialeah", "Highland Beach", "Hollywood", "Homestead", "Indian Creek", "Jupiter", "Kendall",
  "Key Biscayne", "Key Largo", "Key West", "Lake Worth", "Lauderdale-by-the-Sea", "Lauderdale by the Sea",
  "Lauderhill", "Lighthouse Point", "Margate", "Miami Beach", "Miami Gardens", "Miami Lakes", "Miami Shores",
  "Miami Springs", "Miami", "Miramar", "North Bay Village", "North Miami Beach", "North Miami", "Oakland Park",
  "Palm Beach Gardens", "Palm Beach", "Palmetto Bay", "Parkland", "Pembroke Pines", "Pinecrest", "Plantation",
  "Pompano Beach", "Royal Palm Beach", "South Miami", "Southwest Ranches", "Sunny Isles Beach", "Sunny Isles",
  "Sunrise", "Surfside", "Tamarac", "Wellington", "West Palm Beach", "Weston", "Westchester", "Wilton Manors",
  "Wynwood", "Cape Coral", "Clearwater", "Daytona Beach", "Fort Myers", "Ft Myers", "Fort Pierce", "Gainesville",
  "Jacksonville", "Kissimmee", "Lakeland", "Naples", "Ocala", "Orlando", "Panama City Beach", "Pensacola",
  "Port St. Lucie", "Port St Lucie", "Sarasota", "St. Augustine", "St Augustine", "St. Petersburg", "St Petersburg",
  "Stuart", "Tallahassee", "Tampa", "Vero Beach", "Winter Park",
];

/** English country name → every spelling a visitor may use, in English or Spanish. */
const COUNTRY_NAMES: Record<string, string[]> = {
  Spain: ["spain", "españa", "espana"],
  Portugal: ["portugal"],
  Andorra: ["andorra"],
  France: ["france", "francia"],
  Italy: ["italy", "italia"],
  "United Kingdom": ["united kingdom", "reino unido", "england", "inglaterra", "scotland", "escocia", "uk"],
  Ireland: ["ireland", "irlanda"],
  Germany: ["germany", "alemania"],
  Switzerland: ["switzerland", "suiza"],
  Austria: ["austria"],
  Netherlands: ["netherlands", "países bajos", "paises bajos", "holanda", "holland"],
  Belgium: ["belgium", "bélgica", "belgica"],
  Luxembourg: ["luxembourg", "luxemburgo"],
  Monaco: ["monaco", "mónaco"],
  Greece: ["greece", "grecia"],
  Croatia: ["croatia", "croacia"],
  Malta: ["malta"],
  Cyprus: ["cyprus", "chipre"],
  Sweden: ["sweden", "suecia"],
  Norway: ["norway", "noruega"],
  Denmark: ["denmark", "dinamarca"],
  Poland: ["poland", "polonia"],
  Romania: ["romania", "rumania", "rumanía"],
  Turkey: ["turkey", "türkiye", "turquía", "turquia"],
  "United Arab Emirates": ["united arab emirates", "emiratos árabes unidos", "emiratos arabes unidos", "uae"],
  Israel: ["israel"],
  Morocco: ["morocco", "marruecos"],
  "South Africa": ["south africa", "sudáfrica", "sudafrica"],
  Canada: ["canada", "canadá"],
  Mexico: ["mexico", "méxico"],
  Colombia: ["colombia"],
  Venezuela: ["venezuela"],
  Argentina: ["argentina"],
  Chile: ["chile"],
  Peru: ["peru", "perú"],
  Ecuador: ["ecuador"],
  Uruguay: ["uruguay"],
  Paraguay: ["paraguay"],
  Bolivia: ["bolivia"],
  Brazil: ["brazil", "brasil"],
  Panama: ["panama", "panamá"],
  "Costa Rica": ["costa rica"],
  Guatemala: ["guatemala"],
  Honduras: ["honduras"],
  "El Salvador": ["el salvador"],
  Nicaragua: ["nicaragua"],
  Belize: ["belize", "belice"],
  "Dominican Republic": ["dominican republic", "república dominicana", "republica dominicana"],
  Cuba: ["cuba"],
  Bahamas: ["the bahamas", "bahamas"],
  Jamaica: ["jamaica"],
  "Cayman Islands": ["cayman islands", "islas caimán", "islas caiman"],
  Aruba: ["aruba"],
  Curaçao: ["curaçao", "curacao", "curazao"],
  Barbados: ["barbados"],
  "Turks and Caicos": ["turks and caicos", "turcas y caicos"],
  Australia: ["australia"],
  "New Zealand": ["new zealand", "nueva zelanda"],
  India: ["india"],
  China: ["china"],
  Japan: ["japan", "japón", "japon"],
  Singapore: ["singapore", "singapur"],
  Philippines: ["philippines", "filipinas"],
};

/** Cities that belong to one country in practice. A name shared by several is listed below instead. */
const FOREIGN_CITIES: Record<string, string[]> = {
  Spain: [
    "madrid", "barcelona", "marbella", "málaga", "malaga", "sevilla", "seville", "ibiza", "palma de mallorca", "mallorca",
    "menorca", "alicante", "bilbao", "sotogrande", "estepona", "benahavís", "benahavis", "tenerife", "gran canaria",
    "lanzarote", "fuerteventura", "zaragoza", "murcia", "cádiz", "cadiz", "costa del sol", "costa brava", "costa blanca",
    "sitges", "pozuelo de alarcón", "pozuelo", "majadahonda", "la moraleja", "gijón", "gijon", "oviedo", "a coruña",
    "la coruña", "vigo", "benidorm", "jávea", "javea", "dénia", "nerja", "fuengirola", "torremolinos",
  ],
  Portugal: ["lisbon", "lisboa", "oporto", "algarve", "cascais", "comporta"],
  Colombia: ["bogotá", "bogota", "medellín", "medellin", "barranquilla"],
  Venezuela: ["caracas", "maracaibo", "barquisimeto", "lechería"],
  Argentina: ["buenos aires", "bariloche", "mar del plata"],
  Mexico: [
    "ciudad de méxico", "ciudad de mexico", "mexico city", "cdmx", "monterrey", "cancún", "cancun", "tulum",
    "playa del carmen", "los cabos", "cabo san lucas", "puerto vallarta", "san miguel de allende",
  ],
  Peru: ["miraflores, lima"],
  Ecuador: ["quito", "guayaquil"],
  Uruguay: ["punta del este", "montevideo"],
  Brazil: ["são paulo", "sao paulo", "rio de janeiro", "florianópolis", "florianopolis"],
  "Dominican Republic": ["punta cana", "santo domingo", "cap cana", "casa de campo"],
  Panama: ["ciudad de panamá", "ciudad de panama"],
  France: ["paris", "parís", "saint-tropez", "cannes"],
  "United Kingdom": ["london", "londres"],
  Italy: ["rome", "roma", "milan", "milano", "milán", "florencia", "tuscany", "toscana"],
  "United Arab Emirates": ["dubai", "dubái", "abu dhabi"],
  Canada: ["toronto", "montreal", "vancouver"],
};

/** Clearly outside the United States, but found in more than one country: ask which. */
const SHARED_FOREIGN_CITIES = [
  "valencia", "córdoba", "cordoba", "mérida", "merida", "cartagena", "guadalajara", "granada", "santiago", "san sebastián",
  "san sebastian", "trujillo", "rosario", "mendoza",
];

const STATES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut",
  DE: "Delaware", DC: "Washington DC", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan",
  MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire",
  NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee",
  TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin",
  WY: "Wyoming", PR: "Puerto Rico",
};
const STATE_NAMES = [...Object.values(STATES), "Nueva York", "Nueva Jersey"];
const UNITED_STATES = ["united states of america", "united states", "estados unidos", "ee. uu.", "ee.uu.", "eeuu", "u.s.a.", "usa", "u.s."];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Whole-word matcher that understands accents and ñ, unlike \b. Group 1 is the
// character before the word, group 2 the word. No lookbehind: older iPhones
// cannot parse it and would lose the whole assistant.
const wordRe = (terms: string[]) =>
  new RegExp(`(^|[^\\p{L}\\p{N}])(${[...terms].sort((a, b) => b.length - a.length).map(escape).join("|")})(?![\\p{L}\\p{N}])`, "iu");
const wordIn = (text: string, re: RegExp): string => text.match(re)?.[2] ?? "";

const FLORIDA_CITY_RE = wordRe(FLORIDA_CITIES);
const SHARED_CITY_RE = wordRe(SHARED_FOREIGN_CITIES);
const UNITED_STATES_RE = wordRe(UNITED_STATES);
const FLORIDA_RE = wordRe(["FL", "Fla.", "Fla", "Florida"]);
const STATE_NAME_END_RE = new RegExp(`(?:^|\\s)(?:${STATE_NAMES.map(escape).join("|")})$`, "i");
const COUNTRY_RES = Object.entries(COUNTRY_NAMES).map(([country, names]) => [country, wordRe(names)] as const);
const FOREIGN_CITY_RES = Object.entries(FOREIGN_CITIES).map(([country, names]) => [country, wordRe(names)] as const);
/** A Florida ZIP code at the end of the text. */
const FLORIDA_ZIP_RE = /(?:^|[\s,])3[234]\d{3}(?:-\d{4})?\s*$/;
const POSTAL_END_RE = /(^|\s)\d{5}(?:-\d{4})?\s*$/;
/** A two-letter state counts only after a comma or before a ZIP: "De" and "La" are Spanish words. */
const CODES = Object.keys(STATES).join("|");
const STATE_CODE_RE = new RegExp(`,\\s*(?:${CODES})\\.?\\s*(?:\\d{5}(?:-\\d{4})?)?\\s*$|\\s(?:${CODES})\\s+\\d{5}\\s*$`, "i");

const tidy = (s: string) => s.replace(/\s+/g, " ").replace(/^[\s,.;-]+|[\s,;-]+$/g, "").trim();
const splitPlace = (s: string) => s.split(/[,;\n]+/).map(tidy).filter(Boolean);

function findCountry(text: string): string {
  // "Panama City" is in Florida or in Panama; only an unambiguous mention counts.
  const clean = text.replace(/panama city(?: beach)?/gi, " ");
  for (const [country, re] of COUNTRY_RES) if (re.test(clean)) return country;
  return "";
}

function findForeignCity(text: string): string {
  for (const [country, re] of FOREIGN_CITY_RES) if (re.test(text)) return country;
  return "";
}

/** The English name for a country typed on its own; unknown names are kept as typed. */
export function canonicalCountry(text: string): string {
  const typed = tidy(text).slice(0, 60);
  if (!typed) return "";
  if (FLORIDA_RE.test(typed) || UNITED_STATES_RE.test(typed) || /^(?:us|eua)$/i.test(typed)) return "United States";
  return findCountry(typed) || typed;
}

const canonicalFloridaCity = (match: string) =>
  (FLORIDA_CITIES.find((c) => c.toLowerCase() === match.toLowerCase()) ?? match).replace(/^Ft\.? /, "Fort ");

const COUNTRY_END_RE = new RegExp(
  `(^|[^\\p{L}\\p{N}])(?:${[...Object.values(COUNTRY_NAMES).flat(), ...UNITED_STATES, "Florida", "Fla.", "Fla", "FL"].map(escape).join("|")})$`,
  "iu",
);

/** One comma-separated part without its postal code and its closing country or "FL". */
function strip(segment: string): string {
  const part = tidy(segment.replace(POSTAL_END_RE, " ").replace(/^\d{5}\s+(?=\p{L})/u, ""));
  const short = tidy(part.replace(COUNTRY_END_RE, "$1"));
  // "Ciudad de Panamá" is a city, not "Ciudad de" in Panama.
  return /\s(?:de|of)$/i.test(short) ? part : short;
}

function regionOf(text: string): Pick<Place, "region" | "country"> {
  const country = findCountry(text);
  const foreign = findForeignCity(text);
  if (country) return { region: "international", country };
  if (FLORIDA_RE.test(text)) return { region: "florida", country: "" };
  const lastWords = tidy((splitPlace(text).slice(-1)[0] ?? "").replace(POSTAL_END_RE, " "));
  // "Bogotá, CO" is Colombia, not Colorado.
  if (STATE_CODE_RE.test(text) && !(foreign && !/\d{5}/.test(text))) return { region: "other_us", country: "" };
  if (STATE_NAME_END_RE.test(lastWords)) return { region: "other_us", country: "" };
  if (FLORIDA_CITY_RE.test(text)) return { region: "florida", country: "" };
  if (foreign) return { region: "international", country: foreign };
  if (SHARED_CITY_RE.test(text)) return { region: "international", country: "" };
  if (FLORIDA_ZIP_RE.test(text)) return { region: "florida", country: "" };
  return { region: null, country: "" };
}

export function readPlace(input: string): Place {
  const text = tidy(input).slice(0, 200);
  const place: Place = { address: "", city: "", country: "", region: null };
  if (!text) return place;

  // Streets are named after countries and cities ("Calle Colombia 12, Madrid"),
  // so the part after the street line decides first.
  const segments = splitPlace(text);
  const afterStreet = segments.length > 1 && /\d/.test(segments[0]) ? segments.slice(1).join(", ") : text;
  let found = regionOf(afterStreet);
  if (!found.region && afterStreet !== text) found = regionOf(text);
  place.region = found.region;
  place.country = found.region === "florida" || found.region === "other_us" ? "United States" : found.country;

  // An address is text with a number in it beyond a lone postal code.
  const withoutPostal = text.replace(POSTAL_END_RE, " ");
  if (/\d/.test(withoutPostal) && /\p{L}/u.test(withoutPostal)) place.address = text;

  const floridaCity = wordIn(afterStreet, FLORIDA_CITY_RE) || wordIn(text, FLORIDA_CITY_RE);
  if (place.region === "florida" && floridaCity) place.city = canonicalFloridaCity(floridaCity);
  else {
    const named = segments.map(strip).filter((s) => s && !/\d/.test(s));
    // Outside Florida the state stays with the city: "Austin, TX".
    const last = place.region === "other_us" ? named.slice(-2) : named.slice(-1);
    place.city = (place.address ? last.join(", ") : named.join(", ")).slice(0, 80);
  }
  // A lone ZIP code is still worth keeping.
  if (!place.address && !place.city && !findCountry(text) && !UNITED_STATES_RE.test(text)) place.city = text.slice(0, 80);
  return place;
}

/** Applies the visitor's answers to "Where is it?" and "Which country?" on top of what the text already said. */
export function resolvePlace(location: string, region: PropertyRegion | "" = "", country = ""): Place {
  const place = readPlace(location);
  if (country.trim()) {
    place.country = canonicalCountry(country);
    if (place.country !== "United States") place.region = "international";
    else place.region = FLORIDA_RE.test(country) || region === "florida" ? "florida" : "other_us";
  } else if (region && region !== place.region) {
    place.region = region;
    place.country = region === "international" ? "" : "United States";
  }
  return place;
}

/** Country names as a Spanish reader writes them. Names spelled the same in both languages are left out. */
const COUNTRY_ES: Record<string, string> = {
  Spain: "España", France: "Francia", Italy: "Italia", "United Kingdom": "Reino Unido", Ireland: "Irlanda",
  Germany: "Alemania", Switzerland: "Suiza", Netherlands: "Países Bajos", Belgium: "Bélgica", Luxembourg: "Luxemburgo",
  Monaco: "Mónaco", Greece: "Grecia", Croatia: "Croacia", Cyprus: "Chipre", Sweden: "Suecia", Norway: "Noruega",
  Denmark: "Dinamarca", Poland: "Polonia", Romania: "Rumanía", Turkey: "Turquía",
  "United Arab Emirates": "Emiratos Árabes Unidos", Morocco: "Marruecos", "South Africa": "Sudáfrica", Canada: "Canadá",
  Mexico: "México", Peru: "Perú", Brazil: "Brasil", Panama: "Panamá", Belize: "Belice",
  "Dominican Republic": "República Dominicana", "Cayman Islands": "Islas Caimán", Curaçao: "Curazao",
  "Turks and Caicos": "Turcas y Caicos", "New Zealand": "Nueva Zelanda", Japan: "Japón", Singapore: "Singapur",
  Philippines: "Filipinas", "United States": "Estados Unidos",
};
const countryIn = (country: string, lang: "en" | "es") => (lang === "es" && COUNTRY_ES[country]) || country;

/**
 * One readable line: "Calle Serrano 12, Madrid, Spain" or "Weston, Florida".
 * Records are always written in English; `lang` is for what the visitor reads.
 */
export function describePlace(place: Place, lang: "en" | "es" = "en"): string {
  const parts = [place.address || place.city].filter(Boolean);
  const line = () => parts.join(", ");
  if (place.address && place.city && !line().toLowerCase().includes(place.city.toLowerCase())) parts.push(place.city);
  if (place.region === "florida" && !FLORIDA_RE.test(line())) parts.push("Florida");
  else if (place.region === "international" && place.country && !line().includes(place.country) && findCountry(line()) !== place.country) parts.push(countryIn(place.country, lang));
  else if (place.region === "other_us" && !UNITED_STATES_RE.test(line())) parts.push(countryIn("United States", lang));
  return line();
}

/** A place the visitor already mentioned in the conversation, only when a known name was used. */
export function placeInConversation(userTexts: string[], lang: "en" | "es" = "en"): string {
  for (const text of [...userTexts].reverse()) {
    const country = findCountry(text);
    const florida = wordIn(text, FLORIDA_CITY_RE);
    if (florida && !country) return `${canonicalFloridaCity(florida)}, Florida`;
    for (const [c, re] of FOREIGN_CITY_RES) {
      const city = wordIn(text, re);
      if (city) return `${city.replace(/(^|\s)\p{L}/gu, (m) => m.toUpperCase())}, ${countryIn(c, lang)}`;
    }
    if (country) return countryIn(country, lang);
  }
  return "";
}
