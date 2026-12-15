import { Fragment, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { PortalHeroVideo } from "./PortalHeroVideo";
import { CONTACT } from "../../constants";
import { PORTAL_LISTINGS, type PortalLang, type PortalListing } from "../../data/portalListings";
import { pushEvent } from "../../lib/analytics";
import {
  PORTAL_DEFAULTS,
  PORTAL_OFFER_LABELS,
  PORTAL_TYPES,
  PORTAL_TYPE_LABELS,
  type PortalFilters,
  countryLabel,
  filterPortalListings,
  formatPortalPrice,
  formatSqm,
  portalCountries,
  portalFiltersFromSearch,
  portalFiltersToSearch,
} from "./portalModel";

export const PORTAL_PAGE_PATH = { en: "/global-desk/properties", es: "/es/propiedades-internacionales" } as const;
const REGISTER_PATH = { en: "/global-desk/cooperation-register", es: "/es/registro-cooperacion" } as const;

const COPY = {
  en: {
    eyebrow: "International Property Portal · Miami Global Desk",
    heading: "Search International Properties",
    subtitle:
      "Properties outside Florida registered by owners, agents and agencies who offer cooperation to Florida buyer agents. Reviewed by the Miami Global Desk before they appear. These are not MLS listings.",
    searchPlaceholder: "Search by city, region, country or property name…",
    searchAria: "Search international properties by city, region, country or name",
    country: "Country", allCountries: "All countries",
    type: "Type", allTypes: "All types",
    offer: "Offer", allOffers: "Sale or rent",
    minPrice: "Min price", noMin: "No min",
    beds: "Beds", anyBeds: "Any beds",
    sort: "Sort", newest: "Newest", priceDesc: "Price: High to Low", priceAsc: "Price: Low to High",
    matched: (n: number) => `${n} propert${n === 1 ? "y" : "ies"} matched`,
    reset: "Reset filters",
    empty: "No portal properties match these filters yet. Clear a filter, or tell the desk what your buyer needs.",
    clear: "Clear filters",
    briefCta: "Describe Your Buyer's Brief",
    cardSource: "Portal listing · Not MLS",
    cooperation: "Buyer-agent cooperation offered",
    view: "View details →",
    bedsShort: "bd", bathsShort: "ba", built: "built", outdoor: "outdoor",
    presentedBy: "Presented by",
    details: { type: "Type", offer: "Offer", location: "Location", beds: "Bedrooms", baths: "Bathrooms", built: "Built area", outdoor: "Outdoor area", ref: "Portal ref." },
    toConfirm: "To confirm",
    askCta: "Ask About This Property",
    agentCta: "Florida Agent: Request Cooperation Terms",
    moreCta: "Full property page",
    close: "Close",
    prev: "Previous photo", next: "Next photo",
    registerLead: "Own or represent a property outside Florida?",
    registerCta: "Register it for the portal",
    sourceNote:
      "Portal entries are supplied by the registering owner, agent or agency, reviewed by the Miami Global Desk, and kept separate from MLS data. They are not MLS listings and are not offered through IDX. Information deemed reliable but not guaranteed; confirm every detail in writing. Buyer-agent compensation is agreed in writing between brokerages for each transaction and is not published here. Properties located in Florida are marketed through the MLS.",
    askText: (l: PortalListing) => `Hello Carlos, I would like details on ${l.title.en} (portal ref. ${l.id}).`,
    agentText: (l: PortalListing) => `Hello Carlos, I am a licensed real estate agent with a buyer who may fit ${l.title.en} (portal ref. ${l.id}). Please send the cooperation terms.`,
  },
  es: {
    eyebrow: "Portal Inmobiliario Internacional · Miami Global Desk",
    heading: "Buscar Propiedades Internacionales",
    subtitle:
      "Inmuebles fuera de Florida registrados por propietarios, agentes y agencias que ofrecen colaboración a agentes compradores de Florida. El Miami Global Desk los revisa antes de publicarlos. No son listados del MLS.",
    searchPlaceholder: "Buscar por ciudad, región, país o nombre del inmueble…",
    searchAria: "Buscar propiedades internacionales por ciudad, región, país o nombre",
    country: "País", allCountries: "Todos los países",
    type: "Tipo", allTypes: "Todos los tipos",
    offer: "Operación", allOffers: "Venta o alquiler",
    minPrice: "Precio mín.", noMin: "Sin mínimo",
    beds: "Dormitorios", anyBeds: "Cualquiera",
    sort: "Orden", newest: "Más recientes", priceDesc: "Precio: de mayor a menor", priceAsc: "Precio: de menor a mayor",
    matched: (n: number) => `${n} inmueble${n === 1 ? "" : "s"} encontrado${n === 1 ? "" : "s"}`,
    reset: "Restablecer filtros",
    empty: "Todavía no hay inmuebles del portal con estos filtros. Quite un filtro o cuéntenos qué busca su comprador.",
    clear: "Quitar filtros",
    briefCta: "Describir la Búsqueda de su Comprador",
    cardSource: "Ficha del portal · No es MLS",
    cooperation: "Colaboración con agente comprador",
    view: "Ver ficha →",
    bedsShort: "dorm.", bathsShort: "baños", built: "construidos", outdoor: "exteriores",
    presentedBy: "Presentado por",
    details: { type: "Tipo", offer: "Operación", location: "Ubicación", beds: "Dormitorios", baths: "Baños", built: "Superficie construida", outdoor: "Superficie exterior", ref: "Ref. del portal" },
    toConfirm: "Por confirmar",
    askCta: "Consultar Este Inmueble",
    agentCta: "Agente de Florida: Solicitar Condiciones",
    moreCta: "Ficha completa",
    close: "Cerrar",
    prev: "Foto anterior", next: "Foto siguiente",
    registerLead: "¿Tiene o representa un inmueble fuera de Florida?",
    registerCta: "Regístrelo para el portal",
    sourceNote:
      "Las fichas del portal las aporta el propietario, agente o agencia que las registra, las revisa el Miami Global Desk y se mantienen separadas de los datos del MLS. No son listados del MLS ni se ofrecen por IDX. Información considerada fiable pero no garantizada; confirme cada dato por escrito. La remuneración del agente comprador se acuerda por escrito entre agencias en cada operación y no se publica aquí. Los inmuebles situados en Florida se comercializan a través del MLS.",
    askText: (l: PortalListing) => `Hola Carlos, me gustaría recibir información sobre ${l.title.es} (ref. del portal ${l.id}).`,
    agentText: (l: PortalListing) => `Hola Carlos, soy agente inmobiliario con licencia y tengo un comprador que podría encajar con ${l.title.es} (ref. del portal ${l.id}). Por favor, envíeme las condiciones de colaboración.`,
  },
} as const;

const MIN_PRICES = ["", "250000", "500000", "1000000", "2000000", "5000000"];

function waLink(text: string): string {
  // Same US line (+1) as CONTACT.whatsappUS; /global-desk routes answer on +1.
  const number = CONTACT.phoneUSLink.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function selectClass() {
  return "w-full appearance-none border border-white/15 bg-navy/60 px-3 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white/80 focus:border-gold focus:outline-none";
}

function shortPrice(v: string, lang: PortalLang): string {
  const n = Number(v);
  if (n >= 1_000_000) return `${n / 1_000_000}M`;
  return lang === "es" ? `${n / 1000} mil` : `${n / 1000}K`;
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5">
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">{label}</span>
      <span className="text-right font-sans text-sm text-white/85">{value}</span>
    </div>
  );
}

function PortalDetail({ listing, lang, onClose }: { listing: PortalListing; lang: PortalLang; onClose: () => void }) {
  const t = COPY[lang];
  const photos = listing.photos;
  const [idx, setIdx] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && photos.length > 1) setIdx((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft" && photos.length > 1) setIdx((i) => (i - 1 + photos.length) % photos.length);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, photos.length]);

  const location = `${listing.city} · ${listing.region[lang]} · ${countryLabel(listing.country, lang)}`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-navy-deep/85 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={listing.title[lang]}
      onClick={onClose}
    >
      <div className="relative my-8 w-full max-w-3xl border border-gold/35 bg-navy-deep shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center bg-navy/80 text-white/70 transition-colors hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold"
        >
          <X size={18} />
        </button>

        {photos.length > 0 && (
          <div className="relative h-64 w-full bg-navy/40 sm:h-80">
            <img src={photos[idx].src} alt={photos[idx].alt[lang]} className="h-full w-full object-cover" />
            {photos.length > 1 && (
              <>
                <button type="button" aria-label={t.prev} onClick={() => setIdx((i) => (i - 1 + photos.length) % photos.length)} className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-navy/70 text-white/80 transition-colors hover:text-gold">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" aria-label={t.next} onClick={() => setIdx((i) => (i + 1) % photos.length)} className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-navy/70 text-white/80 transition-colors hover:text-gold">
                  <ChevronRight size={18} />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-navy/70 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                  {idx + 1} / {photos.length}
                </div>
              </>
            )}
          </div>
        )}

        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.cardSource}</p>
          <h3 className="mt-2 font-serif text-2xl text-white">{listing.title[lang]}</h3>
          <p className="mt-3 font-serif text-3xl font-semibold text-white">{formatPortalPrice(listing, lang)}</p>
          <p className="mt-1 font-sans text-xs text-white/65">{listing.priceNote[lang]}</p>
          <p className="mt-4 font-sans text-sm leading-relaxed text-white/80">{listing.summary[lang]}</p>
          {listing.highlights[lang].length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {listing.highlights[lang].map((h) => (
                <li key={h} className="font-sans text-sm text-white/75">· {h}</li>
              ))}
            </ul>
          )}

          <div className="mt-6">
            <DetailRow label={t.details.type} value={PORTAL_TYPE_LABELS[lang][listing.type]} />
            <DetailRow label={t.details.offer} value={PORTAL_OFFER_LABELS[lang][listing.offer]} />
            <DetailRow label={t.details.location} value={location} />
            {listing.bedrooms != null && <DetailRow label={t.details.beds} value={String(listing.bedrooms)} />}
            {listing.bathrooms != null && <DetailRow label={t.details.baths} value={String(listing.bathrooms)} />}
            {listing.builtSqm != null && <DetailRow label={t.details.built} value={formatSqm(listing.builtSqm, lang)} />}
            {listing.outdoorSqm != null && <DetailRow label={t.details.outdoor} value={formatSqm(listing.outdoorSqm, lang)} />}
            <DetailRow label={t.presentedBy} value={listing.presentedBy[lang]} />
            <DetailRow label={t.details.ref} value={listing.id} />
          </div>

          <p className="mt-4 font-sans text-xs leading-relaxed text-white/65">
            <span className="font-mono uppercase tracking-[0.12em] text-gold">{t.toConfirm}: </span>
            {listing.confirmNote[lang]}
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a
              href={waLink(t.askText(listing))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pushEvent("portal_enquiry_click", { portal_ref: listing.id, enquiry_type: "buyer", language: lang })}
              className="inline-flex items-center justify-center bg-gold px-5 py-3.5 text-center font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy transition-opacity hover:opacity-90"
            >
              {t.askCta}
            </a>
            {listing.cooperationOffered && (
              <a
                href={waLink(t.agentText(listing))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pushEvent("portal_enquiry_click", { portal_ref: listing.id, enquiry_type: "agent", language: lang })}
                className="inline-flex items-center justify-center border border-gold/50 px-5 py-3.5 text-center font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
              >
                {t.agentCta}
              </a>
            )}
          </div>
          {listing.detailHref && (
            <a
              href={lang === "es" ? `${listing.detailHref}?lang=es` : listing.detailHref}
              className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.12em] text-gold underline decoration-gold/50 underline-offset-4 hover:text-white"
            >
              {t.moreCta} →
            </a>
          )}
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] leading-relaxed text-white/60">{t.sourceNote}</p>
        </div>
      </div>
    </div>
  );
}

function PortalCard({ listing, lang, onSelect }: { listing: PortalListing; lang: PortalLang; onSelect: (l: PortalListing) => void }) {
  const t = COPY[lang];
  const photo = listing.photos[0];
  const facts = [
    listing.bedrooms != null ? `${listing.bedrooms} ${t.bedsShort}` : null,
    listing.bathrooms != null ? `${listing.bathrooms} ${t.bathsShort}` : null,
    listing.builtSqm != null ? `${formatSqm(listing.builtSqm, lang)} ${t.built}` : null,
  ].filter(Boolean);

  return (
    <button
      type="button"
      onClick={() => onSelect(listing)}
      className="group flex h-full w-full flex-col overflow-hidden border border-gold/20 bg-navy/75 text-left shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold"
    >
      <div className="relative h-52 w-full overflow-hidden bg-navy/40">
        {photo ? (
          <img src={photo.src} alt={photo.alt[lang]} loading="lazy" width="400" height="208" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-[0.12em] text-white/70">—</div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" />
        <div className="absolute left-3 top-3 bg-gold px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-navy-deep shadow">
          {PORTAL_TYPE_LABELS[lang][listing.type]}
        </div>
        <div className="absolute right-3 top-3 border border-white/25 bg-navy-deep/85 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
          {countryLabel(listing.country, lang)}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <p className="font-serif text-2xl font-semibold leading-none text-white">{formatPortalPrice(listing, lang)}</p>
        <p className="font-sans text-sm leading-snug text-white/85">{listing.title[lang]}</p>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{listing.city} · {listing.region[lang]}</p>
        {facts.length > 0 && <p className="font-sans text-xs text-white/70">{facts.join(" · ")}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-white/60">{t.cardSource}</span>
          {listing.cooperationOffered && (
            <span className="border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-emerald-300">
              {t.cooperation}
            </span>
          )}
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold opacity-80 group-hover:opacity-100">{t.view}</span>
      </div>
    </button>
  );
}

/**
 * Search for approved International Property Portal entries. Same look as the
 * MLS search, but a separate result set: portal entries are never mixed with
 * IDX listings (see src/data/portalListings.ts).
 */
export function PortalBrowser({
  lang = "en",
  syncUrl = true,
  showHeader = true,
  sectionId = "portal-search",
}: {
  lang?: PortalLang;
  syncUrl?: boolean;
  showHeader?: boolean;
  sectionId?: string;
}) {
  const t = COPY[lang];
  const [filters, setFilters] = useState<PortalFilters>(() =>
    typeof window === "undefined" ? { ...PORTAL_DEFAULTS } : portalFiltersFromSearch(window.location.search),
  );
  const [selected, setSelected] = useState<PortalListing | null>(null);
  const countries = useMemo(() => portalCountries(PORTAL_LISTINGS), []);
  const results = useMemo(() => filterPortalListings(PORTAL_LISTINGS, filters), [filters]);
  const hasActiveFilters = (Object.keys(PORTAL_DEFAULTS) as (keyof PortalFilters)[]).some((k) => filters[k] !== PORTAL_DEFAULTS[k]);

  useEffect(() => {
    if (!syncUrl || typeof window === "undefined") return;
    const qs = portalFiltersToSearch(window.location.search, filters);
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [filters, syncUrl]);

  const set = (k: keyof PortalFilters) => (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) =>
    setFilters((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section className="scroll-mt-20 border-y border-gold/20 bg-navy-deep py-14 md:py-20" id={sectionId} lang={lang}>
      <div className="mx-auto max-w-7xl px-6">
        {showHeader && (
          <div className="relative isolate -mx-6 mb-8 overflow-hidden px-6 pb-10 pt-24 md:mx-0 md:px-10 md:pt-40">
            <PortalHeroVideo />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-transparent" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/80 to-transparent" />
            <p className="font-sans text-sm text-white/70">{t.eyebrow}</p>
            <h2 className="mt-4 font-serif leading-tight text-white" style={{ fontSize: "clamp(1.85rem, 3.5vw, 2.8rem)" }}>
              {t.heading}
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-white/65">{t.subtitle}</p>
            <p className="mt-8 font-sans text-xs text-white/40">{lang === "es" ? "Recreación conceptual. No es un inmueble en venta." : "Conceptual rendering. Not a property for sale."}</p>
          </div>
        )}

        <div className="border border-white/12 bg-white/[0.03] p-4 shadow-xl backdrop-blur-sm sm:p-6">
          <div className="relative mb-4">
            <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-gold" />
            <input
              type="search"
              value={filters.q}
              onChange={set("q")}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAria}
              className="w-full border border-white/15 bg-navy/70 py-3 pl-10 pr-4 font-sans text-sm text-white placeholder-white/55 focus:border-gold focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <label className="block">
              <span className="mb-1 block font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.country}</span>
              <select value={filters.country} onChange={set("country")} className={selectClass()}>
                <option value="">{t.allCountries}</option>
                {countries.map((c) => <option key={c} value={c}>{countryLabel(c, lang)}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.type}</span>
              <select value={filters.type} onChange={set("type")} className={selectClass()}>
                <option value="">{t.allTypes}</option>
                {PORTAL_TYPES.map((ty) => <option key={ty} value={ty}>{PORTAL_TYPE_LABELS[lang][ty]}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.offer}</span>
              <select value={filters.offer} onChange={set("offer")} className={selectClass()}>
                <option value="">{t.allOffers}</option>
                <option value="sale">{PORTAL_OFFER_LABELS[lang].sale}</option>
                <option value="rent">{PORTAL_OFFER_LABELS[lang].rent}</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.minPrice}</span>
              <select value={filters.minPrice} onChange={set("minPrice")} className={selectClass()}>
                {MIN_PRICES.map((p) => <option key={p} value={p}>{p ? shortPrice(p, lang) : t.noMin}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.beds}</span>
              <select value={filters.beds} onChange={set("beds")} className={selectClass()}>
                <option value="">{t.anyBeds}</option>
                {[1, 2, 3, 4, 5].map((b) => <option key={b} value={String(b)}>{b}+</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.sort}</span>
              <select value={filters.sort} onChange={set("sort")} className={selectClass()}>
                <option value="newest">{t.newest}</option>
                <option value="price-desc">{t.priceDesc}</option>
                <option value="price-asc">{t.priceAsc}</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-white/75" aria-live="polite">{t.matched(results.length)}</p>
          {hasActiveFilters && (
            <button type="button" onClick={() => setFilters({ ...PORTAL_DEFAULTS })} className="font-mono text-xs uppercase tracking-[0.12em] text-gold transition-opacity hover:opacity-75">
              {t.reset}
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <Fragment key={l.id}>
                <PortalCard listing={l} lang={lang} onSelect={setSelected} />
              </Fragment>
            ))}
          </div>
        ) : (
          <div className="mt-6 border border-white/10 bg-navy/40 p-10 text-center">
            <p className="font-sans text-sm text-white/70">{t.empty}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {hasActiveFilters && (
                <button type="button" onClick={() => setFilters({ ...PORTAL_DEFAULTS })} className="border border-gold/40 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-gold transition-colors hover:border-gold">
                  {t.clear}
                </button>
              )}
              <a href="/buy#buyer-mandate" className="bg-gold px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-colors hover:bg-gold-soft">
                {t.briefCta}
              </a>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-gold/25 bg-gold/[0.06] px-5 py-4">
          <p className="font-sans text-sm text-white/80">{t.registerLead}</p>
          <a
            href={REGISTER_PATH[lang]}
            onClick={() => pushEvent("portal_register_click", { language: lang })}
            className="inline-flex items-center bg-gold px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
          >
            {t.registerCta} →
          </a>
        </div>

        <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] leading-relaxed text-white/70">{t.sourceNote}</p>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
          Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.
        </p>
      </div>

      {selected && <PortalDetail listing={selected} lang={lang} onClose={() => setSelected(null)} />}
    </section>
  );
}
