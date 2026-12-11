import { ArrowRight } from "lucide-react";
import { trackFunnelEvent } from "../lib/analytics";
import { RanchDeskBadge } from "./RanchDeskBadge";
import "./sellers-reach-hero.css";

/** The English seller landing page. No background video or JS is needed to reach intake. */
export function SellersReachHero() {
  return (
    <section className="seller-entry" aria-labelledby="seller-reach-title">
      <div className="seller-entry__backdrop" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/hero/sellers-mobile-crop.webp" width={768} height={720} />
          <img
            src="/images/hero/sellers.webp"
            width={1600}
            height={900}
            alt=""
            decoding="async"
          />
        </picture>
        <div className="seller-entry__scrim" />
      </div>
      <div className="seller-entry__inner">
        <div className="seller-entry__copy">
          <p className="seller-entry__eyebrow">South Florida · Broward &amp; Miami-Dade</p>
          <h1 id="seller-reach-title">If you sold, <em>what would you keep?</em></h1>
          <p className="seller-entry__description">
            See a local price range, your estimated proceeds after costs, and a timeline for your next move.
          </p>
          <div className="seller-entry__action" data-sticky-cta-guard>
            <a className="seller-entry__primary seller-reach-primary" href="#contact"
              onClick={() => trackFunnelEvent("seller_strategy_cta", { source: "sellers_hero" })}>
              Get my seller review <ArrowRight size={19} aria-hidden="true" />
            </a>
            <p>Private. No listing commitment.</p>
          </div>
          <div style={{ marginTop: 20 }}>
            <RanchDeskBadge tone="dark" />
          </div>
        </div>
        <figure className="seller-entry__portrait">
          <img src="/images/carlos-miami-river.webp" srcSet="/images/carlos-miami-river-640.webp 640w, /images/carlos-miami-river-1120.webp 1120w, /images/carlos-miami-river.webp 1920w"
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1550px) 46vw, 690px"
            width="1920" height="1081" fetchPriority="high"
            alt="Carlos on a balcony overlooking the Miami River" />
          <figcaption>
            <strong>Carlos Uzcategui</strong>
            <span>25 years in South Florida · United Realty Group</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
