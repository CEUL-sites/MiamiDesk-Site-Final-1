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
  /** Listing side's phone or email. IDX rules want it beside the firm name. */
  listContact?: string;
  /** MLS subdivision / neighborhood name, when present. */
  area?: string;
}

export interface ClosedSalesResponse {
  value?: TickerClosedSale[];
  live?: boolean;
  window?: { from?: string; to?: string };
  period?: TickerPeriod;
}

export type TickerPeriod = "week" | "month";
export type TickerLang = "en" | "es";

const TYPE_ES: Record<TickerClosedSale["propertyType"], string> = {
  "Single-family": "Unifamiliar",
  Condo: "Condominio",
  Townhouse: "Townhouse",
};

/** Property type in the page language. */
export function saleType(sale: TickerClosedSale, lang: TickerLang = "en"): string {
  return lang === "es" ? TYPE_ES[sale.propertyType] : sale.propertyType;
}

const SECONDS_PER_ITEM = 5;

function utcDate(day: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const date = new Date(`${day}T12:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatShortDay(day: string, lang: TickerLang = "en"): string {
  const date = utcDate(day);
  if (!date) return "";
  return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(date);
}

export function formatLongDay(day: string): string {
  const date = utcDate(day);
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(date);
}

/** "4 bd · 3 ba · 2,850 sf" — skips anything the MLS record left blank. */
export function saleSpecs(sale: TickerClosedSale, lang: TickerLang = "en"): string {
  const es = lang === "es";
  const parts: string[] = [];
  if (sale.beds !== null) parts.push(sale.beds === 0 ? (es ? "Estudio" : "Studio") : `${sale.beds} ${es ? "hab" : "bd"}`);
  if (sale.baths !== null) parts.push(`${Number.isInteger(sale.baths) ? sale.baths : sale.baths.toFixed(1)} ${es ? "baños" : "ba"}`);
  if (sale.livingArea !== null) parts.push(`${new Intl.NumberFormat("en-US").format(sale.livingArea)} ${es ? "pies²" : "sf"}`);
  return parts.join(" · ");
}

/** Listing firm with its phone or email (MLS Rules 30.6.12). */
export function saleFirm(sale: TickerClosedSale): string {
  return [sale.listOffice, sale.listContact].filter(Boolean).join(", ");
}

export function salePrice(sale: TickerClosedSale): string {
  return formatPrice(sale.closePrice);
}

/** One-line reading of an item, for its accessible label. */
export function saleLabel(sale: TickerClosedSale, lang: TickerLang = "en"): string {
  const specs = saleSpecs(sale, lang);
  if (lang === "es") {
    return [
      `${saleType(sale, "es")} en ${sale.city}`,
      specs,
      `cerrada el ${formatShortDay(sale.closeDate, "es")} en ${salePrice(sale)}`,
      `listado por cortesía de ${saleFirm(sale)}`,
    ].filter(Boolean).join(", ");
  }
  return [
    `${sale.propertyType} in ${sale.city}`,
    specs,
    `closed ${formatShortDay(sale.closeDate)} at ${salePrice(sale)}`,
    `listing courtesy of ${saleFirm(sale)}`,
  ].filter(Boolean).join(", ");
}

/**
 * Band title. A month-to-date window reads "Sold · December 2026"; the
 * early-month 30-day fallback reads "Recently sold"; the week reads "Closed This Week".
 */
export function tickerTitle(
  window: { from?: string; to?: string } | undefined,
  period: TickerPeriod = "week",
  lang: TickerLang = "en",
): string {
  const es = lang === "es";
  if (period === "week") return es ? "Cerradas esta semana" : "Closed This Week";
  const from = window?.from ?? "";
  const to = window?.to ?? "";
  const start = utcDate(from);
  if (start && from.endsWith("-01") && from.slice(0, 7) === to.slice(0, 7)) {
    const month = new Intl.DateTimeFormat(es ? "es-US" : "en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(start);
    return es ? `Vendidas · ${month}` : `Sold · ${month}`;
  }
  return es ? "Vendidas recientemente" : "Recently Sold";
}

/**
 * Plain statement that these are MLS-wide sales, not Carlos's own. It does not
 * say "not United Realty Group": URG agents' closings can appear in the feed.
 */
export function ownershipDisclosure(lang: TickerLang = "en"): string {
  return lang === "es"
    ? "Ventas cerradas de corredurías de todo el MLS, mostradas como información de mercado. Su inclusión no significa que Carlos Uzcategui haya listado o vendido la propiedad."
    : "Closed sales by brokerages across the MLS, shown as market information. Inclusion does not mean Carlos Uzcategui listed or sold the property.";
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

/** Closed price per living square foot, rounded; null when the record has no living area. */
export function pricePerSqft(sale: TickerClosedSale): number | null {
  return sale.livingArea && sale.livingArea > 0 ? Math.round(sale.closePrice / sale.livingArea) : null;
}

export interface SalesSummary {
  count: number;
  low: number;
  high: number;
  byType: Partial<Record<TickerClosedSale["propertyType"], number>>;
}

/**
 * Describes only the sales actually shown (count and range). It is not a
 * market statistic: no median or average is derived from an IDX sample.
 */
export function salesSummary(sales: TickerClosedSale[]): SalesSummary | null {
  if (sales.length === 0) return null;
  const prices = sales.map((sale) => sale.closePrice);
  const byType: SalesSummary["byType"] = {};
  for (const sale of sales) byType[sale.propertyType] = (byType[sale.propertyType] ?? 0) + 1;
  return { count: sales.length, low: Math.min(...prices), high: Math.max(...prices), byType };
}

/** "December 2026" for a month-to-date window, otherwise "the last 30 days". */
export function periodLabel(window: { from?: string; to?: string } | undefined, lang: TickerLang = "en"): string {
  const title = tickerTitle(window, "month", lang);
  if (title.startsWith("Sold · ")) return title.slice("Sold · ".length);
  if (title.startsWith("Vendidas · ")) return title.slice("Vendidas · ".length);
  return lang === "es" ? "los últimos 30 días" : "the last 30 days";
}
