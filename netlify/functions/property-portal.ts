import { decodePortalPhoto, isPortalFileId, PORTAL_ID_RE, sanitizePortal } from "./_shared/portalShowcase.mjs";

// Read-only feed for the Miami Global Desk portal frames.
//
//   GET /.netlify/functions/property-portal                     → { properties: [...] }
//   GET /.netlify/functions/property-portal?property=HP-…&file=… → the photo
//
// Data comes from Carlos's Apps Script (GOOGLE_SHEETS_WEBHOOK_URL, version 4):
// only rows he marked "Show", with location, type, price, size and photos.
// Never the owner's name, contact details or the buyer-agent fee (see
// _shared/portalShowcase.mjs). The Drive files stay private: photos are
// streamed through here and cached at the CDN.

const SCRIPT_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL ?? "";

async function callScript(params: Record<string, string>) {
  if (!SCRIPT_URL) return null;
  const url = new URL(SCRIPT_URL);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15000) });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

const json = (body: unknown, cacheSeconds: number) =>
  new Response(JSON.stringify(body), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=60",
      "Netlify-CDN-Cache-Control": `public, s-maxage=${cacheSeconds}, stale-while-revalidate=600`,
    },
  });

export default async (request: Request) => {
  if (request.method !== "GET") return new Response("Method not allowed", { status: 405 });
  const url = new URL(request.url);
  const property = url.searchParams.get("property") ?? "";
  const file = url.searchParams.get("file") ?? "";

  if (!property && !file) {
    const data = await callScript({ view: "portal" });
    return json({ properties: data ? sanitizePortal(data) : [] }, data ? 300 : 30);
  }

  if (!PORTAL_ID_RE.test(property) || !isPortalFileId(file)) return new Response("Not found", { status: 404 });
  const photo = decodePortalPhoto(await callScript({ view: "photo", property, file }));
  if (!photo) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  return new Response(photo.bytes, {
    headers: {
      "Content-Type": photo.type,
      "Cache-Control": "public, max-age=86400",
      "Netlify-CDN-Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
};
