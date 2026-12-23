import "../components/contact-form.css";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { FilmHero } from "../components/TrustPageParts";
import { ProofStrip } from "../components/SellersReachHero";
import { HomeWhyAgents } from "../components/HomeBelowTicker";
import { Testimonials } from "../components/Testimonials";
import { NextSteps } from "../components/NextSteps";
import { LeadForm } from "../components/LeadForm";
import { Explore } from "../components/PageGuide";
import { URG_FLORIDA_BRANCHES } from "../data/urgOffices";
import { FaqAccordion, type FaqItem } from "../components/FaqAccordion";
import { CONTACT } from "../constants";
import { CARLOS_CREDENTIALS } from "../content/carlosProfile";
import { trackContact } from "../lib/analytics";
import { useHashScroll } from "../lib/useHashScroll";

const WORK = [
  { title: "You see your numbers first", body: "Recent sales near you, the likely costs and your mortgage payoff, before you choose a price." },
  { title: "You prepare the home together", body: "What to repair, what to leave alone, and which photographs and video to make." },
  { title: "He goes to the agents who bring buyers", body: "Through the Miami MLS, and by contacting agents whose saved searches match your home." },
  { title: "He follows it to closing", body: "Offers, inspection, appraisal and moving dates." },
];

const NEEDS = [
  { title: "I want to sell", body: "See how Carlos prepares, prices and presents a home.", link: "Plan my sale", href: "/sell" },
  { title: "I want to buy", body: "Search homes from the Miami MLS and tell Carlos what matters to you.", link: "Find a home", href: "/buy" },
  { title: "I am an agent", body: "Refer a client or present a property from another country.", link: "Work with Carlos", href: "/agents" },
];

const AFTER = [
  { title: "Carlos reads your message", body: "He looks at the property or area you mention before he replies." },
  { title: "You talk", body: "By phone, WhatsApp or video, or at the Weston office, in English or Spanish." },
  { title: "You decide", body: "Nothing is signed until you are ready." },
];

const ABOUT_FAQS: readonly FaqItem[] = [
  {
    q: "Who is Carlos Uzcategui?",
    a: `Carlos Uzcategui, REALTOR®, is a Florida licensed real estate sales associate (SL705771) with United Realty Group. He has been licensed since 2001. ${CARLOS_CREDENTIALS}`,
  },
  {
    q: "Who handles my sale?",
    a: "Carlos does. He prepares the pricing review, presents the home, speaks with buyers' agents, negotiates and follows the contract to closing, with the support of United Realty Group.",
  },
  {
    q: "What does United Realty Group add?",
    a: "United Realty Group is the brokerage behind every listing. It has 3,500+ agents and 19 Florida office locations, with its headquarters in Plantation. Carlos works from the Weston office.",
  },
  {
    q: "Which areas does Carlos cover?",
    a: "Miami-Dade, Broward and Palm Beach counties. He works in English and Spanish, in person, by phone or by video.",
  },
  {
    q: "Can Carlos help with a property outside Florida?",
    a: "He is licensed in Florida and represents clients only in Florida. For a property in another country, the local agency keeps the mandate, and the two firms can agree in writing to present it to Miami agents. Each property needs brokerage approval and must meet Miami MLS rules.",
  },
];

export default function AboutPage() {
  useHashScroll();

  return (
    <>
      <Helmet>
        <title>About Carlos Uzcategui, REALTOR® | United Realty Group</title>
        <meta
          name="description"
          content="Carlos Uzcategui, REALTOR®, has been licensed in Florida since 2001. He represents South Florida owners and buyers with United Realty Group. FL SL705771."
        />
        <link rel="canonical" href="https://homesprofessional.com/about" />
        <meta property="og:title" content="About Carlos Uzcategui, REALTOR® | United Realty Group" />
        <meta
          property="og:description"
          content="Licensed in Florida since 2001. Carlos represents owners and buyers in Miami-Dade, Broward and Palm Beach with United Realty Group. FL SL705771."
        />
        <meta property="og:url" content="https://homesprofessional.com/about" />
        <meta property="og:type" content="profile" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Carlos Uzcategui, REALTOR® | United Realty Group" />
        <meta
          name="twitter:description"
          content="Licensed in Florida since 2001. Carlos represents owners and buyers in Miami-Dade, Broward and Palm Beach, in English and Spanish. FL SL705771."
        />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>

      <JsonLd
        id="about-person"
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": "https://homesprofessional.com/#person",
          name: "Carlos Uzcategui",
          jobTitle: "REALTOR®, CLHMS",
          description:
            "Florida licensed real estate sales associate (SL705771) with United Realty Group, licensed since 2001. Represents owners and buyers in Miami-Dade, Broward and Palm Beach counties, in English and Spanish.",
          image: "https://homesprofessional.com/images/carlos-headshot-20261112.jpg",
          url: "https://homesprofessional.com/about",
          telephone: CONTACT.phoneUS,
          email: CONTACT.email,
          knowsLanguage: ["en", "es"],
          worksFor: {
            "@type": "Organization",
            "@id": "https://homesprofessional.com/#organization",
            name: "United Realty Group",
          },
          hasCredential: [
            {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "license",
              name: "Florida Real Estate License SL705771",
              identifier: "SL705771",
              recognizedBy: {
                "@type": "GovernmentOrganization",
                name: "Florida Department of Business and Professional Regulation (DBPR)",
                url: "https://www.myfloridalicense.com",
              },
            },
            {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "certification",
              name: "Certified Luxury Home Marketing Specialist (CLHMS)",
            },
          ],
          areaServed: ["Miami-Dade County", "Broward County", "Palm Beach County"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "15951 SW 41st St, Suite 700",
            addressLocality: "Weston",
            addressRegion: "FL",
            postalCode: "33331",
            addressCountry: "US",
          },
          sameAs: [
            CONTACT.linkedin,
            CONTACT.youtube,
            "https://www.realtor.com/realestateagents/56b2bc997e54f7010020ea51",
            "https://www.homes.com/real-estate-agents/carlos-uzcategui/tgh3j9b/",
            "https://www.loopnet.com/commercial-real-estate-brokers/profile/carlos-uzcategui/35mjrefb",
            "https://reviews.birdeye.com/carlos-uzcategui-pa-171703249888930",
            "https://www.facebook.com/sfloridahome/",
          ],
        }}
      />

      <JsonLd
        id="about-breadcrumb"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://homesprofessional.com/" },
            { "@type": "ListItem", "position": 2, "name": "About", "item": "https://homesprofessional.com/about" },
          ],
        }}
      />

      <JsonLd
        id="about-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: ABOUT_FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <main id="main-content" className="min-h-screen pb-28 lg:pb-0">
        <Navbar />
        <div className="sv">
          <FilmHero
            entry="AboutHero" id="about-title" title="Meet Carlos Uzcategui." second="One person, start to finish."
            summary="Carlos helps South Florida owners decide whether to sell, at what price and when. Then he runs the sale himself, with United Realty Group behind him."
          >
            <a className="hh-button" href="#contact">Tell Carlos your plans</a>
            <a href={CONTACT.whatsappHello} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "about_hero")}>WhatsApp Carlos</a>
            <a href="/home-value">What is my home worth?</a>
          </FilmHero>
          <ProofStrip />

          <section className="sv-method" id="background" aria-labelledby="about-work-title">
            <div className="sv-cols">
              <figure className="sv-photo tp-portrait">
                <img src="/images/carlos-waterfront-editorial-20261012.jpg" alt="Carlos Uzcategui on a balcony over Biscayne Bay in Miami" width={1600} height={901} loading="lazy" decoding="async" />
                <figcaption>Carlos in Miami</figcaption>
              </figure>
              <div>
                <h2 id="about-work-title" className="sv-title">What he does for you</h2>
                <p className="sv-lead">Two homes on the same street can sell very differently. Carlos works out why before yours goes on the market.</p>
                <NextSteps steps={WORK} />
              </div>
            </div>
          </section>

          <HomeWhyAgents />
          <Testimonials />

          <section className="sv-paths" aria-labelledby="about-needs-title">
            <h2 id="about-needs-title" className="sv-title">What do you need?</h2>
            <ul>
              {NEEDS.map((item) => (
                <li key={item.href}><h3>{item.title}</h3><p>{item.body}</p><a className="sv-link" href={item.href}>{item.link}</a></li>
              ))}
            </ul>
          </section>

          <section id="contact" className="tp-ask" aria-labelledby="about-ask-title">
            <div className="sv-cols">
              <div>
                <h2 id="about-ask-title" className="sv-title">Tell Carlos what you are planning</h2>
                <NextSteps steps={AFTER} label="What happens after you write" />
                <p className="tp-lines">
                  <a href={CONTACT.phoneUSLink} onClick={() => trackContact("phone", "about_form")}>Call {CONTACT.phoneUSDisplay}</a>
                  <a href={CONTACT.whatsappHello} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "about_form")}>WhatsApp</a>
                  <a href={`mailto:${CONTACT.email}`}>Email</a>
                </p>
              </div>
              <div id="listing-request"><LeadForm topic="seller" compactHeading /></div>
            </div>
          </section>

          <section className="sv-faq" aria-labelledby="about-faq-title">
            <div className="sv-cols">
              <h2 id="about-faq-title" className="sv-title">Questions about Carlos</h2>
              <FaqAccordion faqs={ABOUT_FAQS} tone="light" defaultOpen={-1} />
            </div>
          </section>
          <Explore title="All United Realty Group offices in Florida">
            <div className="tp-offices">
              <ul>
                {URG_FLORIDA_BRANCHES.map((office) => (
                  <li key={office.id}><strong>{office.name}{office.status === "opening-soon" && ", opening soon"}</strong><span>{office.address}</span></li>
                ))}
              </ul>
              <a className="sv-link" href="https://www.urgfl.com/office-locations/" target="_blank" rel="noopener noreferrer">United Realty Group office page</a>
            </div>
          </Explore>
        </div>
        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
