import { useEffect } from "react";
import { SellerIntakeForm } from "../../components/forms/SellerIntakeForm";
import { Helmet } from "react-helmet-async";
import { RanchDeskBadge } from "../../components/RanchDeskBadge";
import { AssociationFilms } from "../../components/AssociationFilms";
import { JsonLd } from "../../components/SEO/JsonLd";
import { motion, type Variants } from "motion/react";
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
import { HeroVideoBackdrop } from "../../components/heroes/HeroVideoBackdrop";
import { HouseBotHero } from "../../components/housebot/HouseBotHero";
import { EsCityLinks } from "../../components/es/EsCityLinks";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.2 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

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

        {/* ─── Hero ─────────────────────────────────────────────── */}
        <section className="relative isolate overflow-hidden bg-navy-deep py-20 md:py-28 text-center">
          <HeroVideoBackdrop name="sellers" mobileCut={false} scrim="center" />

          <div className="relative mx-auto max-w-4xl px-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.p
                variants={itemVariants}
                className="font-mono text-xs uppercase tracking-[0.12em] text-gold"
              >
                {/* TODO: native Madrid editor review */}
                Estrategia de Venta · Sur de Florida · United Realty Group
              </motion.p>

              <motion.h1
                variants={itemVariants}
                className="mx-auto mt-6 max-w-4xl font-serif text-4xl leading-tight text-white md:text-5xl"
              >
                {/* TODO: native Madrid editor review */}
                El precio final depende
                <br />
                {/* TODO: native Madrid editor review */}
                <em className="italic text-gold">
                  de quién ve el listado.
                </em>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/80"
              >
                {/* TODO: native Madrid editor review */}
                Precio, mercadeo y negociación con agentes de compradores: un
                solo plan, dirigido por profesionales con 25 años en el Sur de Florida.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-wrap items-center justify-center gap-4"
              >
                <a
                  href="/contact"
                  className="group inline-flex items-center gap-2 bg-gold px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
                >
                  {/* TODO: native Madrid editor review */}
                  Solicitar una Revisión Privada de Estrategia de Venta
                  <ChevronRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
                <a
                  href={CONTACT.whatsappUSEs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 px-8 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/40 hover:text-white"
                >
                  <MessageSquare size={14} />
                  {/* TODO: native Madrid editor review */}
                  WhatsApp Carlos
                </a>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-white/70"
              >
                United Realty Group · CLHMS · Certified Seller Rep · FL SL705771
              </motion.p>
              <div className="mt-4 flex justify-center"><RanchDeskBadge lang="es" tone="light" /></div>
              <HouseBotHero variant="sellers" lang="es" className="justify-center" />
              <AssociationFilms lang="es" initialFilm="broward" location="es_sellers_hero" />
            </motion.div>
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
