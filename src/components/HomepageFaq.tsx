import { JsonLd } from "./SEO/JsonLd";
import { FaqAccordion, type FaqItem } from "./FaqAccordion";
import { CONTACT } from "../constants";
import figures from "../data/figures.json";

/**
 * Homepage questions about the agent himself: who he is, which brokerage,
 * what network a listing enters, international buyers, the review, and how to
 * start. Search engines and AI answer engines quote visible question-and-answer
 * text, and these are the questions people put to them about a listing agent.
 *
 * Deliberately different from SELLER_FAQS (src/components/FAQ.tsx), which /sell
 * carries: the same questions on two URLs would compete with each other.
 *
 * Every figure comes from figures.json and names its source in the answer
 * itself, because a quoted answer travels without the page around it.
 * The visible copy and the FAQPage structured data share this one array.
 */
export const HOMEPAGE_FAQS: readonly FaqItem[] = [
  {
    q: "Who is Carlos Uzcategui?",
    a: `Carlos Uzcategui is a REALTOR® and a Florida licensed real estate sales associate (license ${figures.license.value}) with ${CONTACT.brokerage}. He has been licensed in Florida since 2001 and holds the Certified Luxury Home Marketing Specialist (CLHMS) designation. He represents home sellers in Miami-Dade, Broward and Palm Beach counties, in English and Spanish.`,
  },
  {
    q: "Which brokerage does Carlos Uzcategui work with?",
    a: `${CONTACT.brokerage}, a full-service Florida brokerage with ${figures.urgAgents.value} agents, ${figures.urgOfficeNetwork.value} Florida office locations and an in-house title company (source: United Realty Group, urgfl.com). Carlos works from the Weston office at ${CONTACT.address}.`,
  },
  {
    q: "What network does my listing enter when I list with Carlos?",
    a: `Eligible listings go into the MLS of Miami and South Florida REALTORS®, ${figures.associationRank.phrase} ${figures.associationRank.attribution}, with ${figures.members.value} members. Its MLS is the ${figures.mlsRank.phrase} (source: T3 Sixty 2025 rankings, per the April 2026 merger announcement). Through the association, listing data may be shared with ${figures.usMls.value} U.S. MLSs in the Realtors Property Resource (RPR) National MLS data exchange, ${figures.globalWebsites.value} global portals in ${figures.languages.value} languages, and partner associations under ${figures.internationalAgreements.value} international agreements (sources: Miami and South Florida REALTORS®; Realtors Property Resource (RPR) National MLS data exchange; MIAMI REALTORS® Global Council; MIAMI Realtors International Referral Network). Distribution depends on property eligibility, MLS rules and partner participation. Not all properties appear on all websites and apps.`,
  },
  {
    q: "Does Carlos work with international buyers and referrals?",
    a: `Carlos works in English and Spanish and coordinates international referrals with cooperating licensed professionals through the MIAMI REALTORS® international referral network. He is licensed in Florida only, so work in another country is handled by professionals licensed there. Buyer interest from any market is not guaranteed.`,
  },
  {
    q: "What does the private seller review include, and what does it cost?",
    a: "A local price range based on recent comparable sales and current competition, an estimate of what you would keep after typical selling costs, and a recommended plan for preparation, pricing and timing. There is no fee and no listing commitment. A price range is an opinion of market value, not an appraisal or a guarantee of sale price.",
  },
  {
    q: "How do I request a seller review?",
    a: `Enter your property address in the form on this page, message Carlos on WhatsApp at ${CONTACT.phoneUS}, call the office at ${CONTACT.officePhoneUS} or email ${CONTACT.email}. Carlos reviews the property details and contacts you to arrange the conversation.`,
  },
];

export const homepageFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOMEPAGE_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export function HomepageFaq() {
  return (
    <section id="faq" aria-labelledby="home-faq-heading" className="border-t border-hairline bg-white py-12 md:py-20">
      <JsonLd id="home-faq" data={homepageFaqSchema} />
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-6 text-center md:mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Common Questions</p>
          <h2 id="home-faq-heading" className="mt-3 font-serif text-2xl leading-tight text-navy-deep md:text-4xl">
            Listing a South Florida home with Carlos Uzcategui
          </h2>
        </div>
        <FaqAccordion faqs={HOMEPAGE_FAQS} tone="light" />
        <p className="mt-8 text-center">
          <a href="#list-here" className="inline-block rounded-sm bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-deep">
            Request your private seller review
          </a>
        </p>
      </div>
    </section>
  );
}
