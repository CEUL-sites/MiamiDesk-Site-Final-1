import { Helmet } from "react-helmet-async";
import { ChevronRight } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SellerCtaBand } from "../components/SellerCtaBand";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { NeoEmbed } from "../components/NeoEmbed";
import { HeroVideoBackdrop } from "../components/heroes/HeroVideoBackdrop";
import { CONTACT } from "../constants";

export default function NewConstructionPage() {
  return (
    <>
      <Helmet>
        <title>New Construction | Florida Pre-Construction Inventory</title>
        <meta
          name="description"
          content="Florida pre-construction inventory, professionally accessed. Advisory for international buyers and developers. Carlos Uzcategui, United Realty Group."
        />
        <link rel="canonical" href="https://homesprofessional.com/new-construction" />
        <meta property="og:image" content="https://homesprofessional.com/images/hero/new-construction.webp" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/new-construction" />
        <meta property="og:title" content="New Construction | Florida Pre-Construction Inventory" />
        <meta
          property="og:description"
          content="Florida pre-construction inventory, professionally accessed. Advisory for international buyers and developers. Carlos Uzcategui, United Realty Group."
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/hero/new-construction.webp" />
      </Helmet>

      <main id="main-content" className="min-h-screen bg-white-soft pb-20 lg:pb-0">
        <Navbar />

        {/* ── Positioning hero ─────────────────────────────────── */}
        <section
          className="relative isolate flex min-h-[540px] flex-col justify-between overflow-hidden bg-[#06111F] pt-28 pb-6 text-white md:min-h-[620px] md:pt-36 md:pb-8"
          aria-labelledby="new-construction-hero-heading"
        >
          <HeroVideoBackdrop name="new-construction" position="68% center" scrim="side" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-8 md:py-12">
            <div className="max-w-2xl">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E0C28D]">
                Pre-Construction · South Florida
              </p>
              <h1
                id="new-construction-hero-heading"
                className="mt-5 font-serif font-normal leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(4,11,22,0.55)]"
                style={{ fontSize: "clamp(2.25rem, 4.8vw, 4.1rem)" }}
              >
                Florida pre-construction inventory,{" "}
                <span className="block text-[#E0C28D]">professionally accessed.</span>
              </h1>
              <p className="mt-6 max-w-xl font-sans text-base leading-[1.72] text-[#E4EAF1] md:text-[17px]">
                New-development inventory across South Florida, accessed through United Realty Group and the Miami and
                South Florida REALTORS® network. Advisory representation for international buyers and for Spanish and
                Latin American developers entering the U.S. market.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#pre-construction-inventory"
                  className="group inline-flex min-h-[50px] items-center gap-2.5 bg-[#D7BC8B] px-6 py-3.5 font-sans text-sm font-semibold text-[#06111F] transition-colors duration-200 hover:bg-[#E8CE9F]"
                >
                  Browse Pre-Construction Inventory
                  <ChevronRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="/contact?intent=buyer"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F9F7F2] underline decoration-[#E0C28D]/65 underline-offset-4 transition-colors duration-200 hover:text-[#E8CE9F]"
                >
                  Request Private Advisory
                </a>
              </div>
              <p className="mt-6 border-t border-white/15 pt-4 font-sans text-[13px] leading-relaxed text-[#D7E0EA]">
                {CONTACT.licenseDisplay} · United Realty Group · English / Español
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-7xl px-6">
            <p className="text-left font-sans text-xs text-[#D7E0EA]/80 md:text-right">
              Conceptual architecture · Not a property listing
            </p>
          </div>
        </section>

        {/* ── NEO embed ────────────────────────────────────────── */}
        <section id="pre-construction-inventory" className="scroll-mt-24 bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="w-full overflow-hidden">
              <NeoEmbed lang="en" />
            </div>
            <p className="mt-4 text-center font-mono text-xs uppercase tracking-[0.12em] text-ink-primary/70">
              Live pre-construction inventory via NEO · newestateonly.com
            </p>
            <p className="mt-3 text-center font-sans text-xs leading-relaxed text-ink-primary/70 max-w-3xl mx-auto">
              Inventory availability, pricing, compensation, project details, and broker participation are subject to change without notice. Information presented is provided by third-party sources and is deemed reliable but not guaranteed. Consult with a licensed professional before making any purchase decision.
            </p>
          </div>
        </section>

        {/* ── Carlos commentary ────────────────────────────────── */}
        <section className="bg-navy-deep py-20 md:py-28 text-white">
          <div className="mx-auto max-w-3xl px-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Advisory positioning</p>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-white md:text-4xl">
              For developers and international buyers.
            </h2>
            <div className="mt-6 space-y-5 font-sans text-[17px] leading-[1.7] text-white/70">
              <p>
                Pre-construction is a different transaction from resale. Deposit structures, delivery timelines, developer
                reputation, and assignment terms determine outcome as much as price. International buyers — particularly
                from Spain and Latin America — need representation that reads those terms, not just a unit list.
              </p>
              <p>
                For Spanish and Latin American developers, Carlos provides a licensed Florida channel into the Miami MLS
                ecosystem and the international referral network — the same structural distribution behind every listing
                represented here.
              </p>
            </div>
            <div className="mt-10">
              <a
                href="/contact"
                className="group inline-flex items-center gap-2 bg-gold px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
              >
                Request a Pre-Construction Consultation
                <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
              </a>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                Direct / WhatsApp: {CONTACT.phoneUSDisplay}
              </p>
            </div>
          </div>
        </section>

        <SellerCtaBand />
        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
