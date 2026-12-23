import "./landing-entry.css";
import "./home-hero.css";
import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { trackContact, trackMicroConversion } from "../lib/analytics";
import { loadGooglePlaces } from "../lib/googlePlaces";
import { restoreManualAddressEntry } from "./heroSellerFormModel";
import { CONTACT } from "../constants";
import { FilmFeature } from "./FilmFeature";
import { heroFilmFor } from "./homeFilms";
import { HeroVideoBackdrop } from "./heroes/HeroVideoBackdrop";
import { HERO_MODES, HERO_SCENE, HOME_COPY, type HeroMode, type HomeLang } from "./homeHeroCopy";

/** REALTOR® in a display headline: the mark is set small so it does not outweigh the words. */
function Title({ text }: { text: string }) {
  const [before, after] = text.split("®");
  return after === undefined ? <>{text}</> : <>{before}<sup>®</sup>{after}</>;
}

export function Hero({ lang = "en", onAddressSubmit }: { lang?: HomeLang; onAddressSubmit?: (address: string) => void } = {}) {
  const t = HOME_COPY[lang];
  const [mode, setMode] = useState<HeroMode>("sell");
  const [quickAddress, setQuickAddress] = useState("");
  const [addressError, setAddressError] = useState("");
  const quickAddressRef = useRef<HTMLInputElement>(null);
  const placesInitialized = useRef(false);
  const placesListener = useRef<google.maps.MapsEventListener | null>(null);
  const copy = t.modes[mode];

  useEffect(() => () => {
    placesListener.current?.remove();
  }, []);

  function initQuickPlaces() {
    const field = quickAddressRef.current;
    if (!field || placesInitialized.current) return;
    placesInitialized.current = true;
    const placeholder = t.modes.sell.field;
    loadGooglePlaces(
      () => {
        if (quickAddressRef.current !== field || !window.google?.maps?.places) return;
        try {
          const autocomplete = new window.google.maps.places.Autocomplete(field, {
            types: ["address"],
            componentRestrictions: { country: ["us"] },
            fields: ["formatted_address"],
          });
          placesListener.current = autocomplete.addListener("place_changed", () => {
            const place = autocomplete.getPlace();
            const resolved = (place?.formatted_address || field.value).trim();
            setQuickAddress(resolved);
            setAddressError("");
          });
        } catch {
          restoreManualAddressEntry(field, placeholder);
        }
      },
      () => requestAnimationFrame(() => restoreManualAddressEntry(quickAddressRef.current, placeholder)),
    );
  }

  function chooseMode(next: HeroMode) {
    setMode(next);
    setAddressError("");
    // The sell field unmounts with its autocomplete; attach a new one when it returns.
    if (next !== "sell") {
      placesListener.current?.remove();
      placesListener.current = null;
      placesInitialized.current = false;
    }
    trackMicroConversion("hp_cta_click", { type: `hero_mode_${next}`, location: "hero_modes" });
  }

  function handleQuickAddress(event: FormEvent) {
    event.preventDefault();
    const trimmed = quickAddress.trim();
    if (!trimmed) {
      setAddressError(t.addressError);
      quickAddressRef.current?.focus();
      return;
    }
    setAddressError("");
    setQuickAddress(trimmed);
    onAddressSubmit?.(trimmed);
    const target = document.getElementById("list-here");
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    const inputEl = target?.querySelector<HTMLInputElement>('input[name="propertyAddress"]');
    inputEl?.focus({ preventScroll: true });
    trackMicroConversion("hp_cta_click", { type: "quick_address_hero", location: "hero_quick_intake" });
  }

  return (
    <>
      <section data-hp-entry="Hero" className="hh-hero hh-hero--home" aria-labelledby="seller-hero-heading">
        {/* Poster paints first; the clip loads only after page load, and never on data-saver, 2g or reduced motion. */}
        <Fragment key={mode}><HeroVideoBackdrop name={HERO_SCENE[mode]} position="center 45%" /></Fragment>
        <div className="hh-copy">
          <h1 id="seller-hero-heading"><Title text={copy.title.slice(0, -copy.accent.length)} /><em><Title text={copy.accent} /></em></h1>
          <p className="hh-summary">{copy.summary}</p>

          <div className="hh-modes" role="group" aria-label={t.modesLabel}>
            {HERO_MODES.map((name) => (
              <button key={name} type="button" aria-pressed={mode === name} onClick={() => chooseMode(name)}>
                {t.modes[name].label}
              </button>
            ))}
          </div>

          <div data-sticky-cta-guard>
            {mode === "sell" && (
              /* action keeps a no-JavaScript visitor on course to the consultation intake. */
              <form className="hh-ask" action="#list-here" onSubmit={handleQuickAddress} noValidate>
                <label className="sr-only" htmlFor="hero-quick-address">{copy.field}</label>
                <input
                  ref={quickAddressRef}
                  id="hero-quick-address"
                  name="heroPropertyAddress"
                  type="text"
                  value={quickAddress}
                  onFocus={initQuickPlaces}
                  onChange={(e) => {
                    setQuickAddress(e.target.value);
                    if (addressError) setAddressError("");
                  }}
                  placeholder={copy.field}
                  autoComplete="street-address"
                  aria-invalid={Boolean(addressError)}
                  aria-describedby={addressError ? "hero-quick-address-error" : "hero-quick-address-next"}
                />
                <button type="submit">{copy.button}</button>
                {addressError && <p id="hero-quick-address-error" role="alert">{addressError}</p>}
              </form>
            )}
            {mode === "buy" && (
              <form className="hh-ask" action={t.searchHref} method="get">
                <label className="sr-only" htmlFor="hero-home-search">{copy.field}</label>
                <input id="hero-home-search" name="q" type="search" placeholder={copy.field} autoComplete="off" />
                <button type="submit">{copy.button}</button>
              </form>
            )}
            {mode === "international" && <a className="hh-button" href={t.globalHref}>{copy.button}</a>}
          </div>

          <p id="hero-quick-address-next" className="hh-note">
            {copy.note}{" "}
            <a
              href={lang === "es" ? CONTACT.whatsappUSEs : CONTACT.whatsappUS}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp", "hero")}
            >
              <MessageCircle size={15} aria-hidden="true" /> {t.whatsapp}
            </a>
          </p>
        </div>
        <div className="hh-film"><FilmFeature film={heroFilmFor()} lang={lang} location="hero" /></div>
        <div className="hh-foot">
          <span>{t.licence}</span>
          {mode === "sell" && <span>{t.ranking}</span>}
          <span>{t.imageNote}</span>
        </div>
      </section>
      <section className="hh-proof" aria-label={t.proofLabel}>
        <ul>
          {t.proof.map((item) => <li key={item.label}><strong>{item.value}</strong>{item.label}</li>)}
        </ul>
        <p>{t.proofSource}</p>
      </section>
    </>
  );
}
