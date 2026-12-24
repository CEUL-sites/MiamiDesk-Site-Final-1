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
    description: "Request a free private property or portfolio review. No public listing or commitment.",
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
      "For eligible campaigns, reach depends on property approval and distribution rules. Private requests are not promoted.",
    sources:
      "Sources: Miami and South Florida REALTORS® merger announcement (April 2026) for the 93,000 members figure; MIAMI REALTORS® Global Council for 437+ international agreements; MIAMI REALTORS® for the 11 MLS data exchanges; MIAMI REALTORS® International Referral Network for 200+ global portals in 19 languages. Syndication applies to eligible MLS listings only.",
    faqEyebrow: "Common Questions",
    faqH2: "What registrants ask first.",
    aboutEyebrow: "Who Runs the Desk",
    about: [
      "Carlos Uzcategui, CLHMS · Florida licensed real estate sales associate, licensed since 2001 · Bilingual English and Spanish",
    ],
    disclaimer:
      "Registration does not create a listing agreement or guarantee MLS placement, exposure or a sale. Compensation between brokerages is negotiable and confirmed in writing per transaction. HomesProfessional.com does not imply licensure in any jurisdiction other than the State of Florida.",
    breadcrumb: "Agent Cooperation Registry",
  },
  es: {
    title: "Registro Global de Cooperación entre Agentes Inmobiliarios · Miami Global Desk",
    description: "Solicite una revisión privada y gratuita de un inmueble o una cartera. Sin publicación ni compromiso.",
    toggle: "English",
    whyEyebrow: "Por Qué Agentes de Florida",
    whyH2: "Miami and South Florida REALTORS®, la mayor asociación local de REALTORS® del mundo.",
    stats: [
      { v: fig("members").replace(",", "."), l: "Miembros de Miami and South Florida REALTORS®" },
      { v: fig("internationalAgreements"), l: "Acuerdos internacionales con asociaciones extranjeras" },
      { v: fig("mlsDataExchanges"), l: "Intercambios de datos con los mayores MLS de EE. UU. y Canadá" },
      { v: fig("globalWebsites"), l: `Portales internacionales en ${fig("languages")} idiomas, para listados elegibles` },
    ],
    whyBody:
      "En campañas aptas, la difusión depende de la aprobación de cada inmueble y de las normas aplicables. Las solicitudes privadas no se promocionan.",
    sources:
      "Fuentes: anuncio de fusión de Miami and South Florida REALTORS® (abril de 2026) para la cifra de 93.000 miembros; MIAMI REALTORS® Global Council para los más de 437 acuerdos internacionales; MIAMI REALTORS® para los 11 intercambios de datos MLS; MIAMI REALTORS® International Referral Network para los más de 200 portales internacionales en 19 idiomas. La sindicación se aplica solo a listados MLS elegibles.",
    faqEyebrow: "Preguntas Frecuentes",
    faqH2: "Lo que preguntan primero quienes se registran.",
    aboutEyebrow: "Quién Dirige el Desk",
    about: [
      "Carlos Uzcategui, CLHMS · Florida licensed real estate sales associate desde 2001 · Bilingüe español e inglés",
    ],
    disclaimer:
      "El registro no crea un contrato de encargo ni garantiza el alta en el MLS, la exposición ni la venta. La remuneración entre agencias es negociable y se confirma por escrito en cada operación. HomesProfessional.com no implica habilitación profesional en ninguna jurisdicción distinta del Estado de Florida.",
    breadcrumb: "Registro de Cooperación entre Agentes",
  },
} as const;

const FAQS: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: "Does registering put my property on the MLS?", a: "No. Miami MLS placement requires eligibility and approval under a separate campaign or mandate." },
    { q: "Do I need written cooperation terms?", a: "No. Request a private review first. Only use professional registration when you have authority to record terms. Brokerages confirm agreements in writing before an introduction." },
    { q: "Is my property published?", a: "No. Carlos checks your authority and compares the property with private agent requests. Your local team retains the client relationship and handles visits." },
    { q: "Can I withdraw?", a: "Yes, at any time, by writing to contact@carlosre.com." },
  ],
  es: [
    { q: "¿Registrarme incluye el inmueble en el MLS?", a: "No. El alta en el MLS de Miami requiere una campaña o un mandato aparte y está sujeta a requisitos y aprobación." },
    { q: "¿Necesito condiciones de colaboración por escrito?", a: "No. Primero puede solicitar una revisión privada. Use el registro profesional solo con autorización para declarar las condiciones. Las agencias confirman el acuerdo por escrito antes de la presentación." },
    { q: "¿Se publica mi inmueble?", a: "No. Carlos revisa la autorización y compara el inmueble con las búsquedas privadas de agentes. Su equipo local conserva la relación con el cliente y gestiona las visitas." },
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
  const professional = hash === "#professional-terms";
  const intent = hash === "#campaign-review" ? "campaign" : hash === "#exclusive-strategy" ? "exclusive" : "property";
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

        <section className="match-register" lang={lang} data-sticky-cta-guard>
          <header>
            <a href={"/global-desk?lang="+lang}>← Miami Global Desk</a>
            <Link to={COOPERATION_REGISTER_PATH[other]+hash} hrefLang={other}>{t.toggle}</Link>
          </header>
          <h1 className="sr-only">{t.title}</h1>
          <div id="register" className="scroll-mt-24">
            <div className="mx-auto max-w-[790px]">
              {professional ? <div id="professional-terms" className="scroll-mt-24">
                <a className="mb-5 inline-block text-gold underline" href="#register">{lang==="es" ? "Sin condiciones escritas · Solicitar revisión privada" : "No written terms? Request a private review"}</a>
                <CooperationRegisterForm lang={lang}/>
              </div> : <div key={intent} id={intent==="campaign" ? "campaign-review" : intent==="exclusive" ? "exclusive-strategy" : "private-review"} className="scroll-mt-24">
                <PrivateMatchForm lang={lang} intent={intent}/>
                {intent==="property" ? <a href="#professional-terms" className="mt-4 block py-3 text-gold underline underline-offset-4">
                  {lang==="es" ? "¿Ya tiene condiciones escritas autorizadas? Abrir registro profesional" : "Already have authorized written terms? Open professional registration"}
                </a> : <a className="mt-4 block py-3 text-gold underline" href="#register">{lang==="es"?"Volver a la revisión privada gratuita":"Return to free private review"}</a>}
              </div>}
              <p className="mt-4 text-sm text-white/85">{lang==="es" ? "Licencia en Florida desde 2001" : "Licensed in Florida since 2001"}</p>
              <p className="mt-2 text-sm text-white/85">Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.</p>
            </div>
          </div>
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
              <a href={`mailto:${CONTACT.email}`} className="text-gold-ink underline underline-offset-2">{CONTACT.email}</a>
              {" · WhatsApp +1 954-865-6622 · 15951 SW 41 St. #700, Weston, FL 33331 · 1-954-450-2000"}
            </p>
            <div className="mt-6 flex items-start gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-primary/70">
              <BadgeCheck size={14} className="mt-0.5 flex-shrink-0 text-gold" />
              <span>Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.</span>
            </div>
            <p className="mt-3 font-sans text-xs leading-relaxed text-ink-primary/70">{t.disclaimer}</p>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA lang={lang} />
      </main>
    </>
  );
}
