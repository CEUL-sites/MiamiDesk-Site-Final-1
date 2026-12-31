import stats from "../data/marketStats.json";

export type PropertyType = "Single Family Homes" | "Condos & Townhouses";
export interface MarketRecord {
  area: string;
  county: string;
  reportType: string;
  period: string;
  medianPrice: number | null;
  closedSales: number | null;
  activeInventory: number | null;
  monthsSupply: number | null;
  medianDaysOnMarket: number | null;
  yoyMedianPriceChange: number | null;
  flagged: boolean;
}

export const COUNTIES = ["Miami-Dade", "Broward", "Palm Beach"] as const;
export const PROPERTY_TYPES: readonly { value: PropertyType; label: string }[] = [
  { value: "Single Family Homes", label: "Single-family homes" },
  { value: "Condos & Townhouses", label: "Condos and townhouses" },
];

export const COUNTY_RECORDS = stats.countyRecords as MarketRecord[];
export const CITY_RECORDS = stats.cityRecords as MarketRecord[];
export const COUNTY_PERIOD = stats.metadata.period;
export const CITY_PERIOD = CITY_RECORDS[0].period;
const QUARTERS: Record<string, string> = { Q1: "January and March", Q2: "April and June", Q3: "July and September", Q4: "October and December" };
/** "July and September 2026", from "Q3 2026". */
export const CITY_MONTHS = CITY_PERIOD.replace(/^Q[1-4]/, (quarter) => QUARTERS[quarter]);
export const SOURCE_URLS = stats.metadata.sourceUrls;

export const typeLabel = (type: string) => PROPERTY_TYPES.find((item) => item.value === type)?.label ?? type;
export const countyRecord = (county: string, type: PropertyType) => COUNTY_RECORDS.find((r) => r.county === county && r.reportType === type);
export const dollars = (value: number | null | undefined) => value == null ? "Not published" : `$${value.toLocaleString("en-US")}`;

/** "Up 8.3%", "Down 2.0%" or "No change", against the same period a year earlier. */
export function yearChange(value: number | null | undefined): string {
  if (value == null) return "Not published";
  const percent = Math.abs(value * 100).toFixed(1);
  if (percent === "0.0") return "No change";
  return `${value > 0 ? "Up" : "Down"} ${percent}%`;
}

/** MIAMI REALTORS® classification: under 6 months of supply is a seller's market, 6 to 9 balanced, over 9 a buyer's market. */
export function marketCondition(supply: number | null | undefined): string {
  if (supply == null) return "Not published";
  return supply < 6 ? "Seller’s market" : supply <= 9 ? "Balanced market" : "Buyer’s market";
}

/** What the supply means for an owner. Describes the market, never the result of a sale. */
export function supplyMeaning(supply: number | null | undefined): string {
  if (supply == null) return "";
  if (supply < 6) return "Buyers have fewer homes to choose from. Price still decides which ones they visit.";
  if (supply <= 9) return "Buyers have room to compare. Condition and price carry more weight.";
  return "Buyers have many homes to choose from. Yours needs a clear reason to be seen first.";
}

/** Seller page for a city, where one exists. */
export const CITY_GUIDES: Record<string, string> = {
  Aventura: "/sell-aventura", "Boca Raton": "/sell-boca-raton", "Boynton Beach": "/sell-boynton-beach",
  "Cooper City": "/sell-cooper-city", "Coral Gables": "/sell-coral-gables", "Coral Springs": "/sell-coral-springs",
  Davie: "/sell-davie", "Delray Beach": "/sell-delray-beach", Doral: "/sell-doral", "Fort Lauderdale": "/sell-fort-lauderdale",
  "Hallandale Beach": "/sell-hallandale-beach", Hialeah: "/sell-hialeah", Kendall: "/sell-kendall",
  "Lighthouse Point": "/sell-lighthouse-point", "Miami (City)": "/sell-miami", Miramar: "/sell-miramar", "North Miami": "/sell-north-miami",
  "Palm Beach Gardens": "/sell-palm-beach-gardens", "Pembroke Pines": "/sell-pembroke-pines", Plantation: "/sell-plantation",
  "Pompano Beach": "/sell-pompano-beach", "Royal Palm Beach": "/sell-royal-palm-beach", Sunrise: "/sell-sunrise",
  Tamarac: "/sell-tamarac", Wellington: "/sell-wellington", Weston: "/sell-weston",
};

/** Names as people say them. The town keeps its name apart, because Palm Beach is also a county here. */
export const cityName = (area: string) => area === "Palm Beach (Town)" ? "Town of Palm Beach" : area.replace(" (City)", "");

/** Records marked in the source data, plus any with under 50 sales in the quarter or a price change of 25% or more. */
export const needsCare = (record: MarketRecord) =>
  record.flagged || (record.closedSales ?? 0) < 50 || Math.abs(record.yoyMedianPriceChange ?? 0) >= 0.25;
export const CARE_NOTE = "Few sales, a large price change or many homes for sale this quarter. Read these figures with care.";
