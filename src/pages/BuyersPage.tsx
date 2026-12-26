import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { PageExplainer } from "../components/PageExplainer";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { BuyerBrief, BuyerChecks, BuyerFromAbroad, BuyerHero } from "../components/BuyerSections";
import { ClosedSalesTicker } from "../components/ClosedSalesTicker";
import { Explore } from "../components/PageGuide";
import { FaqAccordion } from "../components/FaqAccordion";
import { FloridaBuyerJourney } from "../components/FloridaBuyerJourney";
import { ListingsBrowser } from "../components/listings/ListingsBrowser";
import { RealtorAssociationVideoHub } from "../components/RealtorAssociationVideoHub";
import { ProofStrip } from "../components/SellersReachHero";
import { SpainPartnerPortal } from "../components/SpainPartnerPortal";
import { useHashScroll } from "../lib/useHashScroll";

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
    a: "Yes. Carlos represents buyers who live outside the United States, in English and Spanish. He can introduce lenders that work with buyers abroad and coordinate the purchase remotely with the title company.",
  },
  {
    q: "What is the buying process in Miami?",
    a: "The process includes buyer consultation, professional property search, offer submission, inspection, financing coordination, title review, and closing. Timing depends on the contract, financing, property, and parties involved.",
  },
] as const;

export default function BuyersPage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        <title>Buy a Home in South Florida | Carlos Uzcategui</title>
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
          content="Buy a Home in South Florida | Carlos Uzcategui"
        />
        <meta
          property="og:description"
          content="Buyer representation across Miami-Dade, Broward and Palm Beach with United Realty Group: 3,500+ agents, Florida office network. Bilingual. FL SL705771."
        />
        <meta property="og:url" content="https://homesprofessional.com/buy" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Buy a Home in South Florida | Carlos Uzcategui"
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

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <BuyerHero />
          {/* Month-to-date closed sales (other brokerages), live from the MLS IDX feed. */}
          <ClosedSalesTicker period="month" />
          <ListingsBrowser compact />
          <PageExplainer film="buyers" />
          <BuyerBrief />
          <ProofStrip />
          <BuyerChecks />
          <BuyerFromAbroad />

          <section className="sv-faq" aria-labelledby="buyer-faq-title">
            <div className="sv-cols">
              <h2 id="buyer-faq-title" className="sv-title">Questions buyers ask</h2>
              <FaqAccordion faqs={BUYER_FAQS} tone="light" defaultOpen={-1} />
            </div>
          </section>

          <section className="sv-more" aria-label="More for buyers">
            <ul>
              <li><a className="sv-link" href="/new-construction">New construction</a></li>
              <li><a className="sv-link" href="/market-report">Sold and pending homes report</a></li>
              <li><a className="sv-link" href="/journal/weston-homebuyer-purchase-assistance-2026">Weston purchase assistance guide</a></li>
              <li><a className="sv-link" href="/sell#post-occupancy-video">Selling before you buy</a></li>
            </ul>
          </section>
          <Explore title="From your first offer to closing"><FloridaBuyerJourney /></Explore>
          <Explore title="Watch the buyer video series"><RealtorAssociationVideoHub variant="buyers" /></Explore>
          <Explore title="Explore homes in Spain"><SpainPartnerPortal variant="buyers" /></Explore>
        </div>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
