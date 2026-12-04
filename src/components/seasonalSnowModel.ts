// Seasonal snowfall canopy & Christmas gratitude tag — pure model.
// No DOM dependencies so scripts/verify-seasonal-snow.ts can import it directly.

export const SEASONAL_SNOW_ENABLED = true;

export type SeasonalLang = "en" | "es";

/**
 * Active from Nov 25 through Jan 6 inclusive (using local calendar month/day).
 * Month is 0-indexed (0 = Jan, 10 = Nov, 11 = Dec).
 */
export function isSeasonalWindowActive(date: Date = new Date()): boolean {
  const month = date.getMonth();
  const day = date.getDate();
  return (month === 10 && day >= 25) || month === 11 || (month === 0 && day <= 6);
}

const normalizePath = (pathname: string): string => pathname.replace(/\/+$/, "") || "/";

const SEASONAL_EXACT_ROUTES = new Set<string>([
  "/",
  "/es",
  "/global-desk",
  "/es/spain-desk",
  "/gilmar-spain",
  "/spain-mls-listing",
  "/sell",
  "/buy",
  "/es/vender",
  "/es/comprar",
  "/home-value",
  "/new-construction",
  "/agents",
  "/es/agentes",
  "/la-comision-secreta",
  "/markets",
]);

/**
 * Routes where the seasonal snowfall canopy and Christmas gratitude tag appear:
 * homepage, Global Desk & bilateral routes, sell/buy pages, and landing pages.
 */
export function isSeasonalSnowRoute(pathname: string): boolean {
  const p = normalizePath(pathname);
  if (SEASONAL_EXACT_ROUTES.has(p)) return true;
  return (
    p.startsWith("/sell-") ||
    p.startsWith("/es/vender-") ||
    p.startsWith("/vender-")
  );
}

/**
 * Resolves the display language for the seasonal tag, honoring in-page EN/ES
 * toggles on `/global-desk` and `/gilmar-spain` via `document.documentElement.lang`.
 */
export function seasonalLangForPath(pathname: string, docLang?: string): SeasonalLang {
  const p = normalizePath(pathname);
  if (p === "/global-desk" || p === "/gilmar-spain") {
    return docLang?.toLowerCase().startsWith("es") ? "es" : "en";
  }
  if (
    p === "/es" ||
    p.startsWith("/es/") ||
    p === "/la-comision-secreta" ||
    p.startsWith("/vender-")
  ) {
    return "es";
  }
  return "en";
}

export const SEASONAL_TAG_COPY = {
  en: {
    lead: "Christmas Season",
    note: "Thankful for your trust",
    ariaLabel: "Christmas Season — Thankful for your trust",
  },
  es: {
    lead: "Navidad",
    note: "Agradecidos por su confianza",
    ariaLabel: "Navidad — Agradecidos por su confianza",
  },
} as const;

export interface SnowRenderEnv {
  enabled: boolean;
  inWindow: boolean;
  routeActive: boolean;
  reducedMotion: boolean;
  automated: boolean;
}

export function shouldAnimateSnow(env: SnowRenderEnv): boolean {
  return env.enabled && env.inWindow && env.routeActive && !env.reducedMotion && !env.automated;
}

export function shouldShowSeasonalTag(
  env: Pick<SnowRenderEnv, "enabled" | "inWindow" | "routeActive">,
): boolean {
  return env.enabled && env.inWindow && env.routeActive;
}

export function flakeCountForWidth(width: number): number {
  if (width < 640) return 30;
  if (width < 1024) return 46;
  return 64;
}
