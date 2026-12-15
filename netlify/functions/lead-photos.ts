import { getStore } from "@netlify/blobs";
import type { HandlerEvent } from "@netlify/functions";
import { isForbiddenOrigin, rateLimit } from "./_shared/requestGuard";
import {
  LEAD_PHOTO_STORE,
  MAX_PHOTO_SLOTS,
  MAX_LEAD_PHOTO_BYTES,
  isPhotoBatch,
  photoKey,
  sniffImageType,
} from "./_shared/leadPhotos.mjs";

// Receives ONE optional property photo for a lead form and holds it in Blobs
// until the HubSpot sync attaches it to the contact (see _shared/leadPhotos.mjs).
//
//   POST /.netlify/functions/lead-photos?batch=<id>&index=<1-9>
//   body: the image bytes (the browser has already resized it to a JPEG)
//   DELETE (same query): the visitor removed that photo before sending
//
// Guards: allowlisted browser Origin only, per-IP rate limit, batch id format
// and age, slot 1-9, size cap, and the bytes must really be an image. The
// photo is private: nothing here ever serves it back.

const json = (status: number, body: Record<string, unknown>, origin = "") =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...(origin ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {}),
    },
  });

export default async (request: Request) => {
  const origin = request.headers.get("origin") ?? "";
  // A shim so the shared Lambda-style guards can read the headers they use.
  const event = {
    headers: {
      origin,
      "x-nf-client-connection-ip": request.headers.get("x-nf-client-connection-ip") ?? undefined,
      "x-forwarded-for": request.headers.get("x-forwarded-for") ?? undefined,
    },
  } as unknown as HandlerEvent;

  if (request.method !== "POST" && request.method !== "DELETE") return json(405, { error: "method_not_allowed" });
  // Browsers always send Origin on a cross-context or same-origin fetch POST;
  // a missing one means a script, not a visitor filling in the form.
  if (!origin || isForbiddenOrigin(event)) return json(403, { error: "forbidden" });
  // 5 photos per form; a generous allowance for re-picks and a second form.
  const retryAfter = rateLimit(event, "lead-photos", 30, 10 * 60 * 1000);
  if (retryAfter !== null) return json(429, { error: "rate_limited", retryAfter }, origin);

  const url = new URL(request.url);
  const batch = url.searchParams.get("batch") ?? "";
  const index = Number(url.searchParams.get("index"));
  if (!isPhotoBatch(batch, Date.now())) return json(400, { error: "bad_batch" }, origin);
  if (!Number.isInteger(index) || index < 1 || index > MAX_PHOTO_SLOTS) return json(400, { error: "bad_index" }, origin);

  if (request.method === "DELETE") {
    try {
      await getStore({ name: LEAD_PHOTO_STORE, consistency: "strong" }).delete(photoKey(batch, index));
    } catch (err) {
      console.error("lead-photos: delete failed", err instanceof Error ? err.name : "unknown");
      return json(503, { error: "unavailable" }, origin);
    }
    return json(200, { ok: true, index, removed: true }, origin);
  }

  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_LEAD_PHOTO_BYTES) return json(413, { error: "too_large" }, origin);
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.byteLength === 0) return json(400, { error: "empty" }, origin);
  if (bytes.byteLength > MAX_LEAD_PHOTO_BYTES) return json(413, { error: "too_large" }, origin);
  const kind = sniffImageType(bytes);
  if (!kind) return json(415, { error: "not_an_image" }, origin);

  try {
    const store = getStore({ name: LEAD_PHOTO_STORE, consistency: "strong" });
    await store.set(photoKey(batch, index), bytes, {
      metadata: { type: kind.type, size: bytes.byteLength, at: new Date().toISOString() },
    });
  } catch (err) {
    console.error("lead-photos: store failed", err instanceof Error ? err.name : "unknown");
    return json(503, { error: "unavailable" }, origin);
  }
  return json(200, { ok: true, index }, origin);
};
