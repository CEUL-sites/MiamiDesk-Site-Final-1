import { useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { LEAD_MAGNETS } from "../constants";
import { trackFunnelEvent } from "../lib/analytics";
import figures from "../data/figures.json";
import "./sellers-reach-hero.css";

const STAGES = [
  {
    id: "position",
    label: "Position",
    text: "Pricing set from closed comparables and active competition, with presentation and media prepared prior to launch.",
  },
  {
    id: "distribute",
    label: "Distribute",
    text: `Your listing enters the MLS ecosystem 90,000+ South Florida agents work from daily, with syndication to ${figures.usMls.value} U.S. MLSs and ${figures.globalWebsites.value} global portals in ${figures.languages.value} languages.`,
  },
  {
    id: "activate",
    label: "Activate",
    text: "Direct outreach to cooperating buyer agents with matched clients, followed by disciplined contract and escrow negotiation.",
  },
];

export function SellersReachHero() {
  const [stage, setStage] = useState(0);

  return (
    <>
      <section className="seller-reach-hero" aria-labelledby="seller-reach-title">
        <img
          src="/images/sellers-waterfront-20260904.webp"
          alt=""
          aria-hidden="true"
          width={1600}
          height={1200}
          fetchPriority="high"
          decoding="async"
          className="seller-reach-backdrop"
        />
        <div className="seller-reach-layout">
          <div className="seller-reach-copy">
            <h1 id="seller-reach-title">
              The final price depends on who sees the listing.
            </h1>
            <p className="seller-reach-subtitle">
              Pricing, marketing, and buyer-agent negotiation led by 25 years of South Florida practice.
            </p>
            <div className="seller-reach-actions" data-sticky-cta-guard>
              <a
                href="#contact"
                className="editorial-btn-primary"
                onClick={() => trackFunnelEvent("seller_strategy_cta", { source: "sellers_hero" })}
              >
                Request Private Seller Strategy
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="seller-reach-reassurance">
              Confidential review · No listing commitment · Licensed since 2001
            </p>
          </div>
        </div>
      </section>

      <section id="selling-system" className="seller-reach-stage-band" aria-label="How your listing is run" data-sticky-cta-guard>
        <div className="seller-reach-stage-inner">
          <div className="seller-reach-stage-head">
            <div className="editorial-tab-rail" role="tablist" aria-label="Listing approach">
              {STAGES.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`seller-stage-tab-${item.id}`}
                  aria-selected={stage === i}
                  aria-controls="seller-stage-panel"
                  tabIndex={stage === i ? 0 : -1}
                  className="editorial-tab"
                  onClick={() => {
                    setStage(i);
                    trackFunnelEvent("seller_strategy_cta", { source: `sellers_hero_stage_${item.id}` });
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <a
              href={LEAD_MAGNETS.sellerNetSheet.url}
              download
              className="seller-reach-download"
              onClick={() => trackFunnelEvent("net_sheet_download", { source: "sellers_hero" })}
            >
              <Download size={15} aria-hidden="true" /> Download Seller Net Sheet 2026
            </a>
          </div>

          <p id="seller-stage-panel" role="tabpanel" aria-labelledby={`seller-stage-tab-${STAGES[stage].id}`} className="seller-reach-stage-body">
            {STAGES[stage].text}
          </p>
          <p className="seller-reach-compliance">
            Sources: Miami and South Florida REALTORS®; RPR National MLS data exchange. Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity. Distribution is subject to property eligibility, MLS rules and partner participation.
          </p>
        </div>
      </section>
    </>
  );
}
