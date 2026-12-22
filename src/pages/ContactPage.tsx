import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { CarlosBand } from "../components/CarlosBand";
import { ContactHero, ContactNext, ContactShortcuts } from "../components/ContactSections";
import { ProofStrip } from "../components/SellersReachHero";
import { AboutContact } from "../components/AboutContact";
import { Explore } from "../components/PageGuide";
import { LeadForm } from "../components/LeadForm";
import { contactArrival } from "../components/contactFormModel";
import { FaqAccordion, type FaqItem } from "../components/FaqAccordion";
import { CONTACT } from "../constants";

const CONTACT_FAQS: readonly FaqItem[] = [
  {
    q: "Who reads my message?",
    a: "Carlos Uzcategui, a Florida licensed real estate sales associate (SL705771) with United Realty Group. He replies to the phone or email you give.",
  },
  {
    q: "What helps if I am thinking of selling?",
    a: "The address, when you would like to move and your mortgage balance if you know it. With that, Carlos can prepare recent sales near you and an estimate of what you could keep after costs.",
  },
  {
    q: "How do I refer a client?",
    a: "Choose “Referring a client” in the form. The two brokerages sign a written referral agreement before the introduction, and Carlos represents your client in South Florida.",
  },
  {
    q: "Can we speak in Spanish, or from another country?",
    a: "Yes. Carlos speaks English and Spanish, and you can talk by phone, WhatsApp or video at an hour that suits both time zones.",
  },
  {
    q: "Can Carlos help with a property outside Florida?",
    a: "He is licensed in Florida and represents clients only in Florida. For a property in another country, the local agency keeps the mandate, and the two firms can agree in writing to present it to Miami agents. Each property needs brokerage approval and must meet Miami MLS rules.",
  },
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  // Links across the site choose the topic (`?intent=`) or the Global Desk segment (`?desk=`).
  const { topic, desk } = contactArrival(searchParams);

  return (
    <>
      <Helmet>
        <title>Contact Carlos Uzcategui | South Florida Real Estate</title>
        <meta name="description" content="Call, WhatsApp or write to Carlos Uzcategui, REALTOR®, about selling, buying or referring a client in South Florida. English and Spanish. FL SL705771." />
        <link rel="canonical" href="https://homesprofessional.com/contact" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/contact" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/contacto" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/contact" />
        <meta property="og:title" content="Contact Carlos Uzcategui | South Florida Real Estate" />
        <meta property="og:description" content="Call, WhatsApp or write to Carlos Uzcategui, REALTOR®, about selling, buying or referring a client in South Florida. English and Spanish. FL SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Carlos Uzcategui | South Florida Real Estate" />
        <meta name="twitter:description" content="Call, WhatsApp or write to Carlos Uzcategui, REALTOR®, about selling, buying or referring a client in South Florida. English and Spanish. FL SL705771." />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>
      <JsonLd id="contact-contactpage" data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Carlos Uzcategui — United Realty Group",
          "url": "https://homesprofessional.com/contact",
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
      <JsonLd id="contact-breadcrumb" data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://homesprofessional.com/" },
            { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://homesprofessional.com/contact" },
          ],
        }} />
      <JsonLd id="contact-faq" data={{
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
          <ContactHero desk={desk}>
            <div id="listing-request">
              <LeadForm topic={topic} desk={desk} compactHeading />
            </div>
          </ContactHero>
          <ProofStrip />
          <ContactNext />
          <ContactShortcuts />
          <section className="sv-faq" aria-labelledby="contact-faq-title">
            <div className="sv-cols">
              <h2 id="contact-faq-title" className="sv-title">Before you write</h2>
              <FaqAccordion faqs={CONTACT_FAQS} tone="light" defaultOpen={-1} />
            </div>
          </section>
          <Explore title="About Carlos and United Realty Group">
            <AboutContact showForm={false} compact />
          </Explore>
          <CarlosBand source="contact_close" />
        </div>
        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
