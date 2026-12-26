import "./home-hero.css";
import "./home-films.css";
import { trackContact, trackMicroConversion } from "../lib/analytics";
import { CONTACT } from "../constants";
import { FilmFeature } from "./FilmFeature";
import type { HomeFilmId } from "./homeFilms";
import type { HomeLang } from "./homeHeroCopy";

interface MoveFilm { film: HomeFilmId; title: string; body: string; chat: string; whatsapp: string; guide: string; href: string }

const COPY: Record<HomeLang, { title: string; accent: string; films: MoveFilm[] }> = {
  en: {
    title: "If you sell,", accent: "where do you go next?",
    films: [
      { film: "homestead", title: "Know your homestead dates before you sell", body: "The homestead exemption outside school taxes goes up in 2027 and again in 2028. See who qualifies for the larger amount, and the dates to meet if you want to apply to take part of your Save Our Homes savings to your next home.", chat: "Send HOMESTEAD on WhatsApp", whatsapp: CONTACT.whatsappHomestead, guide: "Read the Amendment 3 guide", href: "/journal/florida-amendment-3-home-sellers-homestead-portability-2026" },
      { film: "stay", title: "Close the sale, then stay for an agreed time", body: "If the buyer agrees in writing, you may be able to sell, receive your proceeds and move only once. Put the last day, daily cost, deposit and insurance in writing before closing.", chat: "Send STAY on WhatsApp", whatsapp: CONTACT.whatsappStay, guide: "Read the post-occupancy guide", href: "/journal/post-occupancy-agreement-south-florida-2026" },
      { film: "downsize", title: "See what a smaller home could save", body: "Follow one couple’s example, including a property tax step that is easy to miss. Then ask Carlos to run it with your own numbers.", chat: "Send DOWNSIZE on WhatsApp", whatsapp: CONTACT.whatsappDownsize, guide: "Read a worked downsizing example", href: "/journal/downsizing-south-florida-homestead-portability-example-2026" },
    ],
  },
  es: {
    title: "Si vende,", accent: "¿adónde irá después?",
    films: [
      { film: "homestead", title: "Conozca sus fechas de homestead antes de vender", body: "La exención homestead, sin contar los impuestos escolares, sube en 2027 y otra vez en 2028. Vea quién puede recibir la cantidad mayor y qué fechas debe cumplir si quiere solicitar llevar a su próxima casa parte de su ahorro por Save Our Homes.", chat: "Revisar mis fechas por WhatsApp", whatsapp: CONTACT.whatsappHomesteadEs, guide: "Leer la guía de la Enmienda 3 (en inglés)", href: "/journal/florida-amendment-3-home-sellers-homestead-portability-2026" },
      { film: "stay", title: "Cierre la venta y quédese un tiempo acordado", body: "Si el comprador lo acepta por escrito, usted podría vender, recibir su dinero y mudarse una sola vez. Deje por escrito antes del cierre el último día, el costo diario, el depósito y el seguro.", chat: "Preguntar por WhatsApp", whatsapp: CONTACT.whatsappStayEs, guide: "Leer la guía (en inglés)", href: "/journal/post-occupancy-agreement-south-florida-2026" },
      { film: "downsize", title: "Vea un ejemplo de lo que podría ahorrar una casa más pequeña", body: "Siga el ejemplo de una pareja, incluido un trámite del impuesto a la propiedad que es fácil pasar por alto. Después, pida a Carlos que lo calcule con sus números.", chat: "Calcular mi caso por WhatsApp", whatsapp: CONTACT.whatsappDownsizeEs, guide: "Leer un ejemplo completo (en inglés)", href: "/journal/downsizing-south-florida-homestead-portability-example-2026" },
    ],
  },
};

/** Seller pages: homestead dates, staying after closing, and moving to a smaller home. */
export function NextMoveFilms({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang];
  return (
    <section className="nm" aria-labelledby="next-move-title">
      <h2 id="next-move-title">{t.title} <em>{t.accent}</em></h2>
      <div className="nm-grid">
        {t.films.map((item) => (
          <article key={item.film} id={item.film === "stay" ? "post-occupancy-video" : undefined} className="nm-item scroll-mt-24">
            <FilmFeature film={item.film} lang={lang} location="seller_page" />
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <div className="nm-actions">
                <a className="hh-button" href={item.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", `film_${item.film}`)}>{item.chat}</a>
                <a href={item.href} onClick={() => trackMicroConversion("hp_cta_click", { type: `film_guide_${item.film}`, location: "seller_page" })}>{item.guide}</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
