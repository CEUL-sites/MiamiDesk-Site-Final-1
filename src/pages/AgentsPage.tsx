import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import "../components/agent-partner-hero.css";
import { JsonLd } from "../components/SEO/JsonLd";
import {
  BadgeCheck,
  ChevronRight,
  MessageSquare,
  Globe2,
  Handshake,
  UserPlus,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { FaqAccordion, type FaqItem } from "../components/FaqAccordion";
import { AgencyPartnerForm } from "../components/forms/AgencyPartnerForm";
import { ReferralIntakeForm } from "../components/forms/ReferralIntakeForm";
import { SpainPartnerPortal } from "../components/SpainPartnerPortal";
import { RealtorAssociationVideoHub } from "../components/RealtorAssociationVideoHub";
import { CONTACT } from "../constants";

const SERVICES = [
  {
    group: "exposure",
    title: "Miami-Facing Listing Review",
    body: "Selected properties reviewed for positioning fit, buyer profile alignment, and international presentation suitability across South Florida channels.",
  },
  {
    group: "exposure",
    title: "Bilingual Property Positioning",
    body: "English and Spanish property narrative development tailored specifically for U.S. and Latin American cooperating buyer agents.",
  },
  {
    group: "exposure",
    title: "South Florida Agent-Network Reach",
    body: "Visibility within the 93,000-member Miami and South Florida REALTORS® ecosystem — the world's largest local REALTOR® association.",
  },
  {
    group: "exposure",
    title: "U.S. and LATAM Buyer Channels",
    body: "Structured exposure to Florida-based buyer agents representing qualified domestic, Latin American, and international capital.",
  },
  {
    group: "protection",
    title: "Professional Listing Packaging",
    body: "Dedicated property landing presentation designed for cooperating buyer-agent discovery and review, far beyond standard portal links.",
  },
  {
    group: "protection",
    title: "Referral Inquiry Coordination",
    body: "Every buyer inquiry or referral opportunity is coordinated through formal, documented professional channels with transparent terms.",
  },
  {
    group: "protection",
    title: "Bilateral Co-Listing Architecture",
    body: "Formal cooperation structure where the local agent retains the seller mandate while Carlos serves as the Florida licensee of record.",
  },
  {
    group: "protection",
    title: "Documented Fee Protection",
    body: "All referral compensation and co-broker terms are executed under formal written agreements prior to client engagement and paid at closing.",
  },
] as const;

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Submit Listing or Referral",
    body: "Submit property details, portfolio overview, or client referral using the intake desk below. Our team reviews every submission.",
  },
  {
    number: "02",
    title: "Miami Desk Fit Review",
    body: "Carlos evaluates positioning suitability, buyer profile alignment, referral structure, and the most effective collaboration protocol.",
  },
  {
    number: "03",
    title: "Written Terms & Packaging",
    body: "Scope, documentation, and referral compensation are agreed in writing before activation. Approved listings are packaged for Miami-facing exposure.",
  },
  {
    number: "04",
    title: "Execution & Inquiries",
    body: "Buyer inquiries, cooperating agent introductions, and transaction milestones are coordinated directly with you throughout closing.",
  },
] as const;

const BILATERAL_ROLES = [
  {
    id: "local",
    tag: "Role 01 · Local Agent",
    title: "Retains Full Authority",
    subtitle: "Mandate · Client · Fee",
    points: [
      "The seller relationship and local authority",
      "The local listing mandate and exclusivity",
      "Direct client advisory and on-the-ground showings",
      "Local fee and agreed transaction commission",
    ],
  },
  {
    id: "miami",
    tag: "Role 02 · Miami Desk",
    title: "U.S. & LATAM Exposure",
    subtitle: "Florida License SL705771",
    points: [
      "Miami MLS & 93,000-member agent ecosystem",
      "Bilingual English / Spanish property packaging",
      "U.S. and Latin American buyer-channel reach",
      "Structured referral inquiry and tour coordination",
    ],
  },
  {
    id: "governance",
    tag: "Role 03 · Governance",
    title: "Written Legal Protection",
    subtitle: "Compliance & Terms",
    points: [
      "Written bilateral cooperation agreement",
      "Documented referral structure before engagement",
      "Transparent scope, milestones, and fees",
      "Full compliance with applicable real estate licensing",
    ],
  },
] as const;

const AGENTS_FAQS: FaqItem[] = [
  {
    q: "Does the local agent keep the client relationship?",
    a: "Yes. The local agent retains the seller mandate, the client relationship, and all local market authority. The Miami Desk supports only the international exposure layer. Any buyer inquiry or referral is coordinated back through the local agent.",
  },
  {
    q: "What markets does the Miami Desk serve for international agents?",
    a: "Spain (Madrid, Marbella, Costa del Sol, Barcelona, Mallorca, Ibiza), Latin America, and other international markets. Properties are reviewed individually for positioning suitability and buyer profile alignment.",
  },
  {
    q: "What is the Miami and South Florida REALTORS® network?",
    a: "Miami and South Florida REALTORS® is the world's largest local REALTOR® association, with 93,000 member agents and listing syndication reaching 260+ U.S. MLSs via the RPR data exchange. It has over 437 signed international agreements, providing a professional referral infrastructure across 75+ countries.",
  },
];

const WA_CAREERS =
  "https://wa.me/19548656622?text=" +
  encodeURIComponent(
    "Hi Carlos, I'm a real estate agent (or getting licensed) and I'd like to learn about building my career with you at United Realty Group.",
  );

export default function AgentsPage() {
  const [activeTab, setActiveTab] = useState<"referral" | "listing">("referral");
  const [activeRole, setActiveRole] = useState(0);
  const [serviceGroup, setServiceGroup] = useState<"exposure" | "protection">("exposure");
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [careerTrack, setCareerTrack] = useState<"new" | "experienced">("new");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "#submit-listing") {
        setActiveTab("listing");
      } else if (hash === "#south-florida-referral") {
        setActiveTab("referral");
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const currentRole = BILATERAL_ROLES[activeRole];
  const currentStep = PROCESS_STEPS[activeProcessStep];

  return (
    <>
      <Helmet>
        <title>For Real Estate Agents | Referrals, Exposure &amp; Careers</title>
        <meta
          name="description"
          content="Three ways agents work with Carlos Uzcategui: buyer/seller referrals at closing, Miami-facing listing exposure, or URG mentorship with 25 years."
        />
        <link rel="canonical" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="x-default" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="en" href="https://homesprofessional.com/agents" />
        <link rel="alternate" hrefLang="es" href="https://homesprofessional.com/es/agentes" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/agents" />
        <meta property="og:title" content="Win More Seller Mandates With a South Florida Exposure Strategy" />
        <meta
          property="og:description"
          content="Give your agency a listing-presentation advantage local competitors cannot match: documented South Florida-facing exposure for your sellers, where eligible. You keep the mandate."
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
          name: "Miami Desk — International Listing Exposure & Agent Referral",
          provider: { "@id": "https://homesprofessional.com/#agent" },
          serviceType: "International Real Estate Listing Exposure & Referral",
          description:
            "A Miami-facing exposure and referral coordination service for international real estate agents, agencies, and developers seeking access to the South Florida real estate network and U.S. buyer channels.",
          areaServed: ["South Florida", "Spain", "Latin America", "Europe"],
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
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }}
      />

      <JsonLd
        id="agents-breadcrumbs"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://homesprofessional.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Agents & Referrals",
              item: "https://homesprofessional.com/agents",
            },
          ],
        }}
      />

      <main id="main-content" className="min-h-screen bg-limestone pb-28 lg:pb-0">
        <Navbar />

        {/* ── SECTION 1: Sunlit Agent Partner Hero ────────────────── */}
        <section className="agent-partner-hero" aria-labelledby="agent-partner-heading">
          <div className="agent-partner-art" aria-hidden="true">
            <img
              src="/images/urg-corporate-hq-aerial.jpg"
              alt=""
              width={1600}
              height={1000}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="agent-partner-layout">
            <div className="agent-partner-copy">
              <h1 id="agent-partner-heading">
                Your clients, supported by a connected South Florida partner.
              </h1>
              <p className="agent-partner-summary">
                Refer a buyer or seller, activate selected international inventory, or explore a career with United Realty Group.
              </p>
              <div className="agent-partner-actions" data-sticky-cta-guard>
                <a href="#choose-path" className="editorial-btn-primary">
                  Choose Your Professional Path
                  <ChevronRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="agent-partner-credentials">
                Carlos Uzcategui · Florida Licensed Realtor® SL705771 · United Realty Group · 93,000 association members
              </p>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: Choose Your Path ──────────────────────────── */}
        <section className="scroll-mt-24 border-t border-stone-rule bg-alabaster py-16 md:py-24" id="choose-path">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 max-w-2xl">
              <h2 className="editorial-section-title">
                One desk. Three structured ways to cooperate.
              </h2>
              <p className="mt-3 editorial-body">
                Documented broker cooperation and fee protection, coordinated directly with Carlos Uzcategui.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Handshake,
                  title: "Refer a buyer or seller",
                  body: "Send a South Florida or cross-border client referral under a formal written agreement and get paid at closing.",
                  points: [
                    "Buyers and sellers in both directions",
                    "Local and cross-border coordination",
                    "Documented fee protection at closing",
                  ],
                  cta: "Submit a referral",
                  href: "#south-florida-referral",
                  onClick: () => setActiveTab("referral"),
                },
                {
                  icon: Globe2,
                  title: "Give a listing international reach",
                  body: "Add bilingual South Florida MLS and U.S./LATAM buyer-agent exposure to eligible prime inventory while keeping your local mandate.",
                  points: [
                    "You retain the mandate and client",
                    "93,000-member association ecosystem",
                    "Bilingual U.S. and LATAM buyer channels",
                  ],
                  cta: "Submit a listing",
                  href: "#submit-listing",
                  onClick: () => setActiveTab("listing"),
                },
                {
                  icon: UserPlus,
                  title: "Join URG or get mentored",
                  body: "Build your business alongside an active 25-year Florida licensee running live seller, buyer, and cross-border desks.",
                  points: [
                    "Structured pipeline for newer agents",
                    "Smooth transition for experienced producers",
                    "Direct mentorship from an active licensee",
                  ],
                  cta: "Explore joining",
                  href: "#join-urg",
                  onClick: undefined,
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="editorial-surface editorial-surface-interactive flex flex-col justify-between rounded-md p-6"
                >
                  <div>
                    <p.icon size={22} className="text-bronze" strokeWidth={1.6} aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-xl leading-snug text-ink">{p.title}</h3>
                    <p className="mt-2.5 font-sans text-base leading-relaxed text-ink-muted">{p.body}</p>
                    <ul className="mt-5 space-y-2 border-t border-stone-rule pt-4">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 font-sans text-sm text-ink">
                          <BadgeCheck size={15} className="mt-0.5 shrink-0 text-bronze" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={p.href}
                    onClick={p.onClick}
                    className="group mt-6 inline-flex items-center gap-1.5 self-start font-sans text-sm font-semibold text-bronze underline underline-offset-4 transition-colors duration-200 hover:text-ink"
                  >
                    {p.cta}
                    <ChevronRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MIAMI REALTORS® + RWorld Video Hub ── */}
        <RealtorAssociationVideoHub variant="agents" />

        {/* ── SECTION 3: Sunlit Bilateral Architecture, Deliverables & 4-Step Sequence ─ */}
        <section className="border-t border-stone-rule bg-limestone py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="editorial-section-title">
                  You keep the mandate. We support the international layer.
                </h2>
              </div>
              <p className="editorial-body">
                Inspect how mandates, written terms, and buyer-agent introductions are structured across jurisdictions.
              </p>
            </div>

            <div className="mb-12 grid gap-6 lg:grid-cols-12">
              {/* Left: Interactive 3-Role Switcher */}
              <div className="rounded-lg border border-stone-rule bg-alabaster p-6 lg:col-span-6">
                <div className="editorial-tab-rail w-full" role="tablist" aria-label="Bilateral roles">
                  {BILATERAL_ROLES.map((r, idx) => (
                    <button
                      key={r.id}
                      type="button"
                      role="tab"
                      aria-selected={activeRole === idx}
                      onClick={() => setActiveRole(idx)}
                      className="editorial-tab flex-1"
                    >
                      {r.title}
                    </button>
                  ))}
                </div>

                <div className="mt-5 rounded-md border border-stone-rule bg-limestone p-6">
                  <p className="font-sans text-sm font-semibold text-bronze">{currentRole.subtitle}</p>
                  <h3 className="mt-1 font-serif text-2xl text-ink">{currentRole.title}</h3>
                  <ul className="mt-4 space-y-2.5 border-t border-stone-rule pt-4">
                    {currentRole.points.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-sans text-base text-ink">
                        <BadgeCheck size={16} className="mt-1 shrink-0 text-bronze" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Interactive 4-Step Sequence */}
              <div className="flex flex-col justify-between rounded-lg border border-stone-rule bg-alabaster p-6 lg:col-span-6">
                <div>
                  <div className="editorial-tab-rail w-full" role="tablist" aria-label="Collaboration sequence">
                    {PROCESS_STEPS.map((s, idx) => (
                      <button
                        key={s.number}
                        type="button"
                        role="tab"
                        aria-selected={activeProcessStep === idx}
                        onClick={() => setActiveProcessStep(idx)}
                        className="editorial-tab flex-1 tabular-nums"
                      >
                        Step {idx + 1}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 rounded-md border border-stone-rule bg-limestone p-6">
                    <h3 className="font-serif text-2xl text-ink">{currentStep.title}</h3>
                    <p className="mt-3 editorial-body">
                      {currentStep.body}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-stone-rule pt-4">
                  <span className="editorial-meta">
                    Written terms executed prior to client contact
                  </span>
                  <a
                    href="#south-florida-referral"
                    className="font-sans text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink"
                  >
                    Open intake desk ↓
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive 2-Category Deliverables Filter */}
            <div className="mb-12">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h2 className="editorial-section-title">What the Miami Desk provides</h2>
                <div className="editorial-tab-rail" role="tablist" aria-label="Deliverable categories">
                  {[
                    { id: "exposure", label: "Exposure & positioning" },
                    { id: "protection", label: "Co-listing & fee protection" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={serviceGroup === tab.id}
                      onClick={() => setServiceGroup(tab.id as "exposure" | "protection")}
                      className="editorial-tab"
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICES.map((s) => {
                  const visible = s.group === serviceGroup;
                  return (
                    <div
                      key={s.title}
                      hidden={!visible}
                      className="editorial-surface rounded-md p-5"
                    >
                      <CheckCircle2 size={18} className="text-bronze" />
                      <h3 className="mt-3 font-serif text-lg text-ink">{s.title}</h3>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">{s.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Editorial Pull Quote on Light Travertine */}
            <div className="rounded-lg border border-stone-rule bg-travertine p-8 text-center md:p-10">
              <blockquote className="mx-auto max-w-3xl font-serif text-2xl leading-relaxed text-ink md:text-3xl">
                &ldquo;The internet creates visibility. Agent networks create movement. A listing is not fully marketed until buyer agents know how to present it.&rdquo;
              </blockquote>
              <p className="mt-4 editorial-meta">
                Carlos Uzcategui, REALTOR® · Florida License SL705771 · United Realty Group
              </p>
            </div>
          </div>
        </section>

        {/* ── GILMAR × United Realty Group cooperation showcase ── */}
        <SpainPartnerPortal variant="agents" />

        {/* ── SECTION 4: Sunlit Partner & Referral Intake Desk ─────── */}
        <section className="border-t border-stone-rule bg-travertine py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-8 text-center">
              <h2 className="editorial-section-title">Partner and referral intake desk</h2>
              <p className="mx-auto mt-3 editorial-body text-center">
                Register a South Florida client referral or submit an international listing for confidential review.
              </p>
            </div>

            <div id="south-florida-referral" className="scroll-mt-28" />
            <div id="submit-listing" className="scroll-mt-28" />

            <div className="mb-8 flex justify-center">
              <div className="editorial-tab-rail" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "referral"}
                  onClick={() => {
                    setActiveTab("referral");
                    window.history.replaceState(null, "", "#south-florida-referral");
                  }}
                  className="editorial-tab"
                >
                  Client referral registration
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "listing"}
                  onClick={() => {
                    setActiveTab("listing");
                    window.history.replaceState(null, "", "#submit-listing");
                  }}
                  className="editorial-tab"
                >
                  International listing inquiry
                </button>
              </div>
            </div>

            <div className={activeTab === "referral" ? "block" : "hidden"}>
              <div className="rounded-lg border border-stone-rule bg-alabaster p-4 shadow-[0_18px_44px_rgba(18,27,40,0.06)] sm:p-8">
                <div className="mb-6 text-center">
                  <h3 className="font-serif text-2xl text-ink">South Florida Client Referral Desk</h3>
                  <p className="mx-auto mt-2 max-w-lg font-sans text-sm leading-relaxed text-ink-muted">
                    Register your professional profile or submit an authorized buyer or seller referral. Written agreement executed prior to client contact.
                  </p>
                </div>
                <ReferralIntakeForm />
                <div className="mt-6 space-y-2 border-t border-stone-rule pt-4">
                  <div className="flex items-center gap-2 font-sans text-sm font-medium text-ink">
                    <BadgeCheck size={15} className="text-bronze" />
                    Licensed Professionals Only · Formal Written Agreements · Equal Housing Opportunity
                  </div>
                  <p className="font-sans text-xs leading-relaxed text-ink-muted">
                    Referral fee compensation is subject to a written referral agreement executed prior to client engagement. Florida real estate brokerage services are provided through United Realty Group.
                  </p>
                </div>
              </div>
            </div>

            <div className={activeTab === "listing" ? "block" : "hidden"}>
              <div className="rounded-lg border border-stone-rule bg-alabaster p-4 shadow-[0_18px_44px_rgba(18,27,40,0.06)] sm:p-8">
                <div className="mb-6 text-center">
                  <h3 className="font-serif text-2xl text-ink">Miami Desk · Listing &amp; Agency Inquiry</h3>
                  <p className="mx-auto mt-2 max-w-lg font-sans text-sm leading-relaxed text-ink-muted">
                    Submit a property, portfolio, or agency profile for South Florida exposure review.
                  </p>
                </div>
                <AgencyPartnerForm />
                <div className="mt-6 space-y-2 border-t border-stone-rule pt-4">
                  <div className="flex items-center gap-2 font-sans text-sm font-medium text-ink">
                    <BadgeCheck size={15} className="text-bronze" />
                    Confidential · No Obligation · Professional Review · Equal Housing Opportunity
                  </div>
                  <p className="font-sans text-xs leading-relaxed text-ink-muted">
                    Exposure, marketing, and referral coordination do not guarantee a buyer, offer, sale, or closing. All collaborations are subject to professional review, brokerage compliance, MLS/platform rules, and written agreement.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Broker Communication Bar */}
            <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-lg border border-stone-rule bg-alabaster p-6 md:flex-row md:items-center md:p-8">
              <div>
                <h3 className="font-serif text-2xl text-ink">Prefer to speak directly?</h3>
                <p className="mt-1.5 editorial-body">
                  For agency directors, brokerages, and developer sales teams exploring ongoing collaboration. Bilingual English / Spanish.
                </p>
              </div>
              <a
                href={CONTACT.whatsappBroker}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn-primary shrink-0"
              >
                <MessageSquare size={16} />
                WhatsApp Carlos
              </a>
            </div>
          </div>
        </section>

        {/* ── SECTION 5: Sunlit Career Track Switcher & Agent FAQ ─── */}
        <section className="border-t border-stone-rule bg-limestone py-16 md:py-24" id="join-urg">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="editorial-section-title">
                  Join a desk that already moves business
                </h2>
              </div>

              <div className="editorial-tab-rail" role="tablist" aria-label="Agent career tracks">
                {[
                  { id: "new", label: "New to real estate" },
                  { id: "experienced", label: "Experienced producer" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={careerTrack === tab.id}
                    onClick={() => setCareerTrack(tab.id as "new" | "experienced")}
                    className="editorial-tab"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-14 grid gap-8 overflow-hidden rounded-lg border border-stone-rule bg-alabaster p-6 shadow-[0_18px_44px_rgba(18,27,40,0.06)] md:grid-cols-12 md:p-8">
              <div className="md:col-span-6">
                <div className="aspect-[16/10] overflow-hidden rounded-md border border-stone-rule">
                  <img
                    src="/images/urg-corporate-hq-aerial.jpg"
                    alt="United Realty Group Plantation corporate headquarters"
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 editorial-meta">
                  United Realty Group Corporate Headquarters · 1200 S. Pine Island Rd, Suite 600, Plantation · {CONTACT.stats.urgAgents} agents · {CONTACT.stats.urgOfficeNetwork}
                </p>
              </div>

              <div className="flex flex-col justify-between md:col-span-6">
                <div>
                  <h3 className="font-serif text-2xl text-ink">
                    {careerTrack === "new"
                      ? "Start your career with a 25-year mentor."
                      : "Bring your book. Gain a bilateral desk."}
                  </h3>
                  <p className="mt-3 editorial-body">
                    {careerTrack === "new"
                      ? "Learn MLS pricing, listing preparation, and international buyer-agent coordination alongside an active producer."
                      : "Keep your independence while plugging into United Realty Group's 19 Florida office locations and the 93,000-member association ecosystem."}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-stone-rule pt-5">
                    {[
                      "Direct mentorship from an active 25-year producer",
                      "Bilingual English / Spanish international niche",
                      "93,000-member association and 200+ global portals",
                      `${CONTACT.stats.urgAgents} agents · ${CONTACT.stats.urgOfficeNetwork}`,
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5 font-sans text-sm text-ink">
                        <BadgeCheck size={16} className="mt-0.5 shrink-0 text-bronze" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-rule pt-5">
                  <a
                    href={WA_CAREERS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-btn-primary"
                  >
                    <UserPlus size={16} />
                    Ask About Joining URG
                  </a>
                  <a
                    href="/la-comision-secreta"
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-bronze underline underline-offset-4 hover:text-ink"
                  >
                    <BookOpen size={15} />
                    Preview career guide book →
                  </a>
                </div>
              </div>
            </div>

            {/* Visible FAQ Section */}
            <div className="border-t border-stone-rule pt-14">
              <div className="mb-8 text-center">
                <h2 className="editorial-section-title">
                  Questions for real estate professionals
                </h2>
              </div>
              <div className="mx-auto max-w-3xl rounded-md border border-stone-rule bg-alabaster px-6 py-2 md:px-10">
                <FaqAccordion faqs={AGENTS_FAQS} tone="light" defaultOpen={0} />
              </div>
            </div>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
