import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2, MapPin } from "lucide-react";
import { pushEvent, trackLead } from "../../lib/analytics";
import { getAttribution, getLeadSource } from "../../lib/attribution";
import { submitWithBackup } from "../../lib/leadNotify";
import { usePropertyPhotos } from "../../lib/leadPhotos";
import { PropertyPhotosField } from "./PropertyPhotosField";

// ──────────────────────────────────────────────────────────────────────────
// Ranch Desk intake — owners, heirs and agents with a ranch or rural finca.
//
// Same ladder as SpainSellerForm: three required fields (location, name,
// phone) so an owner who just landed from search can start; everything else
// is optional and only sharpens Carlos's first reply. Land size is asked in
// acres on the English page and hectares on the Spanish page, and the unit is
// sent with the number so the alert never has to guess.
// ──────────────────────────────────────────────────────────────────────────

type Lang = "es" | "en";

export const RANCH_FORM_NAME = "ranch-listing";

export const RANCH_WHATSAPP = {
  en: "https://wa.me/19548656622?text=Hello%20Carlos%2C%20I%20would%20like%20to%20talk%20about%20selling%20a%20ranch.",
  es: "https://wa.me/19548656622?text=Hola%20Carlos%2C%20me%20gustar%C3%ADa%20hablar%20sobre%20la%20venta%20de%20una%20finca.",
} as const;

const encodeForm = (data: Record<string, string>) => new URLSearchParams(data).toString();

const COPY = {
  en: {
    eyebrow: "Private ranch review",
    badge: "Confidential · No commitment",
    title: "Tell us about your ranch.",
    intro: "Location, name and phone are enough to start. The rest helps Carlos prepare a sharper first reply.",
    location: "Ranch location (region and country)",
    name: "Full name",
    phone: "Phone with country code",
    email: "Email (optional)",
    land: "Total acres",
    landUnit: "acres",
    cattle: "Head of cattle",
    marketLabel: "Country",
    markets: ["Spain", "Florida", "Venezuela", "Other country"],
    houseLabel: "Main house",
    houses: ["Yes, ready to live in", "Yes, needs renovation", "No house"],
    waterLabel: "Water",
    waters: ["River or stream", "Spring", "Well", "Irrigation rights", "Several sources", "Not sure"],
    statusLabel: "The ranch today",
    statuses: ["Operating", "Partly operating", "Not operating", "Listed, not sold yet"],
    roleLabel: "You are",
    roles: ["Owner", "Heir or estate representative", "Agent or agency"],
    timelineLabel: "Timeline",
    timelineEmpty: "Timeline (optional)",
    timelines: ["Exploring options", "Ready now", "3–6 months", "6–12 months", "12+ months"],
    consent: "I agree to be contacted by WhatsApp or email. You may opt out at any time.",
    submit: "Request my private ranch review",
    sending: "Sending…",
    prefer: "Prefer WhatsApp?",
    preferLink: "Message Carlos directly",
    successTag: "Ranch received",
    successTitle: "Carlos will review your ranch personally.",
    successBody:
      "You will receive a first read on pricing, the likely buyer profile and how the ranch would be presented. No commitment.",
    successCta: "Continue on WhatsApp →",
    timeout: "Request timed out — please use WhatsApp or try again.",
    failed: "Couldn't send — please use WhatsApp or try again.",
    trust: "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group",
  },
  es: {
    eyebrow: "Valoración privada de su finca",
    badge: "Confidencial · Sin compromiso",
    title: "Cuéntenos sobre su finca.",
    intro: "Ubicación, nombre y teléfono bastan para empezar. El resto ayuda a Carlos a preparar una primera respuesta más precisa.",
    location: "Ubicación de la finca (comarca y país)",
    name: "Nombre completo",
    phone: "Teléfono con prefijo",
    email: "Email (opcional)",
    land: "Hectáreas totales",
    landUnit: "hectáreas",
    cattle: "Cabezas de ganado",
    marketLabel: "País",
    markets: ["España", "Florida", "Venezuela", "Otro país"],
    houseLabel: "Vivienda principal",
    houses: ["Sí, habitable", "Sí, para reformar", "Sin vivienda"],
    waterLabel: "Agua",
    waters: ["Río o arroyo", "Manantial", "Pozo", "Derechos de riego", "Varias fuentes", "No lo sé"],
    statusLabel: "La finca hoy",
    statuses: ["En explotación", "Parcialmente en explotación", "Sin actividad", "En venta, sin vender"],
    roleLabel: "Usted es",
    roles: ["Propietario", "Heredero o representante de la herencia", "Agente o agencia"],
    timelineLabel: "Plazo",
    timelineEmpty: "Plazo (opcional)",
    timelines: ["Explorando opciones", "Listo ahora", "3–6 meses", "6–12 meses", "Más de 12 meses"],
    consent: "Acepto recibir respuesta por WhatsApp o email. Puede solicitar la baja en cualquier momento.",
    submit: "Solicitar la valoración de mi finca",
    sending: "Enviando…",
    prefer: "¿Prefiere WhatsApp?",
    preferLink: "Escriba a Carlos directamente",
    successTag: "Finca recibida",
    successTitle: "Carlos revisará su finca personalmente.",
    successBody:
      "Recibirá una primera lectura de precio, del perfil de comprador probable y de cómo se presentaría la finca. Sin compromiso.",
    successCta: "Continuar por WhatsApp →",
    timeout: "La solicitud expiró — use WhatsApp o inténtelo de nuevo.",
    failed: "No se pudo enviar — use WhatsApp o inténtelo de nuevo.",
    trust: "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group",
  },
} as const;

/** ISO country for the phone's region — the CRM sync reads `country`, not `market`. */
export function ranchCountry(market: string): string {
  return ({ Spain: "ES", "España": "ES", Florida: "US", Venezuela: "VE" } as Record<string, string>)[market] ?? "";
}

/** One-line summary for the lead alert, so Carlos sees the ranch at a glance. */
export function ranchSummary(f: Record<string, string>, unit: string): string {
  return [
    "Ranch",
    f.market,
    f.totalLand ? `${f.totalLand} ${unit}` : "",
    f.headOfCattle ? `${f.headOfCattle} head of cattle` : "",
    f.mainHouse ? `house: ${f.mainHouse}` : "",
    f.water ? `water: ${f.water}` : "",
    f.ranchStatus,
    f.role,
  ]
    .filter((v) => v && v.trim() !== "")
    .join(" · ");
}

export function RanchListingForm({ lang = "en", sourcePage }: { lang?: Lang; sourcePage: string }) {
  const t = COPY[lang];
  const initial = {
    location: "",
    name: "",
    phone: "",
    email: "",
    market: "",
    totalLand: "",
    headOfCattle: "",
    mainHouse: "",
    water: "",
    ranchStatus: "",
    role: t.roles[0] as string,
    // Unanswered until the owner picks one: a preset answer lowers the lead's call priority.
    timeline: "",
    messagingConsent: "no",
  };
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const photos = usePropertyPhotos();
  const startFired = useRef(false);
  const renderedAt = useRef(Date.now());

  const handleFocus = () => {
    if (startFired.current || navigator.webdriver) return;
    startFired.current = true;
    pushEvent("form_start", {
      form_name: RANCH_FORM_NAME,
      page_path: window.location.pathname,
      funnel_stage: "bottom_funnel",
    });
  };

  const update = (k: keyof typeof initial) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError("");
    // Optional photos upload as they are picked; wait briefly for any still sending.
    const photoFields = await photos.finalize(20000);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    const message = ranchSummary(form, t.landUnit);
    const country = ranchCountry(form.market);
    try {
      await submitWithBackup(
        () =>
          fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            signal: controller.signal,
            body: encodeForm({
              "form-name": RANCH_FORM_NAME,
              "bot-field": "",
              formRenderedAt: String(renderedAt.current),
              ...form,
              ...photoFields,
              landUnit: t.landUnit,
              country,
              message,
              language: lang,
              sourcePage,
              ...getAttribution(),
            }),
          }),
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          propertyAddress: form.location,
          city: form.location,
          timeline: form.timeline,
          message,
          sourcePage,
          formName: RANCH_FORM_NAME,
          // Scoring signal — the Netlify Forms path receives this through the
          // `...form` spread, so the direct path sends it too (see leadScore).
          messagingConsent: form.messagingConsent,
          leadSource: getLeadSource(),
          desk: "ranch",
          crmFields: { ...form, ...photoFields, landUnit: t.landUnit, country, language: lang },
          botField: "",
          formRenderedAt: String(renderedAt.current),
        },
      );

      fetch("/.netlify/functions/lead-acknowledgment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formName: RANCH_FORM_NAME,
          name: form.name,
          email: form.email,
          phone: form.phone,
          propertyAddress: form.location,
          botField: "",
          formRenderedAt: String(renderedAt.current),
          language: lang,
        }),
      }).catch(() => {});

      trackLead("seller", { form: RANCH_FORM_NAME, page: sourcePage, language: lang });
      setStatus("success");
      setForm(initial);
      photos.reset();
    } catch (err) {
      setError(err instanceof DOMException && err.name === "AbortError" ? t.timeout : t.failed);
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-gold/30 bg-[#0A1525] px-6 py-8 text-center shadow-2xl shadow-black/40"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
          <CheckCircle2 size={26} />
        </div>
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.successTag}</p>
        <h3 className="font-serif text-2xl text-white">{t.successTitle}</h3>
        <p className="mx-auto mt-3 max-w-sm font-sans text-sm leading-relaxed text-white/70">{t.successBody}</p>
        <a
          href={RANCH_WHATSAPP[lang]}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-gold hover:text-white"
        >
          {t.successCta}
        </a>
      </motion.div>
    );
  }

  // text-base (16px) prevents iOS Safari from auto-zooming on input focus
  const inputCls =
    "w-full rounded-lg border border-white/12 bg-white/[0.05] px-4 py-3 font-sans text-base text-white outline-none transition-colors placeholder:text-white/60 focus:border-gold/50 focus:bg-white/[0.08]";
  const selectCls = inputCls + " cursor-pointer appearance-none pr-9";

  return (
    <form
      name={RANCH_FORM_NAME}
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      onFocus={handleFocus}
      className="rounded-2xl border border-white/12 bg-[#0A1525] p-5 text-left shadow-2xl shadow-black/40 sm:p-7"
    >
      <input type="hidden" name="form-name" value={RANCH_FORM_NAME} />
      <p aria-hidden="true" className="hidden">
        <label>
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.eyebrow}</span>
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">{t.badge}</span>
      </div>

      <h3 className="font-serif text-2xl leading-snug text-white">{t.title}</h3>
      <p className="mt-2.5 font-sans text-sm leading-relaxed text-white/70">{t.intro}</p>

      <div className="relative mt-6">
        <MapPin size={16} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-gold/70" />
        <input
          required
          name="location"
          type="text"
          value={form.location}
          onChange={update("location")}
          placeholder={t.location}
          style={{ paddingLeft: "2.75rem" }}
          className="w-full rounded-lg border border-gold/25 bg-white/[0.08] px-4 py-4 font-sans text-base text-white outline-none transition-all placeholder:text-white/60 focus:border-gold/60 focus:bg-white/[0.11] focus:ring-2 focus:ring-gold/15"
          aria-label={t.location}
        />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input required name="name" type="text" value={form.name} onChange={update("name")} placeholder={t.name} autoComplete="name" className={inputCls} aria-label={t.name} />
        <input required name="phone" type="tel" value={form.phone} onChange={update("phone")} placeholder={t.phone} autoComplete="tel" inputMode="tel" className={inputCls} aria-label={t.phone} />
      </div>

      <input name="email" type="email" value={form.email} onChange={update("email")} placeholder={t.email} autoComplete="email" inputMode="email" className={inputCls + " mt-3"} aria-label={t.email} />

      {/* ── The ranch itself — all optional ─────────────────────────────── */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <input name="totalLand" type="number" min="0" step="any" inputMode="decimal" value={form.totalLand} onChange={update("totalLand")} placeholder={t.land} className={inputCls} aria-label={t.land} />
        <input name="headOfCattle" type="number" min="0" step="1" inputMode="numeric" value={form.headOfCattle} onChange={update("headOfCattle")} placeholder={t.cattle} className={inputCls} aria-label={t.cattle} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Select label={t.marketLabel} name="market" value={form.market} onChange={update("market")} className={selectCls} placeholder={t.marketLabel}>
          {t.markets.map((v) => <option key={v}>{v}</option>)}
        </Select>
        <Select label={t.houseLabel} name="mainHouse" value={form.mainHouse} onChange={update("mainHouse")} className={selectCls} placeholder={t.houseLabel}>
          {t.houses.map((v) => <option key={v}>{v}</option>)}
        </Select>
        <Select label={t.waterLabel} name="water" value={form.water} onChange={update("water")} className={selectCls} placeholder={t.waterLabel}>
          {t.waters.map((v) => <option key={v}>{v}</option>)}
        </Select>
        <Select label={t.statusLabel} name="ranchStatus" value={form.ranchStatus} onChange={update("ranchStatus")} className={selectCls} placeholder={t.statusLabel}>
          {t.statuses.map((v) => <option key={v}>{v}</option>)}
        </Select>
        <Select label={t.roleLabel} name="role" value={form.role} onChange={update("role")} className={selectCls}>
          {t.roles.map((v) => <option key={v}>{v}</option>)}
        </Select>
        <Select label={t.timelineLabel} name="timeline" value={form.timeline} onChange={update("timeline")} className={selectCls} placeholder={t.timelineEmpty}>
          {t.timelines.map((v) => <option key={v}>{v}</option>)}
        </Select>
      </div>

      <PropertyPhotosField photos={photos} lang={lang} tone="dark" className="mt-4" />

      <label className="mt-4 flex cursor-pointer items-start gap-2.5">
        <input
          type="checkbox"
          name="messagingConsent"
          checked={form.messagingConsent === "yes"}
          onChange={(e) => setForm((f) => ({ ...f, messagingConsent: e.target.checked ? "yes" : "no" }))}
          className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#B08D57]"
        />
        <span className="font-sans text-xs leading-relaxed text-white/70">{t.consent}</span>
      </label>

      {status === "error" && <p className="mt-3 font-sans text-[13px] text-red-400/90">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-lg bg-gold px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            {t.sending}
          </>
        ) : (
          <>
            {t.submit}
            <ArrowRight size={15} />
          </>
        )}
      </button>

      <p className="mt-4 text-center font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-white/60">{t.trust}</p>
      <p className="mt-3 text-center font-mono text-xs uppercase tracking-[0.14em] text-white/70">
        {t.prefer}{" "}
        <a href={RANCH_WHATSAPP[lang]} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">
          {t.preferLink}
        </a>
      </p>
    </form>
  );
}

function Select({
  label,
  name,
  value,
  onChange,
  className,
  placeholder,
  children,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  className: string;
  placeholder?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <select name={name} value={value} onChange={onChange} className={className} aria-label={label}>
        {placeholder && <option value="">{placeholder}</option>}
        {children}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-gold/60">▾</span>
    </div>
  );
}
