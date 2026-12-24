import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { AssociationReach } from "../components/AssociationReach";
import { CooperationRoutes } from "../components/CooperationRoutes";
import { FaqAccordion } from "../components/FaqAccordion";
import { Footer } from "../components/Footer";
import { FormTabs } from "../components/FormTabs";
import { GlobalDeskHero, GlobalDeskWhatsApp, GlobalDeskWork } from "../components/GlobalDeskSections";
import { GlobalDeskVideo } from "../components/GlobalDeskVideo";
import { HomeWhyAgents } from "../components/HomeBelowTicker";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { Navbar } from "../components/Navbar";
import { NextSteps } from "../components/NextSteps";
import { PageExplainer } from "../components/PageExplainer";
import { Explore } from "../components/PageGuide";
import { PortalBrowser } from "../components/portal/PortalBrowser";
import { JsonLd } from "../components/SEO/JsonLd";
import { AgencyPartnerForm } from "../components/forms/AgencyPartnerForm";
import { GlobalDeskListingForm, type ListingStart } from "../components/forms/GlobalDeskListingForm";
import { pushEvent } from "../lib/analytics";
import { useHashScroll } from "../lib/useHashScroll";

type Lang = "en" | "es";
type Desk = "developer" | "cooperation";

export const GLOBAL_DESK_COPY = {
  en: {
    pageTitle: "Miami Global Desk | Reach South Florida Agents",
    pageDescription: "Present eligible international property to South Florida buyer agents. Your agency keeps the mandate. Free private review. Carlos Uzcategui, FL SL705771.",
    partnership: {
      heading: "Agencies and developers in Spain",
      body: "Show an owner how you will reach South Florida, and keep the mandate. Carlos reviews your inventory, its presentation and written referral terms with you.",
      cta: "Discuss a partnership",
    },
    reachLead: "Carlos is a member of Miami and South Florida REALTORS®, the world’s largest local REALTOR® association per its April 2026 merger announcement. These are the tools that can carry an eligible listing beyond your local market.",
    intake: {
      title: "Present your property to Carlos", lead: "One property, a development or a portfolio.",
      tabsLabel: "What would you like to present?", developer: "Property or project", cooperation: "Agency partnership",
      next: "What happens next",
      steps: [
        { title: "Carlos reads your request", body: "He confirms the property, the price and your authority to offer it." },
        { title: "He tells you if it fits", body: "You get a direct answer about South Florida and the right route." },
        { title: "Terms before promotion", body: "Nothing is published until you both agree in writing." },
      ],
      note: "Commercial terms are private and depend on the property. No placement, buyer or sale is guaranteed.",
      form: { eyebrow: "Miami Global Desk", heading: "Tell Carlos about your agency", intro: "For licensed agents, agencies and brokers outside South Florida." },
    },
    agentPlan: "So Carlos starts with those agents: how your property is presented, documented and introduced to them.",
    faqTitle: "Questions agencies ask",
    faqs: [
      ["Can a property in Spain or another country go in the Miami MLS?", "It can be reviewed for eligibility, property by property. Any listing needs United Realty Group brokerage approval, must follow the MLS rules and requires written authority from the owner or the agency that holds the mandate. Compensation between brokerages is agreed privately in writing and is kept outside the MLS."],
      ["Does my local mandate change?", "No. The originating agency, developer, or listing professional keeps the mandate, client relationship, local negotiation, and closing."],
      ["Is Miami Global Desk another property portal?", "No. It is a professional service. Carlos reviews selected international property and presents it to South Florida agents who represent buyers. Registered agents can also send a buyer’s search, which is checked with cooperating agencies."],
      ["Who provides the photographs, plans and documents?", "Your agency or the developer provides verified photographs, renderings, floor plans and property documents. Carlos handles the eligibility review, the bilingual presentation and the coordination between brokerages. He is licensed in Florida and does not hold a real estate license in Spain."],
      ["Can you promise exposure or a buyer?", "No. Activation is subject to brokerage approval, platform rules, property eligibility, cooperation terms, and applicable compliance requirements."],
    ],
    buyerTitle: "Florida agents: send a buyer brief",
    videoTitle: "Watch the 78-second introduction",
    moreLabel: "More about Global Desk",
    more: [["Compare registration options", "/global-desk/cooperation-register"], ["Ranch and farmland listings", "/ranch-and-farmland-sales"], ["Refer a client in South Florida", "/agents"]],
    agentLink: "Florida agents: refer a buyer to Spain",
    agentHref: "/gilmar-spain",
  },
  es: {
    pageTitle: "Miami Global Desk | Agentes del sur de Florida",
    pageDescription: "Presente inmuebles internacionales a agentes de compradores del sur de Florida y conserve su encargo. Revisión privada gratuita. Carlos Uzcategui, FL SL705771.",
    partnership: {
      heading: "Agencias y promotores en España",
      body: "Muestre a un propietario cómo llegará al sur de Florida y conserve el encargo. Carlos revisa con usted su cartera, su presentación y las condiciones de referido por escrito.",
      cta: "Hablar de una colaboración",
    },
    reachLead: "Carlos es miembro de Miami and South Florida REALTORS®, la mayor asociación local de REALTORS® del mundo según su anuncio de fusión de abril de 2026. Estas son las herramientas que pueden llevar un inmueble más allá de su mercado local.",
    intake: {
      title: "Presente su inmueble a Carlos", lead: "Un inmueble, una promoción o una cartera.",
      tabsLabel: "¿Qué desea presentar?", developer: "Inmueble o promoción", cooperation: "Colaboración entre agencias",
      next: "Qué sucede después",
      steps: [
        { title: "Carlos lee su solicitud", body: "Confirma el inmueble, el precio y su autorización para ofrecerlo." },
        { title: "Le dice si encaja", body: "Recibe una respuesta directa sobre el sur de Florida y la vía adecuada." },
        { title: "Condiciones antes de promocionar", body: "No se publica nada hasta que ambos lo acuerden por escrito." },
      ],
      note: "Las condiciones comerciales son privadas y dependen del inmueble. No se garantiza la publicación, un comprador ni una venta.",
      form: { eyebrow: "Miami Global Desk", heading: "Cuéntele a Carlos sobre su agencia", intro: "Para agentes, agencias y firmas con licencia o registro fuera del sur de Florida." },
    },
    agentPlan: "Por eso Carlos empieza por esos agentes: cómo se presenta su inmueble, cómo se documenta y cómo se les da a conocer.",
    faqTitle: "Preguntas de agencias",
    faqs: [
      ["¿Puede entrar en el MLS de Miami un inmueble de España u otro país?", "Puede revisarse si cumple los requisitos, inmueble por inmueble. Cualquier publicación necesita la aprobación de United Realty Group, debe cumplir las normas del MLS y requiere la autorización escrita del propietario o de la agencia que tiene el encargo. La compensación entre firmas se acuerda en privado y por escrito, fuera del MLS."],
      ["¿Cambia mi encargo local?", "No. La agencia, el promotor o el profesional de origen conserva el encargo, la relación con el cliente, la negociación local y el cierre."],
      ["¿Miami Global Desk es otro portal inmobiliario?", "No. Es un servicio profesional. Carlos revisa inmuebles internacionales seleccionados y los presenta a agentes del sur de Florida que representan a compradores. Los agentes registrados también pueden enviar la búsqueda de un comprador, que se consulta con las agencias colaboradoras."],
      ["¿Quién aporta las fotografías, los planos y los documentos?", "Su agencia o el promotor aporta fotografías verificadas, infografías, planos y documentación. Carlos se ocupa de la revisión de requisitos, la presentación bilingüe y la coordinación entre firmas. Tiene licencia de Florida y no posee licencia inmobiliaria en España."],
      ["¿Pueden prometer exposición o un comprador?", "No. La presentación está sujeta a la aprobación de la firma, las reglas de cada plataforma, los requisitos del inmueble, las condiciones de colaboración y la normativa aplicable."],
    ],
    buyerTitle: "Agentes de Florida: envíe la búsqueda de un comprador",
    videoTitle: "Ver la presentación de 78 segundos",
    moreLabel: "Más sobre Global Desk",
    more: [["Comparar opciones de registro", "/es/registro-cooperacion"], ["Fincas rústicas", "/es/venta-de-fincas-rusticas"], ["Referir un cliente al sur de Florida", "/es/agentes"]],
    agentLink: "Agentes de Florida: refiera un comprador a España",
    agentHref: "/gilmar-spain?lang=es",
  },
} as const;

/** The page body, shared by /global-desk and /es/spain-desk. Partner neutral. */
export function GlobalDeskBody({ lang }: { lang: Lang }) {
  const t = GLOBAL_DESK_COPY[lang];
  const [desk, setDesk] = useState<Desk>("developer");
  const [listingStart, setListingStart] = useState<ListingStart>();
  useHashScroll();

  // Outreach links open the matching form: ?desk=cooperation or #agency-cooperation.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("desk");
    if (wanted === "developer" || wanted === "cooperation") setDesk(wanted);
    const fromHash = () => { if (window.location.hash === "#agency-cooperation") setDesk("cooperation"); };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const clicked = (cta_type: string, cta_location: string) => pushEvent("global_desk_cta_click", { cta_type, cta_location, language: lang });
  const chooseDesk = (next: Desk) => {
    setDesk(next);
    pushEvent("global_desk_tab_switch", { tab: next, language: lang });
  };

  return (
    <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
      <Navbar />
      <div className="sv" lang={lang}>
        <GlobalDeskHero lang={lang} />
        <CooperationRoutes lang={lang} compact />
        <PageExplainer film={lang === "es" ? "globalDeskEs" : "globalDeskEn"} />

        <GlobalDeskWork lang={lang}>
          <div id="brokerage-partnership" className="sv-invite scroll-mt-24">
            {/* Links sent before the redesign still land here. */}
            <span id="gilmar-global-desk" aria-hidden="true" />
            <span id="mandate" aria-hidden="true" />
            <h3>{t.partnership.heading}</h3>
            <p>{t.partnership.body}</p>
            <a className="sv-link" href="#agency-cooperation" onClick={() => clicked("brokerage_partnership", "how_it_works")}>{t.partnership.cta}</a>
          </div>
        </GlobalDeskWork>

        <div id="international-distribution" className="scroll-mt-16">
          <span id="local-network" aria-hidden="true" />
          <AssociationReach lang={lang} lead={t.reachLead} />
        </div>

        <section id="listing-request" className="sv-ask scroll-mt-16" aria-labelledby="global-desk-intake-title">
          <span id="agency-cooperation" className="block scroll-mt-24" aria-hidden="true" />
          <span id="enviar-listing" aria-hidden="true" />
          <div className="sv-cols sv-cols--form">
            <div>
              <div>
                <h2 id="global-desk-intake-title" className="sv-title">{t.intake.title}</h2>
                <p className="sv-lead">{t.intake.lead}</p>
              </div>
              <div>
                <NextSteps steps={t.intake.steps} label={t.intake.next} />
                <p className="sv-source">{t.intake.note}</p>
                <GlobalDeskWhatsApp lang={lang} />
              </div>
            </div>
            <FormTabs
              name="global-desk" label={t.intake.tabsLabel} active={desk} onChange={chooseDesk}
              tabs={[
                { id: "developer", label: t.intake.developer, anchor: "listing-request", panel: <GlobalDeskListingForm lang={lang} start={listingStart} /> },
                { id: "cooperation", label: t.intake.cooperation, anchor: "agency-cooperation", panel: <AgencyPartnerForm lang={lang} source="global-desk-cooperation" {...t.intake.form} /> },
              ]}
            />
          </div>
        </section>

        <div id="carlos" className="scroll-mt-16"><HomeWhyAgents lang={lang} plan={t.agentPlan} /></div>

        <section className="sv-faq" aria-labelledby="global-desk-faq-title">
          <div className="sv-cols">
            <h2 id="global-desk-faq-title" className="sv-title">{t.faqTitle}</h2>
            <FaqAccordion faqs={t.faqs.map(([q, a]) => ({ q, a }))} tone="light" defaultOpen={-1} />
          </div>
        </section>

        <section className="sv-more" aria-label={t.moreLabel}>
          <ul>
            <li><a className="sv-link" href={t.agentHref} onClick={() => clicked("florida_agent_referral_program", "more_links")}>{t.agentLink}</a></li>
            {t.more.map(([label, href]) => <li key={href}><a className="sv-link" href={href}>{label}</a></li>)}
          </ul>
        </section>

        <Explore title={t.buyerTitle}>
          <PortalBrowser lang={lang} onReview={start => {
            setListingStart(start);
            setDesk("developer");
            requestAnimationFrame(() => {
              const section = document.getElementById("listing-request");
              section?.scrollIntoView();
              section?.querySelector<HTMLInputElement>("input[name=submitterType]:checked")?.focus({ preventScroll: true });
            });
          }} />
        </Explore>
        <Explore title={t.videoTitle}><GlobalDeskVideo lang={lang} onSubmitProperty={() => setDesk("developer")} /></Explore>
      </div>

      <Footer />
      <MobileStickyCTA lang={lang} />
    </main>
  );
}

export function GlobalDeskFaqSchema({ lang }: { lang: Lang }) {
  return (
    <JsonLd
      id="global-desk-faq"
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: GLOBAL_DESK_COPY[lang].faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }}
    />
  );
}

export default function GlobalDeskPage() {
  const [lang, setLang] = useState<Lang>("en");

  // Outreach links such as /global-desk?lang=es&desk=cooperation#listing-request open in Spanish.
  // The choice is not remembered: the EN and ES links in the header always win on the next visit.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("lang") === "es") setLang("es");
  }, []);

  const t = GLOBAL_DESK_COPY[lang];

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
        <meta property="og:image" content="https://homesprofessional.com/images/carlos-waterfront-editorial-20261012.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t.pageTitle} />
        <meta name="twitter:description" content={t.pageDescription} />
        <meta name="twitter:image" content="https://homesprofessional.com/images/carlos-waterfront-editorial-20261012.jpg" />
      </Helmet>
      <JsonLd id="global-desk-breadcrumb" data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://homesprofessional.com/" }, { "@type": "ListItem", position: 2, name: "Miami Global Desk", item: "https://homesprofessional.com/global-desk" }] }} />
      <GlobalDeskFaqSchema lang={lang} />
      <GlobalDeskBody lang={lang} />
    </>
  );
}
