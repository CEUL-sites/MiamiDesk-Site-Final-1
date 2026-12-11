import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Loader2,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  formatGlobalPrice,
  GLOBAL_CORRIDORS,
  GLOBAL_COUNTRIES,
  SPAIN_SUBZONES,
  type GlobalCountry,
  type GlobalSearchResponse,
  type PublicGlobalListing,
} from "../../lib/globalInventory";
import { pushEvent } from "../../lib/analytics";

type Lang = "en" | "es";

const WA_US = "https://wa.me/19548656622";
const WA_ES = "https://wa.me/34646853078";

interface Filters {
  q: string;
  country: "" | GlobalCountry;
  region: string;
  type: string;
  minPrice: string;
  maxPrice: string;
  beds: string;
  sort: string;
}

const PROPERTY_TYPES = [
  { value: "", en: "All property types", es: "Todos los tipos" },
  { value: "villa", en: "Villa / Estate", es: "Villa / Residencia" },
  { value: "apartment", en: "Apartment", es: "Apartamento / Piso" },
  { value: "penthouse", en: "Penthouse", es: "Ático" },
  { value: "new_build", en: "New Development", es: "Obra nueva" },
  { value: "plot", en: "Land / Plot", es: "Parcela / Solar" },
  { value: "other", en: "Commercial / Other", es: "Comercial / Otro" },
] as const;

const PRICE_MIN_STEPS = [
  { value: "", en: "No min", es: "Sin mínimo" },
  { value: "500000", en: "500K+", es: "500K+" },
  { value: "1000000", en: "1M+", es: "1M+" },
  { value: "2000000", en: "2M+", es: "2M+" },
  { value: "3500000", en: "3.5M+", es: "3.5M+" },
  { value: "5000000", en: "5M+", es: "5M+" },
] as const;

const PRICE_MAX_STEPS = [
  { value: "", en: "No max", es: "Sin máximo" },
  { value: "1000000", en: "Up to 1M", es: "Hasta 1M" },
  { value: "2000000", en: "Up to 2M", es: "Hasta 2M" },
  { value: "5000000", en: "Up to 5M", es: "Hasta 5M" },
  { value: "10000000", en: "Up to 10M", es: "Hasta 10M" },
] as const;

const BED_STEPS = [
  { value: "", en: "Any beds", es: "Dormitorios" },
  { value: "1", en: "1+ bd", es: "1+ dorm." },
  { value: "2", en: "2+ bd", es: "2+ dorm." },
  { value: "3", en: "3+ bd", es: "3+ dorm." },
  { value: "4", en: "4+ bd", es: "4+ dorm." },
  { value: "5", en: "5+ bd", es: "5+ dorm." },
] as const;

const SORTS = [
  { value: "newest", en: "Newest approved", es: "Recién aprobadas" },
  { value: "price-desc", en: "Price: High to Low", es: "Precio: Mayor a menor" },
  { value: "price-asc", en: "Price: Low to High", es: "Precio: Menor a mayor" },
] as const;

const COPY = {
  en: {
    eyebrow: "MIAMI GLOBAL DESK · AUTHORIZED INTERNATIONAL SEARCH",
    heading: "Search Approved International Properties",
    sub: "Prime properties in Spain, Venezuela, the Caribbean, and Latin America submitted by authorized owners, developers, and cooperating agencies for South Florida buyer-agent discovery.",
    registerCta: "Register Your Property & Cooperation Terms",
    buyerMatchCta: "Request a Private Buyer Match",
    searchPlaceholder: "City, zone, residence type, or reference (e.g. Salamanca, Marbella, Caracas)",
    searchBtn: "Search",
    clearFilters: "Clear filters",
    spainZonesLabel: "Spain corridors:",
    allSpain: "All Spain",
    verifiedBadge: "Approved for Cooperation",
    comingSoonBadge: "Curated Portal · Opening Soon — Now Accepting Authorized Inventory",
    comingSoonTitle: "Be among the first authorized properties published for South Florida buyer agents.",
    comingSoonBody:
      "Every listing displayed here is submitted directly by an authorized owner, developer, or cooperating agency and reviewed individually by Carlos Uzcategui before publication. Register your property and cooperation terms below to enter the review queue, or request a private buyer match in Spain, Venezuela, or the Caribbean.",
    registerCorridorCta: "Register in this corridor",
    conceptualCaption: "Conceptual architecture · Not a property listing",
    buyerBoxKicker: "For Miami Buyer Agents & International Buyers",
    buyerBoxTitle: "Searching for a specific residence in Spain, Venezuela, or the Caribbean?",
    buyerBoxBody:
      "Share your target city, budget, and timeline with Carlos Uzcategui. We coordinate private introductions with authorized local agencies and developers while protecting buyer-agent representation.",
    buyerBoxBtn: "Send Private Search Criteria via WhatsApp",
    noFilterMatch: "No approved properties match these exact filters yet.",
    resetAndShowAll: "Show all approved listings",
    viewDetails: "View details & inquire",
    inquireProperty: "Inquire / Register Buyer with Carlos",
    close: "Close",
    specs: {
      ref: "Reference",
      market: "Market",
      type: "Property type",
      condition: "Condition",
      beds: "Bedrooms",
      baths: "Bathrooms",
      built: "Built area",
      plot: "Plot area",
      cooperation: "Brokerage coordination",
      cooperationVal: "Florida Licensed Realtor® SL705771 · United Realty Group (written bilateral terms)",
    },
    disclaimer:
      "All international properties are displayed only after written owner, developer, or cooperating-agency authorization and brokerage review. Originating local teams retain the mandate, local negotiation, and closing. Cooperation terms are property-specific and agreed privately in writing. No exposure, placement, or buyer is guaranteed. Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.",
  },
  es: {
    eyebrow: "MIAMI GLOBAL DESK · BÚSQUEDA INTERNACIONAL AUTORIZADA",
    heading: "Buscador de Propiedades Internacionales Aprobadas",
    sub: "Propiedades prime en España, Venezuela, el Caribe y Latinoamérica registradas por propietarios, promotores y agencias autorizadas para su descubrimiento por agentes compradores del sur de Florida.",
    registerCta: "Registrar Propiedad y Comisión de Cooperación",
    buyerMatchCta: "Solicitar Búsqueda Privada",
    searchPlaceholder: "Ciudad, zona, tipo o referencia (ej. Salamanca, Marbella, Caracas)",
    searchBtn: "Buscar",
    clearFilters: "Limpiar filtros",
    spainZonesLabel: "Corredores en España:",
    allSpain: "Toda España",
    verifiedBadge: "Aprobada para Cooperación",
    comingSoonBadge: "Portal Curado · Próxima Apertura — Recibiendo Inventario Autorizado",
    comingSoonTitle: "Publique sus propiedades autorizadas ante la red de agentes compradores del sur de Florida.",
    comingSoonBody:
      "Cada propiedad visible en este buscador es registrada por un propietario, promotor o agencia con mandato vigente y aprobada individualmente por Carlos Uzcategui antes de publicarse. Registre su inmueble y la comisión de cooperación ofrecida para entrar en revisión, o envíenos su búsqueda privada.",
    registerCorridorCta: "Registrar en este mercado",
    conceptualCaption: "Arquitectura conceptual · No es una propiedad en venta",
    buyerBoxKicker: "Para Agentes de Miami y Compradores Internacionales",
    buyerBoxTitle: "¿Busca una propiedad concreta en España, Venezuela o el Caribe?",
    buyerBoxBody:
      "Comparta ciudad, presupuesto y plazo con Carlos Uzcategui. Coordinamos introducciones privadas con agencias y promotores locales autorizados, protegiendo la representación del agente comprador.",
    buyerBoxBtn: "Enviar Criterios de Búsqueda por WhatsApp",
    noFilterMatch: "Todavía no hay propiedades aprobadas que coincidan con estos filtros.",
    resetAndShowAll: "Ver todas las propiedades aprobadas",
    viewDetails: "Ver ficha y consultar",
    inquireProperty: "Consultar / Registrar Comprador con Carlos",
    close: "Cerrar",
    specs: {
      ref: "Referencia",
      market: "Mercado",
      type: "Tipo",
      condition: "Estado",
      beds: "Dormitorios",
      baths: "Baños",
      built: "Superficie construida",
      plot: "Parcela",
      cooperation: "Coordinación en Florida",
      cooperationVal: "Florida Licensed Realtor® SL705771 · United Realty Group (acuerdo escrito)",
    },
    disclaimer:
      "Todas las propiedades internacionales se publican únicamente tras autorización escrita del propietario, promotor o agencia colaboradora y revisión de la correduría. El equipo local de origen conserva el mandato, la negociación y el cierre. Las condiciones de cooperación se acuerdan por escrito propiedad por propiedad. No se garantiza exposición, publicación ni comprador. Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.",
  },
} as const;

function selectClass() {
  return "w-full appearance-none border border-white/15 bg-navy/60 px-3 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white/85 focus:border-gold focus:outline-none";
}

function DetailModal({
  listing,
  lang,
  onClose,
}: {
  listing: PublicGlobalListing;
  lang: Lang;
  onClose: () => void;
}) {
  const t = COPY[lang];
  const [idx, setIdx] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && listing.photos.length > 1) setIdx((i) => (i + 1) % listing.photos.length);
      if (e.key === "ArrowLeft" && listing.photos.length > 1) setIdx((i) => (i - 1 + listing.photos.length) % listing.photos.length);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, listing.photos.length]);

  const waBase = listing.country === "Spain" || lang === "es" ? WA_ES : WA_US;
  const waText =
    lang === "es"
      ? `Hola Carlos, solicito información y términos de cooperación sobre la propiedad aprobada en Miami Global Desk: ${listing.title} (${listing.id}, ${listing.locationLabel}).`
      : `Hello Carlos, I would like details and buyer-agent cooperation terms for the approved Miami Global Desk property: ${listing.title} (${listing.id}, ${listing.locationLabel}).`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-navy-deep/85 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={listing.title}
      onClick={onClose}
    >
      <div
        className="relative my-8 w-full max-w-3xl border border-gold/35 bg-navy-deep text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center bg-navy/85 text-white/80 transition-colors hover:text-gold"
        >
          <X size={18} />
        </button>

        {listing.photos.length > 0 && (
          <div className="relative h-64 w-full bg-navy/40 sm:h-80">
            <img
              src={listing.photos[idx]}
              alt={`${listing.title} — ${idx + 1}`}
              className="h-full w-full object-cover"
            />
            {listing.photos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => setIdx((i) => (i - 1 + listing.photos.length) % listing.photos.length)}
                  className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-navy/75 text-white/85 hover:text-gold"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setIdx((i) => (i + 1) % listing.photos.length)}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-navy/75 text-white/85 hover:text-gold"
                >
                  <ChevronRight size={18} />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-navy/80 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.12em] text-white/85">
                  {idx + 1} / {listing.photos.length}
                </div>
              </>
            )}
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-gold/40 bg-gold/10 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.12em] text-gold">
              {t.verifiedBadge}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/65">
              {listing.id}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl font-semibold text-white sm:text-3xl">{listing.title}</h3>
            <p className="font-serif text-2xl font-semibold text-gold">
              {formatGlobalPrice(listing.askingPriceNum, listing.currency, listing.askingPriceDisplay)}
            </p>
          </div>
          <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-white/75">
            <MapPin size={13} className="text-gold" aria-hidden="true" />
            {listing.locationLabel}
          </p>

          {listing.summary && (
            <p className="mt-5 font-sans text-sm leading-relaxed text-white/85">{listing.summary}</p>
          )}

          {listing.features.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {listing.features.map((feat) => (
                <span
                  key={feat}
                  className="border border-white/15 bg-white/[0.04] px-3 py-1 font-sans text-xs text-white/80"
                >
                  {feat}
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
            <SpecRow label={t.specs.ref} value={listing.id} />
            <SpecRow label={t.specs.market} value={listing.locationLabel} />
            <SpecRow label={t.specs.type} value={listing.propertyType} />
            {listing.condition && <SpecRow label={t.specs.condition} value={listing.condition} />}
            {listing.bedrooms != null && <SpecRow label={t.specs.beds} value={String(listing.bedrooms)} />}
            {listing.bathrooms != null && <SpecRow label={t.specs.baths} value={String(listing.bathrooms)} />}
            {listing.builtAreaSqm != null && (
              <SpecRow label={t.specs.built} value={`${listing.builtAreaSqm.toLocaleString("en-US")} m²`} />
            )}
            {listing.plotAreaSqm != null && (
              <SpecRow label={t.specs.plot} value={`${listing.plotAreaSqm.toLocaleString("en-US")} m²`} />
            )}
            <SpecRow label={t.specs.cooperation} value={t.specs.cooperationVal} />
          </div>

          <a
            href={`${waBase}?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              pushEvent("global_inventory_inquire", {
                listing_id: listing.id,
                country: listing.country,
                language: lang,
              })
            }
            className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
          >
            <MessageCircle size={15} aria-hidden="true" />
            {t.inquireProperty}
          </a>
          <p className="mt-3 font-sans text-xs leading-relaxed text-white/60">{t.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/65">{label}</span>
      <span className="text-right font-sans text-sm text-white/90">{value}</span>
    </div>
  );
}

export function GlobalInventoryBrowser({
  lang,
  defaultCountry = "",
  onSelectMarketForRegistration,
}: {
  lang: Lang;
  defaultCountry?: "" | GlobalCountry;
  onSelectMarketForRegistration?: (country: GlobalCountry, region: string) => void;
}) {
  const t = COPY[lang];
  const [filters, setFilters] = useState<Filters>({
    q: "",
    country: defaultCountry,
    region: "",
    type: "",
    minPrice: "",
    maxPrice: "",
    beds: "",
    sort: "newest",
  });
  const [data, setData] = useState<GlobalSearchResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<PublicGlobalListing | null>(null);

  const fetchListings = useCallback(async (active: Filters) => {
    // Skip live network fetch during react-snap prerendering
    if (typeof navigator !== "undefined" && navigator.webdriver) {
      setData({ listings: [], total: 0, totalApproved: 0, countsByCountry: {}, updatedAt: "" });
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const p = new URLSearchParams();
      if (active.q.trim()) p.set("q", active.q.trim());
      if (active.country) p.set("country", active.country);
      if (active.region) p.set("region", active.region);
      if (active.type) p.set("type", active.type);
      if (active.minPrice) p.set("minPrice", active.minPrice);
      if (active.maxPrice) p.set("maxPrice", active.maxPrice);
      if (active.beds) p.set("beds", active.beds);
      if (active.sort) p.set("sort", active.sort);

      const res = await fetch(`/.netlify/functions/global-inventory-search?${p.toString()}`);
      if (!res.ok) throw new Error("fetch failed");
      const json = (await res.json()) as GlobalSearchResponse;
      setData(json);
    } catch {
      setData({ listings: [], total: 0, totalApproved: 0, countsByCountry: {}, updatedAt: "" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchListings(filters);
  }, [filters, fetchListings]);

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (filters.q.trim()) n++;
    if (filters.country) n++;
    if (filters.region) n++;
    if (filters.type) n++;
    if (filters.minPrice) n++;
    if (filters.maxPrice) n++;
    if (filters.beds) n++;
    return n;
  }, [filters]);

  const clearFilters = () => {
    setFilters({
      q: "",
      country: "",
      region: "",
      type: "",
      minPrice: "",
      maxPrice: "",
      beds: "",
      sort: "newest",
    });
  };

  const handleRegisterJump = (country?: GlobalCountry, region?: string) => {
    pushEvent("global_inventory_register_click", {
      country: country || filters.country || "any",
      region: region || filters.region || "",
      language: lang,
    });
    if (onSelectMarketForRegistration && country) {
      onSelectMarketForRegistration(country, region || "");
    }
    const el = document.getElementById("listing-request");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const waBuyerBase = filters.country === "Spain" || lang === "es" ? WA_ES : WA_US;
  const buyerCriteriaSummary = [
    filters.country || (lang === "es" ? "España / Internacional" : "Spain / International"),
    filters.region,
    filters.type,
    filters.minPrice ? `min ${filters.minPrice}` : "",
    filters.maxPrice ? `max ${filters.maxPrice}` : "",
    filters.beds ? `${filters.beds}+ beds` : "",
    filters.q.trim(),
  ]
    .filter(Boolean)
    .join(" · ");

  const buyerMatchWaText =
    lang === "es"
      ? `Hola Carlos, busco una propiedad internacional vía Miami Global Desk (${buyerCriteriaSummary}). ¿Podemos revisar disponibilidad autorizada o fuera de mercado?`
      : `Hello Carlos, I am searching for an international property via Miami Global Desk (${buyerCriteriaSummary}). Could we review authorized or pre-release inventory?`;

  const visibleCorridors = useMemo(() => {
    if (!filters.country) return GLOBAL_CORRIDORS;
    const matched = GLOBAL_CORRIDORS.filter((c) => c.country === filters.country);
    return matched.length > 0 ? matched : GLOBAL_CORRIDORS;
  }, [filters.country]);

  const listings = data?.listings ?? [];
  const totalApproved = data?.totalApproved ?? 0;

  return (
    <section
      id="global-inventory"
      aria-labelledby="global-inventory-heading"
      className="scroll-mt-20 border-b border-white/10 bg-navy-deep px-6 py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header + Dual Conversion CTAs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              <Globe2 size={14} aria-hidden="true" />
              {t.eyebrow}
            </p>
            <h2
              id="global-inventory-heading"
              className="mt-3 text-balance font-serif text-3xl leading-tight text-white md:text-5xl"
            >
              {t.heading}
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-white/75 md:text-base">{t.sub}</p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
            <a
              href="#listing-request"
              onClick={(e) => {
                if (onSelectMarketForRegistration) {
                  e.preventDefault();
                  handleRegisterJump(filters.country || "Spain", filters.region);
                }
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-colors hover:bg-white"
            >
              {t.registerCta}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              href={`${waBuyerBase}?text=${encodeURIComponent(buyerMatchWaText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white/85 transition-colors hover:border-gold hover:text-gold"
            >
              <MessageCircle size={14} aria-hidden="true" />
              {t.buyerMatchCta}
            </a>
          </div>
        </div>

        {/* Search & Filter Box — Styled identically to the Miami MLS ListingsBrowser */}
        <div className="mt-10 border border-gold/25 bg-white/[0.03] p-5 sm:p-6">
          {/* Country Quick-Pills */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="International markets">
            {GLOBAL_COUNTRIES.map((c) => {
              const active = filters.country === c.value;
              const count = c.value ? data?.countsByCountry?.[c.value] ?? 0 : totalApproved;
              return (
                <button
                  key={c.value || "all"}
                  type="button"
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      country: c.value,
                      region: c.value === "Spain" ? f.region : "",
                    }))
                  }
                  className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "border-gold bg-gold font-bold text-navy-deep"
                      : "border-white/15 bg-navy/50 text-white/75 hover:border-gold/60 hover:text-white"
                  }`}
                >
                  {lang === "es" ? c.es : c.en}
                  {count > 0 && <span className="ml-1.5 opacity-80">({count})</span>}
                </button>
              );
            })}
          </div>

          {/* Spain Sub-zone Quick Pills when Spain or All is selected */}
          {(filters.country === "Spain" || filters.country === "") && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
                {t.spainZonesLabel}
              </span>
              <button
                type="button"
                onClick={() => setFilters((f) => ({ ...f, country: "Spain", region: "" }))}
                className={`border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  filters.country === "Spain" && !filters.region
                    ? "border-gold/80 bg-gold/15 text-gold"
                    : "border-white/10 text-white/65 hover:border-gold/40 hover:text-white"
                }`}
              >
                {t.allSpain}
              </button>
              {SPAIN_SUBZONES.map((zone) => {
                const active = filters.region === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, country: "Spain", region: active ? "" : zone }))}
                    className={`border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      active
                        ? "border-gold bg-gold/20 text-gold"
                        : "border-white/10 text-white/65 hover:border-gold/40 hover:text-white"
                    }`}
                  >
                    {zone}
                  </button>
                );
              })}
            </div>
          )}

          {/* Main Search Row */}
          <div className="mt-4 grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/80"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filters.q}
                onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full border border-white/15 bg-navy/60 py-2.5 pl-10 pr-3 font-sans text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Property type"
                value={filters.type}
                onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}
                className={selectClass()}
              >
                {PROPERTY_TYPES.map((opt) => (
                  <option key={opt.value || "all"} value={opt.value}>
                    {lang === "es" ? opt.es : opt.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Minimum price"
                value={filters.minPrice}
                onChange={(e) => setFilters((f) => ({ ...f, minPrice: e.target.value }))}
                className={selectClass()}
              >
                {PRICE_MIN_STEPS.map((opt) => (
                  <option key={opt.value || "min"} value={opt.value}>
                    {lang === "es" ? opt.es : opt.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1">
              <select
                aria-label="Bedrooms"
                value={filters.beds}
                onChange={(e) => setFilters((f) => ({ ...f, beds: e.target.value }))}
                className={selectClass()}
              >
                {BED_STEPS.map((opt) => (
                  <option key={opt.value || "beds"} value={opt.value}>
                    {lang === "es" ? opt.es : opt.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Sort"
                value={filters.sort}
                onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
                className={selectClass()}
              >
                {SORTS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === "es" ? opt.es : opt.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Maximum price"
                value={filters.maxPrice}
                onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))}
                className="appearance-none border border-white/15 bg-navy/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/80 focus:border-gold focus:outline-none"
              >
                {PRICE_MAX_STEPS.map((opt) => (
                  <option key={opt.value || "max"} value={opt.value}>
                    {lang === "es" ? opt.es : opt.en}
                  </option>
                ))}
              </select>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-mono text-xs uppercase tracking-[0.12em] text-gold underline underline-offset-4 hover:text-white"
                >
                  {t.clearFilters} ({activeFilterCount})
                </button>
              )}
            </div>

            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              <ShieldCheck size={14} className="text-gold" aria-hidden="true" />
              {loading
                ? lang === "es"
                  ? "Verificando cartera aprobada…"
                  : "Checking approved portfolio…"
                : totalApproved > 0
                  ? lang === "es"
                    ? `${listings.length} de ${totalApproved} propiedad(es) aprobada(s)`
                    : `${listings.length} of ${totalApproved} approved propert${totalApproved === 1 ? "y" : "ies"}`
                  : t.comingSoonBadge}
            </p>
          </div>
        </div>

        {/* Results Area */}
        <div className="mt-8">
          {loading ? (
            <div className="flex items-center justify-center border border-white/10 bg-white/[0.02] py-16">
              <Loader2 size={24} className="animate-spin text-gold" />
            </div>
          ) : listings.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden border border-white/12 bg-white/[0.03] transition-colors hover:border-gold/60"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-navy text-left"
                  >
                    {item.photos[0] ? (
                      <img
                        src={item.photos[0]}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-navy text-gold/50">
                        <Building2 size={32} />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 bg-navy-deep/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
                      {item.country}
                    </span>
                    {item.photos.length > 1 && (
                      <span className="absolute bottom-3 right-3 bg-navy-deep/80 px-2 py-0.5 font-mono text-[11px] text-white/85">
                        {item.photos.length} photos
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
                      {item.locationLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl leading-snug text-white">{item.title}</h3>
                    <p className="mt-2 font-serif text-2xl font-semibold text-white">
                      {formatGlobalPrice(item.askingPriceNum, item.currency, item.askingPriceDisplay)}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-white/70">
                      {item.bedrooms != null && <span>{item.bedrooms} {lang === "es" ? "dorm." : "bd"}</span>}
                      {item.bathrooms != null && <span>{item.bathrooms} {lang === "es" ? "baños" : "ba"}</span>}
                      {item.builtAreaSqm != null && <span>{item.builtAreaSqm.toLocaleString("en-US")} m²</span>}
                    </div>

                    {item.summary && (
                      <p className="mt-3 line-clamp-2 font-sans text-xs leading-relaxed text-white/70">
                        {item.summary}
                      </p>
                    )}

                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        className="inline-flex w-full items-center justify-center gap-2 border border-gold/50 bg-gold/10 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold transition-colors hover:bg-gold hover:text-navy-deep"
                      >
                        {t.viewDetails}
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : totalApproved > 0 ? (
            <div className="border border-white/15 bg-white/[0.02] p-10 text-center">
              <p className="font-serif text-2xl text-white">{t.noFilterMatch}</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 bg-gold px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep hover:bg-white"
              >
                {t.resetAndShowAll}
              </button>
            </div>
          ) : (
            /* Launch / Opening Soon Showcase with bespoke Gemini architectural corridor visuals */
            <div className="space-y-8">
              <div className="border border-gold/30 bg-white/[0.04] p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                  {t.comingSoonBadge}
                </span>
                <h3 className="mt-4 max-w-3xl font-serif text-2xl leading-snug text-white sm:text-3xl">
                  {t.comingSoonTitle}
                </h3>
                <p className="mt-3 max-w-3xl font-sans text-sm leading-relaxed text-white/75 sm:text-base">
                  {t.comingSoonBody}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {visibleCorridors.map((corridor) => (
                  <article
                    key={corridor.id}
                    className="group flex flex-col overflow-hidden border border-white/12 bg-white/[0.03] transition-colors hover:border-gold/60"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                      <img
                        src={corridor.image}
                        alt={lang === "es" ? corridor.titleEs : corridor.titleEn}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 left-2 bg-navy-deep/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white/75">
                        {t.conceptualCaption}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
                        {lang === "es" ? corridor.subtitleEs : corridor.subtitleEn}
                      </p>
                      <h4 className="mt-1.5 font-serif text-lg leading-snug text-white">
                        {lang === "es" ? corridor.titleEs : corridor.titleEn}
                      </h4>
                      <p className="mt-2 font-sans text-xs leading-relaxed text-white/70">
                        {lang === "es" ? corridor.focusEs : corridor.focusEn}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleRegisterJump(corridor.country, corridor.defaultRegion)}
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold transition-colors hover:text-white"
                      >
                        {t.registerCorridorCta}
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dedicated Buyer / Miami Agent Private Match Strip (captures search intent with zero lead leakage) */}
        <div className="mt-10 flex flex-col justify-between gap-6 border border-white/15 bg-white/[0.03] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold">
              {t.buyerBoxKicker}
            </p>
            <h3 className="mt-2 font-serif text-2xl text-white">{t.buyerBoxTitle}</h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-white/75">{t.buyerBoxBody}</p>
          </div>
          <a
            href={`${waBuyerBase}?text=${encodeURIComponent(buyerMatchWaText)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              pushEvent("global_inventory_buyer_match", {
                criteria: buyerCriteriaSummary,
                language: lang,
              })
            }
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-gold bg-gold/10 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold transition-colors hover:bg-gold hover:text-navy-deep"
          >
            <MessageCircle size={15} aria-hidden="true" />
            {t.buyerBoxBtn}
          </a>
        </div>

        <p className="mt-6 font-sans text-xs leading-relaxed text-white/55">{t.disclaimer}</p>
      </div>

      {selected && <DetailModal listing={selected} lang={lang} onClose={() => setSelected(null)} />}
    </section>
  );
}
