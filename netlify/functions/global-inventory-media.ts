import {
  inventoryStore,
  isValidId,
  MAX_PHOTOS,
  MEDIA_PREFIX,
  RECORD_PREFIX,
  verifyAdminRequest,
  type GlobalInventoryRecord,
} from "./_shared/globalInventory";

export default async (request: Request) => {
  if (request.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }

  const url = new URL(request.url);
  const id = (url.searchParams.get("id") || "").trim();
  const idx = Number(url.searchParams.get("idx"));

  if (!isValidId(id) || !Number.isInteger(idx) || idx < 0 || idx >= MAX_PHOTOS) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const store = inventoryStore();
    const record = (await store.get(`${RECORD_PREFIX}${id}`, {
      type: "json",
    })) as GlobalInventoryRecord | null;

    if (!record) {
      return new Response("Not found", { status: 404 });
    }

    // Pending or rejected property photos are never served publicly.
    // Only approved records (or authenticated admin preview requests) can read media.
    const isApproved = record.status === "approved";
    if (!isApproved) {
      const admin = verifyAdminRequest(request);
      if (!admin.ok) {
        return new Response("Not found", { status: 404 });
      }
    }

    const blob = await store.getWithMetadata(`${MEDIA_PREFIX}${id}/${idx}`, {
      type: "arrayBuffer",
    });
    if (!blob || !blob.data) {
      return new Response("Not found", { status: 404 });
    }

    const contentType =
      typeof blob.metadata?.contentType === "string" ? blob.metadata.contentType : "image/webp";

    const headers: Record<string, string> = {
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff",
    };

    if (isApproved) {
      // Durable CDN caching ensures each approved photo invokes this function once
      // and serves from Netlify's edge CDN thereafter, keeping credit usage minimal.
      headers["Cache-Control"] = "public, max-age=31536000, immutable";
      headers["Netlify-CDN-Cache-Control"] = "public, max-age=31536000, durable";
    } else {
      headers["Cache-Control"] = "private, no-store";
    }

    return new Response(blob.data, { status: 200, headers });
  } catch (err) {
    console.error("global-inventory-media error:", err instanceof Error ? err.message : "unknown");
    return new Response("Not found", { status: 404 });
  }
};
