import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { RealtorAssociationVideoHub } from "../../components/RealtorAssociationVideoHub";
import { JsonLd } from "../../components/SEO/JsonLd";
import { ArrowRight, BadgeCheck, Check, FileText, MessageSquare, Shield } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { GlobalPartnerNetwork } from "../../components/GlobalPartnerNetwork";
import { AgencyPartnerForm } from "../../components/forms/AgencyPartnerForm";
import { MiamiRealtorsBadge } from "../../components/MiamiRealtorsBadge";
import { GlobalCorridor3D } from "../../components/GlobalCorridor3D";
import { FaqAccordion } from "../../components/FaqAccordion";
import { CONTACT } from "../../constants";
import "../../components/global-desk-hero.css";

const SERVICE_TIERS = [
  {
    id: "tier-5",
    name: "Hasta 5 Listings",
    description: "Para agencias que ofrecen a una selección curada de inmuebles prime visibilidad ante agentes compradores de la red del Sur de Florida.",
    includes: [
      "Alta a través de URG como broker de registro en Florida",
      "Colocación en el MIAMI International MLS (RWorld), sindicación internacional",
      "Sindicación a la red global de agentes y brokers partner",
      "Presentación bilingüe del inmueble (EN / ES)",
      "Acuerdo de referral escrito: relación con el cliente protegida",
    ],
  },
  {
    id: "tier-10",
    name: "Hasta 10 Listings",
    description: "Para agencias con cartera activa que requieren seguimiento continuo con agentes compradores e informes mensuales.",
    includes: [
      "Todo lo incluido en Hasta 5 Listings",
      "Coordinación dirigida con agentes compradores con mandatos LATAM",
      "Informe mensual de rendimiento por inmueble",
      "Dossier comprador en inglés personalizado por propiedad",
      "Gestión prioritaria de consultas y calificaciones",
    ],
  },
  {
    id: "tier-11",
    name: "11+ Listings y Promotores",
    description: "Para agencias con inventario amplio, mandatos de promotor o flujo recurrente de propiedades prime.",
    includes: [
      "Todo lo incluido en Hasta 10 Listings",
      "Sesiones de estrategia mensuales con Carlos",
      "Apoyo en coordinación con agentes de compradores estadounidenses",
      "Estructuras de cooperación por volumen para carteras y promotores",
      "Acceso estructurado al corredor de inversores LATAM y Sur de Florida",
    ],
  },
];

const PROCESS_STEPS = [
  {
    title: "Consulta de Agencia",
    body: "Envíe su inmueble o perfil de agencia a través del formulario. Nuestro equipo revisa cada solicitud de forma individual.",
  },
  {
    title: "Llamada de Revisión",
    body: "Evaluamos el encaje de mercado, los perfiles de comprador en Sur de Florida y si la activación tiene sentido comercial.",
  },
  {
    title: "Firma de Acuerdos",
    body: "Documentamos el alcance de activación y el acuerdo de referral escrito antes de publicar o compartir información.",
  },
  {
    title: "Exposición Activa",
    body: "Cuando el inmueble es elegible, United Realty Group coordina la colocación internacional mientras su agencia mantiene la relación local con el propietario.",
  },
];

const FAQ_ITEMS = [
  {
    q: "¿Tiene Carlos Uzcategui licencia para ejercer en España?",
    a: "No. Carlos tiene licencia exclusivamente en Florida (FL SL705771, United Realty Group). El alta en el MLS, la sindicación y la coordinación con agentes compradores son servicios del lado estadounidense. Las agencias españolas conservan su representación local en todo momento.",
  },
  {
    q: "¿Mi agencia mantiene la relación con el cliente?",
    a: "Sí, siempre. El acuerdo de referral protege la representación de su agencia frente al propietario. Su equipo dirige las visitas locales, la negociación y el cierre ante notario.",
  },
  {
    q: "¿Cómo se paga la comisión de referral al cierre?",
    a: "United Realty Group abona la comisión de referral a la agencia española en el momento del cierre según el acuerdo escrito firmado previamente. Los términos se acuerdan en privado propiedad por propiedad.",
  },
  {
    q: "¿En qué MLS entra realmente un inmueble español?",
    a: "El inventario internacional elegible se coloca en el MIAMI International MLS (RWorld), la plataforma de sindicación internacional de la asociación, con Carlos como principal de registro licenciado en Florida a través de United Realty Group, sujeto a normas del MLS y elegibilidad.",
  },
  {
    q: "¿Quién proporciona la fotografía, infografías y documentación?",
    a: "Los promotores y agencias de origen aportan fotografía profesional verificada, infografías, planos y documentación. Carlos y United Realty Group aportan la activación en Florida, el posicionamiento bilingüe y la gestión de cooperación broker a broker.",
  },
];

const AUDIENCE_CARDS = [
  {
    icon: FileText,
    title: "Propietarios en España",
    description: "Vendedores con propiedades prime que buscan visibilidad profesional en el mercado estadounidense más allá de los portales locales.",
  },
  {
    icon: Shield,
    title: "Agencias españolas",
    description: "Agencias que incorporan una capa documentada de exposición hacia Sur de Florida conservando íntegramente el mandato local.",
  },
  {
    icon: BadgeCheck,
    title: "Promotores y carteras",
    description: "Promotores con inventario de obra nueva o carteras prime que requieren un canal estructurado hacia agentes de EE. UU. y LATAM.",
  },
];

export default function EsSpainDeskPage() {
  const [activeTier, setActiveTier] = useState(1);
  const currentTier = SERVICE_TIERS[activeTier];

  return (
    <>
      <Helmet>
        <title>Global Desk — Exposición en Miami | Carlos Uzcategui</title>
        <meta name="description" content="Servicio B2B de exposición y referral para agencias y promotores en Sur de Florida. Usted mantiene el mandato local. Carlos Uzcategui, FL SL705771." />
        <link rel="canonical" href="https://homesprofessional.com/es/spain-desk" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/global-desk" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/global-desk" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/spain-desk" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/es/spain-desk" />
        <meta property="og:title" content="Global Desk — Exposición hacia Sur de Florida | Carlos Uzcategui" />
        <meta property="og:description" content="Dé a su agencia una ventaja en captación: exposición documentada hacia Sur de Florida para sus vendedores, conservando el mandato local. FL SL705771." />
        <meta property="og:image" content="https://homesprofessional.com/images/global-desk-hero-madrid-v2.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/global-desk-hero-madrid-v2.webp" />
      </Helmet>
      <JsonLd
        id="es-spain-desk-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: "https://homesprofessional.com/es" },
            { "@type": "ListItem", position: 2, name: "Global Desk", item: "https://homesprofessional.com/es/spain-desk" },
          ],
        }}
      />
      <JsonLd
        id="es-spain-desk-service"
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Global Desk — Servicio de Partnership para Agencias y Promotores",
          provider: { "@id": "https://homesprofessional.com/#agent" },
          serviceType: "Marketing Inmobiliario Internacional y Referral",
          description: "Servicio B2B para agencias y promotores españoles gestionado a través de United Realty Group como broker licenciado en Florida.",
          areaServed: ["Sur de Florida"],
          url: "https://homesprofessional.com/es/spain-desk",
          availableLanguage: ["English", "Spanish"],
        }}
      />
      <JsonLd
        id="es-spain-desk-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      <main id="main-content" className="min-h-screen overflow-x-hidden bg-limestone text-ink pb-28 lg:pb-0">
        <Navbar />

        {/* ── Sunlit Madrid Global Desk Hero ────────────────────── */}
        <section data-sticky-cta-guard className="global-desk-hero" aria-labelledby="es-spain-desk-heading">
          <div className="global-desk-hero-art" aria-hidden="true">
            <img
              src="/images/global-desk-hero-madrid-v2.webp"
              alt=""
              width={1920}
              height={1080}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="global-desk-hero-inner">
            <div className="global-desk-hero-copy">
              <h1 id="es-spain-desk-heading">
                Propiedad prime de España, activada para agentes de Miami.
              </h1>
              <p className="global-desk-hero-summary">
                Exposición documentada ante la red de 93,000 miembros del Sur de Florida para agencias y promotores españoles. Su equipo conserva el mandato y el cierre.
              </p>
              <div className="global-desk-hero-actions">
                <a href="#enviar-listing" className="editorial-btn-primary">
                  Enviar un listing o consulta
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="global-desk-hero-signature">
                Carlos Uzcategui · Florida Licensed Realtor® SL705771 · United Realty Group
              </p>
            </div>
            <div className="global-desk-hero-footer">
              <p className="global-desk-hero-geography">
                Madrid · Costa del Sol · Latinoamérica <ArrowRight size={14} aria-hidden="true" /> Miami
              </p>
              <p className="global-desk-hero-terms">
                Su equipo conserva el mandato local, la negociación y el cierre. Activación sujeta a elegibilidad y requisitos MLS.
              </p>
            </div>
          </div>
        </section>

        {/* ── Interactive 3D Transatlantic Corridor (ES) ────────── */}
        <section className="border-y border-stone-rule bg-alabaster px-6 py-16 md:py-24" aria-labelledby="es-corridor-3d-heading">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 max-w-2xl">
              <h2 id="es-corridor-3d-heading" className="editorial-section-title">
                El corredor bilateral Madrid, Costa del Sol y Miami
              </h2>
              <p className="mt-3 editorial-body">
                Explore cada nodo del modelo bilateral. Su agencia dirige la operación en origen mientras Carlos coordina la exposición profesional desde Florida.
              </p>
            </div>
            <GlobalCorridor3D lang="es" />
          </div>
        </section>

        {/* ── Para quién es el Global Desk ──────────────────────── */}
        <section className="border-b border-stone-rule bg-limestone px-6 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="editorial-section-title">Diseñado para mandatos prime</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {AUDIENCE_CARDS.map((card) => (
                <div key={card.title} className="editorial-surface editorial-surface-interactive rounded-md p-6">
                  <card.icon size={20} className="text-bronze" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl text-ink">{card.title}</h3>
                  <p className="mt-2.5 font-sans text-base leading-relaxed text-ink-muted">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Niveles de Activación & 4 Pasos (Sunlit) ──────────── */}
        <section className="border-b border-stone-rule bg-alabaster px-6 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-8">
              <div className="max-w-2xl">
                <h2 className="editorial-section-title">Estructura por volumen de cartera</h2>
                <p className="mt-3 editorial-body">
                  Acuerdos claros propiedad por propiedad, sin exclusividad de cartera y con términos confirmados por escrito antes de lanzar.
                </p>
              </div>
              <div className="editorial-tab-rail" role="tablist" aria-label="Niveles de activación">
                {SERVICE_TIERS.map((tier, idx) => (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTier === idx}
                    onClick={() => setActiveTier(idx)}
                    className="editorial-tab"
                  >
                    {tier.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-stone-rule bg-limestone p-6 md:p-8">
              <h3 className="font-serif text-2xl text-ink">{currentTier.name}</h3>
              <p className="mt-2.5 editorial-body">{currentTier.description}</p>
              <ul className="mt-5 grid gap-3 border-t border-stone-rule pt-5 sm:grid-cols-2">
                {currentTier.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-sans text-base text-ink">
                    <Check size={16} className="mt-1 shrink-0 text-bronze" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 border-t border-stone-rule pt-14">
              <h2 className="editorial-section-title">Cuatro pasos desde la consulta hasta el cierre</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.title} className="editorial-surface rounded-md p-6">
                    <h3 className="font-serif text-xl text-ink">{step.title}</h3>
                    <p className="mt-2.5 font-sans text-sm leading-relaxed text-ink-muted">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <MiamiRealtorsBadge lang="es" variant="light" className="mt-12" />
          </div>
        </section>

        {/* ── MIAMI REALTORS® Video Hub ─────────────────────────── */}
        <RealtorAssociationVideoHub variant="global-desk" lang="es" />

        {/* ── Formulario de Agencia (Sunlit Travertine + Alabaster) ─ */}
        <section className="scroll-mt-24 border-t border-stone-rule bg-travertine px-6 py-16 md:py-24" id="enviar-listing">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="editorial-section-title">Envíe un listing o consulta de agencia</h2>
              <p className="mx-auto mt-3 editorial-body text-center">
                Para agencias españolas, promotores y profesionales con mandato de origen. Todas las solicitudes son confidenciales y se revisan propiedad por propiedad.
              </p>
            </div>
            <div className="rounded-lg border border-stone-rule bg-alabaster p-5 shadow-[0_18px_44px_rgba(18,27,40,0.06)] sm:p-8">
              <AgencyPartnerForm />
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={CONTACT.whatsappSpain}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn-primary"
              >
                <MessageSquare size={16} />
                WhatsApp España +34 646 85 30 78
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="font-sans text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </section>

        {/* ── FAQ & Marco Regulatorio (Sunlit) ──────────────────── */}
        <section className="border-t border-stone-rule bg-limestone px-6 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center editorial-section-title">Preguntas frecuentes</h2>
            <div className="mt-8 rounded-md border border-stone-rule bg-alabaster px-6 py-2 md:px-10">
              <FaqAccordion faqs={FAQ_ITEMS} tone="light" defaultOpen={0} />
            </div>

            <div className="mt-10 border-t border-stone-rule pt-6">
              <div className="flex items-center gap-2 font-sans text-sm font-semibold text-ink">
                <BadgeCheck size={16} className="shrink-0 text-bronze" />
                <span>Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity</span>
              </div>
              <p className="mt-3 font-sans text-xs leading-relaxed text-ink-muted">
                Los servicios de corretaje inmobiliario en Florida son proporcionados a través de United Realty Group (URG). Carlos Uzcategui es REALTOR® y titular de la licencia de Florida SL705771, afiliado a United Realty Group. No está licenciado como broker inmobiliario en España. La exposición en el MLS, la sindicación, la compensación por referral y la cooperación están sujetas a normas MLS, aprobación del broker, elegibilidad del inmueble y acuerdos escritos previos. No se garantizan compradores, ofertas ni cierres.
              </p>
            </div>
          </div>
        </section>

        <GlobalPartnerNetwork lang="es" />

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
