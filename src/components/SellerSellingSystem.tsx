import type { HomeLang } from "./homeHeroCopy";
import { NextSteps } from "./NextSteps";

const COPY = {
  en: {
    title: "How Carlos sells your home",
    lead: "One licensed professional follows your sale from the first price discussion to closing day.",
    steps: [
      { title: "Set the price together", body: "Recent closings, the homes competing with yours and your property’s condition, reviewed before you choose a number." },
      { title: "Prepare and photograph", body: "What to repair, what to leave alone, and the photography and video agreed with you before launch." },
      { title: "Reach the agents who bring buyers", body: "Your listing enters the Miami MLS and eligible portals. Carlos also contacts agents whose saved searches match your home." },
      { title: "Negotiate and close", body: "Proof of funds, inspection, appraisal and move dates, followed through until the sale is recorded." },
    ],
    note: "Distribution depends on property eligibility, MLS rules and participating sites. No price, buyer or date is guaranteed.",
    photo: "Carlos with a photography team inside a waterfront home",
  },
  es: {
    title: "Cómo vende Carlos su propiedad",
    lead: "Un solo profesional con licencia sigue su venta desde la primera conversación sobre el precio hasta el cierre.",
    steps: [
      { title: "Fijar el precio juntos", body: "Cierres recientes, propiedades que compiten con la suya y el estado de su casa, revisados antes de elegir una cifra." },
      { title: "Preparar y fotografiar", body: "Qué reparar, qué dejar como está, y las fotos y el video acordados con usted antes de salir al mercado." },
      { title: "Llegar a los agentes que traen compradores", body: "Su propiedad entra en el Miami MLS y en los portales elegibles. Carlos también contacta a agentes cuyas búsquedas guardadas coinciden con ella." },
      { title: "Negociar y cerrar", body: "Fondos del comprador, inspección, tasación y fechas de mudanza, con seguimiento hasta que la venta quede registrada." },
    ],
    note: "La distribución depende de la propiedad, las reglas del MLS y los portales participantes. No se garantiza precio, comprador ni fecha.",
    photo: "Carlos con un equipo de fotografía dentro de una propiedad frente al agua",
  },
};

export function SellerSellingSystem({ lang = "en" }: { lang?: HomeLang } = {}) {
  const t = COPY[lang];
  return (
    <section className="sv-method" aria-labelledby="selling-system-heading">
      <div className="sv-cols">
        <figure className="sv-photo">
          <img src="/images/carlos-property-media-team.webp" alt={t.photo} width={1920} height={1081} loading="lazy" decoding="async" />
          <figcaption>{t.photo}</figcaption>
        </figure>
        <div>
          <h2 id="selling-system-heading" className="sv-title">{t.title}</h2>
          <p className="sv-lead">{t.lead}</p>
          <NextSteps steps={t.steps} />
          <p className="sv-source">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
