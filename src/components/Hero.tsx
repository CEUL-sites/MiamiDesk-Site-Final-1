import "./landing-entry.css";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, ChartNoAxesCombined, Wallet, MapPin, MessageCircle, Search } from "lucide-react";
import { trackContact, trackMicroConversion } from "../lib/analytics";
import { loadGooglePlaces } from "../lib/googlePlaces";
import { restoreManualAddressEntry } from "./heroSellerFormModel";
import { CONTACT } from "../constants";
import figures from "../data/figures.json";
import "./hero-conversion.css";
import "./homepage-seller-hero.css";
import { HouseBotHero } from "./housebot/HouseBotHero";
import { HomeFlagshipFilm } from "./HomeFlagshipFilm";
import { SampleSellerReviewCard } from "./SampleSellerReviewCard";

const HERO_ADDRESS_PLACEHOLDER = "Property address";

const REACH_LAYERS = [
  { value: figures.members.value, label: "Association members" },
  { value: figures.usMls.value, label: "U.S. MLSs in the RPR data exchange" },
  { value: figures.globalWebsites.value, label: `Global portals · ${figures.languages.value} languages` },
  { value: figures.internationalAgreements.value, label: "International agreements" },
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

  function focusAddressOrConsultation() {
    const target = document.getElementById("list-here");
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    const inputEl = target?.querySelector<HTMLInputElement>('input[name="propertyAddress"]');
    inputEl?.focus({ preventScroll: true });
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
    focusAddressOrConsultation();
    trackMicroConversion("hp_cta_click", { type: "quick_address_hero", location: "hero_quick_intake" });
  }

  return (
    <section data-hp-entry="Hero" className="hero-root hp-seller-hero" aria-labelledby="seller-hero-heading">
      <div className="hp-seller-utility">
        <span>South Florida Seller Advisory</span>
        <div className="hp-seller-utility-links">
          <a href="/global-desk">Miami Global Desk (Spain &amp; LATAM) ↗</a>
          <a href="/global-desk#agent-referral-demo">Florida Agent Referrals ↗</a>
        </div>
      </div>

      <div className="hp-seller-intro">
        <div className="hp-seller-left">
          <p className="hp-seller-kicker">Broward &amp; Miami-Dade · Private seller review</p>
          <h1 id="seller-hero-heading">
            See your price range, net proceeds, and move plan <em>before you list.</em>
          </h1>
          <p className="hp-seller-promise">
            Inspect the sample review first. Enter your address when ready—Carlos prepares the same written analysis for your home using closed local sales.
          </p>

          <div className="hp-seller-address" data-sticky-cta-guard>
            {/* action keeps a no-JavaScript visitor on course to the consultation intake. */}
            <form action="#list-here" onSubmit={handleQuickAddress} noValidate>
              <div className="hp-seller-address-top">
                <label htmlFor="hero-quick-address">Start with your property address</label>
                <span className="hp-seller-address-badge">Confidential · No obligation</span>
              </div>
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
                <button type="submit">Start My Seller Review <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
              {addressError && <p id="hero-quick-address-error" role="alert">{addressError}</p>}
              <p id="hero-quick-address-next">Next, tell Carlos how to reach you. No commitment to list.</p>
            </form>
          </div>

          <p className="hp-seller-direct">
            Prefer to speak first?{" "}
            <a
              href={CONTACT.whatsappUS}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp", "hero")}
            >
              <MessageCircle size={14} aria-hidden="true" /> WhatsApp Carlos
            </a>
          </p>

          <div className="hp-seller-accountability">
            <img
              src={CONTACT.headshotSmall}
              alt="Carlos Uzcategui, Florida Licensed Realtor SL705771"
              width={54}
              height={54}
              loading="eager"
              decoding="async"
            />
            <div>
              <strong>Prepared directly by Carlos Uzcategui · FL Realtor® SL705771</strong>
              <p>
                {figures.yearsLicensed.value} years in South Florida · Affiliated with United Realty Group · Licensed since 2001 · English &amp; Spanish
              </p>
            </div>
          </div>
        </div>

        <div className="hp-seller-right">
          <SampleSellerReviewCard
            lang="en"
            ctaHref="#list-here"
            onRequestReview={() => {
              trackMicroConversion("hp_cta_click", { type: "sample_review_cta", location: "hero_sample_card" });
              focusAddressOrConsultation();
            }}
          />
        </div>
      </div>

      <div className="hp-seller-shell">
        <ul className="hp-seller-benefits" aria-label="Your review includes">
          <li><ChartNoAxesCombined aria-hidden="true" /> Sale price range</li>
          <li><Wallet aria-hidden="true" /> Net after costs</li>
          <li><CalendarDays aria-hidden="true" /> Move timing</li>
        </ul>

        <details className="hp-other">
          <summary>Who can find your listing?</summary>
          <div className="hp-seller-reach" aria-labelledby="hero-reach-heading">
            <h2 id="hero-reach-heading" className="hp-seller-reach-title">How listing distribution works</h2>
            <p className="hp-seller-reach-intro">Cooperating agents can discover eligible listings in the MLS of Miami and South Florida REALTORS® and share them with buyers.</p>
            <ul aria-label="Miami and South Florida REALTORS® network figures">
              {REACH_LAYERS.map((layer) => (
                <li key={layer.label}><strong>{layer.value}</strong><span>{layer.label}</span></li>
              ))}
            </ul>
            <p className="hp-seller-reach-note">
              Distribution is subject to property eligibility, MLS rules and partner participation. Not all properties
              appear on all websites and apps, and participating sites may change.
            </p>
            <p className="hp-seller-reach-source">
              Sources: Miami and South Florida REALTORS® (members, post-merger May 11, 2026); Realtors Property Resource
              (RPR) National MLS data exchange; MIAMI REALTORS® International Referral Network and MIAMI REALTORS®
              syndication (global portals, languages); MIAMI REALTORS® Global Council (international agreements).
            </p>
          </div>
        </details>

        <div className="hp-seller-lower">
          <nav aria-label="More ways to explore">
            <a href="#listing-approach">See how we market homes</a>
            <a href="#search"><Search size={14} aria-hidden="true" /> Search homes</a>
            <a href="/global-desk">International property services</a>
          </nav>
          <details>
            <summary>Watch the 40-second overview film</summary>
            <HomeFlagshipFilm />
          </details>
          <details>
            <summary>Ask the Miami Desk AI assistant</summary>
            <HouseBotHero variant="home" />
          </details>
          <p>Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.</p>
        </div>
      </div>
    </section>
  );
}
