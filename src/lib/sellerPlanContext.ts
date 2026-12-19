export type ChannelFocus = "local" | "national" | "international";

export interface SellerPlanContext {
  city: string;
  propertyType: string;
  focusChannel: ChannelFocus;
  timeline: string;
  preferredContact: string;
  lang: "en" | "es";
  hasNetScenario: boolean;
  savedAt: number;
}

const STORAGE_KEY = "hp_seller_plan_context";
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

function cleanText(value: unknown, max = 60): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function normalizeChannel(value: unknown): ChannelFocus {
  if (value === "national" || value === "international") return value;
  return "local";
}

/**
 * Persist non-PII seller preview choices across the consultation handoff
 * without exposing address, contact details, or net-sheet amounts in the URL.
 */
export function saveSellerPlanContext(
  input: Partial<Omit<SellerPlanContext, "savedAt">>,
): SellerPlanContext | null {
  const ctx: SellerPlanContext = {
    city: cleanText(input.city),
    propertyType: cleanText(input.propertyType, 40),
    focusChannel: normalizeChannel(input.focusChannel),
    timeline: cleanText(input.timeline, 50),
    preferredContact: cleanText(input.preferredContact, 30),
    lang: input.lang === "es" ? "es" : "en",
    hasNetScenario: Boolean(input.hasNetScenario),
    savedAt: Date.now(),
  };
  if (typeof window === "undefined") return ctx;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ctx));
  } catch {
    // Storage may be unavailable in private browsing or restricted embeds.
  }
  return ctx;
}

export function readSellerPlanContext(now = Date.now()): SellerPlanContext | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SellerPlanContext> | null;
    if (!parsed || typeof parsed.savedAt !== "number") return null;
    if (now - parsed.savedAt > MAX_AGE_MS) {
      window.sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return {
      city: cleanText(parsed.city),
      propertyType: cleanText(parsed.propertyType, 40),
      focusChannel: normalizeChannel(parsed.focusChannel),
      timeline: cleanText(parsed.timeline, 50),
      preferredContact: cleanText(parsed.preferredContact, 30),
      lang: parsed.lang === "es" ? "es" : "en",
      hasNetScenario: Boolean(parsed.hasNetScenario),
      savedAt: parsed.savedAt,
    };
  } catch {
    return null;
  }
}

export function clearSellerPlanContext(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}

const CHANNEL_LABELS: Record<ChannelFocus, { en: string; es: string }> = {
  local: { en: "South Florida buyer agents", es: "Agentes en el sur de Florida" },
  national: { en: "U.S. relocating buyers", es: "Compradores en Estados Unidos" },
  international: { en: "Spain and LATAM channels", es: "Canales de España y Latinoamérica" },
};

export function formatChannelLabel(channel: ChannelFocus, lang: "en" | "es"): string {
  return CHANNEL_LABELS[normalizeChannel(channel)][lang];
}
