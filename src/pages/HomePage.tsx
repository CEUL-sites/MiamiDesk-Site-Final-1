import { Explore, PageGuide } from "../components/PageGuide";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { ClosedSalesTicker } from "../components/ClosedSalesTicker";
import { HomeNetwork, HomeSaleNumbers, HomeWhyAgents } from "../components/HomeBelowTicker";
import { ListingsBrowser } from "../components/listings/ListingsBrowser";
import { HomepageListingApproach } from "../components/HomepageListingApproach";
import { PageExplainer } from "../components/PageExplainer";
import { Proof } from "../components/Proof";
import { TwoSides } from "../components/TwoSides";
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
        <PageExplainer film="home" />
        <HomeWhyAgents />
        {/* Keep the seller story and intake together before the secondary journeys. */}
        <HomepageConsultation
          initialAddress={addressTransfer?.address ?? ""}
          addressTransfer={addressTransfer}
        />
        <HomeSaleNumbers />
        <TwoSides />
        <HomeNetwork />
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
