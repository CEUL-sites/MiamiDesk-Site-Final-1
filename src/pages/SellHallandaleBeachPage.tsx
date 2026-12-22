import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { BadgeCheck, ChevronRight, Download } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../components/DesktopStickyCTA";
import { ExitIntentModal } from "../components/ExitIntentModal";
import { LazyVideo } from "../components/LazyVideo";
import { SellerIntakeForm } from "../components/forms/SellerIntakeForm";
import { HeroSellerForm } from "../components/HeroSellerForm";
import { NeighborhoodMarketStats } from "../components/NeighborhoodMarketStats";
import { CityListingsSample } from "../components/CityListingsSample";
import { CityClosedSales } from "../components/CityClosedSales";
import { NearbyMarkets } from "../components/NearbyMarkets";
import { FaqAccordion } from "../components/FaqAccordion";
import { CONTACT, LEAD_MAGNETS } from "../constants";
import { AGGREGATE_RATING } from "../data/reviews";
import { HeroTitle } from "../components/HeroTitle";
import { ASSOCIATION_RANK_NOTE } from "../data/figures";

const HALLANDALE_BEACH_FAQS = [
  {
    q: "Who buys in Hallandale Beach?",
    a: "Hallandale Beach draws international and seasonal buyers who seek condo-style living with beach and amenity access. Seasonal buyers from the Northeast and Midwest are also consistently active in the market. The city's position between Miami-Dade and core Broward County gives it broad appeal across multiple buyer profiles. Carlos's international referral network directly reaches these buyer pools through 437+ agreements in 75+ countries.",
  },
  {
    q: "How does the condo-heavy inventory affect pricing and days on market?",
    a: "Hallandale Beach's inventory is dominated by condominiums, which means pricing and days on market are sensitive to building-specific factors: floor, unit type, view, building financials, special assessments, and HOA reserves. Two identical-sized units in different buildings — or on different floors of the same building — can carry meaningfully different values. Per Miami and South Florida REALTORS® MLS data, building-level comparables are the correct analytical unit for pricing. Our team reviews these specifics for every seller.",
  },
  {
    q: "How do international buyers approach Hallandale Beach specifically?",
    a: "Out-of-state and international buyers often view Hallandale Beach as a gateway market: coastal access, established amenity infrastructure, and positioning between two major metro areas at price points that can be more accessible than Miami Beach or Fort Lauderdale Beach. The condo format suits buyers seeking a turnkey South Florida base. Carlos's network includes the association's international referral relationships, 200+ global portals and 19-language syndication.",
  },
  {
    q: "What seasonal patterns affect Hallandale Beach sales?",
    a: "Hallandale Beach follows South Florida's broader seasonal rhythm — with heightened buyer activity in the fall-through-spring window when seasonal residents and snowbirds are active in the region. International buyer activity can be less seasonal and more calendar-driven by source-country conditions. Listing timing relative to these patterns is part of the strategy discussion. Carlos provides a timing recommendation as part of the seller strategy review.",
  },
  {
    q: "What does the seller strategy review cover?",
    a: "A free, confidential session where our team reviews your building, floor, unit type, view, and current building financial status — alongside MLS comparables and distribution strategy — with no listing commitment required. Submit the form below or contact Carlos directly via WhatsApp.",
  },
];

export default function SellHallandaleBeachPage() {
  return (
    <>
      <Helmet>
        <title>Sell Your Home in Hallandale Beach, FL</title>
        <meta name="description" content="Hallandale Beach, FL listing agent — MLS positioning, international buyer activation, condo strategy. Free strategy review. Carlos Uzcategui, FL SL705771." />
        <link rel="canonical" href="https://homesprofessional.com/sell-hallandale-beach" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/sell-hallandale-beach" />
        <meta property="og:title" content="Sell Your Hallandale Beach, FL Home | Carlos Uzcategui" />
        <meta property="og:description" content="Seller representation in Hallandale Beach, FL: MLS activation, international buyer pipeline, condo-specific positioning. Free confidential strategy review." />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sell Your Hallandale Beach, FL Home | Carlos Uzcategui, FL SL705771" />
        <meta name="twitter:description" content="Professional MLS positioning and international buyer-agent activation for Hallandale Beach, FL sellers. Free strategy review — no listing commitment." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>
      <JsonLd id="sell-hallandale-beach-breadcrumb" data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://homesprofessional.com/" },
            { "@type": "ListItem", "position": 2, "name": "Sell in South Florida", "item": "https://homesprofessional.com/sell" },
            { "@type": "ListItem", "position": 3, "name": "Sell in Hallandale Beach", "item": "https://homesprofessional.com/sell-hallandale-beach" }
          ]
        }} />
      <JsonLd id="sell-hallandale-beach-faq" data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": HALLANDALE_BEACH_FAQS.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": { "@type": "Answer", "text": faq.a }
          }))
        }} />
      <JsonLd id="sell-hallandale-beach-service" data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Seller representation and MLS listing — Hallandale Beach, FL",
          "serviceType": "Real estate listing and seller representation",
          "areaServed": { "@type": "City", "name": "Hallandale Beach", "addressRegion": "FL", "addressCountry": "US" },
          "provider": { "@id": "https://homesprofessional.com/#agent" },
          "url": "https://homesprofessional.com/sell-hallandale-beach"
        }} />
      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay pb-20 lg:pb-0">
        <Navbar />

        {/* Hero */}
        <section className="relative overflow-hidden bg-navy-deep px-6 pt-32 pb-10 md:pt-36 md:pb-12 text-center sm:px-10">
          <LazyVideo idle src="/videos/luxury_waterfront_drone.mp4" className="absolute inset-0 h-full w-full object-cover opacity-[0.14] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-transparent to-navy-deep/80 pointer-events-none" />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Hallandale Beach, FL · Seller Advisory</p>
            <HeroTitle
              lead="Sell your Hallandale Beach home with the reach"
              payoff="of the world's largest local REALTOR® association."
              note={ASSOCIATION_RANK_NOTE.en}
              keep={["Hallandale Beach"]}
            />
            <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-white/60">
              Hallandale Beach's international buyer concentration, condo-heavy market, and position between
              Miami-Dade and core Broward County require a listing agent with direct access to the international
              buyer pipelines that drive this market. Professional MLS positioning. International buyer activation.
              Building-specific pricing strategy.
            </p>
            <ul className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
              {[
                "MLS-based pricing & positioning",
                "Your most likely buyer — local & global",
                "A clear net-proceeds estimate",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2 font-sans text-[13px] text-white/75">
                  <BadgeCheck size={15} className="flex-shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Address-first seller form above the fold; the full intake remains at #contact. */}
            <div className="mx-auto mt-8 max-w-xl">
              <HeroSellerForm progressiveDesktop sourcePage="sell-hallandale-beach-hero" />
            </div>
            <p className="mt-4 font-sans text-[13px] text-white/60">
              Want the pricing analysis first?{" "}
              <a href="/home-value" className="text-gold underline underline-offset-4 hover:text-white">Request a home value review</a>
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#B08D57">
                    <path d="M6 0l1.35 4.15H12L8.32 6.72 9.67 10.87 6 8.3 2.33 10.87 3.68 6.72 0 4.15h4.65z" />
                  </svg>
                ))}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                5.0 · Free &amp; confidential · No listing commitment · Personal reply from Carlos
              </span>
            </div>

            <blockquote className="mx-auto mt-5 max-w-md border-l-2 border-gold/30 pl-4 text-left">
              <p className="font-sans text-sm italic leading-relaxed text-white/55">"Hallandale condo buyers are almost entirely international or seasonal. Carlos's connections to those buyer pipelines differentiated him from every other agent I interviewed."</p>
              <footer className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-gold/50">— Isabel P., Hallandale Beach, FL</footer>
            </blockquote>

            <div className="mt-5 flex items-center justify-center gap-2">
              <a href={LEAD_MAGNETS.sellerNetSheet.url} download className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-gold/70 underline-offset-2 hover:text-gold hover:underline">
                <Download size={11} />
                Or download the Seller's Net Sheet 2026
              </a>
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              United Realty Group · CLHMS · FL SL705771 · Office: Weston, FL 33331
            </p>
          </div>
        </section>

        {/* Market positioning */}
        <section className="bg-ivory py-14 md:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Why Hallandale Beach</p>
            <h2 className="mt-5 max-w-3xl font-serif text-3xl leading-tight text-navy-deep md:text-4xl">
              South Broward's international buyer concentration, positioned between two major county markets.
            </h2>
            <p className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-ink-primary/65">
              Hallandale Beach occupies a strategically distinct position in South Broward — within reach of both
              Miami-Dade and core Broward amenities, with a beach address and a condo-dominated inventory that
              draws seasonal, out-of-state and international buyers alongside local demand. Gulfstream Park and
              the beach keep it on the shortlist of buyers comparing coastal condo markets. The market's condo-heavy structure means building-level factors —
              floor, view, unit type, HOA financials — are central to every pricing and positioning decision.
            </p>
            <div className="mt-10 grid gap-px border border-hairline bg-hairline sm:grid-cols-3">
              {[
                { label: "Buyer Profile", value: "International + Seasonal", sub: "International buyer presence alongside seasonal Northeast/Midwest demand" },
                { label: "Location", value: "South Broward / Both-County Access", sub: "Positioned between Miami-Dade and core Broward — accessible to both county markets" },
                { label: "Market Type", value: "Condo-Heavy / Amenity-Rich Communities", sub: "Building-specific factors drive pricing — floor, view, unit type, and HOA financials matter" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white p-7">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{stat.label}</p>
                  <p className="mt-3 font-serif text-2xl text-navy-deep">{stat.value}</p>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-ink-primary/70">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Distribution advantage */}
        <section className="bg-navy-deep py-14 md:py-20 text-white">
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">The Network Advantage</p>
                <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
                  Your Hallandale Beach listing reaches every buyer,<br />
                  <em className="italic text-gold">everywhere they're looking.</em>
                </h2>
                <p className="mt-6 font-sans text-base leading-relaxed text-white/65">
                  Professional MLS activation through United Realty Group means your property enters the network of a Florida brokerage with 3,500+ agents across the Florida office network — not a portal, but a coordinated professional infrastructure.
                </p>
                <ul className="mt-8 space-y-3">
                  {[
                    "Miami and South Florida REALTORS® MLS — 93,000 members",
                    "Eligible syndication across 200+ global portals in 19 languages",
                    "United Realty Group — 3,500+ agents across the Florida office network",
                    "International buyer pipeline + seasonal relocation network",
                    "437+ international agreements across 75+ countries",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 font-sans text-sm text-white/70">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-px border border-white/10">
                {[
                  { label: "Strategy", text: "Pricing analysis specific to building, floor, unit type, view, and HOA financial status" },
                  { label: "Positioning", text: "Professional MLS activation through United Realty Group" },
                  { label: "Distribution", text: "International buyer pipeline + seasonal relocation network" },
                  { label: "Negotiation", text: "Offer review, terms strategy, and closing coordination" },
                ].map((step) => (
                  <div key={step.label} className="flex gap-6 bg-navy p-6">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold w-24 flex-shrink-0 pt-0.5">{step.label}</span>
                    <p className="font-sans text-sm text-white/65">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-gold/20 bg-navy py-12 md:py-20 text-white">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-12 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Hallandale Beach Sellers Ask</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-white lg:text-5xl">Common questions.</h2>
            </div>
            <FaqAccordion faqs={HALLANDALE_BEACH_FAQS} />
          </div>
        </section>

        {/* Journal crosslinks */}
        <section className="bg-ivory py-12 md:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink mb-6">Hallandale Beach Market Research</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <a href="/journal/selling-hallandale-beach-condo-2026" className="block border border-hairline bg-white p-6 hover:border-gold/40 transition-colors">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink mb-3">Seller Strategy</p>
                <h3 className="font-serif text-lg text-navy-deep leading-snug">Selling Your Hallandale Beach Condo in 2026</h3>
                <p className="mt-2 font-sans text-sm text-ink-primary/70">Read the Hallandale Beach guide →</p>
              </a>
              <a href="/journal/international-buyers-south-florida-2026" className="block border border-hairline bg-white p-6 hover:border-gold/40 transition-colors">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink mb-3">Buyer Intelligence</p>
                <h3 className="font-serif text-lg text-navy-deep leading-snug">International and Out-of-State Buyers in South Florida 2026 — What Sellers Should Know</h3>
                <p className="mt-2 font-sans text-sm text-ink-primary/70">Read the market analysis →</p>
              </a>
              <a href="/sell" className="block border border-hairline bg-white p-6 hover:border-gold/40 transition-colors">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink mb-3">Seller Advisory</p>
                <h3 className="font-serif text-lg text-navy-deep leading-snug">South Florida Seller Strategy — How MLS Distribution Works</h3>
                <p className="mt-2 font-sans text-sm text-ink-primary/70">Read the full seller guide →</p>
              </a>
            </div>
          </div>
        </section>

        {/* Market snapshot — MIAMI REALTORS® April 2026 city report (src/data/cityMarketStats.ts) */}
        <NeighborhoodMarketStats city="Hallandale Beach" />
        <CityListingsSample city="Hallandale Beach" />
        <CityClosedSales city="Hallandale Beach" />
        <NearbyMarkets current="sell-hallandale-beach" />

        {/* Confidential intake */}
        <section className="bg-navy-deep py-16 md:py-24" id="contact">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Hallandale Beach Seller Review</p>
              <h2 className="mt-3 font-serif text-3xl text-white">Request a private property positioning review.</h2>
              <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-white/60">
                No listing commitment required. Our team reviews every Hallandale Beach submission before responding.
              </p>
            </div>
            <SellerIntakeForm sourcePage="sell-hallandale-beach" />
            <div className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              <BadgeCheck size={14} className="text-gold" />
              Confidential · Licensed Professional · Equal Housing Opportunity
            </div>
          </div>
        </section>

        {/* Footer breadcrumb */}
        <section className="bg-ivory py-6 border-t border-hairline">
          <div className="mx-auto max-w-5xl px-6">
            <p className="font-sans text-xs text-ink-primary/70">
              <a href="/" className="hover:text-gold">Home</a>
              {" · "}
              <a href="/sell" className="hover:text-gold">Sell in South Florida</a>
              {" · "}
              Hallandale Beach, FL
            </p>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA />
        <ExitIntentModal />
      </main>
    </>
  );
}
