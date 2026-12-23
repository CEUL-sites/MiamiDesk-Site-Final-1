import "./home-hero.css";
import "./carlos-band.css";
import { trackContact } from "../lib/analytics";
import { CONTACT } from "../constants";

const COPY = {
  en: { title: "Would you rather talk first?", body: "Call Carlos or send him a WhatsApp message, in English or Spanish.", call: "Call", photo: "Carlos Uzcategui on a Miami waterfront balcony" },
  es: { title: "¿Prefiere hablar primero?", body: "Llame a Carlos o escríbale por WhatsApp, en español o inglés.", call: "Llamar", photo: "Carlos Uzcategui en un balcón frente a la bahía de Miami" },
};

/** Last band of a page: Carlos himself, with his two direct lines. */
export function CarlosBand({ lang = "en", source }: { lang?: "en" | "es"; source: string }) {
  const t = COPY[lang];
  return (
    <section className="carlos-band" aria-labelledby="carlos-band-title">
      <img src="/images/carlos-miami-river.webp" alt={t.photo} width="1600" height="901" loading="lazy" decoding="async" />
      <div>
        <h2 id="carlos-band-title">{t.title}</h2>
        <p>{t.body}</p>
        <div className="carlos-band-lines" data-sticky-cta-guard>
          <a className="hh-button" href={CONTACT.phoneUSLink} onClick={() => trackContact("phone", source)}>{t.call} {CONTACT.phoneUSDisplay}</a>
          <a className="carlos-band-line" href={lang === "es" ? CONTACT.whatsappHelloEs : CONTACT.whatsappHello} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", source)}>WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
