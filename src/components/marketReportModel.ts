/** Pure helpers for the closed and pending homes report (EN and ES). */
import type { TaxEstimate } from "../lib/propertyTax";
import stats from "../data/marketStats.json";
import { formatShortDay, saleSpecs, saleType, sourceNotice, type TickerClosedSale, type TickerLang } from "./closedSalesTickerModel";

export type ReportStatus = "closed" | "pending";
export type HomeType = TickerClosedSale["propertyType"];
export const HOME_TYPES: HomeType[] = ["Single-family", "Townhouse", "Condo"];

export interface ReportPending extends Omit<TickerClosedSale, "closePrice" | "closeDate"> {
  askingPrice: number;
  /** "" when the feed does not say when the home went under contract. */
  contractDate: string;
  tax?: TaxEstimate;
}

export interface MarketReportResponse {
  status?: ReportStatus;
  closed?: TickerClosedSale[];
  pending?: ReportPending[];
  live?: boolean;
  window?: { from?: string; to?: string };
}

/** One row of the chart and table. `price` is the closed price, or the asking price while pending. */
export interface ReportRow {
  key: string;
  city: string;
  area: string;
  type: HomeType;
  specs: string;
  price: number;
  date: string;
  listedBy: string;
  /** Pending homes only. */
  tax?: TaxEstimate;
}

/** Only live, attributed records are shown; anything else is dropped. */
export function reportRows(json: MarketReportResponse, status: ReportStatus, lang: TickerLang): ReportRow[] {
  if (json.live !== true || !sourceNotice(json.window)) return [];
  const records = status === "pending"
    ? (json.pending ?? []).map((home) => ({ home, price: home.askingPrice, date: home.contractDate, tax: home.tax }))
    : (json.closed ?? []).map((home) => ({ home, price: home.closePrice, date: home.closeDate, tax: undefined }));
  return records
    .filter(({ home, price }) => home.city && home.listOffice?.trim() && Number.isFinite(price) && price > 0 && HOME_TYPES.includes(home.propertyType))
    .map(({ home, price, date, tax }) => ({
      key: home.key,
      city: home.city,
      area: home.area ?? "",
      type: home.propertyType,
      specs: saleSpecs({ ...home, closePrice: price, closeDate: date }, lang),
      price,
      date: date ? formatShortDay(date, lang) : "",
      listedBy: [home.listOffice, home.listContact].filter(Boolean).join(", "),
      ...(tax ? { tax } : {}),
    }));
}

export function typeName(type: HomeType, lang: TickerLang): string {
  return saleType({ propertyType: type } as TickerClosedSale, lang);
}

const TICKS = [100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 25_000_000, 60_000_000];

/** Log-scale ticks that enclose every price: homes run from $200K to $20M+. */
export function priceTicks(prices: number[]): number[] {
  if (prices.length === 0) return [];
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  const first = Math.max(0, TICKS.filter((tick) => tick <= low).length - 1);
  const above = TICKS.findIndex((tick) => tick >= high);
  const last = above === -1 ? TICKS.length - 1 : Math.max(above, first + 1);
  return TICKS.slice(first, last + 1);
}

/** Percent along the axis, 0 to 100. */
export function pricePosition(price: number, ticks: number[]): number {
  const low = Math.log(ticks[0]);
  const high = Math.log(ticks[ticks.length - 1]);
  return Math.min(100, Math.max(0, ((Math.log(price) - low) / (high - low)) * 100));
}

/** Stacks dots that would overlap: each takes the first free lane (0 = center, then alternating). */
export function dotLanes(positions: number[], gap = 1.6, lanes = 7): number[] {
  const lastInLane = Array<number>(lanes).fill(-Infinity);
  const result = Array<number>(positions.length).fill(0);
  positions
    .map((position, index) => ({ position, index }))
    .sort((a, b) => a.position - b.position)
    .forEach(({ position, index }) => {
      let lane = lastInLane.findIndex((last) => position - last >= gap);
      if (lane === -1) lane = lastInLane.indexOf(Math.min(...lastInLane));
      lastInLane[lane] = position;
      result[index] = lane;
    });
  return result;
}

export const PUBLISHED_COUNTIES = ["Miami-Dade", "Broward"] as const;
export type PublishedCounty = (typeof PUBLISHED_COUNTIES)[number];
export const PUBLISHED_TYPES = ["Single Family Homes", "Condos & Townhouses"] as const;
export type PublishedType = (typeof PUBLISHED_TYPES)[number];

/** The association's published county figures, transcribed. Never computed from the records on the page. */
export function publishedFigures(county: PublishedCounty, type: PublishedType) {
  const record = stats.countyRecords.find((item) => item.county === county && item.reportType === type);
  if (!record || record.medianPrice === null || record.closedSales === null || record.monthsSupply === null) return null;
  const { sourceUrls } = stats.metadata;
  const source = county === "Broward" ? sourceUrls.find((url) => url.includes("broward")) : sourceUrls.find((url) => url.includes("miami-condo"));
  return {
    medianPrice: record.medianPrice, closedSales: record.closedSales, monthsSupply: record.monthsSupply,
    period: record.period, source: source ?? stats.metadata.sourceUrl,
  };
}
