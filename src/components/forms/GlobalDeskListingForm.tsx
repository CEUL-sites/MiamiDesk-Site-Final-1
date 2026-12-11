import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, Lock, MessageCircle, Send, ShieldCheck, Upload, X } from "lucide-react";
import { pushEvent, trackLead } from "../../lib/analytics";
import { submitWithBackup } from "../../lib/leadNotify";
import {
  compressPropertyImages,
  MAX_PORTAL_IMAGES,
  type CurrencyCode,
  type GlobalCountry,
} from "../../lib/globalInventory";

type Lang = "es" | "en";

const FORM_NAME = "global-desk-listing";
const WA_US = "https://wa.me/19548656622";
const WA_ES = "https://wa.me/34646853078";

// Bilingual labels. Spanish is primary; English mirrors via toggle.
const L = {
  es: {
    kicker: "Solicitud · Miami Global Desk",
    title: "Presente una oportunidad inmobiliaria internacional cualificada",
    intro:
      "Para agentes, agencias, promotores y otros profesionales inmobiliarios que representan propiedades en su mercado local. Registre un inmueble para revisión y activación en el buscador autorizado, solicite materiales para el propietario o proponga una relación profesional con Miami Global Desk.",
    // Q1
    q1: "¿Cómo representa esta oportunidad?",
    q1opts: [
      ["agent", "Agente inmobiliario individual"],
      ["professional", "Otro profesional inmobiliario local cualificado"],
      ["agency", "Agencia / brokerage inmobiliario"],
      ["developer", "Promotor / organización de ventas autorizada"],
      ["owner", "Propietario que solicita una introducción profesional local"],
    ],
    // Q2
    q2: "¿Qué necesita hoy?",
    q2opts: [
      ["activation", "Presentar un inmueble cualificado para posicionamiento hacia el sur de Florida"],
      ["materials", "Solicitar materiales del sur de Florida para presentar al propietario"],
      ["partner", "Analizar una relación profesional, de agencia o de promoción"],
    ],
    ownerPath: "Solicitar una introducción a un profesional local cualificado",
    ownerTitle: "Solicite una introducción a un profesional local",
    ownerIntro:
      "Revisaremos su mercado y sus necesidades y, cuando corresponda, facilitaremos una introducción a un profesional local cualificado. Usted decide libremente si desea contratarlo.",
    ownerAuthorization:
      "Confirmo que soy propietario o que tengo autorización válida para solicitar esta introducción profesional local.",
    ownerSuccess:
      "Recibido. Revisaremos su solicitud y, cuando corresponda, facilitaremos una introducción privada a un profesional local cualificado.",
    // Submitter block
    submitterBlock: "Datos del solicitante",
    name: "Nombre",
    company: "Empresa / agencia / organización",
    email: "Correo electrónico",
    phone: "WhatsApp / teléfono (con código de país)",
    jurisdiction: "Jurisdicción (país + región)",
    // Agency / agent
    license: "Licencia / registro / credencial profesional",
    licenseHint: "Permite verificar la capacidad profesional y estructurar la cooperación adecuada.",
    existingMandate: "¿Mandato existente?",
    exclusiveAvailable: "¿Exclusiva disponible?",
    yes: "Sí",
    no: "No",
    // Developer
    projectName: "Nombre del proyecto / promoción",
    units: "Número de unidades",
    // Count
    propertyCount: "Número de inmuebles que desea presentar",
    propertyCountHint: "Un número o un rango (1, 3–5, 10+).",
    // Plan interest
    planInterest: "Plan de interés (opcional)",
    planOpts: [
      ["", "Seleccione…"],
      ["single_property", "Activación de una propiedad"],
      ["agency", "Relación de agencia / cartera"],
      ["developer_desk", "Desk de promotor"],
    ],
    // Property block
    propertyBlock: "Datos de la propiedad y cooperación",
    country: "País / mercado",
    countryOpts: [
      ["", "Seleccione…"],
      ["Spain", "España"],
      ["Venezuela", "Venezuela"],
      ["Caribbean", "Caribe"],
      ["Latin America", "Latinoamérica"],
      ["Europe", "Europa"],
      ["Other", "Otro"],
    ] as const,
    region: "Ciudad / enclave",
    regionPlaceholder: "ej. Madrid · Salamanca, Marbella, Caracas, Punta Cana",
    propertyTitle: "Título de la propiedad",
    propertyTitlePlaceholder: "ej. Ático reformado de 4 dormitorios en Salamanca",
    location: "Zona pública de referencia (ciudad, barrio, país)",
    locationPlaceholder: "ej. Salamanca, Madrid, España",
    exactAddress: "Dirección exacta del inmueble",
    exactAddressBadge: "Privado — nunca se publica sin aprobación",
    exactAddressHint: "Se conserva de forma privada para la verificación del corretaje y nunca se muestra públicamente sin su aprobación expresa.",
    type: "Tipo",
    typeOpts: [
      ["", "Seleccione…"],
      ["apartment", "Apartamento"],
      ["villa", "Villa"],
      ["penthouse", "Ático"],
      ["new_build", "Obra nueva"],
      ["plot", "Parcela / solar"],
      ["other", "Otro"],
    ],
    condition: "Obra nueva o segunda mano",
    conditionOpts: [
      ["", "Seleccione…"],
      ["new_build", "Obra nueva"],
      ["resale", "Segunda mano"],
    ],
    currency: "Divisa",
    askingPrice: "Precio / valor de salida",
    askingPriceHint: "Precio de la propiedad (sin símbolos necesarios si indica divisa).",
    bedrooms: "Dormitorios",
    bathrooms: "Baños",
    builtArea: "Superficie construida (m²)",
    plotArea: "Superficie de parcela (m²) (si aplica)",
    cooperationCommission: "Comisión de cooperación / referido ofrecida a agentes de Miami",
    cooperationBadge: "Privado — requiere acuerdo escrito",
    cooperationPlaceholder: "Confirmada en privado por escrito (ej. reparto de cooperación o referido)",
    cooperationHint:
      "Información estrictamente privada. Nunca se muestra en el buscador ni en el MLS; sirve para preparar el acuerdo bilateral escrito antes de cualquier presentación.",
    features: "Características destacadas (texto libre)",
    description: "Descripción / observaciones",
    images: "Fotografías de la propiedad",
    imagesHint: `Hasta ${MAX_PORTAL_IMAGES} fotografías. Se optimizan automáticamente antes de enviarse.`,
    photoLimitReached: `Límite máximo de ${MAX_PORTAL_IMAGES} fotografías alcanzado.`,
    removePhoto: "Quitar fotografía",
    documents: "Planos / documentos (opcional)",
    documentsHint: "Selección múltiple.",
    timeline: "Plazo de listado deseado",
    chooseFiles: "Seleccionar archivos",
    addPhotos: "Añadir fotografías",
    filesSelected: (n: number) => `${n} archivo(s) seleccionado(s)`,
    photosCount: (n: number) => `${n} / ${MAX_PORTAL_IMAGES} fotografías`,
    // Checkboxes
    authorization:
      "Confirmo que soy propietario o que tengo autorización o mandato válido para presentar esta propiedad y autorizar su revisión para una posible activación internacional, sujeta a requisitos de corretaje, plataforma y cumplimiento.",
    consent: "Entiendo que todos los términos comerciales se tratan de forma privada.",
    portalConsent:
      "Autorizo que, una vez revisada y aprobada por Carlos Uzcategui y United Realty Group, la ficha resumida y las fotografías seleccionadas se muestren en el buscador de Miami Global Desk (los datos de contacto privados, la dirección exacta y la comisión de cooperación nunca se publican).",
    submit: "Enviar solicitud",
    submitting: "Optimizando y enviando…",
    success:
      "Recibido. Nuestro equipo revisará la oportunidad y responderá con el encaje, el estado de aprobación y la ruta profesional recomendada.",
    refLabel: "Referencia de propiedad",
    refPending: "Pendiente de revisión por Carlos Uzcategui · United Realty Group",
    waConfirmCta: "Confirmar registro con Carlos por WhatsApp",
    errAuth: "Debe confirmar la autorización y el consentimiento para continuar.",
    errImages: "Añada al menos una fotografía de la propiedad.",
    errGeneric: "No se pudo enviar. Escriba por WhatsApp o correo.",
    errTimeout: "La solicitud expiró. Escriba a Carlos por WhatsApp.",
    optional: "(opcional)",
    select: "Seleccione…",
  },
  en: {
    kicker: "Request · Miami Global Desk",
    title: "Present a Qualified International Real Estate Opportunity",
    intro:
      "For agents, agencies, developers, and other real estate professionals representing property in their local markets. Register a listing for review and authorized portal display, request owner-facing materials, or propose a professional relationship with Miami Global Desk.",
    q1: "How do you represent this opportunity?",
    q1opts: [
      ["agent", "Individual real estate agent"],
      ["professional", "Other qualified local real estate professional"],
      ["agency", "Real estate agency / brokerage"],
      ["developer", "Developer / authorized sales organization"],
      ["owner", "Property owner seeking a local-professional introduction"],
    ],
    q2: "What do you need today?",
    q2opts: [
      ["activation", "Present a qualified listing for South Florida positioning"],
      ["materials", "Request owner-facing South Florida mandate materials"],
      ["partner", "Discuss a professional, agency, or developer relationship"],
    ],
    ownerPath: "Request an introduction to a qualified local professional",
    ownerTitle: "Request a local-professional introduction",
    ownerIntro:
      "We will review your market and needs and, where appropriate, facilitate an introduction to a qualified local professional. You remain free to decide whether to retain that professional.",
    ownerAuthorization:
      "I confirm that I am the property owner or have valid authority to request this local-professional introduction.",
    ownerSuccess:
      "Received. We will review your request and, where appropriate, facilitate a private introduction to a qualified local professional.",
    submitterBlock: "Submitter details",
    name: "Name",
    company: "Company / agency / organization",
    email: "Email",
    phone: "WhatsApp / phone (country code)",
    jurisdiction: "Jurisdiction (country + region)",
    license: "License / registration / professional credential",
    licenseHint: "Used to verify professional capacity and structure the appropriate cooperation path.",
    existingMandate: "Existing mandate?",
    exclusiveAvailable: "Exclusive available?",
    yes: "Yes",
    no: "No",
    projectName: "Project / development name",
    units: "Number of units",
    propertyCount: "Number of properties you intend to present",
    propertyCountHint: "A single number or a range (1, 3–5, 10+).",
    planInterest: "Plan interest (optional)",
    planOpts: [
      ["", "Select…"],
      ["single_property", "Single-property activation"],
      ["agency", "Agency / portfolio relationship"],
      ["developer_desk", "Developer Desk"],
    ],
    propertyBlock: "Property details & private cooperation terms",
    country: "Country / market",
    countryOpts: [
      ["", "Select…"],
      ["Spain", "Spain"],
      ["Venezuela", "Venezuela"],
      ["Caribbean", "Caribbean"],
      ["Latin America", "Latin America"],
      ["Europe", "Europe"],
      ["Other", "Other"],
    ] as const,
    region: "City / enclave",
    regionPlaceholder: "e.g. Madrid · Salamanca, Marbella, Caracas, Punta Cana",
    propertyTitle: "Property title",
    propertyTitlePlaceholder: "e.g. Renovated 4-Bedroom Penthouse in Salamanca",
    location: "Public area / neighborhood (city, zone, country)",
    locationPlaceholder: "e.g. Salamanca, Madrid, Spain",
    exactAddress: "Exact property address",
    exactAddressBadge: "Private — never shown publicly without approval",
    exactAddressHint: "Retained privately for brokerage verification and never shown publicly unless you explicitly approve display.",
    type: "Type",
    typeOpts: [
      ["", "Select…"],
      ["apartment", "Apartment"],
      ["villa", "Villa"],
      ["penthouse", "Penthouse"],
      ["new_build", "New-build"],
      ["plot", "Plot"],
      ["other", "Other"],
    ],
    condition: "New-build or resale",
    conditionOpts: [
      ["", "Select…"],
      ["new_build", "New-build"],
      ["resale", "Resale"],
    ],
    currency: "Currency",
    askingPrice: "Asking price / value",
    askingPriceHint: "Property asking price (currency selected alongside).",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    builtArea: "Built area (m²)",
    plotArea: "Plot area (m²) (if applicable)",
    cooperationCommission: "Cooperation / referral commission offered to cooperating Miami agents",
    cooperationBadge: "Private — written agreement required",
    cooperationPlaceholder: "Confirmed privately in writing (e.g. co-broke split or referral terms)",
    cooperationHint:
      "Strictly private. Never published on the search portal or through an MLS; used to structure a written bilateral cooperation or referral agreement before any buyer introduction.",
    features: "Key features (free text)",
    description: "Description / remarks",
    images: "Property photographs",
    imagesHint: `Up to ${MAX_PORTAL_IMAGES} photos. Automatically compressed for fast upload.`,
    photoLimitReached: `Maximum of ${MAX_PORTAL_IMAGES} photos reached.`,
    removePhoto: "Remove photo",
    documents: "Floor plans / documents (optional)",
    documentsHint: "Multiple files.",
    timeline: "Desired listing timeline",
    chooseFiles: "Choose files",
    addPhotos: "Add photos",
    filesSelected: (n: number) => `${n} file(s) selected`,
    photosCount: (n: number) => `${n} / ${MAX_PORTAL_IMAGES} photos`,
    authorization:
      "I confirm that I own this property or have valid authority or mandate to present it and authorize its review for possible international activation, subject to brokerage, platform, and compliance requirements.",
    consent: "I understand all commercial terms are handled privately.",
    portalConsent:
      "I authorize public display of the property summary and selected photographs in the Miami Global Desk search portal after brokerage review and approval by Carlos Uzcategui and United Realty Group (private contact details, exact address, and cooperation commission are never published).",
    submit: "Submit request",
    submitting: "Optimizing & submitting…",
    success:
      "Received. Our team will review the opportunity and respond with the recommended fit, approval status, and professional route.",
    refLabel: "Property Reference ID",
    refPending: "Pending brokerage review by Carlos Uzcategui · United Realty Group",
    waConfirmCta: "Confirm registration with Carlos via WhatsApp",
    errAuth: "Please confirm the authorization and consent to proceed.",
    errImages: "Please add at least one property photograph.",
    errGeneric: "Could not submit. Please try WhatsApp or email.",
    errTimeout: "Request timed out. Please WhatsApp Carlos directly.",
    optional: "(optional)",
    select: "Select…",
  },
} as const;

type SubmitterType = "" | "agency" | "developer" | "owner" | "agent" | "professional";
type ListPath = "" | "activation" | "materials" | "partner" | "owner_intro";

function defaultCurrencyForCountry(country: string): CurrencyCode {
  return country === "Spain" || country === "Europe" ? "EUR" : "USD";
}

export function GlobalDeskListingForm({
  lang,
  initialCountry = "",
  initialRegion = "",
}: {
  lang: Lang;
  initialCountry?: GlobalCountry | "";
  initialRegion?: string;
}) {
  const t = L[lang];
  const [submitterType, setSubmitterType] = useState<SubmitterType>("");
  const [listPath, setListPath] = useState<ListPath>("activation");
  const [form, setForm] = useState<Record<string, string>>(() => {
    const jurisdiction = [initialCountry, initialRegion].filter(Boolean).join(" · ");
    return {
      country: initialCountry || "",
      region: initialRegion || "",
      currency: defaultCurrencyForCountry(initialCountry || ""),
      ...(jurisdiction ? { jurisdiction, location: jurisdiction } : {}),
    };
  });
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [photoLimitNotice, setPhotoLimitNotice] = useState(false);
  const [documents, setDocuments] = useState<File[]>([]);
  const [authorized, setAuthorized] = useState(false);
  const [consented, setConsented] = useState(false);
  const [portalConsent, setPortalConsent] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [err, setErr] = useState("");
  const startFired = useRef(false);
  const currencyTouched = useRef(false);
  const renderedAt = useRef(Date.now());
  const photoInputRef = useRef<HTMLInputElement>(null);

  // Sync country/region when a visitor picks a market corridor from GlobalInventoryBrowser.
  useEffect(() => {
    if (!initialCountry && !initialRegion) return;
    setForm((prev) => {
      const nextCountry = initialCountry || prev.country || "";
      const nextRegion = initialRegion || prev.region || "";
      const nextCurrency = currencyTouched.current
        ? prev.currency || defaultCurrencyForCountry(nextCountry)
        : defaultCurrencyForCountry(nextCountry);
      const nextLabel = [nextRegion, nextCountry].filter(Boolean).join(", ");
      return {
        ...prev,
        country: nextCountry,
        region: nextRegion,
        currency: nextCurrency,
        jurisdiction: prev.jurisdiction || [nextCountry, nextRegion].filter(Boolean).join(" · "),
        location: prev.location || nextLabel,
      };
    });
    setListPath((current) => (submitterType === "owner" ? "owner_intro" : current || "activation"));
  }, [initialCountry, initialRegion, submitterType]);

  // Manage live object URLs for photo thumbnails without memory leaks.
  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file));
    setImagePreviews(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  const isRepresentingProfessional = submitterType === "agency" || submitterType === "agent" || submitterType === "professional";
  const isDeveloper = submitterType === "developer";
  const isOwner = submitterType === "owner";
  const pathOptions = isOwner ? [["owner_intro", t.ownerPath] as const] : t.q2opts;
  const needsPropertyDetails = listPath === "activation";
  const showPlanInterest = listPath === "partner";

  const set = (k: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    if (k === "currency") currencyTouched.current = true;
    setForm((f) => {
      const next = { ...f, [k]: value };
      if (k === "country" && !currencyTouched.current) {
        next.currency = defaultCurrencyForCountry(value);
      }
      return next;
    });
  };

  const handleAddImages = (incoming: File[]) => {
    if (!incoming.length) return;
    setImages((prev) => {
      const merged = [...prev, ...incoming];
      if (merged.length > MAX_PORTAL_IMAGES) {
        setPhotoLimitNotice(true);
        return merged.slice(0, MAX_PORTAL_IMAGES);
      }
      setPhotoLimitNotice(false);
      return merged;
    });
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
    setPhotoLimitNotice(false);
  };

  const handleFocus = () => {
    if (startFired.current || navigator.webdriver) return;
    startFired.current = true;
    pushEvent("form_start", {
      form_name: FORM_NAME,
      page_path: window.location.pathname,
      funnel_stage: "consideration",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (needsPropertyDetails && images.length === 0) {
      setErr(t.errImages);
      setStatus("error");
      return;
    }
    if (!authorized || !consented) {
      setErr(t.errAuth);
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setErr("");

    const fd = new FormData();
    fd.append("form-name", FORM_NAME);
    fd.append("bot-field", "");
    fd.append("formRenderedAt", String(renderedAt.current));
    fd.append("submitterType", submitterType);
    fd.append("listPath", listPath);
    Object.entries(form).forEach(([k, v]) => fd.append(k, String(v ?? "")));
    fd.append("authorization", authorized ? "yes" : "");
    fd.append("consent", consented ? "yes" : "");
    fd.append("portalConsent", portalConsent ? "yes" : "no");
    fd.append("language", lang);
    fd.append("sourcePage", window.location.pathname);
    images.slice(0, MAX_PORTAL_IMAGES).forEach((file) => fd.append("images", file, file.name));
    documents.forEach((file) => fd.append("documents", file, file.name));

    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 25000);
    try {
      const compressedPhotos =
        needsPropertyDetails && images.length > 0
          ? await compressPropertyImages(images, MAX_PORTAL_IMAGES)
          : [];

      // Start the approval-gate inventory submission in parallel with the dual lead path.
      const inventoryPromise: Promise<{ ok?: boolean; id?: string } | null> = needsPropertyDetails
        ? fetch("/.netlify/functions/global-inventory-submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: form.name || "",
              company: form.company || "",
              email: form.email || "",
              phone: form.phone || "",
              jurisdiction: form.jurisdiction || [form.country, form.region].filter(Boolean).join(" · "),
              country: form.country || "",
              region: form.region || "",
              location: form.location || form.region || "",
              propertyTitle: form.propertyTitle || "",
              exactAddress: form.exactAddress || "",
              type: form.type || "",
              condition: form.condition || "",
              currency: form.currency || defaultCurrencyForCountry(form.country || ""),
              askingPrice: form.askingPrice || "",
              bedrooms: form.bedrooms || "",
              bathrooms: form.bathrooms || "",
              builtArea: form.builtArea || "",
              plotArea: form.plotArea || "",
              features: form.features || "",
              description: form.description || "",
              cooperationCommission: form.cooperationCommission || "",
              submitterType,
              listPath,
              license: form.license || "",
              existingMandate: form.existingMandate || "",
              exclusiveAvailable: form.exclusiveAvailable || "",
              projectName: form.projectName || "",
              units: form.units || "",
              propertyCount: form.propertyCount || "",
              timeline: form.timeline || "",
              portalConsent,
              photos: compressedPhotos,
              botField: "",
              formRenderedAt: String(renderedAt.current),
              sourcePage: window.location.pathname,
              language: lang,
            }),
          })
            .then((r) => (r.ok ? (r.json() as Promise<{ ok?: boolean; id?: string }>) : null))
            .catch(() => null)
        : Promise.resolve(null);

      await submitWithBackup(
        () => fetch("/", { method: "POST", body: fd, signal: ctrl.signal }),
        {
          name: form.name || "",
          email: form.email || "",
          phone: form.phone || "",
          city: form.jurisdiction || form.region || form.location || "",
          propertyAddress: form.location || form.region || "",
          message:
            `Global Desk request · ${submitterType || "—"} · ${listPath || "—"} · ` +
            `${form.country || ""} ${form.region || ""} · ${form.propertyTitle || ""} · ` +
            `Properties: ${form.propertyCount || "—"} · ${form.type || ""} · ${form.currency || ""} ${form.askingPrice || ""} · ` +
            `${images.length} image(s), ${documents.length} doc(s)`,
          sourcePage: FORM_NAME,
          formName: FORM_NAME,
          crmFields: {
            ...form,
            submitterType,
            listPath,
            portalConsent: portalConsent ? "yes" : "no",
            language: lang,
          },
          botField: "",
          formRenderedAt: String(renderedAt.current),
        },
      );

      const invResult = await inventoryPromise;
      if (invResult?.id) setReferenceId(invResult.id);

      // Auto-acknowledgment email in the submitter's chosen language.
      fetch("/.netlify/functions/lead-acknowledgment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formName: FORM_NAME,
          name: form.name || "",
          email: form.email || "",
          phone: form.phone || "",
          propertyAddress: form.location || form.region || "",
          botField: "",
          formRenderedAt: String(renderedAt.current),
          language: lang,
        }),
      }).catch(() => {});

      trackLead("seller", { form: "global-desk-listing", language: lang });
      pushEvent("form_submit_global_desk_listing", {
        language: lang,
        submitter_type: submitterType,
        country: form.country || "",
        reference_id: invResult?.id || "",
      });
      setStatus("success");
    } catch (e: unknown) {
      setErr((e as { name?: string }).name === "AbortError" ? t.errTimeout : t.errGeneric);
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  };

  if (status === "success") {
    const waBase = form.country === "Spain" || lang === "es" ? WA_ES : WA_US;
    const summaryLabel = form.propertyTitle || form.location || form.region || form.country || "International Property";
    const waText =
      lang === "es"
        ? `Hola Carlos, acabo de registrar una propiedad en Miami Global Desk: ${summaryLabel}${referenceId ? ` (Ref. ${referenceId})` : ""}. Quedo atento para revisar la aprobación y los términos de cooperación por escrito.`
        : `Hello Carlos, I just registered a property on Miami Global Desk: ${summaryLabel}${referenceId ? ` (Ref. ${referenceId})` : ""}. I am ready to review approval and written cooperation terms.`;

    return (
      <div className="border border-gold/30 bg-white/[0.04] p-8 text-center sm:p-10">
        <CheckCircle2 size={40} className="mx-auto text-gold" />
        <p className="mx-auto mt-5 max-w-xl font-serif text-xl leading-relaxed text-white">
          {isOwner ? t.ownerSuccess : t.success}
        </p>

        {referenceId && (
          <div className="mx-auto mt-6 max-w-md border border-gold/40 bg-navy/70 px-5 py-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">{t.refLabel}</p>
            <p className="mt-1 font-mono text-xl font-bold tracking-[0.12em] text-gold">{referenceId}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 font-sans text-xs text-white/75">
              <ShieldCheck size={14} className="text-gold" aria-hidden="true" />
              {t.refPending}
            </p>
          </div>
        )}

        <div className="mt-7">
          <a
            href={`${waBase}?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
          >
            <MessageCircle size={15} aria-hidden="true" />
            {t.waConfirmCta}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-white/10 bg-white/[0.02]">
      <div className="border-b border-white/10 bg-white/[0.03] px-6 py-6 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.kicker}</p>
        <h3 className="mt-2 font-serif text-2xl text-white md:text-3xl">{isOwner ? t.ownerTitle : t.title}</h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-white/55">{isOwner ? t.ownerIntro : t.intro}</p>
      </div>

      <form
        name={FORM_NAME}
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
        onFocus={handleFocus}
        className="space-y-8 p-6 md:p-8"
      >
        <input type="hidden" name="form-name" value={FORM_NAME} />
        <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
        </div>

        {/* Q1 — Submitter type (routes the rest) */}
        <fieldset>
          <legend className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
            {t.q1} *
          </legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {t.q1opts.map(([val, label]) => (
              <label
                key={val}
                className={`flex cursor-pointer items-center gap-3 border px-4 py-3 font-sans text-sm transition-colors ${
                  submitterType === val
                    ? "border-gold bg-gold/10 text-white"
                    : "border-white/12 text-white/65 hover:border-gold/40"
                }`}
              >
                <input
                  type="radio"
                  name="submitterType"
                  value={val}
                  required
                  checked={submitterType === val}
                  onChange={() => {
                    const nextType = val as SubmitterType;
                    setSubmitterType(nextType);
                    if (nextType === "owner") {
                      setListPath("owner_intro");
                    } else if (listPath === "owner_intro" || !listPath) {
                      setListPath("activation");
                    }
                  }}
                  className="h-4 w-4 flex-shrink-0 accent-gold"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* Q2 — Engagement path */}
        <fieldset>
          <legend className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
            {t.q2} *
          </legend>
          <div className="mt-4 space-y-2">
            {pathOptions.map(([val, label]) => (
              <label
                key={val}
                className={`flex cursor-pointer items-center gap-3 border px-4 py-3 font-sans text-sm transition-colors ${
                  listPath === val
                    ? "border-gold bg-gold/10 text-white"
                    : "border-white/12 text-white/65 hover:border-gold/40"
                }`}
              >
                <input
                  type="radio"
                  name="listPath"
                  value={val}
                  required
                  checked={listPath === val}
                  onChange={() => setListPath(val as ListPath)}
                  className="h-4 w-4 flex-shrink-0 accent-gold"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* Submitter block */}
        <div className="border-t border-white/10 pt-7">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
            {t.submitterBlock}
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={`${t.name} *`}>
              <input required name="name" type="text" className="form-input-dark" value={form.name || ""} onChange={set("name")} />
            </Field>
            <Field label={t.company}>
              <input name="company" type="text" className="form-input-dark" value={form.company || ""} onChange={set("company")} />
            </Field>
            <Field label={`${t.email} *`}>
              <input required name="email" type="email" className="form-input-dark" value={form.email || ""} onChange={set("email")} />
            </Field>
            <Field label={`${t.phone} *`}>
              <input required name="phone" type="tel" placeholder="+34 600 000 000" className="form-input-dark" value={form.phone || ""} onChange={set("phone")} />
            </Field>
            <Field label={`${t.jurisdiction} *`} full>
              <input required name="jurisdiction" type="text" placeholder="España · Madrid" className="form-input-dark" value={form.jurisdiction || ""} onChange={set("jurisdiction")} />
            </Field>
          </div>
        </div>

        {/* Conditional: agent, agency, or other qualified real estate professional */}
        {isRepresentingProfessional && (
          <div className="border-t border-white/10 pt-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {/* License number keeps referral cooperation broker-to-broker. */}
              <Field label={`${t.license} *`} hint={t.licenseHint} full>
                <input required name="license" type="text" className="form-input-dark" value={form.license || ""} onChange={set("license")} />
              </Field>
              <YesNo label={t.existingMandate} name="existingMandate" t={t} value={form.existingMandate || ""} onChange={set("existingMandate")} />
              <YesNo label={t.exclusiveAvailable} name="exclusiveAvailable" t={t} value={form.exclusiveAvailable || ""} onChange={set("exclusiveAvailable")} />
            </div>
          </div>
        )}

        {/* Conditional: developer */}
        {isDeveloper && (
          <div className="border-t border-white/10 pt-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={t.projectName}>
                <input name="projectName" type="text" className="form-input-dark" value={form.projectName || ""} onChange={set("projectName")} />
              </Field>
              <Field label={`${t.units} *`}>
                <input required name="units" type="text" className="form-input-dark" value={form.units || ""} onChange={set("units")} />
              </Field>
            </div>
          </div>
        )}

        {/* Property count is needed only for activation or a portfolio partnership. */}
        {(needsPropertyDetails || listPath === "partner") && (
          <div className="border-t border-white/10 pt-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={t.propertyCount} hint={t.propertyCountHint}>
                <input name="propertyCount" type="text" placeholder="1, 3–5, 10+" className="form-input-dark" value={form.propertyCount || ""} onChange={set("propertyCount")} />
              </Field>
              {showPlanInterest && (
                <Field label={t.planInterest}>
                  <select name="planInterest" className="form-input-dark w-full" value={form.planInterest || ""} onChange={set("planInterest")}>
                    {t.planOpts.map(([val, label]) => (
                      <option key={label} value={val}>{label}</option>
                    ))}
                  </select>
                </Field>
              )}
            </div>
          </div>
        )}

        {/* Property details are requested only for an actual mandate activation. */}
        {needsPropertyDetails && (
          <div className="border-t border-white/10 pt-7">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
              {t.propertyBlock}
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={`${t.propertyTitle} *`} full>
                <input
                  required
                  name="propertyTitle"
                  type="text"
                  placeholder={t.propertyTitlePlaceholder}
                  className="form-input-dark"
                  value={form.propertyTitle || ""}
                  onChange={set("propertyTitle")}
                />
              </Field>
              <Field label={`${t.country} *`}>
                <select required name="country" className="form-input-dark w-full" value={form.country || ""} onChange={set("country")}>
                  {t.countryOpts.map(([val, label]) => (
                    <option key={label} value={val}>{label}</option>
                  ))}
                </select>
              </Field>
              <Field label={`${t.region} *`}>
                <input
                  required
                  name="region"
                  type="text"
                  placeholder={t.regionPlaceholder}
                  className="form-input-dark"
                  value={form.region || ""}
                  onChange={set("region")}
                />
              </Field>
              <Field label={`${t.location} *`} full>
                <input
                  required
                  name="location"
                  type="text"
                  placeholder={t.locationPlaceholder}
                  className="form-input-dark"
                  value={form.location || ""}
                  onChange={set("location")}
                />
              </Field>
              <Field
                label={t.exactAddress}
                privateBadge={t.exactAddressBadge}
                hint={t.exactAddressHint}
                full
              >
                <input
                  name="exactAddress"
                  type="text"
                  className="form-input-dark"
                  value={form.exactAddress || ""}
                  onChange={set("exactAddress")}
                />
              </Field>
              <Field label={`${t.type} *`}>
                <select required name="type" className="form-input-dark w-full" value={form.type || ""} onChange={set("type")}>
                  {t.typeOpts.map(([val, label]) => (
                    <option key={label} value={val}>{label}</option>
                  ))}
                </select>
              </Field>
              <Field label={t.condition}>
                <select name="condition" className="form-input-dark w-full" value={form.condition || ""} onChange={set("condition")}>
                  {t.conditionOpts.map(([val, label]) => (
                    <option key={label} value={val}>{label}</option>
                  ))}
                </select>
              </Field>
              <Field label={`${t.currency} *`}>
                <select required name="currency" className="form-input-dark w-full" value={form.currency || "USD"} onChange={set("currency")}>
                  <option value="EUR">EUR (€)</option>
                  <option value="USD">USD ($)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </Field>
              <Field label={`${t.askingPrice} *`} hint={t.askingPriceHint}>
                <input required name="askingPrice" type="text" placeholder="2,450,000" className="form-input-dark" value={form.askingPrice || ""} onChange={set("askingPrice")} />
              </Field>
              <Field label={t.bedrooms}>
                <input name="bedrooms" type="text" inputMode="numeric" className="form-input-dark" value={form.bedrooms || ""} onChange={set("bedrooms")} />
              </Field>
              <Field label={t.bathrooms}>
                <input name="bathrooms" type="text" inputMode="numeric" className="form-input-dark" value={form.bathrooms || ""} onChange={set("bathrooms")} />
              </Field>
              <Field label={`${t.builtArea} *`}>
                <input required name="builtArea" type="text" inputMode="numeric" className="form-input-dark" value={form.builtArea || ""} onChange={set("builtArea")} />
              </Field>
              <Field label={t.plotArea}>
                <input name="plotArea" type="text" inputMode="numeric" className="form-input-dark" value={form.plotArea || ""} onChange={set("plotArea")} />
              </Field>
              <Field
                label={t.cooperationCommission}
                privateBadge={t.cooperationBadge}
                hint={t.cooperationHint}
                full
              >
                <input
                  name="cooperationCommission"
                  type="text"
                  placeholder={t.cooperationPlaceholder}
                  className="form-input-dark"
                  value={form.cooperationCommission || ""}
                  onChange={set("cooperationCommission")}
                />
              </Field>
              <Field label={t.features} full>
                <input name="features" type="text" className="form-input-dark" value={form.features || ""} onChange={set("features")} />
              </Field>
              <Field label={`${t.description} *`} full>
                <textarea required name="description" rows={5} className="form-input-dark" value={form.description || ""} onChange={set("description")} />
              </Field>

              {/* Photo uploader with live thumbnails & strict 6-photo cap */}
              <div className="flex flex-col gap-2 sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                    {t.images} *
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
                    {t.photosCount(images.length)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={images.length >= MAX_PORTAL_IMAGES}
                    onClick={() => photoInputRef.current?.click()}
                    className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-gold/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Upload size={13} aria-hidden="true" />
                    {images.length > 0 ? t.addPhotos : t.chooseFiles}
                  </button>
                  <p className="font-sans text-xs leading-snug text-white/65">{t.imagesHint}</p>
                </div>
                {photoLimitNotice && (
                  <p className="font-sans text-xs text-gold">{t.photoLimitReached}</p>
                )}
                <input
                  ref={photoInputRef}
                  type="file"
                  name="images"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    handleAddImages(Array.from(e.target.files ?? []));
                    e.target.value = "";
                  }}
                  className="hidden"
                />
                {imagePreviews.length > 0 && (
                  <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {imagePreviews.map((url, idx) => (
                      <div
                        key={url}
                        className="group relative aspect-[16/10] overflow-hidden border border-white/15 bg-navy/60"
                      >
                        <img
                          src={url}
                          alt={images[idx]?.name || `Photo ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-1.5 left-1.5 bg-navy-deep/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white/85">
                          #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          aria-label={`${t.removePhoto} ${idx + 1}`}
                          className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center bg-navy-deep/85 text-white/85 transition-colors hover:bg-red-600 hover:text-white"
                        >
                          <X size={14} aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <FileField
                label={`${t.documents}`}
                hint={t.documentsHint}
                chooseLabel={t.chooseFiles}
                countLabel={t.filesSelected}
                accept="image/*,application/pdf,.pdf,.doc,.docx"
                fieldName="documents"
                files={documents}
                onFiles={setDocuments}
                full
              />
              <Field label={t.timeline} full>
                <input name="timeline" type="text" className="form-input-dark" value={form.timeline || ""} onChange={set("timeline")} />
              </Field>
            </div>
          </div>
        )}

        {/* Authorization + consent */}
        <div className="space-y-4 border-t border-white/10 pt-7">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              name="authorization"
              className="mt-0.5 h-4 w-4 flex-shrink-0 accent-gold"
              checked={authorized}
              onChange={(e) => setAuthorized(e.target.checked)}
            />
            <span className="font-sans text-xs leading-relaxed text-white/55">{isOwner ? t.ownerAuthorization : t.authorization} *</span>
          </label>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              className="mt-0.5 h-4 w-4 flex-shrink-0 accent-gold"
              checked={consented}
              onChange={(e) => setConsented(e.target.checked)}
            />
            <span className="font-sans text-xs leading-relaxed text-white/55">{t.consent} *</span>
          </label>
          {needsPropertyDetails && (
            <label className="flex items-start gap-3 border border-gold/20 bg-gold/[0.04] p-3.5">
              <input
                type="checkbox"
                name="portalConsent"
                className="mt-0.5 h-4 w-4 flex-shrink-0 accent-gold"
                checked={portalConsent}
                onChange={(e) => setPortalConsent(e.target.checked)}
              />
              <span className="font-sans text-xs leading-relaxed text-white/75">{t.portalConsent}</span>
            </label>
          )}
        </div>

        {status === "error" && err && <p className="font-sans text-sm text-red-400">{err}</p>}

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

function Field({
  label,
  hint,
  privateBadge,
  full,
  children,
}: {
  label: string;
  hint?: string;
  privateBadge?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  // The control is nested inside the <label>, giving every input/select a
  // programmatic label (implicit association) without needing per-field ids.
  return (
    <label className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <span className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
        <span>{label}</span>
        {privateBadge && (
          <span className="inline-flex items-center gap-1 border border-gold/35 bg-gold/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-gold">
            <Lock size={10} aria-hidden="true" />
            {privateBadge}
          </span>
        )}
      </span>
      {children}
      {hint && <p className="font-sans text-xs leading-snug text-white/70">{hint}</p>}
    </label>
  );
}

function YesNo({
  label, name, value, onChange, t,
}: {
  label: string; name: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  t: (typeof L)[Lang];
}) {
  return (
    <Field label={label}>
      <select name={name} className="form-input-dark w-full" value={value} onChange={onChange}>
        <option value="">{t.select}</option>
        <option value="yes">{t.yes}</option>
        <option value="no">{t.no}</option>
      </select>
    </Field>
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
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-gold">
            {countLabel(files.length)}
          </span>
        )}
      </div>
      <input
        ref={ref}
        type="file"
        // Explicit field name — must match the AJAX FormData keys and the
        // Netlify detection form (a label-derived name breaks under i18n).
        name={fieldName}
        accept={accept}
        multiple
        onChange={(e) => onFiles(Array.from(e.target.files ?? []))}
        className="hidden"
      />
    </Field>
  );
}
