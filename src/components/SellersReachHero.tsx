import "./landing-entry.css";
import "./home-hero.css";
import "./service-pages.css";
import { trackContact, trackFunnelEvent } from "../lib/analytics";
import { CONTACT } from "../constants";
import { RATING_VALUE, REALTOR_PROFILE_URL } from "../data/reviews";
import figures from "../data/figures.json";
import type { HomeLang } from "./homeHeroCopy";

const COPY = {
  en: {
    title: "Sell on your terms.", second: "Plan your next move.",
    summary: "Carlos compares the sales near you, shows what you could keep after costs and mortgage payoff, and plans the sale around your move.",
    button: "Plan my sale", note: "No commitment to list. Carlos replies personally.", whatsapp: "WhatsApp Carlos",
    video: "Watch: sell first, move once",
    photo: "Carlos Uzcategui on a Miami waterfront balcony", licence: "Florida licensed real estate sales associate SL705771, United Realty Group",
    caption: "Carlos Uzcategui, Miami",
    proofLabel: "Experience and reviews",
    proof: ["Licensed in Florida since 2001", "Average of verified Realtor.com® reviews", "United Realty Group agents"], years: "years",
    source: "Sources: Florida DBPR;", profile: "Realtor.com® profile", brokerage: "; United Realty Group.",
  },
  es: {
    title: "Venda con sus condiciones.", second: "Planifique su próximo paso.",
    summary: "Carlos compara las ventas cercanas, le muestra cuánto podría quedarle después de costos e hipoteca y organiza la venta según su mudanza.",
    button: "Planificar mi venta", note: "Sin compromiso de listar. Carlos responde personalmente.", whatsapp: "WhatsApp con Carlos",
    video: "",
    photo: "Carlos Uzcategui en un balcón frente a la bahía de Miami", licence: "Agente asociado con licencia de Florida SL705771, United Realty Group",
    caption: "Carlos Uzcategui, Miami",
    proofLabel: "Experiencia y reseñas",
    proof: ["Con licencia de Florida desde 2001", "Promedio de reseñas verificadas en Realtor.com®", "Agentes de United Realty Group"], years: "años",
    source: "Fuentes: Florida DBPR;", profile: "perfil en Realtor.com®", brokerage: "; United Realty Group.",
  },
};

/** Sellers hero (EN and ES): a real photograph, one promise and one action. */
export function SellersReachHero({ lang = "en" }: { lang?: HomeLang } = {}) {
  const t = COPY[lang];
  return (
    <>
      <section data-hp-entry="SellersReachHero" className="hh-hero sv-hero-seller" aria-labelledby="seller-reach-title">
        <div className="sv-hero-photo">
          <img src="/images/carlos-waterfront-editorial-20261012.jpg" alt={t.photo} width="1600" height="901" fetchPriority="high" decoding="async" />
        </div>
        <div className="hh-copy">
          <h1 id="seller-reach-title">{t.title} <em>{t.second}</em></h1>
          <p className="hh-summary">{t.summary}</p>
          <div className="sv-hero-links" data-sticky-cta-guard>
            <a className="hh-button seller-reach-primary" href="#contact" onClick={() => trackFunnelEvent("seller_strategy_cta", { source: "sellers_hero" })}>{t.button}</a>
            <a href={lang === "es" ? CONTACT.whatsappUSEs : CONTACT.whatsappUS} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "sellers_hero")}>{t.whatsapp}</a>
            {t.video && <a href="#post-occupancy-video">{t.video}</a>}
          </div>
          <p className="hh-note">{t.note}</p>
        </div>
        <div className="hh-foot"><span>{t.licence}</span><span>{t.caption}</span></div>
      </section>
      <ProofStrip lang={lang} />
    </>
  );
}

/** Years licensed, review average and brokerage size, each with its source. */
export function ProofStrip({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang];
  const values = [`${figures.yearsLicensed.value} ${t.years}`, RATING_VALUE, figures.urgAgents.value];
  return (
    <section className="hh-proof" aria-label={t.proofLabel}>
      <ul>{t.proof.map((label, index) => <li key={label}><strong>{values[index]}</strong>{label}</li>)}</ul>
      <p>{t.source} <a className="underline" href={REALTOR_PROFILE_URL} target="_blank" rel="noopener noreferrer">{t.profile}</a>{t.brokerage}</p>
    </section>
  );
}
