import { Consultation } from "../../components/Consultation";
import { Helmet } from "react-helmet-async";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { BadgeCheck, Download } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { CONTACT, LEAD_MAGNETS } from "../../constants";

export default function BuyerThanksPage() {
  const [params] = useSearchParams();
  // GILMAR Spain Desk buyers share this conversion URL (GA4 lead event fires here)
  // but must not be told they requested a buyer brief.
  if (params.get("desk") === "gilmar-spain") return <GilmarBuyerThanks es={params.get("lang") === "es"} />;
  return (
    <>
      <Helmet>
        <title>Buyer Brief Requested | HomesProfessional.com</title>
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
            <h1 className="mt-4 font-serif text-4xl text-white">Buyer brief requested.</h1>
            <p className="mx-auto mt-6 max-w-lg font-sans text-base leading-relaxed text-white/60">
              Our team will prepare a Miami buyer brief tailored to your neighborhoods, budget, and timeline. We’ll contact you to review the next steps.
            </p>
            <Consultation initial="buyer" />
            <div className="mx-auto mt-8 max-w-md border border-gold/25 bg-gold/5 p-6 text-left">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">While You Wait</p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-white/70">
                {LEAD_MAGNETS.buyerBrief.description}
              </p>
              <a
                href={LEAD_MAGNETS.buyerBrief.url}
                download
                className="mt-4 inline-flex items-center gap-2 border border-gold/40 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-gold transition-colors hover:bg-gold/10"
              >
                <Download size={13} />
                Download Buyer Brief — PDF
              </a>
            </div>
            <p className="mx-auto mt-8 max-w-lg font-sans text-sm text-white/70">
              For Spanish-speaking clients — Carlos is bilingual. WhatsApp directly in English or Spanish.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href={CONTACT.whatsappUS}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy transition-opacity hover:opacity-90"
              >
                WhatsApp Carlos
              </a>
              <a
                href="/listings"
                className="border border-white/20 px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                Browse Active Listings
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

function GilmarBuyerThanks({ es }: { es: boolean }) {
  return (
    <>
      <Helmet>
        <title>{es ? "Solicitud Recibida | GILMAR España" : "Request Received | GILMAR Spain Desk"}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay">
        <Navbar />
        <section className="flex min-h-[75vh] items-center justify-center bg-navy-deep py-24">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center bg-gold/15">
              <BadgeCheck size={34} className="text-gold" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
              {es ? "Confirmado · GILMAR España" : "Confirmed · GILMAR Spain Desk"}
            </p>
            <h1 className="mt-4 font-serif text-4xl text-white">
              {es ? "Solicitud de acceso recibida." : "Portfolio access requested."}
            </h1>
            <p className="mx-auto mt-6 max-w-lg font-sans text-base leading-relaxed text-white/70">
              {es
                ? "Nuestro equipo revisará su zona, tipo de activo y presupuesto, y coordinará el acceso guiado a la cartera de GILMAR en España. Recibirá una confirmación por correo."
                : "Our team will review your target region, asset type and budget, and coordinate guided access to GILMAR’s Spain portfolio. A confirmation is on its way to your email."}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={CONTACT.whatsappSpain}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy transition-opacity hover:opacity-90"
              >
                {es ? "WhatsApp España +34" : "WhatsApp Spain line +34"}
              </a>
              <a
                href="/gilmar-spain#spain-idx"
                className="border border-white/20 px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                {es ? "Volver al catálogo España" : "Back to the Spain portfolio"}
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
