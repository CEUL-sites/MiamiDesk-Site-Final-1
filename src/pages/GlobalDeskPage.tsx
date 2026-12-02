import "../components/global-desk-hero.css";
import { CARLOS_PROFILE } from "../content/carlosProfile";
import { GlobalResearchLinks } from "../components/GlobalResearchLinks";
import { DistributionMetrics } from "../components/DistributionMetrics";
import { RealtorAssociationVideoHub } from "../components/RealtorAssociationVideoHub";
import { GlobalCorridor3D } from "../components/GlobalCorridor3D";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Check, Handshake, Mail, MessageCircle, UserRoundCheck, UsersRound } from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { Footer } from "../components/Footer";
import { GlobalActivationFlow, type ActivationStage } from "../components/GlobalActivationFlow";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { Navbar } from "../components/Navbar";
import { JsonLd } from "../components/SEO/JsonLd";
import { GlobalDeskListingForm } from "../components/forms/GlobalDeskListingForm";
import { AgencyPartnerForm } from "../components/forms/AgencyPartnerForm";
import { pushEvent } from "../lib/analytics";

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
    proof: [["93,000", "Association members"], ["World’s largest", "Local Realtor® association"], ["437+", "Signed international agreements"]],
    proofNote: "Source: Miami and South Florida REALTORS® merger announcement. Effective May 11, 2026.",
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
      ["Can Spanish or European properties be listed directly on the Miami MLS?", "Yes. Through a bilateral mandate structure, Carlos Uzcategui operates as the licensed Florida principal of record (Realtor® SL705771 · United Realty Group) placing eligible prime international inventory directly into the Miami MLS for discovery by 93,000 South Florida member agents and their buyer clients, while the local Spanish agency retains the mandate, on-the-ground client relationship, and local closing."],
      ["Is Miami Global Desk another property portal?", "No. It is a professional activation and cooperation layer for selected international property entering a South Florida real estate conversation."],
      ["Does my local mandate change?", "No. The originating agency, developer, or listing professional keeps the mandate, client relationship, local negotiation, and closing."],
      ["Who provides property photography, renderings, and documentation?", "Originating listing principals, developers, and cooperating agencies provide verified professional photography, architectural renderings, floor plans, and property documentation. The Miami Global Desk provides licensed Florida MLS activation, professional distribution across the 93,000-member network, bilingual property positioning, and broker-to-broker cooperation management. Carlos operates as the licensed Florida-side principal of record (Realtor® SL705771 · United Realty Group) and does not hold a real estate broker or agency license in Spain."],
      ["What happens when buyer interest is identified?", "Relevant interest can be prepared and introduced to the originating team, which controls the local transaction and next steps."],
      ["Is exposure or a buyer guaranteed?", "No. Activation is subject to brokerage approval, platform rules, property eligibility, cooperation terms, and applicable compliance requirements."],
    ],
    compliance: "Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.",
    agentHref: "/gilmar-spain",
    pageTitle: "Miami Global Desk | International Listing Activation",
    pageDescription: "Miami Global Desk activates selected international property for professional South Florida visibility and buyer-agent cooperation while the local listing mandate remains with the originating team.",
  },
  es: {
    product: "Miami Global Desk · Activación Internacional de Propiedades",
    title: "Posicione su propiedad internacional ante el mercado inmobiliario profesional del sur de Florida.",
    lead: "Miami Global Desk conecta propiedades internacionales seleccionadas con la red local de agentes inmobiliarios de Greater Miami.",
    body: "Cree visibilidad y oportunidades de cooperación con agentes locales que representan compradores cualificados, mientras el mandato, la relación con el cliente y la operación permanecen con su equipo.",
    explore: "Explorar la activación en EE. UU.",
    discuss: "Solicitar conversación privada",
    proof: [["93,000", "Miembros de la asociación"], ["La más grande del mundo", "Asociación local de Realtors®"], ["437+", "Acuerdos internacionales firmados"]],
    proofNote: "Fuente: anuncio de fusión de Miami and South Florida REALTORS®. Vigente desde el 11 de mayo de 2026.",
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
      ["¿Pueden las propiedades de España o Europa publicarse directamente en el MLS de Miami?", "Sí. Mediante una estructura de mandato bilateral, Carlos Uzcategui opera como principal de registro con licencia en Florida (Realtor® SL705771 · United Realty Group), posicionando inventario internacional prime elegible directamente en el MLS de Miami ante 93.000 agentes miembros del sur de Florida y sus clientes compradores, mientras la agencia local en España conserva el mandato, la relación con el cliente y el cierre local."],
      ["¿Miami Global Desk es otro portal inmobiliario?", "No. Es una capa profesional de activación y cooperación para propiedades internacionales seleccionadas que entran en una conversación inmobiliaria en el sur de Florida."],
      ["¿Cambia mi mandato local?", "No. La agencia, promotora o profesional de origen conserva el mandato, la relación con el cliente, la negociación local y el cierre."],
      ["¿Quién proporciona la fotografía, infografías y documentación de la propiedad?", "Los promotores, agencias colaboradoras y profesionales con mandato de origen proporcionan fotografía profesional verificada, infografías arquitectónicas, planos y documentación del inmueble. Miami Global Desk aporta la activación en el MLS de Florida, distribución profesional ante la red de 93.000 miembros, posicionamiento bilingüe y gestión de cooperación broker a broker. Carlos opera como principal de registro con licencia en Florida (Realtor® SL705771 · United Realty Group) y no posee licencia de agencia ni corretaje en España."],
      ["¿Qué ocurre cuando se identifica interés comprador?", "El interés relevante puede prepararse y presentarse al equipo de origen, que controla la operación local y los siguientes pasos."],
      ["¿Se garantiza exposición o comprador?", "No. La activación está sujeta a aprobación de corretaje, reglas de plataforma, elegibilidad del inmueble, términos de cooperación y requisitos de cumplimiento."],
    ],
    compliance: "Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.",
    agentHref: "/gilmar-spain?lang=es",
    pageTitle: "Miami Global Desk | Activación Internacional de Propiedades",
    pageDescription: "Miami Global Desk activa propiedades internacionales seleccionadas para visibilidad profesional y cooperación con agentes compradores del sur de Florida, preservando el mandato local.",
  },
} as const;

export default function GlobalDeskPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [intakeTab, setIntakeTab] = useState<"developer" | "cooperation">("developer");
  const [activeNetStep, setActiveNetStep] = useState(0);
  const [activeMandateRole, setActiveMandateRole] = useState<"local" | "florida" | "protection">("local");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gd-lang");
      if (saved === "en" || saved === "es") setLang(saved);
    } catch { /* Keep the English default when storage is unavailable. */ }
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
            "Opera como Realtor® con licencia en Florida (SL705771) ante el ecosistema MLS.",
            "Posiciona el activo bilingüe ante la red de 93,000 miembros de la asociación.",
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
            "Operates as the Florida-licensed Realtor® of record (SL705771 · United Realty Group).",
            "Prepares bilingual positioning for the 93,000-member South Florida ecosystem.",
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

      <main id="main-content" className="min-h-screen overflow-x-hidden bg-limestone text-ink pb-28 lg:pb-0">
        <Navbar />

        <section data-sticky-cta-guard className="global-desk-hero" aria-labelledby="global-hero-heading" lang={lang}>
          <div className="global-desk-hero-art" aria-hidden="true">
            <img
              src="/images/global-desk-hero-madrid-v2.webp"
              alt=""
              width={1920}
              height={1080}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="global-desk-hero-inner">
            <div className="global-desk-hero-topline">
              <div className="global-desk-hero-language" role="group" aria-label={lang === "es" ? "Idioma de Global Desk" : "Global Desk language"}>
                {(["en", "es"] as Lang[]).map(option => (
                  <button key={option} type="button" onClick={() => chooseLanguage(option)} aria-pressed={lang === option} aria-label={option === "en" ? "EN — View Global Desk in English" : "ES — Ver Global Desk en español"}>{option.toUpperCase()}</button>
                ))}
              </div>
            </div>
            <div className="global-desk-hero-copy">
              <h1 id="global-hero-heading">
                {lang === "es" ? "Propiedad internacional, activada para agentes de Miami." : "International property, activated for Miami buyer agents."}
              </h1>
              <p className="global-desk-hero-summary">
                {lang === "es" ? "Propiedades prime de España y Latinoamérica presentadas ante la red de 93,000 miembros mientras su equipo conserva el mandato local." : "Selected Spain and Latin America inventory introduced to Greater Miami's 93,000-member ecosystem while your team retains the local mandate."}
              </p>
              <div className="global-desk-hero-actions">
                <a
                  href="#listing-request"
                  className="editorial-btn-primary"
                  onClick={() => pushEvent("global_desk_cta_click", { cta_type: "private_discussion", cta_location: "hero", language: lang })}
                >
                  {lang === "es" ? "Consultar su propiedad" : "Discuss Your Listing"}
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="global-desk-hero-signature">
                Carlos Uzcategui · Florida Licensed Realtor® SL705771 · United Realty Group
              </p>
            </div>
            <div className="global-desk-hero-footer">
              <p className="global-desk-hero-geography">
                Madrid · Costa del Sol · {lang === "es" ? "Latinoamérica" : "Latin America"} <ArrowRight size={14} aria-hidden="true" /> Miami
              </p>
              <p className="global-desk-hero-terms">
                {lang === "es" ? "Su equipo conserva el mandato local, la negociación y el cierre. Activación sujeta a elegibilidad y requisitos MLS." : "Your team retains the local mandate, negotiation, and closing. Activation subject to brokerage, MLS, and cooperation requirements."}
              </p>
              <a
                href="#how-it-works"
                onClick={() => pushEvent("global_desk_cta_click", { cta_type: "explore_activation", cta_location: "hero", language: lang })}
                className="font-sans text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink"
              >
                {lang === "es" ? "Cómo funciona" : "How it works"}
              </a>
            </div>
          </div>
        </section>

        <section aria-label="Network proof" className="border-y border-stone-rule bg-alabaster px-6 py-10 md:py-12">
          <div className="mx-auto max-w-6xl">
            <DistributionMetrics lang={lang} />
            <GlobalResearchLinks lang={lang} />
          </div>
        </section>

        {/* Interactive 3D Transatlantic Corridor: Madrid · Costa del Sol ↔ Miami MLS */}
        <section id="international-distribution" className="scroll-mt-24 border-b border-stone-rule bg-limestone px-6 py-16 md:py-24" aria-labelledby="corridor-3d-heading">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 max-w-2xl">
              <h2 id="corridor-3d-heading" className="editorial-section-title">
                {lang === "es" ? "El corredor bilateral Madrid, Costa del Sol y Miami" : "The bilateral Madrid, Costa del Sol, and Miami corridor"}
              </h2>
              <p className="mt-3 editorial-body">
                {lang === "es"
                  ? "Explore cada nodo del modelo de activación internacional. Su agencia dirige la operación en origen mientras Carlos coordina la exposición profesional en Florida."
                  : "Inspect each hub of the bilateral activation model. Your agency leads on the ground while Carlos coordinates licensed South Florida exposure."}
              </p>
            </div>
            <GlobalCorridor3D lang={lang} />
          </div>
        </section>

        {/* Legacy anchor for inbound /global-desk#gilmar-global-desk links */}
        <span id="gilmar-global-desk" className="block scroll-mt-24" aria-hidden="true" />

        {/* MIAMI REALTORS® + RWorld Video Hub */}
        <RealtorAssociationVideoHub variant="global-desk" lang={lang} />

        <section id="how-it-works" className="scroll-mt-20 border-t border-stone-rule bg-alabaster px-6 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="editorial-section-title">{t.workflowTitle}</h2>
              <p className="mx-auto mt-4 editorial-body text-center">{t.workflowBody}</p>
            </div>
            <div className="mt-10 rounded-lg border border-stone-rule bg-limestone px-4 py-8 md:mt-12 md:px-8 md:py-10">
              <GlobalActivationFlow stages={[...t.stages]} ariaLabel={t.workflowTitle} selectedLabel={t.selectedStage} />
            </div>

            <div id="local-network" className="scroll-mt-24 mt-14 lg:mt-20">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <h2 className="editorial-section-title">{t.networkTitle}</h2>
                </div>
                <p className="editorial-body">{t.networkBody}</p>
              </div>

              <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
                <figure className="flex min-w-0 flex-col justify-between overflow-hidden rounded-lg border border-stone-rule bg-limestone shadow-[0_18px_44px_rgba(18,27,40,0.06)]">
                  <div className="relative aspect-video w-full overflow-hidden bg-navy-deep">
                    <video
                      src="/videos/urg_corporate_hq.mp4"
                      poster="/images/urg-corporate-hq-aerial.jpg"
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
                  <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-rule bg-alabaster px-5 py-4 font-sans text-sm text-ink-muted">
                    <span className="font-medium text-ink">United Realty Group · 3,500+ FL Agents · 19 Florida Office Locations</span>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href="https://www.urgfl.com/office-locations/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-bronze underline underline-offset-4 hover:text-ink"
                      >
                        {lang === "es" ? "19 Oficinas en FL ↗" : "19 FL Office Locations ↗"}
                      </a>
                      <a
                        href="https://www.youtube.com/watch?v=M8Hx5D5ghag"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-bronze underline underline-offset-4 hover:text-ink"
                      >
                        {lang === "es" ? "Ver en YouTube ↗" : "Watch on YouTube ↗"}
                      </a>
                    </div>
                  </figcaption>
                </figure>

                <div className="flex flex-col justify-between rounded-lg border border-stone-rule bg-limestone p-6" aria-label={t.networkTitle}>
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
                          className={`flex w-full items-start gap-3.5 rounded-md border p-4 text-left transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                            selected
                              ? "border-bronze bg-alabaster shadow-sm"
                              : "border-stone-rule bg-travertine/55 hover:border-bronze-soft"
                          }`}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-rule bg-alabaster text-bronze">
                            <StepIcon size={18} strokeWidth={1.6} aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-serif text-lg leading-snug text-ink">{title}</h3>
                            <p className="mt-1 font-sans text-sm leading-relaxed text-ink-muted">{body}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-rule">
                    <a
                      href="#listing-request"
                      onClick={() => pushEvent("global_desk_cta_click", { cta_type: "network_activation", cta_location: "local_network", language: lang })}
                      className="editorial-btn-primary w-full"
                    >
                      {t.networkCta}
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Bilateral Mandate Architecture — Sunlit Alabaster */}
        <section id="brokerage-partnership" data-sticky-cta-guard data-global-partnership className="scroll-mt-24 border-t border-stone-rule bg-limestone px-6 py-16 md:py-24">
          <span id="mandate" className="sr-only" aria-hidden="true" />
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="editorial-section-title">
                  {t.mandateTitleA} {t.mandateTitleB}
                </h2>
                <p className="mt-3 editorial-body">
                  {t.mandateBody}
                </p>

                <div className="editorial-tab-rail mt-6" role="tablist" aria-label="Bilateral mandate roles">
                  {[
                    { id: "local", label: lang === "es" ? "Socio local" : "Local partner" },
                    { id: "florida", label: "Carlos / URG" },
                    { id: "protection", label: lang === "es" ? "Protección" : "Protection" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeMandateRole === tab.id}
                      onClick={() => setActiveMandateRole(tab.id as "local" | "florida" | "protection")}
                      className="editorial-tab"
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <article className="mt-5 rounded-md border border-stone-rule bg-alabaster p-6 md:p-7">
                  <h3 className="font-serif text-2xl text-ink">{currentRole.title}</h3>
                  <p className="mt-1.5 font-sans text-sm font-semibold text-bronze">
                    {currentRole.summary}
                  </p>
                  <ul className="mt-4 space-y-2.5 border-t border-stone-rule pt-4">
                    {currentRole.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 font-sans text-base text-ink">
                        <Check size={16} className="mt-1 shrink-0 text-bronze" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <div className="mt-6 flex flex-wrap items-center gap-6">
                  <a
                    href="#listing-request"
                    onClick={() => {
                      setIntakeTab("cooperation");
                      pushEvent("global_desk_cta_click", { cta_type: "cooperation_review", cta_location: "mandate", language: lang });
                    }}
                    className="editorial-btn-primary"
                  >
                    {lang === "es" ? "Conversar sobre cooperación España–Florida" : "Discuss Spain–South Florida Cooperation"}
                    <ArrowRight size={17} aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-3 editorial-meta">
                  {lang === "es"
                    ? "Sujeto a elegibilidad de la propiedad, aprobación del corretaje, normas MLS y términos escritos de cooperación."
                    : "Subject to property eligibility, brokerage approval, MLS rules and written cooperation terms."}
                </p>
              </div>

              <figure className="lg:col-span-5">
                <img
                  src="/images/madrid-gran-via-editorial.webp"
                  alt={lang === "es" ? "Arquitectura histórica en Gran Vía, Madrid" : "Historic Beaux-Arts architecture along Gran Vía in Madrid"}
                  width={1200}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-lg border border-stone-rule object-cover shadow-[0_18px_44px_rgba(18,27,40,0.08)]"
                />
              </figure>
            </div>
          </div>
        </section>

        <section id="carlos" data-sticky-cta-guard data-global-principal className="border-t border-stone-rule bg-alabaster px-6 py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.58fr_1.42fr]">
            <figure className="mx-auto w-full max-w-[260px] lg:max-w-xs">
              <img src="/images/carlos-headshot-20261112.jpg" alt={lang === "es" ? "Carlos Uzcategui, Realtor con licencia de Florida SL705771, United Realty Group" : "Carlos Uzcategui, Florida Licensed Realtor SL705771, United Realty Group"} width={596} height={608} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-lg border border-stone-rule object-cover object-top shadow-sm" />
            </figure>
            <div className="min-w-0">
              <h2 className="editorial-section-title">{t.trustTitle}</h2>
              <p className="mt-4 editorial-body">
                {CARLOS_PROFILE[lang]}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a href="#listing-request" onClick={() => pushEvent("global_desk_cta_click", { cta_type: "principal_review", cta_location: "principal", language: lang })} className="editorial-btn-primary">
                  {t.closeCta}<ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="mt-8 grid gap-4 border-t border-stone-rule pt-6 font-sans text-sm text-ink sm:grid-cols-3">
                <a href={WA_US} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 underline underline-offset-4 hover:text-bronze"><MessageCircle size={18} className="text-bronze" aria-hidden="true" />USA +1 954-865-6622</a>
                <a href={WA_ES} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 underline underline-offset-4 hover:text-bronze"><MessageCircle size={18} className="text-bronze" aria-hidden="true" />España +34 646 85 30 78</a>
                <a href="mailto:contact@carlosre.com" className="inline-flex items-center gap-2.5 underline underline-offset-4 hover:text-bronze"><Mail size={18} className="text-bronze" aria-hidden="true" />contact@carlosre.com</a>
              </div>
              <p className="mt-4 editorial-meta">{t.compliance}</p>
            </div>
          </div>
        </section>

        <section className="border-t border-stone-rule bg-limestone px-6 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center editorial-section-title">{t.faqTitle}</h2>
            <div className="mt-8 rounded-md border border-stone-rule bg-alabaster px-6 py-2 md:px-10">
              <FaqAccordion
                faqs={t.faqs.map(([q, a]) => ({ q, a }))}
                tone="light"
                defaultOpen={0}
              />
            </div>
          </div>
        </section>

        <section id="listing-request" className="scroll-mt-20 border-t border-stone-rule bg-travertine px-6 py-16 md:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-8 border-b border-stone-rule pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <h2 className="editorial-section-title">{t.closeTitle}</h2>
                <p className="mt-3 editorial-body">{t.closeBody}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => pushEvent("global_desk_cta_click", { cta_type: "whatsapp_private_discussion", cta_location: "close", language: lang })}
                  className="editorial-btn-primary"
                >
                  <MessageCircle size={16} />{t.closeCta}
                </a>
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl">
              <div className="mb-8 flex justify-center">
                <div className="editorial-tab-rail" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={intakeTab === "developer"}
                    onClick={() => {
                      setIntakeTab("developer");
                      pushEvent("global_desk_tab_switch", { tab: "developer", language: lang });
                    }}
                    className="editorial-tab"
                  >
                    {lang === "es" ? "Promotores y Mandatos Prime" : "Developer & Prime Mandates"}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={intakeTab === "cooperation"}
                    onClick={() => {
                      setIntakeTab("cooperation");
                      pushEvent("global_desk_tab_switch", { tab: "cooperation", language: lang });
                    }}
                    className="editorial-tab"
                  >
                    {lang === "es" ? "Agencias y Brokers Colaboradores" : "Broker & Agent Cooperation"}
                  </button>
                </div>
              </div>

              <div className={intakeTab === "developer" ? "block" : "hidden"}>
                <div className="mb-6 text-center">
                  <p className="font-serif text-2xl text-ink">{t.formIntro}</p>
                  <p className="mx-auto mt-2 editorial-body text-center">{t.formBody}</p>
                </div>
                <div className="rounded-lg border border-stone-rule bg-alabaster p-4 shadow-[0_18px_44px_rgba(18,27,40,0.06)] sm:p-8">
                  <GlobalDeskListingForm lang={lang} />
                </div>
              </div>

              <div className={intakeTab === "cooperation" ? "block" : "hidden"}>
                <div className="rounded-lg border border-stone-rule bg-alabaster p-4 shadow-[0_18px_44px_rgba(18,27,40,0.06)] sm:p-8">
                  <AgencyPartnerForm
                    source="global-desk-cooperation"
                    eyebrow={lang === "es" ? "Miami Global Desk · Cooperación Profesional" : "Miami Global Desk · Professional Cooperation"}
                    heading={lang === "es" ? "Registro de Agencias y Brokers Colaboradores" : "Licensed Broker & Agent Cooperation Intake"}
                    intro={lang === "es" ? "Para agencias, brokers y agentes inmobiliarios licenciados fuera del sur de Florida. Comparta el perfil de su cliente o cartera para estructurar un acuerdo de cooperación profesional y referido." : "For licensed agents, brokers, and cooperating agencies outside South Florida. Submit client profiles or portfolio inquiries to structure formal broker-to-broker cooperation and referral agreements."}
                  />
                </div>
              </div>
            </div>
            <div className="mt-10 border-t border-stone-rule pt-8 text-center">
              <p className="editorial-meta">{t.compliance}</p>
            </div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA lang={lang} />
      </main>
    </>
  );
}
