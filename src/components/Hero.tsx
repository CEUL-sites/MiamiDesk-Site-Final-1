import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, MapPin, MessageCircle, Search } from "lucide-react";
import { trackContact, trackMicroConversion } from "../lib/analytics";
import { loadGooglePlaces } from "../lib/googlePlaces";
import { restoreManualAddressEntry } from "./heroSellerFormModel";
import { CONTACT } from "../constants";
import figures from "../data/figures.json";
import "./hero-conversion.css";
import "./homepage-seller-hero.css";
import { HouseBotHero } from "./housebot/HouseBotHero";

const HERO_ADDRESS_PLACEHOLDER = "Property address";

// The distribution argument is the seller's reason to list here, so it is shown
// above the fold rather than folded away. Every value comes from figures.json
// and the source line renders directly beneath the band.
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
      <div className="hp-seller-backdrop" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/hero/home-mobile.webp" width={720} height={1180} />
          <img
            src="/images/hero/home.webp"
            width={1600}
            height={900}
            alt=""
            decoding="async"
          />
        </picture>
        <div className="hp-seller-backdrop-scrim" />
      </div>
      <div className="hp-seller-shell">
        <div className="hp-seller-intro">
          <div className="hp-seller-message">
            <p className="hp-seller-kicker">South Florida · Broward &amp; Miami-Dade</p>
            <h1 id="seller-hero-heading">What could your <em>home sell for?</em></h1>
            <p className="hp-seller-promise">
              I’ll compare nearby sales, estimate what you’d keep after costs, and help you decide when to move.
            </p>

            <div className="hp-seller-address" data-sticky-cta-guard>
              {/* action keeps a no-JavaScript visitor on course to the consultation intake. */}
              <form action="#list-here" onSubmit={handleQuickAddress} noValidate>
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
                  <button type="submit">Get My Private Seller Review <ArrowRight size={16} aria-hidden="true" /></button>
                </div>
                {addressError && <p id="hero-quick-address-error" role="alert">{addressError}</p>}
                <p id="hero-quick-address-next">Next: your contact details. No commitment to list.</p>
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
          </div>

          <figure className="hp-seller-advisor">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/carlos-miami-river-640.webp 640w, /images/carlos-miami-river-1120.webp 1120w, /images/carlos-miami-river.webp 1920w"
                sizes="(max-width: 760px) 36vw, (max-width: 1240px) 42vw, 500px"
              />
              <img src={CONTACT.headshotWebp} width="1920" height="1081" alt="Carlos Uzcategui, your South Florida listing advisor" fetchPriority="high" />
            </picture>
            <figcaption>
              <span className="hp-seller-kicker">Your listing advisor</span>
              <strong>Carlos Uzcategui</strong>
              <span>Licensed since 2001 · English &amp; Spanish</span>
              <span>Affiliated with United Realty Group</span>
            </figcaption>
          </figure>
        </div>

        <div className="hp-seller-reach" aria-labelledby="hero-reach-heading">
          <h2 id="hero-reach-heading" className="hp-seller-reach-title">Who can find your listing?</h2>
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

        <div className="hp-seller-lower">
          <nav aria-label="More ways to explore">
            <a href="#listing-approach">See how we market homes</a>
            <a href="#search"><Search size={14} aria-hidden="true" /> Search homes</a>
            <a href="/global-desk">International property services</a>
          </nav>
          <details>
            <summary>Ask the Miami Desk AI assistant</summary>
            <HouseBotHero variant="home" />
          </details>
          <p>Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.</p>
        </div>
      </div>
    </section>
  );
}
