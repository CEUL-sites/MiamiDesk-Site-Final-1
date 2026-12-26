import "./listings/property-search.css";
import "./service-pages.css";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "../constants";
import { formatListingDate, mostRecentModification, type BridgeListing, type ListingsSearchResponse } from "../lib/listings";
import { TAX_NOTE } from "../lib/propertyTax";
import { ListingDetail } from "./listings/ListingDetail";
import { LISTINGS_LEGAL } from "./listings/ListingsBrowser";
import { PropertyCards } from "./listings/PropertyCards";

const TEXT = {
  en: {
    title: (place: string, condo: boolean) => condo ? `${place} condos for sale now` : `Homes for sale now in ${place}`,
    intro: "Recent listings from the Miami MLS that a buyer may see next to yours. They may differ from yours, so Carlos compares type, location, condition and terms before suggesting a price.",
    all: "See all homes for sale", href: "/listings", current: "Data current as of", licence: "Equal Housing Opportunity",
  },
  es: {
    title: (place: string, condo: boolean) => condo ? `Condominios en venta hoy en ${place}` : `Propiedades en venta hoy en ${place}`,
    intro: "Propiedades que entraron hace poco al Miami MLS y que un comprador puede ver junto a la suya. Pueden ser distintas de la suya, por eso Carlos compara tipo, ubicación, estado y condiciones antes de sugerir un precio.",
    all: "Ver todas las propiedades en venta", href: "/es/propiedades",
    current: "Datos actualizados al", licence: "Igualdad de Oportunidades de Vivienda",
  },
};

/**
 * The newest active homes a seller in this city competes with, from the IDX feed.
 * Loads when the section is close, and shows nothing if the feed has no answer.
 * `zone` is the place the feed searches when it differs from the name on the page;
 * the heading always names the place that was searched.
 */
export function CityCompetition({ zone, condo = false, lang = "en" }: { zone: string; condo?: boolean; lang?: "en" | "es" }) {
  const t = TEXT[lang];
  const marker = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [listings, setListings] = useState<BridgeListing[]>([]);
  const [selected, setSelected] = useState<BridgeListing | null>(null);

  useEffect(() => {
    // react-snap prerender: never bake MLS data into static HTML.
    if (navigator.webdriver || !marker.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect(); }
    }, { rootMargin: "900px" });
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const controller = new AbortController();
    const query = new URLSearchParams({ zone, status: "Active", type: condo ? "Condominium" : "Residential", sort: "newest" });
    fetch(`/.netlify/functions/listings-search?${query}`, { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json() as Promise<ListingsSearchResponse>; })
      .then((data) => setListings((data.value ?? []).slice(0, 6)))
      .catch(() => undefined);
    return () => controller.abort();
  }, [near, zone, condo]);

  if (listings.length === 0) return <div ref={marker} />;
  const updated = formatListingDate(mostRecentModification(listings), lang);

  return (
    <section className="nh" aria-labelledby="city-competition-title">
      <div className="nh-head">
        <h2 id="city-competition-title">{t.title(zone, condo)}</h2>
        <a className="sv-link" href={`${t.href}?zone=${encodeURIComponent(zone)}`}>{t.all}</a>
      </div>
      <p className="sv-lead nh-intro">{t.intro}</p>
      <PropertyCards listings={listings} lang={lang} onOpen={setSelected} />
      <p className="ps-small ps-legal">
        {LISTINGS_LEGAL[lang]}{updated && ` ${t.current} ${updated}.`}
        <br />{TAX_NOTE[lang]}
        <br />{CONTACT.licenseDisplay} · {CONTACT.brokerage} · {t.licence}
      </p>
      {selected && <ListingDetail listing={selected} lang={lang} onClose={() => setSelected(null)} />}
    </section>
  );
}
