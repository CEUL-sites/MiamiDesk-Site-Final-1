import "./landing-entry.css";
import "./home-hero.css";
import "./service-pages.css";
import { useEffect, useState, type ReactNode } from "react";
import { CONTACT } from "../constants";
import { trackContact, trackMicroConversion } from "../lib/analytics";
import { FormTabs } from "./FormTabs";
import { HeroFootage } from "./HeroFootage";
import { HOME_COPY, type HomeLang } from "./homeHeroCopy";
import { NextSteps } from "./NextSteps";

type Need = "referral" | "listing";
const ANCHORS: Record<string, Need> = {
  "#south-florida-referral": "referral",
  "#referral-form": "referral",
  "#submit-listing": "listing",
};

const careers = (text: string) => `https://wa.me/19548656622?text=${encodeURIComponent(text)}`;

const COPY = {
  en: {
    hero: {
      title: "Refer your client.", second: "Keep the relationship.",
      summary: "Carlos represents your buyer or seller in South Florida. The referral terms are in writing before he meets your client, and you hear from him through closing.",
      button: "Refer a client", whatsapp: "WhatsApp Carlos", note: "Carlos replies personally, in English or Spanish.",
      photo: "United Realty Group headquarters in Plantation, Florida", caption: "United Realty Group headquarters, Plantation",
    },
    paths: {
      title: "Three ways to work together",
      items: [
        { title: "Refer a buyer or seller", body: "Your client gets local representation. Your referral is documented first.", link: "Start a referral", href: "#south-florida-referral" },
        { title: "Present a listing", body: "Show a property, project or portfolio to South Florida buyer agents.", link: "Present a listing", href: "#submit-listing" },
        { title: "Join United Realty Group", body: "Grow your business with 3,500+ agents and 19 Florida office locations.", link: "See what you get", href: "#join-urg" },
      ],
    },
    intake: {
      title: "Tell Carlos about your client or your listing", lead: "Choose one to start.", tabsLabel: "What would you like to send?",
      next: "What happens next",
      referral: {
        tab: "Refer a client",
        steps: [
          { title: "Carlos replies to you first", body: "He asks what your client needs before contacting anyone." },
          { title: "The terms go in writing", body: "United Realty Group and your brokerage sign the referral agreement before the introduction." },
          { title: "You stay informed", body: "You get news at each stage: visits, offer, contract and closing." },
        ],
        note: "For licensed professionals. Referral compensation is negotiable, agreed in writing and paid between brokerages at closing. Florida services are provided through United Realty Group.",
      },
      listing: {
        tab: "Present a listing",
        steps: [
          { title: "Carlos reviews the property", body: "Your authority to offer it, the price, the documents and who is likely to buy it." },
          { title: "You agree the plan", body: "What is shared, with whom and on what terms, in writing." },
          { title: "You keep your mandate", body: "Your agency keeps the client, the visits, the negotiation and the closing." },
        ],
        note: "The review is private and publishes nothing. Miami MLS placement requires approval. No buyer, price or sale is guaranteed.",
      },
      compare: "Compare the Global Desk options", compareHref: "/global-desk#routes",
    },
    carlos: {
      title: "The agent your client will meet",
      lead: "Licensed in Florida since 2001, Carlos works with buyers and sellers in English and Spanish. His training matches the sales your clients ask about.",
      photo: "Carlos Uzcategui with the photography team at a Miami waterfront property",
      member: "Carlos Uzcategui, REALTOR®, is a member of Miami and South Florida REALTORS®.",
    },
    join: {
      figure: "3,500+", title: "Agents chose this firm. Your turn.",
      body: "New to real estate or changing brokerages, you get guidance from Carlos, offices near your clients and the tools that come with REALTOR® membership.",
      photo: "United Realty Group office in Weston, Florida",
      button: "Ask about joining",
      whatsapp: careers("Hi Carlos, I'm a real estate agent (or getting licensed) and I'd like to learn about building my career with you at United Realty Group."),
      offices: "See the office locations", guide: "Preview the career guide (in Spanish)",
      standing: "Where the brokerage stands",
      getTitle: "What you get",
      get: [
        { title: "Guidance from Carlos", body: "Pricing, preparing a listing and working with international clients." },
        { title: "Offices near your clients", body: "19 Florida office locations." },
        { title: "Association tools", body: "Miami MLS, contract forms and a legal hotline through REALTOR® membership." },
      ],
      source: "Sources: United Realty Group; Florida Realtors® member benefits, December 2026. Membership and MLS fees may apply. Income is not guaranteed.",
    },
  },
  es: {
    hero: {
      title: "Refiera a su cliente.", second: "Conserve la relación.",
      summary: "Carlos representa a su comprador o vendedor en el sur de Florida. Las condiciones del referido quedan por escrito antes de conocer a su cliente, y él le mantiene informado hasta el cierre.",
      button: "Referir un cliente", whatsapp: "WhatsApp con Carlos", note: "Carlos responde personalmente, en español o en inglés.",
      photo: "Sede de United Realty Group en Plantation, Florida", caption: "Sede de United Realty Group, Plantation",
    },
    paths: {
      title: "Tres formas de trabajar juntos",
      items: [
        { title: "Refiera un comprador o vendedor", body: "Su cliente recibe representación local. Su referido queda documentado primero.", link: "Empezar un referido", href: "#referral-form" },
        { title: "Presente una propiedad", body: "Muestre un inmueble, un proyecto o una cartera a agentes de compradores del sur de Florida.", link: "Presentar una propiedad", href: "#submit-listing" },
        { title: "Únase a United Realty Group", body: "Haga crecer su negocio con más de 3.500 agentes y 19 ubicaciones de oficinas en Florida.", link: "Ver qué recibe", href: "#join-urg" },
      ],
    },
    intake: {
      title: "Cuéntele a Carlos sobre su cliente o su propiedad", lead: "Elija una opción para empezar.", tabsLabel: "¿Qué desea enviar?",
      next: "Qué sucede después",
      referral: {
        tab: "Referir un cliente",
        steps: [
          { title: "Carlos le responde primero", body: "Pregunta qué necesita su cliente antes de contactar a nadie." },
          { title: "Las condiciones, por escrito", body: "United Realty Group y su agencia firman el acuerdo de referido antes de la presentación." },
          { title: "Usted sigue informado", body: "Recibe noticias en cada etapa: visitas, oferta, contrato y cierre." },
        ],
        note: "Para profesionales con licencia. La compensación del referido es negociable, se acuerda por escrito y se paga entre firmas al cierre, según las normas de cada lugar. Los servicios en Florida se prestan a través de United Realty Group.",
      },
      listing: {
        tab: "Presentar una propiedad",
        steps: [
          { title: "Carlos revisa la propiedad", body: "Su autorización para ofrecerla, el precio, los documentos y quién podría comprarla." },
          { title: "Acuerdan el plan", body: "Qué se comparte, con quién y en qué condiciones, por escrito." },
          { title: "Usted conserva su encargo", body: "Su agencia conserva el cliente, las visitas, la negociación y el cierre." },
        ],
        note: "La revisión es privada y no publica nada. El alta en el MLS de Miami requiere aprobación. No se garantiza un comprador, un precio ni una venta.",
      },
      compare: "Comparar las opciones de Global Desk", compareHref: "/es/spain-desk#routes",
    },
    carlos: {
      title: "El agente que conocerá su cliente",
      lead: "Con licencia de Florida desde 2001, Carlos trabaja con compradores y vendedores en español y en inglés. Su formación responde a las ventas que más le piden sus clientes.",
      photo: "Carlos Uzcategui con el equipo de fotografía en una propiedad frente al agua en Miami",
      member: "Carlos Uzcategui, REALTOR®, es miembro de Miami and South Florida REALTORS®.",
    },
    join: {
      figure: "3.500+", title: "agentes eligieron esta firma. Ahora usted.",
      body: "Si empieza en el sector o quiere cambiar de firma, cuenta con la orientación de Carlos, oficinas cerca de sus clientes y las herramientas de la membresía REALTOR®.",
      photo: "Oficina de United Realty Group en Weston, Florida",
      button: "Preguntar cómo unirse",
      whatsapp: careers("Hola Carlos, soy agente inmobiliario (o estoy obteniendo mi licencia) y me gustaría saber cómo desarrollar mi carrera con usted en United Realty Group."),
      offices: "Ver las oficinas", guide: "Leer la guía profesional",
      standing: "La posición de la firma",
      getTitle: "Qué recibe",
      get: [
        { title: "Orientación de Carlos", body: "Precio, preparación de propiedades y trabajo con clientes internacionales." },
        { title: "Oficinas cerca de sus clientes", body: "19 ubicaciones de oficinas en Florida." },
        { title: "Herramientas de la asociación", body: "MLS de Miami, contratos y consulta legal con la membresía REALTOR®." },
      ],
      source: "Fuentes: United Realty Group; beneficios para miembros de Florida Realtors®, diciembre de 2026. Pueden aplicarse cuotas de membresía y del MLS. No se garantizan ingresos.",
    },
  },
};

/** Agents hero: the brokerage headquarters, one promise and one action. */
export function AgentHero({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang].hero;
  return (
    <section data-hp-entry="Agents" className="hh-hero sv-hero-seller sv-hero-agents" aria-labelledby="agent-hero-heading">
      <div className="sv-hero-photo sv-hero-photo--office">
        <img src="/images/home-urg-headquarters.webp" alt={t.photo} width="1400" height="788" fetchPriority="high" decoding="async" />
        <HeroFootage src="/videos/urg-headquarters-tour.mp4" lang={lang} />
      </div>
      <div className="hh-copy">
        <h1 id="agent-hero-heading">{t.title} <em>{t.second}</em></h1>
        <p className="hh-summary">{t.summary}</p>
        <div className="sv-hero-links" data-sticky-cta-guard>
          <a className="hh-button" href="#south-florida-referral" onClick={() => trackMicroConversion("hp_cta_click", { type: "agent_referral", location: "agents_hero" })}>{t.button}</a>
          <a href={lang === "es" ? CONTACT.whatsappBrokerUSEs : CONTACT.whatsappBroker} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "agents_hero")}>{t.whatsapp}</a>
        </div>
        <p className="hh-note">{t.note}</p>
      </div>
      <div className="hh-foot"><span>{HOME_COPY[lang].licence}</span><span>{t.caption}</span></div>
    </section>
  );
}

/** Agents, offices and years, each with its source. */
export function AgentProof({ lang = "en" }: { lang?: HomeLang }) {
  const t = HOME_COPY[lang];
  return (
    <section className="hh-proof" aria-label={t.proofLabel}>
      <ul>{t.proof.map((item) => <li key={item.label}><strong>{item.value}</strong>{item.label}</li>)}</ul>
      <p>{t.proofSource}</p>
    </section>
  );
}

export function AgentPaths({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang].paths;
  return (
    <section id="choose-path" className="sv-paths" aria-labelledby="agent-paths-title">
      <h2 id="agent-paths-title" className="sv-title">{t.title}</h2>
      <ul>
        {t.items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <a className="sv-link" href={item.href}>{item.link}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Referral or listing: one form visible at a time, with the steps that follow it. */
export function AgentIntake({ lang = "en", referral, listing }: { lang?: HomeLang; referral: ReactNode; listing: ReactNode }) {
  const t = COPY[lang].intake;
  const [need, setNeed] = useState<Need>("referral");
  useEffect(() => {
    const fromHash = () => {
      const match = ANCHORS[window.location.hash];
      if (match) setNeed(match);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  return (
    <section id="agent-intake" className="sv-ask" aria-labelledby="agent-intake-title">
      {/* Every link sent to agents before the redesign still lands on this form. */}
      {Object.keys(ANCHORS).map((hash) => <span key={hash} id={hash.slice(1)} className="block scroll-mt-28" />)}
      <div className="sv-cols sv-cols--form">
        <div>
          <div>
            <h2 id="agent-intake-title" className="sv-title">{t.title}</h2>
            <p className="sv-lead">{t.lead}</p>
          </div>
          <div aria-live="polite">
            <NextSteps steps={t[need].steps} label={t.next} />
            <p className="sv-source">{t[need].note}</p>
            {need === "listing" && <a className="sv-link" href={t.compareHref}>{t.compare}</a>}
          </div>
        </div>
        <FormTabs
          name="agent-intake" label={t.tabsLabel} active={need} onChange={setNeed}
          tabs={[
            { id: "referral", label: t.referral.tab, anchor: lang === "es" ? "referral-form" : "south-florida-referral", panel: referral },
            { id: "listing", label: t.listing.tab, anchor: "submit-listing", panel: listing },
          ]}
        />
      </div>
    </section>
  );
}

export function AgentCarlos({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang].carlos;
  const credentials = HOME_COPY[lang].why.credentials.map((item) => ({ title: item.about, body: `${item.name} (${item.short})` }));
  return (
    <section className="sv-method" aria-labelledby="agent-carlos-title">
      <div className="sv-cols">
        <figure className="sv-photo">
          <img src="/images/carlos-media-team-editorial-20261012.jpg" alt={t.photo} width={1600} height={901} loading="lazy" decoding="async" />
          <figcaption>{t.photo}</figcaption>
        </figure>
        <div>
          <h2 id="agent-carlos-title" className="sv-title">{t.title}</h2>
          <p className="sv-lead">{t.lead}</p>
          <NextSteps steps={credentials} />
          <p className="sv-member">
            <img src="/images/miami-realtors-logo.png" alt="" width={800} height={347} loading="lazy" decoding="async" />
            <span>{t.member}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Joining the brokerage: a real office, dated rankings with their source, and what an agent gets. */
export function JoinUrg({ lang = "en" }: { lang?: HomeLang }) {
  const t = COPY[lang].join;
  const { why } = HOME_COPY[lang];
  return (
    <section id="join-urg" className="hh-why sv-join scroll-mt-16" aria-labelledby="join-urg-title">
      <div className="hh-why-main">
        <figure>
          <img src="/images/urg-weston-office.webp" alt={t.photo} width={1400} height={1867} loading="lazy" decoding="async" />
          <figcaption>{t.photo}</figcaption>
        </figure>
        <div className="hh-why-copy">
          <p className="hh-figure">{t.figure}</p>
          <h2 id="join-urg-title">{t.title}</h2>
          <p>{t.body}</p>
          <div className="sv-hero-links" data-sticky-cta-guard>
            <a className="hh-button" href={t.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "agents_careers")}>{t.button}</a>
            <a href="https://www.urgfl.com/office-locations/" target="_blank" rel="noopener noreferrer">{t.offices}</a>
            <a href="/la-comision-secreta">{t.guide}</a>
          </div>
        </div>
      </div>
      <div className="hh-standing">
        <h3>{t.standing}</h3>
        <ul>{why.standing.map((item) => <li key={item.value}><strong>{item.value}</strong><span>{item.label}</span></li>)}</ul>
        <p className="hh-source">{why.standingSource}</p>
      </div>
      <div className="hh-why-more">
        <div>
          <h3>{t.getTitle}</h3>
          <ul className="hh-creds">{t.get.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.body}</span></li>)}</ul>
        </div>
        <div>
          <h3>{why.officesTitle}</h3>
          <ul className="hh-offices">
            {why.offices.map((city) => (
              <li key={city}>
                <img src={`/images/home-urg-${city.toLowerCase().replace(" ", "-")}.webp`} alt="" width={640} height={440} loading="lazy" decoding="async" />
                <span>{city}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="hh-source sv-join-source">{t.source}</p>
    </section>
  );
}
