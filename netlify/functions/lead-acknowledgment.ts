import type { Handler, HandlerEvent } from "@netlify/functions";
import { isForbiddenOrigin, rateLimit } from "./_shared/requestGuard";
import { assessLeadSpam } from "./_shared/leadSpam";

// Auto-reply acknowledgment via Resend.
// Carlos must set RESEND_API_KEY in Netlify environment variables.
// FROM address must be a verified domain sender in Resend (e.g. no-reply@homesprofessional.com).

const RESEND_API_KEY = process.env.RESEND_API_KEY ?? "";
const FROM_ADDRESS = process.env.RESEND_FROM ?? "Carlos Uzcategui <no-reply@homesprofessional.com>";
const CARLOS_EMAIL = "contact@carlosre.com";
const WHATSAPP_US = "+1 954-865-6622";
const WHATSAPP_LINK = "https://wa.me/19548656622";
// Spain-desk leads convert on the +34 line — routing them to the US number
// adds an international call barrier at the exact moment they are warmest.
const WHATSAPP_ES = "+34 646 85 30 78";
const SITE = "https://homesprofessional.com";

// Lead-magnet downloads (exit-intent modal + free-resources strip) submit the
// "lead-magnet-download" form with a `guide` value. We map it to the actual PDF
// so the capture is delivered by email — the lead keeps the guide even if they
// never click the on-page download, and gets a branded, down-funnel touch.
function resolveGuide(guide: string): { title: string; path: string } {
  const g = (guide || "").toLowerCase();
  if (g.includes("buyer")) {
    return { title: "Miami Buyer Brief Q3 2026", path: "/miami-buyer-brief-q3-2026.pdf" };
  }
  if (g.includes("spain") || g.includes("activation")) {
    return { title: "Activating Spanish Inventory in the Miami MLS", path: "/spain-mls-activation-methodology-brief.pdf" };
  }
  return { title: "South Florida Seller's Net Sheet 2026", path: "/south-florida-sellers-net-sheet-2026.pdf" };
}

function buildLeadMagnetEmail(guide: string, name: string, useSpanish: boolean): { subject: string; html: string } {
  const { title, path } = resolveGuide(guide);
  const url = `${SITE}${path}`;
  const isBuyer = path.includes("buyer");
  const P = `font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.7; color: rgba(11,30,63,0.7);`;
  const nextHref = isBuyer ? `${SITE}/buy` : `${SITE}/home-value`;

  const bodyEN = `
        <h1 style="font-size: 24px; font-weight: 400; line-height: 1.2; margin: 0 0 16px;">Your guide is ready to download.</h1>
        <p style="${P}">Dear ${name || "there"},<br><br>
          Thank you for requesting the <strong>${title}</strong>. You can download it here:</p>
        <p style="${P}">
          <a href="${url}" style="display:inline-block;background:#B08D57;color:#0B1E3F;text-decoration:none;padding:12px 22px;font-family:monospace;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;">Download the guide →</a>
        </p>
        <p style="${P}">${isBuyer
          ? `When you're ready to act on it, the next step is a tailored buyer brief for your specific search — <a href="${nextHref}" style="color:#B08D57;">start here</a>.`
          : `When you'd like numbers specific to your property rather than general ranges, a free, no-obligation valuation is the natural next step — <a href="${nextHref}" style="color:#B08D57;">request yours here</a>.`}</p>
        <p style="${P}">Questions in the meantime? Reply to this email or WhatsApp me at <a href="${WHATSAPP_LINK}" style="color:#B08D57;">${WHATSAPP_US}</a>.</p>`;

  const bodyES = `
        <h1 style="font-size: 24px; font-weight: 400; line-height: 1.2; margin: 0 0 16px;">Su guía está lista para descargar.</h1>
        <p style="${P}">Estimado/a ${name || "cliente"},<br><br>
          Gracias por solicitar el <strong>${title}</strong> (documento en inglés). Puede descargarlo aquí:</p>
        <p style="${P}">
          <a href="${url}" style="display:inline-block;background:#B08D57;color:#0B1E3F;text-decoration:none;padding:12px 22px;font-family:monospace;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;">Descargar la guía →</a>
        </p>
        <p style="${P}">${isBuyer
          ? `Cuando quiera actuar, el siguiente paso es un informe de comprador adaptado a su búsqueda — <a href="${nextHref}" style="color:#B08D57;">comience aquí</a>.`
          : `Cuando quiera números específicos de su propiedad y no rangos generales, una valoración gratuita y sin compromiso es el siguiente paso natural — <a href="${nextHref}" style="color:#B08D57;">solicítela aquí</a>.`}</p>
        <p style="${P}">¿Preguntas mientras tanto? Responda a este correo o escríbame por WhatsApp al <a href="${WHATSAPP_LINK}" style="color:#B08D57;">${WHATSAPP_US}</a>.</p>`;

  return {
    subject: useSpanish ? `Su guía: ${title}` : `Your guide: ${title}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #0B1E3F;">
        <div style="border-bottom: 2px solid #B08D57; padding-bottom: 16px; margin-bottom: 24px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: #B08D57; margin: 0;">HomesProfessional.com</p>
        </div>
        ${useSpanish ? bodyES : bodyEN}
        <div style="border-top: 1px solid #e8e3da; margin-top: 32px; padding-top: 16px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(11,30,63,0.35); margin: 0;">
            Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity
          </p>
          <p style="font-family: monospace; font-size: 8px; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(11,30,63,0.25); margin: 6px 0 0;">
            15951 SW 41st St, Suite 700, Weston, FL 33331 · ${WHATSAPP_US} · ${CARLOS_EMAIL}
          </p>
        </div>
      </div>
    `,
  };
}

// Global Desk listing-request acknowledgment (§8). No prices, no commitments.
// Language is chosen explicitly on the page (Spanish default), passed as `language`.
function buildGlobalDeskEmail(useSpanish: boolean): { subject: string; html: string } {
  const P = `font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.7; color: rgba(11,30,63,0.72);`;
  const subject = useSpanish
    ? "Su solicitud de listado — recibida para revisión"
    : "Your listing request — received for review";
  const bodyES = `
        <h1 style="font-size: 22px; font-weight: 400; line-height: 1.25; margin: 0 0 16px;">Su solicitud de listado ha sido recibida para revisión.</h1>
        <p style="${P}">Gracias. Su solicitud de listado ha sido recibida para revisión de colocación en la sección internacional del Miami MLS.</p>
        <p style="${P}">Tras la revisión, recibirá una propuesta de cooperación y colocación a medida. La cooperación de referidos se formaliza operación por operación mediante los formularios de Miami and South Florida REALTORS®, vía United Realty Group. Todos los términos comerciales se tratan de forma privada.</p>
        <p style="${P}">Carlos Uzcategui<br>
          REALTOR® · Asociado de ventas inmobiliarias con licencia en Florida SL705771 · United Realty Group<br>
          WhatsApp España +34 646 85 30 78 · EE. UU. +1 954-865-6622<br>
          <a href="mailto:${CARLOS_EMAIL}" style="color:#B08D57;">${CARLOS_EMAIL}</a><br>
          Equal Housing Opportunity</p>`;
  const bodyEN = `
        <h1 style="font-size: 22px; font-weight: 400; line-height: 1.25; margin: 0 0 16px;">Your listing request has been received for review.</h1>
        <p style="${P}">Thank you. Your listing request has been received for placement review in the international listings section of the Miami MLS.</p>
        <p style="${P}">After review, you will receive a tailored cooperation and placement proposal. Referral cooperation is formalized transaction by transaction on Miami REALTORS® Association forms, via United Realty Group. All commercial terms are handled privately.</p>
        <p style="${P}">Carlos Uzcategui<br>
          Florida licensed real estate sales associate SL705771 · United Realty Group<br>
          WhatsApp Spain +34 646 85 30 78 · USA +1 954-865-6622<br>
          <a href="mailto:${CARLOS_EMAIL}" style="color:#B08D57;">${CARLOS_EMAIL}</a><br>
          Equal Housing Opportunity</p>`;
  return {
    subject,
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #0B1E3F;">
        <div style="border-bottom: 2px solid #B08D57; padding-bottom: 16px; margin-bottom: 24px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: #B08D57; margin: 0;">Global Desk · HomesProfessional.com</p>
        </div>
        ${useSpanish ? bodyES : bodyEN}
        <div style="border-top: 1px solid #e8e3da; margin-top: 32px; padding-top: 16px;">
          <p style="font-family: monospace; font-size: 8px; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(11,30,63,0.25); margin: 0;">
            15951 SW 41st St, Suite 700, Weston, FL 33331 · ${WHATSAPP_US} · ${CARLOS_EMAIL}
          </p>
        </div>
      </div>
    `,
  };
}

// Cooperation Register: confirms the entry and restates, in the registrant's
// language, the terms the form recorded (free, no listing agreement, standing
// referral payment paid broker to broker, written confirmation before any introduction).
function buildCooperationRegisterEmail(useSpanish: boolean): { subject: string; html: string } {
  const P = `font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.7; color: rgba(11,30,63,0.72);`;
  const subject = useSpanish
    ? "Su inmueble consta en el Registro Global de Cooperación entre Agentes Inmobiliarios"
    : "Your property is on the Global Real Estate Agent Cooperation Registry";
  const bodyES = `
        <h1 style="font-size: 22px; font-weight: 400; line-height: 1.25; margin: 0 0 16px;">Su inmueble consta en el Registro Global de Cooperación entre Agentes Inmobiliarios.</h1>
        <p style="${P}">Gracias. Revisamos cada ficha para comprobar que está completa y que existe autorización. Cuando un agente o un comprador de Florida encaje con su inmueble, la presentación y el pago de referido se confirmarán por escrito entre agencias antes de presentar a ningún cliente.</p>
        <p style="${P}">Condiciones que ha aceptado: el registro es gratuito y no crea un contrato de encargo ni una exclusiva. Su oferta de pago de referido se abona entre agencias, contra factura, al cierre de la venta, y solo a una agencia con licencia. Es un pago de referido porque un agente de Florida no puede actuar como agente del comprador en España ni en otro país. El registro no incorpora el inmueble al MLS de Miami ni garantiza exposición, consultas ni venta. Puede actualizarlo o retirarlo en cualquier momento escribiendo a <a href="mailto:${CARLOS_EMAIL}" style="color:#B08D57;">${CARLOS_EMAIL}</a>.</p>
        <p style="${P}"><strong>Paso siguiente opcional: acceso de pago al ecosistema de listados del MLS de Miami REALTORS®.</strong> Si además desea el alta en el MLS de Miami a través de United Realty Group, cuando el inmueble es elegible, con una página de aterrizaje con IA por inmueble y seguimiento con agentes del sur de Florida: mínimo tres inmuebles durante tres meses. 200 EUR por inmueble de activación, que incluye el primer mes en el MLS de Miami, y 100 EUR por inmueble por cada mes adicional, es decir, 1.200 EUR en total por tres inmuebles durante tres meses. Después es renovable mes a mes, a 100 EUR por inmueble, hasta un año. El alta requiere aprobación. Para consultarlo, responda a este correo o escriba por WhatsApp.</p>
        <p style="${P}">Carlos Uzcategui<br>
          Asociado de ventas inmobiliarias con licencia en Florida SL705771 · United Realty Group<br>
          WhatsApp España +34 646 85 30 78 · EE. UU. +1 954-865-6622<br>
          Equal Housing Opportunity</p>`;
  const bodyEN = `
        <h1 style="font-size: 22px; font-weight: 400; line-height: 1.25; margin: 0 0 16px;">Your property is on the Global Real Estate Agent Cooperation Registry.</h1>
        <p style="${P}">Thank you. We review each entry for completeness and authority. When a Florida agent or buyer fits your property, the introduction and the referral payment will be confirmed in writing between brokerages before any client is presented.</p>
        <p style="${P}">Terms you accepted: registration is free and creates no listing agreement or exclusive. Your referral payment offer is paid broker to broker, by invoice, at completion of the sale, and only to a licensed brokerage. It is a referral payment because a Florida agent cannot act as buyer's agent in Spain or elsewhere abroad. Registration does not place the property on the Miami MLS and does not guarantee exposure, enquiries or a sale. You can update or withdraw it at any time by writing to <a href="mailto:${CARLOS_EMAIL}" style="color:#B08D57;">${CARLOS_EMAIL}</a>.</p>
        <p style="${P}"><strong>Optional next step: paid access to the Miami REALTORS® MLS listing ecosystem.</strong> If you would also like Miami MLS placement through United Realty Group, where the property is eligible, with an AI landing page per property and follow-up with South Florida agents: a minimum of three listings for three months. EUR 200 per listing to activate, including the first month on the Miami MLS, then EUR 100 per listing for each further month, so EUR 1,200 in total for three listings over three months. After that it renews monthly, at EUR 100 per listing, for up to a year. Placement requires approval. To ask about it, reply to this email or write on WhatsApp.</p>
        <p style="${P}">Carlos Uzcategui<br>
          Florida licensed real estate sales associate SL705771 · United Realty Group<br>
          WhatsApp Spain +34 646 85 30 78 · USA +1 954-865-6622<br>
          Equal Housing Opportunity</p>`;
  return {
    subject,
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #0B1E3F;">
        <div style="border-bottom: 2px solid #B08D57; padding-bottom: 16px; margin-bottom: 24px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: #B08D57; margin: 0;">Miami Global Desk · HomesProfessional.com</p>
        </div>
        ${useSpanish ? bodyES : bodyEN}
        <div style="border-top: 1px solid #e8e3da; margin-top: 32px; padding-top: 16px;">
          <p style="font-family: monospace; font-size: 8px; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(11,30,63,0.25); margin: 0;">
            15951 SW 41st St, Suite 700, Weston, FL 33331 · ${WHATSAPP_US} · ${CARLOS_EMAIL}
          </p>
        </div>
      </div>
    `,
  };
}

const SPANISH_COUNTRIES = new Set([
  "spain", "venezuela", "colombia", "argentina", "mexico", "peru", "chile",
  "ecuador", "panama", "dominican republic", "cuba", "bolivia", "uruguay",
  "paraguay", "costa rica", "guatemala",
]);

function isSpanishContext(country: string, name: string): boolean {
  return SPANISH_COUNTRIES.has(country.toLowerCase()) ||
    /[áéíóúüñ¿¡]/i.test(name);
}

function buildEmailEN(formName: string, name: string): { subject: string; html: string } {
  const intro = formName === "seller-hero"
    ? "Your home valuation request has been received. Carlos will prepare your MLS-based valuation personally and follow up with you directly."
    : formName === "seller-intake"
    ? "Your seller strategy review request has been received. Carlos will review your property details personally and follow up with you directly."
    : formName === "buyer-mandate"
    ? "Your Miami buyer brief request has been received. Carlos will prepare a brief tailored to your search parameters and follow up with you directly."
    : formName === "ranch-listing"
    ? "Your ranch review request has been received. Carlos will review your ranch personally and reply with a first read on pricing, the likely buyer profile and how the ranch would be presented."
    : formName === "spain-seller"
    ? "Your Miami Global Listing Desk enquiry has been received. Carlos will review your property personally and reply with a fit assessment — whether it has real traction with Miami-area buyer agents, and which cooperation path would apply. Your local representation in Spain is unaffected."
    : formName === "referral-intake-es"
    ? "Your cross-border referral inquiry has been received. Carlos handles all licensed professional inquiries confidentially and will follow up with you directly."
    : "Your referral inquiry has been received. Carlos handles all licensed professional inquiries confidentially and will follow up with you directly.";

  return {
    subject: formName === "seller-hero"
      ? "Home Valuation Request Confirmed — HomesProfessional.com"
      : formName === "seller-intake"
      ? "Seller Strategy Review Request Confirmed — HomesProfessional.com"
      : formName === "buyer-mandate"
      ? "Miami Buyer Brief Request Confirmed — HomesProfessional.com"
      : formName === "ranch-listing"
      ? "Ranch Review Request Received — Ranch Desk"
      : formName === "spain-seller"
      ? "Enquiry Received — Miami Global Listing Desk"
      : formName === "referral-intake-es"
      ? "Consulta de Colaboración Confirmada — Agent Partner Desk"
      : "Referral Inquiry Confirmed — Agent Partner Desk",
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #0B1E3F;">
        <div style="border-bottom: 2px solid #B08D57; padding-bottom: 16px; margin-bottom: 24px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: #B08D57; margin: 0;">HomesProfessional.com</p>
        </div>
        <h1 style="font-size: 24px; font-weight: 400; line-height: 1.2; margin: 0 0 16px;">${intro.split(".")[0]}.</h1>
        <p style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.7; color: rgba(11,30,63,0.7);">
          Dear ${name || "there"},<br><br>
          ${intro}
        </p>
        <p style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.7; color: rgba(11,30,63,0.7);">
          For immediate questions, WhatsApp Carlos directly at <strong>${WHATSAPP_US}</strong> or reply to this email at <a href="mailto:${CARLOS_EMAIL}" style="color: #B08D57;">${CARLOS_EMAIL}</a>.
        </p>
        <div style="border-top: 1px solid #e8e3da; margin-top: 32px; padding-top: 16px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(11,30,63,0.35); margin: 0;">
            Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity
          </p>
          <p style="font-family: monospace; font-size: 8px; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(11,30,63,0.25); margin: 6px 0 0;">
            Weston, Florida · ${WHATSAPP_US} · ${CARLOS_EMAIL}
          </p>
        </div>
      </div>
    `,
  };
}

function buildEmailES(formName: string, name: string): { subject: string; html: string } {
  // Spain-desk forms reach Carlos on the +34 line. A Spanish-speaking seller in
  // Miami (seller-hero / seller-intake in Spanish) still belongs on the US line.
  const isSpainDesk = formName === "spain-seller" || formName === "global-desk-listing" || formName === "ranch-listing";
  const contactNumber = isSpainDesk ? WHATSAPP_ES : WHATSAPP_US;
  const intro = formName === "seller-hero"
    ? "Su solicitud de valoración de propiedad ha sido recibida. Carlos preparará su valoración basada en el MLS personalmente y le responderá directamente."
    : formName === "seller-intake"
    ? "Su solicitud de revisión de estrategia de venta ha sido recibida. Carlos revisará los detalles de su propiedad personalmente y le responderá directamente."
    : formName === "buyer-mandate"
    ? "Su solicitud de informe de comprador en Miami ha sido recibida. Carlos preparará un informe adaptado a sus parámetros de búsqueda y le responderá directamente."
    : formName === "ranch-listing"
    ? "Su solicitud de valoración de finca ha sido recibida. Carlos revisará su finca personalmente y le responderá con una primera lectura de precio, del perfil de comprador probable y de cómo se presentaría la finca."
    : formName === "spain-seller"
    ? "Su consulta al Miami Global Listing Desk ha sido recibida. Carlos revisará su propiedad personalmente y le responderá con una valoración de encaje — si tiene recorrido con agentes compradores del área de Miami y qué vía de cooperación correspondería. Su representación local en España no se ve afectada."
    : formName === "referral-intake-es"
    ? "Su consulta de colaboración ha sido recibida. Carlos gestiona todas las consultas de profesionales licenciados de forma confidencial y le responderá directamente. Se firmará un acuerdo de colaboración por escrito antes de cualquier presentación de cliente."
    : "Su consulta de referido ha sido recibida. Carlos gestiona todas las consultas de profesionales licenciados de forma confidencial y le responderá directamente.";

  return {
    subject: formName === "seller-hero"
      ? "Solicitud de Valoración Confirmada — HomesProfessional.com"
      : formName === "seller-intake"
      ? "Solicitud de Revisión de Estrategia Confirmada — HomesProfessional.com"
      : formName === "buyer-mandate"
      ? "Solicitud de Informe de Comprador Confirmada — HomesProfessional.com"
      : formName === "ranch-listing"
      ? "Solicitud de Valoración de Finca Recibida — Ranch Desk"
      : formName === "spain-seller"
      ? "Consulta Recibida — Miami Global Listing Desk"
      : formName === "referral-intake-es"
      ? "Consulta de Colaboración Confirmada — HomesProfessional.com"
      : "Consulta de Referido Confirmada — Agent Partner Desk",
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #0B1E3F;">
        <div style="border-bottom: 2px solid #B08D57; padding-bottom: 16px; margin-bottom: 24px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: #B08D57; margin: 0;">HomesProfessional.com</p>
        </div>
        <h1 style="font-size: 24px; font-weight: 400; line-height: 1.2; margin: 0 0 16px;">${intro.split(".")[0]}.</h1>
        <p style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.7; color: rgba(11,30,63,0.7);">
          Estimado/a ${name || "cliente"},<br><br>
          ${intro}
        </p>
        <p style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.7; color: rgba(11,30,63,0.7);">
          Para preguntas inmediatas, comuníquese con Carlos por WhatsApp al <strong>${contactNumber}</strong> o responda a este correo en <a href="mailto:${CARLOS_EMAIL}" style="color: #B08D57;">${CARLOS_EMAIL}</a>.
        </p>
        <div style="border-top: 1px solid #e8e3da; margin-top: 32px; padding-top: 16px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(11,30,63,0.35); margin: 0;">
            Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity
          </p>
          <p style="font-family: monospace; font-size: 8px; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(11,30,63,0.25); margin: 6px 0 0;">
            Weston, Florida · ${WHATSAPP_US} · ${CARLOS_EMAIL}
          </p>
        </div>
      </div>
    `,
  };
}

// GILMAR Spain Desk buyers use the standard buyer-mandate form; the Miami buyer
// brief copy does not apply to them. Local viewings and negotiation in Spain are
// handled by GILMAR's Spanish teams; Carlos operates under his Florida license only.
function buildGilmarBuyerEmail(es: boolean, name: string): { subject: string; html: string } {
  const P = "font-family: Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.7; color: rgba(11,30,63,0.7);";
  const headline = es ? "Solicitud de acceso al catálogo GILMAR España recibida." : "Your GILMAR Spain portfolio access request has been received.";
  const body = es
    ? "Nuestro equipo revisará su zona, tipo de activo y presupuesto, y coordinará el acceso guiado a la cartera de GILMAR en España. Las visitas, la negociación local y la cualificación en España las gestionan los equipos locales de GILMAR."
    : "Our team will review your target region, asset type and budget, and coordinate guided access to GILMAR’s Spain portfolio. Viewings, local negotiation and qualification in Spain are handled by GILMAR’s local Spanish teams.";
  return {
    subject: es ? "Acceso al Catálogo GILMAR España — Solicitud Confirmada" : "GILMAR Spain Portfolio Access — Request Confirmed",
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #0B1E3F;">
        <div style="border-bottom: 2px solid #B08D57; padding-bottom: 16px; margin-bottom: 24px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: #B08D57; margin: 0;">HomesProfessional.com · GILMAR Spain Desk</p>
        </div>
        <h1 style="font-size: 24px; font-weight: 400; line-height: 1.2; margin: 0 0 16px;">${headline}</h1>
        <p style="${P}">${es ? `Estimado/a ${name || "cliente"},` : `Dear ${name || "there"},`}<br><br>${body}</p>
        <p style="${P}">${es
          ? `Para preguntas inmediatas, escriba a Carlos por WhatsApp al <strong>${WHATSAPP_ES}</strong> o responda a este correo en <a href="mailto:${CARLOS_EMAIL}" style="color: #B08D57;">${CARLOS_EMAIL}</a>.`
          : `For immediate questions, WhatsApp Carlos at <strong>${WHATSAPP_ES}</strong> or reply to this email at <a href="mailto:${CARLOS_EMAIL}" style="color: #B08D57;">${CARLOS_EMAIL}</a>.`}</p>
        <div style="border-top: 1px solid #e8e3da; margin-top: 32px; padding-top: 16px;">
          <p style="font-family: monospace; font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(11,30,63,0.35); margin: 0;">
            Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity
          </p>
        </div>
      </div>
    `,
  };
}

export const handler: Handler = async (event: HandlerEvent) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  // This endpoint emails whatever address it is given, so it is the piece a
  // bot can turn against third parties. Lock it to the site's own origin,
  // throttle it, and never auto-reply to a lead the spam model would hold.
  if (isForbiddenOrigin(event)) {
    return { statusCode: 403, body: JSON.stringify({ error: "Forbidden origin." }) };
  }
  if (rateLimit(event, "lead-acknowledgment", 3, 10 * 60_000) !== null) {
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: "rate_limited" }) };
  }

  let body: { formName?: string; name?: string; email?: string; phone?: string; propertyAddress?: string; botField?: string; formRenderedAt?: string; country?: string; brokerage?: string; guide?: string; language?: string; desk?: string };
  try {
    body = JSON.parse(event.body ?? "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  const { formName = "", name = "", email = "", country = "", guide = "", language = "", desk = "" } = body;
  // These consultations receive a personal reply. Older loaded pages may still call this endpoint.
  if (formName === "seller-hero" || formName === "seller-intake" || formName === "seller-consultation") {
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: "personal_follow_up" }) };
  }
  if (!RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not set — acknowledgment email skipped");
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: "no_key" }) };
  }
  const gilmarBuyer = formName === "buyer-mandate" && desk === "gilmar-spain";

  const spam = assessLeadSpam({
    name, email, phone: body.phone || "", propertyAddress: body.propertyAddress || "",
    botField: body.botField || "", formRenderedAt: body.formRenderedAt || "",
    userAgent: event.headers["user-agent"] || "",
  });
  if (spam.verdict !== "ok") {
    console.log("lead-acknowledgment: auto-reply withheld", { formName, reasons: spam.reasons });
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: "screened" }) };
  }

  if (!email || !email.includes("@")) {
    // No valid email — skip silently (referral form doesn't always have one)
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: "no_email" }) };
  }

  // Global Desk uses an explicit on-page language choice; everything else
  // infers Spanish from country/name context.
  const useSpanish =
    // Both Global Desk forms carry an explicit on-page language choice —
    // trust it rather than guessing from name/country heuristics.
    formName === "global-desk-listing" || formName === "cooperation-register" || formName === "spain-seller" || formName === "ranch-listing" || gilmarBuyer
      ? language === "es"
      : isSpanishContext(country, name);
  const privateMatch = desk === "private-match" && ["global-desk-listing", "referral-intake", "referral-intake-es"].includes(formName);
  const { subject, html } = privateMatch
    ? {
        subject: language === "es" ? "Miami Global Desk · Solicitud privada recibida" : "Miami Global Desk · Private request received",
        html: language === "es"
          ? "<p>Carlos Uzcategui revisará su solicitud y le escribirá sobre los próximos pasos. No se ha aprobado ninguna presentación, publicación ni campaña.</p><p>Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.</p>"
          : "<p>Carlos Uzcategui will review your request and email you about next steps. No introduction, listing or campaign has been approved.</p><p>Florida Licensed Realtor® SL705771 · United Realty Group · Equal Housing Opportunity.</p>",
      }
    : gilmarBuyer
    ? buildGilmarBuyerEmail(useSpanish, name)
    : formName === "global-desk-listing"
    ? buildGlobalDeskEmail(useSpanish)
    : formName === "cooperation-register"
    ? buildCooperationRegisterEmail(useSpanish)
    : formName === "lead-magnet-download"
    ? buildLeadMagnetEmail(guide, name, useSpanish)
    : useSpanish
    ? buildEmailES(formName, name)
    : buildEmailEN(formName, name);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [email],
        reply_to: CARLOS_EMAIL,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("Resend error:", res.status, text);
      return { statusCode: 500, body: JSON.stringify({ error: "email_failed" }) };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true }),
    };
  } catch {
    return { statusCode: 500, body: JSON.stringify({ error: "network_error" }) };
  }
};
