import { getStore } from "@netlify/blobs";

import { FEED_CONFIGS, fetchFeed, hasBridgeToken } from "./_shared/marketFeed";

// Netlify's schedule configuration in netlify.toml blocks direct URL invocation.
// The modern runtime also supplies the complete Blobs context for strong reads.
export default async () => {
  // ── 503 if Bridge token not configured ─────────────────────────────────────
  if (!hasBridgeToken()) {
    return Response.json(
      { ok: false, error: "BRIDGE_API_TOKEN not configured" },
      { status: 503 }
    );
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
  const status = ok ? 200 : errors.length === FEED_CONFIGS.length ? 502 : 207;

  return Response.json(
    {
      ok,
      results,
      ...(errors.length > 0 ? { errors } : {}),
    },
    { status }
  );
};
