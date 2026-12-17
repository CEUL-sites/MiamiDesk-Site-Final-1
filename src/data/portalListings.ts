// Public inventory is closed. Cooperating agencies provide matches after registration.
export type PortalLang = "en" | "es";

export type PortalPropertyType =
  | "Apartment"
  | "Penthouse"
  | "Villa"
  | "House"
  | "Estate"
  | "Land"
  | "Commercial";

export type PortalOffer = "sale" | "rent";

export interface PortalListing {
  /** Stable id, kebab-case. Also used for photo folder names. */
  id: string;
  /** Date the entry was approved, YYYY-MM-DD. Drives "newest" sort. */
  approved: string;
  offer: PortalOffer;
  type: PortalPropertyType;
  title: { en: string; es: string };
  country: string;
  region: { en: string; es: string };
  city: string;
  /** Asking price in `currency`; null = price on request. */
  price: number | null;
  currency: "EUR" | "USD" | "GBP";
  priceNote: { en: string; es: string };
  bedrooms: number | null;
  bathrooms: number | null;
  builtSqm: number | null;
  outdoorSqm: number | null;
  summary: { en: string; es: string };
  highlights: { en: string[]; es: string[] };
  /** Who presents the property, as it may appear publicly. */
  presentedBy: { en: string; es: string };
  /** Whether a fee is offered to the Florida buyer's brokerage. */
  cooperationOffered: boolean;
  /** Facts still to confirm in writing; shown under the details. */
  confirmNote: { en: string; es: string };
  photos: { src: string; alt: { en: string; es: string } }[];
  /** Optional page on this site with more detail. */
  detailHref?: string;
}

export const PORTAL_LISTINGS: readonly PortalListing[] = [];
