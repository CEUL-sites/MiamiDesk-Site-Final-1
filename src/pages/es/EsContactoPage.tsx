import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import { JsonLd } from "../../components/SEO/JsonLd";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { MobileStickyCTA } from "../../components/MobileStickyCTA";
import { CarlosBand } from "../../components/CarlosBand";
import { ContactHero, ContactNext, ContactShortcuts } from "../../components/ContactSections";
import { ProofStrip } from "../../components/SellersReachHero";
import { LeadForm } from "../../components/LeadForm";
import { contactArrival } from "../../components/contactFormModel";
import { FaqAccordion, type FaqItem } from "../../components/FaqAccordion";
import { CONTACT } from "../../constants";

const CONTACT_FAQS: readonly FaqItem[] = [
  {
    q: "¿Quién lee mi mensaje?",
    a: "Carlos Uzcategui, agente asociado con licencia de Florida (SL705771) en United Realty Group. Responde al teléfono o correo que usted indique.",
  },
  {
    q: "¿Qué conviene tener a mano si pienso vender?",
    a: "La dirección, cuándo le gustaría mudarse y el saldo de su hipoteca, si lo conoce. Con eso, Carlos puede preparar las ventas recientes cercanas y un estimado de lo que podría quedarle después de los costos.",
  },
  {
    q: "¿Cómo refiero un cliente?",
    a: "Elija “Referir un cliente” en el formulario. Las dos firmas acuerdan el referido por escrito antes de la presentación, y Carlos representa a su cliente en el sur de Florida.",
  },
  {
    q: "¿Podemos hablar en español o desde otro país?",
    a: "Sí. Carlos habla español e inglés, y pueden conversar por teléfono, WhatsApp o video a una hora cómoda para los dos husos horarios.",
  },
  {
    q: "¿Carlos puede ayudar con una propiedad fuera de Florida?",
    a: "Tiene licencia de Florida y solo representa a clientes en Florida. Para una propiedad en otro país, la agencia local conserva el encargo y las dos firmas pueden acordar por escrito cómo presentarla a los agentes de Miami. Cada propiedad necesita la aprobación de la firma y debe cumplir las normas del Miami MLS.",
  },
];

export default function EsContactoPage() {
  const [searchParams] = useSearchParams();
  // Links across the site choose the topic (`?intent=`) or the Global Desk segment (`?desk=`).
  const { topic, desk } = contactArrival(searchParams);

  return (
    <>
      <Helmet htmlAttributes={{ lang: "es" }}>
        <title>Contacto | Carlos Uzcategui, REALTOR® en el sur de Florida</title>
        <meta name="description" content="Llame, escriba por WhatsApp o deje su mensaje a Carlos Uzcategui, REALTOR®: vender, comprar o referir un cliente en el sur de Florida. Licencia FL SL705771." />
        <link rel="canonical" href="https://homesprofessional.com/es/contacto" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/contact" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/contacto" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/contact" />
        <meta property="og:title" content="Contacto | Carlos Uzcategui, REALTOR® en el sur de Florida" />
        <meta property="og:description" content="Llame, escriba por WhatsApp o deje su mensaje a Carlos Uzcategui, REALTOR®: vender, comprar o referir un cliente en el sur de Florida. Licencia FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/es/contacto" />
        <meta property="og:locale" content="es_US" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contacto | Carlos Uzcategui, REALTOR® en el sur de Florida" />
        <meta name="twitter:description" content="Llame, escriba por WhatsApp o deje su mensaje a Carlos Uzcategui, REALTOR®: vender, comprar o referir un cliente en el sur de Florida. Licencia FL SL705771." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>
      <JsonLd id="es-contact-contactpage" data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contacto con Carlos Uzcategui — United Realty Group",
          "inLanguage": "es",
          "url": "https://homesprofessional.com/es/contacto",
          "mainEntity": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "telephone": CONTACT.phoneUS,
            "email": CONTACT.email,
            "availableLanguage": ["English", "Spanish"],
            "areaServed": "South Florida",
            "hoursAvailable": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "18:00"
            }
          }
        }} />
      <JsonLd id="es-contact-breadcrumb" data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://homesprofessional.com/es" },
            { "@type": "ListItem", "position": 2, "name": "Contacto", "item": "https://homesprofessional.com/es/contacto" },
          ],
        }} />
      <JsonLd id="es-contact-faq" data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": CONTACT_FAQS.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a },
          })),
        }} />
      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <ContactHero lang="es" desk={desk}>
            <div id="listing-request">
              <LeadForm lang="es" topic={topic} desk={desk} compactHeading />
            </div>
          </ContactHero>
          <ProofStrip lang="es" />
          <ContactNext lang="es" />
          <ContactShortcuts lang="es" />
          <section className="sv-faq" aria-labelledby="contact-faq-title">
            <div className="sv-cols">
              <h2 id="contact-faq-title" className="sv-title">Antes de escribir</h2>
              <FaqAccordion faqs={CONTACT_FAQS} tone="light" defaultOpen={-1} />
            </div>
          </section>
          <CarlosBand lang="es" source="contact_close" />
        </div>
        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
