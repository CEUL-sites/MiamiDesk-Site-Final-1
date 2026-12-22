import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Loader2, Map as MapIcon, Search, SlidersHorizontal } from "lucide-react";
import { CONTACT } from "../../constants";
import { trackMicroConversion } from "../../lib/analytics";
import { formatPrice } from "../../lib/format";
import { formatListingDate, listingKey, listingLocality, listingPhoto, mostRecentModification, type BridgeListing, type ListingsSearchResponse } from "../../lib/listings";
import { ListingDetail } from "./ListingDetail";
import { SearchMap } from "./SearchMap";
import {
  AREA_ZIPS, DEFAULT_FILTERS, PRICE_STEPS, SEARCH_AREAS, SQFT_STEPS, activeFilterCount, filtersFromSearch, filtersToSearch,
  hasPin, listedBy, pinPrice, sizeLine, typeLabel, type SearchFilters, type SearchLang,
} from "./propertySearchModel";
import "./property-search.css";

const TEXT = {
  en: {
    title: "Search homes in South Florida", lead: "Live from the Miami MLS, with the listing brokerage named on every home.",
    query: "City, neighborhood, ZIP, address or MLS number", search: "Search", filters: "Filters", area: "Area", allAreas: "All areas", type: "Home type",
    types: [["", "Any type"], ["house", "House"], ["condo", "Condo"], ["townhouse", "Townhouse"]],
    min: "Lowest price", max: "Highest price", noMin: "No minimum", noMax: "No maximum", beds: "Bedrooms", baths: "Bathrooms", any: "Any",
    sqft: "Living area", from: "sq ft or more", status: "Status", statuses: [["Active", "For sale"], ["Pending", "Pending"]],
    sort: "Sort by", sorts: [["newest", "Recently updated"], ["price-desc", "Highest price"], ["price-asc", "Lowest price"]],
    loading: "Searching the MLS", home: "home", homes: "homes", zip: "Matched by ZIP code", clear: "Clear filters", showMap: "Show map", hideMap: "Hide map",
    none: "No homes match. Try a wider price range or another area.", ask: "Ask Carlos to search for you", askHref: "/buy#buyer-mandate",
    error: "The MLS search is not responding right now.", retry: "Try again", more: "Show more homes", noPhoto: "No photo supplied",
    noPrice: "Price on request", noAddress: "Address not shown", pending: "Pending", open: "View details",
    legal: "Listing information is provided through the IDX program of Miami and South Florida REALTORS®, exclusively for consumers' personal, non-commercial use, to identify properties they may be interested in purchasing. Information is deemed reliable but not guaranteed and should be verified. Homes shown may be listed by other brokerages.",
    current: "Data current as of", licence: "Equal Housing Opportunity",
  },
  es: {
    title: "Busque propiedades en el sur de Florida", lead: "En vivo desde el Miami MLS, con el nombre de la correduría en cada propiedad.",
    query: "Ciudad, zona, código postal, dirección o número de MLS", search: "Buscar", filters: "Filtros", area: "Zona", allAreas: "Todas las zonas", type: "Tipo de propiedad",
    types: [["", "Cualquiera"], ["house", "Casa"], ["condo", "Condominio"], ["townhouse", "Townhouse"]],
    min: "Precio mínimo", max: "Precio máximo", noMin: "Sin mínimo", noMax: "Sin máximo", beds: "Habitaciones", baths: "Baños", any: "Cualquiera",
    sqft: "Superficie", from: "pies² o más", status: "Estado", statuses: [["Active", "En venta"], ["Pending", "Bajo contrato"]],
    sort: "Ordenar por", sorts: [["newest", "Actualizadas recientemente"], ["price-desc", "Precio más alto"], ["price-asc", "Precio más bajo"]],
    loading: "Buscando en el MLS", home: "propiedad", homes: "propiedades", zip: "Según código postal", clear: "Borrar filtros", showMap: "Ver mapa", hideMap: "Ocultar mapa",
    none: "Ninguna propiedad coincide. Pruebe un rango de precio más amplio u otra zona.", ask: "Pedir a Carlos que busque por usted", askHref: "/es/comprar",
    error: "La búsqueda del MLS no responde en este momento.", retry: "Intentar de nuevo", more: "Ver más propiedades", noPhoto: "Sin foto",
    noPrice: "Precio a consultar", noAddress: "Dirección no mostrada", pending: "Bajo contrato", open: "Ver detalles",
    legal: "La información se ofrece mediante el programa IDX de Miami and South Florida REALTORS®, exclusivamente para uso personal y no comercial de los consumidores, con el fin de identificar propiedades que puedan interesarles comprar. Se considera confiable pero no está garantizada y debe verificarse. Las propiedades pueden estar listadas por otras corredurías.",
    current: "Datos actualizados al", licence: "Igualdad de Oportunidades de Vivienda",
  },
};

type Status = "loading" | "more" | "ready" | "error";
const WIDE = "(min-width: 1024px)";

export function PropertySearch({ lang = "en" }: { lang?: SearchLang }) {
  const t = TEXT[lang];
  // Prerendered HTML and first render use the defaults; the URL is read on mount.
  const [filters, setFilters] = useState<SearchFilters | null>(null);
  const [typed, setTyped] = useState("");
  const [listings, setListings] = useState<BridgeListing[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<Status>("loading");
  const [active, setActive] = useState<string | null>(null);
  const [selected, setSelected] = useState<BridgeListing | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const request = useRef(0);
  const cards = useRef(new Map<string, HTMLElement>());
  const current = filters ?? DEFAULT_FILTERS;

  const load = useCallback(async (next: SearchFilters, nextPage: number) => {
    const id = ++request.current;
    setStatus(nextPage > 1 ? "more" : "loading");
    try {
      const query = new URLSearchParams(filtersToSearch(next));
      query.set("page", String(nextPage));
      const response = await fetch(`/.netlify/functions/listings-search?${query}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as ListingsSearchResponse;
      if (id !== request.current) return;
      setListings((earlier) => {
        if (nextPage === 1) return data.value ?? [];
        // The feed can shift between pages; never show one home twice.
        const seen = new Set(earlier.map((item) => item.ListingKey));
        return [...earlier, ...(data.value ?? []).filter((item) => !seen.has(item.ListingKey))];
      });
      setTotal(data.totalCount ?? data.value?.length ?? 0);
      setPage(nextPage);
      setStatus("ready");
    } catch {
      if (id === request.current) setStatus("error");
    }
  }, []);

  useEffect(() => {
    // react-snap prerender: never bake MLS data into static HTML.
    if (navigator.webdriver) return;
    const initial = filtersFromSearch(window.location.search);
    setFilters(initial);
    setTyped(initial.q);
    const wide = window.matchMedia(WIDE);
    setMapOpen(wide.matches);
    const onChange = (event: MediaQueryListEvent) => { if (event.matches) setMapOpen(true); };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!filters) return;
    const query = filtersToSearch(filters);
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
    setActive(null);
    void load(filters, 1);
  }, [filters, load]);

  const change = (key: keyof SearchFilters, value: string) => setFilters((earlier) => ({ ...(earlier ?? DEFAULT_FILTERS), [key]: value }));

  function submit(event: FormEvent) {
    event.preventDefault();
    // A typed place name becomes the Area filter, so both never disagree.
    const next = filtersFromSearch(`?${filtersToSearch({ ...current, q: typed, zone: "" })}`);
    setFilters(next.zone || typed.trim() ? next : { ...current, q: "" });
    setTyped(next.q);
    trackMicroConversion("property_search", { type: next.zone ? "area" : "text", location: "property_search" });
  }

  function clear() {
    setTyped("");
    setFilters({ ...DEFAULT_FILTERS });
  }

  const pickPin = useCallback((key: string) => {
    setActive(key);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const card = cards.current.get(key);
    card?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
    card?.querySelector("button")?.focus({ preventScroll: true });
  }, []);

  const updated = useMemo(() => formatListingDate(mostRecentModification(listings), lang), [listings, lang]);
  const withPins = useMemo(() => listings.some(hasPin), [listings]);
  const showMap = mapOpen && !mapFailed && filters !== null && (withPins || status === "loading");
  const count = activeFilterCount(current);
  const hasMore = status !== "loading" && page * 24 < total;

  const select = (key: keyof SearchFilters, label: string, options: (readonly string[])[]) => (
    <label>
      <span>{label}</span>
      <select value={current[key]} onChange={(event) => change(key, event.target.value)}>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    </label>
  );
  const plus = [["", t.any], ...["1", "2", "3", "4", "5"].map((n) => [n, `${n}+`])];

  return (
    <section id="search" className="ps" aria-labelledby="property-search-title">
      <div className="ps-head">
        <h1 id="property-search-title">{t.title}</h1>
        <p>{t.lead}</p>
        <form role="search" className="ps-query" onSubmit={submit}>
          <Search size={18} aria-hidden="true" />
          <input type="search" value={typed} onChange={(event) => setTyped(event.target.value)} placeholder={t.query} aria-label={t.query} />
          <button type="submit">{t.search}</button>
        </form>
      </div>

      <div className="ps-bar">
        <button type="button" className="ps-toggle ps-filter-toggle" aria-expanded={filtersOpen} aria-controls="property-filters" onClick={() => setFiltersOpen((open) => !open)}>
          <SlidersHorizontal size={16} aria-hidden="true" /> {t.filters}{count > 0 ? ` (${count})` : ""}
        </button>
        <div id="property-filters" className="ps-filters" data-open={filtersOpen}>
          {select("zone", t.area, [["", t.allAreas], ...SEARCH_AREAS.map((name) => [name, name])])}
          {select("type", t.type, t.types)}
          {select("minPrice", t.min, [["", t.noMin], ...PRICE_STEPS.map((n) => [String(n), pinPrice(n)])])}
          {select("maxPrice", t.max, [["", t.noMax], ...PRICE_STEPS.map((n) => [String(n), pinPrice(n)])])}
          {select("beds", t.beds, plus)}
          {select("baths", t.baths, plus)}
          {select("sqft", t.sqft, [["", t.any], ...SQFT_STEPS.map((n) => [String(n), `${n.toLocaleString("en-US")} ${t.from}`])])}
          {select("status", t.status, t.statuses)}
          {select("sort", t.sort, t.sorts)}
        </div>
        {!mapFailed && (
          <button type="button" className="ps-toggle" aria-pressed={mapOpen} onClick={() => setMapOpen((open) => !open)}>
            <MapIcon size={16} aria-hidden="true" /> {mapOpen ? t.hideMap : t.showMap}
          </button>
        )}
      </div>

      <div className="ps-split" data-map={showMap}>
        {showMap && <SearchMap listings={listings} active={active} lang={lang} onSelect={pickPin} onUnavailable={() => setMapFailed(true)} />}
        <div className="ps-results">
          <div className="ps-count">
            <h2 aria-live="polite">
              {status === "loading" ? t.loading : status === "error" && listings.length === 0 ? t.error : `${total.toLocaleString("en-US")} ${total === 1 ? t.home : t.homes}${current.zone ? `, ${current.zone}` : ""}`}
            </h2>
            {count > 0 && <button type="button" className="ps-text" onClick={clear}>{t.clear}</button>}
          </div>
          {AREA_ZIPS[current.zone] && <p className="ps-small">{t.zip}: {AREA_ZIPS[current.zone]}</p>}

          {status === "loading" && <div className="ps-grid" aria-hidden="true">{[0, 1, 2, 3].map((n) => <div key={n} className="ps-skeleton" />)}</div>}
          {status === "error" && <p className="ps-empty">{listings.length > 0 && <>{t.error} </>}<button type="button" className="ps-primary" onClick={() => void load(current, listings.length > 0 ? page + 1 : 1)}>{t.retry}</button></p>}
          {status === "ready" && listings.length === 0 && <div className="ps-empty"><p>{t.none}</p><a className="ps-primary" href={t.askHref}>{t.ask}</a></div>}

          {status !== "loading" && listings.length > 0 && (
            <ul className="ps-grid">
              {listings.map((listing, index) => {
                const key = listingKey(listing, index);
                const photo = listingPhoto(listing);
                return (
                  <li
                    key={key}
                    className={`ps-card${active === key ? " is-on" : ""}`}
                    ref={(element) => { if (element) cards.current.set(key, element); else cards.current.delete(key); }}
                    onMouseEnter={() => setActive(key)}
                  >
                    <button type="button" onClick={() => setSelected(listing)} onFocus={() => setActive(key)}>
                      <span className="ps-photo">
                        {photo ? <img src={photo} alt="" loading={index < 4 ? "eager" : "lazy"} decoding="async" /> : <span>{t.noPhoto}</span>}
                        {listing.StandardStatus === "Pending" && <em>{t.pending}</em>}
                      </span>
                      <span className="ps-text-block">
                        <strong>{listing.ListPrice != null ? formatPrice(listing.ListPrice) : t.noPrice}</strong>
                        <span>{[sizeLine(listing, lang), typeLabel(listing, lang)].filter(Boolean).join(", ")}</span>
                        <span>{listing.UnparsedAddress ?? `${t.noAddress}, ${listingLocality(listing)}`}</span>
                        <span className="ps-by">{listedBy(listing, lang).replace(/\((\d{3})\) (\d{3})-(\d{4})$/, "($1)\u00a0$2\u2011$3")}</span>
                        <span className="sr-only">{t.open}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {hasMore && listings.length > 0 && status !== "error" && (
            <button type="button" className="ps-primary ps-more" disabled={status === "more"} onClick={() => void load(current, page + 1)}>
              {status === "more" && <Loader2 size={16} className="animate-spin" aria-hidden="true" />} {t.more}
            </button>
          )}
          <p className="ps-small ps-legal">
            {t.legal}{updated && ` ${t.current} ${updated}.`}
            <br />{CONTACT.licenseDisplay} · {CONTACT.brokerage} · {t.licence}
          </p>
        </div>
      </div>
      {selected && <ListingDetail listing={selected} lang={lang} onClose={() => setSelected(null)} />}
    </section>
  );
}
