import "./landing-entry.css";
import "./home-hero.css";
import "./service-pages.css";
import { trackMicroConversion } from "../lib/analytics";
import { HeroVideoBackdrop } from "./heroes/HeroVideoBackdrop";
import { BuyerSearchPanel } from "./heroes/BuyerSearchPanel";
import { NextSteps } from "./NextSteps";
import type { HomeLang } from "./homeHeroCopy";

const COPY = {
  en: {
    title: "Find your next home.", second: "Know before you offer.",
    summary: "Search homes listed in the Miami MLS. Before you make an offer, Carlos checks recent sales, association costs and condition with you.",
    field: "City, neighborhood or ZIP code", button: "Search homes", searchHref: "/listings",
    ask: "Ask Carlos to narrow the search", newest: "See the newest homes",
    licence: "Florida licensed real estate sales associate SL705771, United Realty Group", image: "Illustrative image",
    checks: {
      title: "What Carlos checks before you offer",
      lead: "A listing rarely tells the whole story. These are the questions to settle before you sign.",
      steps: [
        { title: "The price", body: "Recent closings nearby, and what comparable homes are asking today." },
        { title: "The building or association", body: "Monthly fees, reserves, special assessments and rental rules." },
        { title: "Condition and insurance", body: "Roof age, impact windows, flood zone and the quotes to request early." },
        { title: "The contract", body: "Offer terms, inspection, financing and title, followed through until you have the keys." },
      ],
      note: "Carlos does not give legal, tax or insurance advice. He helps you line up the right professionals.",
      photo: "Carlos Uzcategui on a balcony over the water in Miami",
    },
    brief: {
      title: "Tell Carlos what to look for",
      lead: "Choose the type of home, the area and your budget. There is no cost for the first consultation.",
      label: "What happens next",
      steps: [
        { title: "Carlos reads your criteria", body: "Area, budget, timing and what matters most to you." },
        { title: "You receive a shortlist", body: "Homes checked for current price and availability." },
        { title: "You visit the ones you like", body: "In person, or by video when you are away." },
      ],
      note: "Before touring homes together, a buyer and their agent sign a written agreement that states the services and the compensation.",
    },
    abroad: {
      title: "Buying from another country",
      lead: "You can buy in Florida without living here. Three things to plan early, in English or Spanish.",
      steps: [
        { title: "How you will pay", body: "Cash, or a lender that works with buyers who live abroad. Carlos can introduce lenders for you to compare." },
        { title: "How you will own", body: "In your name or through a company. Ask a cross-border tax adviser before you sign." },
        { title: "How you will close", body: "Visits by video and documents coordinated with the title company, including remote signing where permitted." },
      ],
      link: "Homes and developments in Spain", href: "/global-desk",
    },
  },
  es: {
    title: "Encuentre su próxima casa.", second: "Infórmese antes de ofertar.",
    summary: "Busque propiedades del Miami MLS. Antes de presentar una oferta, Carlos revisa con usted las ventas recientes, los costos de la asociación y el estado de la propiedad.",
    field: "Ciudad, barrio o código postal", button: "Buscar", searchHref: "/es/propiedades",
    ask: "Pedir a Carlos una selección", newest: "Ver las más recientes",
    licence: "Agente asociado con licencia de Florida SL705771, United Realty Group", image: "Imagen ilustrativa",
    checks: {
      title: "Lo que Carlos revisa antes de su oferta",
      lead: "Un anuncio rara vez lo cuenta todo. Estas son las preguntas que conviene resolver antes de firmar.",
      steps: [
        { title: "El precio", body: "Cierres recientes en la zona y lo que piden hoy propiedades comparables." },
        { title: "El edificio o la asociación", body: "Cuotas mensuales, reservas, derramas y reglas de alquiler." },
        { title: "Estado y seguro", body: "Edad del techo, ventanas de impacto, zona de inundación y cotizaciones que conviene pedir pronto." },
        { title: "El contrato", body: "Condiciones de la oferta, inspección, financiación y título, con seguimiento hasta la entrega de llaves." },
      ],
      note: "Carlos no ofrece asesoría legal, fiscal ni de seguros. Le ayuda a reunir a los profesionales adecuados.",
      photo: "Carlos Uzcategui en un balcón frente al agua en Miami",
    },
    brief: {
      title: "Cuéntele a Carlos qué busca",
      lead: "Elija el tipo de propiedad, la zona y su presupuesto. La primera consulta no tiene costo.",
      label: "Qué sucede después",
      steps: [
        { title: "Carlos lee sus criterios", body: "Zona, presupuesto, plazos y lo que más le importa." },
        { title: "Recibe una selección", body: "Propiedades con precio y disponibilidad verificados." },
        { title: "Visita las que le gusten", body: "En persona, o por video cuando esté fuera." },
      ],
      note: "Antes de visitar propiedades juntos, el comprador y su agente firman un acuerdo escrito que indica los servicios y la compensación.",
    },
    abroad: {
      title: "Comprar desde otro país",
      lead: "Puede comprar en Florida sin vivir aquí. Tres cosas que conviene planificar pronto, en español o en inglés.",
      steps: [
        { title: "Cómo va a pagar", body: "Al contado, o con un prestamista que trabaje con compradores que viven en el extranjero. Carlos puede presentarle opciones para comparar." },
        { title: "Cómo será titular", body: "A su nombre o a través de una sociedad. Consulte a un asesor fiscal internacional antes de firmar." },
        { title: "Cómo va a cerrar", body: "Visitas por video y documentos coordinados con la compañía de título, con firma a distancia cuando esté permitida." },
      ],
      link: "Propiedades en España", href: "/es/spain-desk",
    },
  },
};

/** Buyers hero: one search box that opens the MLS search with map and filters. */
export function BuyerHero({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang];
  return (
    <section data-hp-entry="Buyers" className="hh-hero sv-hero-buyer" aria-labelledby="buyer-hero-heading">
      <HeroVideoBackdrop name="buyers" position="center 45%" />
      <div className="hh-copy">
        <h1 id="buyer-hero-heading">{t.title} <em>{t.second}</em></h1>
        <p className="hh-summary">{t.summary}</p>
        <form className="hh-ask" action={t.searchHref} method="get" data-sticky-cta-guard onSubmit={() => trackMicroConversion("property_search", { type: "text", location: "buyers_hero" })}>
          <label className="sr-only" htmlFor="buyer-home-search">{t.field}</label>
          <input id="buyer-home-search" name="q" type="search" placeholder={t.field} autoComplete="off" />
          <button type="submit">{t.button}</button>
        </form>
        <div className="sv-hero-links mt-3">
          <a href="#buyer-mandate" onClick={() => trackMicroConversion("hp_cta_click", { type: "buyer_consultation", location: "buyers_hero" })}>{t.ask}</a>
          <a href="#search" onClick={() => trackMicroConversion("hp_cta_click", { type: "search_mls_hero", location: "buyers_hero" })}>{t.newest}</a>
        </div>
      </div>
      <div className="hh-foot"><span>{t.licence}</span><span>{t.image}</span></div>
    </section>
  );
}

/** The one buyer request form on the page, beside what happens after it is sent. */
export function BuyerBrief({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang].brief;
  return (
    <section id="buyer-mandate" className="sv-ask scroll-mt-20" aria-labelledby="buyer-brief-title">
      <div className="sv-cols sv-cols--form">
        <div>
          <div>
            <h2 id="buyer-brief-title" className="sv-title">{t.title}</h2>
            <p className="sv-lead">{t.lead}</p>
          </div>
          <div>
            <NextSteps steps={t.steps} label={t.label} />
            <p className="sv-source">{t.note}</p>
          </div>
        </div>
        <BuyerSearchPanel es={lang === "es"} />
      </div>
    </section>
  );
}

export function BuyerChecks({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang].checks;
  return (
    <section className="sv-method" aria-labelledby="buyer-checks-title">
      <div className="sv-cols">
        <figure className="sv-photo">
          <img src="/images/carlos-miami-river-1120.webp" alt={t.photo} width={1120} height={631} loading="lazy" decoding="async" className="object-[62%_60%]" />
          <figcaption>{t.photo}</figcaption>
        </figure>
        <div>
          <h2 id="buyer-checks-title" className="sv-title">{t.title}</h2>
          <p className="sv-lead">{t.lead}</p>
          <NextSteps steps={t.steps} />
          <p className="sv-source">{t.note}</p>
        </div>
      </div>
    </section>
  );
}

export function BuyerFromAbroad({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang].abroad;
  return (
    <section className="sv-method sv-method--navy" aria-labelledby="buyer-abroad-title">
      <div className="sv-cols">
        <div>
          <h2 id="buyer-abroad-title" className="sv-title">{t.title}</h2>
          <p className="sv-lead">{t.lead}</p>
          <a className="sv-link" href={t.href}>{t.link}</a>
        </div>
        <NextSteps steps={t.steps} />
      </div>
    </section>
  );
}
