import { useEffect, useMemo, useRef, useState } from "react";
import { CONTACT } from "../../constants";
import { trackMicroConversion } from "../../lib/analytics";
import { formatListingDate, mostRecentModification, type BridgeListing, type ListingsSearchResponse } from "../../lib/listings";
import { TAX_NOTE } from "../../lib/propertyTax";
import { ListingDetail } from "./ListingDetail";
import { PropertyCards } from "./PropertyCards";
import { isSouthFloridaZip, type SearchLang } from "./propertySearchModel";
import "./property-search.css";
import "../service-pages.css";

const AREAS = ["Weston", "Coral Gables", "Brickell", "Miami Beach", "Fort Lauderdale", "Aventura", "Boca Raton", "Doral"];

const TEXT = {
  en: {
    title: "Homes for sale in South Florida", areasLabel: "Choose an area", all: "All areas", search: "Search all homes with map and filters",
    more: (area: string) => (area ? `See all homes in ${area}` : "See all homes"), href: "/listings",
    error: "The MLS search is not responding right now.", retry: "Try again", none: "No homes for sale in this area right now.",
    legal: "Listing information is provided through the IDX program of Miami and South Florida REALTORS®, exclusively for consumers' personal, non-commercial use, to identify properties they may be interested in purchasing. Information is deemed reliable but not guaranteed and should be verified. Homes shown may be listed by other brokerages.",
    current: "Data current as of", licence: "Equal Housing Opportunity",
  },
  es: {
    title: "Propiedades en venta en el sur de Florida", areasLabel: "Elija una zona", all: "Todas las zonas", search: "Buscar con mapa y filtros",
    more: (area: string) => (area ? `Ver todas en ${area}` : "Ver todas las propiedades"), href: "/es/propiedades",
    error: "La búsqueda del MLS no responde en este momento.", retry: "Intentar de nuevo", none: "No hay propiedades en venta en esta zona en este momento.",
    legal: "La información se ofrece mediante el programa IDX de Miami and South Florida REALTORS®, exclusivamente para uso personal y no comercial de los consumidores, con el fin de identificar propiedades que puedan interesarles comprar. Se considera confiable pero no está garantizada y debe verificarse. Las propiedades pueden estar listadas por otras corredurías.",
    current: "Datos actualizados al", licence: "Igualdad de Oportunidades de Vivienda",
  },
};

/** The MLS notice required under any listing cards. */
export const LISTINGS_LEGAL = { en: TEXT.en.legal, es: TEXT.es.legal };

/** The newest active homes by area. The full search, with map and filters, is on its own page. */
export function ListingsBrowser({ compact = false, lang = "en" }: { compact?: boolean; lang?: SearchLang } = {}) {
  const t = TEXT[lang];
  const [area, setArea] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [listings, setListings] = useState<BridgeListing[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [selected, setSelected] = useState<BridgeListing | null>(null);
  const section = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    // react-snap prerender: never bake MLS data into static HTML. Otherwise load when the section is close.
    if (navigator.webdriver || !section.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect(); } }, { rootMargin: "600px" });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const controller = new AbortController();
    setStatus("loading");
    const query = new URLSearchParams({ status: "Active", sort: "newest", page: "1", ...(area && { zone: area }) });
    fetch(`/.netlify/functions/listings-search?${query}`, { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json() as Promise<ListingsSearchResponse>; })
      .then((data) => { const homes = data.value ?? []; setListings(area ? homes : homes.filter((home) => isSouthFloridaZip(home.PostalCode))); setStatus("ready"); })
      .catch(() => { if (!controller.signal.aborted) setStatus("error"); });
    return () => controller.abort();
  }, [area, attempt, near]);

  const shown = listings.slice(0, compact ? 6 : 12);
  const updated = useMemo(() => formatListingDate(mostRecentModification(listings), lang), [listings, lang]);
  const allHref = area ? `${t.href}?zone=${encodeURIComponent(area)}` : t.href;

  return (
    <section id="search" ref={section} className="nh" aria-labelledby="newest-homes-title">
      <div className="nh-head">
        <h2 id="newest-homes-title">{t.title}</h2>
        <a className="sv-link" href={t.href}>{t.search}</a>
      </div>
      <div className="nh-areas" role="group" aria-label={t.areasLabel}>
        {["", ...AREAS].map((name) => (
          <button key={name || "all"} type="button" aria-pressed={area === name} onClick={() => { setArea(name); trackMicroConversion("property_search", { type: "area", location: "newest_homes" }); }}>
            {name || t.all}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-busy={status === "loading"}>
        {status === "loading" && <div className="ps-grid" aria-hidden="true">{[0, 1, 2].map((n) => <div key={n} className="ps-skeleton" />)}</div>}
        {status === "error" && <p className="ps-empty">{t.error} <button type="button" className="sv-link" onClick={() => setAttempt((n) => n + 1)}>{t.retry}</button></p>}
        {status === "ready" && (shown.length > 0 ? <PropertyCards listings={shown} lang={lang} onOpen={setSelected} /> : <p className="ps-empty">{t.none}</p>)}
      </div>
      <a className="ps-primary ps-more w-fit" href={allHref}>{t.more(area)}</a>
      <p className="ps-small ps-legal">
        {t.legal}{updated && ` ${t.current} ${updated}.`}
        <br />{TAX_NOTE[lang]}
        <br />{CONTACT.licenseDisplay} · {CONTACT.brokerage} · {t.licence}
      </p>
      {selected && <ListingDetail listing={selected} lang={lang} onClose={() => setSelected(null)} />}
    </section>
  );
}
