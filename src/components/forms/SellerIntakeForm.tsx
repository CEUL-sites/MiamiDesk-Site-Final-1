import { useFormGuard } from "../../lib/useFormGuard";
import { SellerReview } from "./SellerReview";
import { Consultation, TimeRequest, meetingPreference } from "../Consultation";
import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, MapPin, Send, TrendingUp } from "lucide-react";
import { CONTACT, PUBLIC_COMPLIANCE } from "../../constants";
import { trackLead, trackFunnelEvent, pushEvent, navigateAfterTracking } from "../../lib/analytics";
import { getAttribution, getLeadSource } from "../../lib/attribution";
import { submitWithBackup } from "../../lib/leadNotify";
import { usePropertyPhotos } from "../../lib/leadPhotos";
import { PropertyPhotosField } from "./PropertyPhotosField";
import { SellerPropertyMap } from "./SellerPropertyMap";
import { loadGooglePlaces, MAPS_KEY } from "../../lib/googlePlaces";
import { getCityMarketStats, segmentPeriod } from "../../data/cityMarketStats";
import { restoreManualAddressEntry } from "../heroSellerFormModel";
import {
  formatChannelLabel,
  saveSellerPlanContext,
  type ChannelFocus,
} from "../../lib/sellerPlanContext";

const CITIES = [
  "Aventura", "Bal Harbour", "Boca Raton", "Brickell", "Coconut Grove",
  "Coral Gables", "Coral Springs", "Doral", "Fort Lauderdale", "Hallandale Beach",
  "Hialeah", "Hollywood", "Homestead", "Kendall", "Key Biscayne",
  "Miami", "Miami Beach", "Miami Lakes", "Miramar", "Palm Beach",
  "Davie", "Cooper City", "Southwest Ranches", "Pembroke Pines", "Pinecrest", "Plantation", "Pompano Beach", "South Miami",
  "Sunny Isles Beach", "Sunrise", "Weston", "West Palm Beach",
  "Boynton Beach", "Delray Beach", "Lighthouse Point", "Palm Beach Gardens",
  "Royal Palm Beach", "Tamarac", "Wellington", "Other",
];

const VALUE_BANDS = [
  "Not sure yet", "Under $500K", "$500K – $1M", "$1M – $2M", "$2M – $5M", "$5M – $10M", "$10M – $25M", "$25M+",
];

const INITIAL: Record<string, string> = {
  name: "", email: "", phone: "", propertyAddress: "", city: "",
  valueBand: "", occupancy: "", timeline: "", priorListing: "",
  preferredContact: "Email", source: "seller-intake",
  lat: "", lng: "", placeId: "", messagingConsent: "no",
};

// minimumFractionDigits set explicitly — older ICU defaults it to 2 for
// currency and throws RangeError when min > max, killing prerendering.
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });

function encodeForm(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

// Best-effort city detection from free-typed address text (e.g. "...,
// Weston, FL 33331") — the fallback for visitors who type their address
// instead of choosing a Google Places suggestion, so step 1 never depends
// on Places actually working.
function matchCityFromAddress(address: string): string {
  const lower = address.toLowerCase();
  return CITIES.filter((c) => c !== "Other" && lower.includes(c.toLowerCase()))
    .sort((a, b) => b.length - a.length)[0] ?? "";
}

function journalConversionSource(defaultSource: string): string {
  if (typeof window === "undefined") return defaultSource;
  const params = new URLSearchParams(window.location.search);
  const clean = (key: string) => (params.get(key) ?? "").replace(/[^a-z0-9_-]/gi, "").slice(0, 80);
  const origin = clean("journal_origin");
  const offer = clean("journal_offer");
  const cta = clean("journal_cta");
  if (!origin || !offer || !cta) return defaultSource;
  return `${defaultSource}|journal:${origin}|offer:${offer}|cta:${cta}`.slice(0, 200);
}

export function SellerIntakeForm({ sourcePage = "seller-intake", es=false }: { sourcePage?: string; es?:boolean } = {}) {
  const guard=useFormGuard();
  const [answers,update]=useState<Record<string,string>>({});
  const [focusChannel, setFocusChannel] = useState<ChannelFocus>("local");
  const [hasNetScenario, setHasNetScenario] = useState(false);
  const [confirmed,confirm]=useState(false);
  const [time,requestTime]=useState(false);
  const locked=useRef(false);
  const contactSectionRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const t=(en:string,sp:string)=>es?sp:en;
  const [effectiveSourcePage] = useState(() => journalConversionSource(sourcePage));
  const [form, setForm] = useState<Record<string, string>>({ ...INITIAL, source: effectiveSourcePage });
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [err, setErr] = useState("");
  const [stepErr, setStepErr] = useState("");
  const mapSectionRef = useRef<HTMLHeadingElement>(null);
  const placesListener = useRef<google.maps.MapsEventListener | null>(null);
  const pendingMatch = useRef<((match: Record<string, string> | null) => void) | null>(null);
  const [matching, setMatching] = useState(false);
  const photos = usePropertyPhotos();
  const addressRef = useRef<HTMLInputElement>(null);
  const formStartFired = useRef(false);
  const renderedAt = useRef(Date.now());

  // Lazy routes mount after navigation; restore the contact target after the
  // form exists, including when React replaces the prerendered page.
  useEffect(() => {
    if (window.location.hash !== "#contact") return;
    const frame = window.requestAnimationFrame(() => {
      const section = document.getElementById("contact");
      if (section) window.scrollTo({
        top: Math.max(0, section.getBoundingClientRect().top + window.scrollY - 96),
        behavior: "instant",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const placesInput = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (step === 2) mapSectionRef.current?.focus();
    return () => {
      pendingMatch.current?.(null);
      placesListener.current?.remove();
      placesListener.current = null;
      placesInput.current = null;
    };
  }, [step]);

  const handleFormFocus = () => {
    if (formStartFired.current || navigator.webdriver) return;
    formStartFired.current = true;
    pushEvent("form_start", {
      form_name: "seller-intake",
      page_path: window.location.pathname,
      funnel_stage: "bottom_funnel",
    });
  };

  // Market snapshot for the step-2 interstitial — official MIAMI REALTORS®
  // closed-sales figures (src/data/cityMarketStats.ts), looked up locally.
  const snapshot = form.city && form.city !== "Other" ? getCityMarketStats(form.city) : null;
  const snapshotSeg = snapshot
    ? (() => {
        const { county, singleFamily: sf, condoTownhome: condo } = snapshot.stats;
        const mk = (seg: NonNullable<typeof sf>, name: "single-family" | "condo/townhome") => ({
          seg,
          name,
          // Label figures with the report period they actually come from —
          // condo and Palm Beach city data is retained from the prior report.
          period: segmentPeriod(county, name === "single-family" ? "singleFamily" : "condoTownhome"),
        });
        if (answers.propertyType==="Land" || answers.propertyType==="Other") return null;
        if (answers.propertyType==="House") return sf?mk(sf,"single-family"):null;
        if (["Condo","Townhome"].includes(answers.propertyType)) return condo?mk(condo,"condo/townhome"):null;
        if (sf && condo) return sf.ytdClosedSales >= condo.ytdClosedSales
          ? mk(sf, "single-family") : mk(condo, "condo/townhome");
        return sf ? mk(sf, "single-family") : mk(condo!, "condo/townhome");
      })()
    : null;

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // Google Places Autocomplete on the step-1 address field — captures lat/lng
  // and auto-selects the city when it matches our list. Loads only when the
  // visitor focuses the address field, keeping the heavy Maps JS API off the
  // initial page load.
  const initPlaces = () => {
    const input = addressRef.current;
    // Returning to step 1 via the edit action remounts a fresh input element —
    // track the element Places is bound to (not a one-shot boolean) so the new
    // input gets autocomplete and a corrected address still refreshes lat/lng.
    if (!input || placesInput.current === input) return;
    placesInput.current = input;
    loadGooglePlaces(
      () => {
        if (!window.google?.maps?.places || addressRef.current !== input) return;
        const ac = new window.google.maps.places.Autocomplete(input, {
          types: ["address"],
          componentRestrictions: { country: ["us"] },
          fields: ["formatted_address", "geometry", "place_id", "address_components"],
        });
        placesListener.current = ac.addListener("place_changed", () => {
          if (addressRef.current !== input) return;
          const place = ac.getPlace();
          const addr = place.formatted_address ?? input.value;
          const lat = place.geometry?.location?.lat() ?? null;
          const lng = place.geometry?.location?.lng() ?? null;
          const locality = place.address_components?.find((c) => c.types.includes("locality"))?.long_name ?? "";
          const matchedCity = CITIES.find((c) => c.toLowerCase() === locality.toLowerCase()) ?? "";
          const match = {
            propertyAddress: addr,
            lat: lat != null ? String(lat) : "",
            lng: lng != null ? String(lng) : "",
            placeId: place.place_id ?? "",
            city: matchedCity || matchCityFromAddress(addr),
          };
          setForm((f) => ({ ...f, ...match }));
          pendingMatch.current?.(match);
        });
      },
      () => {
        window.requestAnimationFrame(() => {
          restoreManualAddressEntry(addressRef.current, t("Street address or building name","Dirección o nombre del edificio"));
        });
      },
    );
  };

  const handleStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    const input = addressRef.current;
    if (!input || pendingMatch.current) return;
    // Places writes the suggestion to the input before its details arrive.
    // Read the visible selection before a React render can replace it.
    const visible = input.value.trim();
    let selected = form;
    if (visible && visible !== form.propertyAddress.trim()) {
      selected = { ...form, propertyAddress: visible, city: matchCityFromAddress(visible) || (form.placeId ? "" : form.city), lat: "", lng: "", placeId: "" };
      setForm(selected);
      if (placesListener.current) {
        setMatching(true);
        const match = await new Promise<Record<string, string> | null>((resolve) => {
          const timer = window.setTimeout(() => pendingMatch.current?.(null), 4000);
          pendingMatch.current = (value) => {
            window.clearTimeout(timer);
            pendingMatch.current = null;
            resolve(value);
          };
        });
        if (addressRef.current !== input) return;
        setMatching(false);
        if (match) selected = { ...selected, ...match };
      }
    }
    const address = visible ? selected.propertyAddress.trim() : "";
    if (!address) {
      setStepErr(t("Please enter the property address to continue.","Indique la dirección para continuar."));
      return;
    }
    // City is a convenience for the step-2 market-snapshot lookup, not a hard
    // gate — it previously only ever got set by picking a Google Places
    // suggestion, so a visitor who typed a full address by hand (very common,
    // and the only option whenever Places is slow, unavailable, or doesn't
    // recognize the locality) was stuck on step 1 indefinitely. Fall back to
    // matching a city name in the typed address, then "Other", so entering an
    // address always lets you continue.
    const city = selected.city || matchCityFromAddress(address) || "Other";
    setStepErr("");
    setForm((f) => ({ ...f, ...selected, city, propertyAddress: address }));

    // Record the partial lead immediately — even if the visitor never
    // completes step 2, Carlos sees the address in the lead sheet.
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encodeForm({
        "form-name": "seller-valuation-step1",
        "bot-field": "",
        propertyAddress: address,
        city,
        lat: selected.lat,
        lng: selected.lng,
        placeId: selected.placeId,
        sourcePage: `${effectiveSourcePage}-step1`.slice(0, 200),
        ...getAttribution(),
      }),
    }).catch(() => {});
    trackFunnelEvent("seller_intake_step1", { city, page: effectiveSourcePage });
    pushEvent("valuation_start", { form_name: "seller-intake", page: effectiveSourcePage });

    pushEvent("property_address_entered",{form_name:"seller-intake"});
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!confirmed || locked.current) return;
    if(!form.name.trim() || (form.preferredContact!=="Email" && !form.phone.trim()) || (form.preferredContact==="WhatsApp" && form.messagingConsent!=="yes")){
      setStatus("error");
      setErr(t("Enter your name and check your contact preference. WhatsApp requires a number and messaging consent.","Indique su nombre y revise el contacto. WhatsApp requiere número y consentimiento."));
      return;
    }
    const extra={
      ...meetingPreference("valuation",time),
      language:es?"es":"en",
      sellerProfile:JSON.stringify({...answers, focusChannel, hasNetScenario}),
      propertyType:answers.propertyType||"",
      locationConfirmed:"yes",
    };
    locked.current=true;
    setStatus("submitting");
    setErr("");
    // Optional photos upload as they are picked; wait briefly for any still sending.

    const ctrl = new AbortController();
    let timeout: number | undefined;
    try {
      const photoFields = await photos.finalize(20000);
      timeout = window.setTimeout(() => ctrl.abort(), 12000);
      await submitWithBackup(
        () => fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: ctrl.signal,
        body: encodeForm({ "form-name": "seller-intake", "bot-field": "", formRenderedAt: String(renderedAt.current), ...form, ...extra, ...photoFields, sourcePage: effectiveSourcePage, ...getAttribution() }),
      }),
        {
        name: form.name, email: form.email, phone: form.phone,
        propertyAddress: form.propertyAddress, city: form.city, timeline: form.timeline,
        message: form.priorListing, sourcePage: effectiveSourcePage, formName: "seller-intake", leadSource: getLeadSource(),
        valueBand: form.valueBand, occupancy: form.occupancy,
        placeId: form.placeId, messagingConsent: form.messagingConsent,
        botField: "", formRenderedAt: String(renderedAt.current),
        crmFields: { ...extra, priorListing:form.priorListing, lat:form.lat, lng:form.lng, preferredContact: form.preferredContact, ...(photoFields.photoBatch ? photoFields : {}) },
      },
      );
      saveSellerPlanContext({
        city: form.city,
        propertyType: answers.propertyType || "",
        focusChannel,
        timeline: form.timeline,
        preferredContact: form.preferredContact,
        lang: es ? "es" : "en",
        hasNetScenario,
      });
      trackLead("seller", { form: "seller-intake", form_location: effectiveSourcePage, page: effectiveSourcePage });
      pushEvent("registration_completed",{form_name:"seller-intake",service:"valuation"});
      pushEvent("valuation_complete", { form_name: "seller-intake", page: effectiveSourcePage });
      if(es) setStatus("success"); else navigateAfterTracking("/thanks/seller");
    } catch (e: unknown) {
      locked.current=false;
      setErr(
        (e as { name?: string }).name === "AbortError"
          ? t("The request timed out. Please WhatsApp Carlos directly.","Se agotó el tiempo. Contacte a Carlos por WhatsApp.")
          : t("Could not submit. Please try WhatsApp below.","No se pudo enviar. Inténtelo por WhatsApp.")
      );
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  if (status === "success" && es) {
    return (
      <div role="status" className="border border-bone bg-white p-5 text-navy sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Solicitud recibida</p>
        <h3 className="mt-2 font-serif text-2xl text-navy-deep">Revisaremos su propiedad y su escenario de venta.</h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-navy/80">
          Le enviaremos los próximos pasos por correo o por su vía de contacto preferida. Su vista previa queda adjunta a esta consulta.
        </p>
        <div className="mt-4 rounded border border-bone bg-ivory p-4 text-left text-xs text-navy">
          <p className="font-mono uppercase tracking-[0.1em] text-gold-ink">Contexto adjunto a su revisión</p>
          <ul className="mt-2 space-y-1">
            {form.city && <li>Mercado: {form.city}</li>}
            {answers.propertyType && <li>Tipo de inmueble: {answers.propertyType}</li>}
            <li>Enfoque de canales: {formatChannelLabel(focusChannel, "es")}</li>
            {form.timeline && <li>Plazo: {form.timeline}</li>}
          </ul>
        </div>
        <Consultation initial="valuation" es />
      </div>
    );
  }
  if (status === "success") {
    return (
      <div className="border border-bone bg-white p-10 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center bg-gold/10 text-gold">
          <CheckCircle2 size={30} />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Strategy Review Requested</p>
        <h3 className="mt-3 font-serif text-2xl text-navy">Our team will review your property details.</h3>
        <p className="mt-4 font-sans text-sm leading-relaxed text-navy/70 max-w-md mx-auto">
          Our team reviews your property and selling priorities, then contacts you to arrange the strategy conversation. No listing commitment.
        </p>
        <p className="mt-6 font-sans text-sm text-navy/70">
          For immediate questions:{" "}
          <a href={es?CONTACT.whatsappUSEs:CONTACT.whatsappUS} target="_blank" rel="noopener noreferrer" className="text-gold-ink underline">
            WhatsApp {CONTACT.phoneUS}
          </a>
        </p>
      </div>
    );
  }

  const addressFirst = ["home-value", "market-data"].includes(sourcePage) && step === 1;
  const contactLinks = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
      <span className="text-white/55">{t("Prefer to talk now?","¿Prefiere hablar ahora?")}</span>
      <a href={es?CONTACT.whatsappUSEs:CONTACT.whatsappUS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center py-2 text-gold transition-colors hover:text-white">WhatsApp US +1 954-865-6622</a>
      <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center py-2 text-gold transition-colors hover:text-white">{CONTACT.email}</a>
    </div>
  );

  return (
    <div data-sticky-cta-guard ref={guard} className="border border-bone bg-white">
      <div className={`border-b border-bone bg-navy-deep px-5 sm:px-8 ${addressFirst ? "flex flex-wrap items-center justify-between gap-2 py-3" : "py-5"}`}>
        {!addressFirst && <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t("Confidential Seller Desk","Consulta privada de venta")}</p>}
        <h3 ref={mapSectionRef} tabIndex={-1} className={`font-serif text-2xl text-white ${addressFirst ? "" : "mt-2"}`}>
          {addressFirst ? t("Property location","Ubicación") : step === 1 ? t("Where is the property?","¿Dónde está la propiedad?") : t("Your selling plan preview","Vista previa de su plan de venta")}
        </h3>
        {!addressFirst && <p className="mt-2 font-sans text-sm leading-relaxed text-white/75">
          {step === 1
            ? t("Enter the street, city and ZIP code to preview your selling plan.","Indique calle, ciudad y código postal para ver su plan de venta.")
            : t("Review the location, market context, and buyer channels below before requesting your private pricing review.","Revise la ubicación, el contexto de mercado y los canales de compradores antes de solicitar su revisión privada del precio.")}
        </p>}
        <div className={addressFirst ? "" : "mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"}>
          {!addressFirst && contactLinks}
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">{t("Step","Paso")} {step} {t("of","de")} 2</span>
        </div>
      </div>

      {step === 1 ? (
        <form onSubmit={handleStep1} onFocus={handleFormFocus} className="space-y-5 p-5 text-navy sm:p-8">
          <Field label={addressFirst ? t("Street, city and ZIP code *","Calle, ciudad y código postal *") : t("Property Address *","Dirección *")}>
            <div className="relative">
              <MapPin size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/70 z-10" />
              <input
                required
                ref={addressRef}
                readOnly={matching}
                name="propertyAddress"
                type="text"
                placeholder={MAPS_KEY ? t("Start typing your street address…","Empiece a escribir la dirección…") : t("Street address or building name","Dirección o nombre del edificio")}
                autoComplete="street-address"
                style={{ paddingLeft: "2.75rem" }}
                className="form-input w-full"
                value={form.propertyAddress}
                onChange={(event) => {
                  const propertyAddress = event.target.value;
                  setForm((current) => ({
                    ...current,
                    propertyAddress,
                    city: current.placeId || current.city === matchCityFromAddress(current.propertyAddress) || current.city === "Other" ? "" : current.city,
                    lat: "",
                    lng: "",
                    placeId: "",
                  }));
                }}
                onFocus={initPlaces}
              />
            </div>
          </Field>

          <Field label={t("City (auto-detected from your address if left blank)","Ciudad (detección automática si se deja en blanco)")}>
            <select disabled={matching} name="city" className="form-input w-full" value={form.city} onChange={set("city")}>
              <option value="">{t("Select city…","Elija ciudad…")}</option>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>

          <p role="alert" aria-live="assertive" className="min-h-0">
            {stepErr && <span className="font-sans text-sm text-red-700">{stepErr}</span>}
          </p>

          <button type="submit" disabled={matching} aria-busy={matching} className="group flex min-h-11 w-full items-center justify-center gap-3 bg-navy py-4 font-mono text-xs uppercase tracking-[0.12em] text-white transition-all hover:bg-gold">
            {matching ? t("Locating your property…","Buscando su propiedad…") : t("Preview my selling plan","Ver mi plan de venta")}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>

          <p className="text-center font-sans text-xs leading-relaxed text-navy/75">
            {t("Next, preview buyer channels, nearby closed sales, and net-proceeds scenarios before sharing contact details.","A continuación verá los canales de compradores, ventas cercanas y escenarios netos antes de facilitar sus datos de contacto.")}
          </p>
          <p className="text-center font-mono text-xs uppercase tracking-[0.12em] text-navy/70">
            {t("Confidential · No listing commitment","Confidencial · Sin compromiso de venta")} · {CONTACT.licenseDisplay}
          </p>
        </form>
      ) : (
        <form
          name="seller-intake"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          onFocus={handleFormFocus}
          className="space-y-5 p-5 text-navy sm:p-8"
        >
          <input type="hidden" name="form-name" value="seller-intake" />
          <input type="hidden" name="source" value={effectiveSourcePage} />
          <input type="hidden" name="sourcePage" value={effectiveSourcePage} />
          <input type="hidden" name="propertyAddress" value={form.propertyAddress} />
          <input type="hidden" name="city" value={form.city} />
          <input type="hidden" name="lat" value={form.lat} />
          <input type="hidden" name="lng" value={form.lng} />
          <input type="hidden" name="placeId" value={form.placeId} />
          <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
            <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
          </div>

          <SellerPropertyMap es={es} address={form.propertyAddress} city={form.city} lat={form.lat} lng={form.lng} />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                confirm(false); setStep(1);
                window.requestAnimationFrame(() => addressRef.current?.focus());
              }}
              className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-gold-ink hover:underline"
            >
              <ArrowLeft size={11} /> {t("Edit address","Editar dirección")}
            </button>
          </div>

          <SellerReview
            es={es}
            city={form.city}
            answers={answers}
            update={update}
            focusChannel={focusChannel}
            onChannelChange={setFocusChannel}
            onNetScenarioChange={setHasNetScenario}
            confirmed={confirmed}
            confirm={() => {
              confirm(true);
              window.requestAnimationFrame(() => {
                contactSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                nameInputRef.current?.focus({ preventScroll: true });
              });
            }}
          />
          {/* Market snapshot interstitial — official closed-sales context for their city */}
          {snapshot && snapshotSeg && (
            <div className="border border-gold/30 bg-ivory p-5">
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className="text-gold-ink" />
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
                  {form.city} · {snapshotSeg.period}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-serif text-xl text-navy">{usd.format(snapshotSeg.seg.medianSalePrice)}</p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-navy/70">{t("Median sale price","Mediana de venta")}</p>
                </div>
                <div>
                  <p className="font-serif text-xl text-navy">{snapshotSeg.seg.monthsSupply} {t("months","meses")}</p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-navy/70">{t("Supply of inventory","Inventario disponible")}</p>
                </div>
              </div>
              <p className="mt-4 font-sans text-xs leading-relaxed text-navy/70">
                {es ? "Ventas cerradas de "+snapshot.dataCity+" ("+snapshotSeg.period+"), según MIAMI REALTORS® + RWorld y Florida Realtors®. Datos del mercado, no una valoración individual." : <>{snapshotSeg.period} {snapshotSeg.name} closed sales reported for {snapshot.dataCity}, per
                MIAMI REALTORS® + RWorld, based on MLS data compiled by Florida Realtors®.
                Your full analysis — comparables, absorption, and positioning — is prepared by our team. Complete the details below to receive it.</>}
              </p>
            </div>
          )}

          {confirmed && <div ref={contactSectionRef} className="space-y-5 border-t border-gold/30 pt-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
              {t("Step 2 of 2 · Private Pricing Review","Paso 2 de 2 · Revisión privada del precio")}
            </p>
            <h4 className="mt-1 font-serif text-2xl text-navy-deep">
              {t("Where should Carlos send your pricing review?","¿Dónde debe enviar Carlos su revisión de precio?")}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-navy/75">
              {t("Your selling plan selections above are attached. Only your contact preference is required here.","Sus selecciones del plan de venta quedan adjuntas. Solo necesitamos su vía de contacto preferida.")}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t("Full Name *","Nombre completo *")}>
              <input ref={nameInputRef} required name="name" type="text" placeholder={t("Your name","Su nombre")} className="form-input text-base" value={form.name} onChange={set("name")} />
            </Field>
            <Field label={t("Email Address *","Correo electrónico *")}>
              <input required name="email" type="email" placeholder="your@email.com" className="form-input text-base" value={form.email} onChange={set("email")} />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t("Phone / WhatsApp","Teléfono / WhatsApp")}>
              <input required={form.preferredContact!=="Email" || form.messagingConsent==="yes"} name="phone" type="tel" placeholder="+1 or +34..." className="form-input text-base" value={form.phone} onChange={set("phone")} />
            </Field>
            <Field label={t("Preferred Contact *","Contacto preferido *")}>
              <select required name="preferredContact" className="form-input w-full text-base" value={form.preferredContact} onChange={set("preferredContact")}>
                <option>WhatsApp</option>
                <option>Email</option>
                <option value="Phone call">{t("Phone call","Llamada")}</option>
              </select>
            </Field>
          </div>

          <details className="space-y-4"><summary className="cursor-pointer py-3">{t("Add timing, estimated value or photos (optional)","Añadir plazo, valor o fotos (opcional)")}</summary>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t("Estimated value","Valor estimado")}>
              <select name="valueBand" className="form-input w-full" value={form.valueBand} onChange={set("valueBand")}>
                <option value="">{t("Select range…","Elija un rango…")}</option>
                {VALUE_BANDS.map((v,i) => <option key={v} value={v}>{es&&i<2?(i?"Menos de $500K":"Aún no lo sé"):v}</option>)}
              </select>
            </Field>
            <Field label={t("Occupancy","Ocupación")}>
              <select name="occupancy" className="form-input w-full" value={form.occupancy} onChange={set("occupancy")}>
                <option value="">{t("Select…","Elija…")}</option>
                <option value="Owner-occupied">{t("Owner-occupied","Propietario")}</option>
                <option value="Tenanted">{t("Tenanted","Alquilado")}</option>
                <option value="Vacant">{t("Vacant","Desocupado")}</option>
              </select>
            </Field>
          </div>

          <Field label={t("Selling Timeline","Plazo de venta")}>
            <select name="timeline" className="form-input w-full" value={form.timeline} onChange={set("timeline")}>
              <option value="">{t("Select…","Elija…")}</option>
              <option>0 – 3 {t("months","meses")}</option>
              <option>3 – 6 {t("months","meses")}</option>
              <option>6 – 12 {t("months","meses")}</option>
              <option>{t("Exploratory — no fixed date","Sin fecha fija")}</option>
            </select>
          </Field>

          <Field label={t("Prior Listing History (optional)","Historial de venta (opcional)")}>
            <textarea name="priorListing" rows={3} placeholder={t("Previous pricing or listing history","Precio anterior o historial de venta")} className="form-input" value={form.priorListing} onChange={set("priorListing")} />
          </Field>

          <PropertyPhotosField photos={photos} lang={es?"es":"en"} tone="light" />
          </details>
          <TimeRequest es={es} checked={time} onChange={requestTime} />

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="messagingConsent"
              checked={form.messagingConsent === "yes"}
              onChange={(e) => setForm((f) => ({ ...f, messagingConsent: e.target.checked ? "yes" : "no" }))}
              className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#B08D57]"
            />
            <span className="font-sans text-xs leading-relaxed text-navy/70">
              {t("I agree to receive updates about my inquiry by WhatsApp or SMS at the number provided.","Acepto recibir información sobre mi consulta por WhatsApp o SMS al número indicado.")}
              {t("Message and data rates may apply. Reply STOP to opt out. (Optional)","Pueden aplicarse tarifas de mensajes y datos. Responda STOP para cancelar. (Opcional)")}
            </span>
          </label>

          <p role="alert" aria-live="assertive" className="min-h-0">
            {status === "error" && <span className="font-sans text-sm text-red-700">{err}</span>}
          </p>

          <p className="font-sans text-xs leading-relaxed text-navy/75">
            {t("Google Maps helps locate the address. We may use AI to organize your request and support research.","Google Maps ayuda a localizar su propiedad. Podemos usar IA para organizar la información y apoyar el análisis.")}
            {t("Carlos and our team review the property details and comparable sales before advising you.","Carlos y el equipo revisan los datos y las ventas comparables antes de asesorarle.")}
          </p>

          <button type="submit" disabled={status === "submitting"} className="group flex min-h-11 w-full items-center justify-center gap-3 bg-navy py-4 font-mono text-xs uppercase tracking-[0.12em] text-white transition-all hover:bg-gold disabled:opacity-60">
            {status === "submitting" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            {status === "submitting" ? t("Sending…","Enviando…") : t("Request a private pricing review","Solicitar una revisión privada del precio")}
          </button>
          </div>}
          <p className="text-center font-mono text-xs uppercase tracking-[0.12em] text-navy/70">
            {PUBLIC_COMPLIANCE}
          </p>
        </form>
      )}
      {addressFirst && <div className="bg-navy-deep px-5 py-3 sm:px-8">{contactLinks}</div>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  // The control is nested inside the <label>, giving every input a
  // programmatic label (implicit association) without needing per-field ids.
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-navy/70">{label}</span>
      {children}
    </label>
  );
}
