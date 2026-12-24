import "./service-pages.css";
import "./city-seller.css";
import { useState, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { CONTACT, LEAD_MAGNETS } from "../constants";
import { nearbyMarkets } from "../data/nearbyMarkets";
import { trackFunnelEvent } from "../lib/analytics";
import type { AddressMatch } from "../lib/propertyAddress";
import { useHashScroll } from "../lib/useHashScroll";
import { CARLOS_OFFICE, getUrgBranch } from "./CarlosOfficeCard";
import { CarlosBand } from "./CarlosBand";
import { CityClosedSales } from "./CityClosedSales";
import { CityCompetition } from "./CityCompetition";
import { CityNumbers } from "./CityNumbers";
import { CityReview } from "./CityReview";
import { CitySellerHero } from "./CitySellerHero";
import { DesktopStickyCTA } from "./DesktopStickyCTA";
import { ExitIntentModal } from "./ExitIntentModal";
import { FaqAccordion } from "./FaqAccordion";
import { Footer } from "./Footer";
import { SellerIntakeForm } from "./forms/SellerIntakeForm";
import { HomeWhyAgents } from "./HomeBelowTicker";
import { MobileStickyCTA } from "./MobileStickyCTA";
import { Navbar } from "./Navbar";
import { NextSteps } from "./NextSteps";
import { SellerSellingSystem } from "./SellerSellingSystem";
import { ProofStrip } from "./SellersReachHero";
import { JsonLd } from "./SEO/JsonLd";

const SITE = "https://homesprofessional.com";

/**
 * Everything that changes from one city seller page to the next.
 * Describe the place, the housing and the sale, never who lives there. No typed market
 * figures: the numbers band reads cityMarketStats.ts and the sales come live from the MLS.
 */
export interface CitySellerContent {
  /** Route without the leading slash, such as "sell-weston" or "es/vender-weston". */
  slug: string;
  lang?: "en" | "es";
  /** Lead source sent with the form, such as "sell-weston". Also names the JSON-LD blocks. */
  sourcePage: string;
  city: string;
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle?: string;
    twitterDescription?: string;
    image?: string;
    imageSize?: { width: number; height: number };
  };
  /** The same page in the other language. */
  alternate?: { en: string; es: string };
  /** Breadcrumb between the home page and this page. The last entry is this page's name. */
  trail: { name: string; path: string }[];
  service: { name: string; type?: string; areaServed?: Record<string, unknown> };
  /** Extra structured data, such as a report's video. */
  schema?: { id: string; data: Record<string, unknown> }[];
  hero: { title: string; second: string; summary: string };
  /** The page is about selling a condo: condo figures and condo listings come first. */
  condo?: boolean;
  /** Area the listings feed searches by ZIP code when it is not an MLS city, such as Brickell. */
  listingsZone?: string;
  /** MLS City value for closed sales when it differs from `city`. */
  mlsCity?: string;
  /** Place name in the closed sales heading when it differs from `city`. */
  closedSalesLabel?: string;
  /** The city's own market report, under the closed sales. */
  report?: ReactNode;
  local: {
    title: string;
    paragraphs: string[];
    factorsTitle: string;
    factors: { title: string; body: string }[];
    note?: string;
  };
  faqs: { q: string; a: string }[];
  guides?: { href: string; title: string }[];
  /** United Realty Group branch in the city (urgOffices.json id). */
  officeId?: string;
  buyerPoints?: string[];
}

const COPY = {
  en: {
    home: { name: "Home", path: "/" },
    formTitle: (city: string) => `See how your ${city} property compares`,
    formLead: "Two short steps: the address, then your name and how Carlos should reach you.",
    stepsLabel: "What happens next",
    steps: [
      { title: "Give the address", body: "Carlos looks at recent sales of homes like yours, close to yours." },
      { title: "Talk it through", body: "Carlos contacts you to discuss price, likely costs and when you need to move." },
      { title: "Decide with the numbers", body: "You get a price range, a cost estimate and a selling plan. There is no commitment to list." },
    ],
    faqTitle: (city: string) => `Questions from ${city} sellers`,
    guides: (city: string) => `Guides for ${city} sellers`, nearby: "Selling nearby",
    sellIn: "Sell in", office: "The office behind your sale", branch: "branch", headquarters: "Plantation headquarters", carlosOffice: "Carlos’s office",
    officeNote: "By appointment, in English or Spanish.", buying: (city: string) => `Buying in ${city}`, buy: "Start a buyer consultation",
    all: [{ name: "All of South Florida", path: "/sell" }, { name: "All service areas", path: "/service-areas" }],
    netSheet: "Download the 2026 net sheet (PDF)",
  },
  es: {
    home: { name: "Inicio", path: "/es" },
    formTitle: (city: string) => `Compare su propiedad con otras ventas en ${city}`,
    formLead: "Dos pasos cortos: la dirección y, después, su nombre y cómo prefiere que Carlos le contacte.",
    stepsLabel: "Qué sucede después",
    steps: [
      { title: "Indique la dirección", body: "Carlos revisa las ventas recientes de propiedades similares cerca de la suya." },
      { title: "Hable con Carlos", body: "Carlos le contacta para hablar del precio, los costos probables y su fecha de mudanza." },
      { title: "Decida con los números", body: "Recibe un rango de precio, un estimado de costos y un plan de venta, sin compromiso de listar." },
    ],
    faqTitle: (city: string) => `Preguntas de propietarios en ${city}`,
    guides: (city: string) => `Guías para vender en ${city}`, nearby: "Vender en otras ciudades",
    sellIn: "Vender en", office: "La oficina que respalda su venta", branch: "oficina", headquarters: "sede central en Plantation", carlosOffice: "Oficina de Carlos",
    officeNote: "Con cita previa, en español o inglés.", buying: (city: string) => `Comprar en ${city}`, buy: "Hablar sobre una compra",
    all: [{ name: "Todo el sur de Florida", path: "/es/vender" }, { name: "Informe de ventas cerradas y pendientes", path: "/es/informe-de-mercado" }],
    netSheet: "",
  },
};

/** Questions every owner has, whatever the city. Shown after the city's own guides. */
const SHARED_GUIDES = [
  { href: "/journal/post-occupancy-agreement-south-florida-2026", title: "How to stay in your home after closing" },
  { href: "/journal/seller-closing-costs-south-florida-2026", title: "What it costs to sell in South Florida" },
];

const SPANISH_CITIES = [
  { slug: "es/vender-weston", label: "Weston" },
  { slug: "es/vender-coral-gables", label: "Coral Gables" },
  { slug: "es/vender-brickell", label: "Brickell" },
  { slug: "es/vender-doral", label: "Doral" },
  { slug: "es/vender-miami", label: "Miami" },
  { slug: "es/vender-hialeah", label: "Hialeah" },
  { slug: "es/vender-kendall", label: "Kendall" },
  { slug: "es/vender-pembroke-pines", label: "Pembroke Pines" },
  { slug: "es/vender-aventura", label: "Aventura" },
  { slug: "es/vender-fort-lauderdale", label: "Fort Lauderdale" },
];

/** The one design for every city seller page, in English and Spanish. */
export function CitySellerPage({ content }: { content: CitySellerContent }) {
  useHashScroll();
  const { slug, sourcePage, city, seo, hero, local, faqs, guides = [], lang = "en" } = content;
  const t = COPY[lang];
  const allGuides = lang === "es" ? guides : [...guides, ...SHARED_GUIDES.filter((shared) => !guides.some((guide) => guide.href === shared.href))];
  const [address, setAddress] = useState<AddressMatch | null>(null);
  const url = `${SITE}/${slug}`;
  const image = `${SITE}${seo.image ?? "/images/og-default.png"}`;
  const trail = [t.home, ...content.trail];
  const mlsCity = content.mlsCity ?? city;
  const office = content.officeId && content.officeId !== "weston" ? getUrgBranch(content.officeId) : undefined;
  // A branch that has not opened yet is not presented as an office.
  const branch = office?.status === "active" ? office : undefined;
  const nearby = lang === "es" ? SPANISH_CITIES.filter((item) => item.slug !== slug) : nearbyMarkets(slug);

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={seo.ogTitle} />
        <meta property="og:description" content={seo.ogDescription} />
        <meta property="og:image" content={image} />
        {seo.imageSize && <meta property="og:image:width" content={String(seo.imageSize.width)} />}
        {seo.imageSize && <meta property="og:image:height" content={String(seo.imageSize.height)} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.twitterTitle ?? seo.ogTitle} />
        <meta name="twitter:description" content={seo.twitterDescription ?? seo.ogDescription} />
        <meta name="twitter:image" content={image} />
        {content.alternate && <link rel="alternate" hrefLang="x-default" href={`${SITE}/${content.alternate.en}`} />}
        {content.alternate && <link rel="alternate" hrefLang="en" href={`${SITE}/${content.alternate.en}`} />}
        {content.alternate && <link rel="alternate" hrefLang="es" href={`${SITE}/${content.alternate.es}`} />}
      </Helmet>
      <JsonLd id={`${sourcePage}-breadcrumb`} data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map((item, index) => ({
          "@type": "ListItem", position: index + 1, name: item.name, item: `${SITE}${item.path}`,
        })),
      }} />
      <JsonLd id={`${sourcePage}-faq`} data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
      }} />
      <JsonLd id={`${sourcePage}-service`} data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: content.service.name,
        serviceType: content.service.type ?? "Real estate listing and seller representation",
        areaServed: content.service.areaServed ?? { "@type": "City", name: city, addressRegion: "FL", addressCountry: "US" },
        provider: { "@id": `${SITE}/#agent` },
        url,
      }} />
      {content.schema?.map(({ id, data }) => <JsonLd key={id} id={id} data={data} />)}

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv sv--city">
          <CitySellerHero lang={lang} {...hero} source={sourcePage} fallbackCity={city === "Downtown Miami" ? "Miami" : city} onAddress={setAddress} />
          <ProofStrip lang={lang} />
          <CityNumbers area={city} condo={content.condo} lang={lang} />

          <section className="sv-ask scroll-mt-20" id="contact" aria-labelledby="seller-intake-heading">
            <div className="sv-cols sv-cols--form">
              <div>
                <div>
                  <h2 id="seller-intake-heading" className="sv-title">{t.formTitle(city)}</h2>
                  <p className="sv-lead">{t.formLead}</p>
                </div>
                <div><NextSteps steps={t.steps} label={t.stepsLabel} /></div>
              </div>
              <SellerIntakeForm sourcePage={sourcePage} es={lang === "es"} start={address} />
            </div>
          </section>

          <CityClosedSales city={mlsCity} label={content.closedSalesLabel} lang={lang} />
          {content.report}

          <section className="sv-method sv-method--ivory" aria-labelledby="city-local-title">
            <div className="sv-cols">
              <div>
                <h2 id="city-local-title" className="sv-title">{local.title}</h2>
                {local.paragraphs.map((text) => <p key={text} className="sv-lead cl-text">{text}</p>)}
                {local.note && <p className="sv-source">{local.note}</p>}
              </div>
              <div>
                <h3 className="cl-factors">{local.factorsTitle}</h3>
                <NextSteps steps={local.factors} label={local.factorsTitle} />
              </div>
            </div>
          </section>

          <SellerSellingSystem lang={lang} />
          <HomeWhyAgents lang={lang} />
          <CityReview city={city} lang={lang} />

          <section className="sv-faq" aria-labelledby="city-faq-title">
            <div className="sv-cols">
              <h2 id="city-faq-title" className="sv-title">{t.faqTitle(city)}</h2>
              <FaqAccordion faqs={faqs} tone="light" />
            </div>
          </section>

          <CityCompetition zone={content.listingsZone ?? mlsCity} condo={content.condo} lang={lang} />

          <section className="cg">
            <div className="cg-cols">
              {(allGuides.length > 0 || t.netSheet) && (
                <div>
                  <h2>{t.guides(city)}</h2>
                  <ul className="cg-list">
                    {allGuides.map((guide) => <li key={guide.href}><a href={guide.href}>{guide.title}</a></li>)}
                    {t.netSheet && <li><a href={LEAD_MAGNETS.sellerNetSheet.url} download onClick={() => trackFunnelEvent("net_sheet_download", { source: sourcePage })}>{t.netSheet}</a></li>}
                  </ul>
                </div>
              )}
              <div>
                <h2>{t.nearby}</h2>
                <ul className="cg-list cg-list--pairs">
                  {nearby.map((item) => <li key={item.slug}><a href={`/${item.slug}`}>{t.sellIn} {item.label}</a></li>)}
                  {t.all.map((item) => <li key={item.path}><a href={item.path}>{item.name}</a></li>)}
                </ul>
              </div>
              <div>
                <h2>{t.office}</h2>
                {branch && <address><strong>United Realty Group, {branch.id === "corporate-plantation" ? t.headquarters : lang === "es" ? `${t.branch} de ${branch.name}` : `${branch.name} ${t.branch}`}</strong>{branch.address}</address>}
                <address>
                  <strong>{t.carlosOffice}: United Realty Group, Weston</strong>
                  {CARLOS_OFFICE.display}
                  <br /><a className="sv-link" href={CONTACT.phoneUSLink}>{CONTACT.phoneUSDisplay}</a>
                  <br />{t.officeNote}
                </address>
              </div>
              {content.buyerPoints && (
                <div>
                  <h2>{t.buying(city)}</h2>
                  <ul className="cg-points">{content.buyerPoints.map((point) => <li key={point}>{point}</li>)}</ul>
                  <a className="sv-link" href={lang === "es" ? "/es/comprar" : "/buy"}>{t.buy}</a>
                </div>
              )}
            </div>
            <nav className="cg-trail" aria-label={lang === "es" ? "Ruta de navegación" : "Breadcrumb"}>
              {trail.map((item, index) => index < trail.length - 1
                ? <span key={item.path}><a href={item.path}>{item.name}</a>{" · "}</span>
                : <span key={item.path} aria-current="page">{city}, FL</span>)}
            </nav>
          </section>
          <CarlosBand lang={lang} source={`${sourcePage}-close`} />
        </div>

        <Footer />
        <MobileStickyCTA />
        <DesktopStickyCTA ctaHref="#contact" lang={lang} />
        <ExitIntentModal lang={lang} />
      </main>
    </>
  );
}
