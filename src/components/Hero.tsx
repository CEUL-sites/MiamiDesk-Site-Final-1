import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { trackMicroConversion } from "../lib/analytics";
import { loadGooglePlaces } from "../lib/googlePlaces";
import { restoreManualAddressEntry } from "./heroSellerFormModel";
import { CONTACT } from "../constants";
import figures from "../data/figures.json";
import "./hero-conversion.css";
import "./homepage-seller-hero.css";
import { HouseBotHero } from "./housebot/HouseBotHero";

const HERO_ADDRESS_PLACEHOLDER = "Enter your South Florida property address";

const REACH_LAYERS = [
  { value: "Miami MLS", label: "Cooperating agents can discover eligible listings" },
  { value: `${figures.usMls.value} U.S. MLSs`, label: `Syndicated ${figures.usMls.sublabel}` },
  { value: `${figures.globalWebsites.value} global portals`, label: `Published in ${figures.languages.value} languages` },
  { value: `${figures.internationalAgreements.value} international agreements`, label: `Plus ${figures.mlsDataExchanges.value} MLS data exchanges` },
];

export function Hero({ onAddressSubmit }: { onAddressSubmit?: (address: string) => void } = {}) {
  const [quickAddress, setQuickAddress] = useState("");
  const [addressError, setAddressError] = useState("");
  const quickAddressRef = useRef<HTMLInputElement>(null);
  const placesInitialized = useRef(false);
  const placesListener = useRef<google.maps.MapsEventListener | null>(null);
  useEffect(() => () => {
    placesListener.current?.remove();
  }, []);

  function initQuickPlaces() {
    const field = quickAddressRef.current;
    if (!field || placesInitialized.current) return;
    placesInitialized.current = true;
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
          restoreManualAddressEntry(field, HERO_ADDRESS_PLACEHOLDER);
        }
      },
      () => requestAnimationFrame(() => restoreManualAddressEntry(quickAddressRef.current, HERO_ADDRESS_PLACEHOLDER)),
    );
  }

  function startInquiry(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const target = document.getElementById("list-here");
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    target?.querySelector<HTMLInputElement>('input[name="propertyAddress"]')?.focus({ preventScroll: true });
    trackMicroConversion("hp_cta_click", { type: "seller_strategy", location: "hero_intro" });
  }

  function handleQuickAddress(event: FormEvent) {
    event.preventDefault();
    const trimmed = quickAddress.trim();
    if (!trimmed) {
      setAddressError("Please enter your South Florida property address.");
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
    <section className="hero-root hp-seller-hero" aria-labelledby="seller-hero-heading">
      <div className="hp-seller-shell">
        <div className="hp-seller-intro">
          <div className="hp-seller-message">
            <p className="hp-seller-kicker">For South Florida homeowners</p>
            <h1 id="seller-hero-heading">Know what your home <em>could sell for.</em></h1>
            <p className="hp-seller-promise">
              See what similar homes sold for, what you could keep, and how to time your next move.
            </p>
            <a href="#list-here" className="hp-seller-cta" onClick={startInquiry}>
              Get My Private Seller Review <ArrowRight size={18} aria-hidden="true" />
            </a>
            <p className="hp-seller-reassurance">Confidential · No listing commitment</p>
          </div>

          <figure className="hp-seller-advisor">
            <picture>
              <source media="(max-width: 679px)" srcSet={CONTACT.headshotSmall} />
              <img src={CONTACT.headshotWebp} width="320" height="320" alt="Carlos Uzcategui" fetchPriority="high" />
            </picture>
            <figcaption>
              <span className="hp-seller-kicker">Meet your listing advisor</span>
              <strong>Carlos Uzcategui</strong>
              <span>Licensed since 2001</span>
              <span>Affiliated with United Realty Group</span>
            </figcaption>
          </figure>
        </div>

        <div className="hp-seller-address" data-sticky-cta-guard>
          <form onSubmit={handleQuickAddress} noValidate>
            <label htmlFor="hero-quick-address">Start with your property address</label>
            <div className="hp-seller-address-row">
              <div className="hp-seller-address-field">
                <MapPin size={17} aria-hidden="true" />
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
                  placeholder={HERO_ADDRESS_PLACEHOLDER}
                  autoComplete="street-address"
                  aria-invalid={Boolean(addressError)}
                  aria-describedby={addressError ? "hero-quick-address-error" : "hero-quick-address-next"}
                />
              </div>
              <button type="submit">Continue <ArrowRight size={16} aria-hidden="true" /></button>
            </div>
            {addressError && <p id="hero-quick-address-error" role="alert">{addressError}</p>}
            <p id="hero-quick-address-next">Next: share your contact details for a private review.</p>
          </form>
        </div>

        <div className="hp-seller-lower">
          <nav aria-label="More ways to explore">
            <a href="#listing-approach">See how we market homes</a>
            <a href="#search"><Search size={14} aria-hidden="true" /> Search homes</a>
            <a href="/global-desk">Miami Global Desk</a>
          </nav>
          <details>
            <summary>Listing network and reach</summary>
            <ul aria-label="Listing distribution">
              {REACH_LAYERS.map((layer) => (
                <li key={layer.value}><strong>{layer.value}</strong> · {layer.label}</li>
              ))}
            </ul>
            <p>Sources: Miami and South Florida REALTORS®; RPR National MLS data exchange; MIAMI REALTORS® Global Council.</p>
          </details>
          <details>
            <summary>Ask the Miami Desk AI assistant</summary>
            <HouseBotHero variant="home" />
          </details>
          <p>Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity. Distribution is subject to property eligibility, MLS rules and partner participation.</p>
        </div>
      </div>
    </section>
  );
}
