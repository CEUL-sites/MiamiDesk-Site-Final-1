/**
 * International Properties — partner collections.
 *
 * The portal is one umbrella for every partner. A partner (an agency or a
 * developer with a signed cooperation agreement on file) gets its own
 * collections, but every collection uses the same card, the same detail view
 * and the same enquiry routing as the rest of the portal.
 *
 * Visibility:
 *   - status "live": the partner and its approved collections may appear on
 *     public pages.
 *   - status "preview": shown only in builds made with VITE_PORTAL_PREVIEW=1
 *     (Netlify deploy previews), never in production.
 *   A collection is public only when its partner is live, the collection is
 *   live, and it holds at least one approved, non-preview listing.
 *
 * Collections reference listings by id. The listing entries themselves stay in
 * src/data/portalListings.ts (approved) and src/data/portalPreviewListings.ts
 * (internal preview), so adding a partner never edits existing inventory.
 *
 * Never put fee percentages, contract terms, seller details or lead data here:
 * this file ships to the browser and the repository is public.
 */

import type { PortalLang } from "./portalListings";

type Bi = { en: string; es: string };

export type PortalPartnerStatus = "live" | "preview";

export interface PortalCollection {
  /** Unique across all partners, kebab-case. Also the `p_collection` URL value. */
  id: string;
  status: PortalPartnerStatus;
  title: Bi;
  /** Destination label used for browsing by destination. */
  destination: Bi;
  country: string;
  intro: Bi;
  /** Listing ids in display order (approved or preview entries). */
  listingIds: string[];
}

export interface PortalPartner {
  /** Kebab-case. Also the `p_partner` URL value. */
  id: string;
  status: PortalPartnerStatus;
  /** Public name. Only for partners with a signed cooperation agreement (CLAUDE.md rule 8). */
  name: string;
  /** False for an example slot that holds no real partner. */
  isRealPartner: boolean;
  tagline: Bi;
  /** How cards in this partner's collections credit the source. */
  presentedBy: Bi;
  logo?: { src: string; alt: string };
  /** Existing partner page on this site, kept as is. */
  existingPage?: string;
  collections: PortalCollection[];
}

export const PORTAL_PARTNERS: readonly PortalPartner[] = [
  {
    id: "gilmar",
    status: "preview",
    name: "GILMAR",
    isRealPartner: true,
    tagline: {
      en: "Madrid and Spanish coastal homes, and Cap Cana new developments, presented with the Miami Global Desk.",
      es: "Viviendas en Madrid y en la costa española, y promociones en Cap Cana, presentadas con el Miami Global Desk.",
    },
    presentedBy: {
      en: "GILMAR, with the Miami Global Desk",
      es: "GILMAR, con el Miami Global Desk",
    },
    logo: { src: "/images/gilmar/gilmar-logo-white.svg", alt: "GILMAR" },
    existingPage: "/gilmar-spain",
    collections: [
      {
        id: "gilmar-madrid",
        status: "preview",
        title: { en: "Madrid", es: "Madrid" },
        destination: { en: "Madrid, Spain", es: "Madrid, España" },
        country: "Spain",
        intro: {
          en: "City residences in Salamanca and Recoletos, and private estates in Ciudalcampo.",
          es: "Viviendas urbanas en Salamanca y Recoletos, y residencias privadas en Ciudalcampo.",
        },
        listingIds: [
          "gilmar-madrid-castellana-199940",
          "gilmar-madrid-recoletos-199941",
          "gilmar-ciudalcampo-cg167260",
          "gilmar-ciudalcampo-210985",
          "gilmar-ciudalcampo-pending",
          "gilmar-ciudalcampo-210954",
        ],
      },
      {
        id: "gilmar-cap-cana",
        status: "preview",
        title: { en: "Cap Cana", es: "Cap Cana" },
        destination: { en: "Cap Cana, Dominican Republic", es: "Cap Cana, República Dominicana" },
        country: "Dominican Republic",
        intro: {
          en: "Three ways to buy in Cap Cana: Bonita Beach residences and a Bonita Golf floor plan, priced from the developer's current list.",
          es: "Tres formas de comprar en Cap Cana: residencias Bonita Beach y una tipología de Bonita Golf, con precios de la lista vigente del promotor.",
        },
        listingIds: ["bonita-beach-84", "bonita-golf-type-a", "bonita-beach-3br-signature"],
      },
      {
        id: "gilmar-costa-del-sol-canarias",
        status: "live",
        title: { en: "Costa del Sol and Canary Islands", es: "Costa del Sol y Canarias" },
        destination: { en: "Southern Spain and the Canary Islands", es: "Sur de España y Canarias" },
        country: "Spain",
        intro: {
          en: "The three new-build residences already approved for the portal.",
          es: "Las tres viviendas de obra nueva ya aprobadas para el portal.",
        },
        listingIds: ["be-grand-el-limonar-malaga", "balcon-del-mediterraneo-estepona", "elysian-collection-fuerteventura"],
      },
    ],
  },
  {
    // Shows how a second partner fits. It is not a real partner and holds no
    // listings; it never leaves preview builds.
    id: "partner-slot-2",
    status: "preview",
    name: "Second partner (example slot)",
    isRealPartner: false,
    tagline: {
      en: "Example only. A second agency or developer gets its own collections here once its agreement is signed and its first listings are approved.",
      es: "Solo ejemplo. Una segunda agencia o promotora tendrá aquí sus propias colecciones cuando firme su acuerdo y se aprueben sus primeros inmuebles.",
    },
    presentedBy: { en: "Partner name, once approved", es: "Nombre del socio, cuando se apruebe" },
    collections: [
      {
        id: "partner-slot-2-destination",
        status: "preview",
        title: { en: "Destination to be added", es: "Destino por añadir" },
        destination: { en: "To be added", es: "Por añadir" },
        country: "",
        intro: {
          en: "No listings. Cards appear here only after the partner's submissions are reviewed and approved.",
          es: "Sin inmuebles. Las fichas aparecen aquí solo después de revisar y aprobar los envíos del socio.",
        },
        listingIds: [],
      },
    ],
  },
];

export function partnerTitle(p: PortalPartner, lang: PortalLang): string {
  return p.isRealPartner ? p.name : lang === "es" ? "Segundo socio (ejemplo)" : p.name;
}
