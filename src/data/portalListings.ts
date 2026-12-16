/**
 * International Property Portal — approved entries.
 *
 * Flat file, like the journal: an entry appears publicly only once it is added
 * here and the change is merged. Nothing a visitor submits is published on its
 * own.
 *
 * How an entry gets here (moderation):
 *   1. An owner, agent or agency submits the Cooperation Register form
 *      (/global-desk/cooperation-register) and ticks the separate
 *      "publish on the portal" consent (`portalOptIn`). Without that tick the
 *      property stays private, as the register's consent text promises.
 *   2. The submission arrives like every lead (HubSpot note + Drive photos).
 *   3. Carlos reviews authority, photos rights, accuracy and eligibility.
 *   4. Approved entries are added below (photos copied to
 *      /public/images/portal/<id>/) in a pull request Carlos merges.
 *
 * Eligibility rules (enforced by scripts/verify-portal.mjs):
 *   - Properties OUTSIDE Florida only. A South Florida listing marketed on a
 *     public website must be filed in the MLS within one business day under
 *     the MLS Clear Cooperation Policy, so Florida properties go through the
 *     MLS listing route and appear in the MLS tab via IDX instead.
 *   - Portal entries are never mixed into IDX/MLS results: they are searched
 *     in their own tab and every card names its source.
 *   - No owner or third-party contact details; enquiries go to the desk.
 *   - No buyer-agent fee percentage and no paid-tier pricing on public pages
 *     (see docs/GLOBAL-DESK-COMMERCIAL-POLICY.md). Only whether cooperation is
 *     offered, with terms confirmed in writing between brokerages.
 *   - A third-party agency is named only when a signed cooperation agreement
 *     is on file (CLAUDE.md compliance rule 8).
 */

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
  /** The presenting agency's own public reference, when it has one. */
  reference?: string;
  /**
   * Internal preview entry (src/data/portalPreviewListings.ts). Shown only in
   * builds made with VITE_PORTAL_PREVIEW=1, never in production, and never
   * eligible for public pages until it is moved to PORTAL_LISTINGS on approval.
   */
  previewOnly?: boolean;
  /** Internal placeholders: data still unresolved, shown only in preview builds. */
  placeholders?: { en: string[]; es: string[] };
}

const SPAIN_DESK = {
  en: "Miami Global Desk, with a cooperating Spanish agency",
  es: "Miami Global Desk, con una agencia española colaboradora",
};

export const PORTAL_LISTINGS: readonly PortalListing[] = [
  {
    id: "be-grand-el-limonar-malaga",
    approved: "2026-12-15",
    offer: "sale",
    type: "Apartment",
    title: { en: "Be Grand El Limonar, residence with private pool", es: "Be Grand El Limonar, vivienda con piscina privada" },
    country: "Spain",
    region: { en: "Costa del Sol", es: "Costa del Sol" },
    city: "Málaga",
    price: 1950000,
    currency: "EUR",
    priceNote: { en: "Plus VAT. Purchase taxes and costs additional.", es: "Más IVA. Impuestos y gastos de compra aparte." },
    bedrooms: 2,
    bathrooms: 2,
    builtSqm: 120.3,
    outdoorSqm: 186.55,
    summary: {
      en: "A two-bedroom residence in El Limonar with open living, dining and kitchen, a private terrace with pool, Porcelanosa finishes and Siemens appliances.",
      es: "Vivienda de dos dormitorios en El Limonar con salón, comedor y cocina abiertos, terraza privada con piscina, acabados Porcelanosa y electrodomésticos Siemens.",
    },
    highlights: {
      en: ["Private pool on a 186.55 m² reported outdoor area", "Shared pools, sea-view terraces and fitness centre", "Estimated completion end of 2027"],
      es: ["Piscina privada en 186,55 m² exteriores comunicados", "Piscinas comunes, terrazas con vistas al mar y gimnasio", "Entrega estimada a finales de 2027"],
    },
    presentedBy: SPAIN_DESK,
    cooperationOffered: true,
    confirmNote: {
      en: "Floor, outdoor layout, plan, areas, delivery and availability to be confirmed in writing.",
      es: "Planta, distribución exterior, plano, superficies, entrega y disponibilidad por confirmar por escrito.",
    },
    photos: [
      { src: "/images/gilmar/be-grand-muelle-uno-c-garden.webp", alt: { en: "Be Grand El Limonar garden and private pool rendering", es: "Render de jardín y piscina privada de Be Grand El Limonar" } },
      { src: "/images/gilmar/be-grand-muelle-uno-c-living.webp", alt: { en: "Be Grand El Limonar living room rendering", es: "Render del salón de Be Grand El Limonar" } },
      { src: "/images/gilmar/be-grand-development.webp", alt: { en: "Be Grand El Limonar development exterior rendering", es: "Render exterior de la promoción Be Grand El Limonar" } },
      { src: "/images/gilmar/be-grand-shared-rooftop-sea.webp", alt: { en: "Be Grand El Limonar shared sea-view rooftop", es: "Azotea común con vistas al mar de Be Grand El Limonar" } },
    ],
    detailHref: "/gilmar-spain",
  },
  {
    id: "balcon-del-mediterraneo-estepona",
    approved: "2026-12-15",
    offer: "sale",
    type: "Apartment",
    title: { en: "Balcón del Mediterráneo, first-floor residence", es: "Balcón del Mediterráneo, vivienda en primera planta" },
    country: "Spain",
    region: { en: "Costa del Sol", es: "Costa del Sol" },
    city: "Estepona",
    price: 1442000,
    currency: "EUR",
    priceNote: { en: "Plus VAT. Purchase taxes and costs additional.", es: "Más IVA. Impuestos y gastos de compra aparte." },
    bedrooms: 3,
    bathrooms: 3,
    builtSqm: 205.09,
    outdoorSqm: 27.55,
    summary: {
      en: "A first-floor residence in Selwo on Estepona's New Golden Mile with three en-suite bedrooms, a guest toilet, wide living areas and wellness amenities.",
      es: "Vivienda en primera planta en Selwo, en la Nueva Milla de Oro de Estepona, con tres dormitorios en suite, aseo de cortesía, amplios salones y zona wellness.",
    },
    highlights: {
      en: ["27.55 m² private terrace", "Two underground parking spaces and storage room", "Shared pools, spa, gym and gardens"],
      es: ["Terraza privada de 27,55 m²", "Dos plazas de garaje y trastero", "Piscinas comunes, spa, gimnasio y jardines"],
    },
    presentedBy: SPAIN_DESK,
    cooperationOffered: true,
    confirmNote: {
      en: "Block, staircase, unit code, plan and delivery to be confirmed in writing.",
      es: "Bloque, escalera, código de unidad, plano y entrega por confirmar por escrito.",
    },
    photos: [
      { src: "/images/gilmar/balcon-residence.jpg", alt: { en: "Balcón del Mediterráneo interior rendering", es: "Render interior de Balcón del Mediterráneo" } },
      { src: "/images/gilmar/balcon-terrace.jpg", alt: { en: "Balcón del Mediterráneo terrace visualization", es: "Visualización de la terraza de Balcón del Mediterráneo" } },
      { src: "/images/gilmar/balcon-spa.webp", alt: { en: "Balcón del Mediterráneo shared wellness area", es: "Zona wellness común de Balcón del Mediterráneo" } },
    ],
    detailHref: "/gilmar-spain",
  },
  {
    id: "elysian-collection-fuerteventura",
    approved: "2026-12-15",
    offer: "sale",
    type: "Apartment",
    title: { en: "The Elysian Collection, three-bedroom residence", es: "The Elysian Collection, vivienda de tres dormitorios" },
    country: "Spain",
    region: { en: "Fuerteventura · Canary Islands", es: "Fuerteventura · Islas Canarias" },
    city: "Caleta de Fuste",
    price: 366000,
    currency: "EUR",
    priceNote: { en: "Selected-unit price. Canary Islands IGIC treatment to confirm.", es: "Precio de la unidad seleccionada. Tratamiento IGIC por confirmar." },
    bedrooms: 3,
    bathrooms: 2,
    builtSqm: 134,
    outdoorSqm: null,
    summary: {
      en: "A three-bedroom residence with two terraces facing the Atlantic and Caleta de Fuste, and an open living, dining and kitchen island layout.",
      es: "Vivienda de tres dormitorios con dos terrazas orientadas al Atlántico y a Caleta de Fuste, con salón, comedor y cocina con isla abiertos.",
    },
    highlights: {
      en: ["En-suite primary bedroom", "Private parking included", "Communal pool"],
      es: ["Dormitorio principal en suite", "Plaza de aparcamiento incluida", "Piscina comunitaria"],
    },
    presentedBy: SPAIN_DESK,
    cooperationOffered: true,
    confirmNote: {
      en: "Availability, delivery, unit plan and whether the price includes IGIC to be confirmed in writing.",
      es: "Disponibilidad, entrega, plano y si el precio incluye IGIC por confirmar por escrito.",
    },
    photos: [
      { src: "/images/gilmar/elysian.jpg", alt: { en: "The Elysian Collection exterior and communal pool rendering", es: "Render exterior y piscina comunitaria de The Elysian Collection" } },
      { src: "/images/gilmar/elysian-terrace.webp", alt: { en: "The Elysian Collection terrace rendering", es: "Render de terraza de The Elysian Collection" } },
      { src: "/images/gilmar/elysian-showhome.webp", alt: { en: "The Elysian Collection show-home interior", es: "Interior de vivienda piloto de The Elysian Collection" } },
    ],
    detailHref: "/gilmar-spain",
  },
];
