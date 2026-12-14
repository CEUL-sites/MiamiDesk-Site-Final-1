import { RanchDeskBadge } from "../components/RanchDeskBadge";
import { LEAD_MAGNETS } from "../constants";
import { trackFunnelEvent } from "../lib/analytics";
import { HouseBotHero } from "../components/housebot/HouseBotHero";
import { SellerVideoExplainers } from "../components/SellerVideoExplainers";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { ArrowUpRight, BadgeCheck, Download } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../components/DesktopStickyCTA";
import { ExitIntentModal } from "../components/ExitIntentModal";
import { SellersReachHero } from "../components/SellersReachHero";
import { SellerSellingSystem } from "../components/SellerSellingSystem";
import { SellerNetCalculator } from "../components/SellerNetCalculator";
import { UrgCorporateShowcase } from "../components/UrgCorporateShowcase";
import { Testimonials } from "../components/Testimonials";
import { FAQ } from "../components/FAQ";
import { SellerIntakeForm } from "../components/forms/SellerIntakeForm";

const SELLER_GUIDES = [
  {
    href: "/journal/seller-closing-costs-south-florida-2026",
    category: "tax",
    tag: "Net Proceeds Strategy",
    title: "What Does It Cost to Sell a Home in South Florida — A Guide to Net Proceeds",
    takeaway: "Documentary stamp taxes, title fees, and settlement prorations explained.",
  },
  {
    href: "/journal/hoa-impact-home-sale-south-florida-2026",
    category: "market",
    tag: "Condo & HOA Advisory",
    title: "HOA Financials and Your Home's Sale Price — What South Florida Sellers Need to Know",
    takeaway: "How reserve studies, milestone inspections, and estoppels impact buyer lending.",
  },
  {
    href: "/journal/when-to-list-south-florida-home-2026",
    category: "market",
    tag: "Market Analysis",
    title: "When to List Your South Florida Home — Timing, Pricing, and the Cost of Waiting",
    takeaway: "Seasonal inventory shifts, winter migration windows, and launch timing.",
  },
  {
    href: "/journal/florida-homestead-portability-benefits-2026",
    category: "tax",
    tag: "Tax Strategy",
    title: "Florida Homestead & Save Our Homes Portability — What Owners Must Understand",
    takeaway: "Transferring accumulated tax assessment savings when upgrading or downsizing.",
  },
  {
    href: "/journal/home-sale-capital-gains-exclusion-500k-2026",
    category: "tax",
    tag: "Capital Gains",
    title: "The $250,000 / $500,000 Capital Gains Exclusion for Primary Residences",
    takeaway: "IRS Section 121 rules, ownership timelines, and documentation standards.",
  },
  {
    href: "/journal/1031-exchange-south-florida-investment-property-2026",
    category: "tax",
    tag: "Portfolio Exit",
    title: "The 1031 Exchange — Deferring Capital Gains on South Florida Investment Sales",
    takeaway: "45-day identification and 180-day closing rules for replacement assets.",
  },
  {
    href: "/journal/sell-and-buy-house-same-time-florida-2026",
    category: "market",
    tag: "Transition Strategy",
    title: "How to Sell and Buy a House at the Same Time in Florida",
    takeaway: "Sequencing contingencies, post-occupancy terms, and Homestead portability without double-moving.",
  },
  {
    href: "/journal/private-listing-vs-mls-south-florida-sellers-2026",
    category: "market",
    tag: "MLS Distribution",
    title: "Private Listing vs. Full MLS Exposure in South Florida",
    takeaway: "Why cooperating buyer-agent discovery drives competitive offers and verified pricing.",
  },
  {
    href: "/journal/selling-florida-condo-special-assessment-2026",
    category: "market",
    tag: "Condo & HOA Advisory",
    title: "Selling a Florida Condo With a Special Assessment",
    takeaway: "Structuring payoff credits, reserve disclosures, and lender-ready association documents.",
  },
  {
    href: "/journal/firpta-withholding-foreign-seller-south-florida-2026",
    category: "tax",
    tag: "International Sellers",
    title: "FIRPTA Withholding for Foreign Sellers in South Florida",
    takeaway: "15% withholding rules, ITIN preparation, and Form 8288-B certificate timelines.",
  },
  {
    href: "/journal/florida-flood-disclosure-home-sellers-2026",
    category: "tax",
    tag: "Disclosure & Compliance",
    title: "Florida Flood Disclosure Requirements for Home Sellers",
    takeaway: "Statutory flood-history forms, insurance claims verification, and contract risk control.",
  },
  {
    href: "/journal/how-to-price-single-family-home-broward-county-2026",
    category: "market",
    tag: "Pricing Strategy",
    title: "How to Price a Single-Family Home in Broward County",
    takeaway: "Reading closed comparables, active competition bands, and insurability before launch.",
  },
] as const;

export default function SellSouthFloridaPage() {
  const [guideFilter, setGuideFilter] = useState<"all" | "tax" | "market">("all");

  return (
    <>
      <Helmet>
        <title>South Florida Seller Representation | Carlos Uzcategui</title>
        <meta
          name="description"
          content="Selling in South Florida? Strategic MLS positioning, buyer-agent cooperation, contract defense, and net proceeds modeling with Carlos Uzcategui."
        />
        <link rel="canonical" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/vender" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/sell" />
        <meta property="og:title" content="South Florida Seller Representation | Carlos Uzcategui" />
        <meta
          property="og:description"
          content="Selling in South Florida? Strategic MLS positioning, buyer-agent cooperation, contract defense, and net proceeds modeling with Carlos Uzcategui."
        />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="South Florida Seller Representation | Carlos Uzcategui" />
        <meta
          name="twitter:description"
          content="Selling in South Florida? Strategic MLS positioning, buyer-agent cooperation, contract defense, and net proceeds modeling with Carlos Uzcategui."
        />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>

      <JsonLd
        id="sell-south-florida-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://homesprofessional.com/" },
            { "@type": "ListItem", position: 2, name: "Sell in South Florida", item: "https://homesprofessional.com/sell" },
          ],
        }}
      />

      <JsonLd
        id="sell-south-florida-howto"
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to Sell Your South Florida Property",
          description:
            "A structured three-stage method to position, distribute, and activate your South Florida listing with professional visibility and contract protection.",
          tool: [
            { "@type": "HowToTool", name: "Miami and South Florida REALTORS® MLS" },
            { "@type": "HowToTool", name: "Eligible approved syndication channels" },
            { "@type": "HowToTool", name: "United Realty Group Agent Network" },
          ],
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "Position",
              text: "Pricing analysis, timing strategy, buyer profile, property narrative, presentation guidance, professional photography and HOA estoppel packages.",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Distribute",
              text: "Professional MLS activation through United Realty Group with eligible syndication across approved distribution channels.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Activate",
              text: "Cooperating buyer-agent relations, MLS reverse prospecting, contract term strategy, and closing coordination.",
            },
          ],
        }}
      />

      <JsonLd
        id="sell-south-florida-service"
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Seller representation and MLS listing - South Florida",
          serviceType: "Real estate listing and seller representation",
          areaServed: { "@type": "AdministrativeArea", name: "South Florida" },
          provider: {
            "@id": "https://homesprofessional.com/#agent",
          },
          url: "https://homesprofessional.com/sell",
        }}
      />

      <main id="main-content" className="seller-page min-h-screen bg-white-soft grain-overlay pb-28 lg:pb-0">
        <Navbar />

        {/* Section 1: Executive Seller Hero */}
        <SellersReachHero />

        {/* Confidential Seller Strategy Intake Form */}
        <section className="bg-navy-deep py-8 md:py-12 text-white" id="contact" aria-labelledby="seller-intake-heading">
          <div className="mx-auto max-w-3xl px-5">
            <div className="mb-5 text-center md:mb-7">
              <h2 id="seller-intake-heading" className="mt-2 font-serif text-3xl text-white sm:text-4xl">
                Start your seller review
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-sans text-sm leading-relaxed text-white/70 md:text-base">
                Start with the property. Carlos will follow up to discuss your numbers and timing.
              </p>
            </div>

            <SellerIntakeForm sourcePage="sell-south-florida" />

            <div className="mt-6 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              <BadgeCheck size={14} className="text-gold" />
              Confidential · Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity
            </div>
          </div>
        </section>

        <SellerVideoExplainers />

        <div className="border-b border-bone bg-ivory px-5 py-5 text-navy">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
            <a href={LEAD_MAGNETS.sellerNetSheet.url} download className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4"
              onClick={() => trackFunnelEvent("net_sheet_download", { source: "sellers_hero" })}>
              <Download size={16} aria-hidden="true" /> Download the Seller's Net Sheet 2026
            </a>
            <RanchDeskBadge tone="light" />
            <HouseBotHero variant="sellers" tone="light" />
          </div>
        </div>



        {/* Section 2 & 3: Listing method & Cooperating Market Comparator */}
        <div id="selling-system"><SellerSellingSystem /></div>


        {/* Section 4: Interactive Net Proceeds Calculator */}
        <SellerNetCalculator sourcePage="sell-south-florida" />

        {/* United Realty Group Corporate HQ, 19 Florida Office Locations & Affiliated Title / Mortgage Partners */}
        <UrgCorporateShowcase variant="sellers" />

        {/* Section 5: Proven Client Track Record (Diego Tolotto post-occupancy & verified reviews) */}
        <Testimonials />

        {/* Section 6: Seller FAQ, Research Library & Confidential Intake */}
        <FAQ />

        {/* Interactive Seller Research Library */}
        <section className="bg-ivory py-12 md:py-20 border-t border-hairline" aria-labelledby="research-library-heading">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-4 mb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink font-semibold">
                  Seller Research &amp; Advisory
                </p>
                <h2 id="research-library-heading" className="mt-2 font-serif text-2xl text-navy-deep sm:text-3xl md:text-4xl">
                  Critical Financial &amp; Legal Guides Before You List
                </h2>
              </div>

              <div className="inline-flex rounded-lg border border-bone bg-white p-1" role="group" aria-label="Filter guides">
                {[
                  { id: "all", label: "All Briefings" },
                  { id: "tax", label: "Proceeds & Tax" },
                  { id: "market", label: "HOA & Timing" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setGuideFilter(tab.id as "all" | "tax" | "market")}
                    className={`rounded-md px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-all ${
                      guideFilter === tab.id
                        ? "bg-navy-deep text-gold font-bold"
                        : "text-navy/70 hover:text-navy-deep"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SELLER_GUIDES.map((guide) => {
                const visible = guideFilter === "all" || guide.category === guideFilter;
                return (
                  <a
                    key={guide.href}
                    href={guide.href}
                    hidden={!visible}
                    className="group flex flex-col justify-between rounded-xl border border-bone bg-white p-5 transition-all duration-300 hover:border-gold hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded bg-ivory px-2.5 py-1 font-mono text-xs uppercase tracking-[0.12em] text-gold-ink font-semibold">
                          {guide.tag}
                        </span>
                        <ArrowUpRight size={15} className="text-navy/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-ink" />
                      </div>
                      <h3 className="mt-3 font-serif text-lg leading-snug text-navy-deep group-hover:text-gold-ink transition-colors">
                        {guide.title}
                      </h3>
                      <p className="mt-2 font-sans text-xs leading-relaxed text-navy/70">
                        {guide.takeaway}
                      </p>
                    </div>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-navy font-semibold">
                      Open Briefing →
                    </p>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA ctaHref="#contact" />
        <ExitIntentModal />
      </main>
    </>
  );
}
