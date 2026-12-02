import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { ArrowRight, BadgeCheck, MessageSquare } from "lucide-react";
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
import { EsCityLinks } from "../../components/es/EsCityLinks";
import "../../components/sellers-reach-hero.css";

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
    label: "Posicionar",
    description:
      "Análisis comparativo de precios, identificación del perfil de comprador y definición del argumento de venta antes de activar canales de distribución.",
  },
  {
    label: "Preparar",
    description:
      "Orientación sobre presentación, fotografía profesional y verificación de los datos del MLS antes del lanzamiento.",
  },
  {
    label: "Lanzar",
    description:
      "Activación en el MLS de Miami y Sur de Florida a través de United Realty Group, con distribución elegible a 200+ portales globales en 19 idiomas.",
  },
  {
    label: "Activar",
    description:
      "Contacto dirigido con agentes compradores y activación de canales internacionales hacia España y Latinoamérica.",
  },
  {
    label: "Negociar",
    description:
      "Análisis de ofertas, estrategia de condiciones, gestión de inspecciones y coordinación del cierre hasta la firma.",
  },
];

const DISTRIBUTION_STATS = [
  { value: "200+", label: "Portales globales" },
  { value: "19", label: "Idiomas" },
  { value: "260+", label: "MLSs en EE. UU." },
  { value: "3,500+", label: "Agentes URG · 19 ubicaciones en Florida" },
];

export default function EsVenderPage() {
  return (
    <>
      <Helmet>
        <title>Vender en Sur de Florida | Estrategia de Venta</title>
        <meta
          name="description"
          content="Representación de vendedores en Sur de Florida. Su listado entra en el ecosistema del MLS en el que trabajan a diario más de 90.000 agentes del Sur de Florida, con 200+ portales. Carlos Uzcategui, FL SL705771."
        />
        <link rel="canonical" href="https://homesprofessional.com/es/vender" />
        <meta property="og:title" content="Vender en Sur de Florida | Estrategia de Venta | Carlos Uzcategui" />
        <meta property="og:description" content="Representación de vendedores en Sur de Florida. Ecosistema MLS de la Asociación de REALTORS® de Miami y Sur de Florida (93.000 miembros), 200+ portales globales. Carlos Uzcategui, REALTOR® FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/es/vender" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vender en Sur de Florida | Estrategia de Venta | Carlos Uzcategui" />
        <meta name="twitter:description" content="Ecosistema MLS de la Asociación de REALTORS® de Miami y Sur de Florida (93.000 miembros), 200+ portales globales. United Realty Group · FL SL705771." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/sell" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/vender" />
      </Helmet>
      <JsonLd id="es-vender-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />

        {/* ─── Sunlit Seller Hero ───────────────────────────────── */}
        <section className="seller-reach-hero" aria-labelledby="es-vender-heading">
          <img
            src="/images/sellers-waterfront-20260904.webp"
            alt=""
            aria-hidden="true"
            width={1600}
            height={1200}
            fetchPriority="high"
            decoding="async"
            className="seller-reach-backdrop"
          />
          <div className="seller-reach-layout">
            <div className="seller-reach-copy">
              <h1 id="es-vender-heading">
                El precio final depende de quién ve el listado.
              </h1>
              <p className="seller-reach-subtitle">
                Precio, mercadeo y negociación con agentes compradores, dirigidos por 25 años de práctica en el Sur de Florida.
              </p>
              <div className="seller-reach-actions" data-sticky-cta-guard>
                <a href="#contact" className="editorial-btn-primary">
                  Solicitar Revisión Privada de Estrategia
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="seller-reach-reassurance">
                United Realty Group · CLHMS · Certified Seller Rep · FL SL705771
              </p>
            </div>
          </div>
        </section>

        {/* ─── Selling Process ──────────────────────────────────── */}
        <section className="border-t border-stone-rule bg-alabaster py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 max-w-2xl">
              <h2 className="editorial-section-title">
                Cinco etapas. Una sola referencia de contacto.
              </h2>
              <p className="mt-3 editorial-body">
                Cada operación se estructura antes de salir al mercado para proteger precio, tiempos y condiciones de cierre.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {STEPS.map((step) => (
                <div key={step.label} className="editorial-surface rounded-md p-5">
                  <h3 className="font-serif text-xl text-ink">{step.label}</h3>
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Distribution Proof Strip (Sunlit Travertine) ─────── */}
        <section className="border-t border-stone-rule bg-travertine py-16 md:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-center editorial-section-title">
              Alcance de distribución verificado
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {DISTRIBUTION_STATS.map((stat) => (
                <div key={stat.label} className="rounded-md border border-stone-rule bg-alabaster p-5 text-center">
                  <div className="font-serif text-3xl text-ink tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 font-sans text-sm text-ink-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center editorial-meta">
              Fuentes: Miami and South Florida REALTORS® (anuncio de fusión, abril de 2026) · RPR · United Realty Group (urgfl.com).
            </p>
            <MiamiRealtorsBadge lang="es" variant="light" className="mt-8" />
          </div>
        </section>

        {/* ─── Market Context ───────────────────────────────────── */}
        <section className="border-t border-stone-rule bg-alabaster py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid gap-10 md:grid-cols-2">
              <div className="editorial-surface rounded-md p-7">
                <h3 className="font-serif text-2xl text-ink">
                  Su exclusiva, en todos los mercados relevantes.
                </h3>
                <p className="mt-3 editorial-body">
                  A través de United Realty Group y la red de Miami and South Florida REALTORS®, cada propiedad entra en el ecosistema del MLS donde trabajan a diario más de 90.000 agentes del Sur de Florida, junto con 437+ acuerdos internacionales y 11 intercambios de MLS.
                </p>
              </div>
              <div className="editorial-surface rounded-md p-7">
                <h3 className="font-serif text-2xl text-ink">
                  25 años de operaciones en el mismo mercado.
                </h3>
                <p className="mt-3 editorial-body">
                  Licencia FL SL705771 activa desde 2001. United Realty Group opera 19 ubicaciones de oficinas en Florida con más de 3.500 agentes, respaldando la cooperación con agentes compradores en todo el estado.
                </p>
              </div>
            </div>
          </div>
        </section>

        <EsCityLinks />

        <SellerNetCalculator sourcePage="es-vender" lang="es" />

        {/* ─── Sunlit Alabaster Seller Intake Band ──────────────── */}
        <section id="contact" className="scroll-mt-24 border-t border-stone-rule bg-travertine py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="editorial-section-title">
              ¿Listo para posicionar su propiedad en Sur de Florida?
            </h2>
            <p className="mx-auto mt-3 editorial-body text-center">
              La revisión privada de estrategia de venta es sin compromiso de exclusiva. Cubre análisis de precio, calendario de lanzamiento y perfil de comprador objetivo.
            </p>
            <div className="mx-auto mt-8 max-w-2xl text-left [&>div>div>p]:!text-ink-muted [&>div>div>p>a]:!text-bronze">
              <HeroSellerForm lang="es" progressiveDesktop sourcePage="es-vender" />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href={CONTACT.whatsappUS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-stone-rule bg-alabaster px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors duration-200 hover:border-bronze hover:text-bronze"
              >
                <MessageSquare size={15} className="text-bronze" />
                WhatsApp EE. UU.
              </a>
              <a
                href={CONTACT.whatsappSpain}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-stone-rule bg-alabaster px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors duration-200 hover:border-bronze hover:text-bronze"
              >
                <MessageSquare size={15} className="text-bronze" />
                WhatsApp España
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 editorial-meta">
              <BadgeCheck size={15} className="text-bronze" />
              <span>Confidencial · Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity</span>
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
