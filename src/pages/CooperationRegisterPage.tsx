import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { BadgeCheck, ChevronRight } from "lucide-react";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { CooperationRegisterForm } from "../components/forms/CooperationRegisterForm";
import { CooperationRoutes, COOPERATION_REGISTER_PATH } from "../components/CooperationRoutes";
import { CONTACT } from "../constants";
import { ASSOCIATION_RANK_NOTE, fig } from "../data/figures";

type Lang = "en" | "es";

const ORIGIN = "https://homesprofessional.com";

const COPY = {
  en: {
    title: "Global Real Estate Agent Cooperation Registry · Miami Global Desk",
    description:
      "Register a property and the fee you offer a Florida buyer's brokerage. Free, with no call, no payment and no agreement to sign.",
    eyebrow: "Miami Global Desk · Global Real Estate Agent Cooperation Registry",
    h1a: "Register your property",
    h1b: "for cooperation with Florida buyer agents.",
    sub: "Owners, agents and agencies anywhere can record a property and the fee they offer a Florida buyer's brokerage. No call, no payment, no agreement to sign. When a Florida agent or buyer fits your property, the introduction is confirmed in writing between brokerages.",
    primary: "Register a property",
    secondary: "Compare the three routes",
    whyEyebrow: "Why Florida Agents",
    whyH2: "Miami and South Florida REALTORS®, the world's largest local REALTOR® association.",
    stats: [
      { v: fig("members"), l: "Members, Miami and South Florida REALTORS®" },
      { v: fig("internationalAgreements"), l: "International agreements with associations abroad" },
      { v: fig("mlsDataExchanges"), l: "MLS data exchanges with the largest U.S. and Canadian MLSs" },
      { v: fig("globalWebsites"), l: `Global portals in ${fig("languages")} languages, for eligible listings` },
    ],
    whyBody:
      "The register gives Florida agents a structured way to find properties whose owners have already stated a fee for them.",
    sources:
      "Sources: Miami and South Florida REALTORS® merger announcement (April 2026) for the 93,000 members figure; MIAMI REALTORS® Global Council for 437+ international agreements; MIAMI REALTORS® for the 11 MLS data exchanges; MIAMI REALTORS® International Referral Network for 200+ global portals in 19 languages. Syndication applies to eligible MLS listings only.",
    howEyebrow: "How the Register Works",
    howH2: "Five steps. Your client stays yours.",
    steps: [
      { t: "Register", d: "One form per property, with its location, price, photos and the fee you offer the Florida buyer's brokerage." },
      { t: "Review", d: "The Miami Global Desk checks the entry for completeness and authority." },
      { t: "Match", d: "When a Florida agent's buyer fits the property, the desk connects the parties." },
      { t: "Confirm", d: "The introduction and the fee are confirmed in writing between brokerages before any client is presented." },
      { t: "Serve locally", d: "You, or your local professional, keep showings and negotiation. The fee is paid broker to broker at completion." },
    ],
    faqEyebrow: "Common Questions",
    faqH2: "What registrants ask first.",
    formEyebrow: "Register a Property",
    formH2: "Free private registration",
    aboutEyebrow: "Who Runs the Desk",
    about: [
      "Carlos Uzcategui, CLHMS · Florida licensed real estate sales associate, licensed since 2001 · Bilingual English and Spanish",
      `United Realty Group: ${fig("urgAgents")} agents and ${fig("urgOfficeNetwork")} Florida office locations. United Realty Group states on urgfl.com that it ranked in the top three by transactions every year from 2016 to 2022, and #1 in 2019 and 2020.`,
    ],
    disclaimer:
      "Registration does not create a listing agreement or guarantee MLS placement, exposure or a sale. Compensation between brokerages is negotiable and confirmed in writing per transaction. HomesProfessional.com does not imply licensure in any jurisdiction other than the State of Florida.",
    toggle: "ES",
    breadcrumb: "Agent Cooperation Registry",
  },
  es: {
    title: "Registro Global de Cooperación entre Agentes Inmobiliarios · Miami Global Desk",
    description:
      "Registre un inmueble y los honorarios que ofrece a la agencia del comprador de Florida. Gratis, sin llamadas, sin pagos y sin contrato que firmar.",
    eyebrow: "Miami Global Desk · Registro Global de Cooperación entre Agentes Inmobiliarios",
    h1a: "Registre su inmueble",
    h1b: "para colaborar con agentes compradores de Florida.",
    sub: "Propietarios, agentes y agencias de cualquier país pueden registrar un inmueble y los honorarios que ofrecen a la agencia del agente comprador de Florida. Sin llamadas, sin pagos y sin contrato que firmar. Cuando un agente o un comprador de Florida encaja con su inmueble, la presentación se confirma por escrito entre agencias.",
    primary: "Registrar un inmueble",
    secondary: "Comparar las tres vías",
    whyEyebrow: "Por Qué Agentes de Florida",
    whyH2: "Miami and South Florida REALTORS®, la mayor asociación local de REALTORS® del mundo.",
    stats: [
      { v: fig("members").replace(",", "."), l: "Miembros de Miami and South Florida REALTORS®" },
      { v: fig("internationalAgreements"), l: "Acuerdos internacionales con asociaciones extranjeras" },
      { v: fig("mlsDataExchanges"), l: "Intercambios de datos con los mayores MLS de EE. UU. y Canadá" },
      { v: fig("globalWebsites"), l: `Portales internacionales en ${fig("languages")} idiomas, para listados elegibles` },
    ],
    whyBody:
      "El registro ofrece a los agentes de Florida una forma ordenada de encontrar inmuebles cuyos propietarios ya han fijado sus honorarios de colaboración.",
    sources:
      "Fuentes: anuncio de fusión de Miami and South Florida REALTORS® (abril de 2026) para la cifra de 93.000 miembros; MIAMI REALTORS® Global Council para los más de 437 acuerdos internacionales; MIAMI REALTORS® para los 11 intercambios de datos MLS; MIAMI REALTORS® International Referral Network para los más de 200 portales internacionales en 19 idiomas. La sindicación se aplica solo a listados MLS elegibles.",
    howEyebrow: "Cómo Funciona el Registro",
    howH2: "Cinco pasos. Su cliente sigue siendo suyo.",
    steps: [
      { t: "Registro", d: "Un formulario por inmueble, con ubicación, precio, fotografías y los honorarios que ofrece a la agencia del comprador de Florida." },
      { t: "Revisión", d: "El Miami Global Desk comprueba que la ficha esté completa y que exista autorización." },
      { t: "Coincidencia", d: "Cuando el comprador de un agente de Florida encaja con el inmueble, el Desk pone en contacto a las partes." },
      { t: "Confirmación", d: "La presentación y los honorarios se confirman por escrito entre agencias antes de presentar a ningún cliente." },
      { t: "Servicio local", d: "Usted, o su profesional local, mantiene las visitas y la negociación. Los honorarios se pagan entre agencias al cierre." },
    ],
    faqEyebrow: "Preguntas Frecuentes",
    faqH2: "Lo que preguntan primero quienes se registran.",
    formEyebrow: "Registrar un Inmueble",
    formH2: "Registro privado gratuito",
    aboutEyebrow: "Quién Dirige el Desk",
    about: [
      "Carlos Uzcategui, CLHMS · Florida licensed real estate sales associate desde 2001 · Bilingüe español e inglés",
      `United Realty Group: más de 3.500 agentes y ${fig("urgOfficeNetwork")} oficinas en Florida. United Realty Group indica en urgfl.com que estuvo entre las tres primeras por número de operaciones cada año de 2016 a 2022, y en el n.º 1 en 2019 y 2020.`,
    ],
    disclaimer:
      "El registro no crea un contrato de encargo ni garantiza el alta en el MLS, la exposición ni la venta. La remuneración entre agencias es negociable y se confirma por escrito en cada operación. HomesProfessional.com no implica habilitación profesional en ninguna jurisdicción distinta del Estado de Florida.",
    toggle: "EN",
    breadcrumb: "Registro de Cooperación entre Agentes",
  },
} as const;

const FAQS: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: "Does registering put my property on the MLS?", a: "No. Miami MLS placement requires eligibility and approval under a separate campaign or mandate." },
    { q: "Do I sign anything?", a: "Not to register. The form records your fee offer and your authority. A written confirmation between brokerages follows only when a buyer is introduced." },
    { q: "Who receives the fee?", a: "Only the licensed brokerage of the Florida buyer's agent, broker to broker, at completion." },
    { q: "Is my property published?", a: "Not unless you choose it. By default, details are shared privately with licensed agents and prospective buyers when an introduction is arranged. For properties outside Florida you can request a separate portal review. Publication is not guaranteed." },
    { q: "Can I withdraw?", a: "Yes, at any time, by writing to contact@carlosre.com." },
  ],
  es: [
    { q: "¿Registrarme incluye el inmueble en el MLS?", a: "No. El alta en el MLS de Miami requiere una campaña o un mandato aparte y está sujeta a requisitos y aprobación." },
    { q: "¿Tengo que firmar algo?", a: "No para registrarse. El formulario recoge su oferta de honorarios y su autorización. La confirmación escrita entre agencias llega solo cuando se presenta un comprador." },
    { q: "¿Quién cobra los honorarios?", a: "Solo la agencia con licencia del agente comprador de Florida, entre agencias, al cierre." },
    { q: "¿Se publica mi inmueble?", a: "Solo si usted lo elige. Por defecto, los datos se comparten en privado con agentes con licencia y compradores potenciales cuando se organiza una presentación. Para inmuebles fuera de Florida puede solicitar una revisión aparte para el portal. La publicación no está garantizada." },
    { q: "¿Puedo retirarlo?", a: "Sí, en cualquier momento, escribiendo a contact@carlosre.com." },
  ],
};

export default function CooperationRegisterPage({ lang = "en" }: { lang?: Lang }) {
  useEffect(() => {
    const form = document.getElementById("register");
    if (!form) return;
    if (location.hash === "#register") form.scrollIntoView();
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      form.toggleAttribute("data-register-visible", entry.isIntersecting);
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);
  const t = COPY[lang];
  const faqs = FAQS[lang];
  const path = COOPERATION_REGISTER_PATH[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const url = ORIGIN + path;

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="en" href={ORIGIN + COOPERATION_REGISTER_PATH.en} />
        <link rel="alternate" hrefLang="es" href={ORIGIN + COOPERATION_REGISTER_PATH.es} />
        <link rel="alternate" hrefLang="x-default" href={ORIGIN + COOPERATION_REGISTER_PATH.en} />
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
      <JsonLd id={`cooperation-register-breadcrumb-${lang}`} data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${ORIGIN}/` },
          { "@type": "ListItem", "position": 2, "name": "Global Desk", "item": `${ORIGIN}/global-desk` },
          { "@type": "ListItem", "position": 3, "name": t.breadcrumb, "item": url },
        ],
      }} />
      <JsonLd id={`cooperation-register-faq-${lang}`} data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      }} />
      <style>{"body:has([data-register-visible]) [data-housebot-dock] {visibility:hidden}"}</style>\n      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay pb-20 lg:pb-0">
        <Navbar />

        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-[#060D18] px-6 pt-24 pb-14 md:pt-32 md:pb-20 text-white">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-gold/[0.05] blur-[120px]" />
          <div className="relative mx-auto max-w-4xl">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.eyebrow}</p>
              <Link
                to={COOPERATION_REGISTER_PATH[other]}
                hrefLang={other}
                className="flex-shrink-0 border border-white/15 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-white"
              >
                {t.toggle}
              </Link>
            </div>
            <h1 className="mt-8 font-serif leading-tight" style={{ fontSize: "clamp(2rem, 5.5vw, 3.4rem)" }}>
              {t.h1a}<br />
              <em className="italic text-gold">{t.h1b}</em>
            </h1>
            <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-white/65">{t.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#register" className="group inline-flex items-center gap-2 bg-gold px-8 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90">
                {t.primary}
                <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#routes" className="inline-flex items-center gap-2 border border-white/20 px-8 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/40 hover:text-white">
                {t.secondary}
              </a>
            </div>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              {CONTACT.licenseDisplay} · United Realty Group
            </p>
          </div>
        </section>

        {/* ── How the register works ── */}
        <section className="bg-white py-14 md:py-20 px-6">
          <div className="mx-auto max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{t.howEyebrow}</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-navy-deep md:text-4xl">{t.howH2}</h2>
            <div className="mt-10 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
              {t.steps.map((s, i) => (
                <div key={s.t} className="bg-white p-6">
                  <p className="font-serif text-3xl text-gold-ink">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-serif text-xl text-navy-deep">{s.t}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-primary/60">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Why Florida agents: the association's network ── */}
        <section className="bg-navy-deep py-14 md:py-20 px-6 text-white">
          <div className="mx-auto max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.whyEyebrow}</p>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight md:text-4xl">{t.whyH2}</h2>
            <p className="mt-2 font-sans text-xs leading-relaxed text-white/60">{ASSOCIATION_RANK_NOTE[lang]}</p>
            <div className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {t.stats.map((s) => (
                <div key={s.l} className="bg-navy p-7">
                  <p className="font-serif text-3xl text-gold">{s.v}</p>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-white/60">{s.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl font-sans text-sm leading-relaxed text-white/70">{t.whyBody}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-white/60">{t.sources}</p>
          </div>
        </section>

        {/* ── Three routes ── */}
        <CooperationRoutes lang={lang} registerHref="#register" />

        {/* ── FAQ ── */}
        <section className="bg-white py-14 md:py-20 px-6">
          <div className="mx-auto max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{t.faqEyebrow}</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-navy-deep md:text-4xl">{t.faqH2}</h2>
            <div className="mt-8 divide-y divide-hairline">
              {faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <p className="font-serif text-lg leading-snug text-navy-deep">{f.q}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-ink-primary/65">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Register form ── */}
        <section className="scroll-mt-16 bg-navy-deep py-10 md:py-16 px-6" id="register" data-sticky-cta-guard>
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.formEyebrow}</p>
              <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl text-white">{t.formH2}</h2>
            </div>
            <CooperationRegisterForm lang={lang} />
          </div>
        </section>

        {/* ── Who runs the desk ── */}
        <section className="bg-ivory py-12 md:py-16 px-6">
          <div className="mx-auto max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">{t.aboutEyebrow}</p>
            {t.about.map((line) => (
              <p key={line} className="mt-4 font-sans text-sm leading-relaxed text-ink-primary/70">{line}</p>
            ))}
            <p className="mt-4 font-sans text-sm leading-relaxed text-ink-primary/70">
              <a href={`mailto:${CONTACT.email}`} className="text-gold-ink hover:underline">{CONTACT.email}</a>
              {" · WhatsApp USA +1 954-865-6622 · WhatsApp Spain +34 646 85 30 78 · 15951 SW 41 St. #700, Weston, FL 33331 · 1-954-450-2000"}
            </p>
            <div className="mt-6 flex items-start gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-primary/70">
              <BadgeCheck size={14} className="mt-0.5 flex-shrink-0 text-gold" />
              <span>Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.</span>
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
