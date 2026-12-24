/**
 * LanguageSwitcher — compact EN / ES toggle.
 * Uses a route map so /es/vender ↔ /sell, etc. are properly resolved
 * instead of slicing the path prefix (which produces bare 404 routes).
 */

// Canonical EN ↔ ES route pairs. Keys must be the live canonical paths (not
// legacy redirect routes like /sell-south-florida or /spain-desk), so the toggle lands on
// the real page in one hop and matches the reciprocal hreflang clusters.
const ES_TO_EN: Record<string, string> = {
  "/es": "/",
  "/es/vender": "/sell",
  "/es/comprar": "/buy",
  "/es/agentes": "/agents",
  "/es/contacto": "/contact",
  "/es/spain-desk": "/global-desk",
  "/es/registro-cooperacion": "/global-desk/cooperation-register",
  "/es/venta-de-fincas-rusticas": "/ranch-and-farmland-sales",
  "/es/gracias/agente": "/thanks/agent",
  "/es/propiedades": "/listings",
  "/es/informe-de-mercado": "/market-report",
  "/es/vender-doral": "/sell-doral",
  "/es/vender-brickell": "/sell-brickell",
  "/es/vender-coral-gables": "/sell-coral-gables",
  "/es/vender-weston": "/sell-weston",
  "/es/vender-miami": "/sell-miami",
  "/es/vender-hialeah": "/sell-hialeah",
  "/es/vender-kendall": "/sell-kendall",
  "/es/vender-pembroke-pines": "/sell-pembroke-pines",
  "/es/vender-aventura": "/sell-aventura",
  "/es/vender-fort-lauderdale": "/sell-fort-lauderdale",
};

const EN_TO_ES: Record<string, string> = {
  "/": "/es",
  "/sell": "/es/vender",
  "/buy": "/es/comprar",
  "/agents": "/es/agentes",
  "/contact": "/es/contacto",
  "/global-desk": "/es/spain-desk",
  "/global-desk/cooperation-register": "/es/registro-cooperacion",
  "/ranch-and-farmland-sales": "/es/venta-de-fincas-rusticas",
  // The Spanish seller page opens with the same value question.
  "/home-value": "/es/vender#informe",
  "/thanks/agent": "/es/gracias/agente",
  "/listings": "/es/propiedades",
  "/market-report": "/es/informe-de-mercado",
  "/sell-doral": "/es/vender-doral",
  "/sell-brickell": "/es/vender-brickell",
  "/sell-coral-gables": "/es/vender-coral-gables",
  "/sell-weston": "/es/vender-weston",
  "/sell-miami": "/es/vender-miami",
  "/sell-hialeah": "/es/vender-hialeah",
  "/sell-kendall": "/es/vender-kendall",
  "/sell-pembroke-pines": "/es/vender-pembroke-pines",
  "/sell-aventura": "/es/vender-aventura",
  "/sell-fort-lauderdale": "/es/vender-fort-lauderdale",
};

/** `spanish` marks the language on screen when the address alone does not, as on /global-desk?lang=es. */
export function LanguageSwitcher({ onLight = false, spanish }: { onLight?: boolean; spanish?: boolean }) {
  const path =
    typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") || "/" : "/";

  // Pages for owners in Spain exist only in Spanish; Global Desk is the English page on the same service.
  const spainOwnerPage = path.startsWith("/vender-");
  const isEs = path === "/es" || path.startsWith("/es/") || spainOwnerPage;

  const showsSpanish = spanish ?? isEs;

  const enHref = isEs
    ? (spainOwnerPage ? "/global-desk" : ES_TO_EN[path] ?? "/")
    : path;

  const esHref = isEs
    ? path
    : (EN_TO_ES[path] ?? "/es");

  const baseClass =
    "inline-flex min-h-11 min-w-11 items-center justify-center font-sans text-[15px] font-semibold transition-colors duration-200 xl:min-w-0 xl:px-1.5";
  const activeClass = onLight ? "text-gold-ink" : "text-gold-soft";
  const inactiveClass = onLight
    ? "text-navy hover:text-gold-ink"
    : "text-white hover:text-gold-soft";
  const dividerClass = onLight ? "text-navy/70 text-xs" : "text-white/70 text-xs";

  return (
    <div className="flex items-center gap-1" role="group" aria-label={showsSpanish ? "Selector de idioma" : "Language selector"}>
      <a
        href={enHref}
        aria-current={!showsSpanish ? "page" : undefined}
        className={`${baseClass} ${!showsSpanish ? activeClass : inactiveClass}`}
      >
        EN<span className="sr-only"> — Switch to English</span>
      </a>
      <span className={dividerClass} aria-hidden="true">
        |
      </span>
      <a
        href={esHref}
        aria-current={showsSpanish ? "page" : undefined}
        className={`${baseClass} ${showsSpanish ? activeClass : inactiveClass}`}
      >
        ES<span className="sr-only" lang="es"> — Cambiar a Español</span>
      </a>
    </div>
  );
}
