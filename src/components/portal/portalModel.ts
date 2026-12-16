import type { PortalLang, PortalListing, PortalOffer, PortalPropertyType } from "../../data/portalListings";
import type { PortalCollection, PortalPartner } from "../../data/portalPartners";

/**
 * Pure search logic for the International Property Portal. Kept free of React
 * and the DOM so scripts/verify-portal.mjs can import it.
 */

export interface PortalFilters {
  q: string;
  country: string;
  type: string;
  offer: string;
  minPrice: string;
  beds: string;
  sort: string;
  /** Partner collection id; empty for all collections. */
  collection: string;
}

export const PORTAL_DEFAULTS: PortalFilters = {
  q: "",
  country: "",
  type: "",
  offer: "",
  minPrice: "",
  beds: "",
  sort: "newest",
  collection: "",
};

/** URL keys are prefixed so they never collide with the MLS search params. */
export const PORTAL_URL_PREFIX = "p_";

export const PORTAL_TYPES: readonly PortalPropertyType[] = [
  "Apartment", "Penthouse", "Villa", "House", "Estate", "Land", "Commercial",
];

export const PORTAL_TYPE_LABELS: Record<PortalLang, Record<PortalPropertyType, string>> = {
  en: { Apartment: "Apartment", Penthouse: "Penthouse", Villa: "Villa", House: "House", Estate: "Estate or ranch", Land: "Land", Commercial: "Commercial" },
  es: { Apartment: "Piso", Penthouse: "Ático", Villa: "Villa", House: "Casa", Estate: "Finca o rancho", Land: "Terreno", Commercial: "Comercial" },
};

export const PORTAL_OFFER_LABELS: Record<PortalLang, Record<PortalOffer, string>> = {
  en: { sale: "For sale", rent: "For rent" },
  es: { sale: "En venta", rent: "En alquiler" },
};

const COUNTRY_ES: Record<string, string> = {
  Spain: "España",
  Portugal: "Portugal",
  France: "Francia",
  Italy: "Italia",
  Mexico: "México",
  Colombia: "Colombia",
  Panama: "Panamá",
  "Dominican Republic": "República Dominicana",
  Argentina: "Argentina",
  Venezuela: "Venezuela",
};

export function countryLabel(country: string, lang: PortalLang): string {
  return lang === "es" ? COUNTRY_ES[country] ?? country : country;
}

/** Countries present in the data, in a stable alphabetical order. */
export function portalCountries(listings: readonly PortalListing[]): string[] {
  return Array.from(new Set(listings.map((l) => l.country))).sort((a, b) => a.localeCompare(b));
}

function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function haystack(l: PortalListing): string {
  return normalize(
    [
      l.title.en, l.title.es, l.city, l.country, countryLabel(l.country, "es"),
      l.region.en, l.region.es, l.type, l.summary.en, l.summary.es,
    ].join(" "),
  );
}

/**
 * Applies the filters. Price filters compare within the listing's own
 * currency: entries are not converted, because a stale exchange rate would
 * misstate an asking price.
 */
export function filterPortalListings(
  listings: readonly PortalListing[],
  f: PortalFilters,
  partners: readonly PortalPartner[] = [],
): PortalListing[] {
  const inCollection = f.collection
    ? new Set(partners.flatMap((p) => p.collections).find((c) => c.id === f.collection)?.listingIds ?? [])
    : null;
  const terms = normalize(f.q.trim()).split(/\s+/).filter(Boolean);
  const minPrice = f.minPrice ? Number(f.minPrice) : null;
  const beds = f.beds ? Number(f.beds) : null;

  const out = listings.filter((l) => {
    if (inCollection && !inCollection.has(l.id)) return false;
    if (f.country && l.country !== f.country) return false;
    if (f.type && l.type !== f.type) return false;
    if (f.offer && l.offer !== f.offer) return false;
    if (minPrice != null && (l.price == null || l.price < minPrice)) return false;
    if (beds != null && (l.bedrooms == null || l.bedrooms < beds)) return false;
    if (terms.length) {
      const h = haystack(l);
      if (!terms.every((t) => h.includes(t))) return false;
    }
    return true;
  });

  const byNewest = (a: PortalListing, b: PortalListing) =>
    b.approved.localeCompare(a.approved) || a.id.localeCompare(b.id);

  if (f.sort === "price-desc") {
    out.sort((a, b) => (b.price ?? -1) - (a.price ?? -1) || byNewest(a, b));
  } else if (f.sort === "price-asc") {
    out.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER) || byNewest(a, b));
  } else {
    out.sort(byNewest);
  }
  return out;
}

export function formatPortalPrice(l: PortalListing, lang: PortalLang): string {
  if (l.price == null) return lang === "es" ? "Precio a consultar" : "Price on request";
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US", {
    style: "currency",
    currency: l.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(l.price);
}

export function formatSqm(value: number, lang: PortalLang): string {
  return `${new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)} m²`;
}

/** Read portal filters from a query string (keys carry PORTAL_URL_PREFIX). */
export function portalFiltersFromSearch(search: string): PortalFilters {
  const p = new URLSearchParams(search);
  const next = { ...PORTAL_DEFAULTS };
  (Object.keys(PORTAL_DEFAULTS) as (keyof PortalFilters)[]).forEach((k) => {
    const v = p.get(PORTAL_URL_PREFIX + k);
    if (v != null) next[k] = v;
  });
  return next;
}

/** Write portal filters into an existing query string, keeping other keys. */
export function portalFiltersToSearch(search: string, f: PortalFilters): string {
  const p = new URLSearchParams(search);
  (Object.keys(PORTAL_DEFAULTS) as (keyof PortalFilters)[]).forEach((k) => {
    const key = PORTAL_URL_PREFIX + k;
    if (f[k] && f[k] !== PORTAL_DEFAULTS[k]) p.set(key, f[k]);
    else p.delete(key);
  });
  return p.toString();
}

/** Florida properties belong in the MLS (Clear Cooperation), never the portal. */
export function isPortalEligible(l: Pick<PortalListing, "country" | "region" | "city">): boolean {
  const text = normalize(`${l.country} ${l.region.en} ${l.region.es} ${l.city}`);
  const isUs = /\b(united states|usa|u\.s\.|estados unidos|eeuu)\b/.test(text) || l.country === "US";
  return !(isUs && /florida|\bfl\b/.test(text)) && !/florida/.test(text);
}

/**
 * What a build may show. Production (preview=false) gets approved, non-preview
 * listings and live partners with live collections only. Preview builds add
 * the internal preview entries and preview partners.
 */
export function visiblePortalData(
  approved: readonly PortalListing[],
  previewListings: readonly PortalListing[],
  partners: readonly PortalPartner[],
  preview: boolean,
): { listings: PortalListing[]; partners: PortalPartner[] } {
  const base = approved.filter((l) => !l.previewOnly);
  const listings = preview ? [...base, ...previewListings.filter((l) => l.previewOnly)] : base;
  const ids = new Set(listings.map((l) => l.id));
  const shown = partners
    .filter((p) => preview || p.status === "live")
    .map((p) => ({
      ...p,
      collections: p.collections
        .filter((c) => preview || c.status === "live")
        .map((c) => ({ ...c, listingIds: c.listingIds.filter((id) => ids.has(id)) }))
        .filter((c) => preview || c.listingIds.length > 0),
    }))
    .filter((p) => p.collections.length > 0);
  return { listings: listings.filter(isPortalEligible), partners: shown };
}

/** The collection (and its partner) a listing belongs to, if any. */
export function collectionOf(
  listingId: string,
  partners: readonly PortalPartner[],
): { partner: PortalPartner; collection: PortalCollection } | null {
  for (const partner of partners) {
    for (const collection of partner.collections) {
      if (collection.listingIds.includes(listingId)) return { partner, collection };
    }
  }
  return null;
}
