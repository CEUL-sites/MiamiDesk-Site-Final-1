import { NextMoveFilms } from "../components/NextMoveFilms";
import { Explore } from "../components/PageGuide";
import { LEAD_MAGNETS } from "../constants";
import { trackFunnelEvent } from "../lib/analytics";
import { SellerVideoExplainers } from "../components/SellerVideoExplainers";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { PageExplainer } from "../components/PageExplainer";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../components/DesktopStickyCTA";
import { ExitIntentModal } from "../components/ExitIntentModal";
import { SellersReachHero } from "../components/SellersReachHero";
import { SellerSellingSystem } from "../components/SellerSellingSystem";
import { SellerNetCalculator } from "../components/SellerNetCalculator";
import { HomeWhyAgents } from "../components/HomeBelowTicker";
import { NextSteps } from "../components/NextSteps";
import { Testimonials } from "../components/Testimonials";
import { FAQ } from "../components/FAQ";
import { SellerIntakeForm } from "../components/forms/SellerIntakeForm";
import { SellerResearchLibrary } from "../components/SellerResearchLibrary";
import { useHashScroll } from "../lib/useHashScroll";
import { CarlosBand } from "../components/CarlosBand";

const NEXT_STEPS = [
  { title: "Give the address", body: "Carlos looks at recent sales of homes like yours, close to yours." },
  { title: "Talk it through", body: "Carlos contacts you to discuss price, likely costs and when you need to move." },
  { title: "Decide with the numbers", body: "You get a price range, a cost estimate and a selling plan. There is no commitment to list." },
];

export default function SellSouthFloridaPage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        <title>South Florida Seller Representation | Carlos Uzcategui</title>
        <meta
          name="description"
          content="See what your South Florida home could sell for and what you could keep after costs and mortgage payoff. Private review with Carlos Uzcategui."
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
          content="See what your South Florida home could sell for and what you could keep after costs and mortgage payoff. Private review with Carlos Uzcategui."
        />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="South Florida Seller Representation | Carlos Uzcategui" />
        <meta
          name="twitter:description"
          content="See what your South Florida home could sell for and what you could keep after costs and mortgage payoff. Private review with Carlos Uzcategui."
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

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <SellersReachHero />

          <section className="sv-ask scroll-mt-20" id="contact" aria-labelledby="seller-intake-heading">
            <div className="sv-cols sv-cols--form">
              <div>
                <div>
                  <h2 id="seller-intake-heading" className="sv-title">What would make a sale work for you?</h2>
                  <p className="sv-lead">Two short steps: the address, then your name and how Carlos should reach you.</p>
                </div>
                <div><NextSteps steps={NEXT_STEPS} label="What happens next" /></div>
              </div>
              <SellerIntakeForm sourcePage="sell-south-florida" />
            </div>
          </section>

          <PageExplainer film="sellers" />
          <div id="selling-system"><SellerSellingSystem /></div>
          <HomeWhyAgents />
          <SellerVideoExplainers />
          <SellerNetCalculator sourcePage="sell-south-florida" />
          <NextMoveFilms />
          <Testimonials />
          <FAQ />

          <section className="sv-more" aria-label="More for sellers">
            <ul>
              <li>
                <a className="sv-link" href={LEAD_MAGNETS.sellerNetSheet.url} download onClick={() => trackFunnelEvent("net_sheet_download", { source: "sellers_page" })}>Download the 2026 net sheet (PDF)</a>
              </li>
              <li><a className="sv-link" href="/market-report">Sold and pending homes report</a></li>
              <li><a className="sv-link" href="/ranch-and-farmland-sales">Selling a ranch or farmland</a></li>
              <li><a className="sv-link" href="/listings">Homes for your next move</a></li>
            </ul>
          </section>
          <Explore title="Seller guides and checklists">
            <SellerResearchLibrary />
          </Explore>
          <CarlosBand source="sellers_close" />
        </div>

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA ctaHref="#contact" />
        <ExitIntentModal />
      </main>
    </>
  );
}
