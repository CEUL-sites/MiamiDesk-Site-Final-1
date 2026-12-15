import { Fragment, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { CooperationRegisterForm } from "../forms/CooperationRegisterForm";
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
} from "./portalModel";

/** Where the portal block lives: a section of the Global Desk page. */
export const PORTAL_ANCHOR = "international-portal";
export const PORTAL_SUBMIT_HASH = "#international-portal-submit";

const COPY = {
  en: {
    eyebrow: "International Property Portal",
    heading: "Search or submit an international listing",
    subtitle:
      "For properties outside Florida. Florida buyer agents search what the desk has approved and request cooperation terms for their buyers. Owners, agents and agencies abroad submit a property free, with the fee they offer the buyer's agent, in about four minutes.",
    tabSearch: "Search listings",
    tabSearchSub: (n: number) => `${n} approved · not MLS`,
    tabSubmit: "Submit a listing",
    tabSubmitSub: "Free · reviewed by the desk",
    submitPoints: [
      "Free to submit. No call, no payment and nothing to sign.",
      "The desk reviews each property and keeps it on file to match it with buyers and Florida buyer agents.",
      "Tick the portal box in the form to have it shown in this search after review. Placement on the Miami MLS is a separate service, explained after you submit.",
    ],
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
    eyebrow: "Portal Inmobiliario Internacional",
    heading: "Busque o envíe un inmueble internacional",
    subtitle:
      "Para inmuebles fuera de Florida. Los agentes compradores de Florida buscan lo que el desk ha aprobado y piden las condiciones de colaboración para sus compradores. Propietarios, agentes y agencias de fuera envían un inmueble gratis, con los honorarios que ofrecen al agente del comprador, en unos cuatro minutos.",
    tabSearch: "Buscar inmuebles",
    tabSearchSub: (n: number) => `${n} aprobado${n === 1 ? "" : "s"} · no es MLS`,
    tabSubmit: "Enviar un inmueble",
    tabSubmitSub: "Gratis · revisado por el desk",
    submitPoints: [
      "Envío gratuito. Sin llamada, sin pago y sin nada que firmar.",
      "El desk revisa cada inmueble y lo guarda para cruzarlo con compradores y agentes compradores de Florida.",
      "Marque la casilla del portal en el formulario para que aparezca en esta búsqueda tras la revisión. La colocación en el MLS de Miami es un servicio aparte, que se explica después del envío.",
    ],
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
  return "w-full appearance-none border border-white/15 bg-navy/60 px-3 py-2.5 font-sans text-sm text-white/85 focus:border-gold focus:outline-none";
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

function PortalRow({ listing, lang, onSelect }: { listing: PortalListing; lang: PortalLang; onSelect: (l: PortalListing) => void }) {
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
      className="group grid w-full grid-cols-[6.5rem_1fr] gap-4 border-b border-white/10 py-4 text-left transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:grid-cols-[9rem_1fr_auto] sm:items-center sm:px-2"
    >
      <div className="h-20 w-full overflow-hidden bg-navy/50 sm:h-24">
        {photo && <img src={photo.src} alt={photo.alt[lang]} loading="lazy" width="144" height="96" className="h-full w-full object-cover" />}
      </div>
      <div className="min-w-0">
        <p className="font-serif text-xl font-semibold leading-none text-white">{formatPortalPrice(listing, lang)}</p>
        <p className="mt-1.5 truncate font-sans text-sm text-white/85">{listing.title[lang]}</p>
        <p className="mt-1 font-sans text-xs text-white/60">
          {listing.city} · {listing.region[lang]} · {countryLabel(listing.country, lang)}
          {facts.length > 0 && <span className="text-white/50"> · {facts.join(" · ")}</span>}
        </p>
      </div>
      <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-1 sm:col-span-1 sm:flex-col sm:items-end">
        <span className="font-sans text-xs text-white/55">{PORTAL_TYPE_LABELS[lang][listing.type]} · {t.cardSource}</span>
        <span className="font-sans text-sm text-gold group-hover:underline">{t.view}</span>
      </div>
    </button>
  );
}

/**
 * The International Property Portal: one compact block on the Global Desk page
 * with two tabs. Search shows approved entries only, never mixed with MLS (IDX)
 * data. Submit is the Cooperation Register form, so every submission lands in
 * the same Netlify Forms, Google Sheets and HubSpot records as the register.
 */
export function PortalBrowser({ lang = "en" }: { lang?: PortalLang }) {
  const t = COPY[lang];
  const [tab, setTab] = useState<"search" | "submit">(() =>
    typeof window !== "undefined" && window.location.hash === PORTAL_SUBMIT_HASH ? "submit" : "search",
  );
  const [filters, setFilters] = useState<PortalFilters>({ ...PORTAL_DEFAULTS });
  const [selected, setSelected] = useState<PortalListing | null>(null);
  const countries = useMemo(() => portalCountries(PORTAL_LISTINGS), []);
  const approved = useMemo(() => filterPortalListings(PORTAL_LISTINGS, PORTAL_DEFAULTS), []);
  const results = useMemo(() => filterPortalListings(PORTAL_LISTINGS, filters), [filters]);
  const hasActiveFilters = (Object.keys(PORTAL_DEFAULTS) as (keyof PortalFilters)[]).some((k) => filters[k] !== PORTAL_DEFAULTS[k]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onHash = () => {
      if (window.location.hash === PORTAL_SUBMIT_HASH) setTab("submit");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const choose = (next: "search" | "submit") => {
    if (next === tab) return;
    setTab(next);
    pushEvent("portal_tab_switch", { portal_tab: next, language: lang });
  };

  const set = (k: keyof PortalFilters) => (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) =>
    setFilters((f) => ({ ...f, [k]: e.target.value }));

  const tabClass = (active: boolean) =>
    `flex-1 border-b-2 px-4 py-3 text-left transition-colors sm:flex-none sm:px-6 ${
      active ? "border-gold text-white" : "border-transparent text-white/60 hover:text-white"
    }`;

  return (
    <section id={PORTAL_ANCHOR} lang={lang} aria-labelledby="international-portal-heading" className="scroll-mt-20 border-b border-bone bg-ivory px-5 py-12 text-navy-deep sm:px-6 md:py-16">
      <span id="international-portal-submit" className="block scroll-mt-20" aria-hidden="true" />
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="font-sans text-sm text-navy/70">{t.eyebrow}</p>
          <h2 id="international-portal-heading" className="mt-2 text-balance font-serif text-3xl leading-tight md:text-4xl">{t.heading}</h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-navy/80">{t.subtitle}</p>
        </div>

        <div className="mt-8 border border-navy/15 bg-navy-deep text-white shadow-[0_18px_40px_rgba(8,18,34,0.18)]">
          <div className="flex border-b border-white/10 px-2 sm:px-4" role="tablist" aria-label={t.eyebrow}>
            <button type="button" role="tab" id="portal-tab-search" aria-selected={tab === "search"} aria-controls="portal-panel" onClick={() => choose("search")} className={tabClass(tab === "search")}>
              <span className="block font-sans text-sm font-semibold">{t.tabSearch}</span>
              <span className="mt-0.5 block font-sans text-xs text-white/55">{t.tabSearchSub(approved.length)}</span>
            </button>
            <button type="button" role="tab" id="portal-tab-submit" aria-selected={tab === "submit"} aria-controls="portal-panel" onClick={() => choose("submit")} className={tabClass(tab === "submit")}>
              <span className="block font-sans text-sm font-semibold">{t.tabSubmit}</span>
              <span className="mt-0.5 block font-sans text-xs text-white/55">{t.tabSubmitSub}</span>
            </button>
          </div>

          <div id="portal-panel" role="tabpanel" aria-labelledby={tab === "search" ? "portal-tab-search" : "portal-tab-submit"} className="p-4 sm:p-6">
            {tab === "search" ? (
              <>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
                  <div className="relative col-span-2 md:col-span-1">
                    <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-gold" />
                    <input
                      type="search"
                      value={filters.q}
                      onChange={set("q")}
                      placeholder={t.searchPlaceholder}
                      aria-label={t.searchAria}
                      className="w-full border border-white/15 bg-navy/70 py-2.5 pl-10 pr-4 font-sans text-sm text-white placeholder-white/50 focus:border-gold focus:outline-none"
                    />
                  </div>
                  <select aria-label={t.country} value={filters.country} onChange={set("country")} className={selectClass()}>
                    <option value="">{t.allCountries}</option>
                    {countries.map((c) => <option key={c} value={c}>{countryLabel(c, lang)}</option>)}
                  </select>
                  <select aria-label={t.type} value={filters.type} onChange={set("type")} className={selectClass()}>
                    <option value="">{t.allTypes}</option>
                    {PORTAL_TYPES.map((ty) => <option key={ty} value={ty}>{PORTAL_TYPE_LABELS[lang][ty]}</option>)}
                  </select>
                  <select aria-label={t.minPrice} value={filters.minPrice} onChange={set("minPrice")} className={selectClass()}>
                    {MIN_PRICES.map((p) => <option key={p} value={p}>{p ? `${t.minPrice} ${shortPrice(p, lang)}` : t.noMin}</option>)}
                  </select>
                  <select aria-label={t.beds} value={filters.beds} onChange={set("beds")} className={selectClass()}>
                    <option value="">{t.anyBeds}</option>
                    {[1, 2, 3, 4, 5].map((b) => <option key={b} value={String(b)}>{b}+ {t.bedsShort}</option>)}
                  </select>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <p className="font-sans text-xs text-white/60" aria-live="polite">{t.matched(results.length)}</p>
                  {hasActiveFilters && (
                    <button type="button" onClick={() => setFilters({ ...PORTAL_DEFAULTS })} className="font-sans text-xs text-gold hover:underline">
                      {t.reset}
                    </button>
                  )}
                </div>

                {results.length > 0 ? (
                  <div>
                    {results.map((l) => (
                      <Fragment key={l.id}>
                        <PortalRow listing={l} lang={lang} onSelect={setSelected} />
                      </Fragment>
                    ))}
                  </div>
                ) : (
                  <p className="py-8 text-center font-sans text-sm text-white/65">{t.empty}</p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-sans text-sm text-white/70">{t.registerLead}</p>
                  <button type="button" onClick={() => choose("submit")} className="bg-gold px-5 py-2.5 font-sans text-sm font-semibold text-navy-deep transition-opacity hover:opacity-90">
                    {t.tabSubmit} →
                  </button>
                </div>
              </>
            ) : (
              <>
                <ul className="mb-6 grid gap-3 md:grid-cols-3">
                  {t.submitPoints.map((point) => (
                    <li key={point} className="border-l-2 border-gold/70 pl-3 font-sans text-sm leading-relaxed text-white/75">{point}</li>
                  ))}
                </ul>
                <CooperationRegisterForm lang={lang} />
              </>
            )}
          </div>
        </div>

        <p className="mt-4 font-sans text-xs leading-relaxed text-navy/70">{t.sourceNote}</p>
        <p className="mt-1 font-sans text-xs text-navy/70">Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.</p>
      </div>

      {selected && <PortalDetail listing={selected} lang={lang} onClose={() => setSelected(null)} />}
    </section>
  );
}
