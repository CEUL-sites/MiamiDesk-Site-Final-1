import React, { useRef, useState } from "react";
import { CheckCircle2, Loader2, Send, Upload } from "lucide-react";
import { pushEvent, trackLead } from "../../lib/analytics";
import { submitWithBackup } from "../../lib/leadNotify";
import { usePropertyPhotos } from "../../lib/leadPhotos";
import { PropertyPhotosField } from "./PropertyPhotosField";
import { CONTACT } from "../../constants";

// Global Real Estate Agent Cooperation Registry: one property per submission. Free, no call,
// no payment and no signed agreement. The submission itself records the fee
// the registrant offers a Florida buyer's brokerage and the registrant's
// authority. Written confirmation between brokerages comes only when a buyer
// is introduced. Terms text is versioned so every entry records what it accepted.
type Lang = "en" | "es";

const FORM_NAME = "cooperation-register";
export const COOPERATION_TERMS_VERSION = "CR-2026-12-14-draft";
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // Netlify Forms submission ceiling

const defaultValidUntil = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
};

const L = {
  en: {
    kicker: "Global Real Estate Agent Cooperation Registry · Miami Global Desk",
    title: "Register a property for cooperation",
    intro:
      "One form per property, in about four minutes. No call, no payment and no agreement to sign. Registering with several properties? Submit once for each.",
    whoBlock: "Who is registering",
    name: "Full name",
    role: "Your role",
    roles: [
      ["owner", "Owner"],
      ["listing_agent", "Listing agent"],
      ["agency", "Agency or brokerage"],
      ["developer", "Developer or authorized sales team"],
      ["representative", "Other authorized representative"],
    ],
    company: "Agency or company",
    license: "Licence or registration number",
    licenseHint: "For example a regional agents' register number in Spain. Optional.",
    email: "Email",
    phone: "WhatsApp or phone, with country code",
    website: "Website",
    preferredLanguage: "Preferred language",
    languages: [["en", "English"], ["es", "Español"], ["other", "Other"]],
    propertyBlock: "The property",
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
    builtArea: "Built area (m²)",
    plotArea: "Plot or land area",
    plotUnit: "Unit",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    description: "Short description",
    descriptionHint: "Up to 600 characters.",
    listingLink: "Link to your own listing page",
    photosLink: "Or a shared photo folder link",
    photos: "Photos",
    photosHint: "Up to 5 images, 8 MB in total. A listing link, a folder link or photos is required.",
    choose: "Choose photos",
    nImages: (n: number) => `${n} image(s) selected`,
    listingStatus: "Listing status",
    statuses: [
      ["exclusive", "Exclusive with me or my agency"],
      ["open", "Open listing"],
      ["owner_direct", "Owner direct"],
    ],
    mandateEnd: "Mandate end date",
    propertyRef: "Your property or model reference",
    propertyRefHint: "Your agency's reference, or the developer's unit type or model. Optional.",
    availability: "Availability",
    availabilities: [
      ["available", "Available now"],
      ["off_plan", "Off-plan or under construction"],
      ["reserved", "Reserved"],
      ["to_confirm", "To be confirmed"],
    ],
    floorPlansLink: "Floor plans link",
    floorPlansHint: "A shared link to the floor plans. Optional; you can also attach them below.",
    mandateDoc: "Written authority to market, and floor plans (optional)",
    mandateDocHint: "The listing mandate or owner's written authorization (in Spain, the nota de encargo), plus any floor plans. PDF or image. Kept private.",
    chooseDoc: "Choose file",
    nDocs: (n: number) => `${n} file(s) selected`,
    offerBlock: "The cooperation offer",
    feePercent: "Fee offered to the Florida buyer's brokerage (% of final sale price)",
    feeBasis: "Fee basis",
    bases: [["before_vat", "Before VAT"], ["vat_included", "VAT included"]],
    feePayer: "Who pays the fee",
    payers: [["agency", "The registering agency"], ["owner", "The owner directly"]],
    paymentTerms: "Payment terms: paid broker to broker, by invoice, at completion of the sale, and only to a licensed brokerage.",
    validUntil: "Offer valid until",
    agentNotes: "Notes for buyer agents",
    agentNotesHint: "Showing rules, keys, preferred buyer profile. Optional.",
    consentBlock: "Authority and consent",
    authority:
      "I confirm that I own this property, or that its owner has authorized me in writing to market it and to offer the cooperation fee stated in this form.",
    termsLabel: "I accept the registration terms.",
    termsToggle: "Read the registration terms",
    privacyLabel: "I have read the privacy notice.",
    privacyToggle: "Read the privacy notice",
    marketing:
      "I would like to receive occasional updates from the Miami Global Desk about Florida buyer demand and cooperation opportunities.",
    portalOptIn:
      "Optional: after review, show this property on the International Property Portal at homesprofessional.com. Only for properties outside Florida. My contact details and the fee percentage are never shown publicly.",
    select: "Select",
    required: "Required",
    submit: "Register this property",
    submitting: "Registering...",
    success:
      "Registered. Your property and fee offer are on file with the Miami Global Desk. We review each entry for completeness and authority, and you will receive a copy of the terms you accepted by email.",
    planTitle: "Paid access to the Miami MLS Realtor network",
    planBody:
      "If you would also like Miami MLS placement through United Realty Group, where the property is eligible, plus an AI landing page per property: a minimum of three listings for three months, EUR 1,200 in total, renewable monthly for up to a year.",
    planBreakdown: "EUR 200 per listing to activate, including the first month on the Miami MLS, then EUR 100 per listing for each further month. Three listings for three months come to EUR 1,200; after that, EUR 100 per listing per month, for up to a year.",
    planCta: "Ask about paid access on WhatsApp",
    mlsNote:
      "Registering, or paying for the marketing plan, never places a property on the MLS by itself. Any MLS entry is a separate request that United Realty Group reviews for eligibility and MLS rules, and buyer-agent compensation is never shown on the MLS.",
    privateNote:
      "Every submission starts private. Nothing appears in the portal search until the desk has checked authority, data and photo rights and approved it.",
    previewBanner:
      "Internal preview. This form is in test mode on this preview build: it sends nothing, stores nothing and emails no one.",
    previewSuccess: "Test submission recorded on this page only. It was not sent, and it is private pending review.",
    previewPayload: "What the desk would receive",
    previewStatus: "Publication status",
    errAuth: "Please confirm your authority and accept the registration terms and privacy notice.",
    errMedia: "Please add a listing link, a photo folder link or at least one photo.",
    errTooMany: "Please choose up to 5 images.",
    errTooLarge: "The documents are larger than 8 MB in total. Please share a folder link instead.",
    errFee: "Please enter a fee between 0.5% and 10%.",
    errTimeout: "The upload is taking too long. Please try a folder link instead of photos.",
    errGeneric: "Something went wrong. Please try again, or write to contact@carlosre.com.",
    terms: [
      "Registration is free. It creates no listing agreement and no exclusive, and nothing is owed to HomesProfessional.com, Carlos Uzcategui or United Realty Group for registering.",
      "I make a standing offer to pay the fee stated in this form to the licensed brokerage of a Florida buyer's agent whose buyer completes the purchase of this property while the offer is valid. The fee is paid broker to broker, by invoice, at completion of the sale, and only to a licensed brokerage, never to an individual agent.",
      "Before any buyer is introduced, the introduction and the fee will be confirmed in writing by email between the brokerages involved.",
      "Registration does not place the property on the Miami MLS and does not guarantee exposure, enquiries or a sale. Property details may be shared privately with licensed agents and prospective buyers to arrange an introduction. They are not published publicly without my further consent.",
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
    title: "Registre un inmueble para colaborar",
    intro:
      "Un formulario por inmueble, en unos cuatro minutos. Sin llamadas, sin pagos y sin contrato que firmar. ¿Tiene varios inmuebles? Envíe un formulario por cada uno.",
    whoBlock: "Quién registra",
    name: "Nombre completo",
    role: "Su función",
    roles: [
      ["owner", "Propietario"],
      ["listing_agent", "Agente captador"],
      ["agency", "Agencia o inmobiliaria"],
      ["developer", "Promotor o equipo de ventas autorizado"],
      ["representative", "Otro representante autorizado"],
    ],
    company: "Agencia o empresa",
    license: "Número de licencia o registro",
    licenseHint: "Por ejemplo, el número de un registro autonómico de agentes. Opcional.",
    email: "Correo electrónico",
    phone: "WhatsApp o teléfono, con prefijo de país",
    website: "Sitio web",
    preferredLanguage: "Idioma preferido",
    languages: [["es", "Español"], ["en", "English"], ["other", "Otro"]],
    propertyBlock: "El inmueble",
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
    builtArea: "Superficie construida (m²)",
    plotArea: "Superficie de parcela o terreno",
    plotUnit: "Unidad",
    bedrooms: "Dormitorios",
    bathrooms: "Baños",
    description: "Descripción breve",
    descriptionHint: "Hasta 600 caracteres.",
    listingLink: "Enlace a su propio anuncio",
    photosLink: "O un enlace a una carpeta de fotos",
    photos: "Fotografías",
    photosHint: "Hasta 5 imágenes, 8 MB en total. Se requiere un enlace al anuncio, un enlace a carpeta o fotografías.",
    choose: "Elegir fotografías",
    nImages: (n: number) => `${n} imagen(es) seleccionada(s)`,
    listingStatus: "Situación del encargo",
    statuses: [
      ["exclusive", "En exclusiva conmigo o con mi agencia"],
      ["open", "Encargo abierto"],
      ["owner_direct", "Venta directa del propietario"],
    ],
    mandateEnd: "Fecha de fin del encargo",
    propertyRef: "Su referencia del inmueble o del modelo",
    propertyRefHint: "La referencia de su agencia, o la tipología o modelo del promotor. Opcional.",
    availability: "Disponibilidad",
    availabilities: [
      ["available", "Disponible ahora"],
      ["off_plan", "Sobre plano o en construcción"],
      ["reserved", "Reservado"],
      ["to_confirm", "Por confirmar"],
    ],
    floorPlansLink: "Enlace a los planos",
    floorPlansHint: "Un enlace compartido a los planos. Opcional; también puede adjuntarlos abajo.",
    mandateDoc: "Autorización escrita para comercializar, y planos (opcional)",
    mandateDocHint: "La nota de encargo o la autorización escrita del propietario, más los planos si los tiene. PDF o imagen. Se guarda de forma privada.",
    chooseDoc: "Elegir archivo",
    nDocs: (n: number) => `${n} archivo(s) seleccionado(s)`,
    offerBlock: "La oferta de colaboración",
    feePercent: "Honorarios para la agencia del comprador de Florida (% del precio final de venta)",
    feeBasis: "Base de los honorarios",
    bases: [["before_vat", "Antes de IVA"], ["vat_included", "IVA incluido"]],
    feePayer: "Quién paga los honorarios",
    payers: [["agency", "La agencia que registra"], ["owner", "El propietario directamente"]],
    paymentTerms: "Condiciones de pago: entre agencias, contra factura, al cierre de la venta, y solo a una agencia con licencia.",
    validUntil: "Oferta válida hasta",
    agentNotes: "Notas para agentes compradores",
    agentNotesHint: "Normas de visita, llaves, perfil de comprador preferido. Opcional.",
    consentBlock: "Autorización y consentimiento",
    authority:
      "Confirmo que soy propietario de este inmueble, o que su propietario me ha autorizado por escrito a comercializarlo y a ofrecer los honorarios de colaboración indicados en este formulario.",
    termsLabel: "Acepto las condiciones del registro.",
    termsToggle: "Leer las condiciones del registro",
    privacyLabel: "He leído la información sobre protección de datos.",
    privacyToggle: "Leer la información sobre protección de datos",
    marketing:
      "Deseo recibir información periódica del Miami Global Desk sobre la demanda de compradores en Florida y oportunidades de colaboración.",
    portalOptIn:
      "Opcional: tras la revisión, mostrar este inmueble en el Portal Internacional de Propiedades de homesprofessional.com. Solo para inmuebles fuera de Florida. Mis datos de contacto y el porcentaje de honorarios nunca se muestran públicamente.",
    select: "Seleccionar",
    required: "Obligatorio",
    submit: "Registrar este inmueble",
    submitting: "Registrando...",
    success:
      "Registrado. Su inmueble y su oferta de honorarios constan en el Miami Global Desk. Revisamos cada ficha para comprobar que está completa y que existe autorización, y recibirá por correo una copia de las condiciones que ha aceptado.",
    planTitle: "Acceso de pago a la red de REALTORS® del MLS de Miami",
    planBody:
      "Si además desea el alta en el MLS de Miami a través de United Realty Group, cuando el inmueble es elegible, y una página de aterrizaje con IA por inmueble: un mínimo de tres inmuebles durante tres meses, 1.200 EUR en total, renovable mes a mes hasta un año.",
    planBreakdown: "200 EUR por inmueble de activación, que incluye el primer mes en el MLS de Miami, y después 100 EUR por inmueble por cada mes adicional. Tres inmuebles durante tres meses suman 1.200 EUR; después, 100 EUR por inmueble al mes, hasta un año.",
    planCta: "Consultar el acceso de pago por WhatsApp",
    mlsNote:
      "Registrarse, o pagar el plan de comercialización, nunca incorpora por sí solo un inmueble al MLS. Cualquier alta en el MLS es una solicitud aparte que United Realty Group revisa según la elegibilidad y las normas del MLS, y la remuneración del agente comprador nunca se muestra en el MLS.",
    privateNote:
      "Todo envío empieza siendo privado. Nada aparece en la búsqueda del portal hasta que el desk ha comprobado la autorización, los datos y los derechos de las fotos y lo ha aprobado.",
    previewBanner:
      "Vista previa interna. Este formulario está en modo de prueba en esta versión: no envía nada, no guarda nada y no manda correos.",
    previewSuccess: "Envío de prueba registrado solo en esta página. No se ha enviado y queda privado pendiente de revisión.",
    previewPayload: "Lo que recibiría el desk",
    previewStatus: "Estado de publicación",
    errAuth: "Confirme su autorización y acepte las condiciones del registro y la información sobre protección de datos.",
    errMedia: "Añada un enlace al anuncio, un enlace a una carpeta de fotos o al menos una fotografía.",
    errTooMany: "Elija un máximo de 5 imágenes.",
    errTooLarge: "Los documentos superan 8 MB en total. Comparta un enlace a una carpeta en su lugar.",
    errFee: "Indique unos honorarios entre el 0,5 % y el 10 %.",
    errTimeout: "La subida está tardando demasiado. Pruebe con un enlace a una carpeta en lugar de fotografías.",
    errGeneric: "Algo no ha funcionado. Inténtelo de nuevo o escriba a contact@carlosre.com.",
    terms: [
      "El registro es gratuito. No crea un contrato de encargo ni una exclusiva, y no se debe nada a HomesProfessional.com, a Carlos Uzcategui ni a United Realty Group por registrarse.",
      "Realizo una oferta permanente de pagar los honorarios indicados en este formulario a la agencia con licencia del agente comprador de Florida cuyo cliente complete la compra de este inmueble mientras la oferta esté vigente. Los honorarios se pagan entre agencias, contra factura, al cierre de la venta, y solo a una agencia con licencia, nunca a un agente a título personal.",
      "Antes de presentar a cualquier comprador, la presentación y los honorarios se confirmarán por escrito, por correo electrónico, entre las agencias que intervengan.",
      "El registro no incorpora el inmueble al MLS de Miami y no garantiza exposición, consultas ni una venta. Los datos del inmueble pueden compartirse de forma privada con agentes con licencia y compradores potenciales para organizar una presentación. No se publican sin mi consentimiento adicional.",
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

const FIELDS = [
  "name", "role", "company", "license", "email", "phone", "website", "preferredLanguage",
  "country", "regionCity", "propertyType", "askingPrice", "currency", "builtArea", "plotArea",
  "plotUnit", "bedrooms", "bathrooms", "description", "listingLink", "photosLink",
  "listingStatus", "mandateEnd", "propertyRef", "availability", "floorPlansLink", "feePercent", "feeBasis", "feePayer", "offerValidUntil", "agentNotes",
] as const;
type FieldKey = (typeof FIELDS)[number];

/** Every submission is stored private; the desk changes it only on approval. */
export const PUBLICATION_STATUS_ON_SUBMIT = "private_pending_review";

export function CooperationRegisterForm({
  lang,
  preview = false,
  partnerCollection = "",
}: {
  lang: Lang;
  /** Preview builds only (VITE_PORTAL_PREVIEW=1): a dry run that sends, stores and emails nothing. */
  preview?: boolean;
  /** Optional partner collection the submission is meant for, e.g. "gilmar-madrid". */
  partnerCollection?: string;
}) {
  const t: Copy = L[lang];
  const [form, setForm] = useState<Record<FieldKey, string>>(() => {
    const init = Object.fromEntries(FIELDS.map((k) => [k, ""])) as Record<FieldKey, string>;
    init.preferredLanguage = lang;
    init.currency = "EUR";
    init.plotUnit = "m2";
    init.offerValidUntil = defaultValidUntil();
    return init;
  });
  // Up to 5 property photos, uploaded on pick and attached to the CRM contact.
  const photos = usePropertyPhotos();
  const [documents, setDocuments] = useState<File[]>([]);
  const [authorized, setAuthorized] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyRead, setPrivacyRead] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [portalOptIn, setPortalOptIn] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [dryRun, setDryRun] = useState<[string, string][] | null>(null);
  const [err, setErr] = useState("");
  const startFired = useRef(false);
  const renderedAt = useRef(Date.now());

  const isOwner = form.role === "owner";
  const isExclusive = form.listingStatus === "exclusive";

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorized || !termsAccepted || !privacyRead) return fail(t.errAuth);
    if (!form.listingLink.trim() && !form.photosLink.trim() && photos.photos.length === 0) return fail(t.errMedia);
    const bytes = documents.reduce((sum, f) => sum + f.size, 0);
    if (bytes > MAX_UPLOAD_BYTES) return fail(t.errTooLarge);
    const fee = Number(form.feePercent.replace(",", "."));
    if (!Number.isFinite(fee) || fee < 0.5 || fee > 10) return fail(t.errFee);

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
    fd.append("portalOptIn", portalOptIn ? "yes" : "no");
    fd.append("termsVersion", COOPERATION_TERMS_VERSION);
    fd.append("termsAcceptedAt", acceptedAt);
    fd.append("language", lang);
    fd.append("sourcePage", window.location.pathname);
    fd.append("photoBatch", photoFields.photoBatch);
    fd.append("photoCount", photoFields.photoCount);
    fd.append("publicationStatus", PUBLICATION_STATUS_ON_SUBMIT);
    fd.append("partnerCollection", partnerCollection);
    documents.forEach((file) => fd.append("documents", file, file.name));

    const summary =
      `Cooperation Register · ${form.role || "-"} · ${form.propertyType || "-"} · ${form.regionCity}, ${form.country} · ` +
      `${form.askingPrice} ${form.currency} · fee ${form.feePercent}% (${form.feeBasis || "-"}, paid by ${form.feePayer || "-"}) · ` +
      `valid until ${form.offerValidUntil} · ${photoFields.photoCount || 0} photo(s) · portal ${portalOptIn ? "yes" : "no"} · ` +
      `${PUBLICATION_STATUS_ON_SUBMIT}${partnerCollection ? ` · collection ${partnerCollection}` : ""}`;

    // Preview builds never post: show what would be stored and stop here.
    if (preview) {
      const rows: [string, string][] = [];
      fd.forEach((v, k) => {
        if (k === "bot-field" || k === "form-name" || k === "formRenderedAt") return;
        rows.push([k, typeof v === "string" ? v : `[file] ${v.name}`]);
      });
      setDryRun(rows);
      setStatus("success");
      pushEvent("form_preview_dry_run", { form_name: FORM_NAME, language: lang });
      return;
    }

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
            portalOptIn: portalOptIn ? "yes" : "no",
            publicationStatus: PUBLICATION_STATUS_ON_SUBMIT,
            partnerCollection,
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
      pushEvent("form_submit_cooperation_register", { language: lang, submitter_type: form.role });
      setStatus("success");
    } catch (e: unknown) {
      fail((e as { name?: string }).name === "AbortError" ? t.errTimeout : t.errGeneric);
    } finally {
      window.clearTimeout(timer);
    }
  };

  if (status === "success" && preview && dryRun) {
    return (
      <div className="border border-amber-300/50 bg-amber-200/[0.06] p-6 sm:p-10" role="status">
        <CheckCircle2 size={32} className="text-amber-200" />
        <p className="mt-4 max-w-xl font-serif text-xl leading-relaxed text-white">{t.previewSuccess}</p>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-amber-200">
          {t.previewStatus}: {PUBLICATION_STATUS_ON_SUBMIT}
        </p>
        <details className="mt-5">
          <summary className="cursor-pointer font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.previewPayload}</summary>
          <dl className="mt-3 grid gap-x-4 gap-y-1 font-sans text-xs text-white/70 sm:grid-cols-[12rem_1fr]">
            {dryRun.map(([k, v], i) => (
              <React.Fragment key={`${k}-${i}`}>
                <dt className="font-mono text-white/50">{k}</dt>
                <dd className="break-words">{v || "-"}</dd>
              </React.Fragment>
            ))}
          </dl>
        </details>
        <p className="mt-5 font-sans text-sm leading-relaxed text-white/70">{t.mlsNote}</p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="border border-gold/30 bg-white/[0.04] p-10 text-center" role="status">
        <CheckCircle2 size={40} className="mx-auto text-gold" />
        <p className="mx-auto mt-5 max-w-xl font-serif text-xl leading-relaxed text-white">{t.success}</p>
        <div className="mx-auto mt-8 max-w-xl border-t border-white/10 pt-6 text-left">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.planTitle}</p>
          <p className="mt-3 font-sans text-sm leading-relaxed text-white/75">{t.planBody}</p>
          <p className="mt-2 font-sans text-sm leading-relaxed text-white/75">{t.planBreakdown}</p>
          <p className="mt-2 font-sans text-sm leading-relaxed text-white/75">{t.mlsNote}</p>
          <a
            href={CONTACT.whatsappBrokerSpain}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-sans text-sm text-gold underline underline-offset-4"
          >
            {t.planCta}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-white/10 bg-white/[0.02]">
      <div className="border-b border-white/10 bg-white/[0.03] px-6 py-6 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.kicker}</p>
        <h3 className="mt-2 font-serif text-2xl text-white md:text-3xl">{t.title}</h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-white/60">{t.intro}</p>
        {preview && (
          <p className="mt-4 border border-amber-300/50 bg-amber-200/10 px-4 py-3 font-sans text-sm leading-relaxed text-amber-100" role="note">
            {t.previewBanner}
          </p>
        )}
      </div>

      <form
        name={FORM_NAME}
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
        onFocus={handleFocus}
        className="space-y-10 p-6 md:p-8"
      >
        <input type="hidden" name="form-name" value={FORM_NAME} />
        <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
        </div>

        {/* Who is registering */}
        <Block title={t.whoBlock}>
          <Field label={`${t.name} *`}>
            <input name="name" required autoComplete="name" className="form-input-dark w-full" value={form.name} onChange={set("name")} />
          </Field>
          <Field label={`${t.role} *`}>
            <select name="role" required className="form-input-dark w-full" value={form.role} onChange={set("role")}>
              <option value="">{t.select}</option>
              {t.roles.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          {form.role && !isOwner && (
            <Field label={`${t.company} *`}>
              <input name="company" required autoComplete="organization" className="form-input-dark w-full" value={form.company} onChange={set("company")} />
            </Field>
          )}
          {form.role && !isOwner && (
            <Field label={t.license} hint={t.licenseHint}>
              <input name="license" className="form-input-dark w-full" value={form.license} onChange={set("license")} />
            </Field>
          )}
          <Field label={`${t.email} *`}>
            <input name="email" type="email" required autoComplete="email" className="form-input-dark w-full" value={form.email} onChange={set("email")} />
          </Field>
          <Field label={`${t.phone} *`}>
            <input name="phone" type="tel" required autoComplete="tel" placeholder="+34" className="form-input-dark w-full" value={form.phone} onChange={set("phone")} />
          </Field>
          <Field label={t.website}>
            <input name="website" type="url" placeholder="https://" className="form-input-dark w-full" value={form.website} onChange={set("website")} />
          </Field>
          <Field label={`${t.preferredLanguage} *`}>
            <select name="preferredLanguage" required className="form-input-dark w-full" value={form.preferredLanguage} onChange={set("preferredLanguage")}>
              {t.languages.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
        </Block>

        {/* The property */}
        <Block title={t.propertyBlock}>
          <Field label={`${t.country} *`}>
            <input name="country" required autoComplete="country-name" className="form-input-dark w-full" value={form.country} onChange={set("country")} />
          </Field>
          <Field label={`${t.regionCity} *`}>
            <input name="regionCity" required className="form-input-dark w-full" value={form.regionCity} onChange={set("regionCity")} />
          </Field>
          <Field label={`${t.propertyType} *`}>
            <select name="propertyType" required className="form-input-dark w-full" value={form.propertyType} onChange={set("propertyType")}>
              <option value="">{t.select}</option>
              {t.types.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <Field label={`${t.askingPrice} *`}>
              <input name="askingPrice" required inputMode="numeric" className="form-input-dark w-full" value={form.askingPrice} onChange={set("askingPrice")} />
            </Field>
            <Field label={`${t.currency} *`}>
              <select name="currency" required className="form-input-dark w-full" value={form.currency} onChange={set("currency")}>
                {["EUR", "USD", "GBP", "Other"].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
          </div>
          <Field label={`${t.builtArea} *`}>
            <input name="builtArea" required inputMode="numeric" className="form-input-dark w-full" value={form.builtArea} onChange={set("builtArea")} />
          </Field>
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <Field label={t.plotArea}>
              <input name="plotArea" inputMode="numeric" className="form-input-dark w-full" value={form.plotArea} onChange={set("plotArea")} />
            </Field>
            <Field label={t.plotUnit}>
              <select name="plotUnit" className="form-input-dark w-full" value={form.plotUnit} onChange={set("plotUnit")}>
                <option value="m2">m²</option>
                <option value="ha">ha</option>
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label={t.bedrooms}>
              <input name="bedrooms" inputMode="numeric" className="form-input-dark w-full" value={form.bedrooms} onChange={set("bedrooms")} />
            </Field>
            <Field label={t.bathrooms}>
              <input name="bathrooms" inputMode="numeric" className="form-input-dark w-full" value={form.bathrooms} onChange={set("bathrooms")} />
            </Field>
          </div>
          <Field label={`${t.description} *`} hint={t.descriptionHint} full>
            <textarea name="description" required maxLength={600} rows={4} className="form-input-dark w-full" value={form.description} onChange={set("description")} />
          </Field>
          <Field label={t.listingLink}>
            <input name="listingLink" type="url" placeholder="https://" className="form-input-dark w-full" value={form.listingLink} onChange={set("listingLink")} />
          </Field>
          <Field label={t.photosLink}>
            <input name="photosLink" type="url" placeholder="https://" className="form-input-dark w-full" value={form.photosLink} onChange={set("photosLink")} />
          </Field>
          <Field label={t.floorPlansLink} hint={t.floorPlansHint}>
            <input name="floorPlansLink" type="url" placeholder="https://" className="form-input-dark w-full" value={form.floorPlansLink} onChange={set("floorPlansLink")} />
          </Field>
          <Field label={t.propertyRef} hint={t.propertyRefHint}>
            <input name="propertyRef" className="form-input-dark w-full" value={form.propertyRef} onChange={set("propertyRef")} />
          </Field>
          <PropertyPhotosField photos={photos} lang={lang} tone="dark" className="sm:col-span-2" />
          <Field label={`${t.availability} *`}>
            <select name="availability" required className="form-input-dark w-full" value={form.availability} onChange={set("availability")}>
              <option value="">{t.select}</option>
              {t.availabilities.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          <Field label={`${t.listingStatus} *`}>
            <select name="listingStatus" required className="form-input-dark w-full" value={form.listingStatus} onChange={set("listingStatus")}>
              <option value="">{t.select}</option>
              {t.statuses.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          {isExclusive && (
            <Field label={`${t.mandateEnd} *`}>
              <input name="mandateEnd" type="date" required className="form-input-dark w-full" value={form.mandateEnd} onChange={set("mandateEnd")} />
            </Field>
          )}
          <FileField
            label={t.mandateDoc} hint={t.mandateDocHint} chooseLabel={t.chooseDoc} countLabel={t.nDocs}
            accept="application/pdf,image/*" fieldName="documents" files={documents} onFiles={setDocuments} full
          />
        </Block>

        {/* The cooperation offer */}
        <Block title={t.offerBlock}>
          <Field label={`${t.feePercent} *`} full>
            <input name="feePercent" required inputMode="decimal" placeholder="3" className="form-input-dark w-full" value={form.feePercent} onChange={set("feePercent")} />
          </Field>
          <Field label={`${t.feeBasis} *`}>
            <select name="feeBasis" required className="form-input-dark w-full" value={form.feeBasis} onChange={set("feeBasis")}>
              <option value="">{t.select}</option>
              {t.bases.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          <Field label={`${t.feePayer} *`}>
            <select name="feePayer" required className="form-input-dark w-full" value={form.feePayer} onChange={set("feePayer")}>
              <option value="">{t.select}</option>
              {t.payers.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          <p className="font-sans text-sm leading-relaxed text-white/70 sm:col-span-2">{t.paymentTerms}</p>
          <Field label={`${t.validUntil} *`}>
            <input name="offerValidUntil" type="date" required className="form-input-dark w-full" value={form.offerValidUntil} onChange={set("offerValidUntil")} />
          </Field>
          <Field label={t.agentNotes} hint={t.agentNotesHint} full>
            <textarea name="agentNotes" rows={3} maxLength={600} className="form-input-dark w-full" value={form.agentNotes} onChange={set("agentNotes")} />
          </Field>
        </Block>

        {/* Authority and consent */}
        <fieldset className="space-y-4">
          <legend className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.consentBlock}</legend>
          <Check name="authorization" checked={authorized} onChange={setAuthorized} required>{t.authority}</Check>
          <div>
            <Check name="termsAccepted" checked={termsAccepted} onChange={setTermsAccepted} required>{t.termsLabel}</Check>
            <TextToggle label={t.termsToggle} items={t.terms} />
          </div>
          <div>
            <Check name="privacyRead" checked={privacyRead} onChange={setPrivacyRead} required>{t.privacyLabel}</Check>
            <TextToggle label={t.privacyToggle} items={t.privacy} />
          </div>
          <Check name="portalOptIn" checked={portalOptIn} onChange={setPortalOptIn}>{t.portalOptIn}</Check>
          <Check name="marketingOptIn" checked={marketing} onChange={setMarketing}>{t.marketing}</Check>
          <p className="font-sans text-xs leading-relaxed text-white/65">{t.privateNote}</p>
          <p className="font-sans text-xs leading-relaxed text-white/65">{t.mlsNote}</p>
        </fieldset>

        {status === "error" && err && <p className="font-sans text-sm text-red-400" role="alert">{err}</p>}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="group flex w-full items-center justify-center gap-3 bg-gold py-4 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-all hover:opacity-90 disabled:opacity-60"
        >
          {status === "submitting" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          {status === "submitting" ? t.submitting : t.submit}
        </button>
      </form>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{title}</legend>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Field({
  label, hint, full, children,
}: { label: string; hint?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">{label}</span>
      {children}
      {hint && <p className="font-sans text-xs leading-snug text-white/70">{hint}</p>}
    </label>
  );
}

function Check({
  name, checked, onChange, required, children,
}: { name: string; checked: boolean; onChange: (v: boolean) => void; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 font-sans text-sm leading-relaxed text-white/75">
      <input
        type="checkbox"
        name={name}
        required={required}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 flex-shrink-0 accent-gold"
      />
      <span>{children}{required ? " *" : ""}</span>
    </label>
  );
}

function TextToggle({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <details className="ml-7 mt-2">
      <summary className="cursor-pointer font-mono text-xs uppercase tracking-[0.12em] text-gold hover:text-white">{label}</summary>
      <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-xs leading-relaxed text-white/65">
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
    <Field label={label} hint={hint} full={full}>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => ref.current?.click()}
          className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-gold/60 hover:text-white"
        >
          <Upload size={13} />
          {chooseLabel}
        </button>
        {files.length > 0 && (
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-gold">{countLabel(files.length)}</span>
        )}
      </div>
      <input
        ref={ref}
        type="file"
        name={fieldName}
        accept={accept}
        multiple
        onChange={(e) => onFiles(Array.from(e.target.files ?? []))}
        className="hidden"
      />
    </Field>
  );
}
