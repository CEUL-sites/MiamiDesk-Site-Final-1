import type { Handler } from "@netlify/functions";
import {
  CLOSED_TICKER_CITIES,
  closedSalesFilter,
  closedWindow,
  selectClosedSales,
  type ClosedSale,
  type ClosedSaleCounty,
  type RawClosedSale,
} from "./_shared/closedSalesTicker";
import { TtlResponseCache } from "./_shared/tickerInventory";

const BRIDGE_TOKEN = process.env.BRIDGE_API_TOKEN ?? "";
const BRIDGE_DATASET_ID = (process.env.BRIDGE_DATASET_ID ?? "miamire").trim();
const BRIDGE_BASE = `https://api.bridgedataoutput.com/api/v2/OData/${BRIDGE_DATASET_ID}/Property`;
// Closed sales change slowly; 12 hours keeps the band inside the IDX refresh
// requirement without pulling the MLS on every visit.
const CACHE_TTL_MS = 12 * 60 * 60 * 1000;
const MIN_ITEMS = 6;
const cache = new TtlResponseCache();

const SELECT = [
  "ListingKey", "ListingId", "City", "CountyOrParish", "ClosePrice", "CloseDate",
  "BedroomsTotal", "BathroomsTotalDecimal", "LivingArea", "PropertyType",
  "PropertySubType", "StandardStatus", "ListOfficeName",
].join(",");

export interface ClosedSalesPayload {
  value: ClosedSale[];
  live: boolean;
  window: { from: string; to: string };
  source: string;
  fetchedAt: string;
  error?: string;
}

async function fetchCounty(fetchImpl: typeof fetch, county: ClosedSaleCounty, window: { from: string; to: string }) {
  // One request per county so the busier county cannot crowd the other out of $top.
  const filter = closedSalesFilter(window, CLOSED_TICKER_CITIES[county]);
  const params = new URLSearchParams({
    $filter: filter,
    $orderby: "CloseDate desc",
    $top: "200",
    $select: SELECT,
  });
  const response = await fetchImpl(`${BRIDGE_BASE}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${BRIDGE_TOKEN}` },
  });
  if (!response.ok) throw new Error(`Bridge IDX responded ${response.status}`);
  const data = await response.json();
  return (data?.value ?? []) as RawClosedSale[];
}

export async function loadClosedSales(fetchImpl: typeof fetch, now = new Date()): Promise<ClosedSalesPayload> {
  const window = closedWindow(now);
  const [dade, broward] = await Promise.all([
    fetchCounty(fetchImpl, "Miami-Dade", window),
    fetchCounty(fetchImpl, "Broward", window),
  ]);
  const value = selectClosedSales([...dade, ...broward], window);
  const live = value.length >= MIN_ITEMS;
  return {
    value: live ? value : [],
    live,
    window,
    source: "Bridge IDX / Southeast Florida MLS (SEFMLS), Miami and South Florida REALTORS®",
    fetchedAt: now.toISOString(),
    ...(live ? {} : { error: "not_enough_closed_sales" }),
  };
}

function json(statusCode: number, body: string, cacheControl: string, cacheStatus?: string) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": cacheControl,
      ...(cacheStatus ? { "X-Cache": cacheStatus } : {}),
    },
    body,
  };
}

export const handler: Handler = async (event) => {
  if (event.httpMethod && event.httpMethod !== "GET") return json(405, JSON.stringify({ error: "method_not_allowed" }), "no-store");
  if (!BRIDGE_TOKEN) return json(503, JSON.stringify({ value: [], live: false, error: "not_configured" }), "no-store");
  const cached = cache.get();
  if (cached) return json(200, cached, "public, max-age=1800", "HIT");
  try {
    const payload = await loadClosedSales(fetch);
    const body = JSON.stringify(payload);
    cache.set(body, CACHE_TTL_MS);
    return json(200, body, "public, max-age=1800", "MISS");
  } catch (error) {
    const detail = error instanceof Error ? error.message.slice(0, 80) : "unknown";
    return json(502, JSON.stringify({ value: [], live: false, error: "fetch_failed", detail }), "no-store");
  }
};
