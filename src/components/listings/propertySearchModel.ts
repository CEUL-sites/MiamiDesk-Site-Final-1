/** Filters, labels and small pure helpers for the property search (EN and ES). */
import type { BridgeListing } from "../../lib/listings";

export type SearchLang = "en" | "es";

export interface SearchFilters {
  q: string;
  zone: string;
  type: string;
  status: string;
  minPrice: string;
  maxPrice: string;
  beds: string;
  baths: string;
  sqft: string;
  sort: string;
}

export const DEFAULT_FILTERS: SearchFilters = {
  q: "", zone: "", type: "", status: "Active", minPrice: "", maxPrice: "", beds: "", baths: "", sqft: "", sort: "newest",
};
const KEYS = Object.keys(DEFAULT_FILTERS) as (keyof SearchFilters)[];

/** Mirrors SEARCH_CITIES and NEIGHBORHOOD_ZIPS in netlify/functions/_shared/listingSearch.ts. */
export const SEARCH_AREAS = [
  "Aventura", "Bal Harbour", "Boca Raton", "Boynton Beach", "Brickell", "Coconut Grove", "Cooper City",
  "Coral Gables", "Coral Springs", "Davie", "Delray Beach", "Doral", "Downtown Miami", "Fort Lauderdale",
  "Hallandale Beach", "Hialeah", "Hollywood", "Homestead", "Kendall", "Key Biscayne", "Lighthouse Point",
  "Miami", "Miami Beach", "Miami Lakes", "Miramar", "North Miami", "Palm Beach Gardens", "Palmetto Bay",
  "Parkland", "Pembroke Pines", "Pinecrest", "Plantation", "Pompano Beach", "Royal Palm Beach",
  "South Miami", "Sunny Isles Beach", "Sunrise", "Surfside", "Tamarac", "Wellington", "West Palm Beach", "Weston",
] as const;

/** Areas matched by ZIP code, disclosed beside the results. */
export const AREA_ZIPS: Record<string, string> = {
  Brickell: "33129, 33130, 33131",
  "Coconut Grove": "33133",
  "Downtown Miami": "33128, 33130, 33132",
  Kendall: "33173, 33176, 33183, 33186",
};

export const PRICE_STEPS = [300_000, 500_000, 750_000, 1_000_000, 1_500_000, 2_000_000, 3_000_000, 5_000_000, 10_000_000, 20_000_000];
export const SQFT_STEPS = [1_000, 1_500, 2_000, 3_000, 4_000, 6_000];

const OLD_TYPES: Record<string, string> = {
  "Single Family Residence": "house", Condominium: "condo", Townhouse: "townhouse", Residential: "",
};

export function filtersFromSearch(search: string): SearchFilters {
  const params = new URLSearchParams(search);
  const next = { ...DEFAULT_FILTERS };
  for (const key of KEYS) {
    const value = params.get(key);
    if (value !== null) next[key] = value.slice(0, 60);
  }
  // Links saved from the earlier search page keep working.
  next.type = OLD_TYPES[next.type] ?? next.type;
  const typed = SEARCH_AREAS.find((name) => name.toLowerCase() === next.q.trim().toLowerCase());
  if (typed && !next.zone) Object.assign(next, { zone: typed, q: "" });
  return next;
}

/** Only the filters that differ from the defaults, so shared links stay short. */
export function filtersToSearch(filters: SearchFilters): string {
  const params = new URLSearchParams();
  for (const key of KEYS) {
    const value = filters[key].trim();
    if (value && value !== DEFAULT_FILTERS[key]) params.set(key, value);
  }
  return params.toString();
}

/** The MLS also covers counties farther north. ZIP codes 330 to 334 are Miami-Dade, Broward, Palm Beach and the Keys. */
export function isSouthFloridaZip(zip: string | null | undefined): boolean {
  return /^33[0-4]/.test(zip ?? "");
}

export function activeFilterCount(filters: SearchFilters): number {
  return KEYS.filter((key) => key !== "sort" && filters[key].trim() !== DEFAULT_FILTERS[key]).length;
}

/** "$1.45M", "$685K": short enough for a map pin. */
export function pinPrice(price: number): string {
  if (price >= 10_000_000) return `$${Math.round(price / 1_000_000)}M`;
  if (price >= 1_000_000) return `$${Number((price / 1_000_000).toFixed(2))}M`;
  return `$${Math.round(price / 1_000)}K`;
}

export function hasPin(listing: BridgeListing): listing is BridgeListing & { Latitude: number; Longitude: number } {
  return typeof listing.Latitude === "number" && typeof listing.Longitude === "number";
}

const TYPE_LABELS: Record<string, [string, string]> = {
  "Single Family Residence": ["House", "Casa"],
  Condominium: ["Condo", "Condominio"],
  Townhouse: ["Townhouse", "Townhouse"],
};

export function typeLabel(listing: BridgeListing, lang: SearchLang): string {
  const labels = TYPE_LABELS[listing.PropertySubType ?? ""];
  return labels ? labels[lang === "es" ? 1 : 0] : listing.PropertySubType ?? "";
}

export function sizeLine(listing: BridgeListing, lang: SearchLang): string {
  const es = lang === "es";
  const parts: string[] = [];
  if (listing.BedroomsTotal != null) {
    parts.push(listing.BedroomsTotal === 0 ? (es ? "Estudio" : "Studio") : `${listing.BedroomsTotal} ${es ? "hab." : listing.BedroomsTotal === 1 ? "bed" : "beds"}`);
  }
  if (listing.BathroomsTotalDecimal) parts.push(`${listing.BathroomsTotalDecimal} ${es ? (listing.BathroomsTotalDecimal === 1 ? "baño" : "baños") : listing.BathroomsTotalDecimal === 1 ? "bath" : "baths"}`);
  if (listing.LivingArea) parts.push(`${listing.LivingArea.toLocaleString("en-US")} ${es ? "pies²" : "sq ft"}`);
  return parts.join(", ");
}

/** "Listed by Example Realty, (305) 555-0100": firm and contact together (MLS Rules 30.6.12). */
export function listedBy(listing: BridgeListing, lang: SearchLang): string {
  const who = [listing.ListOfficeName, listing.ListOfficeContact].filter(Boolean).join(", ");
  return who ? `${lang === "es" ? "Listado por" : "Listed by"} ${who}` : "";
}
