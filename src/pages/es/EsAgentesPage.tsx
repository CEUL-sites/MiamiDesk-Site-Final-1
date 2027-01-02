import { Helmet } from "react-helmet-async";
import { JsonLd } from "../../components/SEO/JsonLd";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { AgentCarlos, AgentHero, AgentIntake, AgentPaths, AgentProof, JoinUrg } from "../../components/AgentSections";
import { AssociationReach } from "../../components/AssociationReach";
import { Explore } from "../../components/PageGuide";
import { PageExplainer } from "../../components/PageExplainer";
import { FaqAccordion, type FaqItem } from "../../components/FaqAccordion";
import { AgencyPartnerForm } from "../../components/forms/AgencyPartnerForm";
import { ReferralIntakeForm } from "../../components/forms/ReferralIntakeForm";
import { SpainPartnerPortal } from "../../components/SpainPartnerPortal";
import { useHashScroll } from "../../lib/useHashScroll";

const AGENTES_FAQS: FaqItem[] = [
  {
    q: "¿Conservo la relación con mi cliente?",
    a: "Sí. Usted presenta al cliente, Carlos lo representa en el sur de Florida y usted recibe noticias en cada etapa. Si la propiedad está fuera de Florida, su agencia conserva el encargo, el cliente, la negociación local y el cierre.",
  },
  {
    q: "¿Cuándo se acuerda la compensación del referido?",
    a: "Antes de la presentación. United Realty Group y su agencia firman un acuerdo de referido por escrito, y la compensación acordada se paga entre las firmas al cierre. El importe es negociable y depende de cada referido, por eso no se publica aquí. Si la operación no se cierra, no hay compensación, salvo que el acuerdo indique otra cosa.",
  },
  {
    q: "¿Puedo referir un cliente desde otro país?",
    a: "Sí. Las dos firmas acuerdan las condiciones por escrito, de acuerdo con las normas de licencia de cada lugar. Carlos tiene licencia de Florida y solo representa a clientes en Florida.",
  },
  {
    q: "¿Mi cliente tiene que viajar a Florida para comprar?",
    a: "No siempre. Las visitas pueden hacerse por video y los documentos se coordinan con la compañía de título, con firma a distancia cuando esté permitida.",
  },
  {
    q: "¿Carlos puede ayudar con una propiedad fuera de Florida?",
    a: "Puede revisarla para presentarla a agentes de compradores del sur de Florida a través de Miami Global Desk. La agencia local conserva el encargo. El alta en el MLS de Miami requiere aprobación y no se garantiza un comprador ni una venta.",
  },
];

export default function EsAgentesPage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        <title>Refiera un cliente al sur de Florida | Carlos Uzcategui</title>
        <meta
          name="description"
          content="Refiera un comprador o vendedor al sur de Florida con condiciones por escrito y noticias hasta el cierre. United Realty Group, licencia FL SL705771."
        />
        <link rel="canonical" href="https://homesprofessional.com/es/agentes" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/agentes" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/es/agentes" />
        <meta property="og:title" content="Refiera a su cliente. Conserve la relación." />
        <meta
          property="og:description"
          content="Condiciones por escrito, representación local en el sur de Florida y noticias hasta el cierre. Carlos Uzcategui, United Realty Group. FL SL705771."
        />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>

      <JsonLd
        id="es-agentes-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: "es",
          mainEntity: AGENTES_FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }}
      />
      <JsonLd
        id="es-agentes-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://homesprofessional.com/" },
            { "@type": "ListItem", position: 2, name: "Español", item: "https://homesprofessional.com/es" },
            { "@type": "ListItem", position: 3, name: "Agentes", item: "https://homesprofessional.com/es/agentes" },
          ],
        }}
      />

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <AgentHero lang="es" />
          <AgentProof lang="es" />
          <PageExplainer film="agentsEs" />
          <AgentPaths lang="es" />
          <AgentIntake lang="es" referral={<ReferralIntakeForm language="es" initialPurpose="client_referral" />} listing={<AgencyPartnerForm lang="es" />} />
          <AgentCarlos lang="es" />
          <AssociationReach lang="es" />

          <section className="sv-faq" aria-labelledby="agentes-faq-title">
            <div className="sv-cols">
              <h2 id="agentes-faq-title" className="sv-title">Preguntas de agentes</h2>
              <FaqAccordion faqs={AGENTES_FAQS} tone="light" defaultOpen={-1} />
            </div>
          </section>

          <JoinUrg lang="es" />

          <section className="sv-more" aria-label="Más para agentes">
            <ul>
              <li><a className="sv-link" href="/es/spain-desk">Miami Global Desk</a></li>
              <li><a className="sv-link" href="/es/spain-desk#international-portal-agent">Buscar propiedad internacional para un comprador</a></li>
              <li><a className="sv-link" href="/es/venta-de-fincas-rusticas">Fincas rústicas</a></li>
              <li><a className="sv-link" href="/es/informe-de-mercado">Informe de ventas cerradas y pendientes</a></li>
            </ul>
          </section>
          <Explore title="Referir un comprador a España"><SpainPartnerPortal variant="agents" lang="es" /></Explore>
        </div>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
