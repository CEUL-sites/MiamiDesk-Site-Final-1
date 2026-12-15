import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { BadgeCheck, ChevronRight } from "lucide-react";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { PortalBrowser, PORTAL_PAGE_PATH } from "../components/portal/PortalBrowser";
import { PortalHeroVideo } from "../components/portal/PortalHeroVideo";
import { COOPERATION_REGISTER_PATH } from "../components/CooperationRoutes";
import { CONTACT } from "../constants";
import { fig } from "../data/figures";

type Lang = "en" | "es";

const ORIGIN = "https://homesprofessional.com";

const COPY = {
  en: {
    title: "International Property Portal · Miami Global Desk",
    description:
      "Search properties outside Florida whose owners, agents and agencies offer cooperation to Florida buyer agents. Reviewed by the Miami Global Desk.",
    eyebrow: "Miami Global Desk · International Property Portal",
    caption: "Conceptual rendering. Not a property for sale.",
    h1a: "International properties,",
    h1b: "open to Florida buyer agents.",
    sub: "Premium homes outside Florida, presented to the agents of Miami and South Florida REALTORS®. Each property is reviewed before it appears, and every introduction is confirmed in writing between brokerages.",
    primary: "Search the portal",
    secondary: "Register a property",
    mlsLink: "South Florida MLS search",
    whoEyebrow: "Who It Serves",
    who: [
      { t: "Owners and landlords", d: "Present a premium property outside Florida to buyers and buyer agents working from South Florida, without giving up your local agent." },
      { t: "Agents and agencies", d: "Show your inventory to Florida buyer agents and state that you cooperate. Your mandate, client and local negotiation stay with you." },
      { t: "Florida buyer agents", d: "Find properties abroad whose side has already agreed to cooperate, and ask for written terms before you introduce a client." },
    ],
    stepsEyebrow: "How Properties Get Here",
    steps: [
      { t: "Register", d: "The owner, agent or agency fills in the register and ticks the separate box to appear on the portal." },
      { t: "Review", d: "The desk checks authority, photo rights, accuracy and that the property is outside Florida." },
      { t: "Publish", d: "Approved properties appear here, without the owner's contact details." },
      { t: "Introduce", d: "Enquiries come to the desk. Cooperation terms are confirmed in writing between brokerages before any client is introduced." },
    ],
    networkLine: `Florida buyer agents work in the Miami and South Florida REALTORS® ecosystem: ${fig("members")} members and ${fig("internationalAgreements")} international agreements (Miami and South Florida REALTORS® merger announcement, April 2026; MIAMI REALTORS® Global Council).`,
    disclaimer:
      "Appearing on the portal does not create a listing agreement and does not guarantee exposure, enquiries or a sale. Portal entries are not MLS listings. Compensation between brokerages is negotiable and confirmed in writing per transaction. HomesProfessional.com does not imply licensure in any jurisdiction other than the State of Florida.",
    toggle: "Español",
    breadcrumb: "International Property Portal",
  },
  es: {
    title: "Portal Inmobiliario Internacional · Miami Global Desk",
    description:
      "Busque inmuebles fuera de Florida cuyos propietarios, agentes y agencias ofrecen colaboración a agentes compradores de Florida. Revisados por el Miami Global Desk.",
    eyebrow: "Miami Global Desk · Portal Inmobiliario Internacional",
    caption: "Recreación conceptual. No es un inmueble en venta.",
    h1a: "Propiedades internacionales,",
    h1b: "abiertas a agentes compradores de Florida.",
    sub: "Inmuebles premium fuera de Florida, presentados a los agentes de Miami and South Florida REALTORS®. Cada inmueble se revisa antes de publicarse y cada presentación se confirma por escrito entre agencias.",
    primary: "Buscar en el portal",
    secondary: "Registrar un inmueble",
    mlsLink: "Búsqueda MLS del sur de Florida",
    whoEyebrow: "Para Quién Es",
    who: [
      { t: "Propietarios y arrendadores", d: "Presente un inmueble premium fuera de Florida a compradores y agentes compradores que trabajan desde el sur de Florida, sin renunciar a su agente local." },
      { t: "Agentes y agencias", d: "Muestre su cartera a agentes compradores de Florida e indique que colabora. Su encargo, su cliente y la negociación local siguen siendo suyos." },
      { t: "Agentes compradores de Florida", d: "Encuentre inmuebles en el extranjero cuya parte ya acepta colaborar y pida las condiciones por escrito antes de presentar a un cliente." },
    ],
    stepsEyebrow: "Cómo Llegan los Inmuebles",
    steps: [
      { t: "Registro", d: "El propietario, agente o agencia completa el registro y marca la casilla aparte para aparecer en el portal." },
      { t: "Revisión", d: "El Desk comprueba la autorización, los derechos de las fotos, la exactitud y que el inmueble está fuera de Florida." },
      { t: "Publicación", d: "Los inmuebles aprobados aparecen aquí, sin los datos de contacto del propietario." },
      { t: "Presentación", d: "Las consultas llegan al Desk. Las condiciones se confirman por escrito entre agencias antes de presentar a un cliente." },
    ],
    networkLine: `Los agentes compradores de Florida trabajan en el ecosistema de Miami and South Florida REALTORS®: ${fig("members").replace(",", ".")} miembros y ${fig("internationalAgreements")} acuerdos internacionales (anuncio de fusión de Miami and South Florida REALTORS®, abril de 2026; MIAMI REALTORS® Global Council).`,
    disclaimer:
      "Aparecer en el portal no crea un contrato de encargo ni garantiza exposición, consultas o una venta. Las fichas del portal no son listados del MLS. La remuneración entre agencias es negociable y se confirma por escrito en cada operación. HomesProfessional.com no implica habilitación profesional en ninguna jurisdicción distinta del Estado de Florida.",
    toggle: "English",
    breadcrumb: "Portal Inmobiliario Internacional",
  },
} as const;

export default function InternationalPortalPage({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang];
  const path = PORTAL_PAGE_PATH[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const url = ORIGIN + path;

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="en" href={ORIGIN + PORTAL_PAGE_PATH.en} />
        <link rel="alternate" hrefLang="es" href={ORIGIN + PORTAL_PAGE_PATH.es} />
        <link rel="alternate" hrefLang="x-default" href={ORIGIN + PORTAL_PAGE_PATH.en} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={t.title} />
        <meta property="og:description" content={t.description} />
        <meta property="og:image" content={`${ORIGIN}/images/og-default.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t.title} />
        <meta name="twitter:description" content={t.description} />
        <meta name="twitter:image" content={`${ORIGIN}/images/og-default.png`} />
      </Helmet>
      <JsonLd id={`portal-breadcrumb-${lang}`} data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${ORIGIN}/` },
          { "@type": "ListItem", "position": 2, "name": "Global Desk", "item": `${ORIGIN}/global-desk` },
          { "@type": "ListItem", "position": 3, "name": t.breadcrumb, "item": url },
        ],
      }} />

      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay pb-20 lg:pb-0">
        <Navbar />

        <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-[#03070E] text-white">
          <PortalHeroVideo />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#03070E] via-[#03070E]/55 to-[#03070E]/10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#03070E]/85 via-[#03070E]/35 to-transparent" />
          <Link
            to={PORTAL_PAGE_PATH[other]}
            hrefLang={other}
            className="absolute right-6 top-24 font-sans text-sm text-white/75 underline-offset-4 hover:text-white hover:underline md:top-28"
          >
            {t.toggle}
          </Link>
          <div className="relative mx-auto w-full max-w-6xl px-6 pb-14 pt-32 md:pb-20">
            <p className="font-sans text-sm text-white/70">{t.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl font-serif leading-[1.05]" style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
              {t.h1a}{" "}
              <span className="text-gold">{t.h1b}</span>
            </h1>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-white/80 md:text-lg">{t.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#portal-search" className="group inline-flex items-center gap-2 bg-gold px-7 py-3.5 font-sans text-sm font-semibold text-navy-deep transition-opacity hover:opacity-90">
                {t.primary}
                <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a href={`${COOPERATION_REGISTER_PATH[lang]}#register`} className="font-sans text-sm text-white underline decoration-gold underline-offset-[6px] hover:text-gold">
                {t.secondary}
              </a>
              <a href="/listings#search" className="font-sans text-sm text-white/70 hover:text-white">
                {t.mlsLink} →
              </a>
            </div>
            <p className="mt-12 font-sans text-xs text-white/45">{t.caption}</p>
          </div>
        </section>

        <PortalBrowser lang={lang} showHeader={false} />

        <section className="bg-white py-14 md:py-20 px-6">
          <div className="mx-auto max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{t.whoEyebrow}</p>
            <div className="mt-8 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
              {t.who.map((w) => (
                <div key={w.t} className="bg-white p-6">
                  <h2 className="font-serif text-xl text-navy-deep">{w.t}</h2>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-primary/65">{w.d}</p>
                </div>
              ))}
            </div>

            <p className="mt-14 font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{t.stepsEyebrow}</p>
            <div className="mt-8 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.map((s, i) => (
                <div key={s.t} className="bg-white p-6">
                  <p className="font-serif text-3xl text-gold-ink">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-serif text-xl text-navy-deep">{s.t}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-primary/60">{s.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-3xl font-sans text-xs leading-relaxed text-ink-primary/60">{t.networkLine}</p>
          </div>
        </section>

        <section className="bg-ivory py-12 px-6">
          <div className="mx-auto max-w-4xl">
            <p className="font-sans text-sm leading-relaxed text-ink-primary/70">
              Carlos Uzcategui, CLHMS · <a href={`mailto:${CONTACT.email}`} className="text-gold-ink hover:underline">{CONTACT.email}</a>
              {" · WhatsApp USA +1 954-865-6622 · WhatsApp Spain +34 646 85 30 78 · 15951 SW 41 St. #700, Weston, FL 33331 · 1-954-450-2000"}
            </p>
            <div className="mt-5 flex items-start gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-primary/70">
              <BadgeCheck size={14} className="mt-0.5 flex-shrink-0 text-gold" />
              <span>Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.</span>
            </div>
            <p className="mt-3 font-sans text-xs leading-relaxed text-ink-primary/55">{t.disclaimer}</p>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
