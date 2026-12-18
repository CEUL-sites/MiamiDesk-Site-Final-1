/**
 * Weston market feed (/listings): shared by the live reader (market-feed.ts,
 * 1h in-memory cache) and the scheduled Blobs refresher (refresh-market-feed.ts),
 * which is now only the fallback copy. IDX requires displayed listings to be
 * refreshed at least every 12 hours, so the page must not depend on the weekly copy.
 */
const BRIDGE_TOKEN = process.env.BRIDGE_API_TOKEN ?? "";
const BRIDGE_DATASET = (process.env.BRIDGE_DATASET_ID ?? process.env.BRIDGE_DATASET ?? "miamire").trim();
const BRIDGE_BASE = process.env.BRIDGE_BASE_URL
  ?? `https://api.bridgedataoutput.com/api/v2/OData/${BRIDGE_DATASET}/Property`;

export const hasBridgeToken = () => BRIDGE_TOKEN.length > 0;

// ── Feed configuration ────────────────────────────────────────────────────────
// To add more cities, add entries here. Each entry defines:
//   blobKey  – key used in Netlify Blobs store "market-feed"
//   city     – Bridge API City filter value
//   filter   – additional OData $filter fragment (price range, propertyType, etc.)
export interface FeedConfig {
  blobKey: string;
  city: string;
  extraFilter: string;
}

export const FEED_CONFIGS: FeedConfig[] = [
  {
    blobKey: "weston-sfr-850k-1200k",
    city: "Weston",
    extraFilter:
      "PropertyType eq 'Residential' and PropertySubType eq 'Single Family Residence' and StandardStatus eq 'Active' and ListPrice ge 850000 and ListPrice le 1200000",
  },
];

const $SELECT = [
  "ListingId",
  "ListingKey",
  "UnparsedAddress",
  "City",
  "PostalCode",
  "ListPrice",
  "BedroomsTotal",
  "BathroomsTotalDecimal",
  "LivingArea",
  "PropertyType",
  "StandardStatus",
  "DaysOnMarket",
  "ListOfficeName",
  "Media",
].join(",");

export async function fetchFeed(config: FeedConfig): Promise<{
  value: unknown[];
  lastUpdated: string;
  listingCount: number;
}> {
  const $filter = `City eq '${config.city.replace(/'/g, "''")}' and ${config.extraFilter}`;

  const params = new URLSearchParams({
    $filter,
    $orderby: "ModificationTimestamp desc",
    $top: "12",
    $select: $SELECT,
  });

  const res = await fetch(`${BRIDGE_BASE}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${BRIDGE_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error(`Bridge API responded ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  const value: unknown[] = data?.value ?? [];
  const lastUpdated = new Date().toISOString();

  return { value, lastUpdated, listingCount: value.length };
}

