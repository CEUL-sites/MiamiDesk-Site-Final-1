import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { BadgeCheck } from "lucide-react";
import { lazy, Suspense } from "react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { ClosedSalesTicker } from "../../components/ClosedSalesTicker";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { HeroSellerForm } from "../../components/HeroSellerForm";
import { HomeValueEntry } from "../../components/HomeValueEntry";
import { EsProof } from "../../components/es/EsProof";
import { EsDistribution } from "../../components/es/EsDistribution";
import { EsCityLinks } from "../../components/es/EsCityLinks";
import { SellerExecutionSystem } from "../../components/SellerExecutionSystem";
import { CONTACT } from "../../constants";
import { HouseBotHero } from "../../components/housebot/HouseBotHero";
import { SampleSellerReviewCard } from "../../components/SampleSellerReviewCard";
import "../../components/homepage-seller-hero.css";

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
        <meta property="og:title" content="Bienes Raíces en Sur de Florida | United Realty Group" />
        <meta property="og:description" content="Carlos Uzcategui, REALTOR® FL SL705771, 25 años en Sur de Florida. Vendedores y compradores en Miami, Coral Gables, Weston y todo el Sur de Florida." />
        <meta property="og:url" content="https://homesprofessional.com/es" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bienes Raíces en Sur de Florida | Carlos Uzcategui" />
        <meta name="twitter:description" content="25 años en Sur de Florida. Representación de vendedores y compradores en Miami, Coral Gables, Weston y todo el Sur de Florida." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es" />
      </Helmet>
      <JsonLd id="es-home-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay pb-20 lg:pb-0">
        <Navbar />

        {/* ─── Hero (Daylight Proof-First) ───────────────────────── */}
        <section
          data-hp-entry="EsHero"
          className="hero-root hp-seller-hero"
          aria-labelledby="es-home-hero-heading"
        >
          <div className="hp-seller-utility">
            <span>Asesoría para Propietarios · Sur de Florida</span>
            <div className="hp-seller-utility-links">
              <a href="/global-desk?lang=es">Miami Global Desk (España y LATAM) ↗</a>
              <a href="/global-desk?lang=es#agent-referral-demo">Referidos de Agentes en Florida ↗</a>
            </div>
          </div>

          <div className="hp-seller-intro">
            <div className="hp-seller-left">
              <p className="hp-seller-kicker">
                United Realty Group · Carlos Uzcategui · FL REALTOR® SL705771
              </p>
              <h1 id="es-home-hero-heading">
                Vea su rango de precio, ingreso neto y plan de salida{" "}
                <em>antes de vender.</em>
              </h1>
              <p className="hp-seller-sub">
                Veinticinco años de experiencia en Florida. Nuestro equipo dirige su estrategia de precio, distribución y negociación en el Sur de Florida sin presiones ni exclusividad previa.
              </p>

              <div id="list-here" className="mt-6 scroll-mt-24">
                <HeroSellerForm lang="es" compact />
              </div>

              <ul className="hp-seller-benefits" aria-label="Qué incluye su revisión privada">
                <li>
                  <BadgeCheck size={14} aria-hidden="true" />
                  Rango de precio realista
                </li>
                <li>
                  <BadgeCheck size={14} aria-hidden="true" />
                  Neto estimado por condado
                </li>
                <li>
                  <BadgeCheck size={14} aria-hidden="true" />
                  Revisión confidencial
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
                    United Realty Group · 3.500+ Agentes · 19 Ubicaciones de Oficinas en Florida · Licenciado desde 2001
                  </p>
                </div>
              </div>
            </div>

            <div className="hp-seller-right">
              <SampleSellerReviewCard lang="es" ctaHref="#list-here" />
            </div>
          </div>

          <div className="hp-seller-shell hp-seller-reach">
            <ul aria-label="Cifras de la red Miami and South Florida REALTORS®">
              {[
                { value: "93,000", label: "Miembros de la asociación" },
                { value: "200+", label: "Portales Globales" },
                { value: "437+", label: "Acuerdos Internacionales" },
                { value: "260+", label: "MLSs en EE. UU." },
              ].map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
            <p className="hp-seller-reach-source">
              Fuentes: anuncio de fusión de Miami and South Florida REALTORS® (abril de 2026); intercambio nacional de datos MLS de RPR; Global Council de MIAMI REALTORS®. La distribución depende de la elegibilidad de la propiedad, las normas del MLS y la participación de los socios.
            </p>
          </div>

          <div className="hp-seller-shell hp-seller-lower">
            <details>
              <summary>Consultar al asistente de Miami Desk</summary>
              <div className="pt-3">
                <HouseBotHero variant="home" lang="es" />
              </div>
            </details>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
              <span className="font-mono uppercase tracking-[0.12em]">Soy:</span>
              {[
                { label: "Vendedor", href: "/es/vender" },
                { label: "Comprador", href: "/es/comprar" },
                { label: "Agente", href: "/es/agentes" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="rounded border border-[#d6cfc2] bg-white px-3 py-1 font-mono uppercase tracking-[0.1em] text-[#0b1e3f] hover:border-[#80663c]"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </section>
        {/* Ventas cerradas del mes (otras corredurías), en vivo desde el feed IDX del MLS. */}
        <ClosedSalesTicker period="month" lang="es" />

        {/* ─── Enrutamiento Dual-Desk (Agencias Españolas y Agentes FL) ── */}
        <section
          id="dual-desk-routing"
          className="bg-[#0a1628] py-14 text-white"
          aria-labelledby="es-dual-desk-heading"
        >
          <div className="mx-auto max-w-[1200px] px-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#c5a880]">
              Miami Global Desk · Separación B2B de Servicios
            </p>
            <h2
              id="es-dual-desk-heading"
              className="mt-2 font-serif text-2xl font-normal text-white sm:text-3xl"
            >
              ¿Trabaja con inventario internacional o referidos de compradores?
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <a
                href="/global-desk?lang=es"
                className="group flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.04] p-6 transition-colors hover:border-[#c5a880]/60 hover:bg-white/[0.07]"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#c5a880]">
                    Agencias y Promotores en España / LATAM
                  </span>
                  <h3 className="mt-2 font-serif text-xl text-white">
                    Publique inventario cualificado en el ecosistema MLS de Miami
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-white/75">
                    Compare el registro privado gratuito, la campaña de 90 días para carteras de 3+ propiedades y la representación exclusiva.
                  </p>
                </div>
                <span className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-[#e5d1b0] group-hover:underline">
                  Abrir Miami Global Desk ↗
                </span>
              </a>

              <a
                href="/global-desk?lang=es#agent-referral-demo"
                className="group flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.04] p-6 transition-colors hover:border-[#c5a880]/60 hover:bg-white/[0.07]"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#c5a880]">
                    Agentes Licenciados en Florida
                  </span>
                  <h3 className="mt-2 font-serif text-xl text-white">
                    Comparta fichas sin marca y registre referidos internacionales
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-white/75">
                    Inspeccione el ejemplo real de GILMAR en España, cambie entre vista de agente y hoja para cliente, y revise la protección de honorarios por escrito.
                  </p>
                </div>
                <span className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-[#e5d1b0] group-hover:underline">
                  Ver flujo de referido de agente ↗
                </span>
              </a>
            </div>
          </div>
        </section>

        <EsProof />
        <SellerExecutionSystem lang="es" />
        <Suspense fallback={null}>
          <MarketingReel3D lang="es" />
        </Suspense>
        <Suspense fallback={null}>
          <SellerPathfinder lang="es" whatsappHref={CONTACT.whatsappUSEs} />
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
