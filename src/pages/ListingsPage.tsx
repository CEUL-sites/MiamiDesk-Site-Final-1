import { Helmet } from "react-helmet-async";
import { ArrowRight, BadgeCheck, Globe2 } from "lucide-react";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { MLSTicker } from "../components/MLSTicker";
import { NeoListingsEmbed } from "../components/NeoListingsEmbed";
import { PropertyMarketFeed } from "../components/PropertyMarketFeed";
import { ListingsBrowser } from "../components/listings/ListingsBrowser";
import { FaqAccordion } from "../components/FaqAccordion";
import { CONTACT } from "../constants";

const LISTINGS_FAQS = [
  {
    q: "How often is the South Florida MLS search updated?",
    a: "Active and pending listings are queried directly from the Miami and South Florida REALTORS® MLS via our Bridge Interactive data connection, reflecting real-time inventory across Miami-Dade, Broward, and Palm Beach counties.",
  },
  {
    q: "Can Carlos arrange private showings for any listing shown here?",
    a: "Yes. As a Florida Licensed Realtor® (SL705771) with United Realty Group, Carlos coordinates private showings, comparable sales underwriting, and contract representation across all participating MLS brokerages.",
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

        {/* ── Page header ───────────────────────────────────────── */}
        <section className="bg-navy-deep px-6 pt-28 pb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
            Property Search · United Realty Group
          </p>
          <h1
            className="mx-auto mt-5 max-w-4xl font-serif leading-tight text-white"
            style={{ fontSize: "clamp(1.9rem, 5vw, 4rem)" }}
          >
            Search Live South Florida MLS Listings
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/65">
            Search the live Miami and South Florida REALTORS® MLS, plus new
            pre-construction developments — Miami-Dade, Broward, and Palm Beach.
          </p>
          <div className="mt-8">
            <a
              href="#search"
              className="inline-flex items-center gap-2 bg-gold px-8 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
            >
              Search Active Listings
            </a>
          </div>
          <div className="mt-7 inline-flex items-center gap-2 border border-gold/20 bg-white/4 px-4 py-2.5 backdrop-blur-sm">
            <BadgeCheck size={14} className="flex-shrink-0 text-gold" />
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              {CONTACT.licenseDisplay} · Equal Housing Opportunity
            </span>
          </div>
        </section>

        {/* ── Live MLS ticker strip ─────────────────────────────── */}
        <MLSTicker />

        {/* ── Searchable live MLS browser (Bridge IDX proxy) ─────── */}
        <ListingsBrowser />

        {/* ── International inventory bridge -> Miami Global Desk ── */}
        <section
          aria-label="Approved International Properties"
          className="border-y border-gold/25 bg-navy px-6 py-8 text-white"
        >
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                <Globe2 size={14} aria-hidden="true" />
                Miami Global Desk · Approved International Inventory
              </p>
              <h2 className="mt-2 font-serif text-2xl text-white md:text-3xl">
                Explore approved properties in Spain, Venezuela, the Caribbean, and Latin America.
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-white/75">
                Miami agents and international buyers can search approved international inventory submitted for South Florida buyer-agent cooperation, reviewed individually by Carlos Uzcategui (Florida Licensed Realtor® SL705771 · United Realty Group).
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="/global-desk#global-inventory"
                className="inline-flex min-h-11 items-center gap-2 bg-gold px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-colors hover:bg-white"
              >
                Browse International Inventory
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ── Weston market feed (weekly-cached Bridge API data) ── */}
        <PropertyMarketFeed />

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
            Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity
          </p>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
