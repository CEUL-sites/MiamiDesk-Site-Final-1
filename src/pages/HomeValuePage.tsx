import "../components/landing-entry.css";
import "../components/home-hero.css";
import "../components/service-pages.css";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { SellerIntakeForm } from "../components/forms/SellerIntakeForm";
import { SellerNetCalculator } from "../components/SellerNetCalculator";
import { FaqAccordion } from "../components/FaqAccordion";
import { ClosedSalesTicker } from "../components/ClosedSalesTicker";
import { ClosedSalesExplorer } from "../components/CityClosedSales";
import { HeroVideoBackdrop } from "../components/heroes/HeroVideoBackdrop";
import { ProofStrip } from "../components/SellersReachHero";
import { NextSteps } from "../components/NextSteps";
import { useHashScroll } from "../lib/useHashScroll";

const NEXT_STEPS = [
  { title: "Your address", body: "Add the improvements that a listing photo might miss." },
  { title: "Local comparisons", body: "Recent sales nearby and the homes competing for the same buyers." },
  { title: "Your price range", body: "Carlos goes over the range, the likely costs and your options with you." },
];

const PRICE_STEPS = [
  { title: "Homes that closed nearby", body: "Recent MLS closings of the same type and size, in the same area." },
  { title: "Homes you would compete with", body: "What a buyer can choose today, and what is already under contract." },
  { title: "What makes yours different", body: "Condition, roof age, impact glass, view, floor, lot and association reserves." },
  { title: "What you would keep", body: "Estimated costs and mortgage payoff, so the price fits your next move." },
];

const HOME_VALUE_FAQS = [
  {
    q: "How much is my South Florida home worth?",
    a: "A comparative market analysis (CMA) reviews similar recently sold homes, active competition and available pending-sale information alongside your property's location, condition and features. Carlos uses that evidence to discuss a market value range and listing strategy. A CMA is an estimate, not an appraisal or a guarantee of sale price.",
  },
  {
    q: "How does a professional CMA differ from an online home value estimate?",
    a: "An online estimate can be a starting point. A property-specific CMA adds a professional review of comparable sales, condition, improvements and current competition. The quality of either estimate depends on the available data and the property; neither guarantees a sale price.",
  },
  {
    q: "Does requesting a home valuation mean I have to list with Carlos?",
    a: "No. Carlos provides the confidential review at no cost, with no obligation to list. Share your address, contact details and timing. Our team reviews the information and contacts you to arrange the conversation.",
  },
  {
    q: "Do you review homes in Broward and Palm Beach as well as Miami-Dade?",
    a: "Yes. Carlos provides South Florida seller representation through United Realty Group, including Weston, Fort Lauderdale, Miami, Coral Gables, Doral, Aventura and Boca Raton. The analysis uses comparables relevant to your property's location and type.",
  },
];

export default function HomeValuePage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        <title>South Florida Home Value & CMA | Carlos Uzcategui</title>
        <meta
          name="description"
          content="What is your South Florida home worth? Request an MLS-based comparative market analysis and pricing review from Carlos Uzcategui. No obligation to list."
        />
        <link rel="canonical" href="https://homesprofessional.com/home-value" />
        <meta property="og:title" content="South Florida Home Value & CMA | Carlos Uzcategui" />
        <meta
          property="og:description"
          content="What is your South Florida home worth? Request an MLS-based comparative market analysis and pricing review from Carlos Uzcategui. No obligation to list."
        />
        <meta property="og:url" content="https://homesprofessional.com/home-value" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="South Florida Home Value & CMA | Carlos Uzcategui" />
        <meta
          name="twitter:description"
          content="What is your South Florida home worth? Request an MLS-based comparative market analysis and pricing review from Carlos Uzcategui. No obligation to list."
        />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>

      <JsonLd
        id="home-value-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_VALUE_FAQS.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />

      <JsonLd
        id="home-value-service"
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Free South Florida Home Valuation",
          provider: { "@id": "https://homesprofessional.com/#agent" },
          serviceType: "Comparative Market Analysis",
          description:
            "Free, professional home valuation using Miami and South Florida REALTORS® MLS data. No obligation to list.",
          areaServed: "South Florida",
          url: "https://homesprofessional.com/home-value",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            description: "Free comparative market analysis - no listing commitment required.",
          },
        }}
      />

      <JsonLd
        id="home-value-breadcrumb"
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
              name: "South Florida Home Valuation",
              item: "https://homesprofessional.com/home-value",
            },
          ],
        }}
      />

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <section data-hp-entry="HomeValue" className="hh-hero sv-hero-value" aria-labelledby="home-value-title">
            <HeroVideoBackdrop name="markets" position="center 45%" />
            <div className="sv-cols sv-cols--form">
              <div>
                <div>
                  <h1 id="home-value-title">What could you keep <em>after the sale?</em></h1>
                  <p className="hh-summary">Carlos compares the sales near you, estimates your price range and shows what could be left after costs and mortgage payoff.</p>
                </div>
                <div><NextSteps steps={NEXT_STEPS} label="What happens after you submit" /></div>
              </div>
              <div id="valuation-form" className="scroll-mt-24">
                <div id="contact"><SellerIntakeForm sourcePage="home-value" /></div>
              </div>
            </div>
            <div className="hh-foot"><span>Florida licensed real estate sales associate SL705771, United Realty Group</span><span>Illustrative image</span></div>
          </section>

          <ClosedSalesTicker />
          {/* Filterable month-to-date MLS closings by city, for sellers comparing their home. */}
          <ClosedSalesExplorer />

          <section className="sv-method sv-method--ivory" aria-labelledby="price-method-title">
            <div className="sv-cols">
              <figure className="sv-photo sv-photo--tall">
                <img src="/images/urg-weston-office-960.webp" alt="Reception of the United Realty Group office in Weston" width={960} height={1280} loading="lazy" decoding="async" />
                <figcaption>United Realty Group office, Weston</figcaption>
              </figure>
              <div>
                <h2 id="price-method-title" className="sv-title">How Carlos sets your price range</h2>
                <p className="sv-lead">An online estimate cannot see inside your home. A review by someone who knows the area can.</p>
                <NextSteps steps={PRICE_STEPS} />
                <p className="sv-source">This is a comparative market analysis based on MLS data. It is an estimate, not an appraisal or a guarantee of sale price.</p>
                <a className="sv-link" href="/sell#selling-system">See how Carlos sells your home</a>
              </div>
            </div>
          </section>

          <ProofStrip />
          <SellerNetCalculator sourcePage="home-value" />

          <section className="sv-faq" aria-labelledby="home-value-faq-title">
            <div className="sv-cols">
              <h2 id="home-value-faq-title" className="sv-title">Questions about your home’s value</h2>
              <FaqAccordion faqs={HOME_VALUE_FAQS} tone="light" defaultOpen={-1} />
            </div>
          </section>

          <section className="sv-more" aria-label="More about pricing">
            <ul>
              <li><a className="sv-link" href="/market-report">Sold and pending homes report</a></li>
              <li><a className="sv-link" href="/journal/what-is-my-home-worth-south-florida-2026">A seller’s pricing guide for 2026</a></li>
              <li><a className="sv-link" href="/journal/when-to-list-south-florida-home-2026">When to list your home</a></li>
            </ul>
          </section>
        </div>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
