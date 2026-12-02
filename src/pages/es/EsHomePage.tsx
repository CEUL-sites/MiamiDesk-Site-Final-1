import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { ArrowRight } from "lucide-react";
import { lazy, Suspense } from "react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { HeroSellerForm } from "../../components/HeroSellerForm";
import { HomeValueEntry } from "../../components/HomeValueEntry";
import { EsProof } from "../../components/es/EsProof";
import { EsDistribution } from "../../components/es/EsDistribution";
import { EsCityLinks } from "../../components/es/EsCityLinks";
import { SellerExecutionSystem } from "../../components/SellerExecutionSystem";
import { CONTACT } from "../../constants";
import figures from "../../data/figures.json";
import "../../components/hero-conversion.css";

const MarketingReel3D = lazy(() => import("../../components/MarketingReel3D").then((m) => ({ default: m.MarketingReel3D })));
const SellerPathfinder = lazy(() => import("../../components/SellerPathfinder").then((m) => ({ default: m.SellerPathfinder })));

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Inicio",
      "item": "https://homesprofessional.com/es",
    },
  ],
};

export default function EsHomePage() {
  return (
    <>
      <Helmet>
        <title>Inmobiliaria y Agente en Miami, FL | Carlos Uzcategui</title>
        <meta
          name="description"
          content="Carlos Uzcategui, REALTOR® FL SL705771 — agente inmobiliario bilingüe en Miami y Sur de Florida. Venta de casas, valoración y asesoría en español."
        />
        <link rel="canonical" href="https://homesprofessional.com/es" />
        <meta property="og:title" content="Bienes Raíces en Sur de Florida | United Realty Group | HomesProfessional.com" />
        <meta property="og:description" content="Carlos Uzcategui, REALTOR® FL SL705771 — 25 años en Sur de Florida. Representación de vendedores y compradores en Miami, Coral Gables, Weston y todo el Sur de Florida." />
        <meta property="og:url" content="https://homesprofessional.com/es" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bienes Raíces en Sur de Florida | Carlos Uzcategui · United Realty Group" />
        <meta name="twitter:description" content="25 años en Sur de Florida. Representación de vendedores y compradores en Miami, Coral Gables, Weston y todo el Sur de Florida." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es" />
      </Helmet>
      <JsonLd id="es-home-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />

        {/* ─── Sunlit Architectural Spanish Hero ────────────────── */}
        <section className="hero-root seller-hero" aria-labelledby="es-home-heading">
          <div className="seller-hero-scene">
            <picture className="seller-hero-background-picture" aria-hidden="true">
              <source media="(max-width: 767px)" srcSet="/images/sellers-architecture-mobile.webp" />
              <img
                src="/images/sellers-architecture.webp"
                alt=""
                width={1920}
                height={1280}
                fetchPriority="high"
                decoding="async"
                className="seller-hero-background"
              />
            </picture>

            <div className="seller-hero-layout">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <h1 id="es-home-heading" className="seller-hero-heading">
                    Su propiedad, dentro de la mayor asociación local de REALTORS® del mundo.
                  </h1>
                  <p className="seller-hero-summary">
                    Veinticinco años de experiencia en Florida. Nuestro equipo dirige su valoración, distribución en el MLS y negociación.
                  </p>
                  <p className="mt-5 font-sans text-sm text-ink-muted">
                    Licenciado en Florida desde 2001 · CLHMS · United Realty Group · 3,500+ agentes · 19 ubicaciones de oficinas en Florida
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 font-sans text-sm">
                    <span className="font-semibold text-ink">Rutas directas:</span>
                    {[
                      { label: "Vender", href: "/es/vender" },
                      { label: "Comprar", href: "/es/comprar" },
                      { label: "Agentes", href: "/es/agentes" },
                      { label: "Spain Desk", href: "/es/spain-desk" },
                    ].map(({ label, href }) => (
                      <a
                        key={label}
                        href={href}
                        className="rounded border border-stone-rule bg-white/90 px-3.5 py-2 font-medium text-ink transition-colors duration-200 hover:border-bronze hover:text-bronze"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Primary Spanish seller intake on sunlit alabaster sheet */}
                <div id="list-here" data-surface="light" data-sticky-cta-guard className="scroll-mt-24 lg:col-span-5">
                  <div className="rounded-lg border border-stone-rule bg-white/96 p-5 shadow-[0_20px_48px_rgba(18,27,40,0.10)] backdrop-blur-md sm:p-6">
                    <HeroSellerForm lang="es" compact />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="seller-hero-foot">
            <div className="seller-hero-foot-inner">
              <p className="seller-hero-reach-line">
                {figures.members.value} miembros de la asociación · {figures.usMls.value} MLSs en EE. UU. · {figures.globalWebsites.value} portales globales en {figures.languages.value} idiomas · {figures.internationalAgreements.value} acuerdos internacionales.{" "}
                <a href="/es/spain-desk" className="seller-hero-global-link">
                  ¿Propietario o agencia en España? Explorar Global Desk <ArrowRight size={13} aria-hidden="true" />
                </a>
              </p>
              <p className="seller-hero-compliance">
                Fuentes: anuncio de fusión de Miami and South Florida REALTORS® (abril de 2026); intercambio nacional de datos MLS de RPR; Global Council de MIAMI REALTORS®. Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity. La distribución depende de la elegibilidad de la propiedad, las normas del MLS y la participación de los socios.
              </p>
            </div>
          </div>
        </section>

        <EsProof />
        <SellerExecutionSystem lang="es" />
        <Suspense fallback={null}>
          <MarketingReel3D lang="es" />
        </Suspense>
        <Suspense fallback={null}>
          <SellerPathfinder lang="es" whatsappHref={CONTACT.whatsappUS} />
        </Suspense>

        <EsDistribution />
        <EsCityLinks />
        <HomeValueEntry lang="es" />

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
