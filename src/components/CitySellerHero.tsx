import "./landing-entry.css";
import "./home-hero.css";
import "./service-pages.css";
import "./city-seller.css";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { trackContact, trackFunnelEvent } from "../lib/analytics";
import { loadGooglePlaces } from "../lib/googlePlaces";
import { addressFromPlace, cityForPage, matchCityFromAddress, PLACE_FIELDS, type AddressMatch } from "../lib/propertyAddress";
import { CONTACT } from "../constants";
import { restoreManualAddressEntry } from "./heroSellerFormModel";
import { useHomeTour } from "./HeroFilm";

const COPY = {
  en: {
    field: "Your property address", button: "Plan my sale", busy: "Finding it", missing: "Enter the property address.",
    note: "No commitment to list. You can see your plan before sharing contact details.", whatsapp: "WhatsApp Carlos",
    licence: "Carlos Uzcategui, Florida licensed real estate sales associate SL705771, United Realty Group",
  },
  es: {
    field: "Dirección de su propiedad", button: "Planificar mi venta", busy: "Buscando", missing: "Indique la dirección de la propiedad.",
    note: "Sin compromiso de listar. Puede ver su plan antes de compartir sus datos de contacto.", whatsapp: "WhatsApp con Carlos",
    licence: "Carlos Uzcategui, agente inmobiliario con licencia en Florida SL705771, United Realty Group",
  },
};

/** City page hero: the home-tour film, one promise and the address field that opens the plan. */
export function CitySellerHero({ lang = "en", title, second, summary, source, fallbackCity, onAddress }: {
  lang?: "en" | "es";
  title: string;
  second: string;
  summary: string;
  source: string;
  /** Used when the address names no city, because the visitor is on that city's page. */
  fallbackCity: string;
  onAddress: (address: AddressMatch) => void;
}) {
  const t = COPY[lang];
  const { film, controls } = useHomeTour(lang, "sv-hero-photo sv-hero-photo--film");
  const field = useRef<HTMLInputElement>(null);
  const listener = useRef<google.maps.MapsEventListener | null>(null);
  const attached = useRef(false);
  const chosen = useRef<AddressMatch | null>(null);
  const waiting = useRef<((match: AddressMatch | null) => void) | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => { waiting.current?.(null); listener.current?.remove(); }, []);

  const attachPlaces = () => {
    const input = field.current;
    if (!input || attached.current) return;
    attached.current = true;
    const manual = () => requestAnimationFrame(() => restoreManualAddressEntry(field.current, t.field));
    loadGooglePlaces(() => {
      if (field.current !== input || !window.google?.maps?.places) return;
      try {
        const places = new window.google.maps.places.Autocomplete(input, {
          types: ["address"], componentRestrictions: { country: ["us"] }, fields: PLACE_FIELDS,
        });
        listener.current = places.addListener("place_changed", () => {
          const match = addressFromPlace(places.getPlace(), input.value);
          input.value = match.propertyAddress;
          chosen.current = match;
          setError("");
          waiting.current?.(match);
        });
      } catch { manual(); }
    }, manual);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const input = field.current;
    if (!input || waiting.current) return;
    const typed = input.value.trim();
    if (!typed) { setError(t.missing); input.focus(); return; }
    let match = chosen.current?.propertyAddress.trim() === typed ? chosen.current : null;
    // Enter on a suggestion submits before Google returns its details: give them a moment.
    if (!match && listener.current) {
      setBusy(true);
      match = await new Promise<AddressMatch | null>((resolve) => {
        const timer = window.setTimeout(() => waiting.current?.(null), 1500);
        waiting.current = (value) => { window.clearTimeout(timer); waiting.current = null; resolve(value); };
      });
      if (field.current !== input) return;
      setBusy(false);
    }
    const address = match ?? { propertyAddress: typed, city: matchCityFromAddress(typed), lat: "", lng: "", placeId: "" };
    trackFunnelEvent("seller_strategy_cta", { source: `${source}-hero` });
    onAddress({ ...address, city: cityForPage(address, fallbackCity) });
  };

  return (
    <section data-hp-entry="CitySellerHero" className="hh-hero sv-hero-seller city-hero" aria-labelledby="city-seller-title">
      {film}
      <div className="hh-copy">
        <h1 id="city-seller-title">{title} <em>{second}</em></h1>
        <p className="hh-summary">{summary}</p>
        {/* action keeps a visitor without JavaScript on course to the form. */}
        <form className="hh-ask" action="#contact" onSubmit={submit} noValidate data-sticky-cta-guard>
          <label className="sr-only" htmlFor="city-hero-address">{t.field}</label>
          <input
            ref={field}
            id="city-hero-address"
            type="text"
            placeholder={t.field}
            autoComplete="street-address"
            readOnly={busy}
            onFocus={attachPlaces}
            onChange={() => { if (error) setError(""); }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "city-hero-error" : "city-hero-note"}
          />
          <button type="submit" disabled={busy} aria-busy={busy}>{busy ? t.busy : t.button}</button>
          {error && <p id="city-hero-error" role="alert">{error}</p>}
        </form>
        <p id="city-hero-note" className="hh-note">
          {t.note}{" "}
          <a href={lang === "es" ? CONTACT.whatsappUSEs : CONTACT.whatsappUS} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", `${source}-hero`)}>
            <MessageCircle size={15} aria-hidden="true" /> {t.whatsapp}
          </a>
        </p>
      </div>
      <div className="hh-foot"><span>{t.licence}</span>{controls}</div>
    </section>
  );
}
