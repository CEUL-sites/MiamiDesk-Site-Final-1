import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { PageExplainer } from "../components/PageExplainer";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { AgentCarlos, AgentHero, AgentIntake, AgentPaths, AgentProof, JoinUrg } from "../components/AgentSections";
import { AssociationReach } from "../components/AssociationReach";
import { Explore } from "../components/PageGuide";
import { FaqAccordion, type FaqItem } from "../components/FaqAccordion";
import { AgencyPartnerForm } from "../components/forms/AgencyPartnerForm";
import { ReferralIntakeForm } from "../components/forms/ReferralIntakeForm";
import { SpainPartnerPortal } from "../components/SpainPartnerPortal";
import { useHashScroll } from "../lib/useHashScroll";

const AGENTS_FAQS: FaqItem[] = [
  {
    q: "Do I keep the relationship with my client?",
    a: "Yes. You introduce the client, Carlos represents them in South Florida, and you receive news at each stage. For a property outside Florida, your agency keeps the mandate, the client, the local negotiation and the closing.",
  },
  {
    q: "When is my referral compensation agreed?",
    a: "Before the introduction. United Realty Group and your brokerage sign a written referral agreement, and any compensation is paid between the brokerages at closing. The amount is negotiable and depends on the referral, so it is not published here.",
  },
  {
    q: "Can I refer a client from another state or country?",
    a: "Yes. The two brokerages agree the terms in writing, subject to the licensing rules of each place. Carlos is licensed in Florida and represents clients in Florida only. He works in English and Spanish.",
  },
  {
    q: "Can Carlos help with a property outside Florida?",
    a: "He can review it for presentation to South Florida buyer agents through the Miami Global Desk. The local agency keeps the mandate. Any placement in the Miami MLS requires approval, and no buyer or sale is guaranteed.",
  },
  {
    q: "What does the association network add to a listing?",
    a: "Miami and South Florida REALTORS® reports data sharing with 260+ U.S. MLSs through RPR, more than 200 websites and apps in 19 languages, and more than 300 partner organizations around the world. Placement depends on the property, MLS rules and each site.",
  },
];

export default function AgentsPage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        <title>Refer a Client in South Florida | Carlos Uzcategui</title>
        <meta
          name="description"
          content="Refer a buyer or seller in South Florida with written terms and updates through closing, present a listing, or join United Realty Group. FL SL705771."
        />
        <link rel="canonical" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/agentes" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/agents" />
        <meta property="og:title" content="Refer Your Client. Keep the Relationship." />
        <meta
          property="og:description"
          content="Written referral terms, local representation in South Florida and updates through closing. Carlos Uzcategui, United Realty Group. FL SL705771."
        />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>

      <JsonLd
        id="agents-service"
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "South Florida Client Referrals and Agent Cooperation",
          provider: { "@id": "https://homesprofessional.com/#agent" },
          serviceType: "Real Estate Referral and Broker Cooperation",
          description:
            "Representation in South Florida for buyers and sellers referred by other real estate professionals, under written referral agreements between brokerages.",
          areaServed: "South Florida",
          url: "https://homesprofessional.com/agents",
          availableLanguage: ["English", "Spanish"],
        }}
      />

      <JsonLd
        id="agents-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: AGENTS_FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }}
      />

      <JsonLd
        id="agents-breadcrumbs"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://homesprofessional.com" },
            { "@type": "ListItem", position: 2, name: "Agents & Referrals", item: "https://homesprofessional.com/agents" },
          ],
        }}
      />

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <AgentHero />
          <AgentProof />
          <PageExplainer film="agents" />
          <AgentPaths />
          <AgentIntake referral={<ReferralIntakeForm initialPurpose="client_referral" />} listing={<AgencyPartnerForm />} />
          <AgentCarlos />
          <AssociationReach />

          <section className="sv-faq" aria-labelledby="agents-faq-title">
            <div className="sv-cols">
              <h2 id="agents-faq-title" className="sv-title">Questions agents ask</h2>
              <FaqAccordion faqs={AGENTS_FAQS} tone="light" defaultOpen={-1} />
            </div>
          </section>

          <JoinUrg />

          <section className="sv-more" aria-label="More for agents">
            <ul>
              <li><a className="sv-link" href="/global-desk">Miami Global Desk</a></li>
              <li><a className="sv-link" href="/global-desk#international-portal-agent">Find international property for a buyer</a></li>
              <li><a className="sv-link" href="/ranch-and-farmland-sales">Ranch and farmland listings</a></li>
              <li><a className="sv-link" href="/market-report">Sold and pending homes report</a></li>
            </ul>
          </section>
          {/* GILMAR cooperation: compensation terms are gated, never published. */}
          <Explore title="Refer a buyer to Spain"><SpainPartnerPortal variant="agents" /></Explore>
        </div>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
