import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { trackFunnelEvent } from "../lib/analytics";
import { LazyVideo } from "./LazyVideo";
import "./sellers-reach-hero.css";

const MOTION = "(prefers-reduced-motion: reduce)";
const NARROW = "(max-width: 767px)";
const DESKTOP = { src: "/videos/luxury_home_walkthrough.mp4", poster: "/images/posters/luxury_home_walkthrough-20261012.jpg" };
const PHONE = { src: "/videos/luxury_waterfront_drone.mp4", poster: "/images/posters/luxury_waterfront_drone-20261012.jpg" };

/** The poster and seller actions render first; the muted tour is decorative. */
export function SellersReachHero() {
  const [media, setMedia] = useState<typeof DESKTOP | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // Don't activate media while generating the prerendered pages.
    if (navigator.webdriver || typeof window.matchMedia !== "function") return;
    const narrow = window.matchMedia(NARROW);
    const reduceMotion = window.matchMedia(MOTION);
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean; effectiveType?: string } }).connection;
    const update = () => {
      const limitedData = connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "");
      setMedia(reduceMotion.matches || limitedData ? null : narrow.matches ? PHONE : DESKTOP);
    };
    update();
    narrow.addEventListener?.("change", update);
    reduceMotion.addEventListener?.("change", update);
    connection?.addEventListener?.("change", update);
    return () => {
      narrow.removeEventListener?.("change", update);
      reduceMotion.removeEventListener?.("change", update);
      connection?.removeEventListener?.("change", update);
    };
  }, []);

  return (
    <section className="seller-entry" aria-labelledby="seller-reach-title">
      <div className="seller-entry__cinema" aria-hidden="true">
        <picture>
          <source media={NARROW} srcSet={PHONE.poster} />
          <img src={DESKTOP.poster} alt="" width="1280" height="720" fetchPriority="high" decoding="async" />
        </picture>
        {media && !paused && (
          <LazyVideo src={media.src} poster={media.poster} idle className="seller-entry__clip" />
        )}
      </div>
      <div className="seller-entry__inner">
        <div className="seller-entry__copy">
          <p className="seller-entry__eyebrow">South Florida · Broward &amp; Miami-Dade</p>
          <h1 id="seller-reach-title">If you sold, <em>what would you keep?</em></h1>
          <p className="seller-entry__description">
            Get a local price range, an estimate of what you’d keep after costs, and a plan for your next move.
          </p>
          <div className="seller-entry__action" data-sticky-cta-guard>
            <a className="seller-entry__primary seller-reach-primary" href="#contact"
              onClick={() => trackFunnelEvent("seller_strategy_cta", { source: "sellers_hero" })}>
              Get my seller review <ArrowRight size={19} aria-hidden="true" />
            </a>
            <p>Private. No listing commitment.</p>
            <a className="seller-entry__guide" href="#post-occupancy-video">
              <Play size={16} aria-hidden="true" /> Watch: Sell first. Move once?
            </a>
          </div>
        </div>

        <div className="seller-entry__footer">
          <div className="seller-entry__advisor">
            <img src="/images/carlos-headshot-320.webp" alt="" width="44" height="44" decoding="async" />
            <p><strong>Carlos Uzcategui</strong><span>Florida licensed since 2001 · United Realty Group</span></p>
          </div>
          <div className="seller-entry__media-note">
            <span>AI-generated imagery · Not a listing</span>
            {media && (
              <button type="button" className="seller-entry__motion"
                onClick={() => setPaused(previous => !previous)}
                aria-label={paused ? "Play background video" : "Pause background video"}>
                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
