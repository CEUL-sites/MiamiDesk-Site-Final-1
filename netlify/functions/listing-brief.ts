import type { Handler, HandlerEvent } from "@netlify/functions";
import { taxEstimate } from "./_shared/propertyTax";

// Listing brief for journal "Available Now" / "Recent Sale" posts.
// Read-only. Returns one IDX listing's facts (estimated tax for a buyer, association fee, year built)
// plus recent closed sales nearby as reference, or a short candidate list for a city.
// Fields are picked in code (no $select) so a field missing from the dataset
// does not fail the request; absent fields come back as null.

const BRIDGE_TOKEN = process.env.BRIDGE_API_TOKEN ?? "";
const BRIDGE_DATASET_ID = (process.env.BRIDGE_DATASET_ID ?? "miamire").trim();
const BRIDGE_BASE = `https://api.bridgedataoutput.com/api/v2/OData/${BRIDGE_DATASET_ID}/Property`;

const FIELDS = [
  "ListingKey", "ListingId", "StandardStatus", "UnparsedAddress", "City", "PostalCode",
  "SubdivisionName", "PropertySubType", "ListPrice", "OriginalListPrice", "ClosePrice", "CloseDate",
  "BedroomsTotal", "BathroomsTotalDecimal", "LivingArea", "YearBuilt", "DaysOnMarket",
  "AssociationFee", "AssociationFeeFrequency",
  "WaterfrontYN", "PoolPrivateYN", "ListOfficeName", "PublicRemarks",
  "InternetEntireListingDisplayYN", "InternetAddressDisplayYN", "ModificationTimestamp",
] as const;

type Row = Record<string, unknown>;
const pick = (r: Row) => {
  const out: Row = {};
  for (const f of FIELDS) out[f] = r[f] ?? null;
  // The owner's own tax bill (TaxAnnualAmount) is never returned: section 689.261, Florida Statutes.
  if (r.StandardStatus !== "Closed") out.taxEstimate = taxEstimate(r.CountyOrParish, r.ListPrice);
  const media = Array.isArray(r.Media) ? (r.Media as Row[]) : [];
  out.photo = media[0]?.MediaURL ?? null;
  const area = Number(r.LivingArea) || 0;
  const price = Number(r.ClosePrice ?? r.ListPrice) || 0;
  out.pricePerSqft = area > 0 && price > 0 ? Math.round(price / area) : null;
  return out;
};
// Seller opted out of internet display: never return it.
const displayable = (r: Row) => r.InternetEntireListingDisplayYN !== false;
const esc = (s: string) => s.replace(/'/g, "''").slice(0, 60);
const json = (statusCode: number, body: unknown) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=900" },
  body: JSON.stringify(body),
});

async function query(filter: string, orderby: string, top: number): Promise<Row[]> {
  const params = new URLSearchParams({ $filter: filter, $orderby: orderby, $top: String(top) });
  const res = await fetch(`${BRIDGE_BASE}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${BRIDGE_TOKEN}` },
  });
  if (!res.ok) throw new Error(`bridge_${res.status}`);
  const data = await res.json();
  return (data?.value ?? []) as Row[];
}

export const handler: Handler = async (event: HandlerEvent) => {
  if (event.httpMethod !== "GET") return { statusCode: 405, body: "Method Not Allowed" };
  if (!BRIDGE_TOKEN) return json(503, { error: "not_configured" });
  const qs = event.queryStringParameters ?? {};
  const pulledAt = new Date().toISOString();

  try {
    if (qs.key) {
      const key = esc(qs.key);
      const [listing] = await query(`ListingKey eq '${key}'`, "ModificationTimestamp desc", 1);
      if (!listing || !displayable(listing)) return json(404, { error: "not_found" });
      const since = new Date(Date.now() - 180 * 864e5).toISOString().slice(0, 10);
      const compFilter = [
        `StandardStatus eq 'Closed'`,
        `PropertyType eq 'Residential'`,
        `PostalCode eq '${esc(String(listing.PostalCode ?? ""))}'`,
        listing.PropertySubType ? `PropertySubType eq '${esc(String(listing.PropertySubType))}'` : "",
        `CloseDate ge ${since}`,
      ].filter(Boolean).join(" and ");
      const comps = (await query(compFilter, "CloseDate desc", 12)).filter(displayable).map(pick);
      return json(200, { listing: pick(listing), comps, compWindowStart: since, pulledAt });
    }

    const city = esc(qs.city ?? "");
    if (!city) return json(400, { error: "key_or_city_required" });
    const status = qs.status === "Closed" ? "Closed" : "Active";
    const filter = [
      `StandardStatus eq '${status}'`,
      `PropertyType eq 'Residential'`,
      `City eq '${city}'`,
      qs.minPrice ? `ListPrice ge ${Math.max(0, parseInt(qs.minPrice, 10) || 0)}` : "",
      qs.maxPrice ? `ListPrice le ${Math.max(0, parseInt(qs.maxPrice, 10) || 0)}` : "",
    ].filter(Boolean).join(" and ");
    const orderby = status === "Closed" ? "CloseDate desc" : "ModificationTimestamp desc";
    const rows = (await query(filter, orderby, 25)).filter(displayable).map(pick);
    return json(200, { value: rows, pulledAt });
  } catch (e) {
    return json(502, { error: e instanceof Error ? e.message : "bridge_error" });
  }
};
