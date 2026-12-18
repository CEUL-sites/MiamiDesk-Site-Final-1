import { Explore } from "../components/PageGuide";
import "../components/landing-entry.css";
import "../components/global-desk-hero.css";
import { RanchDeskBadge } from "../components/RanchDeskBadge";
import { CARLOS_PROFILE } from "../content/carlosProfile";
import { AssociationFilms } from "../components/AssociationFilms";
import { GlobalResearchLinks } from "../components/GlobalResearchLinks";
import { DistributionMetrics } from "../components/DistributionMetrics";
import { RealtorAssociationVideoHub } from "../components/RealtorAssociationVideoHub";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Building2, Check, ChevronDown, Handshake, Mail, MessageCircle, ShieldCheck, UserRoundCheck, UsersRound } from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { Footer } from "../components/Footer";
import { GlobalActivationFlow, type ActivationStage } from "../components/GlobalActivationFlow";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { Navbar } from "../components/Navbar";
import { HeroVideoBackdrop, type HeroPoster } from "../components/heroes/HeroVideoBackdrop";
import { JsonLd } from "../components/SEO/JsonLd";
import { GlobalDeskListingForm, type ListingStart } from "../components/forms/GlobalDeskListingForm";
import { CooperationRoutes, COOPERATION_REGISTER_PATH } from "../components/CooperationRoutes";
import { PortalBrowser, PORTAL_AGENT_HASH, PORTAL_ANCHOR } from "../components/portal/PortalBrowser";
import { AgencyPartnerForm } from "../components/forms/AgencyPartnerForm";
import { pushEvent } from "../lib/analytics";
import { HouseBotHero } from "../components/housebot/HouseBotHero";
import { InViewVideo } from "../components/InViewVideo";

// The phone art box is 370px tall (global-desk-hero.css), so it shows only the
// vertical centre of the 720x1180 phone cut. This is that centre (rows
// 174-1006), enough for every width down to 320px.
const GLOBAL_PHONE_POSTER: HeroPoster = { src: "/images/hero/global-mobile-crop.webp", width: 720, height: 832 };

type Lang = "en" | "es";

const WA_US = "https://wa.me/19548656622";
const WA_ES = "https://wa.me/34646853078";

const COPY = {
  en: {
    product: "Miami Global Desk · International Listing Activation",
    title: "International Prime Property—Activated for South Florida’s Professional Buyer-Agent Market.",
    lead: "For agencies and developers: Carlos and United Realty Group prepare selected inventory for Greater Miami agent discovery and qualified buyer introductions.",
    body: "Your team retains the mandate, client relationship, local negotiation, and closing.",
    explore: "Explore U.S. Activation",
    discuss: "Request a Private Discussion",
    proof: [["≈94,000", "Association members"], ["World’s largest", "Local Realtor® association"], ["437+", "Signed international agreements"]],
    proofNote: "Source: Miami and South Florida REALTORS® merger announcement (April 20, 2026).",
    workflowKicker: "A direct professional route",
    workflowTitle: "How Miami Global Desk works",
    workflowBody: "One activation path into the Greater Miami professional agent network. The originating agency or developer keeps the mandate and closes the local transaction.",
    selectedStage: "Selected stage",
    stages: [
      { title: "International property and local mandate", shortTitle: ["International property", "Local mandate"], detail: "Your agency, developer, or authorized listing professional keeps the property mandate and the local relationship." },
      { title: "South Florida activation", shortTitle: ["South Florida", "activation"], detail: "Carlos and United Realty Group prepare the opportunity for an eligible professional activation route in South Florida." },
      { title: "Greater Miami agent network", shortTitle: ["Greater Miami", "agent network"], detail: "Local real estate agents can evaluate eligible, selected inventory for buyers they represent." },
      { title: "Qualified introduction", shortTitle: ["Qualified buyer", "introduction"], detail: "Relevant interest can be prepared, qualified, and introduced directly back to the originating team." },
      { title: "Local negotiation and closing", shortTitle: ["Local negotiation", "and closing"], detail: "Your local team manages visits, negotiation, documentation, and closing in the property’s jurisdiction." },
    ] satisfies ActivationStage[],
    networkKicker: "Local market connection",
    networkTitle: "Local agents. Qualified buyer relationships. Brokerage structure.",
    networkBody: "Selected international inventory is prepared for professional review by Greater Miami real estate agents—not anonymous consumer traffic.",
    networkSteps: [
      ["Greater Miami agent review", "Local agents assess relevance for buyers they represent."],
      ["Buyer representation", "Interest stays connected to the buyer’s real estate professional."],
      ["Broker-to-broker coordination", "Carlos and United Realty Group structure the professional introduction."],
    ],
    networkCta: "Discuss an activation",
    teamVideoTitle: "United Realty Group — the team behind the Greater Miami activation layer",
    teamVideoLabel: "United Realty Group · Professional network",
    mandateTitleA: "Your local mandate.",
    mandateTitleB: "A coordinated U.S. route.",
    mandateBody: "Your team leads the local transaction. Carlos coordinates eligible South Florida professional exposure and broker cooperation.",
    mandatePoints: ["You retain the listing mandate and control of the local transaction.", "We prepare selected property for professional visibility within the Greater Miami agent network.", "Qualified buyer interest can be introduced directly back to your team."],
    trustKicker: "South Florida principal",
    trustTitle: "Carlos Uzcategui",
    closeTitle: "Ready to expand your property’s professional reach in the U.S.?",
    closeBody: "Present one qualified property or request a private discussion about an agency, developer, or portfolio activation route.",
    closeCta: "Request a Private Global Desk Discussion",
    formIntro: "Present a qualified opportunity",
    formBody: "Tell us whether you represent a property, agency or development, and what you want to discuss. We review eligibility and commercial terms privately, property by property, before proposing an activation route.",
    faqTitle: "Common questions",
    faqs: [
      ["Can Spanish or other international properties be listed on the Miami MLS?", "A property or development can be reviewed for Miami MLS eligibility. Any listing is subject to United Realty Group brokerage approval, the MLS’s rules and the necessary written authority from the owner or the agency that holds the mandate. Carlos Uzcategui (Florida licensed real estate sales associate SL705771 · United Realty Group) conducts the review, while the local agency keeps the mandate, the client relationship and the local closing. Compensation between brokerages is agreed privately in writing and is kept outside the MLS."],
      ["Is Miami Global Desk another property portal?", "No. It is a professional activation and cooperation layer for selected international property entering a South Florida real estate conversation. Owners and agencies can request a distribution review. Registered buyer agents can request matches from cooperating agencies."],
      ["Does my local mandate change?", "No. The originating agency, developer, or listing professional keeps the mandate, client relationship, local negotiation, and closing."],
      ["Who provides property photography, renderings, and documentation?", "Originating listing principals, developers, and cooperating agencies provide verified professional photography, architectural renderings, floor plans, and property documentation. The Miami Global Desk provides the Miami MLS eligibility review, professional South Florida distribution where approved, bilingual property positioning, and broker-to-broker cooperation management. Carlos operates as the licensed Florida-side principal of record (Realtor® SL705771 · United Realty Group) and does not hold a real estate broker or agency license in Spain."],
      ["What happens when buyer interest is identified?", "Relevant interest can be prepared and introduced to the originating team, which controls the local transaction and next steps."],
      ["Is exposure or a buyer guaranteed?", "No. Activation is subject to brokerage approval, platform rules, property eligibility, cooperation terms, and applicable compliance requirements."],
    ],
    distribution: {
      eyebrow: "International listing distribution",
      heading: "Reach South Florida agents. Keep your local mandate.",
      body: "Carlos and United Realty Group help eligible international properties reach agents who represent buyers in South Florida.",
      primaryCta: "Submit a property",
      secondaryCta: "Discuss a brokerage partnership",
      exampleLabel: "What happens when a buyer is interested?",
      example: "An agent can share the property with their buyer through their brokerage. If there’s a fit, we introduce the interest to your local team, which handles visits, negotiation and closing.",
      flowLabel: "The path to a buyer introduction",
      flow: [["Your property", "You keep the mandate."], ["Florida agent network", "We review eligibility and coordinate distribution if approved."], ["Your local team", "You handle visits, negotiation and closing."]],
      partnershipHeading: "For Spanish agencies and developers",
      partnershipCopy: "If you hold an active sales mandate and work with cooperating brokers, let’s discuss your inventory, South Florida distribution and written referral terms.",
      agentLink: "Florida agents: Refer a buyer to Spain",
      agentHref: "/gilmar-spain",
    },
    compliance: "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.",
    pageTitle: "Miami Global Desk | International Listing Activation",
    pageDescription: "Miami Global Desk activates selected international property for South Florida buyer agents while the local mandate stays with the originating team.",
    summary: "Carlos Uzcategui is a REALTOR® and Florida licensed real estate sales associate (SL705771) with United Realty Group, a brokerage with 3,500+ agents and 19 Florida office locations; licensed since 2001, he works in English and Spanish. Miami Global Desk introduces selected international listings to South Florida buyer agents through professional cooperation, and the local mandate stays with the originating team. Local activity sits within a market served by MIAMI REALTORS® + RWorld (approximately 94,000 association members); activation is subject to brokerage, platform and eligibility requirements, and no exposure or buyer is guaranteed.",
    summarySource: "Source: United Realty Group (urgfl.com); MIAMI REALTORS® + RWorld, July 2026 regional expansion; Florida DBPR; Carlos Uzcategui, licensed since 2001.",
  },
  es: {
    product: "Miami Global Desk · Activación Internacional de Propiedades",
    title: "Posicione su propiedad internacional ante el mercado inmobiliario profesional del sur de Florida.",
    lead: "Miami Global Desk conecta propiedades internacionales seleccionadas con la red local de agentes inmobiliarios de Greater Miami.",
    body: "Cree visibilidad y oportunidades de cooperación con agentes locales que representan compradores cualificados, mientras el mandato, la relación con el cliente y la operación permanecen con su equipo.",
    explore: "Explorar la activación en EE. UU.",
    discuss: "Solicitar conversación privada",
    proof: [["≈94.000", "Miembros de la asociación"], ["La más grande del mundo", "Asociación local de Realtors®"], ["437+", "Acuerdos internacionales firmados"]],
    proofNote: "Fuente: anuncio de fusión de Miami and South Florida REALTORS® (20 de abril de 2026).",
    workflowKicker: "Una ruta profesional directa",
    workflowTitle: "Cómo funciona Miami Global Desk",
    workflowBody: "Una sola ruta de activación hacia la red profesional de agentes de Greater Miami. La agencia o promotora de origen conserva el mandato y cierra la operación local.",
    selectedStage: "Etapa seleccionada",
    stages: [
      { title: "Propiedad internacional y mandato local", shortTitle: ["Propiedad internacional", "Mandato local"], detail: "Su agencia, promotora o profesional autorizado conserva el mandato y la relación local." },
      { title: "Activación en el sur de Florida", shortTitle: ["Activación en", "sur de Florida"], detail: "Carlos y United Realty Group preparan la oportunidad para una ruta profesional elegible en el sur de Florida." },
      { title: "Red de agentes de Greater Miami", shortTitle: ["Red de agentes", "de Greater Miami"], detail: "Agentes inmobiliarios locales pueden evaluar inventario elegible y seleccionado para compradores que representan." },
      { title: "Introducción cualificada", shortTitle: ["Introducción de", "interés cualificado"], detail: "El interés relevante puede prepararse, cualificarse y presentarse directamente al equipo de origen." },
      { title: "Negociación y cierre local", shortTitle: ["Negociación y", "cierre local"], detail: "Su equipo local gestiona visitas, negociación, documentación y cierre en la jurisdicción del inmueble." },
    ] satisfies ActivationStage[],
    networkKicker: "Conexión con el mercado local",
    networkTitle: "Agentes locales. Relaciones con compradores cualificados. Estructura de brokerage.",
    networkBody: "El inventario internacional seleccionado se prepara para la revisión profesional de agentes inmobiliarios de Greater Miami, no para tráfico anónimo de consumidores.",
    networkSteps: [
      ["Revisión por agentes de Greater Miami", "Agentes locales evalúan la relevancia para los compradores que representan."],
      ["Representación del comprador", "El interés permanece conectado con el profesional inmobiliario del comprador."],
      ["Coordinación broker a broker", "Carlos y United Realty Group estructuran la presentación profesional."],
    ],
    networkCta: "Conversar sobre una activación",
    teamVideoTitle: "United Realty Group — el equipo detrás de la capa de activación en Greater Miami",
    teamVideoLabel: "United Realty Group · Red profesional",
    mandateTitleA: "Su mandato local.",
    mandateTitleB: "Una ruta coordinada en EE. UU.",
    mandateBody: "Su equipo dirige la operación local. Carlos coordina exposición profesional elegible en el sur de Florida y cooperación entre corredores.",
    mandatePoints: ["Usted conserva el mandato y el control de la operación local.", "Preparamos propiedades seleccionadas para visibilidad profesional dentro de la red de agentes de Greater Miami.", "El interés comprador cualificado puede regresar directamente a su equipo."],
    trustKicker: "Principal en el sur de Florida",
    trustTitle: "Carlos Uzcategui",
    closeTitle: "¿Listo para ampliar el alcance profesional de su propiedad en EE. UU.?",
    closeBody: "Presente una propiedad cualificada o solicite una conversación privada sobre una ruta de activación para agencia, promotora o portafolio.",
    closeCta: "Solicitar conversación privada Global Desk",
    formIntro: "Presente una oportunidad cualificada",
    formBody: "Indíquenos si representa una propiedad, agencia o promoción y qué desea explorar. Revisamos la elegibilidad y las condiciones comerciales en privado antes de proponer una vía de activación.",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      ["¿Pueden publicarse en el MLS de Miami inmuebles de España u otros países?", "Un inmueble o una promoción puede someterse a una revisión de requisitos para el MLS de Miami. Cualquier publicación está sujeta a la aprobación de United Realty Group como correduría, a las normas del MLS y a la autorización escrita necesaria del propietario o de la agencia que tiene el mandato. Carlos Uzcategui (Florida licensed real estate sales associate SL705771 · United Realty Group) realiza la revisión, mientras la agencia local conserva el mandato, la relación con el cliente y el cierre local. La compensación entre agencias se acuerda en privado y por escrito, fuera del MLS."],
      ["¿Miami Global Desk es otro portal inmobiliario?", "No. Es una capa profesional de activación y cooperación para propiedades internacionales seleccionadas que entran en una conversación inmobiliaria en el sur de Florida. Propietarios y agencias pueden solicitar una revisión de distribución. Los agentes registrados pueden solicitar una selección de inmuebles a agencias colaboradoras."],
      ["¿Cambia mi mandato local?", "No. La agencia, promotora o profesional de origen conserva el mandato, la relación con el cliente, la negociación local y el cierre."],
      ["¿Quién proporciona la fotografía, infografías y documentación de la propiedad?", "Los promotores, agencias colaboradoras y profesionales con mandato de origen proporcionan fotografía profesional verificada, infografías arquitectónicas, planos y documentación del inmueble. Miami Global Desk aporta la revisión de requisitos para el MLS de Miami, la difusión profesional en el sur de Florida cuando se aprueba, el posicionamiento bilingüe y la gestión de cooperación broker a broker. Carlos opera como principal de registro con licencia en Florida (Realtor® SL705771 · United Realty Group) y no posee licencia de agencia ni corretaje en España."],
      ["¿Qué ocurre cuando se identifica interés comprador?", "El interés relevante puede prepararse y presentarse al equipo de origen, que controla la operación local y los siguientes pasos."],
      ["¿Se garantiza exposición o comprador?", "No. La activación está sujeta a aprobación de corretaje, reglas de plataforma, elegibilidad del inmueble, términos de cooperación y requisitos de cumplimiento."],
    ],
    distribution: {
      eyebrow: "Difusión internacional de inmuebles",
      heading: "Llegue a agentes del sur de Florida sin ceder su mandato.",
      body: "Carlos y United Realty Group ayudan a presentar inmuebles internacionales que cumplan los requisitos ante agentes que representan a compradores del sur de Florida.",
      primaryCta: "Presentar un inmueble",
      secondaryCta: "Hablar de una colaboración entre agencias",
      exampleLabel: "¿Qué ocurre si un comprador se interesa?",
      example: "El agente puede presentar el inmueble a su comprador a través de su agencia. Si hay interés, ponemos al agente en contacto con su equipo local, que gestiona las visitas, la negociación y el cierre.",
      flowLabel: "Cómo llega el interés a su equipo",
      flow: [["Su inmueble", "Usted conserva el mandato."], ["Red de agentes de Florida", "Revisamos los requisitos y coordinamos la difusión si se aprueba."], ["Su equipo local", "Usted dirige las visitas, la negociación y el cierre."]],
      partnershipHeading: "Para agencias y promotores en España",
      partnershipCopy: "Si cuenta con un mandato de venta vigente y colabora con otras agencias, hablemos de su cartera, su difusión en el sur de Florida y las condiciones de referencia que puedan acordarse por escrito.",
      agentLink: "Agentes de Florida: Refiera a un comprador a España",
      agentHref: "/gilmar-spain?lang=es",
    },
    compliance: "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.",
    pageTitle: "Miami Global Desk | Activación Internacional de Propiedades",
    pageDescription: "Miami Global Desk activa propiedades internacionales seleccionadas para agentes compradores del sur de Florida, preservando el mandato local.",
    summary: "Carlos Uzcategui es REALTOR® y asociado de ventas inmobiliarias con licencia en Florida (SL705771) de United Realty Group, una correduría con 3.500+ agentes y 19 ubicaciones de oficinas en Florida; con licencia desde 2001, trabaja en inglés y español. Miami Global Desk presenta propiedades internacionales seleccionadas a agentes compradores del sur de Florida mediante cooperación profesional, y el mandato local permanece con el equipo de origen. La actividad local se sitúa en un mercado atendido por MIAMI REALTORS® + RWorld (unos 94.000 miembros de la asociación); la activación está sujeta a los requisitos de la correduría, la plataforma y la elegibilidad, y no se garantiza exposición ni comprador alguno.",
    summarySource: "Fuente: United Realty Group (urgfl.com); MIAMI REALTORS® + RWorld, ampliación regional de julio de 2026; Florida DBPR; Carlos Uzcategui, con licencia desde 2001.",
  },
} as const;

export default function GlobalDeskPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [intakeTab, setIntakeTab] = useState<"developer" | "cooperation">("developer");
  const [listingStart, setListingStart] = useState<ListingStart>();
  const [activeNetStep, setActiveNetStep] = useState(0);
  const [activeMandateRole, setActiveMandateRole] = useState<"local" | "florida" | "protection">("local");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gd-lang");
      if (saved === "en" || saved === "es") setLang(saved);
    } catch { /* Keep the English default when storage is unavailable. */ }
  }, []);

  // Outreach deep links for agencies and developers, e.g.
  // /global-desk?lang=es&desk=cooperation#listing-request. ?lang= wins over the saved
  // choice (and is saved), so a Spanish agency lands on the Spanish page; ?desk= opens
  // the matching intake tab. UTM tags on the same link are captured by lib/attribution.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "es") {
      setLang(urlLang);
      try { localStorage.setItem("gd-lang", urlLang); } catch { /* Visible selection still works. */ }
    }
    const desk = params.get("desk");
    if (desk === "developer" || desk === "cooperation") setIntakeTab(desk);
  }, []);

  // Inbound deep links (e.g. /global-desk#gilmar-global-desk, /gilmar-spain#spain-idx):
  // createRoot replaces the prerendered DOM and this page is lazy-loaded, so the browser's
  // native hash jump is lost. Re-apply it once the page has mounted.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150);
    return () => window.clearTimeout(timer);
  }, []);

  const chooseLanguage = (next: Lang) => {
    setLang(next);
    try { localStorage.setItem("gd-lang", next); } catch { /* Visible selection still works. */ }
  };

  const t = COPY[lang];
  const whatsapp = lang === "es" ? WA_ES : WA_US;
  const whatsappMessage = lang === "es"
    ? "Hola Carlos, deseo solicitar una conversación privada sobre una oportunidad cualificada para Miami Global Desk."
    : "Hello Carlos, I would like a private discussion about a qualified Miami Global Desk opportunity.";

  const mandateRoles = lang === "es"
    ? {
        local: {
          badge: "En Jurisdicción de Origen",
          title: "Socio local (Agencia / Promotor)",
          summary: "Mandato · Visitas · Negociación local y cierre",
          points: [
            "Conserva el mandato exclusivo y la relación directa con el propietario.",
            "Coordina visitas presenciales, due diligence legal y notaría local.",
            "Dirige la negociación final y el cierre en la jurisdicción del inmueble.",
          ],
        },
        florida: {
          badge: "En el Sur de Florida",
          title: "Carlos / United Realty Group",
          summary: "Revisión de elegibilidad · Activación aprobada en EE. UU. · Introducciones profesionales",
          points: [
            "Opera como asociado de ventas inmobiliarias con licencia en Florida (SL705771) ante el ecosistema MLS.",
            "Prepara el posicionamiento bilingüe para el ecosistema profesional del sur de Florida.",
            "Filtra y estructura introducciones con agentes de compradores cualificados.",
          ],
        },
        protection: {
          badge: "Acuerdo Bilateral Escrito",
          title: "Protección de Mandato y Honorarios",
          summary: "Términos comerciales firmados propiedad por propiedad antes de activar.",
          points: [
            t.mandatePoints[0],
            t.mandatePoints[1],
            t.mandatePoints[2],
          ],
        },
      }
    : {
        local: {
          badge: "In Originating Jurisdiction",
          title: "Local partner (Agency / Developer)",
          summary: "Mandate · Showings · Local negotiation and closing",
          points: [
            "Retains the primary listing mandate and direct seller relationship.",
            "Manages on-the-ground property showings, legal due diligence, and local notary.",
            "Controls final contract negotiation and closing in the property's jurisdiction.",
          ],
        },
        florida: {
          badge: "In South Florida",
          title: "Carlos / United Realty Group",
          summary: "Eligibility review · Approved U.S. activation · Professional introductions",
          points: [
            "Operates as the Florida licensed real estate sales associate of record (SL705771 · United Realty Group).",
            "Prepares bilingual positioning for the South Florida real estate network.",
            "Screens and structures introductions with cooperating buyer agents.",
          ],
        },
        protection: {
          badge: "Written Bilateral Terms",
          title: "Mandate & Fee Protection",
          summary: "Commercial cooperation agreed in writing property by property before launch.",
          points: [
            t.mandatePoints[0],
            t.mandatePoints[1],
            t.mandatePoints[2],
          ],
        },
      };

  const currentRole = mandateRoles[activeMandateRole];

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{t.pageTitle}</title>
        <meta name="description" content={t.pageDescription} />
        <link rel="canonical" href="https://homesprofessional.com/global-desk" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/global-desk" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/global-desk" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/spain-desk" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/global-desk" />
        <meta property="og:title" content={t.pageTitle} />
        <meta property="og:description" content={t.pageDescription} />
        <meta property="og:locale" content={lang === "es" ? "es_ES" : "en_US"} />
        <meta property="og:image" content="https://homesprofessional.com/images/global-desk-hero-madrid-v2.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t.pageTitle} />
        <meta name="twitter:description" content={t.pageDescription} />
        <meta name="twitter:image" content="https://homesprofessional.com/images/global-desk-hero-madrid-v2.webp" />
      </Helmet>
      <JsonLd id="global-desk-breadcrumb" data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://homesprofessional.com/" }, { "@type": "ListItem", position: 2, name: "Miami Global Desk", item: "https://homesprofessional.com/global-desk" }] }} />
      <JsonLd
        id="global-desk-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }}
      />

      <main id="main-content" className="min-h-screen overflow-x-hidden bg-white text-navy pb-28 lg:pb-0">
        <Navbar />

        <section data-hp-entry="GlobalDesk" data-sticky-cta-guard className="global-desk-hero" aria-labelledby="global-hero-heading" lang={lang}>
          <div className="global-desk-hero-art" aria-hidden="true">
            <HeroVideoBackdrop name="global" mobilePoster={GLOBAL_PHONE_POSTER} />
          </div>
          <div className="global-desk-hero-inner">
            <div className="global-desk-hero-topline">
              <p className="global-desk-hero-eyebrow">Miami Global Desk</p>
              <div className="global-desk-hero-language" role="group" aria-label={lang === "es" ? "Idioma de Global Desk" : "Global Desk language"}>
                {(["en", "es"] as Lang[]).map(option => (
                  <button key={option} type="button" onClick={() => chooseLanguage(option)} aria-pressed={lang === option} aria-label={option === "en" ? "EN — View Global Desk in English" : "ES — Ver Global Desk en español"}>{option.toUpperCase()}</button>
                ))}
              </div>
            </div>
            <div className="global-desk-hero-copy">
              <h1 id="global-hero-heading">
                <span>{lang === "es" ? "Propiedad internacional." : "International Property."}</span>{" "}
                <span>{lang === "es" ? "Conexiones con agentes en Miami." : "Miami Agent Connections."}</span>
              </h1>
              <p className="global-desk-hero-summary">{lang === "es" ? "Preséntenos su inmueble o promoción. Estudiaremos si cumple los requisitos y cómo presentarlo a agentes de compradores del sur de Florida." : "Show us your property or development. We’ll review eligibility and discuss how to introduce it to South Florida buyer agents."}</p>
              <div className="global-desk-hero-actions">
                <a href="#listing-request" className="global-desk-hero-primary" onClick={() => pushEvent("global_desk_cta_click", {cta_type: "private_discussion",cta_location: "hero",language: lang})}>{lang === "es" ? "Solicitar una revisión de distribución en Miami" : "Request a Miami Distribution Review"}<ArrowRight size={18} aria-hidden="true" /></a>

                <a href={"#"+PORTAL_ANCHOR} className="global-desk-hero-secondary" onClick={() => pushEvent("global_desk_cta_click", {cta_type: "browse_listings",cta_location: "hero",language: lang})}>{lang === "es" ? "Portal internacional" : "International portal"}</a>
                <a href="#how-it-works" className="global-desk-hero-secondary" onClick={() => pushEvent("global_desk_cta_click", {cta_type: "explore_activation",cta_location: "hero",language: lang})}>{lang === "es" ? "Cómo funciona" : "How It Works"}</a>
              </div>
              <details className="hp-other"><summary>{lang === "es" ? "Agentes · Referidos y registro de inmuebles" : "Agents · Referrals and property registry"}</summary><a href={lang === "es" ? "/gilmar-spain?lang=es#client-referral" : "/gilmar-spain#client-referral"} className="global-desk-hero-secondary" onClick={() => pushEvent("global_desk_cta_click", {cta_type: "florida_agent_spain_referral",cta_location: "hero",language: lang})}>{lang === "es" ? "Soy agente de Florida y mi cliente busca en España" : "Florida agents: Refer a buyer to Spain"}</a>
              <a href={lang === "es" ? "/es/registro-cooperacion" : "/global-desk/cooperation-register"} className="group mt-6 block max-w-xl border border-gold/60 px-5 py-4 transition-colors hover:border-gold hover:bg-white/[0.04]" onClick={() => pushEvent("global_desk_cta_click", {cta_type: "cooperation_register",cta_location: "hero",language: lang})}>
                <span className="flex items-center gap-2 font-serif text-xl text-gold md:text-2xl">
                  {lang === "es" ? "Registre un inmueble gratis" : "Register a property free"}
                  <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-1 block font-sans text-sm leading-relaxed text-white/75">
                  {lang === "es" ? "en el Registro Global de Cooperación entre Agentes Inmobiliarios y ofrezca honorarios de cooperación a los agentes compradores de Florida." : "on the Global Real Estate Agent Cooperation Registry, and offer Florida buyer agents a cooperation fee."}
                </span>
              </a>
              <a href={PORTAL_AGENT_HASH} className="mt-3 inline-flex items-center gap-2 font-sans text-sm text-white/80 underline decoration-gold/60 underline-offset-4 hover:text-gold" onClick={() => pushEvent("global_desk_cta_click", {cta_type: "international_portal",cta_location: "hero",language: lang})}>
                {lang === "es" ? "Agentes de Florida · Solicitar una búsqueda internacional" : "Florida agents · Request a property search"}
                <ArrowRight size={14} aria-hidden="true" />
              </a></details>
              <p className="global-desk-hero-signature">Carlos Uzcategui <span aria-hidden="true">·</span> United Realty Group</p>
              <div className="mt-4"><RanchDeskBadge lang={lang} tone="light" /></div>
              <HouseBotHero variant="globalDesk" lang={lang} />
              <AssociationFilms lang={lang} location="global_desk_hero" />
            </div>
            <div className="global-desk-hero-footer">
              <p className="global-desk-hero-geography">Madrid <span aria-hidden="true">·</span> {lang === "es" ? "Latinoamérica" : "Latin America"} <ArrowRight size={14} aria-hidden="true" /> Miami</p>
              <p className="global-desk-hero-terms">{lang === "es" ? "Su equipo conserva el mandato." : "Your team keeps the mandate."}<span>{lang === "es" ? "Difusión sujeta a requisitos y aprobación." : "Distribution subject to eligibility and approval."}</span></p>
            </div>
            <p className="global-desk-hero-caption">{lang === "es" ? "Arquitectura conceptual · No es una propiedad en venta" : "Conceptual architecture · Not a property listing"}</p>
          </div>
        </section>

        <PortalBrowser lang={lang} onReview={start => {
          setListingStart(start);
          setIntakeTab("developer");
          requestAnimationFrame(() => {
            const section = document.getElementById("listing-request");
            section?.scrollIntoView();
            section?.querySelector<HTMLInputElement>("input[name=submitterType]:checked")?.focus({preventScroll:true});
          });
        }} />

        {/* International distribution & brokerage cooperation — HomesProfessional-branded and
            partner-neutral. Sits directly under the hero so owners, agencies and developers
            reach the intake before the videos and association statistics. GILMAR's name,
            imagery and portfolio figures live only on /gilmar-spain. */}
        <section id="how-it-works" className="scroll-mt-20 bg-ivory px-6 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold-ink">{t.workflowKicker}</p>
              <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-navy-deep md:text-5xl">{t.workflowTitle}</h2>

            </div>
            <div className="mt-10 border-y border-bone bg-white px-3 py-7 md:mt-14 md:px-8 md:py-10">
              <GlobalActivationFlow stages={[...t.stages]} ariaLabel={t.workflowTitle} selectedLabel={t.selectedStage} />
            </div>

        <Explore title={lang === "es" ? "Representación local y colaboración entre agentes" : "Local representation and agent cooperation"}>
            <div id="local-network" className="scroll-mt-24 mt-12 lg:mt-16">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div className="max-w-3xl">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold-ink">{t.networkKicker}</p>
                  <h3 className="mt-3 text-balance font-serif text-3xl leading-[1.08] text-navy-deep md:text-5xl">{t.networkTitle}</h3>
                </div>
                <p className="max-w-md font-sans text-sm leading-relaxed text-navy/75">{t.networkBody}</p>
              </div>

              <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[1.16fr_0.84fr] lg:gap-8">
                <figure className="flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-bone bg-white shadow-sm">
                  <div className="relative aspect-video w-full overflow-hidden bg-navy-deep">
                    <InViewVideo
                      src="/videos/urg_corporate_hq.mp4"
                      poster="/images/urg-corporate-hq-aerial.webp"
                      title={t.teamVideoTitle}
                      controls
                      playsInline
                      muted
                      autoPlay
                      loop
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                    <a
                      href="https://www.youtube.com/watch?v=M8Hx5D5ghag"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-embed="https://www.youtube-nocookie.com/embed/M8Hx5D5ghag?rel=0&modestbranding=1"
                      className="sr-only"
                    >
                      {t.teamVideoTitle}
                    </a>
                  </div>
                  <figcaption className="flex min-h-14 flex-wrap items-center justify-between gap-2 bg-navy-deep px-5 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold sm:px-6 sm:text-xs">
                    <span>{t.teamVideoLabel} · Plantation HQ &amp; 19 FL Office Locations</span>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-white/60">3,500+ FL Agents</span>
                      <a
                        href="https://www.urgfl.com/office-locations/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-white/20 px-2.5 py-1 text-xs text-white/80 transition-colors hover:border-gold hover:text-gold"
                      >
                        {lang === "es" ? "19 Oficinas en FL ↗" : "19 FL Office Locations ↗"}
                      </a>
                      <a
                        href="https://www.youtube.com/watch?v=M8Hx5D5ghag"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-gold/40 px-2.5 py-1 text-xs text-gold transition-colors hover:border-gold hover:text-white"
                      >
                        {lang === "es" ? "Ver en YouTube ↗" : "Watch on YouTube ↗"}
                      </a>
                    </div>
                  </figcaption>
                </figure>

                {/* Interactive 3-Step Network Selector instead of static list */}
                <div className="flex flex-col justify-between rounded-xl bg-navy-deep p-5 text-white sm:p-6" aria-label={t.networkTitle}>
                  <div className="space-y-3" role="tablist" aria-label={t.networkTitle}>
                    {t.networkSteps.map(([title, body], index) => {
                      const StepIcon = [UsersRound, UserRoundCheck, Handshake][index];
                      const selected = activeNetStep === index;
                      return (
                        <button
                          key={title}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveNetStep(index)}
                          className={`flex w-full items-start gap-3.5 rounded-lg border p-4 text-left transition-all ${
                            selected
                              ? "border-gold bg-white/[0.08] shadow-md"
                              : "border-white/10 bg-white/[0.02] hover:border-gold/40"
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                              selected
                                ? "border-gold bg-gold text-navy-deep"
                                : "border-gold/40 bg-navy-deep text-gold"
                            }`}
                          >
                            <StepIcon size={18} strokeWidth={1.6} aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold">
                              0{index + 1} · {lang === "es" ? "Paso" : "Step"}
                            </p>
                            <h4 className="mt-0.5 font-serif text-lg leading-tight text-white">{title}</h4>
                            <p className="mt-1 font-sans text-xs leading-relaxed text-white/80">{body}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex justify-end">
                    <a
                      href="#listing-request"
                      onClick={() => pushEvent("global_desk_cta_click", { cta_type: "network_activation", cta_location: "local_network", language: lang })}
                      className="inline-flex w-full items-center justify-center gap-2 rounded bg-gold px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-colors hover:bg-white"
                    >
                      {t.networkCta}
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
        </Explore>
          </div>
        </section>

        <Explore title={lang === "es" ? "Distribución y colaboración inmobiliaria" : "Distribution and brokerage partnerships"}>
        <section id="international-distribution" data-sticky-cta-guard aria-labelledby="international-distribution-heading" lang={lang} className="scroll-mt-20 border-b border-bone bg-ivory px-5 py-9 text-navy-deep sm:px-6 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-x-14 lg:gap-y-8">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold-ink">{t.distribution.eyebrow}</p>
              <h2 id="international-distribution-heading" className="mt-4 text-balance font-serif text-3xl leading-tight md:text-5xl">{t.distribution.heading}</h2>
              <p className="mt-3 max-w-[42ch] font-sans text-base leading-relaxed text-navy/85 md:text-lg">{t.distribution.body}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href="#listing-request"
                  onClick={() => {
                    setIntakeTab("developer");
                    pushEvent("global_desk_cta_click", { cta_type: "submit_property", cta_location: "international_distribution", language: lang });
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-deep px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-gold hover:text-navy-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
                >
                  {t.distribution.primaryCta}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href="#listing-request"
                  onClick={() => {
                    setIntakeTab("cooperation");
                    pushEvent("global_desk_cta_click", { cta_type: "brokerage_partnership", cta_location: "international_distribution", language: lang });
                  }}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-navy-deep underline decoration-gold-ink/60 underline-offset-4 hover:text-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
                >
                  {t.distribution.secondaryCta}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-navy-deep px-5 py-5 text-white sm:px-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">{t.distribution.flowLabel}</p>
              <ol role="list" className="divide-y divide-white/15">
                {t.distribution.flow.map(([title, detail], index) => {
                  const Icon = [Building2, UsersRound, Handshake][index];
                  return (
                    <li key={title} className="flex items-center gap-3 py-3 first:pt-1 last:pb-2">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/40 text-gold">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-snug">{title}</p>
                        <p className="mt-0.5 text-xs leading-snug text-white/85 sm:text-sm">{detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <details className="group mt-2 border-t border-white/20">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm text-sm font-semibold text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold [&::-webkit-details-marker]:hidden">
                  {t.distribution.exampleLabel}
                  <ChevronDown size={18} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
                </summary>
                <p className="pb-2 text-sm leading-relaxed text-white/85">{t.distribution.example}</p>
              </details>
            </div>

            <aside id="brokerage-partnership" aria-labelledby="brokerage-partnership-heading" className="scroll-mt-24 border-t border-bone pt-3 lg:col-span-2">
              {/* Legacy anchor: inbound links to /global-desk#gilmar-global-desk land on the partnership invitation. */}
              <span id="gilmar-global-desk" className="block scroll-mt-24" aria-hidden="true" />
              <h3 id="brokerage-partnership-heading" className="sr-only">{t.distribution.partnershipHeading}</h3>
              <details className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-ink [&::-webkit-details-marker]:hidden">
                  {t.distribution.partnershipHeading}
                  <ChevronDown size={18} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
                </summary>
                <p className="max-w-[65ch] pb-2 text-sm leading-relaxed text-navy/85">{t.distribution.partnershipCopy}</p>
              </details>
            </aside>
          </div>
          <p className="mx-auto mt-3 max-w-6xl font-sans text-sm text-navy/75">
            <a
              href={t.distribution.agentHref}
              onClick={() => pushEvent("global_desk_cta_click", { cta_type: "florida_agent_referral_program", cta_location: "international_distribution", language: lang })}
              className="underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
            >
              {t.distribution.agentLink} <span aria-hidden="true">→</span>
            </a>
          </p>
        </section>
        </Explore>

        <Explore title={lang === "es" ? "Ver la presentación de Global Desk" : "Watch the Global Desk introduction"}>
        <section id="global-desk-video" aria-labelledby="global-desk-video-title" lang={lang} data-sticky-cta-guard className="scroll-mt-24 border-b border-bone bg-white px-5 py-10 sm:px-6 md:py-14">
          <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
            <video
              className="aspect-video w-full min-w-0 overflow-hidden rounded-xl bg-navy-deep"
              controls
              playsInline
              key={lang}
              preload="none"
              poster="/images/global-desk-explainer-poster.webp"
              onLoadedMetadata={({ currentTarget }: { currentTarget: HTMLVideoElement }) => {
                const tracks = currentTarget.textTracks;
                for (let index = 0; index < tracks.length; index += 1) {
                  const track = tracks[index];
                  track.mode = track.language === lang ? "showing" : "disabled";
                }
              }}
              width={1280}
              height={720}
              lang="es"
              aria-label={lang === "es" ? "Vídeo explicativo: de España a los agentes de Miami" : "Video explainer: from Spain to Miami agents (Spanish audio)"}
              onPlay={() => pushEvent("global_desk_video_play", { video_id: "international_distribution_explainer", language: lang })}
            >
              <source src="/videos/global-desk-branded-explainer-es.mp4" type="video/mp4" />
              <track kind="captions" src="/videos/global-desk-cooperation-es.vtt" srcLang="es" label="Español" default={lang === "es"} />
              <track kind="subtitles" src="/videos/global-desk-cooperation-en.vtt" srcLang="en" label="English" default={lang !== "es"} />
              <a href="/videos/global-desk-branded-explainer-es.mp4">{lang === "es" ? "Abrir el vídeo" : "Open the video"}</a>
            </video>

            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold-ink">
                {lang === "es" ? "Vídeo de 78 segundos" : "78-second explainer · Spanish with English subtitles"}
              </p>
              <h2 id="global-desk-video-title" className="mt-3 text-balance font-serif text-3xl leading-tight text-navy-deep md:text-4xl">
                {lang === "es" ? "De vuestra promoción a los agentes de Miami" : "From your development to Miami agents"}
              </h2>
              <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-navy/85">
                {lang === "es"
                  ? "Matrix es el sistema de trabajo que los agentes del Miami MLS usan para buscar y compartir inventario con sus clientes. United Realty Group ayuda a presentar allí inmuebles internacionales elegibles; vuestro equipo conserva la gestión local."
                  : "Matrix is where Miami MLS participants search for inventory and share it with clients. United Realty Group helps present eligible international properties there while your team stays in charge of the local sale."}
              </p>
              <a
                href="#listing-request"
                onClick={() => {
                  setIntakeTab("developer");
                  pushEvent("global_desk_cta_click", { cta_type: "submit_property", cta_location: "video_explainer", language: lang });
                }}
                className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-deep px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-gold hover:text-navy-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
              >
                {lang === "es" ? "Presentar una promoción" : "Submit a development"}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <details className="mt-4 text-xs leading-relaxed text-navy/75">
                <summary className="min-h-8 cursor-pointer py-2">{lang === "es" ? "Créditos y resumen" : "Credits and summary"}</summary>
                <p>{lang === "es" ? "Narración generada con IA." : "AI-generated narration."}{" "}
                  <a className="underline" href="https://commons.wikimedia.org/wiki/File:Madrid_(Spain).jpg">Madrid: Jose A.</a>{" "}
                  (<a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>; {lang === "es" ? "recorte" : "cropped"}).{" "}
                  <a className="underline" href="https://commons.wikimedia.org/wiki/File:View_of_the_Miami_River_from_the_South_Miami_Avenue_bridge_2026-04-06.jpg">Miami River (CC0)</a>.
                </p>
                <p className="mt-2">
                  {lang === "es"
                    ? "El mapa muestra los cinco condados de la asociación: Miami-Dade, Broward, Palm Beach, Martin y St. Lucie. Los aproximadamente 94.000 miembros no representan el alcance de una ficha."
                    : "The map shows the association's five counties: Miami-Dade, Broward, Palm Beach, Martin and St. Lucie. The approximately 94,000 members do not represent the reach of a listing."}{" "}
                  <a className="underline" href="https://www.miamirealtors.com/2026/07/23/worlds-largest-local-realtor-association-solidifies-southeast-florida-marketplace-with-martin-county-realtors-merger/">{lang === "es" ? "Fuente oficial" : "Official source"}</a>.
                </p>
                <p className="mt-2">
                  {lang === "es"
                    ? "En Florida, intermediar para terceros a cambio de una comisión requiere licencia inmobiliaria. Los agentes con acceso a Matrix buscan y comparten inmuebles y notifican los cierres cuando lo exigen las reglas del MLS. El MLS no formaliza la compraventa."
                    : "In Florida, brokering real estate for others for a commission requires a real estate license. Agents with Matrix access search for and share listings, and report closings as required by MLS rules. The MLS does not conduct the closing."}{" "}
                  <a className="underline" href="https://www.leg.state.fl.us/STATUTES/index.cfm?App_mode=Display_Statute&amp;StatuteYear=2026&amp;URL=0400-0499%2F0475%2F0475PartIContentsIndex.html">{lang === "es" ? "Normativa de Florida" : "Florida statutes"}</a>{" · "}
                  <a className="underline" href="https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2025/09/MLS-Status-Options.pdf">{lang === "es" ? "Reglas de estado del MLS" : "MLS status rules"}</a>.
                </p>
                <p className="mt-2">
                  {lang === "es"
                    ? "Para los listados sujetos a la regla Clear Cooperation, el plazo es de un día hábil desde el inicio de la promoción pública. Miami MLS exige registrar ciertos listados, como activos y Coming Soon, dentro de dos días hábiles desde la entrada en vigor del encargo. Se cumple el plazo aplicable más corto. Son reglas para participantes del MLS, no una obligación general de la ley de Florida ni una garantía de difusión pública."
                    : "For listings covered by Clear Cooperation, the filing deadline is one business day from the start of public marketing. Miami MLS requires certain listings, including active and Coming Soon listings, to be filed within two business days from the listing agreement’s effective date. The earlier applicable deadline controls. These are MLS participation rules, not a blanket Florida law or a guarantee of public distribution."}{" "}
                  <a className="underline" href="https://www.nar.realtor/about-nar/policies/mls-clear-cooperation-policy">Clear Cooperation</a>{" · "}
                  <a className="underline" href="https://www.miamirealtors.com/wp-content/uploads/bsk-pdf-manager/2025/09/MLS-Status-Options.pdf">{lang === "es" ? "Reglas de Miami MLS" : "Miami MLS rules"}</a>.
                </p>
                <p className="mt-2">
                  {lang === "es"
                    ? "United Realty Group coordina la cooperación en Florida y, cuando corresponda, presta servicios de intermediación con representación limitada (transaction brokerage). Si el propietario autoriza los honorarios por escrito, las firmas acuerdan fuera del MLS los términos de la colaboración. Si la venta se cierra y se cumplen las condiciones, United Realty Group puede canalizar el pago a la firma del agente que presentó al comprador. Los honorarios son negociables y no se garantizan."
                    : "United Realty Group coordinates cooperation in Florida and provides limited representation through transaction brokerage where applicable. If the owner authorizes compensation in writing, the brokerages agree on cooperation terms off the MLS. If the sale closes and the agreed conditions are met, United Realty Group can route payment to the brokerage of the agent who introduced the buyer. Compensation is negotiable and not guaranteed."}{" "}
                  <a className="underline" href="https://www.nar.realtor/the-facts/broker-to-broker-agreements-101">{lang === "es" ? "Guía de NAR" : "NAR guidance"}</a>.
                </p>
                <p className="mt-2">Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.</p>
                <p>REALTORS® are members of the National Association of REALTORS®.</p>
                <p className="mt-2">{lang === "es"
                  ? "Revisamos tres fichas para un piloto de noventa días. Los agentes pueden encontrar las fichas aprobadas en Matrix y compartirlas desde OneHome. Desde un enlace autorizado o mediante prospección directa, llegan a una página bilingüe. Un asistente de IA responde con información aprobada y, con permiso, deriva la consulta a ambos equipos. El equipo local confirma precios, disponibilidad y visitas."
                  : "We review three listings for a 90-day pilot. Agents can find approved listings in Matrix and share them through OneHome. An approved link or direct outreach leads to a bilingual project page. An AI assistant uses approved information for initial answers and, with permission, routes the inquiry to both teams. The local team confirms price, availability and visits."}</p>
              </details>
            </div>
          </div>
          <figure id="global-desk-infografia" className="mx-auto mt-8 max-w-3xl scroll-mt-24">
            <img src="/images/global-desk-distribucion-miami.png" width={1200} height={680} loading="lazy" decoding="async" lang="es"
              alt={lang === "es" ? "Cuatro pasos: preparar fichas elegibles, presentarlas en Matrix, atender consultas y coordinar la operación fuera del MLS." : "Four steps: prepare eligible listings, present them in Matrix, handle inquiries, and coordinate the transaction off the MLS."}
              className="h-auto w-full rounded-xl border border-bone" />
            <figcaption className="mt-2 text-sm text-navy/75">
              {lang === "es"
                ? "Podéis compartir esta guía con vuestro equipo. El mandato y la gestión comercial siguen con vosotros."
                : "Share this Spanish overview with your team. The local mandate and sales process stay with you."}{" "}
              <a href="/images/global-desk-distribucion-miami.png" className="underline underline-offset-2">{lang === "es" ? "Abrir imagen" : "Open image"}</a>.
            </figcaption>
          </figure>
        </section>
        </Explore>

        <Explore title={lang === "es" ? "Red profesional, estudios y vídeos" : "Network, research and videos"}>
        <section aria-label="Network proof" className="border-b border-bone bg-white px-6 py-10 md:py-12">
          <div className="mx-auto max-w-6xl">
            <DistributionMetrics lang={lang} />
            <GlobalResearchLinks lang={lang} />
          </div>
        </section>

        {/* MIAMI REALTORS® + RWorld Video Hub (Only a REALTOR® · Global Ecosystem) */}
        <RealtorAssociationVideoHub variant="global-desk" lang={lang} />
        </Explore>

        <Explore title={lang === "es" ? "Propietarios, promotoras y agencias" : "Property owners, developers and agencies"}>
        {/* Interactive Bilateral Mandate Architecture */}
        <section id="mandate" data-sticky-cta-guard data-global-partnership className="bg-white-soft px-6 py-14 text-navy-deep md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Interactive Role Switcher (7 cols) */}
              <div className="lg:col-span-7">
                <p className="story-eyebrow text-gold-ink">
                  {lang === "es" ? "Mandato local · Cooperación en EE. UU." : "Local mandate · U.S. cooperation"}
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-[1.08] sm:text-4xl md:text-5xl">
                  {t.mandateTitleA} <span className="text-gold-ink">{t.mandateTitleB}</span>
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-navy/80 sm:text-base">
                  {t.mandateBody}
                </p>

                {/* Role Switcher Tabs */}
                <div className="mt-6 grid grid-cols-3 gap-2" role="tablist" aria-label="Bilateral mandate roles">
                  {[
                    { id: "local", icon: Handshake, label: lang === "es" ? "Socio local" : "Local partner" },
                    { id: "florida", icon: UsersRound, label: "Carlos / URG" },
                    { id: "protection", icon: ShieldCheck, label: lang === "es" ? "Protección" : "Protection" },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const selected = activeMandateRole === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveMandateRole(tab.id as "local" | "florida" | "protection")}
                        className={`flex items-center gap-2 rounded-lg border px-3.5 py-3 text-left transition-all ${
                          selected
                            ? "border-gold bg-navy-deep text-white shadow-md"
                            : "border-bone bg-white text-navy-deep hover:border-gold/60"
                        }`}
                      >
                        <Icon size={16} className={selected ? "text-gold shrink-0" : "text-gold-ink shrink-0"} aria-hidden="true" />
                        <span className="truncate font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Role Detail Card */}
                <article className="mt-3 rounded-xl border border-gold/35 bg-navy-deep p-6 text-white shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <h3 className="font-serif text-xl text-white">{currentRole.title}</h3>
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-0.5 font-mono text-xs uppercase tracking-[0.14em] text-gold">
                      {currentRole.badge}
                    </span>
                  </div>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-gold">
                    {currentRole.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {currentRole.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-white/85 sm:text-sm">
                        <Check size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="#listing-request"
                    onClick={() => {
                      setIntakeTab("cooperation");
                      pushEvent("global_desk_cta_click", { cta_type: "cooperation_review", cta_location: "mandate", language: lang });
                    }}
                    className="story-cta"
                  >
                    {lang === "es" ? "Conversar sobre cooperación España–sur de Florida" : "Discuss a Spain–South Florida Cooperation Opportunity"}
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                  <p className="text-xs leading-relaxed text-navy/70">
                    {lang === "es"
                      ? "Sujeto a elegibilidad de la propiedad, aprobación del corretaje, normas MLS y términos escritos de cooperación."
                      : "Subject to property eligibility, brokerage approval, MLS rules and written cooperation terms."}
                  </p>
                </div>
              </div>

              {/* Right Column: Editorial Waterfront Visual (5 cols) */}
              <figure className="lg:col-span-5">
                <img
                  src="/images/ceul-headshot-dec16.png"
                  alt={lang === "es" ? "Carlos Uzcategui, United Realty Group" : "Carlos Uzcategui, United Realty Group"}
                  width={597}
                  height={620}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full bg-black object-contain"
                />
              </figure>
            </div>
          </div>
        </section>
        </Explore>

        <Explore title={lang === "es" ? "Credenciales y fuentes" : "Credentials and sources"}>
        <section aria-label={lang === "es" ? "Credenciales" : "Credentials"} lang={lang} className="border-b border-bone bg-white px-5 py-5 text-navy-deep sm:px-6">
          <div className="mx-auto max-w-6xl">
            <dl className="grid grid-cols-3 divide-x divide-bone text-center">
              {(lang === "es"
                ? [["Desde 2001", "Licencia en Florida"], ["3.500+", "Agentes de URG"], ["19", "Oficinas en Florida"]]
                : [["Since 2001", "Florida license"], ["3,500+", "URG agents"], ["19", "Florida offices"]]
              ).map(([figure, label]) => (
                <div key={label} className="flex flex-col items-center gap-1 px-1.5 sm:px-3">
                  <dt className="order-2 text-xs leading-snug text-navy/80 sm:text-sm">{label}</dt>
                  <dd className="order-1 font-serif text-lg leading-tight sm:text-2xl">{figure}</dd>
                </div>
              ))}
            </dl>
            <details className="group mx-auto mt-3 max-w-3xl border-t border-bone">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-ink [&::-webkit-details-marker]:hidden">
                {lang === "es" ? "Licencia, requisitos y fuentes" : "Licensing, eligibility and sources"}
                <ChevronDown size={18} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
              </summary>
              <p className="pb-2 text-sm leading-relaxed text-navy/85">{t.summary}</p>
              <p className="pb-2 text-xs leading-relaxed text-navy/75">{t.summarySource}</p>
            </details>
          </div>
        </section>
        </Explore>
        <Explore title={lang === "es" ? "Conozca a Carlos" : "Meet Carlos"}>
        <section id="carlos" data-sticky-cta-guard data-global-principal className="border-y border-bone bg-white-soft px-6 py-14 text-navy-deep md:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12">
            <figure className="mx-auto w-full max-w-[260px] lg:max-w-xs">
              <img src="/images/ceul-headshot-dec16.png" alt={lang === "es" ? "Carlos Uzcategui, REALTOR®, asociado de ventas inmobiliarias con licencia en Florida SL705771, United Realty Group" : "Carlos Uzcategui, Florida Licensed Realtor SL705771, United Realty Group"} width={596} height={608} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-xl object-cover object-top shadow-md" />
            </figure>
            <div className="min-w-0">
              <p className="story-eyebrow text-gold-ink">{t.trustKicker}</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{t.trustTitle}</h2>
              <p className="mt-5 max-w-prose text-base leading-relaxed text-navy/90">
                {CARLOS_PROFILE[lang]}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a href="#listing-request" onClick={() => pushEvent("global_desk_cta_click", { cta_type: "principal_review", cta_location: "principal", language: lang })} className="story-cta">{t.closeCta}<ArrowRight size={18} aria-hidden="true" /></a>
                <p className="text-xs leading-relaxed text-navy/75 max-w-sm">{lang === "es" ? "Comparta los detalles de la propiedad y del mandato. Nuestro equipo revisa la elegibilidad antes de proponer una vía de cooperación." : "Share the property and mandate details. Our team reviews eligibility before proposing a cooperation route."}</p>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-9 grid max-w-6xl gap-4 border-y border-bone py-5 text-base text-navy sm:grid-cols-3">
            <a href={WA_US} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 underline underline-offset-4"><MessageCircle size={20} aria-hidden="true" />USA +1 954-865-6622</a>
            <a href={WA_ES} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 underline underline-offset-4"><MessageCircle size={20} aria-hidden="true" />España +34 646 85 30 78</a>
            <a href="mailto:contact@carlosre.com" className="inline-flex min-h-11 items-center gap-3 underline underline-offset-4"><Mail size={20} aria-hidden="true" />contact@carlosre.com</a>
          </div>
          <p className="mx-auto mt-5 max-w-6xl text-sm leading-relaxed text-navy">{t.compliance}</p>
        </section>
        </Explore>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-serif text-3xl text-navy-deep md:text-4xl">{t.faqTitle}</h2>
            <FaqAccordion
              faqs={t.faqs.map(([q, a]) => ({ q, a }))}
              tone="light"
              defaultOpen={-1}
              className="mt-8"
            />
          </div>
        </section>

        <CooperationRoutes lang={lang} />

        <section id="listing-request" className="scroll-mt-20 bg-navy-deep px-6 py-16 text-white md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 border-b border-white/12 pb-14 lg:grid-cols-[1fr_auto] lg:items-end"><div className="max-w-3xl"><h2 className="text-balance font-serif text-4xl leading-tight text-white md:text-5xl">{t.closeTitle}</h2><p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/70 md:text-lg">{t.closeBody}</p></div><div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><a href={`${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" onClick={() => pushEvent("global_desk_cta_click", { cta_type: "whatsapp_private_discussion", cta_location: "close", language: lang })} className="inline-flex min-h-12 items-center justify-center gap-3 bg-gold px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-colors hover:bg-white"><MessageCircle size={15} />{t.closeCta}</a><a href="mailto:contact@carlosre.com" className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/20 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-gold hover:text-gold"><Mail size={14} />contact@carlosre.com</a></div></div>
            <div className="mx-auto mt-14 max-w-3xl">
              {/* Move 7: Bifurcated Global Desk Inbound Tabs */}
              <div className="mb-8 flex justify-center">
                <div className="inline-flex rounded-lg border border-white/15 bg-white/[0.05] p-1 shadow-inner">
                  <button
                    type="button"
                    onClick={() => {
                      setIntakeTab("developer");
                      pushEvent("global_desk_tab_switch", { tab: "developer", language: lang });
                    }}
                    className={`rounded-md px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all sm:px-6 ${
                      intakeTab === "developer"
                        ? "bg-gold text-navy-deep shadow-md font-bold"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {lang === "es" ? "Promotores y Mandatos Prime" : "Developer & Prime Mandates"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIntakeTab("cooperation");
                      pushEvent("global_desk_tab_switch", { tab: "cooperation", language: lang });
                    }}
                    className={`rounded-md px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all sm:px-6 ${
                      intakeTab === "cooperation"
                        ? "bg-gold text-navy-deep shadow-md font-bold"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {lang === "es" ? "Agencias y Brokers Colaboradores" : "Broker & Agent Cooperation"}
                  </button>
                </div>
              </div>

              <div className={intakeTab === "developer" ? "block" : "hidden"}>
                <div className="mb-8 text-center">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.formIntro}</p>
                  <p className="mx-auto mt-3 max-w-2xl font-sans text-sm leading-relaxed text-white/70">{t.formBody}</p>
                </div>
                <GlobalDeskListingForm lang={lang} start={listingStart} />
              </div>

              <div className={intakeTab === "cooperation" ? "block" : "hidden"}>
                <AgencyPartnerForm
                  source="global-desk-cooperation"
                  eyebrow={lang === "es" ? "Miami Global Desk · Cooperación Profesional" : "Miami Global Desk · Professional Cooperation"}
                  heading={lang === "es" ? "Registro de Agencias y Brokers Colaboradores" : "Licensed Broker & Agent Cooperation Intake"}
                  intro={lang === "es" ? "Para agencias, brokers y agentes inmobiliarios licenciados fuera del sur de Florida. Comparta el perfil de su cliente o cartera para estructurar un acuerdo de cooperación profesional y referido." : "For licensed agents, brokers, and cooperating agencies outside South Florida. Submit client profiles or portfolio inquiries to structure formal broker-to-broker cooperation and referral agreements."}
                />
              </div>
            </div>
            <div className="mt-12 border-t border-white/10 pt-8 text-center"><p className="font-mono text-xs uppercase tracking-[0.12em] text-white/80">{t.compliance}</p><div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-3 font-mono text-xs uppercase tracking-[0.12em] text-white/55"><a href={WA_US} target="_blank" rel="noopener noreferrer" className="hover:text-gold">WhatsApp USA +1 954-865-6622</a><a href={WA_ES} target="_blank" rel="noopener noreferrer" className="hover:text-gold">WhatsApp Spain +34 646 85 30 78</a><a href="tel:+19544502000" className="hover:text-gold">Office 1-954-450-2000</a></div></div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA lang={lang} />
      </main>
    </>
  );
}
