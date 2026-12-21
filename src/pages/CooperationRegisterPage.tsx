import "../components/forms/private-match.css";
import { PrivateMatchForm } from "../components/forms/PrivateMatchForm";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { BadgeCheck } from "lucide-react";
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
    description: "Selected international properties introduced to South Florida licensed real estate agents. Register a property free and set the referral payment for the Florida agent whose buyer purchases it.",
    toggle: "Español",
    whyEyebrow: "Why Florida Agents",
    whyH2: "Miami and South Florida REALTORS®, the world's largest local REALTOR® association.",
    stats: [
      { v: fig("members"), l: "Members, Miami and South Florida REALTORS®" },
      { v: fig("internationalAgreements"), l: "International agreements with associations abroad" },
      { v: fig("mlsDataExchanges"), l: "MLS data exchanges with the largest U.S. and Canadian MLSs" },
      { v: fig("globalWebsites"), l: `Global portals in ${fig("languages")} languages, for eligible listings` },
    ],
    whyBody:
      "Registered properties are introduced privately to South Florida licensed real estate agents with matching buyers. Paid access to the Miami REALTORS® MLS listing ecosystem is a separate plan, and its reach depends on property approval and MLS rules.",
    sources:
      "Sources: Miami and South Florida REALTORS® merger announcement (April 2026) for the 93,000 members figure; MIAMI REALTORS® Global Council for 437+ international agreements; MIAMI REALTORS® for the 11 MLS data exchanges; MIAMI REALTORS® International Referral Network for 200+ global portals in 19 languages. Syndication applies to eligible MLS listings only.",
    faqEyebrow: "Common Questions",
    faqH2: "What registrants ask first.",
    aboutEyebrow: "Who Runs the Desk",
    about: [
      "Carlos Uzcategui, CLHMS · Florida licensed real estate sales associate, licensed since 2001 · Bilingual English and Spanish",
    ],
    disclaimer:
      "Registration does not create a listing agreement or guarantee MLS placement, exposure or a sale. The referral payment between brokerages is negotiable and confirmed in writing per transaction. HomesProfessional.com does not imply licensure in any jurisdiction other than the State of Florida.",
    breadcrumb: "Agent Cooperation Registry",
    compliance: "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.",
    backToRegister: "Back to the free registration",
    eyebrow: "Miami Global Desk · Agent Cooperation Registry",
    h1a: "Register your property.",
    h1b: "Cooperate with Miami's agents.",
    sub: "Selected international properties introduced to South Florida licensed real estate agents. Registration is free for agencies, developers and owners. You set the referral payment for the Florida agent whose buyer purchases, and Carlos presents the property to agents whose buyers fit it.",
    chips: ["Free", "You set the referral payment", "No listing agreement", "English · Español"],
    routeFrom: "Spain · Europe · LATAM",
    routeTo: "Miami",
    howTitle: "How the registry works",
    how: [
      ["Register", "Link, location, price, up to three photos and the referral payment you offer. One form per property."],
      ["Carlos presents it", "To South Florida licensed agents with buyers who fit that profile, through United Realty Group."],
      ["The brokerages close", "The referral payment is confirmed in writing before any introduction. Your team represents the sale and handles visits and negotiation."],
    ],
  },
  es: {
    title: "Registro Global de Cooperación entre Agentes Inmobiliarios · Miami Global Desk",
    description: "Inmuebles internacionales seleccionados, presentados a agentes inmobiliarios con licencia del sur de Florida. Registre su inmueble gratis e indique el pago de referido para el agente de Florida cuyo comprador lo adquiera.",
    toggle: "English",
    whyEyebrow: "Por qué agentes de Florida",
    whyH2: "Miami and South Florida REALTORS®, la mayor asociación local de REALTORS® del mundo.",
    stats: [
      { v: fig("members").replace(",", "."), l: "Miembros de Miami and South Florida REALTORS®" },
      { v: fig("internationalAgreements"), l: "Acuerdos internacionales con asociaciones extranjeras" },
      { v: fig("mlsDataExchanges"), l: "Intercambios de datos con los mayores MLS de EE. UU. y Canadá" },
      { v: fig("globalWebsites"), l: `Portales internacionales en ${fig("languages")} idiomas, para listados elegibles` },
    ],
    whyBody:
      "Los inmuebles registrados se presentan de forma privada a agentes inmobiliarios con licencia del sur de Florida que tienen compradores afines. El acceso de pago al ecosistema de listados del MLS de Miami REALTORS® es un plan aparte, y su difusión depende de la aprobación del inmueble y de las normas del MLS.",
    sources:
      "Fuentes: anuncio de fusión de Miami and South Florida REALTORS® (abril de 2026) para la cifra de 93.000 miembros; MIAMI REALTORS® Global Council para los más de 437 acuerdos internacionales; MIAMI REALTORS® para los 11 intercambios de datos MLS; MIAMI REALTORS® International Referral Network para los más de 200 portales internacionales en 19 idiomas. La sindicación se aplica solo a listados MLS elegibles.",
    faqEyebrow: "Preguntas frecuentes",
    faqH2: "Lo que preguntan primero quienes se registran.",
    aboutEyebrow: "Quién dirige el Desk",
    about: [
      "Carlos Uzcategui, CLHMS · Asociado de ventas inmobiliarias con licencia en Florida desde 2001 · Bilingüe español e inglés",
    ],
    disclaimer:
      "El registro no crea un contrato de encargo ni garantiza el alta en el MLS, la exposición ni la venta. El pago de referido entre agencias es negociable y se confirma por escrito en cada operación. HomesProfessional.com no implica habilitación profesional en ninguna jurisdicción distinta del Estado de Florida.",
    breadcrumb: "Registro de Cooperación entre Agentes",
    compliance: "Carlos Uzcategui, REALTOR® · Asociado de ventas inmobiliarias con licencia en Florida SL705771 · United Realty Group · Equal Housing Opportunity.",
    backToRegister: "Volver al registro gratuito",
    eyebrow: "Miami Global Desk · Registro de cooperación entre agentes",
    h1a: "Registre su inmueble.",
    h1b: "Colabore con los agentes de Miami.",
    sub: "Inmuebles internacionales seleccionados, presentados a agentes inmobiliarios con licencia del sur de Florida. El registro es gratuito para agencias, promotoras y propietarios. Usted fija el pago de referido para el agente de Florida cuyo comprador adquiera el inmueble, y Carlos lo presenta a agentes cuyos compradores encajan.",
    chips: ["Gratis", "Usted fija el pago de referido", "Sin contrato de encargo", "Español · English"],
    routeFrom: "España · Europa · LATAM",
    routeTo: "Miami",
    howTitle: "Cómo funciona el registro",
    how: [
      ["Registre", "Enlace, ubicación, precio, hasta tres fotos y el pago de referido que ofrece. Un formulario por inmueble."],
      ["Carlos lo presenta", "A agentes con licencia del sur de Florida con compradores de ese perfil, a través de United Realty Group."],
      ["Las agencias cierran", "El pago de referido se confirma por escrito antes de cualquier presentación. Su equipo representa la venta y gestiona visitas y negociación."],
    ],
  },
} as const;

const FAQS: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: "What does registering cost?", a: "Nothing. Registration is free, with no call, payment or listing agreement. You state the referral payment you offer to the Florida agent whose buyer purchases the property." },
    { q: "Why a referral payment and not a buyer's agent commission?", a: "A Florida agent cannot act as buyer's agent for a property in Spain or elsewhere abroad. The Florida agent refers the buyer and your local team represents the sale. The referral payment is paid broker to broker at completion, only to a licensed brokerage, and confirmed in writing for the property before any buyer is introduced." },
    { q: "Does registering put my property on the MLS?", a: "No. Paid access to the Miami REALTORS® MLS listing ecosystem, through United Realty Group, is a separate plan for a minimum of three properties, and requires eligibility and approval. You can ask for it on the form." },
    { q: "Is my property published?", a: "No. Carlos introduces registered properties privately to South Florida licensed real estate agents. Your local team keeps the client relationship and handles visits and negotiation." },
    { q: "Can I withdraw?", a: "Yes, at any time, by writing to contact@carlosre.com." },
  ],
  es: [
    { q: "¿Cuánto cuesta registrarse?", a: "Nada. El registro es gratuito, sin llamada, pago ni contrato de encargo. Usted indica el pago de referido que ofrece al agente de Florida cuyo comprador adquiera el inmueble." },
    { q: "¿Por qué un pago de referido y no una comisión de agente del comprador?", a: "Un agente de Florida no puede actuar como agente del comprador en un inmueble en España ni en otro país. El agente de Florida refiere al comprador y su equipo local representa la venta. El pago de referido se abona entre agencias al cierre, solo a una agencia con licencia, y se confirma por escrito para el inmueble antes de presentar a cualquier comprador." },
    { q: "¿Registrarme incluye el inmueble en el MLS?", a: "No. El acceso de pago al ecosistema de listados del MLS de Miami REALTORS®, a través de United Realty Group, es un plan aparte para un mínimo de tres inmuebles, y está sujeta a requisitos y aprobación. Puede solicitarlo en el formulario." },
    { q: "¿Se publica mi inmueble?", a: "No. Carlos presenta los inmuebles registrados de forma privada a agentes inmobiliarios con licencia del sur de Florida. Su equipo local conserva la relación con el cliente y gestiona visitas y negociación." },
    { q: "¿Puedo retirarlo?", a: "Sí, en cualquier momento, escribiendo a contact@carlosre.com." },
  ],
};

export default function CooperationRegisterPage({ lang = "en" }: { lang?: Lang }) {
  const [hash,setHash] = useState("");
  useEffect(() => {
    function sync() { setHash(window.location.hash); }
    sync();
    window.addEventListener("hashchange",sync);
    return () => window.removeEventListener("hashchange",sync);
  }, []);
  // The free registration is the front door. Only the paid campaign and the
  // exclusive strategy keep their short request forms.
  const intent = hash === "#campaign-review" ? "campaign" : hash === "#exclusive-strategy" ? "exclusive" : null;
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  useEffect(() => {
    const form = document.getElementById("register");
    if (!form) return;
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
      <main id="main-content" className="min-h-screen bg-white-soft grain-overlay pb-20 lg:pb-0">
        <Navbar />

        <section className="rp-hero" lang={lang} aria-labelledby="rp-title">
          <div className="rp-hero-inner">
            <div className="rp-hero-nav">
              <a href={"/global-desk?lang="+lang}>← Miami Global Desk</a>
              <Link to={COOPERATION_REGISTER_PATH[other]+hash} hrefLang={other}>{t.toggle}</Link>
            </div>
            <p className="rp-eyebrow">{t.eyebrow}</p>
            <h1 id="rp-title">{t.h1a} <em>{t.h1b}</em></h1>
            <p className="rp-hero-sub">{t.sub}</p>
            <ul className="rp-chips">{t.chips.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="rp-route" aria-hidden="true"><span>{t.routeFrom}</span><i /><span>{t.routeTo}</span></p>
          </div>
        </section>

        <section id="register" className="rp-work scroll-mt-24" lang={lang} data-sticky-cta-guard>
          <div className="rp-work-inner">
            {intent ? <div key={intent} id={intent==="campaign" ? "campaign-review" : "exclusive-strategy"} className="scroll-mt-24">
              <PrivateMatchForm lang={lang} intent={intent}/>
              <a className="rp-back-link" href="#register">{t.backToRegister}</a>
            </div> : <div id="professional-terms" className="scroll-mt-24">
              <span id="private-review" className="block" aria-hidden="true" />
              <CooperationRegisterForm lang={lang}/>
            </div>}
            <p className="rp-compliance">{t.compliance}</p>
          </div>
        </section>

        <section className="rp-how" lang={lang} aria-labelledby="rp-how-title">
          <h2 id="rp-how-title" className="sr-only">{t.howTitle}</h2>
          <ol>
            {t.how.map(([title, body], i) => (
              <li key={title}><b>{String(i + 1).padStart(2, "0")}</b><h3>{title}</h3><p>{body}</p></li>
            ))}
          </ol>
        </section>

        <CooperationRoutes lang={lang} registerHref="#register" />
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
              <span>{t.compliance}</span>
            </div>
            <p className="mt-3 font-sans text-xs leading-relaxed text-ink-primary/55">{t.disclaimer}</p>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA lang={lang} />
      </main>
    </>
  );
}
