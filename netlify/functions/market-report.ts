import type { Handler } from "@netlify/functions";
import {
  CLOSED_TICKER_CITIES,
  CONTRACT_DATE_FIELDS,
  closedSalesFilter,
  isoDay,
  monthWindow,
  pendingFilter,
  selectCitySales,
  selectPending,
  tickerCity,
  trailingWindow,
  type ClosedSale,
  type ClosedSaleCounty,
  type PendingHome,
  type RawClosedSale,
} from "./_shared/closedSalesTicker";
import { CONTACT_FIELDS, OPT_OUT_FIELDS, bridgeQuery } from "./_shared/bridgeQuery";
import { TtlResponseCache } from "./_shared/tickerInventory";

// Individual closed and pending homes for /market-report. It returns records
// only: market statistics on that page are transcribed from the published
// MIAMI REALTORS® report, never computed from this sample.

const BRIDGE_TOKEN = process.env.BRIDGE_API_TOKEN ?? "";
const BRIDGE_DATASET_ID = (process.env.BRIDGE_DATASET_ID ?? "miamire").trim();
const BRIDGE_BASE = `https://api.bridgedataoutput.com/api/v2/OData/${BRIDGE_DATASET_ID}/Property`;
// Pending homes change during the day; 4 hours is well inside the 12-hour IDX refresh rule.
const CACHE_TTL_MS = 4 * 60 * 60 * 1000;
const PER_COUNTY = 30;
const CITY_LIMIT = 60;
const MIN_ITEMS = 3;

const REQUIRED = [
  "ListingKey", "ListingId", "City", "CountyOrParish", "ListPrice", "ClosePrice", "CloseDate",
  "BedroomsTotal", "BathroomsTotalDecimal", "LivingArea", "PropertyType",
  "PropertySubType", "StandardStatus", "ListOfficeName", "ModificationTimestamp",
];
const OPTIONAL = [...OPT_OUT_FIELDS, ...CONTACT_FIELDS, "SubdivisionName"];

export type ReportStatus = "closed" | "pending";

export interface MarketReportPayload {
  status: ReportStatus;
  closed: ClosedSale[];
  pending: PendingHome[];
  live: boolean;
  window: { from: string; to: string };
  fetchedAt: string;
}

const caches = new Map<string, TtlResponseCache>();

export async function loadMarketReport(
  fetchImpl: typeof fetch,
  status: ReportStatus,
  place: { city: string; county: ClosedSaleCounty } | null,
  now = new Date(),
): Promise<MarketReportPayload> {
  // One request per county so the busier county cannot crowd the other out.
  const groups = place ? [[place.city]] : [CLOSED_TICKER_CITIES["Miami-Dade"], CLOSED_TICKER_CITIES.Broward];
  const limit = place ? CITY_LIMIT : PER_COUNTY;
  const today = isoDay(now);
  const query = async (filter: string, orderby: string, extra: readonly string[] = []) =>
    (await bridgeQuery(fetchImpl, {
      base: BRIDGE_BASE, token: BRIDGE_TOKEN, filter, orderby, top: 200,
      required: REQUIRED, optional: [...OPTIONAL, ...extra],
    })).rows as RawClosedSale[];

  const base = { status, closed: [], pending: [], fetchedAt: now.toISOString() };
  if (status === "pending") {
    const lists = await Promise.all(groups.map(async (cities) =>
      selectPending(await query(pendingFilter(cities), "ModificationTimestamp desc", CONTRACT_DATE_FIELDS), today, limit)));
    const pending = lists.flat().sort((a, b) => (a.contractDate < b.contractDate ? 1 : a.contractDate > b.contractDate ? -1 : 0));
    return { ...base, pending, live: pending.length > 0, window: { from: today, to: today } };
  }

  const closedIn = async (window: { from: string; to: string }) => {
    const lists = await Promise.all(groups.map(async (cities) =>
      selectCitySales(await query(closedSalesFilter(window, cities), "CloseDate desc"), window, limit)));
    return lists.flat().sort((a, b) => (a.closeDate < b.closeDate ? 1 : a.closeDate > b.closeDate ? -1 : 0));
  };
  let window = monthWindow(now);
  let closed = await closedIn(window);
  if (closed.length < MIN_ITEMS) {
    // First days of a month: use the trailing 30 days; the page prints the exact dates.
    window = trailingWindow(now);
    closed = await closedIn(window);
  }
  return { ...base, closed, live: closed.length > 0, window };
}

const json = (statusCode: number, body: string, cacheControl = "no-store") => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": cacheControl },
  body,
});

export const handler: Handler = async (event) => {
  if (event.httpMethod && event.httpMethod !== "GET") return json(405, JSON.stringify({ error: "method_not_allowed" }));
  if (!BRIDGE_TOKEN) return json(503, JSON.stringify({ live: false, error: "not_configured" }));
  const status: ReportStatus = event.queryStringParameters?.status === "pending" ? "pending" : "closed";
  const cityParam = event.queryStringParameters?.city;
  const place = cityParam ? tickerCity(cityParam) : null;
  if (cityParam && !place) return json(400, JSON.stringify({ live: false, error: "unknown_city" }));

  const key = `${status}|${place?.city ?? ""}`;
  const cache = caches.get(key) ?? new TtlResponseCache();
  caches.set(key, cache);
  const cached = cache.get();
  if (cached) return json(200, cached, "public, max-age=1800");
  try {
    const body = JSON.stringify(await loadMarketReport(fetch, status, place));
    cache.set(body, CACHE_TTL_MS);
    return json(200, body, "public, max-age=1800");
  } catch (error) {
    const detail = error instanceof Error ? error.message.slice(0, 80) : "unknown";
    return json(502, JSON.stringify({ live: false, error: "fetch_failed", detail }));
  }
};
