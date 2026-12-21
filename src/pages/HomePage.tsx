import { ArrowRight } from "lucide-react";
import { Explore, PageGuide } from "../components/PageGuide";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { ClosedSalesTicker } from "../components/ClosedSalesTicker";
import { ListingsBrowser } from "../components/listings/ListingsBrowser";
import { HomepageListingApproach } from "../components/HomepageListingApproach";
import { Proof } from "../components/Proof";
import { HomepageObjectives } from "../components/HomepageObjectives";
import { HomepageConsultation } from "../components/HomepageConsultation";
import { HomepageFaq } from "../components/HomepageFaq";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../components/DesktopStickyCTA";
import type { HeroAddressTransfer } from "../components/HeroSellerForm";

export default function HomePage() {
  const [addressTransfer, setAddressTransfer] = useState<HeroAddressTransfer | null>(null);

  function handleHeroAddressSubmit(address: string) {
    const trimmed = address.trim();
    if (!trimmed) return;
    setAddressTransfer((prev) => ({
      address: trimmed,
      seq: (prev?.seq ?? 0) + 1,
    }));
  }

  return (
    <>
      <Helmet>
        <title>South Florida Listing Agent | Carlos Uzcategui</title>
        <meta name="description" content="Request a private South Florida seller review with Carlos Uzcategui. Get a local price range, estimated sale proceeds, and a plan for when to sell." />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="South Florida Listing Agent | Carlos Uzcategui" />
        <meta name="twitter:description" content="Request a private South Florida seller review with Carlos Uzcategui. Get a local price range, estimated sale proceeds, and a plan for when to sell." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="canonical" href="https://homesprofessional.com/" />
        <meta property="og:title" content="South Florida Listing Agent | Carlos Uzcategui" />
        <meta property="og:description" content="Request a private South Florida seller review with Carlos Uzcategui. Get a local price range, estimated sale proceeds, and a plan for when to sell." />
        <meta property="og:url" content="https://homesprofessional.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es" />
      </Helmet>
      <main id="main-content" className="min-h-screen overflow-x-hidden bg-white-soft grain-overlay pb-28 lg:pb-0">
        <Navbar />
        {/* Section A: Hero */}
        <Hero onAddressSubmit={handleHeroAddressSubmit} />
        {/* Month-to-date closed sales (other brokerages), live from the MLS IDX feed. */}
        <ClosedSalesTicker period="month" />
        {/* Keep the seller story and intake together before the secondary journeys. */}
        <HomepageConsultation
          initialAddress={addressTransfer?.address ?? ""}
          addressTransfer={addressTransfer}
        />
        {/* Clean Dual-Service Routing Band: keeps South Florida sellers first while routing cross-border agencies & Florida agents cleanly */}
        <section
          id="dual-desk-routing"
          aria-labelledby="dual-desk-routing-heading"
          className="border-t border-white/10 bg-[#071324] px-6 py-12 text-white md:py-16"
        >
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E5D1B0]">
              Other Services on HomesProfessional.com
            </p>
            <h2 id="dual-desk-routing-heading" className="mt-2 font-serif text-2xl font-normal text-white sm:text-3xl">
              Cross-border inventory or Florida buyer referral?
            </h2>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-white/75">
              Two dedicated professional workflows—kept separate from local South Florida homeowner consultations.
            </p>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-xl border border-gold/30 bg-white/[0.04] p-6">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#E5D1B0]">
                    For Spanish Agencies &amp; Developers · /global-desk
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-normal text-white">
                    Miami Global Desk
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-white/80">
                    Connect eligible Spanish and LATAM properties with South Florida buyer agents. Choose free private registration, a paid 90-day MLS campaign for portfolios of three or more eligible properties, or exclusive representation while your local team keeps the mandate.
                  </p>
                </div>
                <a
                  href="/global-desk"
                  className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded border border-gold/55 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#E5D1B0] transition-colors hover:bg-gold hover:text-navy-deep"
                >
                  Open Miami Global Desk <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-gold/30 bg-white/[0.04] p-6">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#E5D1B0]">
                    For Florida Licensed Agents · /global-desk &amp; /gilmar-spain
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-normal text-white">
                    Discover Spain Inventory &amp; Refer Buyers
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-white/80">
                    Inspect an authorized Spanish property with a one-tap unbranded client sheet and review the four-step post-introduction protection ledger via United Realty Group before registering your buyer.
                  </p>
                </div>
                <a
                  href="/global-desk#agent-referral-demo"
                  className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded border border-gold/55 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#E5D1B0] transition-colors hover:bg-gold hover:text-navy-deep"
                >
                  See Agent Referral Workflow <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
        <PageGuide page="home" />
        <Explore title="How we price and market a home">
        <HomepageListingApproach />
        </Explore>
        <Proof />
        <Explore title="Buying, relocating or referring a client">
        <HomepageObjectives />
        </Explore>
        {/* Agent questions for search and AI answer engines; schema shares the array. */}
        <HomepageFaq />
        {/* Buyers can still jump here from the Search homes shortcut. */}
        <Explore title="Search South Florida homes">
        <ListingsBrowser compact />
        </Explore>
        {/* Global Footer (Preserved untouched in Phase 1) */}
        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA ctaHref="#list-here" />
      </main>
    </>
  );
}
