import { timingSafeEqual, randomBytes } from "node:crypto";
import { getStore } from "@netlify/blobs";

export const GLOBAL_INVENTORY_STORE = "global-inventory";
export const RECORD_PREFIX = "records/";
export const MEDIA_PREFIX = "media/";
export const MAX_PHOTOS = 6;
export const MAX_PHOTO_BYTES = 450 * 1024; // 450 KB per compressed photo

export type GlobalInventoryStatus = "pending_review" | "approved" | "hold" | "rejected";
export type GlobalCountry =
  | "Spain"
  | "Venezuela"
  | "Caribbean"
  | "Latin America"
  | "Europe"
  | "Other";
export type CurrencyCode = "EUR" | "USD" | "GBP";

export interface GlobalInventoryRecord {
  id: string;
  status: GlobalInventoryStatus;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;

  // Publicly displayable once status === "approved"
  title: string;
  country: GlobalCountry;
  region: string;
  publicArea: string;
  propertyType: string;
  condition: string;
  askingPriceNum: number | null;
  askingPriceDisplay: string;
  currency: CurrencyCode;
  bedrooms: number | null;
  bathrooms: number | null;
  builtAreaSqm: number | null;
  plotAreaSqm: number | null;
  features: string;
  publicSummary: string;
  photoCount: number;
  showExactAddress: boolean;
  exactAddress: string;

  // Strictly private — NEVER returned by public search endpoints
  submitterType: string;
  listPath: string;
  submitterName: string;
  submitterCompany: string;
  submitterEmail: string;
  submitterPhone: string;
  submitterLicense: string;
  existingMandate: string;
  exclusiveAvailable: string;
  cooperationCommission: string;
  projectName: string;
  units: string;
  propertyCount: string;
  timeline: string;
  portalConsent: boolean;
  internalNotes: string;
  sourcePage: string;
  language: string;
}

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

const VALID_COUNTRIES = new Set<GlobalCountry>([
  "Spain",
  "Venezuela",
  "Caribbean",
  "Latin America",
  "Europe",
  "Other",
]);

const VALID_CURRENCIES = new Set<CurrencyCode>(["EUR", "USD", "GBP"]);

export function inventoryStore() {
  return getStore({ name: GLOBAL_INVENTORY_STORE, consistency: "strong" });
}

export function generateListingId(): string {
  const year = new Date().getUTCFullYear();
  const hex = randomBytes(3).toString("hex").toUpperCase();
  return `GD-${year}-${hex}`;
}

export function sanitizeText(value: unknown, maxLen = 400): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

export function parseNullableNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) return value;
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function normalizeCountry(raw: unknown): GlobalCountry {
  const s = sanitizeText(raw, 60);
  if (VALID_COUNTRIES.has(s as GlobalCountry)) return s as GlobalCountry;
  const lower = s.toLowerCase();
  if (/spain|espa[nñ]a|madrid|marbella|m[aá]laga|barcelona|ibiza|valencia|alicante|costa/i.test(lower)) return "Spain";
  if (/venezuela|caracas|valencia.*ve|lecher[ií]a|margarita/i.test(lower)) return "Venezuela";
  if (/carib|dominican|punta cana|bahamas|nassau|turks|cayman|aruba|barbados|st\.|saint|puerto rico|jamaica|cura[cç]ao/i.test(lower)) return "Caribbean";
  if (/colombia|mexico|m[eé]xico|panama|panam[aá]|costa rica|argentina|chile|peru|per[uú]|brazil|brasil|uruguay|ecuador|latam|latin/i.test(lower)) return "Latin America";
  if (/portugal|france|italy|italia|uk|london|switz|greece|europe|europa/i.test(lower)) return "Europe";
  return "Other";
}

export function normalizeCurrency(raw: unknown, priceText = ""): CurrencyCode {
  const upper = sanitizeText(raw, 10).toUpperCase();
  if (VALID_CURRENCIES.has(upper as CurrencyCode)) return upper as CurrencyCode;
  if (priceText.includes("€") || /\bEUR\b/i.test(priceText)) return "EUR";
  if (priceText.includes("£") || /\bGBP\b/i.test(priceText)) return "GBP";
  return "USD";
}

export function formatCurrencyAmount(amount: number | null, currency: CurrencyCode, fallback = ""): string {
  if (amount == null || !Number.isFinite(amount) || amount <= 0) {
    return fallback || "Price on request";
  }
  const symbol = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
  return `${symbol}${Math.round(amount).toLocaleString("en-US")}`;
}

export function toPublicListing(rec: GlobalInventoryRecord): PublicGlobalListing {
  const locationParts = [
    rec.showExactAddress && rec.exactAddress ? rec.exactAddress : rec.publicArea,
    rec.region,
    rec.country,
  ]
    .map((p) => p.trim())
    .filter(Boolean);
  const dedupedLocation = locationParts.filter(
    (part, idx) => locationParts.findIndex((p) => p.toLowerCase() === part.toLowerCase()) === idx,
  );

  const features = rec.features
    .split(/[,;\n|]+/)
    .map((f) => f.trim())
    .filter(Boolean)
    .slice(0, 12);

  const photos: string[] = [];
  for (let i = 0; i < Math.min(rec.photoCount, MAX_PHOTOS); i++) {
    photos.push(`/.netlify/functions/global-inventory-media?id=${encodeURIComponent(rec.id)}&idx=${i}`);
  }

  return {
    id: rec.id,
    title: rec.title || `${rec.propertyType || "Prime Residence"} — ${rec.region || rec.country}`,
    country: rec.country,
    region: rec.region,
    locationLabel: dedupedLocation.join(" · "),
    propertyType: rec.propertyType || "Residential",
    condition: rec.condition || "",
    askingPriceNum: rec.askingPriceNum,
    askingPriceDisplay: rec.askingPriceDisplay || formatCurrencyAmount(rec.askingPriceNum, rec.currency),
    currency: rec.currency,
    bedrooms: rec.bedrooms,
    bathrooms: rec.bathrooms,
    builtAreaSqm: rec.builtAreaSqm,
    plotAreaSqm: rec.plotAreaSqm,
    features,
    summary: rec.publicSummary,
    photos,
    approvedAt: rec.approvedAt || rec.updatedAt || rec.createdAt,
  };
}

export function verifyAdminRequest(request: Request): { ok: true } | { ok: false; status: number; error: string } {
  const netlifyGlobal = (
    globalThis as { Netlify?: { env?: { get?: (key: string) => string | undefined } } }
  ).Netlify;
  const configured = (
    netlifyGlobal?.env?.get?.("GLOBAL_DESK_ADMIN_TOKEN") ??
    process.env.GLOBAL_DESK_ADMIN_TOKEN ??
    ""
  ).trim();
  if (!configured || configured.length < 16) {
    return {
      ok: false,
      status: 503,
      error: "GLOBAL_DESK_ADMIN_TOKEN is not configured in Netlify environment variables.",
    };
  }
  const auth = request.headers.get("authorization") || "";
  const match = auth.match(/^Bearer\s+(.+)$/i);
  const provided = match?.[1]?.trim() || "";
  if (!provided) {
    return { ok: false, status: 401, error: "Authorization required." };
  }
  const a = Buffer.from(configured, "utf8");
  const b = Buffer.from(provided, "utf8");
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, status: 401, error: "Invalid admin token." };
  }
  return { ok: true };
}

export function isValidId(id: string): boolean {
  return /^GD-\d{4}-[A-F0-9]{6}$/.test(id);
}

/** Decode a data:image/*;base64,... string and verify its magic bytes. */
export function decodeValidatedImage(
  dataUrl: unknown,
): { bytes: Uint8Array; contentType: string } | null {
  if (typeof dataUrl !== "string") return null;
  const match = dataUrl.match(/^data:(image\/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=\s]+)$/);
  if (!match) return null;
  const declaredType = match[1];
  const raw = Buffer.from(match[2].replace(/\s+/g, ""), "base64");
  if (raw.length === 0 || raw.length > MAX_PHOTO_BYTES) return null;

  // Verify magic bytes match declared image format
  const isJpeg = raw.length >= 3 && raw[0] === 0xff && raw[1] === 0xd8 && raw[2] === 0xff;
  const isPng =
    raw.length >= 8 &&
    raw[0] === 0x89 &&
    raw[1] === 0x50 &&
    raw[2] === 0x4e &&
    raw[3] === 0x47;
  const isWebp =
    raw.length >= 12 &&
    raw.subarray(0, 4).toString("ascii") === "RIFF" &&
    raw.subarray(8, 12).toString("ascii") === "WEBP";

  if (declaredType === "image/jpeg" && !isJpeg) return null;
  if (declaredType === "image/png" && !isPng) return null;
  if (declaredType === "image/webp" && !isWebp) return null;

  return { bytes: new Uint8Array(raw), contentType: declaredType };
}
