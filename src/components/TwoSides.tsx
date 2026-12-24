import "./home-films.css";
import { trackContact, trackMicroConversion } from "../lib/analytics";
import { CONTACT } from "../constants";
import { FilmFeature } from "./FilmFeature";
import type { HomeLang } from "./homeHeroCopy";

const COPY = {
  en: {
    title: "Every front door", accent: "has two sides.",
    sides: [
      { id: "sell", label: "If you are selling", question: "What is my home worth, and who will see it?", body: "Carlos builds your price on closed sales near you, then plans how buyers’ agents will come to know your home.", button: "Plan my sale", href: "#list-here", image: "/images/front-door-outside.webp", whatsapp: CONTACT.whatsappSell, chat: "WhatsApp SELL" },
      { id: "buy", label: "If you are buying", question: "Is this the right home, in the right market?", body: "A house and a condo are two different markets. Know which one you are in before you make an offer.", button: "Search homes", href: "/listings", image: "/images/front-door-inside.webp", whatsapp: CONTACT.whatsappBuy, chat: "WhatsApp BUY" },
    ],
    note: "AI-generated scenes. Not listings or clients.",
  },
  es: {
    title: "Toda puerta", accent: "tiene dos lados.",
    sides: [
      { id: "sell", label: "Si vende", question: "¿Cuánto vale mi casa y quién la verá?", body: "Carlos calcula su precio con ventas cerradas cercanas y planifica cómo darla a conocer a los agentes de los compradores.", button: "Planificar mi venta", href: "#list-here", image: "/images/front-door-outside.webp", whatsapp: CONTACT.whatsappSellEs, chat: "WhatsApp VENDER" },
      { id: "buy", label: "Si compra", question: "¿Es la casa adecuada, en el mercado adecuado?", body: "Una casa y un condominio son dos mercados distintos. Sepa en cuál está antes de hacer una oferta.", button: "Buscar propiedades", href: "/es/propiedades", image: "/images/front-door-inside.webp", whatsapp: CONTACT.whatsappBuyEs, chat: "WhatsApp COMPRAR" },
    ],
    note: "Escenas generadas con IA. No son propiedades en venta ni clientes.",
  },
};

/** The front door from both sides: owner outside, buyer inside, the film between them. */
export function TwoSides({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang];
  return (
    <section className="ts" aria-labelledby="two-sides-title">
      <h2 id="two-sides-title">{t.title} <em>{t.accent}</em></h2>
      <div className="ts-stage">
        {t.sides.map((side) => (
          <div key={side.id} className={`ts-side ts-side--${side.id}`}>
            <img src={side.image} alt="" width={1280} height={720} loading="lazy" decoding="async" />
            <div className="ts-copy">
              <p className="ts-label">{side.label}</p>
              <h3>{side.question}</h3>
              <p>{side.body}</p>
              <div className="ts-actions">
                <a className="hh-button" href={side.href} onClick={() => trackMicroConversion("hp_cta_click", { type: `two_sides_${side.id}`, location: "two_sides" })}>{side.button}</a>
                <a className="ts-chat" href={side.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", `two_sides_${side.id}`)}>{side.chat}</a>
              </div>
            </div>
          </div>
        ))}
        <div className="ts-film"><FilmFeature film="door" lang={lang} location="two_sides" /></div>
      </div>
      <p className="ts-note">{t.note}</p>
    </section>
  );
}
