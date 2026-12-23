import { Helmet } from "react-helmet-async";
import { ArrowRight, BadgeCheck, MessageCircle } from "lucide-react";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { InViewVideo } from "../components/InViewVideo";
import { RanchListingForm, RANCH_WHATSAPP } from "../components/forms/RanchListingForm";
import { FIGURES } from "../data/figures";

// ──────────────────────────────────────────────────────────────────────────
// Ranch Desk — ranch and farmland listings for Spain, Florida and Venezuela.
// One component, two routes: /ranch-and-farmland-sales (en) and
// /es/venta-de-fincas-rusticas (es). Ranch management is a small optional
// panel, not the headline: the page sells the listing.
// ──────────────────────────────────────────────────────────────────────────

type Lang = "en" | "es";

const SITE = "https://homesprofessional.com";
export const RANCH_PATHS = { en: "/ranch-and-farmland-sales", es: "/es/venta-de-fincas-rusticas" } as const;

const COPY = {
  en: {
    title: "Sell Your Ranch or Farmland to International Buyers",
    description:
      "Florida ranch listings, and buyer outreach for ranches in northern Spain and Venezuela with licensed local agencies. Private ranch review with Carlos Uzcategui.",
    ogTitle: "Ranch Desk · Sell Your Ranch to International Buyers",
    eyebrow: "Ranch Desk · Spain · Florida · Venezuela",
    h1a: "Sell your ranch to",
    h1b: "international buyers.",
    sub: "A pricing read, a buyer profile and a marketing plan that puts your ranch or farmland in front of Latin American, U.S. and European buyers.",
    ctaPrimary: "List my ranch",
    ctaWhatsApp: "WhatsApp Carlos",
    cardEyebrow: "Your ranch listing advisor",
    cardLines: [
      "Ranch Management Program, Texas Christian University · Class of 1997",
      "Florida real estate advisor since 2001 · CLHMS · Seller Representative Specialist (SRS)",
      "English and Spanish · United Realty Group, Plantation, Florida",
    ],
    statsLabels: {
      members: "Miami and South Florida REALTORS® members",
      usMls: "U.S. MLSs via RPR",
      portals: "Global websites and apps",
      agreements: "International association agreements",
    },
    statsSource:
      "Association network figures, not United Realty Group or Carlos Uzcategui figures. They apply to eligible Florida listings. Sources: Miami and South Florida REALTORS®, post-merger May 11, 2026 (members); Realtors Property Resource National MLS data exchange (U.S. MLSs); MIAMI REALTORS® International Referral Network (websites and apps; not all properties appear on all sites); MIAMI REALTORS® Global Council (agreements).",
    marketsEyebrow: "Ranch markets",
    marketsH2a: "Three markets.",
    marketsH2b: "One listing desk.",
    markets: [
      { img: "/images/ranch/ranch-navarra.webp", alt: "Cattle ranch with a stone farmhouse beside a river in Navarra, northern Spain", region: "Europe", name: "Ranches in northern Spain", body: "Cattle fincas and farmhouses across the north, presented with licensed local agencies." },
      { img: "/images/ranch/ranch-florida.webp", alt: "Cattle ranch with live oaks and a pond in Florida", region: "United States", name: "Ranches in Florida", body: "Cattle ranches and agricultural land, listed through United Realty Group." },
      { img: "/images/ranch/ranch-venezuela.webp", alt: "Cattle ranch and hacienda on the Venezuelan llanos", region: "Latin America", name: "Ranches in Venezuela", body: "Cattle country where Carlos has managed ranches, presented with licensed local agencies." },
    ],
    illustrative: "Illustrative image",
    heroIllustrative: "Background video: illustrative images, not actual listings.",
    agentsLine:
      "We cooperate with licensed local agents who know your area, and with international agents who bring buyers from abroad.",
    mgmtEyebrow: "Ranch management, coordinated",
    mgmtH2: "We can coordinate the management of your ranch while it sells.",
    mgmtBody:
      "A ranch-management graduate sets the plan, and independent local professionals carry out the work. The aim is a well-kept, documented ranch for buyers, without you running it from a distance.",
    mgmtItems: ["Herd, pasture and water kept in order", "Buildings, fencing and equipment maintained", "Regular reports to the owner or the family"],
    formEyebrow: "Private ranch review",
    formH2a: "Let's start with",
    formH2b: "your ranch.",
    formSub: "Confidential. No listing commitment. Carlos replies personally with a proposed strategy call.",
    urgCaption: "United Realty Group corporate office · Plantation, Florida · 3,500+ agents · 19 Florida office locations",
    urgVideoTitle: "United Realty Group corporate headquarters",
    faqEyebrow: "Common questions",
    faqs: [
      { q: "Which ranches do you list?", a: "Cattle ranches, rural fincas and farmland with a main house in Spain, Florida and Venezuela, for owners, heirs and the agents who represent them." },
      { q: "Do I have to stop running the ranch to sell it?", a: "No. If you prefer, we coordinate ranch management while it is on the market, to help keep the operation documented for buyers." },
      { q: "Who will see my ranch?", a: "Licensed local agents in your area and international agents with buyers in Latin America, the United States and Europe. Florida ranches are marketed through United Realty Group and the MLS. No sale result is guaranteed." },
    ],
    breadcrumb: "Ranch & Farmland Sales",
  },
  es: {
    title: "Venta de fincas rústicas y ganaderas | Ranch Desk",
    description:
      "Fincas rústicas y ganaderas en el norte de España, Florida y Venezuela, presentadas a compradores internacionales junto a agencias locales con licencia.",
    ogTitle: "Ranch Desk · Venda su finca a compradores internacionales",
    eyebrow: "Ranch Desk · España · Florida · Venezuela",
    h1a: "Venda su finca a",
    h1b: "compradores internacionales.",
    sub: "Una lectura de precio, un perfil de comprador y un plan de comercialización que lleva su finca rústica o ganadera ante compradores latinoamericanos, estadounidenses y europeos.",
    ctaPrimary: "Vender mi finca",
    ctaWhatsApp: "WhatsApp con Carlos",
    cardEyebrow: "Su asesor para vender la finca",
    cardLines: [
      "Ranch Management Program, Texas Christian University · Promoción de 1997",
      "Asesor inmobiliario en Florida desde 2001 · CLHMS · Seller Representative Specialist (SRS)",
      "Español e inglés · United Realty Group, Plantation, Florida",
    ],
    statsLabels: {
      members: "Miembros de Miami and South Florida REALTORS®",
      usMls: "MLS de EE. UU. vía RPR",
      portals: "Sitios web y aplicaciones globales",
      agreements: "Acuerdos con asociaciones internacionales",
    },
    statsSource:
      "Cifras de la red de la asociación, no de United Realty Group ni de Carlos Uzcategui. Se aplican a propiedades elegibles en Florida. Fuentes: Miami and South Florida REALTORS®, tras la fusión del 11 de mayo de 2026 (miembros); intercambio nacional de datos MLS de Realtors Property Resource (MLS de EE. UU.); MIAMI REALTORS® International Referral Network (sitios y aplicaciones; no todas las propiedades aparecen en todos); MIAMI REALTORS® Global Council (acuerdos).",
    marketsEyebrow: "Mercados de fincas",
    marketsH2a: "Tres mercados.",
    marketsH2b: "Un solo desk.",
    markets: [
      { img: "/images/ranch/ranch-navarra.webp", alt: "Finca ganadera con caserío de piedra junto a un río en Navarra, norte de España", region: "Europa", name: "Fincas ganaderas en el norte de España", body: "Fincas ganaderas y caseríos del norte, presentados junto a agencias locales con licencia." },
      { img: "/images/ranch/ranch-florida.webp", alt: "Rancho ganadero con robles y estanque en Florida", region: "Estados Unidos", name: "Ranchos ganaderos en Florida", body: "Ranchos ganaderos y tierra agrícola, comercializados a través de United Realty Group." },
      { img: "/images/ranch/ranch-venezuela.webp", alt: "Hacienda y ganado en los llanos venezolanos", region: "Latinoamérica", name: "Fincas ganaderas en Venezuela", body: "Tierra ganadera donde Carlos ha gestionado fincas, presentada junto a agencias locales con licencia." },
    ],
    illustrative: "Imagen ilustrativa",
    heroIllustrative: "Vídeo de fondo: imágenes ilustrativas, no propiedades en venta.",
    agentsLine:
      "Cooperamos con agentes locales con licencia que conocen su zona y con agentes internacionales que traen compradores del exterior.",
    mgmtEyebrow: "Gestión de la finca, coordinada",
    mgmtH2: "Podemos coordinar la gestión de su finca mientras se vende.",
    mgmtBody:
      "Un titulado en Ranch Management fija el plan, y profesionales locales independientes realizan el trabajo. El objetivo es una finca cuidada y documentada para los compradores, sin que usted la gestione a distancia.",
    mgmtItems: ["Ganado, pastos y agua en orden", "Edificios, cercados y maquinaria mantenidos", "Informes periódicos al propietario o a la familia"],
    formEyebrow: "Valoración privada de su finca",
    formH2a: "Empecemos por",
    formH2b: "su finca.",
    formSub: "Confidencial. Sin compromiso de venta. Carlos responde personalmente con una propuesta de llamada de estrategia.",
    urgCaption: "Sede central de United Realty Group · Plantation, Florida · 3.500+ agentes · 19 ubicaciones de oficinas en Florida",
    urgVideoTitle: "Sede central de United Realty Group",
    faqEyebrow: "Preguntas frecuentes",
    faqs: [
      { q: "¿Qué fincas comercializan?", a: "Fincas ganaderas, fincas rústicas y tierra agrícola con vivienda en el norte de España, Florida y Venezuela, para propietarios, herederos y los agentes que los representan." },
      { q: "¿Tengo que dejar de explotar la finca para venderla?", a: "No. Si lo prefiere, coordinamos la gestión de la finca mientras está en venta, para ayudar a mantener la explotación documentada ante los compradores." },
      { q: "¿Quién verá mi finca?", a: "Agentes locales con licencia de su zona y agentes internacionales con compradores en Latinoamérica, Estados Unidos y Europa. Los ranchos de Florida se comercializan a través de United Realty Group y el MLS. No se garantiza ningún resultado de venta." },
    ],
    breadcrumb: "Venta de fincas rústicas",
  },
} as const;

export default function RanchDeskPage({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang];
  const url = `${SITE}${RANCH_PATHS[lang]}`;
  const other = lang === "en" ? "es" : "en";
  const stats = [
    { v: lang === "es" ? FIGURES.members.value.replace(",", ".") : FIGURES.members.value, l: t.statsLabels.members },
    { v: FIGURES.usMls.value, l: t.statsLabels.usMls },
    { v: FIGURES.globalWebsites.value, l: t.statsLabels.portals },
    { v: FIGURES.internationalAgreements.value, l: t.statsLabels.agreements },
  ];

  return (
    <>
      <Helmet>
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <meta
          name="keywords"
          content={
            lang === "es"
              ? "vender finca rústica, vender finca ganadera, venta de fincas rústicas Navarra, fincas en venta norte de España, finca heredada venta"
              : "sell a ranch, sell farmland, sell a cattle ranch, ranches for sale in Spain, ranch for sale Florida, ranches in Venezuela"
          }
        />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="en" href={`${SITE}${RANCH_PATHS.en}`} />
        <link rel="alternate" hrefLang="es" href={`${SITE}${RANCH_PATHS.es}`} />
        <link rel="alternate" hrefLang="x-default" href={`${SITE}${RANCH_PATHS.en}`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={t.ogTitle} />
        <meta property="og:description" content={t.description} />
        <meta property="og:image" content={`${SITE}/images/ranch/ranch-hero-poster.webp`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t.ogTitle} />
        <meta name="twitter:description" content={t.description} />
        <meta name="twitter:image" content={`${SITE}/images/ranch/ranch-hero-poster.webp`} />
      </Helmet>
      <JsonLd
        id={`ranch-desk-breadcrumb-${lang}`}
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: lang === "es" ? "Inicio" : "Home", item: `${SITE}${lang === "es" ? "/es" : "/"}` },
            { "@type": "ListItem", position: 2, name: t.breadcrumb, item: url },
          ],
        }}
      />
      <JsonLd
        id={`ranch-desk-service-${lang}`}
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: t.title,
          provider: { "@id": `${SITE}/#agent` },
          serviceType: lang === "es" ? "Venta de fincas rústicas y ganaderas" : "Ranch and farmland listing",
          description: t.description,
          areaServed: ["Spain", "Florida", "Venezuela"],
          availableLanguage: ["English", "Spanish"],
          url,
        }}
      />
      <JsonLd
        id={`ranch-desk-faq-${lang}`}
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      <main id="main-content" className="min-h-screen bg-ivory pb-20 lg:pb-0">
        <Navbar />

        {/* ── Hero: the three ranch markets fade behind the headline ── */}
        <section className="relative overflow-hidden bg-[#091622] px-6 pb-12 pt-24 text-white md:pb-16 md:pt-32">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/videos/ranch_markets_hero.mp4"
            poster="/images/ranch/ranch-hero-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#091622]/95 via-[#091622]/80 to-[#091622]/60" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_340px]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold">{t.eyebrow}</p>
              <h1 className="mt-5 font-serif leading-[1.04]" style={{ fontSize: "clamp(2.4rem, 6vw, 4.4rem)" }}>
                {t.h1a} <em className="italic text-[#E6CA94]">{t.h1b}</em>
              </h1>
              <p className="mt-5 max-w-xl font-sans text-lg font-light leading-relaxed text-white/85">{t.sub}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="group inline-flex items-center gap-2 rounded bg-[#E6CA94] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep hover:opacity-90">
                  {t.ctaPrimary}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href={RANCH_WHATSAPP[lang]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded border border-white/30 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-white/85 hover:border-white/60 hover:text-white">
                  <MessageCircle size={14} />
                  {t.ctaWhatsApp}
                </a>
              </div>
            </div>

            <aside className="mx-auto w-full max-w-[340px] overflow-hidden rounded-xl border border-[#E6CA94]/35 bg-[#0D1B2A]/90">
              <img
                src="/images/carlos-headshot-20261112.webp"
                alt="Carlos Uzcategui"
                width={340}
                height={300}
                className="block aspect-[1/0.88] w-full object-cover object-top"
              />
              <div className="space-y-2 p-5">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6CA94]">{t.cardEyebrow}</p>
                <p className="font-serif text-2xl">Carlos Uzcategui</p>
                {t.cardLines.map((line) => (
                  <p key={line} className="font-sans text-sm leading-snug text-white/80">{line}</p>
                ))}
              </div>
            </aside>
          </div>

          <div className="relative mx-auto mt-12 max-w-6xl">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l} className="min-w-0 rounded-lg border border-white/15 bg-white/[0.05] p-4">
                  <p className="font-serif text-[#E6CA94]" style={{ fontSize: "clamp(1.6rem, 3vw, 2.3rem)", lineHeight: 1.1 }}>{s.v}</p>
                  <p className="mt-1.5 font-sans text-xs leading-snug text-white/80 sm:text-sm">{s.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 font-sans text-[11px] leading-relaxed text-white/60">{t.statsSource}</p>
            <p className="mt-1 font-sans text-[11px] text-white/50">{t.heroIllustrative}</p>
          </div>
        </section>

        {/* ── Markets ── */}
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-ink">{t.marketsEyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-navy-deep md:text-5xl">
              {t.marketsH2a} <em className="italic text-gold">{t.marketsH2b}</em>
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {t.markets.map((m) => (
                <article key={m.name} className="flex flex-col overflow-hidden rounded-lg border border-hairline bg-white">
                  <img src={m.img} alt={m.alt} width={480} height={360} loading="lazy" className="block aspect-[4/3] w-full object-cover" />
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold-ink">{m.region}</p>
                    <h3 className="font-serif text-2xl leading-snug text-navy-deep">{m.name}</h3>
                    <p className="font-sans text-[15px] leading-relaxed text-ink-primary/70">{m.body}</p>
                    <p className="mt-auto pt-1 font-sans text-xs text-ink-primary/50">{t.illustrative}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 max-w-3xl font-sans text-[15px] leading-relaxed text-ink-primary/70">{t.agentsLine}</p>
          </div>
        </section>

        {/* ── Ranch management — a small optional panel ── */}
        <section className="px-6 pb-16 md:pb-20">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-8 rounded-xl bg-navy-deep p-8 text-white md:p-10">
            <div className="min-w-0 flex-[1_1_320px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">{t.mgmtEyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight">{t.mgmtH2}</h2>
              <p className="mt-3 font-sans text-[15px] leading-relaxed text-white/75">{t.mgmtBody}</p>
            </div>
            <ul className="flex min-w-0 flex-[1_1_300px] flex-col gap-2.5">
              {t.mgmtItems.map((item) => (
                <li key={item} className="rounded-md border border-white/15 px-4 py-3 font-sans text-[15px]">{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Form + United Realty Group ── */}
        <section id="contact" className="scroll-mt-24 border-t border-hairline bg-white px-6 py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-ink">{t.formEyebrow}</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-navy-deep">
                {t.formH2a} <em className="italic text-gold">{t.formH2b}</em>
              </h2>
              <p className="mt-3 mb-6 font-sans text-[15px] leading-relaxed text-ink-primary/70">{t.formSub}</p>
              <RanchListingForm lang={lang} sourcePage={`ranch-desk-${lang}`} />
            </div>
            <figure className="flex flex-col gap-3">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-navy-deep bg-cover bg-center" style={{ backgroundImage: "url(/images/urg-corporate-hq-aerial.webp)" }}>
                <InViewVideo
                  src="/videos/urg_corporate_hq.mp4"
                  poster="/images/urg-corporate-hq-aerial.webp"
                  title={t.urgVideoTitle}
                  muted
                  autoPlay
                  loop
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-start gap-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-gold-ink">
                <BadgeCheck size={14} className="mt-0.5 flex-shrink-0" />
                {t.urgCaption}
              </figcaption>
              <div className="mt-4 divide-y divide-hairline border-t border-hairline">
                <p className="pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-gold-ink">{t.faqEyebrow}</p>
                {t.faqs.map((f) => (
                  <details key={f.q} className="group py-3">
                    <summary className="cursor-pointer list-none font-serif text-lg text-navy-deep">{f.q}</summary>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-ink-primary/70">{f.a}</p>
                  </details>
                ))}
              </div>
            </figure>
          </div>
          <p className="mx-auto mt-10 max-w-6xl font-sans text-sm text-ink-primary/60">
            <a href={RANCH_PATHS[other]} className="text-gold-ink underline underline-offset-2">
              {lang === "en" ? "Leer en español" : "Read in English"}
            </a>
          </p>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
