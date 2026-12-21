import { useEffect } from "react";
import { SellerIntakeForm } from "../../components/forms/SellerIntakeForm";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { ChevronRight, MessageSquare, BadgeCheck } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { HeroSellerForm } from "../../components/HeroSellerForm";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { DesktopStickyCTA } from "../../components/DesktopStickyCTA";
import { ExitIntentModal } from "../../components/ExitIntentModal";
import { SellerNetCalculator } from "../../components/SellerNetCalculator";
import { GlobalPartnerNetwork } from "../../components/GlobalPartnerNetwork";
import { MiamiRealtorsBadge } from "../../components/MiamiRealtorsBadge";
import { CONTACT } from "../../constants";
import { HouseBotHero } from "../../components/housebot/HouseBotHero";
import { EsCityLinks } from "../../components/es/EsCityLinks";
import { SampleSellerReviewCard } from "../../components/SampleSellerReviewCard";
import "../../components/homepage-seller-hero.css";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: "https://homesprofessional.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Español",
      item: "https://homesprofessional.com/es",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Vender",
      item: "https://homesprofessional.com/es/vender",
    },
  ],
};

const STEPS = [
  {
    number: "01",
    // TODO: native Madrid editor review
    label: "Posicionar",
    // TODO: native Madrid editor review
    description:
      "Análisis comparativo de precios, identificación del perfil de comprador y definición del argumento de venta antes de activar ningún canal de distribución.",
  },
  {
    number: "02",
    // TODO: native Madrid editor review
    label: "Preparar",
    // TODO: native Madrid editor review
    description:
      "Orientación sobre presentación, coordinación de fotografía profesional y verificación de la exactitud de los datos en el MLS antes del lanzamiento.",
  },
  {
    number: "03",
    // TODO: native Madrid editor review
    label: "Lanzar",
    // TODO: native Madrid editor review
    description:
      "Activación en el MLS de Miami y Sur de Florida a través de United Realty Group, con distribución elegible a 200+ portales globales en 19 idiomas.",
  },
  {
    number: "04",
    // TODO: native Madrid editor review
    label: "Activar",
    // TODO: native Madrid editor review
    description:
      "Contacto dirigido con agentes de compradores, activación de canales de referencia internacionales y alcance específico al mercado de España y Latinoamérica.",
  },
  {
    number: "05",
    // TODO: native Madrid editor review
    label: "Negociar",
    // TODO: native Madrid editor review
    description:
      "Análisis de ofertas, estrategia de condiciones, gestión del período de inspección y coordinación del cierre hasta la firma ante notario.",
  },
];

const DISTRIBUTION_STATS = [
  {
    value: "200+",
    // TODO: native Madrid editor review
    label: "Portales Globales",
  },
  {
    value: "19",
    // TODO: native Madrid editor review
    label: "Idiomas",
  },
  {
    value: "260+",
    // TODO: native Madrid editor review
    label: "MLSs en EE. UU.",
  },
  {
    value: "3.500+",
    label: "Agentes URG · 19 sedes en Florida",
  },
];

export default function EsVenderPage() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Helmet>
        {/* TODO: native Madrid editor review */}
        <title>Vender en Sur de Florida | Estrategia de Venta</title>
        {/* TODO: native Madrid editor review */}
        <meta
          name="description"
          content="Vendedores en Sur de Florida: su listado entra en el ecosistema del MLS en el que trabajan a diario más de 90.000 agentes, con 200+ portales. FL SL705771."
        />
        <link
          rel="canonical"
          href="https://homesprofessional.com/es/vender"
        />
        <meta property="og:title" content="Vender en Sur de Florida | Carlos Uzcategui" />
        <meta property="og:description" content="Vendedores en Sur de Florida. Ecosistema MLS de Miami and South Florida REALTORS® (93.000 miembros), 200+ portales. FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/es/vender" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vender en Sur de Florida | Carlos Uzcategui" />
        <meta name="twitter:description" content="Ecosistema MLS de Miami and South Florida REALTORS® (93.000 miembros), 200+ portales globales. United Realty Group · FL SL705771." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/vender" />
      </Helmet>
      <JsonLd id="es-vender-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen bg-white-soft pb-20 lg:pb-0">
        <Navbar />

        {/* ─── Hero (Daylight Proof-First) ───────────────────────── */}
        <section
          data-hp-entry="EsVenderHero"
          className="hero-root hp-seller-hero"
          aria-labelledby="es-vender-hero-heading"
        >
          <div className="hp-seller-utility">
            <span>Asesoría de Venta · Sur de Florida</span>
            <div className="hp-seller-utility-links">
              <a href="/global-desk?lang=es">Miami Global Desk (España y LATAM) ↗</a>
              <a href="/es">Inicio en Español ↗</a>
            </div>
          </div>

          <div className="hp-seller-intro">
            <div className="hp-seller-left">
              <p className="hp-seller-kicker">
                Estrategia de Venta · Sur de Florida · United Realty Group
              </p>
              <h1 id="es-vender-hero-heading">
                Vea su rango de precio, ingreso neto y calendario{" "}
                <em>antes de publicar.</em>
              </h1>
              <p className="hp-seller-sub">
                Precio, neteo estimado con impuestos documentales de Broward o Miami-Dade y estrategia de negociación dirigida por Carlos Uzcategui — 25 años en el Sur de Florida — antes de firmar exclusividad.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#informe"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0b1e3f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#142d59]"
                >
                  Solicitar Revisión Privada de Venta
                  <ChevronRight size={15} />
                </a>
                <a
                  href={CONTACT.whatsappUSEs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#d6cfc2] bg-white px-5 py-3 text-sm font-semibold text-[#0b1e3f] transition-colors hover:border-[#80663c]"
                >
                  <MessageSquare size={15} className="text-[#80663c]" />
                  WhatsApp directo
                </a>
              </div>

              <ul className="hp-seller-benefits" aria-label="Qué incluye su revisión privada">
                <li>
                  <BadgeCheck size={14} aria-hidden="true" />
                  Rango de precio sustentado
                </li>
                <li>
                  <BadgeCheck size={14} aria-hidden="true" />
                  Cálculo neto por condado
                </li>
                <li>
                  <BadgeCheck size={14} aria-hidden="true" />
                  Sin compromiso previo
                </li>
              </ul>

              <div className="hp-seller-accountability">
                <img
                  src={CONTACT.headshotSmall}
                  alt="Carlos Uzcategui, asociado de ventas licenciado en Florida SL705771"
                  width={56}
                  height={56}
                  loading="eager"
                />
                <div>
                  <p className="hp-seller-accountability-name">
                    Carlos Uzcategui · FL REALTOR® SL705771
                  </p>
                  <p className="hp-seller-accountability-meta">
                    United Realty Group · CLHMS · Certified Seller Rep · Licenciado desde 2001
                  </p>
                </div>
              </div>
            </div>

            <div className="hp-seller-right">
              <SampleSellerReviewCard lang="es" ctaHref="#informe" />
            </div>
          </div>

          <div className="hp-seller-shell hp-seller-lower">
            <details>
              <summary>Consultar al asistente de Miami Desk</summary>
              <div className="pt-3">
                <HouseBotHero variant="sellers" lang="es" />
              </div>
            </details>
          </div>
        </section>
        <section id="informe" className="scroll-mt-24 bg-ivory px-4 py-12">
         <div className="mx-auto max-w-2xl"><h2 className="mb-5 font-serif text-3xl text-navy">¿En cuánto podría vender y cuánto le quedaría?</h2>
          <SellerIntakeForm sourcePage="es-vender" es />
         </div>
        </section>

        {/* ─── Selling Process ──────────────────────────────────── */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-12 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
                {/* TODO: native Madrid editor review */}
                Proceso de Venta
              </p>
              <h2 className="mt-3 font-serif text-3xl text-navy-deep">
                {/* TODO: native Madrid editor review */}
                Cinco etapas. Una sola referencia de contacto.
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-5">
              {STEPS.map((step) => (
                <div key={step.number} className="flex flex-col gap-3">
                  <div className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
                    {step.number}
                  </div>
                  <div className="font-serif text-xl text-navy-deep">
                    {step.label}
                  </div>
                  <p className="font-sans text-sm leading-relaxed text-navy-deep/60">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Distribution Proof Strip ─────────────────────────── */}
        <section className="bg-navy-deep py-16">
          <div className="mx-auto max-w-4xl px-6">
            <p className="mb-10 text-center font-mono text-xs uppercase tracking-[0.12em] text-gold">
              {/* TODO: native Madrid editor review */}
              Alcance de Distribución Verificado
            </p>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {DISTRIBUTION_STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-serif text-4xl text-white">
                    {stat.value}
                  </div>
                  <div className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-gold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              {/* TODO: native Madrid editor review */}
              Fuentes: Miami and South Florida REALTORS® (anuncio de fusión, abril de 2026) · RPR · United Realty Group (urgfl.com)
            </p>
            <MiamiRealtorsBadge lang="es" variant="dark" className="mt-10" />
          </div>
        </section>

        {/* ─── Market Context ───────────────────────────────────── */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
                  {/* TODO: native Madrid editor review */}
                  Red de Distribución
                </p>
                <h3 className="mt-3 font-serif text-2xl text-navy-deep">
                  {/* TODO: native Madrid editor review */}
                  Su exclusiva, en todos los mercados relevantes.
                </h3>
                <p className="mt-4 font-sans text-sm leading-relaxed text-navy-deep/60">
                  {/* TODO: native Madrid editor review */}
                  A través de United Realty Group y la red de la Asociación de
                  REALTORS® de Miami y Sur de Florida, cada exclusiva entra en
                  el ecosistema del MLS en el que trabajan a diario más de
                  90.000 agentes del Sur de Florida. Los 437+ acuerdos internacionales y los 11
                  intercambios de MLS amplifican ese alcance a compradores de
                  Europa, Latinoamérica y Asia.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
                  {/* TODO: native Madrid editor review */}
                  Presencia Institucional
                </p>
                <h3 className="mt-3 font-serif text-2xl text-navy-deep">
                  {/* TODO: native Madrid editor review */}
                  25 años de operaciones en el mismo mercado.
                </h3>
                <p className="mt-4 font-sans text-sm leading-relaxed text-navy-deep/60">
                  Licencia FL SL705771 activa desde hace 25 años. United Realty
                  Group opera 19 ubicaciones de oficinas en Florida con más de 3.500 agentes.
                  Esa red respalda la cooperación con agentes de compradores en
                  todo el estado.
                </p>
              </div>
            </div>
          </div>
        </section>

        <EsCityLinks />

        <SellerNetCalculator sourcePage="es-vender" lang="es" />

        {/* ─── CTA Band ─────────────────────────────────────────── */}
        {/* id="contact": landing anchor for MobileStickyCTA's Spanish "Vender
            mi casa" pill and the /es homepage Distribution CTA — without it
            both links scrolled nowhere on this page. */}
        <section id="contact" className="scroll-mt-24 bg-gold py-14">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="font-serif text-3xl text-navy-deep">
              {/* TODO: native Madrid editor review */}
              ¿Listo para posicionar su propiedad en Sur de Florida?
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-navy-deep">
              {/* TODO: native Madrid editor review */}
              La revisión privada de estrategia de venta es gratuita y sin
              compromiso de exclusiva. Cubre análisis de precio, calendario de
              lanzamiento y perfil de comprador objetivo.
            </p>
            <div className="mx-auto mt-8 max-w-xl">
              <HeroSellerForm lang="es" progressiveDesktop captionOnLight sourcePage="es-vender" />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href={CONTACT.whatsappUSEs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-navy-deep/30 px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-colors hover:border-navy-deep hover:bg-navy-deep/5"
              >
                <MessageSquare size={14} />
                {/* TODO: native Madrid editor review */}
                WhatsApp EE.UU.
              </a>
              <a
                href={CONTACT.whatsappSpain}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-navy-deep/30 px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-colors hover:border-navy-deep hover:bg-navy-deep/5"
              >
                <MessageSquare size={14} />
                {/* TODO: native Madrid editor review */}
                WhatsApp España
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep">
              <div className="flex items-center gap-2">
                <BadgeCheck size={14} className="text-navy-deep/70" />
                <span>Confidencial · Profesionales con Licencia · Igualdad de Acceso a la Vivienda</span>
              </div>
              <a href={`mailto:${CONTACT.email}`} className="text-navy-deep underline hover:text-navy-deep">
                {CONTACT.email}
              </a>
            </div>
          </div>
        </section>

        <GlobalPartnerNetwork lang="es" />

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA lang="es" />
        <ExitIntentModal lang="es" />
      </main>
    </>
  );
}
