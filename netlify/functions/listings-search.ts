import type { Handler, HandlerEvent } from "@netlify/functions";
import { BridgeError, CONTACT_FIELDS, OPT_OUT_FIELDS, bridgeQuery } from "./_shared/bridgeQuery";
import { PER_PAGE, parseSearch, publicListing } from "./_shared/listingSearch";

const BRIDGE_TOKEN = process.env.BRIDGE_API_TOKEN ?? "";
// Dataset slug is configurable so this matches every other Bridge function.
// Default "miamire" (Miami Realtors Exchange); override via BRIDGE_DATASET_ID.
const BRIDGE_DATASET_ID = (process.env.BRIDGE_DATASET_ID ?? "miamire").trim();
const BRIDGE_BASE = `https://api.bridgedataoutput.com/api/v2/OData/${BRIDGE_DATASET_ID}/Property`;

const cache: Map<string, { body: string; expires: number }> = new Map();
const CACHE_TTL_MS = 1800 * 1000; // 30-minute cache for listings page
const MAX_CACHED = 200;

const REQUIRED = [
  "ListingId", "ListingKey", "UnparsedAddress", "City", "StateOrProvince", "PostalCode", "ListPrice",
  "BedroomsTotal", "BathroomsTotalDecimal", "LivingArea", "PropertyType", "PropertySubType",
  "StandardStatus", "DaysOnMarket", "ListOfficeName", "ModificationTimestamp", "Media",
];
const OPTIONAL = [...OPT_OUT_FIELDS, ...CONTACT_FIELDS, "CountyOrParish", "Latitude", "Longitude", "Coordinates"];

const json = (statusCode: number, body: string, cacheStatus?: string) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    "Cache-Control": statusCode === 200 ? "public, max-age=1800" : "no-store",
    ...(cacheStatus ? { "X-Cache": cacheStatus } : {}),
  },
  body,
});

export const handler: Handler = async (event: HandlerEvent) => {
  if (event.httpMethod !== "GET") return { statusCode: 405, body: "Method Not Allowed" };
  if (!BRIDGE_TOKEN) return json(503, JSON.stringify({ error: "not_configured" }));

  const search = parseSearch(event.queryStringParameters ?? {});
  if (!search) return json(400, JSON.stringify({ error: "Invalid zone" }));

  const cacheKey = `${search.filter}|${search.orderby}|${search.page}`;
  const cached = cache.get(cacheKey);
  if (cached && cached.expires > Date.now()) return json(200, cached.body, "HIT");

  try {
    const { rows, count } = await bridgeQuery(fetch, {
      base: BRIDGE_BASE,
      token: BRIDGE_TOKEN,
      filter: search.filter,
      orderby: search.orderby,
      top: PER_PAGE,
      skip: (search.page - 1) * PER_PAGE,
      count: true,
      required: REQUIRED,
      optional: OPTIONAL,
    });
    const value = rows.map((row) => publicListing(row, search.byAddress)).filter((row) => row !== null);
    const body = JSON.stringify({
      value,
      totalCount: count ?? value.length,
      // Rows the MLS returned for this page, before opt-outs, so paging knows when the feed ends.
      fetched: rows.length,
      lastUpdated: new Date().toISOString(),
      page: search.page,
      perPage: PER_PAGE,
    });
    if (cache.size >= MAX_CACHED) cache.delete(cache.keys().next().value as string);
    cache.set(cacheKey, { body, expires: Date.now() + CACHE_TTL_MS });
    return json(200, body, "MISS");
  } catch (error) {
    const status = error instanceof BridgeError ? error.status : 500;
    return json(status, JSON.stringify({ error: status === 500 ? "Search failed" : `Bridge error: ${status}` }));
  }
};
