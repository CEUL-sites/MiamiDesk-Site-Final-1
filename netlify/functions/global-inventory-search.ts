import {
  inventoryStore,
  RECORD_PREFIX,
  toPublicListing,
  type GlobalInventoryRecord,
  type PublicGlobalListing,
} from "./_shared/globalInventory";

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  // Short edge cache saves Netlify Function compute credits while reflecting
  // newly approved listings within two minutes.
  "Cache-Control": "public, max-age=30, s-maxage=120",
  "Netlify-CDN-Cache-Control": "public, max-age=120, stale-while-revalidate=300",
};

export default async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: JSON_HEADERS });
  }
  if (request.method !== "GET") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }

  try {
    const url = new URL(request.url);
    const country = (url.searchParams.get("country") || "").trim().toLowerCase();
    const region = (url.searchParams.get("region") || "").trim().toLowerCase();
    const type = (url.searchParams.get("type") || "").trim().toLowerCase();
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const minPrice = Number(url.searchParams.get("minPrice") || 0) || 0;
    const maxPrice = Number(url.searchParams.get("maxPrice") || 0) || 0;
    const minBeds = Number(url.searchParams.get("beds") || 0) || 0;
    const sort = (url.searchParams.get("sort") || "newest").trim();

    const store = inventoryStore();
    const { blobs } = await store.list({ prefix: RECORD_PREFIX });

    const allApproved: PublicGlobalListing[] = [];
    const countsByCountry: Record<string, number> = {};

    for (const blob of blobs) {
      const rec = (await store.get(blob.key, { type: "json" })) as GlobalInventoryRecord | null;
      // Strict approval gate: ONLY approved records are ever projected publicly.
      if (!rec || rec.status !== "approved") continue;
      const pub = toPublicListing(rec);
      allApproved.push(pub);
      countsByCountry[pub.country] = (countsByCountry[pub.country] || 0) + 1;
    }

    let filtered = allApproved.filter((item) => {
      if (country && item.country.toLowerCase() !== country) return false;
      if (region && !item.region.toLowerCase().includes(region) && !item.locationLabel.toLowerCase().includes(region)) {
        return false;
      }
      if (type && item.propertyType.toLowerCase() !== type) return false;
      if (minPrice > 0 && (item.askingPriceNum == null || item.askingPriceNum < minPrice)) return false;
      if (maxPrice > 0 && (item.askingPriceNum == null || item.askingPriceNum > maxPrice)) return false;
      if (minBeds > 0 && (item.bedrooms == null || item.bedrooms < minBeds)) return false;
      if (q) {
        const haystack = [
          item.id,
          item.title,
          item.country,
          item.region,
          item.locationLabel,
          item.propertyType,
          item.summary,
          item.features.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    filtered = filtered.sort((a, b) => {
      if (sort === "price-desc") return (b.askingPriceNum ?? 0) - (a.askingPriceNum ?? 0);
      if (sort === "price-asc") return (a.askingPriceNum ?? Number.MAX_SAFE_INTEGER) - (b.askingPriceNum ?? Number.MAX_SAFE_INTEGER);
      return Date.parse(b.approvedAt || "0") - Date.parse(a.approvedAt || "0");
    });

    return new Response(
      JSON.stringify({
        listings: filtered,
        total: filtered.length,
        totalApproved: allApproved.length,
        countsByCountry,
        updatedAt: new Date().toISOString(),
      }),
      { status: 200, headers: JSON_HEADERS },
    );
  } catch (err) {
    console.error("global-inventory-search error:", err instanceof Error ? err.message : "unknown");
    return new Response(
      JSON.stringify({
        listings: [],
        total: 0,
        totalApproved: 0,
        countsByCountry: {},
        updatedAt: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  }
};
