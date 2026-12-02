import { useState } from "react";
import { trackMicroConversion } from "../lib/analytics";
import "../components/advisory-heroes.css";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { BuyerMandateForm } from "../components/forms/BuyerMandateForm";
import { FaqAccordion } from "../components/FaqAccordion";
import { ListingsBrowser } from "../components/listings/ListingsBrowser";
import { SpainPartnerPortal } from "../components/SpainPartnerPortal";
import { RealtorAssociationVideoHub } from "../components/RealtorAssociationVideoHub";
import { UrgCorporateShowcase } from "../components/UrgCorporateShowcase";
import { Tilt3D } from "../components/Tilt3D";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Check,
  Globe2,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Plane,
  Sun,
  Trophy,
  Waves,
} from "lucide-react";
import { CONTACT } from "../constants";
import { FloridaBuyerJourney } from "../components/FloridaBuyerJourney";

// Condensed from "Top 20 Reasons to Buy & Live in Miami" — Miami and South
// Florida REALTORS® (MiamiRealtors.com). Keep claims attributed; no guarantees.
const WHY_FLORIDA = [
  {
    category: "wealth",
    icon: Banknote,
    title: "No state income tax",
    desc: "Florida has no personal state income tax — a structural advantage for relocating professionals, retirees, and business owners.",
  },
  {
    category: "wealth",
    icon: Landmark,
    title: "Finance and business connectivity",
    desc: "Brickell and the wider South Florida business corridor support professionals, entrepreneurs, investors, and relocating companies.",
  },
  {
    category: "wealth",
    icon: Globe2,
    title: "An established international buyer ecosystem",
    desc: "Bilingual professional services, global transportation links, and long-established international communities support cross-border purchasers.",
  },
  {
    category: "connectivity",
    icon: Plane,
    title: "Regional and international connectivity",
    desc: "International air service, major highways, seaports, and intercity rail connect South Florida with domestic and overseas markets.",
  },
  {
    category: "connectivity",
    icon: Waves,
    title: "Waterfront and coastal property choices",
    desc: "Oceanfront, bayfront, riverfront, and boating communities create distinct property types with different insurance, maintenance, and ownership considerations.",
  },
  {
    category: "connectivity",
    icon: Sun,
    title: "A subtropical, year-round market",
    desc: "South Florida's climate supports permanent residents, seasonal owners, and international buyers across the calendar.",
  },
  {
    category: "lifestyle",
    icon: GraduationCap,
    title: "Schools and university access",
    desc: "Public, private, and higher-education options shape neighborhood selection for families and long-term relocations.",
  },
  {
    category: "lifestyle",
    icon: HeartPulse,
    title: "Healthcare and quality-of-life infrastructure",
    desc: "Major hospital systems, outdoor living, and year-round recreation are practical considerations for relocations and second-home purchases.",
  },
  {
    category: "lifestyle",
    icon: Trophy,
    title: "Culture, dining, and professional sports",
    desc: "Arts, culinary districts, major events, and professional sports give buyers a wide range of urban and lifestyle environments.",
  },
] as const;

const UNDERWRITING_PILLARS = [
  {
    id: "underwrite",
    label: "Property underwriting",
    title: "Comps, HOA reserves, and insurability",
    summary: "Every target residence is evaluated against closed MLS comparables, condo reserve studies, roof mitigation, and flood parameters before drafting an offer.",
    bullets: [
      "Closed-sale price-per-sq-ft verification",
      "Condo milestone and reserve budget review",
      "Roof age, impact glass, and insurance context",
    ],
  },
  {
    id: "network",
    label: "Brokerage reach",
    title: "Statewide agent-to-agent coordination",
    summary: `Backed by ${CONTACT.stats.urgAgents} licensed agents across the ${CONTACT.stats.urgOfficeNetwork} (19 Florida office locations) for direct listing-agent intelligence.`,
    bullets: [
      `${CONTACT.stats.urgAgents} agents · 19 Florida office locations`,
      "Direct listing-agent relationship coordination",
      "Tri-county coverage: Miami-Dade, Broward, Palm Beach",
    ],
  },
  {
    id: "execution",
    label: "Contract defense",
    title: "Bilingual negotiation through closing",
    summary: "Twenty-five years structuring contingencies, inspection remedies, appraisal defenses, and remote international closings in English and Spanish.",
    bullets: [
      "Inspection and appraisal contingency defense",
      "Bilingual English / Spanish transaction desk",
      "Title, lender, and escrow milestone tracking",
    ],
  },
] as const;

const BUYER_FAQS = [
  {
    q: "Do I need a buyer's agent in South Florida?",
    a: "A buyer's agent provides professional property search, negotiation support, market analysis, and closing coordination. Carlos works through United Realty Group's brokerage framework and applicable MLS, platform, legal, and compliance requirements.",
  },
  {
    q: "What does United Realty Group's size mean for me as a buyer?",
    a: "United Realty Group has 3,500+ agents across the Florida office network. For a buyer, that supports local coordination and buyer-agent cooperation across South Florida, subject to brokerage, platform, and compliance requirements.",
  },
  {
    q: "Can I buy a home in South Florida from abroad?",
    a: "Yes. We specialize in serving international buyers, particularly from Spain and Latin America. Bilingual English/Spanish representation, foreign-national financing introductions, and remote transaction management are available.",
  },
  {
    q: "What is the buying process in Miami?",
    a: "The process includes buyer consultation, professional property search, offer submission, inspection, financing coordination, title review, and closing. Timing depends on the contract, financing, property, and parties involved.",
  },
] as const;

export default function BuyersPage() {
  const [activePillar, setActivePillar] = useState(0);
  const [driverCategory, setDriverCategory] = useState<"wealth" | "connectivity" | "lifestyle">("wealth");

  const currentPillar = UNDERWRITING_PILLARS[activePillar];

  return (
    <>
      <Helmet>
        <title>Buy in South Florida · 25 Years + a 3,500-Agent Network</title>
        <meta
          name="description"
          content="Buyer representation across South Florida — 25 years, backed by United Realty Group's 3,500+ agents across the Florida office network. FL SL705771."
        />
        <link rel="canonical" href="https://homesprofessional.com/buy" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/buy" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/buy" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/comprar" />
        <meta
          property="og:title"
          content="Buy in South Florida | 25 Years + 3,500+ Agents Behind Every Purchase | Carlos Uzcategui"
        />
        <meta
          property="og:description"
          content="Buyer representation across Miami-Dade, Broward, and Palm Beach — backed by United Realty Group: 3,500+ agents; Florida office network. Bilingual English/Spanish. FL SL705771."
        />
        <meta property="og:url" content="https://homesprofessional.com/buy" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Buy in South Florida | 25 Years + 3,500+ Agents Behind Every Purchase"
        />
        <meta
          name="twitter:description"
          content="Professional MLS search, negotiation, and closing coordination across Miami-Dade, Broward, and Palm Beach through United Realty Group."
        />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>

      <JsonLd
        id="buyers-service"
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "South Florida Buyer Representation",
          provider: { "@id": "https://homesprofessional.com/#agent" },
          serviceType: "Real Estate Buyer Representation",
          description:
            "Buyer representation including professional MLS search, neighborhood analysis, offer strategy, and closing coordination across Miami-Dade, Broward, and Palm Beach counties — backed by United Realty Group's 3,500+ agents across the Florida office network.",
          areaServed: "South Florida",
          url: "https://homesprofessional.com/buy",
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            description: "Free buyer consultation — no commitment required.",
          },
        }}
      />

      <JsonLd
        id="buyers-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: BUYER_FAQS.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />

      <JsonLd
        id="buyers-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://homesprofessional.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Buy in South Florida",
              item: "https://homesprofessional.com/buy",
            },
          ],
        }}
      />

      <main id="main-content" className="min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />

        {/* Section 1: Sunlit Architectural Buyer Hero */}
        <section className="advisory-hero" aria-labelledby="buyer-hero-heading">
          <img
            src="/images/buyers-architecture.webp"
            alt=""
            aria-hidden="true"
            width={1600}
            height={1067}
            fetchPriority="high"
            decoding="async"
            className="advisory-hero-backdrop"
          />
          <div className="advisory-hero-inner advisory-hero-inner--single">
            <div>
              <h1 id="buyer-hero-heading">
                Every South Florida MLS listing, with one team negotiating for you.
              </h1>
              <p className="advisory-summary">
                Twenty-five years guiding buyers across Miami-Dade, Broward, and Palm Beach with {CONTACT.stats.urgAgents} United Realty Group agents in {CONTACT.stats.urgFloridaOfficeCount} Florida office locations.
              </p>
              <div className="advisory-actions">
                <a
                  href="#buyer-mandate"
                  className="editorial-btn-primary"
                  onClick={() =>
                    trackMicroConversion("hp_cta_click", {
                      type: "buyer_consultation",
                      location: "buyers_hero",
                    })
                  }
                >
                  Request a Private Buyer Consultation
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="advisory-note">
                Florida licensed since 2001 · SL705771 · United Realty Group · English / Spanish
              </p>
            </div>
          </div>
        </section>

        {/* Primary Live Bridge IDX Search Browser */}
        <ListingsBrowser
          compact
          heading="Search Live Miami & South Florida MLS Inventory"
          subtitle="Filter active and pending residences across Weston, Coral Gables, Brickell, Fort Lauderdale, Aventura, and Boca Raton."
        />

        {/* Section 2: Six-Stage Acquisition Mandate */}
        <FloridaBuyerJourney />

        {/* MIAMI REALTORS® + RWorld Video Hub */}
        <RealtorAssociationVideoHub variant="buyers" />

        {/* Section 3: Sunlit Interactive Buyer Underwriting & Specialized Desks */}
        <section className="border-t border-stone-rule bg-alabaster py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="editorial-section-title">
                  One advisor negotiates for you. {CONTACT.stats.urgAgents} stand behind him.
                </h2>
                <p className="mt-4 editorial-body">
                  Every acquisition begins with comparable sales verification, reserve and insurance underwriting, and disciplined contract structure.
                </p>

                <div
                  role="tablist"
                  aria-label="Buyer representation pillars"
                  className="editorial-tab-rail mt-7"
                >
                  {UNDERWRITING_PILLARS.map((pillar, idx) => (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={activePillar === idx}
                      onClick={() => setActivePillar(idx)}
                      className="editorial-tab"
                    >
                      {pillar.label}
                    </button>
                  ))}
                </div>

                <div className="mt-5 rounded-md border border-stone-rule bg-limestone p-6 md:p-7">
                  <h3 className="font-serif text-2xl text-ink">{currentPillar.title}</h3>
                  <p className="mt-3 editorial-body">
                    {currentPillar.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-stone-rule pt-5">
                    {currentPillar.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 font-sans text-base text-ink">
                        <Check size={16} className="mt-1 shrink-0 text-bronze" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Tilt3D maxTilt={3.5}>
                  <figure className="overflow-hidden rounded-md border border-stone-rule bg-limestone shadow-[0_18px_44px_rgba(18,27,40,0.08)]">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="/images/carlos-waterfront-editorial-20261012.jpg"
                        alt="Carlos Uzcategui conducting a local property review on the Miami waterfront"
                        width={1920}
                        height={1081}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-[center_42%]"
                      />
                    </div>
                    <figcaption className="border-t border-stone-rule bg-alabaster px-6 py-5">
                      <p className="font-serif text-lg text-ink">
                        25 Years of South Florida Acquisition &amp; Contract Negotiation
                      </p>
                      <p className="mt-1.5 editorial-meta">
                        {CONTACT.licenseDisplay} · United Realty Group · {CONTACT.stats.urgAgents} Agents · 19 Florida Office Locations
                      </p>
                    </figcaption>
                  </figure>
                </Tilt3D>
              </div>
            </div>

            {/* Specialized Buyer Advisory Desks */}
            <div className="mt-16 border-t border-stone-rule pt-14">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <h2 className="editorial-section-title">
                  New developments, cross-border, and local programs
                </h2>
                <a
                  href="/listings"
                  className="font-sans text-sm font-semibold text-bronze underline underline-offset-4 transition-colors duration-200 hover:text-ink"
                >
                  Browse active MLS opportunities →
                </a>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="editorial-surface editorial-surface-interactive flex flex-col justify-between rounded-md p-6">
                  <div>
                    <Building2 size={20} className="text-bronze" aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-xl text-ink">
                      South Florida New Developments
                    </h3>
                    <p className="mt-2.5 font-sans text-base leading-relaxed text-ink-muted">
                      Independent buyer representation on developer contracts, staged deposit schedules, and delivery timelines.
                    </p>
                  </div>
                  <a
                    href="/new-construction"
                    className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-bronze transition-colors duration-200 hover:text-ink"
                  >
                    Open pre-construction feed <ArrowRight size={14} />
                  </a>
                </div>

                <div className="editorial-surface editorial-surface-interactive flex flex-col justify-between rounded-md p-6">
                  <div>
                    <Globe2 size={20} className="text-bronze" aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-xl text-ink">
                      International &amp; Spain Introductions
                    </h3>
                    <p className="mt-2.5 font-sans text-base leading-relaxed text-ink-muted">
                      Bilingual acquisition support in Florida plus formal introductions to GILMAR Consulting Inmobiliario in Spain.
                    </p>
                  </div>
                  <a
                    href="#gilmar-global-desk"
                    className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-bronze transition-colors duration-200 hover:text-ink"
                  >
                    Explore GILMAR portfolio <ArrowRight size={14} />
                  </a>
                </div>

                <div className="editorial-surface editorial-surface-interactive flex flex-col justify-between rounded-md p-6">
                  <div>
                    <Home size={20} className="text-bronze" aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-xl text-ink">
                      Weston Purchase Assistance Guide
                    </h3>
                    <p className="mt-2.5 font-sans text-base leading-relaxed text-ink-muted">
                      City of Weston program guide (up to $120,000 for eligible primary-residence buyers, subject to municipal rules).
                    </p>
                  </div>
                  <a
                    href="/journal/weston-homebuyer-purchase-assistance-2026"
                    className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-bronze transition-colors duration-200 hover:text-ink"
                  >
                    Read Weston housing guide <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* United Realty Group Corporate HQ, 19 FL Office Locations & Affiliated Lending / Title Partners */}
        <UrgCorporateShowcase variant="buyers" />

        {/* GILMAR × United Realty Group Spain Acquisition Desk */}
        <SpainPartnerPortal variant="buyers" />

        {/* Section 4: Sunlit 3-Lens Regional Fundamentals Explorer */}
        <section className="border-t border-stone-rule bg-travertine py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end mb-10">
              <div className="max-w-xl">
                <h2 className="editorial-section-title">
                  Why buyers keep choosing South Florida
                </h2>
              </div>

              <div className="editorial-tab-rail" role="tablist" aria-label="South Florida demand drivers">
                {[
                  { id: "wealth", label: "Tax & business" },
                  { id: "connectivity", label: "Global & coastal" },
                  { id: "lifestyle", label: "Schools & lifestyle" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={driverCategory === tab.id}
                    onClick={() => setDriverCategory(tab.id as "wealth" | "connectivity" | "lifestyle")}
                    className="editorial-tab"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {WHY_FLORIDA.map((r) => {
                const visible = r.category === driverCategory;
                return (
                  <div key={r.title} hidden={!visible}>
                    <div className="editorial-surface editorial-surface-interactive h-full rounded-md p-6">
                      <r.icon size={20} className="text-bronze" aria-hidden="true" />
                      <h3 className="mt-4 font-serif text-xl leading-snug text-ink">{r.title}</h3>
                      <p className="mt-2.5 font-sans text-base leading-relaxed text-ink-muted">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 editorial-meta">
              Source: Miami and South Florida REALTORS®, &ldquo;Top 20 Reasons to Buy &amp; Live in Miami&rdquo; (MiamiRealtors.com).
            </p>
          </div>
        </section>

        {/* Section 5: Confidential Buyer Mandate Form & Buyer FAQ */}
        <section id="buyer-mandate" className="scroll-mt-24 border-t border-stone-rule bg-limestone py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-10 text-center">
              <h2 className="editorial-section-title">
                Define your South Florida acquisition brief
              </h2>
              <p className="mx-auto mt-3 editorial-body text-center">
                Share your target neighborhoods, budget, and timeline. Our team reviews every mandate from the Weston office.
              </p>
            </div>

            <div className="rounded-lg border border-stone-rule bg-white p-2 shadow-[0_18px_44px_rgba(18,27,40,0.06)]">
              <BuyerMandateForm />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 font-sans text-sm text-ink-muted">
              <BadgeCheck size={15} className="text-bronze shrink-0" />
              <span>Confidential · {CONTACT.licenseDisplay} · United Realty Group · Equal Housing Opportunity</span>
            </div>

            {/* Visible Buyer FAQ Accordion */}
            <div className="mt-16 border-t border-stone-rule pt-14">
              <div className="text-center">
                <h2 className="editorial-section-title">
                  Common questions about buying in South Florida
                </h2>
              </div>

              <div className="mt-8 rounded-md border border-stone-rule bg-white px-6 py-2 md:px-10">
                <FaqAccordion faqs={BUYER_FAQS} tone="light" defaultOpen={0} />
              </div>
            </div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
