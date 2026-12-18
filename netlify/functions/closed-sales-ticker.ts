import type { Handler } from "@netlify/functions";
import {
  CLOSED_TICKER_CITIES,
  closedSalesFilter,
  closedWindow,
  monthWindow,
  parsePeriod,
  selectCitySales,
  selectClosedSales,
  tickerCity,
  trailingWindow,
  type ClosedTickerPeriod,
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
const MIN_CITY_ITEMS = 3;
const cityCaches = new Map<string, TtlResponseCache>();
const MONTH_LIMIT = 40;
const caches: Record<ClosedTickerPeriod, TtlResponseCache> = {
  week: new TtlResponseCache(),
  month: new TtlResponseCache(),
};

const SELECT = [
  "ListingKey", "ListingId", "City", "CountyOrParish", "ClosePrice", "CloseDate",
  "BedroomsTotal", "BathroomsTotalDecimal", "LivingArea", "PropertyType",
  "PropertySubType", "StandardStatus", "ListOfficeName",
].join(",");
// Neighborhood name for the city panels; dropped and retried without if the dataset rejects it.
const SELECT_WITH_AREA = `${SELECT},SubdivisionName`;

export interface ClosedSalesPayload {
  value: ClosedSale[];
  live: boolean;
  window: { from: string; to: string };
  period: ClosedTickerPeriod;
  source: string;
  fetchedAt: string;
  error?: string;
}

async function fetchCounty(
  fetchImpl: typeof fetch,
  county: ClosedSaleCounty,
  window: { from: string; to: string },
  orderby = "CloseDate desc",
  cities: readonly string[] = CLOSED_TICKER_CITIES[county],
  select = SELECT,
) {
  // One request per county so the busier county cannot crowd the other out of $top.
  const filter = closedSalesFilter(window, cities);
  const params = new URLSearchParams({
    $filter: filter,
    $orderby: orderby,
    $top: "200",
    $select: select,
  });
  const response = await fetchImpl(`${BRIDGE_BASE}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${BRIDGE_TOKEN}` },
  });
  if (!response.ok) throw Object.assign(new Error(`Bridge IDX responded ${response.status}`), { status: response.status });
  const data = await response.json();
  return (data?.value ?? []) as RawClosedSale[];
}

async function salesIn(fetchImpl: typeof fetch, window: { from: string; to: string }, period: ClosedTickerPeriod) {
  // Week: newest closings. Month: the month's top closings by price, so the
  // band covers the whole month rather than only the most recent day.
  const orderby = period === "month" ? "ClosePrice desc" : "CloseDate desc";
  const [dade, broward] = await Promise.all([
    fetchCounty(fetchImpl, "Miami-Dade", window, orderby),
    fetchCounty(fetchImpl, "Broward", window, orderby),
  ]);
  return period === "month"
    ? selectClosedSales([...dade, ...broward], window, MONTH_LIMIT, "price")
    : selectClosedSales([...dade, ...broward], window);
}

export async function loadClosedSales(
  fetchImpl: typeof fetch,
  now = new Date(),
  period: ClosedTickerPeriod = "week",
): Promise<ClosedSalesPayload> {
  let window = period === "month" ? monthWindow(now) : closedWindow(now);
  let value = await salesIn(fetchImpl, window, period);
  if (period === "month" && value.length < MIN_ITEMS) {
    // First days of a month: show the trailing 30 days instead; the page labels it "Recently sold".
    window = trailingWindow(now);
    value = await salesIn(fetchImpl, window, period);
  }
  const live = value.length >= MIN_ITEMS;
  return {
    value: live ? value : [],
    live,
    window,
    period,
    source: "Bridge IDX / Southeast Florida MLS (SEFMLS), Miami and South Florida REALTORS®",
    fetchedAt: now.toISOString(),
    ...(live ? {} : { error: "not_enough_closed_sales" }),
  };
}

async function citySalesIn(
  fetchImpl: typeof fetch,
  place: { city: string; county: ClosedSaleCounty },
  window: { from: string; to: string },
) {
  let raw;
  try {
    raw = await fetchCounty(fetchImpl, place.county, window, "CloseDate desc", [place.city], SELECT_WITH_AREA);
  } catch (error) {
    if ((error as { status?: number }).status !== 400) throw error;
    raw = await fetchCounty(fetchImpl, place.county, window, "CloseDate desc", [place.city], SELECT);
  }
  return selectCitySales(raw, window);
}

/** One city's month-to-date closings, for the "What homes sold for in <City>" panels. */
export async function loadCitySales(
  fetchImpl: typeof fetch,
  place: { city: string; county: ClosedSaleCounty },
  now = new Date(),
): Promise<ClosedSalesPayload & { city: string }> {
  let window = monthWindow(now);
  let value = await citySalesIn(fetchImpl, place, window);
  if (value.length < MIN_CITY_ITEMS) {
    window = trailingWindow(now);
    value = await citySalesIn(fetchImpl, place, window);
  }
  const live = value.length >= MIN_CITY_ITEMS;
  return {
    value: live ? value : [],
    live,
    window,
    period: "month",
    city: place.city,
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
  const period = parsePeriod(event.queryStringParameters?.period);
  const cityParam = event.queryStringParameters?.city;
  const place = cityParam ? tickerCity(cityParam) : null;
  if (cityParam && !place) return json(400, JSON.stringify({ value: [], live: false, error: "unknown_city" }), "no-store");
  let cache = caches[period];
  if (place) {
    cache = cityCaches.get(place.city) ?? new TtlResponseCache();
    cityCaches.set(place.city, cache);
  }
  const cached = cache.get();
  if (cached) return json(200, cached, "public, max-age=1800", "HIT");
  try {
    const payload = place ? await loadCitySales(fetch, place) : await loadClosedSales(fetch, new Date(), period);
    const body = JSON.stringify(payload);
    cache.set(body, CACHE_TTL_MS);
    return json(200, body, "public, max-age=1800", "MISS");
  } catch (error) {
    const detail = error instanceof Error ? error.message.slice(0, 80) : "unknown";
    return json(502, JSON.stringify({ value: [], live: false, error: "fetch_failed", detail }), "no-store");
  }
};
