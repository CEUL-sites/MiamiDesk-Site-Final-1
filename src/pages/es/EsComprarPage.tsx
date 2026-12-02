import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import {
  ArrowRight,
  BadgeCheck,
  MapPin,
  Banknote,
  Sun,
  Globe2,
  HeartPulse,
  Landmark,
  Plane,
  Check,
  MessageSquare,
} from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { RealtorAssociationVideoHub } from "../../components/RealtorAssociationVideoHub";
import { CONTACT } from "../../constants";
import "../../components/advisory-heroes.css";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://homesprofessional.com/" },
    { "@type": "ListItem", position: 2, name: "Español", item: "https://homesprofessional.com/es" },
    { "@type": "ListItem", position: 3, name: "Comprar", item: "https://homesprofessional.com/es/comprar" },
  ],
};

const BUYER_PROFILES = [
  {
    title: "Comprador Internacional",
    description:
      "Compradores procedentes de España y Latinoamérica que adquieren activos denominados en dólares. Operaciones independientes de visado con representación bilingüe en todas las etapas.",
  },
  {
    title: "Comprador de Reubicación",
    description:
      "Familias y profesionales que trasladan su residencia principal al Sur de Florida. Asesoramiento sobre zonas escolares, servicios, transporte y tiempos de traslado.",
  },
  {
    title: "Inversor",
    description:
      "Perfiles orientados a rentabilidad por arrendamiento y preservación patrimonial en dólares, con análisis previo de ocupación y mercado de alquiler por zona.",
  },
  {
    title: "Comprador por Referencia de Agente",
    description:
      "Clientes derivados por agencias de Europa o Latinoamérica. Gestión completa en Florida con comunicación directa al agente de origen durante toda la operación.",
  },
];

const NEIGHBORHOODS = [
  { name: "Brickell", description: "Distrito financiero de Miami con alta concentración de torres residenciales y proximidad a centros corporativos." },
  { name: "Coral Gables", description: "Zona residencial histórica con arquitectura mediterránea, amplias parcelas y colegios consolidados." },
  { name: "Miami Beach", description: "Mercado costero con fuerte demanda internacional, desde apartamentos frente al mar hasta viviendas singulares." },
  { name: "Aventura", description: "Torres residenciales frente al Intracoastal, servicios comerciales y excelente conectividad entre condados." },
  { name: "Weston", description: "Comunidades cerradas en Broward reconocidas por sus colegios públicos y perfil familiar estable." },
  { name: "Doral", description: "Comunidades planificadas con rápido acceso al aeropuerto de Miami y amplia oferta de obra nueva." },
  { name: "Coconut Grove", description: "El barrio más antiguo de Miami, con marinas, arbolado maduro y residencias de baja densidad." },
  { name: "Bal Harbour", description: "Enclave residencial frente al océano al norte de Miami Beach con oferta comercial de primer orden." },
];

const BUY_STEPS = [
  { label: "Consulta Inicial", desc: "Definición de criterios de búsqueda, presupuesto, zonas preferentes y calendario." },
  { label: "Búsqueda en MLS", desc: "Selección filtrada de propiedades y análisis de comparables cerrados, HOA y seguros." },
  { label: "Oferta y Negociación", desc: "Redacción de oferta, estrategia de contingencias, inspecciones y defensa contractual." },
  { label: "Cierre", desc: "Coordinación con compañía de título, financiación o compra al contado y entrega de llaves." },
];

const WHY_FLORIDA_ES = [
  { icon: Banknote, title: "Sin impuesto estatal sobre la renta", desc: "Florida no aplica impuesto estatal sobre la renta personal, una ventaja estructural para profesionales, familias y empresarios." },
  { icon: Sun, title: "Clima subtropical todo el año", desc: "Un mercado residencial activo durante los doce meses para residentes permanentes y compradores internacionales." },
  { icon: Globe2, title: "Ecosistema internacional consolidado", desc: "Servicios legales, financieros y bancarios bilingües preparados para operaciones transfronterizas." },
  { icon: HeartPulse, title: "Infraestructura sanitaria y bienestar", desc: "Sistemas hospitalarios de referencia como Baptist Health y Bascom Palmer junto a vida costera." },
  { icon: Landmark, title: "Centro financiero y corporativo", desc: "Presencia estable de bancos internacionales, family offices y empresas multinacionales en el corredor de Brickell y Broward." },
  { icon: Plane, title: "Conectividad aérea y marítima", desc: "Vuelos directos con Madrid, Europa y Latinoamérica a través de MIA y FLL." },
];

export default function EsComprarPage() {
  return (
    <>
      <Helmet>
        <title>Comprar en Sur de Florida | Representación de Compradores</title>
        <meta name="description" content="Representación bilingüe para compradores internacionales en Sur de Florida — 25 años y United Realty Group. Carlos Uzcategui, FL SL705771." />
        <link rel="canonical" href="https://homesprofessional.com/es/comprar" />
        <meta property="og:title" content="Comprar en Sur de Florida | Representación de Compradores | Carlos Uzcategui" />
        <meta property="og:description" content="Representación bilingüe para compradores internacionales en Sur de Florida. Compradores de España y Latinoamérica bienvenidos. Carlos Uzcategui, REALTOR® FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/es/comprar" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Comprar en Sur de Florida | Representación de Compradores | Carlos Uzcategui" />
        <meta name="twitter:description" content="Representación bilingüe para compradores de España y Latinoamérica en Sur de Florida. Búsqueda en el MLS de Miami. United Realty Group." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/buy" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/buy" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/comprar" />
      </Helmet>
      <JsonLd id="es-comprar-breadcrumb" data={breadcrumbJsonLd} />

      <main id="main-content" className="min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />

        {/* ─── Sunlit Coastal Buyer Hero ────────────────────────── */}
        <section className="advisory-hero" aria-labelledby="es-comprar-heading">
          <img
            src="/images/buyers-architecture.webp"
            alt=""
            aria-hidden="true"
            width={1600}
            height={1067}
            fetchPriority="high"
            decoding="async"
            className="advisory-hero-backdrop"
          />
          <div className="advisory-hero-inner advisory-hero-inner--single">
            <div>
              <h1 id="es-comprar-heading">
                Comprar en Sur de Florida desde España o Latinoamérica.
              </h1>
              <p className="advisory-summary">
                Veinticinco años acompañando a compradores en Miami-Dade, Broward y Palm Beach con {CONTACT.stats.urgAgents} agentes de United Realty Group en {CONTACT.stats.urgFloridaOfficeCount} ubicaciones de oficinas en Florida.
              </p>
              <div className="advisory-actions">
                <a href="/contact?intent=buyer" className="editorial-btn-primary">
                  Solicitar Consulta Privada de Comprador
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="advisory-note">
                Florida licenciado desde 2001 · SL705771 · United Realty Group · Inglés / Español
              </p>
            </div>
          </div>
        </section>

        {/* ─── Buyer Profiles ───────────────────────────────────── */}
        <section className="border-t border-stone-rule bg-alabaster py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 max-w-2xl">
              <h2 className="editorial-section-title">
                Representación adaptada a cada operación
              </h2>
              <p className="mt-3 editorial-body">
                La consulta inicial de comprador es sin compromiso. Los honorarios de representación son negociables y se acuerdan por escrito antes de comenzar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {BUYER_PROFILES.map((profile) => (
                <div key={profile.title} className="editorial-surface editorial-surface-interactive rounded-md p-6">
                  <h3 className="font-serif text-xl text-ink">{profile.title}</h3>
                  <p className="mt-2.5 font-sans text-base leading-relaxed text-ink-muted">
                    {profile.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── MIAMI REALTORS® + RWorld Video Hub ───────────────── */}
        <RealtorAssociationVideoHub variant="buyers" lang="es" />

        {/* ─── La red detrás de cada compra — URG ───────────────── */}
        <section className="border-t border-stone-rule bg-limestone py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="editorial-section-title">
                  Un agente negocia por usted. {CONTACT.stats.urgAgents} lo respaldan.
                </h2>
                <p className="mt-4 editorial-body">
                  Carlos es asociado de United Realty Group, una plataforma inmobiliaria de Florida con {CONTACT.stats.urgAgents} agentes y 19 ubicaciones de oficinas en el estado. Opera desde la oficina de Weston.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-stone-rule pt-5">
                  {[
                    `${CONTACT.stats.urgAgents} agentes con licencia y 19 ubicaciones de oficinas en Florida`,
                    "Cobertura en Miami-Dade, Broward y Palm Beach",
                    "Búsqueda directa en el MLS de Miami and South Florida REALTORS®",
                    "Representación bilingüe en inglés y español",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 font-sans text-base text-ink">
                      <Check size={16} className="mt-1 shrink-0 text-bronze" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <figure className="overflow-hidden rounded-lg border border-stone-rule bg-alabaster shadow-[0_18px_44px_rgba(18,27,40,0.06)] lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/carlos-waterfront-editorial-20261012.jpg"
                    alt="Carlos Uzcategui en una revisión inmobiliaria frente a la bahía de Miami"
                    width={1920}
                    height={1081}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[center_42%]"
                  />
                </div>
                <figcaption className="border-t border-stone-rule px-5 py-4">
                  <p className="font-serif text-lg text-ink">United Realty Group · 25 años de experiencia</p>
                  <p className="mt-1 editorial-meta">
                    {CONTACT.stats.urgAgents} agentes · 19 ubicaciones de oficinas en Florida · FL SL705771
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ─── Process Overview ─────────────────────────────────── */}
        <section className="border-t border-stone-rule bg-travertine py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="editorial-section-title">Del primer contacto al cierre</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {BUY_STEPS.map((step) => (
                <div key={step.label} className="editorial-surface rounded-md p-6">
                  <h3 className="font-serif text-xl text-ink">{step.label}</h3>
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-ink-muted">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Por qué Florida (Sunlit Alabaster) ───────────────── */}
        <section className="border-t border-stone-rule bg-alabaster py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="editorial-section-title">
              Por qué los compradores siguen eligiendo Sur de Florida
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_FLORIDA_ES.map((r) => (
                <div key={r.title} className="editorial-surface rounded-md p-6">
                  <r.icon size={20} className="text-bronze" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl text-ink">{r.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">{r.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 editorial-meta">
              Fuente: Miami and South Florida REALTORS®, &laquo;Top 20 Reasons to Buy &amp; Live in Miami&raquo; (MiamiRealtors.com).
            </p>
          </div>
        </section>

        {/* ─── Neighborhoods ────────────────────────────────────── */}
        <section className="border-t border-stone-rule bg-limestone py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="editorial-section-title">Sur de Florida, zona por zona</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {NEIGHBORHOODS.map((n) => (
                <div key={n.name} className="flex gap-3.5 border-b border-stone-rule pb-4">
                  <MapPin size={17} className="mt-1 shrink-0 text-bronze" />
                  <div>
                    <h3 className="font-serif text-lg text-ink">{n.name}</h3>
                    <p className="mt-1 font-sans text-sm leading-relaxed text-ink-muted">{n.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Spain Desk Link + Final Sunlit CTA ───────────────── */}
        <section className="border-t border-stone-rule bg-travertine py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="editorial-section-title">¿Buscando propiedad en Sur de Florida?</h2>
            <p className="mx-auto mt-3 editorial-body text-center">
              La consulta de comprador es sin compromiso. Revisamos acceso al MLS, análisis de zonas y estrategia de oferta desde el primer contacto.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="/contact?intent=buyer" className="editorial-btn-primary">
                Solicitar Consulta Privada de Comprador
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href={CONTACT.whatsappUS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded border border-stone-rule bg-alabaster px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors duration-200 hover:border-bronze hover:text-bronze"
              >
                <MessageSquare size={15} className="text-bronze" />
                WhatsApp Carlos
              </a>
            </div>
            <p className="mt-6 editorial-meta">
              ¿Busca propiedad o colaboración en España?{" "}
              <a href="/es/spain-desk" className="font-semibold text-bronze underline underline-offset-4 hover:text-ink">
                Conocer el Spain Desk →
              </a>
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 editorial-meta">
              <BadgeCheck size={15} className="text-bronze" />
              <span>Confidencial · Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity</span>
            </div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
