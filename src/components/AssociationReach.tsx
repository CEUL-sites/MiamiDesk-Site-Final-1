import figures from "../data/figures.json";
import { NextSteps } from "./NextSteps";
import type { HomeLang } from "./homeHeroCopy";

const EXPOSURE_URL = "https://www.miamirealtors.com/services/products-and-services/globalexposure/";
const PARTNERS_URL = figures.partnerOrganizations.cite;

const COPY = {
  en: {
    title: "More agents see the property.",
    lead: `Carlos is a member of Miami and South Florida REALTORS®, ${figures.associationRank.phrase} ${figures.associationRank.attribution}. Eligible listings can travel through its MLS, partner websites and referral network.`,
    figuresLabel: "Association network figures",
    figures: [
      { value: figures.usMls.value, label: "U.S. MLSs connected through the RPR data exchange" },
      { value: figures.sharedMlsMembers.value, label: "REALTORS® in MLSs with shared access" },
      { value: figures.globalWebsites.value, label: `websites and apps, in ${figures.languages.value} languages` },
      { value: figures.partnerOrganizations.value, label: "partner organizations around the world" },
    ],
    rowsLabel: "How a listing travels",
    rows: [
      { title: "Miami MLS", body: "The system where South Florida agents find, share and record sales. Eligible listings enter here." },
      { title: "Shared MLS access", body: "Partner MLSs in California, Georgia, Michigan, Colorado and Mexico." },
      { title: "Websites and apps", body: "Realtor.com®, Homes.com, Juwai and others. Through ListHub, the brokerage chooses where listings appear." },
      { title: "New development", body: "NEO, the association’s showcase for pre-construction and projects under construction." },
      { title: "Referrals from abroad", body: "The Referral Network and Global Property Exchange connect members with partner organizations in other countries." },
    ],
    note: "Placement depends on the property, MLS rules and each site. Not every property appears everywhere, and participating sites change. Wider exposure does not guarantee a buyer, a price or a date.",
    source: "Sources: Miami and South Florida REALTORS®, membership (May 2026), “Link to the World” (2025),", exposure: "Global Exposure", and: "and", partners: "Global Partners", tail: "pages, December 2026; Realtors Property Resource (RPR).",
  },
  es: {
    title: "Más agentes ven la propiedad.",
    lead: "Carlos es miembro de Miami and South Florida REALTORS®, la mayor asociación local de REALTORS® del mundo según su anuncio de fusión de abril de 2026. Las propiedades que cumplen los requisitos pueden llegar a su MLS, a sitios web asociados y a su red de referidos.",
    figuresLabel: "Cifras de la red de la asociación",
    figures: [
      { value: figures.usMls.value, label: "MLS de EE. UU. conectados por el intercambio de datos de RPR" },
      { value: "282.000+", label: "REALTORS® en MLS con acceso compartido" },
      { value: figures.globalWebsites.value, label: `sitios web y aplicaciones, en ${figures.languages.value} idiomas` },
      { value: figures.partnerOrganizations.value, label: "organizaciones asociadas en el mundo" },
    ],
    rowsLabel: "Cómo se difunde una propiedad",
    rows: [
      { title: "MLS de Miami", body: "El sistema donde los agentes del sur de Florida buscan, comparten y registran ventas. Las propiedades que cumplen los requisitos entran aquí." },
      { title: "Acceso compartido entre MLS", body: "MLS asociados en California, Georgia, Michigan, Colorado y México." },
      { title: "Sitios web y aplicaciones", body: "Realtor.com®, Homes.com, Juwai y otros. Con ListHub, la firma elige dónde aparecen sus propiedades." },
      { title: "Obra nueva", body: "NEO, el escaparate de la asociación para proyectos en preventa y en construcción." },
      { title: "Referidos desde el extranjero", body: "La red de referidos y Global Property Exchange conectan a los miembros con organizaciones asociadas de otros países." },
    ],
    note: "La publicación depende de la propiedad, de las reglas del MLS y de cada sitio. No todas las propiedades aparecen en todos los sitios, y los participantes cambian. Una mayor difusión no garantiza un comprador, un precio ni una fecha.",
    source: "Fuentes: Miami and South Florida REALTORS®, número de miembros (mayo de 2026), “Link to the World” (2025), páginas", exposure: "Global Exposure", and: "y", partners: "Global Partners", tail: ", diciembre de 2026; Realtors Property Resource (RPR).",
  },
};

/**
 * What Carlos's association membership adds to a listing: sourced figures and the
 * tools behind them. Shared by the Agents and Global Desk pages, EN and ES.
 * 300+ counts partner organizations; never swap it for the 437+ signed agreements.
 */
export function AssociationReach({ lang = "en", title, lead, id }: { lang?: HomeLang; title?: string; lead?: string; id?: string }) {
  const t = COPY[lang];
  return (
    <section id={id} className="sv-method sv-method--navy sv-reach scroll-mt-20" aria-labelledby="association-reach-title">
      <div className="sv-cols">
        <div>
          <h2 id="association-reach-title" className="sv-title">{title ?? t.title}</h2>
          <p className="sv-lead">{lead ?? t.lead}</p>
          <ul className="sv-figures" aria-label={t.figuresLabel}>
            {t.figures.map((item) => <li key={item.label}><strong>{item.value}</strong><span>{item.label}</span></li>)}
          </ul>
        </div>
        <NextSteps steps={t.rows} label={t.rowsLabel} />
      </div>
      <div className="sv-reach-notes">
        <p>{t.note}</p>
        <p>
          {t.source} <a href={EXPOSURE_URL} target="_blank" rel="noopener noreferrer">{t.exposure}</a> {t.and}{" "}
          <a href={PARTNERS_URL} target="_blank" rel="noopener noreferrer">{t.partners}</a>{lang === "es" ? "" : " "}{t.tail}
        </p>
      </div>
    </section>
  );
}
