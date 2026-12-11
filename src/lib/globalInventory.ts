export type GlobalCountry =
  | "Spain"
  | "Venezuela"
  | "Caribbean"
  | "Latin America"
  | "Europe"
  | "Other";

export type CurrencyCode = "EUR" | "USD" | "GBP";

export interface PublicGlobalListing {
  id: string;
  title: string;
  country: GlobalCountry;
  region: string;
  locationLabel: string;
  propertyType: string;
  condition: string;
  askingPriceNum: number | null;
  askingPriceDisplay: string;
  currency: CurrencyCode;
  bedrooms: number | null;
  bathrooms: number | null;
  builtAreaSqm: number | null;
  plotAreaSqm: number | null;
  features: string[];
  summary: string;
  photos: string[];
  approvedAt: string;
}

export interface GlobalSearchResponse {
  listings: PublicGlobalListing[];
  total: number;
  totalApproved: number;
  countsByCountry: Record<string, number>;
  updatedAt: string;
}

export interface GlobalCorridor {
  id: string;
  country: GlobalCountry;
  defaultRegion: string;
  image: string;
  titleEn: string;
  titleEs: string;
  subtitleEn: string;
  subtitleEs: string;
  focusEn: string;
  focusEs: string;
}

/**
 * Curated international corridors served by Miami Global Desk.
 * Images are conceptual architectural visuals (captioned on display, never
 * presented as active property listings).
 */
export const GLOBAL_CORRIDORS: GlobalCorridor[] = [
  {
    id: "madrid-salamanca",
    country: "Spain",
    defaultRegion: "Madrid",
    image: "/images/global-corridors/madrid-salamanca.jpg",
    titleEn: "Madrid · Salamanca & Prime",
    titleEs: "Madrid · Salamanca y Zonas Prime",
    subtitleEn: "Salamanca · Chamberí · Justicia · La Moraleja",
    subtitleEs: "Salamanca · Chamberí · Justicia · La Moraleja",
    focusEn: "Turnkey prime residences and developer projects structured for South Florida buyer-agent cooperation.",
    focusEs: "Viviendas prime listas para entrar y promociones preparadas para cooperación con agentes del sur de Florida.",
  },
  {
    id: "marbella-costa-del-sol",
    country: "Spain",
    defaultRegion: "Marbella / Costa del Sol",
    image: "/images/global-corridors/marbella-coast.jpg",
    titleEn: "Marbella & Costa del Sol",
    titleEs: "Marbella y Costa del Sol",
    subtitleEn: "Golden Mile · Benahavís · Estepona · Sotogrande · Ibiza",
    subtitleEs: "Milla de Oro · Benahavís · Estepona · Sotogrande · Ibiza",
    focusEn: "Coastal villas, new developments, and resort estates presented with written broker-to-broker terms.",
    focusEs: "Villas costeras, obra nueva y residencias presentadas con términos escritos de cooperación entre agencias.",
  },
  {
    id: "caribbean-waterfront",
    country: "Caribbean",
    defaultRegion: "Caribbean Waterfront",
    image: "/images/global-corridors/caribbean-waterfront.jpg",
    titleEn: "Caribbean · Waterfront & Resort",
    titleEs: "Caribe · Frente al Mar y Resort",
    subtitleEn: "Dominican Republic · Bahamas · Turks & Caicos · Island Estates",
    subtitleEs: "República Dominicana · Bahamas · Islas Turcas y Caicos",
    focusEn: "Direct South Florida connectivity for island residences and coastal resort developments.",
    focusEs: "Conectividad directa con el sur de Florida para residencias frente al mar y proyectos turísticos.",
  },
  {
    id: "venezuela-latam",
    country: "Venezuela",
    defaultRegion: "Caracas / Venezuela & LATAM",
    image: "/images/global-corridors/latam-estate.jpg",
    titleEn: "Venezuela & Latin America",
    titleEs: "Venezuela y Latinoamérica",
    subtitleEn: "Caracas · Coastal Estates · Regional Capital Corridors",
    subtitleEs: "Caracas · Propiedades Costeras · Corredores de Capital",
    focusEn: "Bilingual representation bridge connecting Latin American owners and agencies with Miami buyer networks.",
    focusEs: "Puente bilingüe que conecta propietarios y agencias de Latinoamérica con agentes compradores en Miami.",
  },
];

export const GLOBAL_COUNTRIES: { value: "" | GlobalCountry; en: string; es: string }[] = [
  { value: "", en: "All Markets", es: "Todos los mercados" },
  { value: "Spain", en: "Spain", es: "España" },
  { value: "Venezuela", en: "Venezuela", es: "Venezuela" },
  { value: "Caribbean", en: "Caribbean", es: "Caribe" },
  { value: "Latin America", en: "Latin America", es: "Latinoamérica" },
  { value: "Europe", en: "Other Europe", es: "Otros Europa" },
];

export const SPAIN_SUBZONES = [
  "Madrid",
  "Marbella / Costa del Sol",
  "Costa Blanca",
  "Barcelona",
  "Ibiza",
  "Valencia",
] as const;

export const MAX_PORTAL_IMAGES = 6;

/**
 * Formats an international price without relying on ICU default decimals
 * (prevents react-snap RangeError on older ICU builds).
 */
export function formatGlobalPrice(amount: number | null, currency: CurrencyCode, fallback = ""): string {
  if (amount == null || !Number.isFinite(amount) || amount <= 0) {
    return fallback || "Price on request";
  }
  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
  return `${symbol}${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount))}`;
}

/**
 * Compresses up to `maxCount` browser File objects into lightweight WebP/JPEG
 * base64 data URLs (~80–160 KB each) so uploads stay fast on mobile and keep
 * Netlify Blobs / CDN bandwidth usage near zero.
 */
export async function compressPropertyImages(
  files: File[],
  maxCount = MAX_PORTAL_IMAGES,
  maxWidth = 1280,
): Promise<string[]> {
  const selected = files.slice(0, maxCount);
  const results: string[] = [];

  for (const file of selected) {
    try {
      const dataUrl = await compressSingleImage(file, maxWidth);
      if (dataUrl) results.push(dataUrl);
    } catch {
      // Skip unreadable file rather than failing the whole submission.
    }
  }
  return results;
}

function compressSingleImage(file: File, maxWidth: number): Promise<string | null> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve(null);
    reader.onload = () => {
      const src = typeof reader.result === "string" ? reader.result : "";
      if (!src) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(null);
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);

        // Prefer WebP for best compression; fall back to JPEG when unsupported.
        let out = canvas.toDataURL("image/webp", 0.78);
        if (!out.startsWith("data:image/webp")) {
          out = canvas.toDataURL("image/jpeg", 0.78);
        }
        // If still over ~380 KB base64 (~285 KB binary), step down quality once.
        if (out.length > 500_000) {
          out = canvas.toDataURL("image/jpeg", 0.62);
        }
        resolve(out);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}
