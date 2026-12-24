import { useEffect, useState } from "react";
import { Consultation } from "../../components/Consultation";
import { Helmet } from "react-helmet-async";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { BadgeCheck, Download } from "lucide-react";
import { CONTACT, LEAD_MAGNETS } from "../../constants";
import {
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
        <title>Request Received | HomesProfessional.com</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay">
        <Navbar />
        <section className="flex min-h-[75vh] items-center justify-center bg-navy-deep pb-24 pt-32">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <BadgeCheck size={40} aria-hidden="true" className="mx-auto text-gold" />
            <h1 className="mt-6 font-serif text-4xl text-white sm:text-5xl">Carlos has your request.</h1>
            <p className="mx-auto mt-6 max-w-lg font-sans text-lg leading-relaxed text-white/85">
              He looks at recent sales close to your home, then contacts you the way you chose. There is no commitment to list.
            </p>
            {planContext && (planContext.city || planContext.propertyType || planContext.timeline) && (
              <div
                data-testid="attached-plan-context"
                className="mx-auto mt-6 max-w-lg rounded-lg border border-gold/30 bg-white/[0.04] p-5 text-left text-white"
              >
                <p className="font-sans text-base font-semibold text-gold">
                  What Carlos received
                </p>
                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  {planContext.city && (
                    <div>
                      <dt className="font-sans text-base font-semibold text-white/60">City</dt>
                      <dd className="text-white">{planContext.city}</dd>
                    </div>
                  )}
                  {planContext.propertyType && (
                    <div>
                      <dt className="font-sans text-base font-semibold text-white/60">Property type</dt>
                      <dd className="text-white">{planContext.propertyType}</dd>
                    </div>
                  )}
                  {planContext.timeline && (
                    <div>
                      <dt className="font-sans text-base font-semibold text-white/60">Timeline</dt>
                      <dd className="text-white">{planContext.timeline}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
            <Consultation initial="valuation" />
            <div className="mx-auto mt-8 max-w-md border border-gold/25 bg-gold/5 p-6 text-left">
              <p className="font-sans text-base font-semibold text-gold">While you wait</p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-white/70">
                {LEAD_MAGNETS.sellerNetSheet.description}
              </p>
              <a
                href={LEAD_MAGNETS.sellerNetSheet.url}
                download
                className="mt-4 inline-flex items-center gap-2 border border-gold/40 px-5 py-2.5 font-sans text-base font-semibold text-gold transition-colors hover:bg-gold/10"
              >
                <Download size={13} />
                Download the net sheet (PDF)
              </a>
            </div>
            <p className="mx-auto mt-8 max-w-lg font-sans text-sm text-white/70">
              Prefer to talk now?
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href={CONTACT.whatsappUS}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold px-8 py-3 font-sans text-base font-semibold text-navy transition-opacity hover:opacity-90"
              >
                WhatsApp {CONTACT.phoneUS}
              </a>
              <a
                href="/sell"
                className="border border-white/20 px-8 py-3 font-sans text-base font-semibold text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                Back to selling
              </a>
            </div>
            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="font-sans text-base font-semibold text-white/70">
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
