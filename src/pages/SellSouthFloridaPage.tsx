import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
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
            "A structured 4-stage process to position, prepare, distribute on the MLS, and negotiate your South Florida property with professional visibility and contract protection.",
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
              text: "Pricing analysis, timing strategy, buyer profile identification, and property narrative development.",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Prepare",
              text: "Presentation guidance, professional photography, HOA estoppel packages, and launch sequencing.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Distribute",
              text: "Professional MLS activation through United Realty Group with eligible syndication across approved distribution channels.",
            },
            {
              "@type": "HowToStep",
              position: 4,
              name: "Negotiate",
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

      <main id="main-content" className="seller-page min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />

        {/* Section 1: Sunlit Architectural Seller Hero */}
        <SellersReachHero />

        {/* Section 2 & 3: Interactive 4-Stage Selling System & Cooperating Market Comparator */}
        <SellerSellingSystem />

        {/* Section 4: Interactive Net Proceeds Calculator */}
        <SellerNetCalculator sourcePage="sell-south-florida" />

        {/* United Realty Group Corporate HQ, 19 Florida Office Locations & Affiliated Title / Mortgage Partners */}
        <UrgCorporateShowcase variant="sellers" />

        {/* Section 5: Proven Client Track Record */}
        <Testimonials />

        {/* Section 6: Seller FAQ */}
        <FAQ />

        {/* Interactive Seller Research Library */}
        <section className="bg-limestone py-16 md:py-24 border-t border-stone-rule" aria-labelledby="research-library-heading">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 mb-10 md:flex-row md:items-end">
              <div>
                <h2 id="research-library-heading" className="editorial-section-title">
                  Financial and legal briefings before you list
                </h2>
                <p className="mt-3 editorial-body">
                  Practical South Florida seller analysis covering net proceeds, HOA reserves, Homestead portability, and launch timing.
                </p>
              </div>

              <div className="editorial-tab-rail" role="tablist" aria-label="Filter briefings">
                {[
                  { id: "all", label: "All briefings" },
                  { id: "tax", label: "Proceeds & tax" },
                  { id: "market", label: "HOA & timing" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={guideFilter === tab.id}
                    onClick={() => setGuideFilter(tab.id as "all" | "tax" | "market")}
                    className="editorial-tab"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SELLER_GUIDES.map((guide) => {
                const visible = guideFilter === "all" || guide.category === guideFilter;
                return (
                  <a
                    key={guide.href}
                    href={guide.href}
                    hidden={!visible}
                    className="editorial-surface editorial-surface-interactive group flex flex-col justify-between rounded-md p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif text-lg leading-snug text-ink group-hover:text-bronze transition-colors duration-200">
                          {guide.title}
                        </h3>
                        <ArrowUpRight size={16} className="mt-1 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze" />
                      </div>
                      <p className="mt-3 font-sans text-sm leading-relaxed text-ink-muted">
                        {guide.takeaway}
                      </p>
                    </div>
                    <p className="mt-5 font-sans text-sm font-semibold text-bronze">
                      Read briefing →
                    </p>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Confidential Seller Strategy Intake Form — Sunlit Alabaster Stage */}
        <section className="bg-travertine py-16 md:py-24 border-t border-stone-rule" id="contact" aria-labelledby="seller-intake-heading">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-10 text-center">
              <h2 id="seller-intake-heading" className="editorial-section-title">
                Request your Private Seller Strategy Review
              </h2>
              <p className="mx-auto mt-3 editorial-body text-center">
                Our team reviews your property details, recent comparables, and next-move priorities, then contacts you to arrange a private call. No listing commitment.
              </p>
            </div>

            <div className="rounded-lg border border-stone-rule bg-white p-4 shadow-[0_18px_44px_rgba(18,27,40,0.06)] sm:p-8">
              <SellerIntakeForm sourcePage="sell-south-florida" />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 font-sans text-sm text-ink-muted">
              <BadgeCheck size={15} className="text-bronze shrink-0" />
              <span>Confidential · Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity</span>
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
