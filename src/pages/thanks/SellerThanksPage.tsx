import { useEffect, useState } from "react";
import { Consultation } from "../../components/Consultation";
import { Helmet } from "react-helmet-async";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { BadgeCheck, Download } from "lucide-react";
import { CONTACT, LEAD_MAGNETS } from "../../constants";
import {
  formatChannelLabel,
  readSellerPlanContext,
  type SellerPlanContext,
} from "../../lib/sellerPlanContext";

export default function SellerThanksPage() {
  const [planContext, setPlanContext] = useState<SellerPlanContext | null>(null);

  useEffect(() => {
    setPlanContext(readSellerPlanContext());
  }, []);

  return (
    <>
      <Helmet>
        <title>Seller Strategy Review Requested | HomesProfessional.com</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay">
        <Navbar />
        <section className="flex min-h-[75vh] items-center justify-center bg-navy-deep py-24">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center bg-gold/15">
              <BadgeCheck size={34} className="text-gold" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Confirmed</p>
            <h1 className="mt-4 font-serif text-4xl text-white">Strategy review requested.</h1>
            <p className="mx-auto mt-6 max-w-lg font-sans text-base leading-relaxed text-white/75">
              Our team reviews your property and selling priorities, then contacts you to arrange your private seller strategy conversation. No listing commitment is required.
            </p>
            {planContext && (
              <div
                data-testid="attached-plan-context"
                className="mx-auto mt-6 max-w-lg rounded-lg border border-gold/30 bg-white/[0.04] p-5 text-left text-white"
              >
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
                  Attached to your private pricing review
                </p>
                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  {planContext.city && (
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-[0.08em] text-white/60">Market</dt>
                      <dd className="text-white">{planContext.city}</dd>
                    </div>
                  )}
                  {planContext.propertyType && (
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-[0.08em] text-white/60">Property type</dt>
                      <dd className="text-white">{planContext.propertyType}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-white/60">Channel focus</dt>
                    <dd className="text-white">{formatChannelLabel(planContext.focusChannel, "en")}</dd>
                  </div>
                  {planContext.timeline && (
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-[0.08em] text-white/60">Timeline</dt>
                      <dd className="text-white">{planContext.timeline}</dd>
                    </div>
                  )}
                </dl>
                <p className="mt-3 text-xs text-white/65">
                  Carried forward locally without placing personal details in the URL.
                </p>
              </div>
            )}
            <Consultation initial="valuation" />
            <div className="mx-auto mt-8 max-w-md border border-gold/25 bg-gold/5 p-6 text-left">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">While You Wait</p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-white/70">
                {LEAD_MAGNETS.sellerNetSheet.description}
              </p>
              <a
                href={LEAD_MAGNETS.sellerNetSheet.url}
                download
                className="mt-4 inline-flex items-center gap-2 border border-gold/40 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-gold transition-colors hover:bg-gold/10"
              >
                <Download size={13} />
                Download Net Sheet — PDF
              </a>
            </div>
            <p className="mx-auto mt-8 max-w-lg font-sans text-sm text-white/70">
              For immediate questions or to speak with Carlos directly:
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href={CONTACT.whatsappUS}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy transition-opacity hover:opacity-90"
              >
                WhatsApp {CONTACT.phoneUS}
              </a>
              <a
                href="/sell"
                className="border border-white/20 px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                Return to Seller Desk
              </a>
            </div>
            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                {CONTACT.licenseDisplay} · United Realty Group · Equal Housing Opportunity
              </p>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
