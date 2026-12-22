import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { NeoListingsEmbed } from "../components/NeoListingsEmbed";
import { ClosedSalesTicker } from "../components/ClosedSalesTicker";
import { PropertySearch } from "../components/listings/PropertySearch";
import { FaqAccordion } from "../components/FaqAccordion";
import { CONTACT } from "../constants";

const LISTINGS_FAQS = [
  {
    q: "How often is the South Florida MLS search updated?",
    a: "Active and pending listings come from the Miami and South Florida REALTORS® MLS through its IDX data feed. Results refresh about every 30 minutes and cover Miami-Dade, Broward, and Palm Beach counties.",
  },
  {
    q: "Can Carlos arrange private showings for any listing shown here?",
    a: "Yes. As a Florida licensed real estate sales associate (SL705771) with United Realty Group, Carlos coordinates private showings, comparable sales underwriting, and contract representation across all participating MLS brokerages.",
  },
  {
    q: "How do I evaluate pre-construction developments alongside resale homes?",
    a: "Use the live MLS browser above for resale and completed residences, and the New Estate Only (NEO) pre-construction portal below to compare floorplans, deposit schedules, and delivery timelines side by side.",
  },
] as const;

export default function ListingsPage() {
  return (
    <>
      <Helmet>
        <title>South Florida Listings — New Developments + Active MLS</title>
        <meta
          name="description"
          content="Browse pre-construction developments and active MLS listings across Miami-Dade, Broward & Palm Beach. Carlos Uzcategui, FL SL705771, United Realty Group."
        />
        <link rel="canonical" href="https://homesprofessional.com/listings" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/listings" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/listings" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/propiedades" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta property="og:title" content="South Florida Listings — New Developments + Active MLS" />
        <meta property="og:url" content="https://homesprofessional.com/listings" />
        <meta property="og:type" content="website" />
        <meta
          property="og:description"
          content="Browse pre-construction developments and active MLS listings across Miami-Dade, Broward & Palm Beach. Carlos Uzcategui, FL SL705771, United Realty Group."
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>

      <JsonLd
        id="listings-breadcrumb"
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
              name: "South Florida MLS Listings",
              item: "https://homesprofessional.com/listings",
            },
          ],
        }}
      />

      <JsonLd
        id="listings-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: LISTINGS_FAQS.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />

      <main id="main-content" className="min-h-screen bg-navy-deep grain-overlay pb-28 lg:pb-0">
        <Navbar />

        {/* ── Searchable live MLS data (Bridge IDX proxy), list and map ── */}
        <PropertySearch />

        {/* Month-to-date closed sales (other brokerages), live from the MLS IDX feed. */}
        <ClosedSalesTicker period="month" />

        {/* ── NEO new developments iframe ──────────────────────── */}
        <section className="bg-white">
          <div className="border-b border-gold/20 bg-navy-deep px-6 py-5">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
                  New Pre-Construction Developments
                </p>
                <p className="mt-1 font-sans text-xs text-white/70">
                  Miami Realtor Association · Powered by New Estate Only
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                FL SL705771 · {CONTACT.brokerage}
              </span>
            </div>
          </div>

          <NeoListingsEmbed />
        </section>

        {/* ── MLS Search FAQ ────────────────────────────────────── */}
        <section className="border-t border-white/10 bg-navy-deep px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
                MLS Search &amp; Representation FAQ
              </p>
              <h2 className="mt-3 font-serif text-2xl text-white md:text-3xl">
                Common questions about South Florida MLS inventory
              </h2>
            </div>
            <div className="border border-white/15 bg-white/[0.03] px-6 py-2 md:px-10">
              <FaqAccordion faqs={LISTINGS_FAQS} tone="dark" defaultOpen={0} />
            </div>
          </div>
        </section>

        {/* ── Buyer CTA ─────────────────────────────────────────── */}
        <section className="border-t border-white/10 bg-navy-deep px-6 py-12 text-center md:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
            Buyer Representation
          </p>
          <h2 className="mx-auto mt-4 max-w-xl font-serif text-3xl text-white">
            Found a residence worth underwriting?
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-white/65">
            Carlos coordinates private showings, comparable sales analysis, and disciplined contract negotiation across Miami-Dade, Broward, and Palm Beach. Representation terms are reviewed in writing before touring.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="/buy"
              className="inline-flex items-center bg-gold px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:bg-gold-soft"
            >
              Start Buyer Process
            </a>
            <a
              href={CONTACT.whatsappUS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-white/25 px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-gold hover:text-gold"
            >
              WhatsApp Our Team
            </a>
          </div>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
            Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity
          </p>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
