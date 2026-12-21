import { Explore, PageGuide } from "../components/PageGuide";
import { RanchDeskBadge } from "../components/RanchDeskBadge";
import { LEAD_MAGNETS } from "../constants";
import { trackFunnelEvent } from "../lib/analytics";
import { HouseBotHero } from "../components/housebot/HouseBotHero";
import { SellerVideoExplainers } from "../components/SellerVideoExplainers";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { BadgeCheck, Download } from "lucide-react";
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
import { SellerResearchLibrary } from "../components/SellerResearchLibrary";


export default function SellSouthFloridaPage() {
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
        <section className="scroll-mt-28 bg-navy-deep py-8 md:py-12 text-white" id="contact" aria-labelledby="seller-intake-heading">
          <div className="mx-auto max-w-3xl px-5">
            <div className="mb-5 text-center md:mb-7">
              <h2 id="seller-intake-heading" className="mt-2 font-serif text-3xl text-white sm:text-4xl">
                What would make a sale work for you?
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-sans text-sm leading-relaxed text-white/70 md:text-base">
                Share the address and your ideal move date. Carlos will follow up to discuss pricing, estimated proceeds and when you need to move.
              </p>
            </div>

            <SellerIntakeForm sourcePage="sell-south-florida" />

            <div className="mt-6 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              <BadgeCheck size={14} className="text-gold" />
              Confidential · Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity
            </div>
          </div>
        </section>

        <PageGuide page="sellers" />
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
        <Explore title="Photography, pricing and buyer outreach">
        <div id="selling-system"><SellerSellingSystem /></div>
        </Explore>


        {/* Section 4: Interactive Net Proceeds Calculator */}
        <SellerNetCalculator sourcePage="sell-south-florida" />

        {/* United Realty Group Corporate HQ, 19 Florida Office Locations & Affiliated Title / Mortgage Partners */}
        <Explore title="Meet the United Realty Group team">
        <UrgCorporateShowcase variant="sellers" />
        </Explore>

        {/* Section 5: Proven Client Track Record (Diego Tolotto post-occupancy & verified reviews) */}
        <Testimonials />

        {/* Section 6: Seller FAQ, Research Library & Confidential Intake */}
        <FAQ />

        {/* Seller Research Library — compact topic tiles that open a briefing sheet */}
        <Explore title="Seller guides and checklists">
        <SellerResearchLibrary />
        </Explore>

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA ctaHref="#contact" />
        <ExitIntentModal />
      </main>
    </>
  );
}
