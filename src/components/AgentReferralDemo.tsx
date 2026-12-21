import { ArrowRight, CheckCircle2, Eye, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { PORTAL_AGENT_HASH } from "./portal/PortalBrowser";
import { pushEvent } from "../lib/analytics";
import "./agent-referral-demo.css";

type Lang = "en" | "es";
type ViewMode = "agent" | "unbranded";

const COPY = {
  en: {
    kicker: "Florida Agent Discovery & Referral Workflow",
    headingLead: "Discover one authorized residence. Share unbranded.",
    headingAccent: "Protect your buyer.",
    sub: "Test how an international listing looks to a Florida agent, toggle the unbranded client sheet safe to send your buyer, and review every step after introduction.",
    agentTab: "Agent View (Fee & Partner)",
    unbrandedTab: "Unbranded Client Sheet",
    badgeAgent: "Authorized Partner · GILMAR Spain",
    badgeUnbranded: "Unbranded Client Sheet · Safe to Share",
    caption: "Project rendering · Not unit-specific · Confirm availability in writing",
    location: "Selwo · Estepona · Costa del Sol, Spain",
    name: "Balcón del Mediterráneo",
    priceEur: "€1,442,000 + VAT",
    priceUsd: "Approx. $1,593,700 USD",
    specs: [
      { value: "3 En-Suite", label: "+ Guest WC" },
      { value: "205.09 m²", label: "2,208 sq ft built" },
      { value: "27.55 m²", label: "297 sq ft terrace" },
    ],
    agentNoticeTitle: "Florida Agent Protection:",
    agentNoticeBody:
      "Negotiated referral fee varies by asset class and service level, confirmed in writing by GILMAR Spain before client introduction, and paid via United Realty Group to your Florida brokerage after closing.",
    unbrandedNoticeTitle: "Unbranded Client Preview Active:",
    unbrandedNoticeBody:
      "Brokerage fee terms, Carlos Uzcategui's contact details, and Spanish partner phone numbers are removed. Safe to share with your buyer—all inquiries return to you.",
    toggleToUnbranded: "Preview Unbranded Sheet",
    toggleToAgent: "Back to Agent View",
    fullCollectionLabel: "Explore Full Spain Collection",
    fullCollectionHref: "/gilmar-spain",
    disclosure:
      "Authorized example from existing GILMAR Spain cooperation (/gilmar-spain). Exact block, staircase, unit code, floorplan, VAT/purchase costs, and availability require written confirmation.",
    handoffEyebrow: "Transparent Post-Introduction Ledger",
    handoffTitle: "What happens after you introduce a buyer",
    handoffSub: "Four documented milestones—no direct contact with your buyer before written terms are signed.",
    steps: [
      {
        num: "Step 01 · Pre-Introduction",
        owner: "You Control Identity",
        title: "Send anonymous buyer criteria—or register with consent",
        body: "Start without naming your client to confirm live availability, unit pricing, and tax treatment (IVA or IGIC). Share client identity only after written authorization.",
      },
      {
        num: "Step 02 · Before Any Contact",
        owner: "Written Agreement",
        title: "Written brokerage-to-brokerage referral terms via URG",
        body: "Carlos Uzcategui (FL SL705771) prepares a written referral agreement through United Realty Group confirming the negotiated fee and your brokerage's client protection before introducing the Spanish partner.",
      },
      {
        num: "Step 03 · Discovery & Showings",
        owner: "You Stay Copied",
        title: "Local partner coordinates tours while you stay updated",
        body: "The originating Spanish agency or developer (such as GILMAR Spain) handles local showings, Spanish legal and notary coordination, and negotiation in Spain while copying you on progress.",
      },
      {
        num: "Step 04 · Deed & Disbursement",
        owner: "URG → Your Brokerage",
        title: "Closing in Spain & Florida brokerage disbursement",
        body: "If the transaction closes, agreed compensation is remitted to United Realty Group and disbursed brokerage-to-brokerage to your Florida firm under the signed written agreement. Payment is contingent on closing.",
      },
    ],
    ruleTitle: "Jurisdiction & Mandate Rule:",
    ruleBody:
      "Carlos Uzcategui is licensed exclusively in Florida (sales associate SL705771). Local Spanish showings and closings are always handled by the licensed or authorized local Spanish team.",
    handoffCta: "Start Anonymous Check or Register Buyer",
  },
  es: {
    kicker: "Flujo para Agentes de Florida y Referidos",
    headingLead: "Explore una vivienda autorizada. Comparta sin marca.",
    headingAccent: "Proteja a su comprador.",
    sub: "Pruebe cómo ve un agente de Florida un inmueble internacional, active la ficha sin marca lista para enviar a su cliente y revise cada paso tras la presentación.",
    agentTab: "Vista Agente (Honorarios y Socio)",
    unbrandedTab: "Ficha Sin Marca para Cliente",
    badgeAgent: "Socio Autorizado · GILMAR España",
    badgeUnbranded: "Ficha Sin Marca · Apta para Compartir",
    caption: "Render del proyecto · No específico de unidad · Confirmar disponibilidad por escrito",
    location: "Selwo · Estepona · Costa del Sol, España",
    name: "Balcón del Mediterráneo",
    priceEur: "1.442.000 € + IVA",
    priceUsd: "Aprox. $1,593,700 USD",
    specs: [
      { value: "3 En Suite", label: "+ Aseo cortesía" },
      { value: "205,09 m²", label: "2.208 sq ft const." },
      { value: "27,55 m²", label: "297 sq ft terraza" },
    ],
    agentNoticeTitle: "Protección para el Agente de Florida:",
    agentNoticeBody:
      "El honorario de referencia negociado varía según el tipo de activo y nivel de servicio, se confirma por escrito con GILMAR España antes de presentar al cliente y se abona vía United Realty Group a su correduría tras el cierre.",
    unbrandedNoticeTitle: "Vista Sin Marca Activa:",
    unbrandedNoticeBody:
      "Se ocultan los términos de honorarios, los datos de contacto de Carlos Uzcategui y los teléfonos del socio en España. Puede enviarla a su comprador sabiendo que toda consulta vuelve a usted.",
    toggleToUnbranded: "Ver Ficha Sin Marca",
    toggleToAgent: "Volver a Vista Agente",
    fullCollectionLabel: "Ver Colección en España",
    fullCollectionHref: "/gilmar-spain?lang=es",
    disclosure:
      "Ejemplo autorizado de colaboración vigente con GILMAR España (/gilmar-spain). Bloque exacto, código de unidad, plano, impuestos y disponibilidad requieren confirmación por escrito.",
    handoffEyebrow: "Registro Transparente Post-Introducción",
    handoffTitle: "Qué ocurre después de presentar un comprador",
    handoffSub: "Cuatro hitos documentados—sin contacto directo con su comprador antes de firmar los términos por escrito.",
    steps: [
      {
        num: "Paso 01 · Pre-Introducción",
        owner: "Usted Controla la Identidad",
        title: "Envíe criterios anónimos o registre con autorización",
        body: "Empiece sin identificar a su cliente para confirmar disponibilidad, precio y fiscalidad (IVA o IGIC). Comparta la identidad solo tras autorización escrita.",
      },
      {
        num: "Paso 02 · Antes de Contactar",
        owner: "Acuerdo por Escrito",
        title: "Acuerdo de referencia correduría a correduría vía URG",
        body: "Carlos Uzcategui (FL SL705771) prepara un acuerdo escrito a través de United Realty Group con los honorarios negociados y la protección de su cliente antes de presentar al socio en España.",
      },
      {
        num: "Paso 03 · Visitas y Seguimiento",
        owner: "Siempre en Copia",
        title: "El socio local coordina visitas mientras usted sigue informado",
        body: "La agencia o promotora española de origen (como GILMAR España) atiende visitas presenciales, coordinación legal/notarial y negociación en España manteniéndole en copia.",
      },
      {
        num: "Paso 04 · Escritura y Pago",
        owner: "URG → Su Correduría",
        title: "Cierre en España y pago a su correduría en Florida",
        body: "Si la compraventa cierra, la compensación acordada se remite a United Realty Group y se abona correduría a correduría a su firma en Florida según el acuerdo firmado. El pago está condicionado al cierre.",
      },
    ],
    ruleTitle: "Regla de Jurisdicción y Mandato:",
    ruleBody:
      "Carlos Uzcategui posee licencia exclusivamente en Florida (sales associate SL705771). Las visitas y escrituras en España las realiza siempre el equipo local autorizado.",
    handoffCta: "Consultar disponibilidad o registrar comprador",
  },
} as const;

export function AgentReferralDemo({
  lang = "en",
  ctaHref = PORTAL_AGENT_HASH,
}: {
  lang?: Lang;
  ctaHref?: string;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("agent");
  const [activeStep, setActiveStep] = useState(0);
  const t = COPY[lang];
  const isUnbranded = viewMode === "unbranded";

  function switchMode(next: ViewMode) {
    setViewMode(next);
    pushEvent("global_desk_cta_click", {
      cta_type: next === "unbranded" ? "preview_unbranded_sheet" : "preview_agent_view",
      cta_location: "agent_referral_demo",
      language: lang,
    });
  }

  return (
    <section
      id="agent-referral-demo"
      data-sticky-cta-guard
      lang={lang}
      aria-labelledby="agent-referral-demo-heading"
      className="ard-section scroll-mt-24"
    >
      <div className="ard-inner">
        <header className="ard-head">
          <p className="ard-kicker">{t.kicker}</p>
          <h2 id="agent-referral-demo-heading" className="ard-title">
            {t.headingLead} <em>{t.headingAccent}</em>
          </h2>
          <p className="ard-sub">{t.sub}</p>
        </header>

        <div className="ard-grid">
          {/* Authorized 1-Property Discovery & Unbranded Client Sheet Toggle */}
          <article className="ard-prop-card">
            <div className="ard-mode-bar" role="tablist" aria-label={t.kicker}>
              <button
                type="button"
                role="tab"
                aria-selected={!isUnbranded}
                className="ard-mode-btn"
                onClick={() => switchMode("agent")}
              >
                {t.agentTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isUnbranded}
                className="ard-mode-btn is-unbranded"
                onClick={() => switchMode("unbranded")}
              >
                {t.unbrandedTab}
              </button>
            </div>

            <div className="ard-img-wrap">
              <img
                src={isUnbranded ? "/images/gilmar/balcon-terrace.jpg" : "/images/gilmar/balcon-residence.jpg"}
                alt={t.name}
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
              />
              <span className={`ard-img-badge${isUnbranded ? " is-unbranded" : ""}`}>
                {isUnbranded ? t.badgeUnbranded : t.badgeAgent}
              </span>
              <span className="ard-img-caption">{t.caption}</span>
            </div>

            <div className="ard-prop-body">
              <p className="ard-prop-loc">{t.location}</p>
              <h3 className="ard-prop-name">{t.name}</h3>

              <div className="ard-price-row">
                <span className="ard-eur">{t.priceEur}</span>
                <span className="ard-usd">{t.priceUsd}</span>
              </div>

              <div className="ard-specs">
                {t.specs.map((spec) => (
                  <div key={spec.value} className="ard-spec">
                    <strong>{spec.value}</strong>
                    <span>{spec.label}</span>
                  </div>
                ))}
              </div>

              {isUnbranded ? (
                <div className="ard-notice is-unbranded" role="status">
                  <CheckCircle2 size={14} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} aria-hidden="true" />
                  <strong>{t.unbrandedNoticeTitle}</strong> {t.unbrandedNoticeBody}
                </div>
              ) : (
                <div className="ard-notice is-agent" role="status">
                  <ShieldCheck size={14} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} aria-hidden="true" />
                  <strong>{t.agentNoticeTitle}</strong> {t.agentNoticeBody}
                </div>
              )}

              <div className="ard-prop-actions">
                <button
                  type="button"
                  className="ard-btn-outline"
                  onClick={() => switchMode(isUnbranded ? "agent" : "unbranded")}
                >
                  <Eye size={14} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} aria-hidden="true" />
                  {isUnbranded ? t.toggleToAgent : t.toggleToUnbranded}
                </button>
                <a
                  href={t.fullCollectionHref}
                  className="ard-btn-link"
                  onClick={() =>
                    pushEvent("global_desk_cta_click", {
                      cta_type: "open_gilmar_collection",
                      cta_location: "agent_referral_demo",
                      language: lang,
                    })
                  }
                >
                  {t.fullCollectionLabel} <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>

              <p className="ard-disclosure">{t.disclosure}</p>
            </div>
          </article>

          {/* 4-Step Post-Introduction Handoff & Fee Protection Ledger */}
          <div className="ard-handoff-card">
            <div className="ard-handoff-head">
              <span className="ard-handoff-eyebrow">{t.handoffEyebrow}</span>
              <h3>{t.handoffTitle}</h3>
              <p>{t.handoffSub}</p>
            </div>

            <div className="ard-steps">
              {t.steps.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  aria-pressed={activeStep === idx}
                  className="ard-step"
                  onClick={() => setActiveStep(idx)}
                >
                  <div className="ard-step-top">
                    <span className="ard-step-num">{step.num}</span>
                    <span className="ard-step-owner">{step.owner}</span>
                  </div>
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </button>
              ))}
            </div>

            <div className="ard-handoff-foot">
              <div className="ard-rule-strip">
                <strong>{t.ruleTitle}</strong> {t.ruleBody}
              </div>
              <a
                href={ctaHref}
                className="ard-handoff-cta"
                onClick={() =>
                  pushEvent("global_desk_cta_click", {
                    cta_type: "start_anonymous_check",
                    cta_location: "agent_referral_demo",
                    language: lang,
                  })
                }
              >
                {t.handoffCta} <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
