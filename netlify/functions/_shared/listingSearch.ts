/**
 * Pure rules for the public MLS search: what a visitor may ask for and what a
 * listing record looks like when it reaches the browser.
 */
import { displayable, listingContact, type Row } from "./bridgeQuery";
import { taxEstimate } from "./propertyTax";

export const PER_PAGE = 24;
export const MAX_PHOTOS = 12;

export const SEARCH_CITIES = [
  "Aventura", "Bal Harbour", "Boca Raton", "Boynton Beach", "Cooper City", "Coral Gables",
  "Coral Springs", "Davie", "Delray Beach", "Doral", "Fort Lauderdale", "Hallandale Beach",
  "Hialeah", "Hollywood", "Homestead", "Key Biscayne", "Lighthouse Point", "Miami", "Miami Beach",
  "Miami Lakes", "Miramar", "North Miami", "Palm Beach Gardens", "Palmetto Bay", "Parkland",
  "Pembroke Pines", "Pinecrest", "Plantation", "Pompano Beach", "Royal Palm Beach", "South Miami",
  "Sunny Isles Beach", "Sunrise", "Surfside", "Tamarac", "Wellington", "Weston", "West Palm Beach",
] as const;

/** The MLS files these neighborhoods under a parent city, so they are searched by ZIP code. */
export const NEIGHBORHOOD_ZIPS: Record<string, readonly string[]> = {
  Brickell: ["33129", "33130", "33131"],
  "Coconut Grove": ["33133"],
  "Downtown Miami": ["33128", "33130", "33132"],
  Kendall: ["33173", "33176", "33183", "33186"],
};

const TYPES: Record<string, string> = {
  house: "Single Family Residence",
  condo: "Condominium",
  townhouse: "Townhouse",
  // Values the older browser and city pages still send.
  "Single Family Residence": "Single Family Residence",
  Condominium: "Condominium",
  Townhouse: "Townhouse",
};

export const SORTS: Record<string, string> = {
  newest: "ModificationTimestamp desc",
  "price-desc": "ListPrice desc",
  "price-asc": "ListPrice asc",
};

const quote = (value: string) => value.replace(/'/g, "''");
const placeNames = [...SEARCH_CITIES, ...Object.keys(NEIGHBORHOOD_ZIPS)];
const PLACES = new Map(placeNames.map((name) => [name.toLowerCase(), name]));

function whole(value: string | undefined, max: number): number {
  const number = Number.parseInt(value ?? "", 10);
  return Number.isFinite(number) && number > 0 ? Math.min(number, max) : 0;
}

/** The MLS filter for a city, or for a neighborhood by its ZIP codes. */
export function placeFilter(name: string): string {
  const zips = NEIGHBORHOOD_ZIPS[name];
  return zips ? `(${zips.map((zip) => `PostalCode eq '${zip}'`).join(" or ")})` : `City eq '${quote(name)}'`;
}

export interface ParsedSearch {
  filter: string;
  orderby: string;
  page: number;
  /** The text was matched against street addresses, so hidden addresses must not be returned. */
  byAddress: boolean;
}

/** Null when the requested area is not one we serve. */
export function parseSearch(qs: Record<string, string | undefined>): ParsedSearch | null {
  const zone = (qs.zone ?? "").trim();
  const place = zone ? PLACES.get(zone.toLowerCase()) : "";
  if (zone && !place) return null;

  const filters = [`StandardStatus eq '${qs.status === "Pending" ? "Pending" : "Active"}'`, "PropertyType eq 'Residential'"];
  if (place) filters.push(placeFilter(place));

  const words = (qs.q ?? "").trim().replace(/\s+/g, " ").slice(0, 60);
  const typedPlace = PLACES.get(words.toLowerCase().replace(/,?\s*(fl|florida)$/, ""));
  let byAddress = false;
  if (/^\d{5}$/.test(words)) filters.push(`PostalCode eq '${words}'`);
  else if (/^[a-z]{1,2}-?\d{6,10}$/i.test(words)) filters.push(`ListingId eq '${words.toUpperCase()}'`);
  else if (typedPlace) filters.push(placeFilter(typedPlace));
  else if (words) {
    byAddress = true;
    filters.push(`(contains(UnparsedAddress,'${quote(words)}') or contains(City,'${quote(words)}'))`);
  }

  const minPrice = whole(qs.minPrice, 1_000_000_000);
  const maxPrice = whole(qs.maxPrice, 1_000_000_000);
  const beds = whole(qs.beds, 20);
  const baths = whole(qs.baths, 20);
  const sqft = whole(qs.sqft, 100_000);
  if (minPrice) filters.push(`ListPrice ge ${minPrice}`);
  if (maxPrice) filters.push(`ListPrice le ${maxPrice}`);
  if (beds) filters.push(`BedroomsTotal ge ${beds}`);
  if (baths) filters.push(`BathroomsTotalDecimal ge ${baths}`);
  if (sqft) filters.push(`LivingArea ge ${sqft}`);
  const type = Object.hasOwn(TYPES, qs.type ?? "") ? TYPES[qs.type as string] : "";
  if (type) filters.push(`PropertySubType eq '${type}'`);

  return {
    filter: filters.join(" and "),
    orderby: Object.hasOwn(SORTS, qs.sort ?? "") ? SORTS[qs.sort as string] : SORTS.newest,
    page: whole(qs.page, 200) || 1,
    byAddress,
  };
}

function coordinates(row: Row): { Latitude?: number; Longitude?: number } {
  const pair = Array.isArray(row.Coordinates) ? row.Coordinates : [];
  const lat = Number(row.Latitude ?? pair[1]);
  const lng = Number(row.Longitude ?? pair[0]);
  // South Florida only: a zero or a transposed pair would put a pin in the ocean.
  return lat > 24 && lat < 28 && lng > -83 && lng < -79 ? { Latitude: lat, Longitude: lng } : {};
}

function photos(row: Row): { MediaURL: string }[] {
  const media = Array.isArray(row.Media) ? (row.Media as Row[]) : [];
  return media
    .filter((item) => typeof item?.MediaURL === "string" && (item.MediaCategory ?? "Photo") === "Photo")
    .sort((a, b) => (Number(a.Order) || 0) - (Number(b.Order) || 0))
    .slice(0, MAX_PHOTOS)
    .map((item) => ({ MediaURL: item.MediaURL as string }));
}

const PASS_THROUGH = [
  "ListingId", "ListingKey", "City", "StateOrProvince", "PostalCode", "ListPrice", "BedroomsTotal",
  "BathroomsTotalDecimal", "LivingArea", "PropertyType", "PropertySubType", "StandardStatus",
  "DaysOnMarket", "ListOfficeName", "ModificationTimestamp",
] as const;

/** Browser-safe listing, or null when it may not be shown. */
export function publicListing(row: Row, byAddress = false): Row | null {
  const addressHidden = row.InternetAddressDisplayYN === false;
  if (!displayable(row) || (addressHidden && byAddress)) return null;
  const listing: Row = {};
  for (const field of PASS_THROUGH) if (row[field] !== null && row[field] !== undefined) listing[field] = row[field];
  // A hidden address also hides the pin, which would give the address away.
  if (!addressHidden) Object.assign(listing, { UnparsedAddress: row.UnparsedAddress }, coordinates(row));
  const contact = listingContact(row);
  if (contact) listing.ListOfficeContact = contact;
  if ((row.StateOrProvince ?? "FL") === "FL") listing.TaxEstimate = taxEstimate(row.CountyOrParish, row.ListPrice);
  listing.Media = photos(row);
  return listing;
}
