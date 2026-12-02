import { useState } from "react";
import { JsonLd } from "../../components/SEO/JsonLd";
import { ReferralIntakeForm } from "../../components/forms/ReferralIntakeForm";
import { Helmet } from "react-helmet-async";
import { RealtorAssociationVideoHub } from "../../components/RealtorAssociationVideoHub";
import { ArrowRight, BadgeCheck, Check, Download, ExternalLink } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { MiamiRealtorsBadge } from "../../components/MiamiRealtorsBadge";
import { FaqAccordion } from "../../components/FaqAccordion";
import { CONTACT, LEAD_MAGNETS, ASSOCIATION_STATS } from "../../constants";
import "../../components/agent-partner-hero.css";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://homesprofessional.com/" },
    { "@type": "ListItem", position: 2, name: "Español", item: "https://homesprofessional.com/es" },
    { "@type": "ListItem", position: 3, name: "Agentes", item: "https://homesprofessional.com/es/agentes" },
  ],
};

const TRACKS = [
  {
    id: "vendedores",
    label: "Referencias de vendedores",
    title: "Referencias de vendedores para Miami y Sur de Florida",
    summary:
      "Vendedores en España o Latinoamérica con propiedades en Florida. El acuerdo de referral se firma por escrito antes de presentar al cliente.",
    points: [
      "Agencias españolas con clientes propietarios de activos en Florida",
      "Agencias latinoamericanas con propietarios en Miami que desean vender",
      "Promotores con unidades disponibles en desarrollos del Sur de Florida",
      "Honorarios de referral documentados por escrito y abonados al cierre vía URG",
    ],
  },
  {
    id: "compradores",
    label: "Referencias de compradores",
    title: "Referencias de compradores e inversores internacionales",
    summary:
      "Familias en reubicación, profesionales e inversores que desean adquirir en Miami-Dade, Broward o Palm Beach con representación bilingüe completa.",
    points: [
      "Acceso completo al MLS de Miami and South Florida REALTORS®",
      "Análisis de comparables cerrados, reservas de condominio y seguros",
      "Comunicación directa con el agente de origen en cada hito del proceso",
      "Protección contractual y coordinación de cierre a distancia",
    ],
  },
] as const;

const ES_AGENTS_FAQS = [
  {
    q: "¿Puede Carlos listar propiedades en España?",
    a: "Carlos tiene licencia exclusivamente en Florida (SL705771), no en España. Actúa como principal licenciado en Florida para propiedades internacionales elegibles que se activan hacia el ecosistema de Miami, mientras la agencia local conserva el mandato y el cierre.",
  },
  {
    q: "¿Qué sucede si el comprador que refiero no cierra?",
    a: "El honorario de referral se abona al cierre según el acuerdo escrito firmado previamente. Si la transacción no se cierra, no se genera honorario.",
  },
  {
    q: "¿Acepta referencias de propiedades fuera del Sur de Florida?",
    a: "El área principal es Miami-Dade, Broward y Palm Beach. Para otras jurisdicciones de Florida, la coordinación se respalda en la red estatal de 19 ubicaciones de oficinas de United Realty Group.",
  },
  {
    q: "¿En qué idiomas opera el equipo?",
    a: "Inglés y español con fluidez nativa, coordinando operaciones en horarios de EE. UU. (EST), Europa (CET) y Latinoamérica.",
  },
] as const;

export default function EsAgentesPage() {
  const [activeTrack, setActiveTrack] = useState(0);
  const currentTrack = TRACKS[activeTrack];

  return (
    <>
      <Helmet>
        <title>Red de Colaboradores · Carlos Uzcategui</title>
        <meta
          name="description"
          content="Colaboraciones bilaterales para agentes en España, Florida y Latinoamérica. Red de 93.000 agentes de Miami REALTORS®. Honorarios confirmados por escrito."
        />
        <link rel="canonical" href="https://homesprofessional.com/es/agentes" />
        <meta property="og:title" content="Red de Colaboradores · Carlos Uzcategui, REALTOR® · Licencia de Florida SL705771" />
        <meta property="og:description" content="Colaboraciones bilaterales para agentes y agencias en España, Florida y Latinoamérica. Acceso a la red de 93.000 agentes de Miami and South Florida REALTORS®." />
        <meta property="og:url" content="https://homesprofessional.com/es/agentes" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Red de Colaboradores · Carlos Uzcategui · FL SL705771" />
        <meta name="twitter:description" content="Colaboraciones bilaterales para agentes en España, Florida y Latinoamérica. 93.000 agentes de Miami REALTORS®. Honorarios de referral confirmados." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/agentes" />
      </Helmet>
      <JsonLd id="es-agentes-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />

        {/* ─── Sunlit Architectural Agents Hero ─────────────────── */}
        <section className="agent-partner-hero" aria-labelledby="es-agentes-heading">
          <div className="agent-partner-art" aria-hidden="true">
            <img
              src="/images/urg-corporate-hq-aerial.jpg"
              alt=""
              width={1600}
              height={1000}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="agent-partner-layout">
            <div className="agent-partner-copy">
              <h1 id="es-agentes-heading">
                Su cliente en Miami. Su honorario, protegido por acuerdo escrito.
              </h1>
              <p className="agent-partner-summary">
                Colaboración bilateral directa con un profesional licenciado en Florida desde 2001. El acuerdo de referral se firma antes de presentar al cliente.
              </p>
              <div className="agent-partner-actions" data-sticky-cta-guard>
                <a href="#referral-form" className="editorial-btn-primary">
                  Enviar una referencia de colaboración
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="agent-partner-credentials">
                Carlos Uzcategui · Florida Licensed Realtor® SL705771 · United Realty Group · 93,000 miembros de la asociación
              </p>
            </div>
          </div>
        </section>

        {/* ─── Modelo de Colaboración Bilateral (Sunlit Alabaster) ─ */}
        <section className="border-t border-stone-rule bg-alabaster py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
              <div className="max-w-2xl">
                <h2 className="editorial-section-title">
                  Dos mercados. Un principal licenciado. Flujo bilateral.
                </h2>
                <p className="mt-3 editorial-body">
                  Carlos opera en Greater Miami a través de United Realty Group y coordina colaboraciones profesionales con agencias y promotores en España y Latinoamérica.
                </p>
              </div>
              <div className="editorial-tab-rail" role="tablist" aria-label="Rutas de colaboración">
                {TRACKS.map((tr, idx) => (
                  <button
                    key={tr.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTrack === idx}
                    onClick={() => setActiveTrack(idx)}
                    className="editorial-tab"
                  >
                    {tr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-stone-rule bg-limestone p-6 md:p-8">
              <h3 className="font-serif text-2xl text-ink">{currentTrack.title}</h3>
              <p className="mt-3 editorial-body">{currentTrack.summary}</p>
              <ul className="mt-6 grid gap-3 border-t border-stone-rule pt-6 sm:grid-cols-2">
                {currentTrack.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 font-sans text-base text-ink">
                    <Check size={16} className="mt-1 shrink-0 text-bronze" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Network Proof Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { value: ASSOCIATION_STATS.memberCount.toLocaleString("en-US"), label: "Miembros de la asociación" },
                { value: `${ASSOCIATION_STATS.internationalAgreements}+`, label: "Acuerdos internacionales" },
                { value: `${ASSOCIATION_STATS.globalWebsites}+`, label: "Portales globales (19 idiomas)" },
                { value: CONTACT.stats.urgAgents, label: "Agentes URG · 19 ubicaciones en FL" },
              ].map((s) => (
                <div key={s.label} className="rounded-md border border-stone-rule bg-alabaster p-5 text-center">
                  <p className="font-serif text-3xl text-ink tabular-nums">{s.value}</p>
                  <p className="mt-1.5 font-sans text-sm text-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>
            <MiamiRealtorsBadge lang="es" variant="light" className="mt-8" />
          </div>
        </section>

        {/* ─── MIAMI REALTORS® Video Hub ────────────────────────── */}
        <RealtorAssociationVideoHub variant="agents" lang="es" />

        {/* ─── FAQ para Agentes (Sunlit) ────────────────────────── */}
        <section className="border-t border-stone-rule bg-limestone py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-center editorial-section-title">
              Preguntas frecuentes de agentes colaboradores
            </h2>
            <div className="mt-8 rounded-md border border-stone-rule bg-alabaster px-6 py-2 md:px-10">
              <FaqAccordion faqs={ES_AGENTS_FAQS} tone="light" defaultOpen={0} />
            </div>
          </div>
        </section>

        {/* ─── Sunlit Referral Intake Desk ──────────────────────── */}
        <section id="referral-form" className="scroll-mt-24 border-t border-stone-rule bg-travertine py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-10 text-center">
              <h2 className="editorial-section-title">
                Envíe su primera referencia. La conversación empieza aquí.
              </h2>
              <p className="mx-auto mt-3 editorial-body text-center">
                Confirmamos el encaje del cliente, documentamos por escrito los términos del acuerdo de colaboración y definimos el plan de acción.
              </p>
            </div>

            <div className="rounded-lg border border-stone-rule bg-alabaster p-5 shadow-[0_18px_44px_rgba(18,27,40,0.06)] sm:p-8">
              <ReferralIntakeForm language="es" />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={CONTACT.whatsappSpain}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-stone-rule bg-alabaster px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors duration-200 hover:border-bronze hover:text-bronze"
              >
                <ExternalLink size={14} className="text-bronze" />
                WhatsApp España +34 646 85 30 78
              </a>
              <a
                href={CONTACT.whatsappUS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-stone-rule bg-alabaster px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors duration-200 hover:border-bronze hover:text-bronze"
              >
                <ExternalLink size={14} className="text-bronze" />
                WhatsApp EE. UU. +1 954-865-6622
              </a>
              <a
                href={LEAD_MAGNETS.spainActivation.url}
                download
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink"
              >
                <Download size={15} />
                Descargar metodología MLS (PDF)
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-center editorial-meta">
              <BadgeCheck size={15} className="shrink-0 text-bronze" />
              <span>Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity</span>
            </div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
