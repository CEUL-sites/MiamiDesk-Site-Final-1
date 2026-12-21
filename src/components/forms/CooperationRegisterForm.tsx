import React, { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Send, Upload } from "lucide-react";
import "./registry-portal.css";
import { pushEvent, trackLead } from "../../lib/analytics";
import { submitWithBackup } from "../../lib/leadNotify";
import { usePropertyPhotos } from "../../lib/leadPhotos";
import { PropertyPhotosField } from "./PropertyPhotosField";
import { Invitation } from "./PrivateMatchForm";

// Global Real Estate Agent Cooperation Registry: free registration of one
// property per submission, with the commission offered to the Florida agent
// who brings the buyer (buyer agent commission or referral fee). No call, no
// payment and no signed agreement. The core form asks only for who is
// registering, the property's link, location and price, 1 to 3 photos and the
// commission. Everything else is optional under "More details". The paid Miami
// MLS plan is an optional next step, never part of registering.
// Terms text is versioned so every entry records what it accepted.
type Lang = "en" | "es";

const FORM_NAME = "cooperation-register";
export const COOPERATION_TERMS_VERSION = "CR-2026-12-21";
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // Netlify Forms submission ceiling
/** Reference photos on the registry: at least one, at most three. */
const REGISTER_PHOTOS = 3;

const defaultValidUntil = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
};

const L = {
  en: {
    kicker: "Global Real Estate Agent Cooperation Registry · Miami Global Desk",
    title: "Register a property free",
    intro:
      "Offer your property to South Florida buyer agents and state the commission for the agent who brings the buyer. No call, no payment and no listing agreement. One form per property.",
    whoBlock: "Who is registering",
    name: "Full name",
    role: "Your role",
    roles: [
      ["listing_agent", "Listing agent"],
      ["agency", "Agency or brokerage"],
      ["developer", "Developer or authorized sales team"],
      ["owner", "Owner"],
      ["representative", "Other authorized representative"],
    ],
    company: "Agency or company",
    license: "Licence or registration number",
    licenseHint: "For example a regional agents' register number in Spain.",
    email: "Email",
    phone: "WhatsApp or phone, with country code",
    website: "Website",
    preferredLanguage: "Preferred language",
    languages: [["en", "English"], ["es", "Español"], ["other", "Other"]],
    propertyBlock: "The property",
    listingLink: "Link to the property online",
    listingLinkHint: "Your listing page with photos and details, if it is online.",
    country: "Country",
    regionCity: "Region and city",
    propertyType: "Property type",
    types: [
      ["apartment", "Apartment or penthouse"],
      ["villa", "Villa or house"],
      ["rural", "Rural estate or ranch"],
      ["new_development", "New development unit"],
      ["land", "Land"],
      ["commercial", "Commercial or investment"],
      ["other", "Other"],
    ],
    askingPrice: "Asking price",
    currency: "Currency",
    offerBlock: "Commission offered",
    commissionType: "Type of commission",
    commissionTypes: [
      ["buyer_agent", "Buyer agent commission"],
      ["referral", "Referral fee"],
    ],
    feePercent: "Commission (% of the final sale price)",
    paymentTerms:
      "Paid broker to broker, by invoice, at completion of the sale, and only to a licensed brokerage. Confirmed in writing for this property before any buyer is introduced.",
    moreBlock: "More details (optional)",
    moreHint: "Helps Florida agents match the property faster. You can also send these later.",
    builtArea: "Built area (m²)",
    plotArea: "Plot or land area",
    plotUnit: "Unit",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    description: "Short description",
    descriptionHint: "Up to 600 characters.",
    photosLink: "Shared photo folder link",
    listingStatus: "Listing status",
    statuses: [
      ["exclusive", "Exclusive with me or my agency"],
      ["open", "Open listing"],
      ["owner_direct", "Owner direct"],
    ],
    mandateEnd: "Mandate end date",
    mandateDoc: "Copy of the listing mandate",
    mandateDocHint: "In Spain, the nota de encargo. PDF or image.",
    chooseDoc: "Choose file",
    nDocs: (n: number) => `${n} file(s) selected`,
    feeBasis: "Commission basis",
    bases: [["before_vat", "Before VAT"], ["vat_included", "VAT included"]],
    feePayer: "Who pays the commission",
    payers: [["agency", "The registering agency"], ["owner", "The owner directly"]],
    validUntil: "Offer valid until",
    agentNotes: "Notes for buyer agents",
    agentNotesHint: "Showing rules, keys, preferred buyer profile.",
    nextBlock: "Optional next step",
    mlsPlan:
      "Also send me the paid Miami MLS plan (minimum three properties). Placement through United Realty Group requires eligibility and approval.",
    consentBlock: "Authority and consent",
    authority:
      "I confirm that I own this property, or that its owner has authorized me in writing to market it and to offer the commission stated in this form.",
    termsLabel: "I accept the registration terms.",
    termsToggle: "Read the registration terms",
    privacyLabel: "I have read the privacy notice.",
    privacyToggle: "Read the privacy notice",
    marketing:
      "I would like to receive occasional updates from the Miami Global Desk about Florida buyer demand and cooperation opportunities.",
    select: "Select",
    submit: "Register this property",
    submitting: "Registering...",
    success:
      "Registered. Your property and your commission offer are on file with the Miami Global Desk. Carlos reviews each entry for completeness and authority, and you will receive a copy of the terms you accepted by email.",
    successMls: "The paid Miami MLS plan comes in the same email.",
    addAnother: "Register another property",
    errAuth: "Please confirm your authority and accept the registration terms and privacy notice.",
    errMedia: "Please add at least one photo of the property.",
    errTooLarge: "The documents are larger than 8 MB in total. Please share a folder link instead.",
    errFee: "Please enter a commission between 0.5% and 10%.",
    errTimeout: "Sending is taking too long. Please try again, or write to contact@carlosre.com.",
    errGeneric: "Something went wrong. Please try again, or write to contact@carlosre.com.",
    terms: [
      "Registration is free. It creates no listing agreement and no exclusive, and nothing is owed to HomesProfessional.com, Carlos Uzcategui or United Realty Group for registering.",
      "I make a standing offer to pay the commission stated in this form, as a buyer agent commission or a referral fee as selected, to the licensed brokerage of a Florida agent whose buyer completes the purchase of this property while the offer is valid. It is paid broker to broker, by invoice, at completion of the sale, and only to a licensed brokerage, never to an individual agent.",
      "Before any buyer is introduced, the introduction and the commission are confirmed in writing by email between the brokerages involved. Compensation is specific to this property.",
      "Registration does not place the property on the Miami MLS and does not guarantee exposure, enquiries or a sale. The paid Miami MLS plan is a separate, optional service. Property details may be shared privately with licensed agents and prospective buyers to arrange an introduction. They are not published publicly without my further consent.",
      "I am responsible for the accuracy of the information, for holding the rights to the photos I provide, and for any disclosure the law requires where the property is located. Local representation, showings and negotiation stay with me or my local professional.",
      "I can update or withdraw this registration at any time by writing to contact@carlosre.com. Withdrawal does not affect an introduction already confirmed in writing.",
      "Real estate brokerage services in Florida are provided through United Realty Group. HomesProfessional.com does not imply licensure in any jurisdiction other than the State of Florida.",
    ],
    privacy: [
      "Controller: United Realty Group, 1200 S Pine Island Rd, Suite 600, Plantation, FL 33324, United States. Privacy contact for this register: contact@carlosre.com.",
      "Purpose: keep the register, match properties with Florida agents and buyers, and contact you about your registration.",
      "Legal basis: your request to register (steps before a possible contract) and the legitimate interest in arranging cooperation. Marketing updates only with the separate optional tick box.",
      "Who receives it: licensed Florida agents and prospective buyers, only the property details and your business contact, and only when an introduction is arranged. HubSpot and Google store the data as service providers, including in the United States.",
      "How long: while the registration is active and 24 months after it is withdrawn or expires.",
      "Your rights: access, correction, deletion, restriction, objection and portability, by writing to contact@carlosre.com. You can also complain to the Spanish Data Protection Agency (AEPD) or the authority in your country.",
    ],
  },
  es: {
    kicker: "Registro Global de Cooperación entre Agentes Inmobiliarios · Miami Global Desk",
    title: "Registre su inmueble gratis",
    intro:
      "Ofrezca su inmueble a los agentes del sur de Florida que representan compradores e indique la comisión para el agente que aporte el comprador. Sin llamada, sin pago y sin contrato de encargo. Un formulario por inmueble.",
    whoBlock: "Quién registra",
    name: "Nombre completo",
    role: "Su función",
    roles: [
      ["listing_agent", "Agente captador"],
      ["agency", "Agencia o inmobiliaria"],
      ["developer", "Promotor o equipo de ventas autorizado"],
      ["owner", "Propietario"],
      ["representative", "Otro representante autorizado"],
    ],
    company: "Agencia o empresa",
    license: "Número de licencia o registro",
    licenseHint: "Por ejemplo, el número de un registro autonómico de agentes.",
    email: "Correo electrónico",
    phone: "WhatsApp o teléfono, con prefijo de país",
    website: "Sitio web",
    preferredLanguage: "Idioma preferido",
    languages: [["es", "Español"], ["en", "English"], ["other", "Otro"]],
    propertyBlock: "El inmueble",
    listingLink: "Enlace al inmueble en internet",
    listingLinkHint: "Su anuncio con fotos y detalles, si está publicado.",
    country: "País",
    regionCity: "Región y ciudad",
    propertyType: "Tipo de inmueble",
    types: [
      ["apartment", "Piso o ático"],
      ["villa", "Villa o casa"],
      ["rural", "Finca rústica o rancho"],
      ["new_development", "Unidad de obra nueva"],
      ["land", "Terreno"],
      ["commercial", "Comercial o inversión"],
      ["other", "Otro"],
    ],
    askingPrice: "Precio de venta",
    currency: "Moneda",
    offerBlock: "Comisión ofrecida",
    commissionType: "Tipo de comisión",
    commissionTypes: [
      ["buyer_agent", "Comisión para el agente del comprador"],
      ["referral", "Honorario de referido"],
    ],
    feePercent: "Comisión (% del precio final de venta)",
    paymentTerms:
      "Se paga entre agencias, contra factura, al cierre de la venta y solo a una agencia con licencia. Se confirma por escrito para este inmueble antes de presentar a cualquier comprador.",
    moreBlock: "Más datos (opcional)",
    moreHint: "Ayudan a los agentes de Florida a encontrar el comprador adecuado. También puede enviarlos más adelante.",
    builtArea: "Superficie construida (m²)",
    plotArea: "Superficie de parcela o terreno",
    plotUnit: "Unidad",
    bedrooms: "Dormitorios",
    bathrooms: "Baños",
    description: "Descripción breve",
    descriptionHint: "Hasta 600 caracteres.",
    photosLink: "Enlace a una carpeta de fotos",
    listingStatus: "Situación del encargo",
    statuses: [
      ["exclusive", "En exclusiva conmigo o con mi agencia"],
      ["open", "Encargo abierto"],
      ["owner_direct", "Venta directa del propietario"],
    ],
    mandateEnd: "Fecha de fin del encargo",
    mandateDoc: "Copia de la nota de encargo",
    mandateDocHint: "PDF o imagen.",
    chooseDoc: "Elegir archivo",
    nDocs: (n: number) => `${n} archivo(s) seleccionado(s)`,
    feeBasis: "Base de la comisión",
    bases: [["before_vat", "Antes de IVA"], ["vat_included", "IVA incluido"]],
    feePayer: "Quién paga la comisión",
    payers: [["agency", "La agencia que registra"], ["owner", "El propietario directamente"]],
    validUntil: "Oferta válida hasta",
    agentNotes: "Notas para agentes compradores",
    agentNotesHint: "Normas de visita, llaves, perfil de comprador preferido.",
    nextBlock: "Paso siguiente opcional",
    mlsPlan:
      "Envíenme también el plan de pago para el MLS de Miami (mínimo tres inmuebles). El alta a través de United Realty Group está sujeta a requisitos y aprobación.",
    consentBlock: "Autorización y consentimiento",
    authority:
      "Confirmo que soy propietario de este inmueble, o que su propietario me ha autorizado por escrito a comercializarlo y a ofrecer la comisión indicada en este formulario.",
    termsLabel: "Acepto las condiciones del registro.",
    termsToggle: "Leer las condiciones del registro",
    privacyLabel: "He leído la información sobre protección de datos.",
    privacyToggle: "Leer la información sobre protección de datos",
    marketing:
      "Deseo recibir información periódica del Miami Global Desk sobre la demanda de compradores en Florida y oportunidades de colaboración.",
    select: "Seleccionar",
    submit: "Registrar este inmueble",
    submitting: "Registrando...",
    success:
      "Registrado. Su inmueble y su oferta de comisión constan en el Miami Global Desk. Carlos revisa cada registro para comprobar que está completo y que existe autorización, y recibirá por correo una copia de las condiciones que ha aceptado.",
    successMls: "El plan de pago para el MLS de Miami va en el mismo correo.",
    addAnother: "Registrar otro inmueble",
    errAuth: "Confirme su autorización y acepte las condiciones del registro y la información sobre protección de datos.",
    errMedia: "Añada al menos una fotografía del inmueble.",
    errTooLarge: "Los documentos superan 8 MB en total. Comparta un enlace a una carpeta en su lugar.",
    errFee: "Indique una comisión entre el 0,5 % y el 10 %.",
    errTimeout: "El envío está tardando demasiado. Inténtelo de nuevo o escriba a contact@carlosre.com.",
    errGeneric: "Algo no ha funcionado. Inténtelo de nuevo o escriba a contact@carlosre.com.",
    terms: [
      "El registro es gratuito. No crea un contrato de encargo ni una exclusiva, y no se debe nada a HomesProfessional.com, a Carlos Uzcategui ni a United Realty Group por registrarse.",
      "Realizo una oferta permanente de pagar la comisión indicada en este formulario, como comisión para el agente del comprador o como honorario de referido según lo seleccionado, a la agencia con licencia del agente de Florida cuyo cliente complete la compra de este inmueble mientras la oferta esté vigente. Se paga entre agencias, contra factura, al cierre de la venta, y solo a una agencia con licencia, nunca a un agente a título personal.",
      "Antes de presentar a cualquier comprador, la presentación y la comisión se confirman por escrito, por correo electrónico, entre las agencias que intervengan. La compensación es específica de este inmueble.",
      "El registro no incorpora el inmueble al MLS de Miami y no garantiza exposición, consultas ni una venta. El plan de pago para el MLS de Miami es un servicio aparte y opcional. Los datos del inmueble pueden compartirse de forma privada con agentes con licencia y compradores potenciales para organizar una presentación. No se publican sin mi consentimiento adicional.",
      "Soy responsable de la exactitud de la información, de tener los derechos sobre las fotografías que aporto y de la información que exija la ley del lugar donde se encuentra el inmueble. La representación local, las visitas y la negociación siguen a mi cargo o al de mi profesional local.",
      "Puedo actualizar o retirar este registro en cualquier momento escribiendo a contact@carlosre.com. La retirada no afecta a una presentación ya confirmada por escrito.",
      "Los servicios de intermediación inmobiliaria en Florida se prestan a través de United Realty Group. HomesProfessional.com no implica habilitación profesional en ninguna jurisdicción distinta del Estado de Florida.",
    ],
    privacy: [
      "Responsable: United Realty Group, 1200 S Pine Island Rd, Suite 600, Plantation, FL 33324, Estados Unidos. Contacto de privacidad para este registro: contact@carlosre.com.",
      "Finalidad: mantener el registro, relacionar inmuebles con agentes y compradores de Florida, y contactarle sobre su registro.",
      "Legitimación: su solicitud de registro (medidas precontractuales) y el interés legítimo en organizar la colaboración. Comunicaciones comerciales solo con la casilla opcional.",
      "Destinatarios: agentes con licencia en Florida y compradores potenciales, solo los datos del inmueble y su contacto profesional, y solo cuando se organiza una presentación. HubSpot y Google almacenan los datos como proveedores, también en Estados Unidos.",
      "Conservación: mientras el registro esté activo y 24 meses después de su retirada o vencimiento.",
      "Derechos: acceso, rectificación, supresión, limitación, oposición y portabilidad, escribiendo a contact@carlosre.com. También puede reclamar ante la Agencia Española de Protección de Datos (AEPD) o la autoridad de su país.",
    ],
  },
} as const;


type Copy = (typeof L)[Lang];

// Portal chrome: step names, navigation and the live agent-card preview.
const UI = {
  en: {
    steps: ["Your agency", "The property", "Commission"],
    stepOf: (n: number) => `Step ${n} of 3`,
    next: "Continue",
    back: "Back",
    previewKicker: "What Florida agents see",
    previewNote: "Carlos presents the property to agents with matching buyers. Your contact stays private until the brokerages confirm terms in writing.",
    previewPlaceholder: "Your property",
    previewPhoto: "Your first photo appears here",
    previewCity: "City, country",
    previewPrice: "Asking price",
    previewBy: "Registered by",
    previewCommission: (pct: string, type: string) => pct ? `${pct}% ${type === "referral" ? "referral fee" : "to the buyer's agent"}` : "Your commission offer",
    previewLink: "Full listing online",
    types: { apartment: "Apartment", villa: "Villa", rural: "Rural estate", new_development: "New development", land: "Land", commercial: "Commercial", other: "Property" } as Record<string, string>,
  },
  es: {
    steps: ["Su agencia", "El inmueble", "Comisión"],
    stepOf: (n: number) => `Paso ${n} de 3`,
    next: "Continuar",
    back: "Atrás",
    previewKicker: "Lo que verán los agentes de Florida",
    previewNote: "Carlos presenta el inmueble a agentes con compradores que encajan. Su contacto se mantiene privado hasta que las agencias confirman las condiciones por escrito.",
    previewPlaceholder: "Su inmueble",
    previewPhoto: "Aquí aparece su primera foto",
    previewCity: "Ciudad, país",
    previewPrice: "Precio de venta",
    previewBy: "Registrado por",
    previewCommission: (pct: string, type: string) => pct ? `${pct}% ${type === "referral" ? "honorario de referido" : "al agente del comprador"}` : "Su oferta de comisión",
    previewLink: "Anuncio completo en internet",
    types: { apartment: "Piso", villa: "Villa", rural: "Finca rústica", new_development: "Obra nueva", land: "Terreno", commercial: "Comercial", other: "Inmueble" } as Record<string, string>,
  },
} as const;

const FIELDS = [
  "name", "role", "company", "license", "email", "phone", "website", "preferredLanguage",
  "listingLink", "country", "regionCity", "propertyType", "askingPrice", "currency",
  "commissionType", "feePercent",
  "builtArea", "plotArea", "plotUnit", "bedrooms", "bathrooms", "description", "photosLink",
  "listingStatus", "mandateEnd", "feeBasis", "feePayer", "offerValidUntil", "agentNotes",
] as const;
type FieldKey = (typeof FIELDS)[number];

const STEP_COUNT = 3;

function formatPrice(raw: string, currency: string, lang: Lang): string {
  const n = Number(raw.replace(/[^\d.]/g, ""));
  if (!raw.trim() || !Number.isFinite(n) || n <= 0) return "";
  if (currency === "Other") return n.toLocaleString(lang === "es" ? "es-ES" : "en-US");
  try {
    return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  } catch {
    return `${n.toLocaleString()} ${currency}`;
  }
}

export function CooperationRegisterForm({ lang }: { lang: Lang }) {
  const t: Copy = L[lang];
  const ui = UI[lang];
  const [form, setForm] = useState<Record<FieldKey, string>>(() => {
    const init = Object.fromEntries(FIELDS.map((k) => [k, ""])) as Record<FieldKey, string>;
    init.preferredLanguage = lang;
    init.currency = "EUR";
    init.plotUnit = "m2";
    init.commissionType = "buyer_agent";
    init.offerValidUntil = defaultValidUntil();
    return init;
  });
  // 1 to 3 reference photos, uploaded on pick and attached to the CRM contact.
  const photos = usePropertyPhotos(REGISTER_PHOTOS);
  const [documents, setDocuments] = useState<File[]>([]);
  const [authorized, setAuthorized] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyRead, setPrivacyRead] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [mlsPlan, setMlsPlan] = useState(false);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [err, setErr] = useState("");
  const [photoErr, setPhotoErr] = useState("");
  const startFired = useRef(false);
  const renderedAt = useRef(Date.now());
  const stepRefs = useRef<(HTMLFieldSetElement | null)[]>([]);
  const topRef = useRef<HTMLDivElement>(null);

  const isOwner = form.role === "owner";
  const isExclusive = form.listingStatus === "exclusive";
  const livePhotos = photos.photos.filter((p) => p.status !== "error");

  const set = (k: FieldKey) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleFocus = () => {
    if (startFired.current || navigator.webdriver) return;
    startFired.current = true;
    pushEvent("form_start", {
      form_name: FORM_NAME,
      page_path: window.location.pathname,
      funnel_stage: "consideration",
    });
  };

  const fail = (message: string) => {
    setErr(message);
    setStatus("error");
  };

  /** First invalid control in a step, or the photo field when step 2 has no photo. */
  const invalidIn = (i: number): HTMLElement | "photos" | null => {
    const box = stepRefs.current[i];
    if (box) {
      const controls = box.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input,select,textarea");
      for (let k = 0; k < controls.length; k++) {
        const el = controls[k];
        if (!el.checkValidity()) return el;
      }
    }
    if (i === 1 && livePhotos.length === 0) return "photos";
    return null;
  };

  const showInvalid = (i: number, bad: HTMLElement | "photos") => {
    setStep(i);
    requestAnimationFrame(() => {
      if (bad === "photos") {
        setPhotoErr(t.errMedia);
        stepRefs.current[1]?.querySelector<HTMLElement>("[data-photos] button")?.focus();
      } else {
        (bad as HTMLInputElement).reportValidity();
      }
    });
  };

  const go = (target: number) => {
    setStep(target);
    setErr("");
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
      stepRefs.current[target]?.querySelector<HTMLElement>("input,select,textarea")?.focus({ preventScroll: true });
    });
    pushEvent("cooperation_register_step", { step: target + 1, language: lang });
  };

  const next = () => {
    const bad = invalidIn(step);
    if (bad) return showInvalid(step, bad);
    setPhotoErr("");
    go(Math.min(step + 1, STEP_COUNT - 1));
  };

  const reset = () => {
    setForm((f) => {
      const keep = { preferredLanguage: f.preferredLanguage, name: f.name, role: f.role, company: f.company, license: f.license, email: f.email, phone: f.phone, website: f.website };
      const init = Object.fromEntries(FIELDS.map((k) => [k, ""])) as Record<FieldKey, string>;
      return { ...init, ...keep, currency: f.currency, plotUnit: "m2", commissionType: f.commissionType, offerValidUntil: defaultValidUntil() };
    });
    photos.reset();
    setDocuments([]);
    setStep(1);
    setStatus("idle");
    setErr("");
    setPhotoErr("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhotoErr("");
    for (let i = 0; i < STEP_COUNT; i++) {
      const bad = invalidIn(i);
      if (bad) return showInvalid(i, bad);
    }
    const fee = Number(form.feePercent.replace(",", ".").replace("%", "").trim());
    if (!Number.isFinite(fee) || fee < 0.5 || fee > 10) return fail(t.errFee);
    if (!authorized || !termsAccepted || !privacyRead) return fail(t.errAuth);
    const bytes = documents.reduce((sum, f) => sum + f.size, 0);
    if (bytes > MAX_UPLOAD_BYTES) return fail(t.errTooLarge);

    setStatus("submitting");
    setErr("");
    const photoFields = await photos.finalize(20000);

    const acceptedAt = new Date().toISOString();
    const fd = new FormData();
    fd.append("form-name", FORM_NAME);
    fd.append("bot-field", "");
    fd.append("formRenderedAt", String(renderedAt.current));
    FIELDS.forEach((k) => fd.append(k, form[k] ?? ""));
    fd.append("authorization", authorized ? "yes" : "");
    fd.append("termsAccepted", termsAccepted ? "yes" : "");
    fd.append("privacyRead", privacyRead ? "yes" : "");
    fd.append("marketingOptIn", marketing ? "yes" : "no");
    fd.append("mlsPlanInterest", mlsPlan ? "yes" : "no");
    fd.append("termsVersion", COOPERATION_TERMS_VERSION);
    fd.append("termsAcceptedAt", acceptedAt);
    fd.append("language", lang);
    fd.append("sourcePage", window.location.pathname);
    fd.append("photoBatch", photoFields.photoBatch);
    fd.append("photoCount", photoFields.photoCount);
    documents.forEach((file) => fd.append("documents", file, file.name));

    const commissionLabel = form.commissionType === "referral" ? "referral fee" : "buyer agent commission";
    const summary =
      `Cooperation Register · ${form.role || "-"} · ${form.company || "-"} · ${form.propertyType || "-"} · ${form.regionCity}, ${form.country} · ` +
      `${form.askingPrice} ${form.currency} · ${commissionLabel} ${form.feePercent}% · link ${form.listingLink || "-"} · ` +
      `${photoFields.photoCount || 0} photo(s) · MLS plan ${mlsPlan ? "requested" : "no"}`;

    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 20000);
    try {
      await submitWithBackup(
        () => fetch("/", { method: "POST", body: fd, signal: ctrl.signal }),
        {
          name: form.name || "",
          email: form.email || "",
          phone: form.phone || "",
          city: [form.regionCity, form.country].filter(Boolean).join(", "),
          propertyAddress: [form.regionCity, form.country].filter(Boolean).join(", "),
          message: summary,
          sourcePage: FORM_NAME,
          formName: FORM_NAME,
          crmFields: {
            ...form,
            ...photoFields,
            submitterType: form.role,
            authorization: authorized ? "yes" : "",
            marketingOptIn: marketing ? "yes" : "no",
            mlsPlanInterest: mlsPlan ? "yes" : "no",
            termsVersion: COOPERATION_TERMS_VERSION,
            termsAcceptedAt: acceptedAt,
            language: lang,
          },
          botField: "",
          formRenderedAt: String(renderedAt.current),
        },
      );

      // Acknowledgement in the registrant's language, with the accepted terms.
      fetch("/.netlify/functions/lead-acknowledgment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formName: FORM_NAME,
          name: form.name || "",
          email: form.email || "",
          phone: form.phone || "",
          propertyAddress: [form.regionCity, form.country].filter(Boolean).join(", "),
          botField: "",
          formRenderedAt: String(renderedAt.current),
          language: lang,
        }),
      }).catch(() => {});

      trackLead("seller", { form: FORM_NAME, language: lang });
      pushEvent("form_submit_cooperation_register", {
        language: lang, submitter_type: form.role, commission_type: form.commissionType, mls_plan: mlsPlan ? "yes" : "no",
      });
      setStatus("success");
    } catch (e: unknown) {
      fail((e as { name?: string }).name === "AbortError" ? t.errTimeout : t.errGeneric);
    } finally {
      window.clearTimeout(timer);
    }
  };

  const price = formatPrice(form.askingPrice, form.currency, lang);
  const place = [form.regionCity, form.country].filter((s) => s.trim()).join(", ");
  const typeLabel = form.propertyType ? ui.types[form.propertyType] : "";
  const by = isOwner ? "" : form.company.trim();
  const fee = form.feePercent.replace(",", ".").replace("%", "").trim();

  const preview = (
    <aside className="rp-preview" aria-label={ui.previewKicker}>
      <p className="rp-kicker">{ui.previewKicker}</p>
      <div className="rp-card-listing">
        <div className="rp-card-photo">
          {livePhotos[0] ? <img src={livePhotos[0].preview} alt="" /> : <span>{ui.previewPhoto}</span>}
          <b className={fee ? "rp-badge" : "rp-badge rp-badge-empty"}>{ui.previewCommission(fee, form.commissionType)}</b>
          {livePhotos.length > 1 && <small className="rp-count">1 / {livePhotos.length}</small>}
        </div>
        <div className="rp-card-body">
          <p className="rp-card-type">{[typeLabel, form.country.trim()].filter(Boolean).join(" · ") || ui.previewPlaceholder}</p>
          <h3>{place || ui.previewCity}</h3>
          <p className="rp-card-price">{price || ui.previewPrice}</p>
          <dl>
            {by && <div><dt>{ui.previewBy}</dt><dd>{by}</dd></div>}
            <div><dt>Miami Global Desk</dt><dd>Carlos Uzcategui · United Realty Group</dd></div>
          </dl>
          {form.listingLink.trim() && <p className="rp-card-link">{ui.previewLink} ↗</p>}
        </div>
      </div>
      <p className="rp-preview-note">{ui.previewNote}</p>
    </aside>
  );

  if (status === "success") {
    return (
      <div className="rp-workspace">
        <div className="rp-panel rp-done" role="status">
          <CheckCircle2 size={36} className="rp-done-icon" aria-hidden="true" />
          <h2>{lang === "es" ? "Inmueble registrado" : "Property registered"}</h2>
          <p>{t.success}</p>
          <p className="rp-muted">{t.successMls}</p>
          <button type="button" className="rp-next" onClick={reset}>{t.addAnother}</button>
          <Invitation lang={lang} />
        </div>
        {preview}
      </div>
    );
  }

  return (
    <div className="rp-workspace" ref={topRef}>
      <div className="rp-panel">
        <ol className="rp-steps" aria-label={ui.stepOf(step + 1)}>
          {ui.steps.map((label, i) => (
            <li key={label} aria-current={i === step ? "step" : undefined} data-done={i < step || undefined}>
              <button type="button" disabled={i > step} onClick={() => i < step && go(i)}>
                <span>{String(i + 1).padStart(2, "0")}</span>{label}
              </button>
            </li>
          ))}
        </ol>

        <form
          name={FORM_NAME}
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          encType="multipart/form-data"
          noValidate
          onSubmit={handleSubmit}
          onFocus={handleFocus}
          className="rp-form"
        >
          <input type="hidden" name="form-name" value={FORM_NAME} />
          <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
            <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
          </div>

          {/* Step 1 · Who is registering */}
          <fieldset ref={(el) => { stepRefs.current[0] = el; }} hidden={step !== 0}>
            <legend><small>{ui.stepOf(1)}</small>{t.whoBlock}</legend>
            <p className="rp-lede">{t.intro}</p>
            <div className="rp-grid">
              <Field label={t.name} required>
                <input name="name" required autoComplete="name" value={form.name} onChange={set("name")} />
              </Field>
              <Field label={t.role} required>
                <select name="role" required value={form.role} onChange={set("role")}>
                  <option value="">{t.select}</option>
                  {t.roles.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </Field>
              {!isOwner && (
                <Field label={t.company} required full>
                  <input name="company" required autoComplete="organization" value={form.company} onChange={set("company")} />
                </Field>
              )}
              <Field label={t.email} required>
                <input name="email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} />
              </Field>
              <Field label={t.phone} required>
                <input name="phone" type="tel" required autoComplete="tel" placeholder="+34" value={form.phone} onChange={set("phone")} />
              </Field>
            </div>
          </fieldset>

          {/* Step 2 · The property */}
          <fieldset ref={(el) => { stepRefs.current[1] = el; }} hidden={step !== 1}>
            <legend><small>{ui.stepOf(2)}</small>{t.propertyBlock}</legend>
            <div className="rp-grid">
              <Field label={t.listingLink} hint={t.listingLinkHint} full>
                <input name="listingLink" type="url" placeholder="https://" value={form.listingLink} onChange={set("listingLink")} />
              </Field>
              <Field label={t.regionCity} required>
                <input name="regionCity" required value={form.regionCity} onChange={set("regionCity")} />
              </Field>
              <Field label={t.country} required>
                <input name="country" required autoComplete="country-name" value={form.country} onChange={set("country")} />
              </Field>
              <Field label={t.propertyType} required>
                <select name="propertyType" required value={form.propertyType} onChange={set("propertyType")}>
                  <option value="">{t.select}</option>
                  {t.types.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </Field>
              <div className="rp-price">
                <Field label={t.askingPrice} required>
                  <input name="askingPrice" required inputMode="numeric" value={form.askingPrice} onChange={set("askingPrice")} />
                </Field>
                <Field label={t.currency}>
                  <select name="currency" value={form.currency} onChange={set("currency")}>
                    {["EUR", "USD", "GBP", "Other"].map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
              </div>
              <div className="rp-full" data-photos>
                <PropertyPhotosField photos={photos} lang={lang} tone="light" required error={photoErr} />
              </div>
            </div>
          </fieldset>

          {/* Step 3 · The commission, then consent */}
          <fieldset ref={(el) => { stepRefs.current[2] = el; }} hidden={step !== 2}>
            <legend><small>{ui.stepOf(3)}</small>{t.offerBlock}</legend>
            <div className="rp-commission" role="radiogroup" aria-label={t.commissionType}>
              {t.commissionTypes.map(([v, l]) => (
                <label key={v} data-on={form.commissionType === v || undefined}>
                  <input type="radio" name="commissionType" value={v} checked={form.commissionType === v} onChange={set("commissionType")} />
                  <span>{l}</span>
                </label>
              ))}
            </div>
            <div className="rp-grid">
              <Field label={t.feePercent} required full>
                <div className="rp-pct">
                  <input name="feePercent" required inputMode="decimal" placeholder="3" value={form.feePercent} onChange={set("feePercent")} />
                  <span aria-hidden="true">%</span>
                </div>
              </Field>
            </div>
            <p className="rp-note">{t.paymentTerms}</p>

            <details className="rp-more">
              <summary>{t.moreBlock}</summary>
              <p className="rp-muted">{t.moreHint}</p>
              <div className="rp-grid">
                {!isOwner && (
                  <Field label={t.license} hint={t.licenseHint}>
                    <input name="license" value={form.license} onChange={set("license")} />
                  </Field>
                )}
                <Field label={t.website}>
                  <input name="website" type="url" placeholder="https://" value={form.website} onChange={set("website")} />
                </Field>
                <Field label={t.preferredLanguage}>
                  <select name="preferredLanguage" value={form.preferredLanguage} onChange={set("preferredLanguage")}>
                    {t.languages.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </Field>
                <Field label={t.builtArea}>
                  <input name="builtArea" inputMode="numeric" value={form.builtArea} onChange={set("builtArea")} />
                </Field>
                <div className="rp-price">
                  <Field label={t.plotArea}>
                    <input name="plotArea" inputMode="numeric" value={form.plotArea} onChange={set("plotArea")} />
                  </Field>
                  <Field label={t.plotUnit}>
                    <select name="plotUnit" value={form.plotUnit} onChange={set("plotUnit")}>
                      <option value="m2">m²</option>
                      <option value="ha">ha</option>
                    </select>
                  </Field>
                </div>
                <div className="rp-price rp-even">
                  <Field label={t.bedrooms}>
                    <input name="bedrooms" inputMode="numeric" value={form.bedrooms} onChange={set("bedrooms")} />
                  </Field>
                  <Field label={t.bathrooms}>
                    <input name="bathrooms" inputMode="numeric" value={form.bathrooms} onChange={set("bathrooms")} />
                  </Field>
                </div>
                <Field label={t.description} hint={t.descriptionHint} full>
                  <textarea name="description" maxLength={600} rows={4} value={form.description} onChange={set("description")} />
                </Field>
                <Field label={t.photosLink}>
                  <input name="photosLink" type="url" placeholder="https://" value={form.photosLink} onChange={set("photosLink")} />
                </Field>
                <Field label={t.listingStatus}>
                  <select name="listingStatus" value={form.listingStatus} onChange={set("listingStatus")}>
                    <option value="">{t.select}</option>
                    {t.statuses.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </Field>
                {isExclusive && (
                  <Field label={t.mandateEnd}>
                    <input name="mandateEnd" type="date" value={form.mandateEnd} onChange={set("mandateEnd")} />
                  </Field>
                )}
                <FileField
                  label={t.mandateDoc} hint={t.mandateDocHint} chooseLabel={t.chooseDoc} countLabel={t.nDocs}
                  accept="application/pdf,image/*" fieldName="documents" files={documents} onFiles={setDocuments} full
                />
                <Field label={t.feeBasis}>
                  <select name="feeBasis" value={form.feeBasis} onChange={set("feeBasis")}>
                    <option value="">{t.select}</option>
                    {t.bases.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </Field>
                <Field label={t.feePayer}>
                  <select name="feePayer" value={form.feePayer} onChange={set("feePayer")}>
                    <option value="">{t.select}</option>
                    {t.payers.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </Field>
                <Field label={t.validUntil}>
                  <input name="offerValidUntil" type="date" value={form.offerValidUntil} onChange={set("offerValidUntil")} />
                </Field>
                <Field label={t.agentNotes} hint={t.agentNotesHint} full>
                  <textarea name="agentNotes" rows={3} maxLength={600} value={form.agentNotes} onChange={set("agentNotes")} />
                </Field>
              </div>
            </details>

            <div className="rp-mls">
              <p className="rp-kicker">{t.nextBlock}</p>
              <Check name="mlsPlanInterest" checked={mlsPlan} onChange={setMlsPlan}>{t.mlsPlan}</Check>
            </div>

            <div className="rp-consent">
              <p className="rp-kicker">{t.consentBlock}</p>
              <Check name="authorization" checked={authorized} onChange={setAuthorized} required>{t.authority}</Check>
              <div>
                <Check name="termsAccepted" checked={termsAccepted} onChange={setTermsAccepted} required>{t.termsLabel}</Check>
                <TextToggle label={t.termsToggle} items={t.terms} />
              </div>
              <div>
                <Check name="privacyRead" checked={privacyRead} onChange={setPrivacyRead} required>{t.privacyLabel}</Check>
                <TextToggle label={t.privacyToggle} items={t.privacy} />
              </div>
              <Check name="marketingOptIn" checked={marketing} onChange={setMarketing}>{t.marketing}</Check>
            </div>
          </fieldset>

          {status === "error" && err && <p className="rp-error" role="alert">{err}</p>}

          <div className="rp-actions">
            {step > 0 && <button type="button" className="rp-back" onClick={() => go(step - 1)}>← {ui.back}</button>}
            {step < STEP_COUNT - 1 ? (
              <button type="button" className="rp-next" onClick={next}>{ui.next} <ArrowRight size={17} aria-hidden="true" /></button>
            ) : (
              <button type="submit" className="rp-next" disabled={status === "submitting"}>
                {status === "submitting" ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
                {status === "submitting" ? t.submitting : t.submit}
              </button>
            )}
          </div>
        </form>
      </div>
      {preview}
    </div>
  );
}

function Field({
  label, hint, full, required, children,
}: { label: string; hint?: string; full?: boolean; required?: boolean; children: React.ReactNode }) {
  return (
    <label className={`rp-field${full ? " rp-full" : ""}`}>
      <span>{label}{required ? <i aria-hidden="true"> *</i> : null}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

function Check({
  name, checked, onChange, required, children,
}: { name: string; checked: boolean; onChange: (v: boolean) => void; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="rp-check">
      <input
        type="checkbox"
        name={name}
        required={required}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{children}{required ? " *" : ""}</span>
    </label>
  );
}

function TextToggle({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <details className="rp-terms">
      <summary>{label}</summary>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </details>
  );
}

function FileField({
  label, hint, chooseLabel, countLabel, accept, fieldName, files, onFiles, full,
}: {
  label: string; hint?: string; chooseLabel: string;
  countLabel: (n: number) => string; accept: string; fieldName: string;
  files: File[]; onFiles: (f: File[]) => void; full?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className={`rp-field${full ? " rp-full" : ""}`}>
      <span>{label}</span>
      <div className="rp-file">
        <button type="button" onClick={() => ref.current?.click()}>
          <Upload size={14} aria-hidden="true" />
          {chooseLabel}
        </button>
        {files.length > 0 && <em>{countLabel(files.length)}</em>}
      </div>
      {hint && <small>{hint}</small>}
      <input
        ref={ref}
        type="file"
        name={fieldName}
        accept={accept}
        multiple
        aria-label={label}
        onChange={(e) => onFiles(Array.from(e.target.files ?? []))}
        className="hidden"
      />
    </div>
  );
}
