import "./landing-entry.css";
import "./home-hero.css";
import "./service-pages.css";
import type { ReactNode } from "react";
import { CONTACT } from "../constants";
import figures from "../data/figures.json";
import { pushEvent, trackContact } from "../lib/analytics";
import { COOPERATION_REGISTER_PATH } from "./CooperationRoutes";
import { HOME_COPY, type HomeLang } from "./homeHeroCopy";
import { PORTAL_AGENT_HASH } from "./portal/PortalBrowser";
import { PropertyJourney } from "./PropertyJourney";

const COPY = {
  en: {
    hero: {
      title: "Reach South Florida’s agents.", second: <>And their <span className="sv-keep">high-net-worth</span> buyers.</>,
      summary: `Eligible properties can get the exposure South Florida owners count on: the Miami MLS, where agents in an association of more than ${figures.members.value} members find, share and record sales. More agents can bring more buyers to compete for yours.`,
      campaign: "Request a campaign review", review: "Get a free private review",
      buyer: "Florida agent with a buyer?", buyerLink: "Send a buyer brief",
      photo: "Carlos Uzcategui on a balcony over the Miami waterfront, with PortMiami behind him", caption: "Carlos Uzcategui, Miami waterfront",
    },
    work: {
      title: "You run the sale. Carlos works Miami.",
      lead: "Your agency keeps the mandate and the client. Five steps, agreed in writing, take your property to a buyer inquiry.",
      label: "How Miami Global Desk works",
      steps: [
        { title: "You send the property", body: "Location, price, documents and your written authority to offer it." },
        { title: "Carlos reviews it", body: "How it fits South Florida buyers, and whether it can go in the Miami MLS." },
        { title: "You approve the plan", body: "What is shared, with whom and on what terms." },
        { title: "Miami agents evaluate it", body: "Each agent decides whether it suits a buyer they represent." },
        { title: "The inquiry comes to you", body: "Your team leads the visits, the negotiation and the closing." },
      ],
    },
  },
  es: {
    hero: {
      title: "Llegue a los agentes del sur de Florida.", second: "Y a sus compradores de alto patrimonio.",
      summary: `Si cumple los requisitos, su inmueble puede entrar donde venden los propietarios del sur de Florida: el MLS de Miami, donde agentes de una asociación de más de ${figures.members.value.replace(",", ".")} miembros buscan, comparten y registran ventas. Más agentes pueden traer más compradores que compitan por él.`,
      campaign: "Solicitar revisión de campaña", review: "Revisión privada gratuita",
      buyer: "¿Es agente en Florida y tiene un comprador?", buyerLink: "Envíe su búsqueda",
      photo: "Carlos Uzcategui en un balcón frente al mar en Miami, con PortMiami al fondo", caption: "Carlos Uzcategui, Miami",
    },
    work: {
      title: "Usted dirige la venta. Carlos trabaja Miami.",
      lead: "Su agencia conserva el encargo y el cliente. Cinco pasos, acordados por escrito, llevan su inmueble hasta la consulta de un comprador.",
      label: "Cómo funciona Miami Global Desk",
      steps: [
        { title: "Usted envía el inmueble", body: "Ubicación, precio, documentos y su autorización escrita para ofrecerlo." },
        { title: "Carlos lo revisa", body: "Cómo encaja con los compradores del sur de Florida y si puede entrar en el MLS de Miami." },
        { title: "Usted aprueba el plan", body: "Qué se comparte, con quién y en qué condiciones." },
        { title: "Los agentes de Miami lo valoran", body: "Cada agente decide si conviene a un comprador que representa." },
        { title: "La consulta llega a su equipo", body: "Su equipo dirige las visitas, la negociación y el cierre." },
      ],
    },
  },
};

/** Global Desk hero: Carlos in Miami, one promise, the paid campaign first and the free review beside it. */
export function GlobalDeskHero({ lang }: { lang: HomeLang }) {
  const t = COPY[lang].hero;
  const track = (cta_type: string) => pushEvent("global_desk_cta_click", { cta_type, cta_location: "hero", language: lang });
  return (
    <section data-hp-entry="GlobalDesk" className="hh-hero sv-hero-seller sv-hero-desk" lang={lang} aria-labelledby="global-hero-heading">
      <div className="sv-hero-photo sv-hero-photo--desk">
        <img
          src="/images/carlos-miami-river.webp" srcSet="/images/carlos-miami-river-640.webp 640w, /images/carlos-miami-river-1120.webp 1120w, /images/carlos-miami-river.webp 1920w" sizes="100vw"
          alt={t.photo} width="1920" height="1081" fetchPriority="high" decoding="async"
        />
      </div>
      <div className="hh-copy">
        <p className="sv-hero-label">Miami Global Desk</p>
        <h1 id="global-hero-heading">{t.title} <em>{t.second}</em></h1>
        <p className="hh-summary">{t.summary}</p>
        <div className="sv-hero-links" data-sticky-cta-guard>
          <a className="hh-button" href={COOPERATION_REGISTER_PATH[lang]+"#campaign-review"} onClick={() => track("campaign_review")}>{t.campaign}</a>
          <a href={COOPERATION_REGISTER_PATH[lang]+"#register"} onClick={() => track("cooperation_register")}>{t.review}</a>
        </div>
        <p className="hh-note">{t.buyer} <a href={PORTAL_AGENT_HASH} onClick={() => track("international_portal")}>{t.buyerLink}</a></p>
      </div>
      <div className="hh-foot"><span>{HOME_COPY[lang].licence}</span><span>{t.caption}</span></div>
    </section>
  );
}

/** Who does what, in order. The page adds the partnership invitation under the steps. */
export function GlobalDeskWork({ lang, children }: { lang: HomeLang; children: ReactNode }) {
  const t = COPY[lang].work;
  return (
    <section id="how-it-works" className="sv-method scroll-mt-16" lang={lang} aria-labelledby="global-desk-work-title">
      <div className="sv-film-head">
        <h2 id="global-desk-work-title" className="sv-title">{t.title}</h2>
        <p className="sv-lead">{t.lead}</p>
      </div>
      <PropertyJourney lang={lang} steps={t.steps} label={t.label} />
      <div className="sv-film-more">{children}</div>
    </section>
  );
}

/** The U.S. line in both languages. */
export function GlobalDeskWhatsApp({ lang }: { lang: HomeLang }) {
  return (
    <a className="sv-link" href={lang === "es" ? CONTACT.whatsappBrokerUSEs : CONTACT.whatsappBroker} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "global_desk_intake")}>
      {HOME_COPY[lang].whatsapp}
    </a>
  );
}
