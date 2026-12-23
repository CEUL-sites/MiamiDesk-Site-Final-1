import "./listings/property-search.css";
import "./service-pages.css";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "../constants";
import { formatListingDate, mostRecentModification, type BridgeListing, type ListingsSearchResponse } from "../lib/listings";
import { ListingDetail } from "./listings/ListingDetail";
import { LISTINGS_LEGAL } from "./listings/ListingsBrowser";
import { PropertyCards } from "./listings/PropertyCards";

const TEXT = {
  en: {
    title: (city: string) => `What your buyer is also looking at in ${city}`,
    intro: "The newest homes for sale in the Miami MLS. They may differ from yours, so Carlos compares type, location, condition and terms before suggesting a price.",
    all: "See all homes for sale", href: "/listings", current: "Data current as of", licence: "Equal Housing Opportunity",
  },
  es: {
    title: (city: string) => `Lo que su comprador también está viendo en ${city}`,
    intro: "Las propiedades más recientes a la venta en el Miami MLS. Pueden ser distintas de la suya, por eso Carlos compara tipo, ubicación, estado y condiciones antes de sugerir un precio.",
    all: "Ver todas las propiedades en venta", href: "/es/propiedades",
    current: "Datos actualizados al", licence: "Igualdad de Oportunidades de Vivienda",
  },
};

/**
 * The newest active homes a seller in this city competes with, from the IDX feed.
 * Loads when the section is close, and shows nothing if the feed has no answer.
 * `zone` is the MLS City value when it differs from the name on the page.
 */
export function CityCompetition({ city, zone = city, lang = "en" }: { city: string; zone?: string; lang?: "en" | "es" }) {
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
    const query = new URLSearchParams({ zone, status: "Active", type: "Residential", sort: "newest" });
    fetch(`/.netlify/functions/listings-search?${query}`, { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json() as Promise<ListingsSearchResponse>; })
      .then((data) => setListings((data.value ?? []).slice(0, 6)))
      .catch(() => undefined);
    return () => controller.abort();
  }, [near, zone]);

  if (listings.length === 0) return <div ref={marker} />;
  const updated = formatListingDate(mostRecentModification(listings), lang);

  return (
    <section className="nh" aria-labelledby="city-competition-title">
      <div className="nh-head">
        <h2 id="city-competition-title">{t.title(city)}</h2>
        <a className="sv-link" href={`${t.href}?zone=${encodeURIComponent(zone)}`}>{t.all}</a>
      </div>
      <p className="sv-lead nh-intro">{t.intro}</p>
      <PropertyCards listings={listings} lang={lang} onOpen={setSelected} />
      <p className="ps-small ps-legal">
        {LISTINGS_LEGAL[lang]}{updated && ` ${t.current} ${updated}.`}
        <br />{CONTACT.licenseDisplay} · {CONTACT.brokerage} · {t.licence}
      </p>
      {selected && <ListingDetail listing={selected} lang={lang} onClose={() => setSelected(null)} />}
    </section>
  );
}
