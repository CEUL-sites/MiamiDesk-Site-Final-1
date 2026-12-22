import { Helmet } from "react-helmet-async";
import { BadgeCheck, Download, Home, KeyRound } from "lucide-react";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../components/DesktopStickyCTA";
import { ExitIntentModal } from "../components/ExitIntentModal";
import { HeroSellerForm } from "../components/HeroSellerForm";
import { SellerIntakeForm } from "../components/forms/SellerIntakeForm";
import { NeighborhoodMarketStats } from "../components/NeighborhoodMarketStats";
import { CityListingsSample } from "../components/CityListingsSample";
import { NearbyMarkets } from "../components/NearbyMarkets";
import { FaqAccordion } from "../components/FaqAccordion";
import { CarlosOfficeCard } from "../components/CarlosOfficeCard";
import { LEAD_MAGNETS } from "../constants";
import { getUrgCityPage } from "../data/urgCityPages";
import NotFoundPage from "./NotFoundPage";

// One template for the United Realty Group coverage-city pages that had no
// hand-built Sell<City>Page. Content lives in src/data/urgCityPages.ts; the
// market figures come only from src/data/cityMarketStats.ts through
// NeighborhoodMarketStats, so nothing numeric is typed in this file.

const SITE = "https://homesprofessional.com";

const NETWORK_LINES = [
  "Miami and South Florida REALTORS® MLS: 93,000 members",
  "Eligible syndication across 200+ global portals in 19 languages",
  "United Realty Group: 3,500+ agents across 19 Florida office locations",
  "Bilingual English and Spanish representation",
];

export default function SellUrgCityPage({ slug }: { slug: string }) {
  const page = getUrgCityPage(slug);
  if (!page) return <NotFoundPage />;

  const url = `${SITE}/${page.slug}`;
  const ogTitle = `${page.city}, FL Real Estate Agent | Carlos Uzcategui`;

  return (
    <>
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={page.metaDescription} />
        <meta property="og:image" content={`${SITE}/images/og-default.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={page.metaDescription} />
        <meta name="twitter:image" content={`${SITE}/images/og-default.png`} />
      </Helmet>
      <JsonLd id={`${page.slug}-breadcrumb`} data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Service areas", item: `${SITE}/service-areas` },
          { "@type": "ListItem", position: 3, name: `${page.city}, FL`, item: url },
        ],
      }} />
      <JsonLd id={`${page.slug}-faq`} data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }} />
      <JsonLd id={`${page.slug}-service`} data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: `Real estate representation for sellers and buyers in ${page.city}, FL`,
        serviceType: "Residential real estate listing and buyer representation",
        areaServed: {
          "@type": "City",
          name: page.city,
          containedInPlace: { "@type": "AdministrativeArea", name: `${page.county} County, Florida` },
        },
        provider: { "@id": `${SITE}/#agent` },
        url,
      }} />

      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay pb-20 lg:pb-0">
        <Navbar />

        {/* Hero */}
        <section className="relative overflow-hidden bg-navy-deep px-6 pt-32 pb-10 text-center sm:px-10 md:pt-36 md:pb-12">
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
              {page.city}, FL · {page.county} County · Sellers &amp; Buyers
            </p>
            <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-white md:text-5xl" style={{ textWrap: "balance" }}>
              Real estate agent in {page.city},{" "}
              <em className="italic text-gold">with 25 years in South Florida.</em>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-white/65">{page.heroIntro}</p>
            <ul className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
              {["Pricing from official city data", "MLS positioning through United Realty Group", "English and Spanish"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2 font-sans text-[13px] text-white/75">
                  <BadgeCheck size={15} className="flex-shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mx-auto mt-8 max-w-xl">
              <HeroSellerForm progressiveDesktop sourcePage={`${page.slug}-hero`} />
            </div>
            <p className="mt-4 font-sans text-[13px] text-white/60">
              Buying in {page.city}?{" "}
              <a href="/buy" className="text-gold underline underline-offset-4 hover:text-white">Start a buyer consultation</a>
              {" · "}
              <a href="/home-value" className="text-gold underline underline-offset-4 hover:text-white">Request a home value review</a>
            </p>
            <div className="mt-5 flex items-center justify-center gap-2">
              <a href={LEAD_MAGNETS.sellerNetSheet.url} download className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-gold/70 underline-offset-2 hover:text-gold hover:underline">
                <Download size={11} />
                Download the Seller's Net Sheet 2026
              </a>
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              United Realty Group · CLHMS · FL SL705771 · Licensed since 2001 · Office: Weston, FL 33331
            </p>
          </div>
        </section>

        {/* Local context */}
        <section className="bg-ivory py-14 md:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Knowing {page.city}</p>
            <h2 className="mt-5 max-w-3xl font-serif text-3xl leading-tight text-navy-deep md:text-4xl">{page.contextHeading}</h2>
            {page.context.map((p) => (
              <p key={p.slice(0, 32)} className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-ink-primary/70">{p}</p>
            ))}
            <h3 className="mt-12 font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{page.areasHeading}</h3>
            <div className="mt-5 grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
              {page.areas.map((area) => (
                <div key={area.name} className="bg-white p-6">
                  <p className="font-serif text-xl text-navy-deep">{area.name}</p>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-primary/70">{area.note}</p>
                </div>
              ))}
            </div>
            {page.dataNote && (
              <p className="mt-6 max-w-3xl font-sans text-sm leading-relaxed text-ink-primary/65">{page.dataNote}</p>
            )}
          </div>
        </section>

        {/* Official market snapshot (cityMarketStats.ts) */}
        <NeighborhoodMarketStats city={page.city} />

        {/* Next steps for sellers and buyers */}
        <section className="bg-navy-deep py-14 text-white md:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Working with Carlos in {page.city}</p>
            <h2 className="mt-5 max-w-3xl font-serif text-3xl leading-tight md:text-4xl">
              One advisor for the pricing, the marketing and the negotiation.
            </h2>
            <div className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
              <div className="bg-navy p-7">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-gold">
                  <Home size={14} /> Selling
                </p>
                <ul className="mt-5 space-y-3">
                  {page.sellerPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 font-sans text-sm text-white/75">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="mt-7 inline-block border border-gold px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-gold hover:bg-gold hover:text-navy-deep">
                  Request a seller strategy review
                </a>
              </div>
              <div className="bg-navy p-7">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-gold">
                  <KeyRound size={14} /> Buying
                </p>
                <ul className="mt-5 space-y-3">
                  {page.buyerPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 font-sans text-sm text-white/75">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a href="/buy" className="mt-7 inline-block border border-gold px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-gold hover:bg-gold hover:text-navy-deep">
                  Start a buyer consultation
                </a>
              </div>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {NETWORK_LINES.map((line) => (
                <li key={line} className="flex items-start gap-3 font-sans text-sm text-white/65">
                  <BadgeCheck size={15} className="mt-0.5 flex-shrink-0 text-gold" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Office details (matches the Google Business Profile) */}
        <section className="bg-ivory py-14 md:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Office and brokerage</p>
            <CarlosOfficeCard city={page.city} officeId={page.officeId} />
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-gold/20 bg-navy py-12 text-white md:py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-12 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{page.city} questions</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-white lg:text-5xl">Common questions.</h2>
            </div>
            <FaqAccordion faqs={page.faqs} />
          </div>
        </section>

        <CityListingsSample city={page.city} zone={page.mlsZone} />
        <NearbyMarkets current={page.slug} />

        {/* Confidential intake */}
        <section className="bg-navy-deep py-16 md:py-24" id="contact">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{page.city} Seller Review</p>
              <h2 className="mt-3 font-serif text-3xl text-white">Request a private property positioning review.</h2>
              <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-white/60">
                No listing commitment required. Carlos reviews every {page.city} submission personally before responding.
              </p>
            </div>
            <SellerIntakeForm sourcePage={page.slug} />
            <div className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              <BadgeCheck size={14} className="text-gold" />
              Confidential · Licensed Professional · Equal Housing Opportunity
            </div>
          </div>
        </section>

        <section className="border-t border-hairline bg-ivory py-6">
          <div className="mx-auto max-w-5xl px-6">
            <p className="font-sans text-xs text-ink-primary/70">
              <a href="/" className="hover:text-gold">Home</a>
              {" · "}
              <a href="/service-areas" className="hover:text-gold">Service areas</a>
              {" · "}
              {page.city}, FL
            </p>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA />
        <ExitIntentModal />
      </main>
    </>
  );
}
