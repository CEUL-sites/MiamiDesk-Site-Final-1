/**
 * Closed-sales ticker model — the week's closed residential sales in Broward
 * and Miami-Dade, as shown in the scrolling band at the top of /home-value.
 *
 * Source: Bridge IDX (Miami and South Florida REALTORS® dataset), always
 * server-side. Display rules this model enforces:
 *   - Every item carries the listing brokerage name (IDX attribution). An item
 *     without one is dropped rather than shown unattributed.
 *   - The listing side's phone or email travels with the firm name (30.6.12), and
 *     a seller who opted out of internet display is dropped (30.6.3).
 *   - No street address or MLS number is shown — city, type, beds, baths,
 *     living area, closed price and close date only.
 *   - The payload states the exact close-date window so the page can print the
 *     SEFMLS source-and-period notice (MLS Rules §15.4).
 * Pure functions only, so `npm run verify:closed-sales-ticker` can assert on it.
 */
import type { TaxEstimate } from "../../../src/lib/propertyTax";
import { displayable, listingContact, type Row } from "./bridgeQuery";
import { taxEstimate } from "./propertyTax";

export interface RawClosedSale extends Row {
  ListingKey?: unknown;
  ListingId?: unknown;
  City?: unknown;
  CountyOrParish?: unknown;
  ClosePrice?: unknown;
  CloseDate?: unknown;
  BedroomsTotal?: unknown;
  BathroomsTotalDecimal?: unknown;
  LivingArea?: unknown;
  PropertyType?: unknown;
  PropertySubType?: unknown;
  StandardStatus?: unknown;
  ListOfficeName?: unknown;
  SubdivisionName?: unknown;
}

export type ClosedSaleCounty = "Miami-Dade" | "Broward";

export interface ClosedSale {
  key: string;
  city: string;
  county: ClosedSaleCounty;
  propertyType: "Single-family" | "Condo" | "Townhouse";
  beds: number | null;
  baths: number | null;
  livingArea: number | null;
  closePrice: number;
  closeDate: string; // YYYY-MM-DD
  listOffice: string;
  /** Listing side's phone or email, when the feed supplies one. */
  listContact?: string;
  /** MLS subdivision / neighborhood name, when the record has one. Never a street address. */
  area?: string;
}

export const CLOSED_TICKER_LIMIT = 30;
export const CITY_SALES_LIMIT = 36;
export const CLOSED_WINDOW_DAYS = 7;
export const MIN_CLOSE_PRICE = 100_000;
export const MAX_CLOSE_PRICE = 60_000_000;
const MIN_PPSF = 75;
const MAX_PPSF = 10_000;
const MAX_PER_CITY = 3;

export const CLOSED_TICKER_CITIES: Record<ClosedSaleCounty, readonly string[]> = {
  "Miami-Dade": [
    "Aventura", "Bal Harbour", "Bay Harbor Islands", "Coral Gables", "Cutler Bay",
    "Doral", "Golden Beach", "Hialeah", "Homestead", "Kendall", "Key Biscayne", "Miami",
    "Miami Beach", "Miami Gardens", "Miami Lakes", "Miami Shores", "North Bay Village",
    "North Miami", "North Miami Beach", "Palmetto Bay", "Pinecrest", "South Miami",
    "Sunny Isles Beach", "Surfside",
  ],
  Broward: [
    "Coconut Creek", "Cooper City", "Coral Springs", "Dania Beach", "Davie",
    "Deerfield Beach", "Fort Lauderdale", "Hallandale Beach", "Hollywood",
    "Lauderdale-by-the-Sea", "Lighthouse Point", "Margate", "Miramar", "Oakland Park",
    "Parkland", "Pembroke Pines", "Plantation", "Pompano Beach", "Southwest Ranches",
    "Sunrise", "Tamarac", "Weston", "Wilton Manors",
  ],
};

export const CLOSED_TICKER_CITY_LIST = Object.values(CLOSED_TICKER_CITIES).flat();

const CITY_TO_COUNTY = new Map<string, ClosedSaleCounty>();
for (const [county, cities] of Object.entries(CLOSED_TICKER_CITIES) as [ClosedSaleCounty, readonly string[]][]) {
  for (const city of cities) CITY_TO_COUNTY.set(city.toLowerCase(), county);
}

const SUBTYPE_LABEL: Record<string, ClosedSale["propertyType"]> = {
  "Single Family Residence": "Single-family",
  Condominium: "Condo",
  Townhouse: "Townhouse",
};

/** Title-cases an MLS subdivision name ("BRICKELL KEY TWO" -> "Brickell Key Two"). */
export function neighborhoodName(value: unknown, city: string): string {
  // MLS records sometimes list two names ("Isles At Weston,Isles Of Weston") or end in "-".
  // Prefer a community name over a plat label ("Sector 5 Parcel 23,Laguna Springs" -> "Laguna Springs").
  const names = typeof value === "string"
    ? value.split(",").map((part) => part.replace(/\s+/g, " ").replace(/[\s\-–.,;:#]+$/, "").trim()).filter(Boolean)
    : [];
  const platLabel = /^(sectors?|bldg|building|parcels?|plat|add(ition)?|replat|sec(tion)?|tract|unit|phase)\b|\bplat\b/i;
  const raw = names.find((name) => !platLabel.test(name)) ?? names[0] ?? "";
  if (!raw || raw.length > 48 || /\d{3,}/.test(raw)) return "";
  if (raw.toLowerCase() === city.toLowerCase()) return "";
  if (/^(none|n\/a|na|not applicable|no subdivision|unknown)$/i.test(raw)) return "";
  return raw
    .toLowerCase()
    .replace(/\b([a-z])/g, (c) => c.toUpperCase())
    .replace(/\b(Ii|Iii|Iv|Vi|Vii|Viii|Cc)\b/g, (word) => word.toUpperCase());
}

/** Canonical city name and county for a ticker city, or null when it is not one. */
export function tickerCity(value: unknown): { city: string; county: ClosedSaleCounty } | null {
  const wanted = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!wanted) return null;
  for (const [county, cities] of Object.entries(CLOSED_TICKER_CITIES) as [ClosedSaleCounty, readonly string[]][]) {
    const city = cities.find((name) => name.toLowerCase() === wanted);
    if (city) return { city, county };
  }
  return null;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function finite(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : null;
}

/** YYYY-MM-DD in UTC for a Date. */
export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** The inclusive close-date window ending on `now`'s UTC day. */
export function closedWindow(now: Date, days = CLOSED_WINDOW_DAYS): { from: string; to: string } {
  const to = isoDay(now);
  const fromDate = new Date(Date.parse(`${to}T00:00:00Z`) - (days - 1) * 86_400_000);
  return { from: isoDay(fromDate), to };
}

export type ClosedTickerPeriod = "week" | "month";

/**
 * Month-to-date window ("Sold · December 2026"): the 1st of `now`'s UTC month
 * through `now`'s UTC day. Early in a month there may be too few closings, so
 * callers fall back to `trailingWindow` and the page then says "Recently sold".
 */
export function monthWindow(now: Date): { from: string; to: string } {
  const to = isoDay(now);
  return { from: `${to.slice(0, 7)}-01`, to };
}

/** Trailing 30-day fallback for the first days of a month. */
export function trailingWindow(now: Date): { from: string; to: string } {
  return closedWindow(now, 30);
}

export function parsePeriod(value: unknown): ClosedTickerPeriod {
  return value === "month" ? "month" : "week";
}

/** OData filter for the Bridge request. */
export function closedSalesFilter(
  window: { from: string; to: string },
  cities: readonly string[] = CLOSED_TICKER_CITY_LIST,
): string {
  return [
    "StandardStatus eq 'Closed'",
    "PropertyType eq 'Residential'",
    "(PropertySubType eq 'Single Family Residence' or PropertySubType eq 'Condominium' or PropertySubType eq 'Townhouse')",
    `CloseDate ge ${window.from}`,
    `CloseDate le ${window.to}`,
    `ClosePrice ge ${MIN_CLOSE_PRICE}`,
    `(${cities.map((city) => `City eq '${city.replace(/'/g, "''")}'`).join(" or ")})`,
  ].join(" and ");
}

export function normalizeClosedSale(raw: RawClosedSale, window: { from: string; to: string }): ClosedSale | null {
  const key = text(raw.ListingKey) || text(raw.ListingId);
  const city = text(raw.City);
  const county = CITY_TO_COUNTY.get(city.toLowerCase());
  const subtype = SUBTYPE_LABEL[text(raw.PropertySubType)];
  const price = finite(raw.ClosePrice);
  const closeDate = text(raw.CloseDate).slice(0, 10);
  const area = finite(raw.LivingArea);
  const listOffice = text(raw.ListOfficeName);

  if (!key || !county || !subtype || !listOffice || !displayable(raw)) return null;
  if (text(raw.StandardStatus) !== "Closed" || text(raw.PropertyType) !== "Residential") return null;
  if (price === null || price < MIN_CLOSE_PRICE || price > MAX_CLOSE_PRICE) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(closeDate) || closeDate < window.from || closeDate > window.to) return null;
  if (area !== null && area > 0) {
    const ppsf = price / area;
    if (ppsf < MIN_PPSF || ppsf > MAX_PPSF) return null;
  }
  const beds = finite(raw.BedroomsTotal);
  const baths = finite(raw.BathroomsTotalDecimal);
  const neighborhood = neighborhoodName(raw.SubdivisionName, city);
  const listContact = listingContact(raw);

  return {
    key,
    city: CLOSED_TICKER_CITIES[county].find((name) => name.toLowerCase() === city.toLowerCase()) ?? city,
    county,
    propertyType: subtype,
    beds: beds !== null && beds >= 0 && beds < 30 ? beds : null,
    baths: baths !== null && baths > 0 && baths < 30 ? baths : null,
    livingArea: area !== null && area > 0 ? Math.round(area) : null,
    closePrice: price,
    closeDate,
    listOffice,
    ...(listContact ? { listContact } : {}),
    ...(neighborhood ? { area: neighborhood } : {}),
  };
}

/** One city's closings in the window: validated, de-duplicated, newest first, no per-city cap. */
export function selectCitySales(
  raw: RawClosedSale[],
  window: { from: string; to: string },
  limit = CITY_SALES_LIMIT,
): ClosedSale[] {
  const seen = new Set<string>();
  return raw
    .map((item) => normalizeClosedSale(item, window))
    .filter((sale): sale is ClosedSale => sale !== null)
    .sort((a, b) => (a.closeDate === b.closeDate ? b.closePrice - a.closePrice : a.closeDate < b.closeDate ? 1 : -1))
    .filter((sale) => {
      const id = sale.key.toLowerCase();
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    })
    .slice(0, limit);
}

/**
 * Validates, de-duplicates and returns a varied sample: newest closings first
 * (or, for the month band, the month's top closings by price, so the band
 * spans the whole month instead of only the latest day), at most
 * MAX_PER_CITY per city, alternating Miami-Dade and Broward.
 */
export function selectClosedSales(
  raw: RawClosedSale[],
  window: { from: string; to: string },
  limit = CLOSED_TICKER_LIMIT,
  sortBy: "newest" | "price" = "newest",
): ClosedSale[] {
  const seen = new Set<string>();
  const perCity = new Map<string, number>();
  const byCounty: Record<ClosedSaleCounty, ClosedSale[]> = { "Miami-Dade": [], Broward: [] };
  const valid = raw
    .map((item) => normalizeClosedSale(item, window))
    .filter((sale): sale is ClosedSale => sale !== null)
    .sort((a, b) => sortBy === "price"
      ? b.closePrice - a.closePrice || (a.closeDate < b.closeDate ? 1 : -1)
      : (a.closeDate === b.closeDate ? b.closePrice - a.closePrice : a.closeDate < b.closeDate ? 1 : -1));
  for (const sale of valid) {
    const id = sale.key.toLowerCase();
    if (seen.has(id)) continue;
    seen.add(id);
    const cityKey = sale.city.toLowerCase();
    const count = perCity.get(cityKey) ?? 0;
    if (count >= MAX_PER_CITY) continue;
    perCity.set(cityKey, count + 1);
    byCounty[sale.county].push(sale);
  }
  const selected: ClosedSale[] = [];
  const order: ClosedSaleCounty[] = ["Miami-Dade", "Broward"];
  for (let i = 0; selected.length < limit; i += 1) {
    let added = false;
    for (const county of order) {
      const next = byCounty[county][i];
      if (!next) continue;
      selected.push(next);
      added = true;
      if (selected.length === limit) break;
    }
    if (!added) break;
  }
  return selected;
}

/* ── Homes under contract ───────────────────────────────────────────────── */

export interface PendingHome extends Omit<ClosedSale, "closePrice" | "closeDate"> {
  /** Asking price. The contract price stays private until closing. */
  askingPrice: number;
  /** YYYY-MM-DD the home went under contract, or "" when the feed does not say. */
  contractDate: string;
  tax: TaxEstimate;
}

/** Fields that may carry the under-contract date; which exist varies by dataset. */
export const CONTRACT_DATE_FIELDS = ["PurchaseContractDate", "PendingTimestamp", "StatusChangeTimestamp"] as const;

/** OData filter for homes the MLS lists as pending. */
export function pendingFilter(cities: readonly string[] = CLOSED_TICKER_CITY_LIST): string {
  return [
    "StandardStatus eq 'Pending'",
    "PropertyType eq 'Residential'",
    "(PropertySubType eq 'Single Family Residence' or PropertySubType eq 'Condominium' or PropertySubType eq 'Townhouse')",
    `ListPrice ge ${MIN_CLOSE_PRICE}`,
    `(${cities.map((city) => `City eq '${city.replace(/'/g, "''")}'`).join(" or ")})`,
  ].join(" and ");
}

export function normalizePending(raw: RawClosedSale, today: string): PendingHome | null {
  if (text(raw.StandardStatus) !== "Pending") return null;
  // Reuse every closed-sale check (city, type, attribution, opt-out, price sanity) on the asking price.
  const checked = normalizeClosedSale(
    { ...raw, StandardStatus: "Closed", ClosePrice: raw.ListPrice, CloseDate: today },
    { from: today, to: today },
  );
  if (!checked) return null;
  const { closePrice, closeDate: _unused, ...home } = checked;
  const contractDate = CONTRACT_DATE_FIELDS
    .map((field) => text(raw[field]).slice(0, 10))
    .find((day) => /^\d{4}-\d{2}-\d{2}$/.test(day) && day <= today) ?? "";
  return { ...home, askingPrice: closePrice, contractDate, tax: taxEstimate(home.county, closePrice) };
}

/** Newest contracts first; homes without a date go last. */
export function selectPending(raw: RawClosedSale[], today: string, limit: number): PendingHome[] {
  const byKey = new Map<string, PendingHome>();
  for (const item of raw) {
    const home = normalizePending(item, today);
    if (home && !byKey.has(home.key.toLowerCase())) byKey.set(home.key.toLowerCase(), home);
  }
  return [...byKey.values()]
    .sort((a, b) => (a.contractDate === b.contractDate ? b.askingPrice - a.askingPrice : a.contractDate < b.contractDate ? 1 : -1))
    .slice(0, limit);
}
