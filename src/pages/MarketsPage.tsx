import { trackMicroConversion } from "../lib/analytics";
import { CountyExplorer } from "../components/CountyExplorer";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChevronRight,
  Globe,
  GraduationCap,
  Landmark,
  MapPin,
  Palmtree,
  Plane,
  TrendingUp,
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { Testimonials } from "../components/Testimonials";
import { FaqAccordion } from "../components/FaqAccordion";
import { CountUp } from "../components/CountUp";
import { UrgCorporateShowcase } from "../components/UrgCorporateShowcase";
import { ASSOCIATION_STATS, CONTACT, URG_CITIES } from "../constants";

const SUBMARKET_GALLERY = [
  {
    id: "brickell",
    name: "Miami & Brickell",
    county: "Miami-Dade County",
    image: "/images/sellers-architecture.webp",
    alt: "Sunlit Miami bayfront residence and skyline across Biscayne Bay",
    summary: "Waterfront condominiums, financial-district towers, and international gateway demand across Brickell, Coconut Grove, and Miami Beach.",
    href: "/sell-brickell",
  },
  {
    id: "fort-lauderdale",
    name: "Fort Lauderdale",
    county: "Broward County",
    image: "/images/sellers-waterfront-20260904.webp",
    alt: "Sunlit Fort Lauderdale deepwater canal residence with modern pool terrace",
    summary: "Deepwater yachting estates, Las Olas Isles, and coastal residences where seawall condition, roof age, and insurability anchor buyer underwriting.",
    href: "/sell-fort-lauderdale",
  },
  {
    id: "coral-gables",
    name: "Coral Gables",
    county: "Miami-Dade County",
    image: "/images/buyers-architecture.webp",
    alt: "Sunlit South Florida architectural living room overlooking waterfront palms",
    summary: "Established single-family estate corridors, historic Mediterranean architecture, and private school proximity driving disciplined resale demand.",
    href: "/sell-coral-gables",
  },
  {
    id: "weston",
    name: "Weston",
    county: "Broward County",
    image: "/images/urg-corporate-hq-aerial.jpg",
    alt: "Sunlit South Florida lakefront office and western Broward residential corridor",
    summary: "Gated single-family communities, A-rated public schools, and Homestead portability transitions coordinated from our Weston advisory office.",
    href: "/sell-weston",
  },
] as const;

const MIAMI_DADE = URG_CITIES.filter((c) => c.region === "Miami-Dade County").map((c) => c.city);
const BROWARD = URG_CITIES.filter((c) => c.region === "Broward County").map((c) => c.city);
const PALM_BEACH = URG_CITIES.filter((c) => c.region === "Palm Beach County").map((c) => c.city);

const MEMBER_COUNT = ASSOCIATION_STATS.memberCount.toLocaleString("en-US");
const GLOBAL_PORTALS = `${ASSOCIATION_STATS.globalWebsites}+`;
const US_MLS = `${ASSOCIATION_STATS.usMls}+`;
const INTERNATIONAL_AGREEMENTS = `${ASSOCIATION_STATS.internationalAgreements}+`;
const MLS_DATA_EXCHANGES = String(ASSOCIATION_STATS.mlsDataExchanges);

const COUNTIES = [
  {
    name: "Miami-Dade County",
    stat: `${MIAMI_DADE.length} cities covered`,
    tagline: "Urban core, international gateway, waterfront condominiums, and single-family estates.",
    character:
      "Urban core and international gateway. Brickell, Coral Gables, Aventura, Doral, Miami Beach, and Coconut Grove form the primary entry point for domestic and international capital into South Florida—combining waterfront condominiums and established single-family estates.",
    highlights: [
      "Condominium underwriting: reserve studies, milestone inspections & floor height",
      "Single-family corridors (Coral Gables, Pinecrest, Doral): school districts & lot scale",
      "High cooperation velocity across 93,000 association member agents",
    ],
    featuredLinks: [
      { label: "Coral Gables", href: "/sell-coral-gables" },
      { label: "Brickell", href: "/sell-brickell" },
      { label: "Doral", href: "/sell-doral" },
      { label: "Aventura", href: "/sell-aventura" },
      { label: "Downtown Miami", href: "/sell-downtown-miami" },
      { label: "Miami", href: "/sell-miami" },
      { label: "Kendall", href: "/sell-kendall" },
      { label: "North Miami", href: "/sell-north-miami" },
    ],
    cities: MIAMI_DADE,
  },
  {
    name: "Broward County",
    stat: `${BROWARD.length} cities covered`,
    tagline: "Executive gated family communities, Homestead portability, and deepwater yachting estates.",
    character:
      "Domestic relocation, executive family communities, and deepwater coastal estates. Weston, Plantation, Coral Springs, and Pembroke Pines anchor the western single-family corridor with A-rated public and private schools, while Fort Lauderdale, Pompano Beach, and Hallandale Beach lead the coastal waterfront segment.",
    highlights: [
      "Master-planned communities (Weston, Plantation) for relocating families & executives",
      "Homestead portability & post-occupancy transition levers for move-up sellers",
      "Deepwater dockage, ocean access & roof/seawall insurability in Fort Lauderdale",
    ],
    featuredLinks: [
      { label: "Weston", href: "/sell-weston" },
      { label: "Fort Lauderdale", href: "/sell-fort-lauderdale" },
      { label: "Plantation", href: "/sell-plantation" },
      { label: "Coral Springs", href: "/sell-coral-springs" },
      { label: "Pembroke Pines", href: "/sell-pembroke-pines" },
      { label: "Sunrise", href: "/sell-sunrise" },
      { label: "Pompano Beach", href: "/sell-pompano-beach" },
      { label: "Hallandale Beach", href: "/sell-hallandale-beach" },
    ],
    cities: BROWARD,
  },
  {
    name: "Palm Beach County",
    stat: `${PALM_BEACH.length} cities covered`,
    tagline: "Northeast wealth migration, private golf-club communities, and coastal luxury.",
    character:
      "Financial-sector migration, golf-club communities, and coastal luxury. Boca Raton, Delray Beach, and West Palm Beach draw Northeast and Midwest wealth migration alongside seasonal and full-time buyers at the $1.5M+ tier.",
    highlights: [
      "Strong Northeast & West Coast tax-migration demand across Boca Raton & Delray Beach",
      "Club equity rules, HOA capital contributions & impact-glass underwriting",
      "Integrated tri-county MLS exposure connecting Broward and Miami-Dade buyer agents",
    ],
    featuredLinks: [
      { label: "Boca Raton Seller Guide", href: "/journal/selling-boca-raton-home-2026" },
      { label: "Seller Net Proceeds Guide", href: "/journal/seller-closing-costs-south-florida-2026" },
      { label: "Post-Occupancy Guide", href: "/journal/post-occupancy-agreement-south-florida-2026" },
      { label: "Downsizing Playbook", href: "/journal/downsizing-lower-housing-costs-south-florida-homestead-playbook-2026" },
      { label: "Market-by-Market Guide", href: "/journal/south-florida-market-by-market-what-buyers-verify-2026" },
      { label: "Request Palm Beach CMA", href: "/home-value" },
      { label: "Live Market Statistics", href: "/market-data" },
      { label: "Private Seller Consultation", href: "/contact?intent=seller&market=palm-beach" },
    ],
    cities: PALM_BEACH,
  },
];

// Geographic North-to-South order (2 = Palm Beach, 1 = Broward, 0 = Miami-Dade)
const NORTH_TO_SOUTH_COUNTY_INDICES = [2, 1, 0] as const;

const SOUTH_FL_DRIVERS = [
  {
    icon: Landmark,
    label: "01 · Tax Structure",
    title: "No state income tax",
    body: "Florida's absence of personal state income tax provides a permanent structural pull for relocating executives, business owners, and high-earning households from the Northeast, Midwest, and California.",
  },
  {
    icon: Plane,
    label: "02 · Global Gateway",
    title: "The U.S. gateway to the Americas & Europe",
    body: "Miami International Airport, Fort Lauderdale-Hollywood International, and PortMiami make South Florida a primary landing point for international capital.",
  },
  {
    icon: Building2,
    label: "03 · Corporate Hub",
    title: "Financial & corporate expansion",
    body: "Asset managers, family offices, private-equity firms, and legal practices have established permanent South Florida offices across Brickell, Coral Gables, Fort Lauderdale, and West Palm Beach.",
  },
  {
    icon: GraduationCap,
    label: "04 · School Corridors",
    title: "Established school & family corridors",
    body: "Weston, Pinecrest, Coral Gables, Parkland, and Boca Raton anchor sustained domestic family demand independent of seasonal resort cycles.",
  },
  {
    icon: Palmtree,
    label: "05 · Coastal Liquidity",
    title: "Year-round coastal & boating liquidity",
    body: "Oceanfront condominiums, deepwater yachting estates, and club communities keep South Florida liquid across primary, secondary, and relocation buyer segments.",
  },
  {
    icon: TrendingUp,
    label: "06 · Agent Network",
    title: "Cooperating buyer-agent ecosystem",
    body: "Nearly 9 of 10 residential transactions close through cooperating buyer agents (NAR 2025 Profile of Home Buyers and Sellers), making accurate pricing, reverse prospecting, and agent-to-agent negotiation decisive.",
  },
];

const INTL_MARKETS = [
  {
    id: "latam",
    region: "Latin America",
    tag: "Primary Cross-Border Corridor",
    hubs: "Colombia · Venezuela · Argentina · Brazil · Mexico · Chile · Peru · Panama",
    note: "Colombia, Venezuela, Argentina, Brazil, Mexico, Chile, Peru, and Panama represent the deepest historical cross-border buyer and seller corridor into Miami-Dade and Broward.",
  },
  {
    id: "spain",
    region: "Spain & Portugal",
    tag: "Bilateral Spain–Miami Desk",
    hubs: "Madrid · Marbella · Costa del Sol · Barcelona · Ibiza · Lisbon",
    note: "Madrid, Marbella, Costa del Sol, Barcelona, and Lisbon—connected through our Bilateral Spain-Miami Desk where Carlos serves as the Florida-licensed principal of record alongside local Spanish agencies.",
  },
  {
    id: "europe",
    region: "United Kingdom, Europe & Canada",
    tag: "437+ International Agreements",
    hubs: "London · Paris · Frankfurt · Zürich · Toronto · Montreal",
    note: "London, Paris, Frankfurt, Zürich, Toronto, and Montreal—supported by international bilateral REALTOR® agreements and multilingual portal syndication.",
  },
  {
    id: "domestic",
    region: "Domestic U.S. Wealth Corridors",
    tag: "260+ U.S. MLSs via RPR",
    hubs: "New York · New Jersey · Connecticut · Massachusetts · Illinois · California",
    note: "New York, New Jersey, Connecticut, Massachusetts, Illinois, and California—reached via 260+ U.S. MLSs syndicated through RPR and 11 direct North American data exchanges.",
  },
];

const MARKETS_FAQS = [
  {
    q: "What counties does Carlos Uzcategui serve in South Florida?",
    a: `Carlos serves Miami-Dade, Broward, and Palm Beach counties through Florida License SL705771, United Realty Group, and ${ASSOCIATION_STATS.associationName} listing-distribution infrastructure.`,
  },
  {
    q: "Does Carlos sell real estate in Spain?",
    a: "Carlos is licensed exclusively in Florida (SL705771). Where applicable, he acts as the Florida licensed principal of record for Miami Global Listing Desk activation while affiliated local Spanish agencies handle local buyer qualification, showings, and negotiation.",
  },
  {
    q: "Which cities in South Florida does United Realty Group cover?",
    a: `United Realty Group covers ${URG_CITIES.length} cities across three counties: Miami-Dade (including Miami, Coral Gables, North Miami, Aventura, Miami Beach, Doral, and Hialeah), Broward (including Weston, Plantation, Fort Lauderdale, Coral Springs, and Pembroke Pines), and Palm Beach (including Boca Raton, Delray Beach, and West Palm Beach).`,
  },
  {
    q: "What is United Realty Group's South Florida footprint?",
    a: `United Realty Group has ${ASSOCIATION_STATS.urgAgents} licensed agents and a ${ASSOCIATION_STATS.urgOfficeNetwork}. Carlos works from the official Weston branch as a REALTOR® and Florida real estate licensee SL705771.`,
  },
  {
    q: "How does the Miami MLS reach international buyers?",
    a: `${ASSOCIATION_STATS.associationName} is the world's largest local REALTOR® association with ${MEMBER_COUNT} member agents. Eligible listings may be distributed to ${GLOBAL_PORTALS} global portals in ${ASSOCIATION_STATS.languages} languages, syndicated through ${US_MLS} U.S. MLSs via RPR, supported by ${INTERNATIONAL_AGREEMENTS} signed international agreements and ${MLS_DATA_EXCHANGES} MLS data exchanges. Carlos represents South Florida sellers through United Realty Group, with ${ASSOCIATION_STATS.urgAgents} agents and a ${ASSOCIATION_STATS.urgOfficeNetwork}. Any activation is subject to brokerage, platform, MLS, legal, and compliance requirements.`,
  },
] as const;

export default function MarketsPage() {
  const [activeCounty, setActiveCounty] = useState(0);
  const [activeSubmarket, setActiveSubmarket] = useState(0);
  const [activeDriver, setActiveDriver] = useState(0);
  const [activeCorridor, setActiveCorridor] = useState(0);

  const currentSubmarket = SUBMARKET_GALLERY[activeSubmarket];
  const currentDriver = SOUTH_FL_DRIVERS[activeDriver];
  const DriverIcon = currentDriver.icon;
  const currentCorridor = INTL_MARKETS[activeCorridor];

  return (
    <>
      <Helmet>
        <title>South Florida Seller Market Strategy | Carlos Uzcategui</title>
        <meta
          name="description"
          content="South Florida seller market strategy across Miami-Dade, Broward, and Palm Beach. Find your submarket, then get a valuation built on its recent sales."
        />
        <link rel="canonical" href="https://homesprofessional.com/markets" />
        <meta
          property="og:title"
          content="Markets Served: South Florida & Bilateral Global Desk | HomesProfessional.com"
        />
        <meta
          property="og:description"
          content="South Florida listing distribution and selected international activation through Carlos Uzcategui, REALTOR® and Florida real estate licensee SL705771, United Realty Group, and Miami Global Listing Desk."
        />
        <meta property="og:url" content="https://homesprofessional.com/markets" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Markets Served: South Florida & Bilateral Global Desk | HomesProfessional.com"
        />
        <meta
          name="twitter:description"
          content="Seller distribution positioning across South Florida, Spain, and international referral channels through Miami Global Listing Desk."
        />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>

      <JsonLd
        id="markets-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://homesprofessional.com/" },
            {
              "@type": "ListItem",
              position: 2,
              name: "Markets",
              item: "https://homesprofessional.com/markets",
            },
          ],
        }}
      />

      <JsonLd
        id="markets-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: MARKETS_FAQS.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />

      <main id="main-content" className="min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />

        {/* Section 1: Sunlit Regional Intelligence Hero + Light County Explorer */}
        <section className="advisory-hero" aria-labelledby="markets-hero-heading">
          <img
            src="/images/sellers-architecture.webp"
            alt=""
            aria-hidden="true"
            width={1920}
            height={1280}
            fetchPriority="high"
            decoding="async"
            className="advisory-hero-backdrop"
          />
          <div className="advisory-hero-inner">
            <div>
              <h1 id="markets-hero-heading">
                Know your South Florida market before you set your price.
              </h1>
              <p className="advisory-summary">
                Three counties and distinct submarkets. Select your corridor, then review a valuation grounded in recent closed sales.
              </p>
              <div className="advisory-actions">
                <a
                  href="/home-value"
                  className="editorial-btn-primary"
                  onClick={() =>
                    trackMicroConversion("hp_cta_click", {
                      type: "property_market_review",
                      location: "markets_hero",
                    })
                  }
                >
                  Get My Home&apos;s Market Value
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="advisory-note">
                {CONTACT.licenseDisplay} · United Realty Group · 25 Years South Florida Experience
              </p>
            </div>
            <CountyExplorer selected={activeCounty} onSelect={setActiveCounty} />
          </div>
        </section>

        {/* Section 1B: Interactive Submarket Photography Showcase */}
        <section className="border-t border-stone-rule bg-alabaster py-16 md:py-24" aria-labelledby="submarket-gallery-heading">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
              <div>
                <h2 id="submarket-gallery-heading" className="editorial-section-title">
                  Distinct South Florida corridors
                </h2>
                <p className="mt-3 editorial-body">
                  Select a core submarket to inspect buyer underwriting priorities and dedicated seller data.
                </p>
              </div>
              <div className="editorial-tab-rail" role="tablist" aria-label="Core South Florida submarkets">
                {SUBMARKET_GALLERY.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSubmarket === idx}
                    onClick={() => setActiveSubmarket(idx)}
                    className="editorial-tab"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="aspect-[16/10] overflow-hidden rounded-lg border border-stone-rule bg-travertine shadow-[0_18px_44px_rgba(18,27,40,0.06)]">
                  <img
                    src={currentSubmarket.image}
                    alt={currentSubmarket.alt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-opacity duration-200"
                  />
                </div>
              </div>
              <div className="lg:col-span-5">
                <p className="font-sans text-sm font-semibold text-bronze">{currentSubmarket.county}</p>
                <h3 className="mt-2 font-serif text-3xl text-ink">{currentSubmarket.name}</h3>
                <p className="mt-3 editorial-body">{currentSubmarket.summary}</p>
                <a
                  href={currentSubmarket.href}
                  className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-bronze underline underline-offset-4 transition-colors duration-200 hover:text-ink"
                >
                  Open {currentSubmarket.name} seller guide <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Tri-County Submarket Intelligence */}
        <section id="county-intelligence" className="scroll-mt-24 border-t border-stone-rule bg-limestone py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <h2 className="editorial-section-title">
                  Three counties, one integrated MLS
                </h2>
                <p className="mt-3 editorial-body">
                  Compare county-level buyer profiles, HOA and insurability factors, and dedicated municipal seller guides.
                </p>
              </div>
              <a
                href="/market-data"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-bronze underline underline-offset-4 transition-colors duration-200 hover:text-ink"
              >
                View live MLS market statistics
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="editorial-tab-rail" role="tablist" aria-label="South Florida counties">
              {NORTH_TO_SOUTH_COUNTY_INDICES.map((countyIdx) => {
                const county = COUNTIES[countyIdx];
                return (
                  <button
                    key={county.name}
                    type="button"
                    role="tab"
                    aria-selected={activeCounty === countyIdx}
                    onClick={() => setActiveCounty(countyIdx)}
                    className="editorial-tab"
                  >
                    {county.name} ({county.cities.length})
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-lg border border-stone-rule bg-alabaster p-6 shadow-[0_18px_44px_rgba(18,27,40,0.05)] md:p-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2 text-bronze">
                    <MapPin size={15} className="shrink-0" />
                    <span className="font-sans text-sm font-semibold">
                      {COUNTIES[activeCounty].stat}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl text-ink md:text-3xl">
                    {COUNTIES[activeCounty].name}
                  </h3>
                  <p className="mt-2 editorial-body">
                    {COUNTIES[activeCounty].tagline}
                  </p>
                  <p className="sr-only">{COUNTIES[activeCounty].character}</p>

                  <ul className="mt-5 space-y-3 border-t border-stone-rule pt-5">
                    {COUNTIES[activeCounty].highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-sans text-base text-ink">
                        <BadgeCheck size={16} className="mt-1 shrink-0 text-bronze" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-stone-rule bg-limestone p-6 lg:col-span-5">
                  <p className="font-sans text-sm font-semibold text-ink">
                    Dedicated submarket seller guides
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {COUNTIES[activeCounty].featuredLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1.5 rounded border border-stone-rule bg-alabaster px-3 py-2 font-sans text-sm font-medium text-ink transition-colors duration-200 hover:border-bronze hover:text-bronze"
                      >
                        {link.label}
                        <ArrowRight size={13} className="text-bronze" />
                      </a>
                    ))}
                  </div>

                  <details className="mt-5 border-t border-stone-rule pt-4">
                    <summary className="cursor-pointer font-sans text-sm font-medium text-ink-muted hover:text-ink">
                      All {COUNTIES[activeCounty].name} municipalities served ({COUNTIES[activeCounty].cities.length})
                    </summary>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                      {COUNTIES[activeCounty].cities.join(" · ")}
                    </p>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Sunlit Brokerage Scale & Demand Drivers */}
        <section className="border-t border-stone-rule bg-travertine py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 border-b border-stone-rule pb-14 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="editorial-section-title">
                  Local execution across 19 Florida office locations
                </h2>
                <p className="mt-3 editorial-body">
                  Nearly 9 of 10 residential transactions close through cooperating buyer agents (NAR 2025 Profile of Home Buyers and Sellers). Carlos pairs submarket pricing with MLS reverse prospecting through United Realty Group.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { value: CONTACT.stats.urgAgents, label: "URG Florida agents" },
                    { value: "19", label: "Florida office locations" },
                    { value: MEMBER_COUNT, label: "Association members" },
                    { value: US_MLS, label: "U.S. MLSs via RPR" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-md border border-stone-rule bg-alabaster p-4">
                      <p className="font-serif text-2xl text-ink tabular-nums">
                        <CountUp value={s.value} />
                      </p>
                      <p className="mt-1 font-sans text-sm text-ink-muted">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-lg border border-stone-rule bg-alabaster shadow-[0_18px_44px_rgba(18,27,40,0.06)]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src="/images/urg-corporate-hq-aerial.jpg"
                      alt="United Realty Group Plantation headquarters aerial view"
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-stone-rule px-5 py-4">
                    <p className="font-serif text-base text-ink">
                      United Realty Group · Plantation HQ &amp; Weston Office
                    </p>
                    <p className="mt-1 editorial-meta">
                      {CONTACT.stats.urgAgents} Agents · 19 Florida Office Locations · {CONTACT.licenseDisplay}
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Interactive 6-Driver Explorer on Light Surface */}
            <div className="pt-14">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end mb-6">
                <h2 className="editorial-section-title">
                  Why capital and households keep moving to South Florida
                </h2>
              </div>

              <div className="editorial-tab-rail" role="tablist" aria-label="Demand fundamentals">
                {SOUTH_FL_DRIVERS.map((d, idx) => (
                  <button
                    key={d.title}
                    type="button"
                    role="tab"
                    aria-selected={activeDriver === idx}
                    onClick={() => setActiveDriver(idx)}
                    className="editorial-tab"
                  >
                    {d.title}
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-md border border-stone-rule bg-alabaster p-6 md:p-7">
                <div className="flex items-center gap-3">
                  <DriverIcon size={20} className="text-bronze shrink-0" />
                  <h3 className="font-serif text-2xl text-ink">{currentDriver.title}</h3>
                </div>
                <p className="mt-3 editorial-body">
                  {currentDriver.body}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* United Realty Group Corporate HQ, 19 Florida Office Locations & Partners */}
        <UrgCorporateShowcase variant="markets" />

        {/* Section 4: Cross-Border Corridors & Bilateral Spain-Miami Desk */}
        <section className="border-t border-stone-rule bg-alabaster py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <h2 className="editorial-section-title">
                    Domestic and international corridors driving South Florida demand
                  </h2>
                  <p className="mt-3 editorial-body">
                    {ASSOCIATION_STATS.associationName} maintains {INTERNATIONAL_AGREEMENTS} bilateral international agreements and syndicates eligible listings across {US_MLS} U.S. MLSs via RPR.
                  </p>

                  <div className="editorial-tab-rail mt-6" role="tablist" aria-label="Feeder corridors">
                    {INTL_MARKETS.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        role="tab"
                        aria-selected={activeCorridor === idx}
                        onClick={() => setActiveCorridor(idx)}
                        className="editorial-tab"
                      >
                        {m.region}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 rounded-md border border-stone-rule bg-limestone p-6">
                    <p className="font-sans text-sm font-semibold text-bronze">
                      {currentCorridor.hubs}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-ink">{currentCorridor.region}</h3>
                    <p className="mt-2.5 editorial-body">
                      {currentCorridor.note}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-stone-rule bg-limestone p-7 md:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-bronze">
                    <Globe size={18} />
                    <span className="font-sans text-sm font-semibold">
                      Bilateral Spain · Miami Desk
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl leading-snug text-ink">
                    Spain and international property positioning on the Miami MLS
                  </h3>
                  <p className="mt-3 font-sans text-base leading-relaxed text-ink-muted">
                    Carlos is licensed exclusively in Florida (SL705771). For eligible prime properties in Spain and Latin America, he serves as the Florida-licensed principal of record while local agencies manage showings and closing.
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-stone-rule pt-5">
                    {[
                      "Direct Miami MLS placement for eligible international properties",
                      "Cooperation with local Spanish agencies and developer sales teams",
                      "Bilingual English / Spanish reporting for U.S. and international buyers",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-sans text-sm text-ink">
                        <BadgeCheck size={16} className="mt-0.5 shrink-0 text-bronze" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <a href="/global-desk" className="editorial-btn-primary w-full">
                    Explore Miami Global Desk
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Testimonials, Markets FAQ & Consultation CTA */}
        <Testimonials />

        <section className="border-t border-stone-rule bg-limestone py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center">
              <h2 className="editorial-section-title">
                Common questions about South Florida coverage
              </h2>
            </div>

            <div className="mt-8 rounded-md border border-stone-rule bg-alabaster px-6 py-2 md:px-10">
              <FaqAccordion faqs={MARKETS_FAQS} tone="light" defaultOpen={0} />
            </div>

            <div className="mt-12 rounded-lg border border-stone-rule bg-alabaster p-8 text-center shadow-[0_18px_44px_rgba(18,27,40,0.05)] md:p-10">
              <h2 className="editorial-section-title">
                Review your property&apos;s submarket data before making a move
              </h2>
              <p className="mx-auto mt-3 editorial-body text-center">
                Our team reviews active competition, closed comparables, and absorption trends for your neighborhood with no obligation.
              </p>
              <div className="mt-7">
                <a href="/home-value" className="editorial-btn-primary">
                  Request a Property Valuation (CMA)
                  <ChevronRight size={16} />
                </a>
              </div>
              <p className="mt-5 editorial-meta">
                {CONTACT.licenseDisplay} · United Realty Group · Equal Housing Opportunity
              </p>
            </div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
