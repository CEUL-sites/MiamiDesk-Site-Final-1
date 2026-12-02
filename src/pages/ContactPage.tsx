import { useEffect, useState } from "react";
import "../components/advisory-heroes.css";
import { Helmet } from "react-helmet-async";
import { JsonLd } from "../components/SEO/JsonLd";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { AboutContact } from "../components/AboutContact";
import { LeadForm, type ContactIntent } from "../components/LeadForm";
import { FaqAccordion, type FaqItem } from "../components/FaqAccordion";
import { CONTACT } from "../constants";

// Contextual framing for Global Desk arrivals. The ?desk= param carried by the
// Global Desk CTAs is read here so the request lands pre-segmented rather than
// dropping the visitor onto the generic seller desk.
const DESK_CONTEXT: Record<string, { eyebrow: string; heading: string; intro: string }> = {
  "spain-developer": {
    eyebrow: "Miami Global Listing Desk · Developer Brief",
    heading: "Request a Developer Activation Brief",
    intro: "For Spanish developers evaluating South Florida buyer-agent activation for selected new-build or prime units through Carlos Uzcategui, REALTOR® and Florida real estate licensee SL705771, and United Realty Group. Share the development, market, and unit count — our team reviews every submission.",
  },
  "spain-agency": {
    eyebrow: "Miami Global Listing Desk · Agency Cooperation Proposal",
    heading: "Request an Agency Cooperation Proposal",
    intro: "For established Spanish agencies seeking South Florida-facing buyer-agent activation while keeping the local mandate. Written cooperation is subject to brokerage, platform, and compliance requirements. Our team reviews every submission.",
  },
  global: {
    eyebrow: "Global Desk · Distribution Assessment",
    heading: "Request a Distribution Assessment",
    intro: "A written read on whether selected international inventory fits the South Florida buyer-agent ecosystem, which activation path is appropriate, and which compliance requirements apply.",
  },
};

const INTENT_BRIEFINGS: Record<
  ContactIntent,
  { badge: string; headline: string; points: readonly string[] }
> = {
  seller: {
    badge: "01 · Private Seller Strategy Review",
    headline: "MLS Valuation, 93,000-Agent Distribution & Net Proceeds Brief",
    points: [
      "Verified closed & active MLS comparables for your submarket",
      "Post-closing occupancy & synchronized next-move options",
    ],
  },
  buyer: {
    badge: "02 · Buyer & Relocation Mandate",
    headline: "Tri-County Property Underwriting & Contract Representation",
    points: [
      "HOA/condo reserve, insurance & flood-zone underwriting",
      "Access to active MLS inventory across Miami-Dade, Broward & Palm Beach",
    ],
  },
  international: {
    badge: "03 · Miami Global Desk Partnership",
    headline: "Bilateral U.S. MLS Exposure for Spain & LATAM Assets",
    points: [
      "Direct Miami MLS positioning with Carlos as FL principal of record",
      "Protected local agency mandate & written cooperation structure",
    ],
  },
  referral: {
    badge: "04 · Cooperating Broker Referral",
    headline: "Written Referral Fee Protection & Principal Execution",
    points: [
      "Documented referral agreement executed prior to client introduction",
      "Direct representation by Carlos (25 years licensed FL experience)",
    ],
  },
};

const CONTACT_FAQS: readonly FaqItem[] = [
  {
    q: "Who reviews my inquiry when I submit this form?",
    a: "Every submission is reviewed by our licensed team, led by Carlos Uzcategui, REALTOR® (Florida License SL705771). Inquiries are never routed to an unlicensed call center or automated chatbot queue.",
  },
  {
    q: "What should I include when requesting a Private Seller Strategy Review?",
    a: "Share your property address or community, target timeline, and whether you require post-occupancy flexibility or cross-border coordination. Knowing these parameters allows Carlos to prepare recent MLS comparables, inventory absorption metrics, and cooperating buyer-agent demand data prior to your conversation.",
  },
  {
    q: "How do cooperating brokers and international agencies initiate a referral or partnership?",
    a: "Select 'A referral' or 'International partnership' above to route your inquiry directly with the appropriate desk attribution, or use the dedicated intake desks on the Agents & Referrals and Miami Global Desk pages. All referral and bilateral arrangements are documented in writing prior to client introduction.",
  },
  {
    q: "Are consultations available in Spanish and across European or Latin American time zones?",
    a: "Yes. Consultations are conducted with native fluency in English and Spanish via direct telephone, WhatsApp, or private video conference, scheduled across U.S. Eastern, European (CET), and Latin American business hours.",
  },
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const deskParam = searchParams.get("desk") ?? "";
  const validDesk = Object.prototype.hasOwnProperty.call(DESK_CONTEXT, deskParam) ? deskParam : "";
  const requestedIntent = searchParams.get("intent");
  const urlIntent: ContactIntent = validDesk ? "international" : requestedIntent === "buyer" || requestedIntent === "referral" || requestedIntent === "international" ? requestedIntent : "seller";
  const [intent, setIntent] = useState<ContactIntent>(urlIntent);
  useEffect(() => { setIntent(urlIntent); }, [urlIntent, deskParam]);
  const deskCtx = intent === "international" ? DESK_CONTEXT[validDesk] : undefined;
  const activeBrief = INTENT_BRIEFINGS[intent];

  return (
    <>
      <Helmet>
        <title>Contact Carlos Uzcategui | Private Real Estate Consultation</title>
        <meta name="description" content="Discuss selling, buying, a professional referral or an international partnership with Carlos Uzcategui, Florida licensed REALTOR® SL705771." />
        <link rel="canonical" href="https://homesprofessional.com/contact" />
        <meta property="og:title" content="Contact Carlos Uzcategui | Private Real Estate Consultation" />
        <meta property="og:description" content="Discuss selling, buying, a professional referral or an international partnership with Carlos Uzcategui, Florida licensed REALTOR® SL705771." />
        <meta property="og:url" content="https://homesprofessional.com/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Carlos Uzcategui | Private Real Estate Consultation" />
        <meta name="twitter:description" content="Discuss your real estate objectives privately with Carlos Uzcategui, Florida licensed REALTOR® SL705771." />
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
      <main id="main-content" className="min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />
        <section className="advisory-contact">
          <div className="advisory-contact-intro">
            <h1>{deskCtx?.heading ?? "Discuss your property and your next move."}</h1>
            <p className="advisory-summary">
              {deskCtx?.intro ?? "Selling, buying, referring a client, or exploring an international partnership? Share your objectives for a private conversation with Carlos."}
            </p>
            <div className="principal-signature">
              <img src={CONTACT.headshot} alt="Carlos Uzcategui" width="68" height="68" />
              <p>
                <strong>Carlos Uzcategui, REALTOR®</strong>
                <span>Florida licensed since 2001 · SL705771 · United Realty Group · English / Spanish</span>
              </p>
            </div>
            <div className="mt-5 lg:hidden">
              <a href="#listing-request" className="editorial-btn-primary w-full">
                Open Private Inquiry Form ↓
              </a>
            </div>

            {/* Dynamic Intent Briefing Card on sunlit alabaster */}
            <div className="mt-6 rounded-md border border-stone-rule bg-alabaster p-5">
              <p className="font-serif text-xl text-ink">
                {activeBrief.headline}
              </p>
              <ul className="mt-3 space-y-2">
                {activeBrief.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 font-sans text-sm text-ink-muted">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-bronze" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Advisory Channels */}
            <div className="mt-6 space-y-4 rounded-md border border-stone-rule bg-alabaster p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={CONTACT.whatsappUS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded border border-stone-rule bg-limestone p-3.5 transition-colors duration-200 hover:border-bronze"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-bronze" />
                  <div className="min-w-0">
                    <span className="block font-sans text-xs font-medium text-ink-muted">
                      Direct &amp; WhatsApp (U.S.)
                    </span>
                    <span className="mt-0.5 block font-sans text-sm font-semibold text-ink tabular-nums">
                      {CONTACT.phoneUS}
                    </span>
                  </div>
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-3 rounded border border-stone-rule bg-limestone p-3.5 transition-colors duration-200 hover:border-bronze"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-bronze" />
                  <div className="min-w-0">
                    <span className="block font-sans text-xs font-medium text-ink-muted">
                      Direct Email
                    </span>
                    <span className="mt-0.5 block break-all font-sans text-sm font-semibold text-ink">
                      {CONTACT.email}
                    </span>
                  </div>
                </a>
              </div>
              <div className="grid gap-3 pt-1 sm:grid-cols-2 font-sans text-sm text-ink-muted">
                <div className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-bronze" />
                  <div>
                    <span className="font-semibold text-ink">Weston Office:</span>{" "}
                    15951 SW 41 St #700, Weston, FL 33331
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock size={15} className="mt-0.5 shrink-0 text-bronze" />
                  <div>
                    <span className="font-semibold text-ink">Hours:</span>{" "}
                    Mon–Fri 9:00 AM – 6:00 PM EST (EN / ES)
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 border-t border-stone-rule pt-3 font-sans text-sm text-ink-muted">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-bronze" />
                <span>
                  Every inquiry is reviewed directly by our licensed team, led by Carlos Uzcategui.
                </span>
              </div>
            </div>
          </div>

          <div id="listing-request" className="advisory-contact-form">
            <fieldset className="inquiry-intents"><legend>I&rsquo;d like to discuss</legend>
              {([["seller", "Selling"], ["buyer", "Buying"], ["international", "Global Desk"], ["referral", "A referral"]] as const).map(([value, label]) => (
                <label key={value}>
                  <input type="radio" name="inquiry-intent" value={value} checked={intent === value} onChange={() => setIntent(value)} />
                  {label}
                </label>
              ))}
            </fieldset>
            <LeadForm desk={intent === "international" ? validDesk || "global" : undefined} intent={intent} compactHeading />
          </div>
        </section>

        <AboutContact showForm={false} compact />

        {/* Private Consultation & Engagement FAQ — Sunlit Light */}
        <section className="border-t border-stone-rule bg-alabaster px-6 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="editorial-section-title">
              Private consultation and engagement questions
            </h2>
            <p className="mt-3 editorial-body">
              How private seller strategy reviews, buyer consultations, broker referrals, and international inquiries are handled.
            </p>
            <div className="mt-8 rounded-md border border-stone-rule bg-limestone px-6 py-2 md:px-10">
              <FaqAccordion faqs={CONTACT_FAQS} tone="light" defaultOpen={0} />
            </div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
