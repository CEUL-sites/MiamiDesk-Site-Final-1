import type { Handler, HandlerEvent } from "@netlify/functions";
import { connectBlobs } from "./_shared/connectBlobs";
import { getStore } from "@netlify/blobs";
import { FEED_CONFIGS, fetchFeed, hasBridgeToken } from "./_shared/marketFeed";
import { TtlResponseCache } from "./_shared/tickerInventory";

const IDX_DISCLAIMER =
  "Listing information is provided in part by the Miami and South Florida REALTORS® " +
  "and/or BeachesMLS via IDX. Information is deemed reliable but not guaranteed and is " +
  "subject to change without notice. Verify all information before making real estate decisions.";

// Live from Bridge with a 1h in-memory cache, well inside the 12-hour IDX refresh
// requirement. The weekly Blobs copy is only used if Bridge cannot be reached,
// and only while it is less than 12 hours old.
const CACHE_TTL_MS = 60 * 60 * 1000;
const MAX_FALLBACK_AGE_MS = 12 * 60 * 60 * 1000;
const FEED = FEED_CONFIGS[0];
const cache = new TtlResponseCache();

function ok(body: string, cacheStatus?: string) {
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=900",
      ...(cacheStatus ? { "X-Cache": cacheStatus } : {}),
    },
    body,
  };
}

const unavailable = () =>
  JSON.stringify({
    value: [],
    lastUpdated: null,
    stale: true,
    message: "Market feed temporarily unavailable. Request a private property review.",
    disclaimer: IDX_DISCLAIMER,
  });

async function blobFallback(): Promise<string | null> {
  try {
    const data = (await getStore("market-feed").get(FEED.blobKey, { type: "json" })) as
      | { value?: unknown[]; lastUpdated?: string; listingCount?: number }
      | null;
    if (!data?.lastUpdated) return null;
    if (Date.now() - Date.parse(data.lastUpdated) > MAX_FALLBACK_AGE_MS) return null;
    return JSON.stringify({
      value: data.value ?? [],
      lastUpdated: data.lastUpdated,
      listingCount: data.listingCount ?? 0,
      stale: false,
      disclaimer: IDX_DISCLAIMER,
    });
  } catch {
    return null;
  }
}

export const handler: Handler = async (event: HandlerEvent) => {
  connectBlobs(event);
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const cached = cache.get();
  if (cached) return ok(cached, "HIT");

  if (hasBridgeToken()) {
    try {
      const feed = await fetchFeed(FEED);
      const body = JSON.stringify({ ...feed, stale: false, disclaimer: IDX_DISCLAIMER });
      cache.set(body, CACHE_TTL_MS);
      return ok(body, "MISS");
    } catch {
      // fall through to the recent Blobs copy
    }
  }

  return ok((await blobFallback()) ?? unavailable(), "FALLBACK");
};
