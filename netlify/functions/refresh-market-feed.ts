import type { Handler, HandlerEvent } from "@netlify/functions";
import { connectBlobs } from "./_shared/connectBlobs";
import { getStore } from "@netlify/blobs";

import { FEED_CONFIGS, fetchFeed, hasBridgeToken } from "./_shared/marketFeed";

const REFRESH_SECRET = process.env.MARKET_FEED_REFRESH_SECRET ?? "";

export const handler: Handler = async (event: HandlerEvent) => {
  connectBlobs(event);
  // ── 503 if Bridge token not configured ─────────────────────────────────────
  if (!hasBridgeToken()) {
    return {
      statusCode: 503,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: false, error: "BRIDGE_API_TOKEN not configured" }),
    };
  }

  // ── Auth: HTTP POST requires x-refresh-secret header ──────────────────────
  // Scheduled invocations have no httpMethod — allow them through unconditionally.
  if (event.httpMethod) {
    if (event.httpMethod !== "POST") {
      return { statusCode: 405, body: "Method Not Allowed" };
    }

    const incomingSecret = event.headers?.["x-refresh-secret"] ?? "";
    if (!REFRESH_SECRET || incomingSecret !== REFRESH_SECRET) {
      return {
        statusCode: 401,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ok: false, error: "Unauthorized" }),
      };
    }
  }

  // ── Fetch and store each feed config ────────────────────────────────────────
  const store = getStore("market-feed");
  const results: { blobKey: string; listingCount: number; lastUpdated: string }[] = [];
  const errors: { blobKey: string; error: string }[] = [];

  for (const config of FEED_CONFIGS) {
    try {
      const feed = await fetchFeed(config);
      await store.setJSON(config.blobKey, {
        value: feed.value,
        lastUpdated: feed.lastUpdated,
        listingCount: feed.listingCount,
      });
      results.push({
        blobKey: config.blobKey,
        listingCount: feed.listingCount,
        lastUpdated: feed.lastUpdated,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      errors.push({ blobKey: config.blobKey, error: message });
    }
  }

  const ok = errors.length === 0;
  const statusCode = ok ? 200 : errors.length === FEED_CONFIGS.length ? 502 : 207;

  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ok,
      results,
      ...(errors.length > 0 ? { errors } : {}),
    }),
  };
};
