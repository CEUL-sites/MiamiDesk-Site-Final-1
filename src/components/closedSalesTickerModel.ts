/**
 * Pure display helpers for ClosedSalesTicker, kept DOM-free so
 * `npm run verify:closed-sales-ticker` can assert on them.
 */
import { formatPrice } from "../lib/format";

export interface TickerClosedSale {
  key: string;
  city: string;
  county: "Miami-Dade" | "Broward";
  propertyType: "Single-family" | "Condo" | "Townhouse";
  beds: number | null;
  baths: number | null;
  livingArea: number | null;
  closePrice: number;
  closeDate: string;
  listOffice: string;
}

export interface ClosedSalesResponse {
  value?: TickerClosedSale[];
  live?: boolean;
  window?: { from?: string; to?: string };
}

const SECONDS_PER_ITEM = 5;

function utcDate(day: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const date = new Date(`${day}T12:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatShortDay(day: string): string {
  const date = utcDate(day);
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(date);
}

export function formatLongDay(day: string): string {
  const date = utcDate(day);
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(date);
}

/** "4 bd · 3 ba · 2,850 sf" — skips anything the MLS record left blank. */
export function saleSpecs(sale: TickerClosedSale): string {
  const parts: string[] = [];
  if (sale.beds !== null) parts.push(sale.beds === 0 ? "Studio" : `${sale.beds} bd`);
  if (sale.baths !== null) parts.push(`${Number.isInteger(sale.baths) ? sale.baths : sale.baths.toFixed(1)} ba`);
  if (sale.livingArea !== null) parts.push(`${new Intl.NumberFormat("en-US").format(sale.livingArea)} sf`);
  return parts.join(" · ");
}

export function salePrice(sale: TickerClosedSale): string {
  return formatPrice(sale.closePrice);
}

/** One-line reading of an item, for its accessible label. */
export function saleLabel(sale: TickerClosedSale): string {
  const specs = saleSpecs(sale);
  return [
    `${sale.propertyType} in ${sale.city}`,
    specs,
    `closed ${formatShortDay(sale.closeDate)} at ${salePrice(sale)}`,
    `listing courtesy of ${sale.listOffice}`,
  ].filter(Boolean).join(", ");
}

/** Scroll duration scales with the item count so reading speed stays steady. */
export function tickerDurationSeconds(count: number): number {
  return Math.max(40, count * SECONDS_PER_ITEM);
}

/** SEFMLS source-and-period notice (MLS Rules §15.4). Empty when the window is unknown. */
export function sourceNotice(window: { from?: string; to?: string } | undefined): string {
  const from = window?.from ? formatLongDay(window.from) : "";
  const to = window?.to ? formatLongDay(window.to) : "";
  if (!from || !to) return "";
  return `Based on information from the Southeast Florida MLS (SEFMLS) and Miami and South Florida REALTORS® for the period ${from} through ${to}, provided through IDX.`;
}

/** Only a live payload with enough valid, attributed sales is shown. */
export function usableSales(json: ClosedSalesResponse, minimum = 6): TickerClosedSale[] {
  if (json.live !== true || !Array.isArray(json.value)) return [];
  const sales = json.value.filter((sale) =>
    sale && typeof sale.city === "string" && sale.city.length > 0
    && typeof sale.listOffice === "string" && sale.listOffice.trim().length > 0
    && typeof sale.closePrice === "number" && Number.isFinite(sale.closePrice) && sale.closePrice > 0
    && typeof sale.closeDate === "string" && formatShortDay(sale.closeDate) !== "");
  return sales.length >= minimum && sourceNotice(json.window) ? sales : [];
}
