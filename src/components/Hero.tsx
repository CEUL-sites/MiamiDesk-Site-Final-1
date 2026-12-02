import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { trackMicroConversion } from "../lib/analytics";
import { loadGooglePlaces } from "../lib/googlePlaces";
import { restoreManualAddressEntry } from "./heroSellerFormModel";
import figures from "../data/figures.json";
import "./hero-conversion.css";

const HERO_ADDRESS_PLACEHOLDER = "Enter your South Florida property address";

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
    <section className="hero-root seller-hero" aria-labelledby="seller-hero-heading">
      <div className="seller-hero-scene">
        <picture className="seller-hero-background-picture" aria-hidden="true">
          <source media="(max-width: 767px)" srcSet="/images/sellers-architecture-mobile.webp" />
          <img
            src="/images/sellers-architecture.webp"
            alt=""
            width={1920}
            height={1280}
            fetchPriority="high"
            decoding="async"
            className="seller-hero-background"
          />
        </picture>

        <div className="seller-hero-layout">
          <div className="seller-hero-primary">
            <h1 id="seller-hero-heading" className="seller-hero-heading">
              Your property, placed inside the world's largest local REALTOR® association.
            </h1>
            <p className="seller-hero-summary">
              Twenty-five years of Florida practice. Our team leads your pricing, MLS distribution, and negotiations.
            </p>

            {/* Anchored alabaster quick-intake bar */}
            <div className="seller-hero-bar" data-sticky-cta-guard>
              <form onSubmit={handleQuickAddress} noValidate>
                <div className="seller-hero-bar-form">
                  <label htmlFor="hero-quick-address" className="sr-only">
                    Start with your property address
                  </label>
                  <div className="seller-hero-input-wrap">
                    <MapPin size={18} className="seller-hero-input-icon" aria-hidden="true" />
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
                      className="seller-hero-address-input"
                    />
                  </div>
                  <button type="submit" className="seller-hero-address-submit">
                    Request Seller Strategy <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
                {addressError && (
                  <p id="hero-quick-address-error" role="alert" className="seller-hero-address-error">
                    {addressError}
                  </p>
                )}
              </form>
              <p id="hero-quick-address-next" className="seller-hero-address-next">
                Confidential review · Licensed since 2001 · CLHMS · United Realty Group · English / Español ·{" "}
                <a href="#list-here" onClick={startInquiry} className="seller-hero-global-link">
                  Request a Private Seller Strategy
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="seller-hero-foot">
        <div className="seller-hero-foot-inner">
          <p className="seller-hero-reach-line">
            {figures.members.value} association members · {figures.usMls.value} U.S. MLSs via RPR · {figures.globalWebsites.value} global portals in {figures.languages.value} languages.
            {" "}
            <a href="/global-desk" className="seller-hero-global-link">
              International owner or agency? Explore Miami Global Desk <ArrowRight size={13} aria-hidden="true" />
            </a>
          </p>
          <p className="seller-hero-compliance">
            Sources: Miami and South Florida REALTORS® (May 2026); RPR National MLS data exchange; MIAMI REALTORS® Global Council. Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity. Distribution is subject to property eligibility, MLS rules and partner participation.
          </p>
        </div>
      </div>
    </section>
  );
}
