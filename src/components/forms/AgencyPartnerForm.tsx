import React, { useRef, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { PUBLIC_COMPLIANCE } from "../../constants";
import { pushEvent, trackLead, navigateAfterTracking } from "../../lib/analytics";
import { submitWithBackup } from "../../lib/leadNotify";

const INITIAL: Record<string, string> = {
  agentName: "",
  agency: "",
  role: "",
  country: "",
  email: "",
  whatsapp: "",
  website: "",
  inventoryType: "",
  priceRange: "",
  numberOfListings: "",
  listingUrl: "",
  message: "",
  consent: "",
  source: "agency-partner-intake",
};

function encodeForm(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

/**
 * Shared agency / developer intake form.
 *
 * Optional props let a host page tailor the framing without forking the form:
 *  - `markets`  → renders a market <select> (e.g. Madrid / Marbella / Costa del
 *    Sol / Other) in place of the free-text "Country / Market" field. The chosen
 *    value still posts under the existing `country` field, so the lead pipeline
 *    is unchanged.
 *  - `eyebrow` / `heading` / `intro` → override the header copy.
 *  - `source` → overrides the analytics/source tag so submissions can be
 *    attributed to the embedding desk (e.g. "spain-desk-intake").
 *  - `lang` → Spanish labels. The values that post stay in English, so the CRM
 *    and lead scoring read both languages the same way.
 */
export function AgencyPartnerForm({
  lang = "en",
  markets,
  eyebrow,
  heading,
  intro,
  source = "agency-partner-intake",
}: {
  lang?: "en" | "es";
  markets?: string[];
  eyebrow?: string;
  heading?: string;
  intro?: string;
  source?: string;
} = {}) {
  const es = lang === "es";
  const t = (en: string, spanish: string) => (es ? spanish : en);
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [err, setErr] = useState("");
  const formStartFired = useRef(false);
  const renderedAt = useRef(Date.now());

  const handleFormFocus = () => {
    if (formStartFired.current || navigator.webdriver) return;
    formStartFired.current = true;
    pushEvent("form_start", {
      form_name: source,
      page_path: window.location.pathname,
      funnel_stage: "consideration",
    });
  };

  const set = (k: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) {
      setErr(t("Please confirm your consent to proceed.", "Confirme su consentimiento para continuar."));
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setErr("");
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 12000);
    try {
      await submitWithBackup(
        () => fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: ctrl.signal,
        body: encodeForm({
          "form-name": "agency-partner-intake",
          "bot-field": "",
          formRenderedAt: String(renderedAt.current),
          ...form,
          source,
          sourcePage: window.location.pathname,
        }),
      }),
        {
        name: form.agentName, email: form.email, phone: form.whatsapp,
        city: form.country, propertyAddress: form.agency,
        message: `${form.role ? form.role + " · " : ""}${form.inventoryType ? form.inventoryType + " · " : ""}${form.message}`,
        sourcePage: "agency-partner-intake",
        formName: "agency-partner-intake",
        crmFields: { ...form },
        botField: "", formRenderedAt: String(renderedAt.current),
      },
      );
      // The acknowledgment email is English only, as on the referral form.
      if (!es) fetch("/.netlify/functions/lead-acknowledgment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formName: "agency-partner-intake",
          name: form.agentName,
          email: form.email,
          phone: form.whatsapp,
          brokerage: form.agency,
          botField: "",
          formRenderedAt: String(renderedAt.current),
        }),
      }).catch(() => {});
      pushEvent("form_submit_agency_partner", { source });
      // An agency partner intake is an agent lead, exactly like referral-intake,
      // which has always fired trackLead. This form only pushed the custom
      // form_submit event above, so its leads never registered as conversions
      // in GA4 or Meta and were invisible in every lead count.
      trackLead("agent", { form: "agency-partner-intake", page: source });
      navigateAfterTracking(es ? "/es/gracias/agente" : "/thanks/agent");
    } catch (e: unknown) {
      setErr(
        (e as { name?: string }).name === "AbortError"
          ? t("Request timed out. Please WhatsApp Carlos directly.", "La solicitud ha expirado. Escriba a Carlos por WhatsApp.")
          : t("Could not submit. Please try WhatsApp or email.", "No se ha podido enviar. Use WhatsApp o email.")
      );
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  };

  return (
    <div className="border border-bone bg-white text-navy">
      <div className="border-b border-bone bg-navy-deep px-6 py-6 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{eyebrow ?? t("For agents, agencies and developers", "Para agentes, agencias y promotores")}</p>
        <h3 className="mt-2 font-serif text-2xl text-white">{heading ?? t("Submit a listing or agency inquiry", "Presente una propiedad o su agencia")}</h3>
        <p className="mt-2 font-sans text-sm text-white/80">{intro ?? t("Your submission is confidential. Carlos reviews it before anything is shared.", "Su solicitud es confidencial. Carlos la revisa antes de compartir nada.")}</p>
      </div>

      <form
        name="agency-partner-intake"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        onFocus={handleFormFocus}
        className="space-y-6 p-6 sm:p-8"
      >
        <input type="hidden" name="form-name" value="agency-partner-intake" />
        <input type="hidden" name="source" value={source} />
        <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
        </div>

        {/* Agent identity */}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="partner-agentName" label={t("Your name *", "Su nombre *")}>
            <input required id="partner-agentName" name="agentName" type="text" placeholder={t("First and last name", "Nombre y apellidos")} className="form-input" value={form.agentName} onChange={set("agentName")} />
          </Field>
          <Field id="partner-agency" label={t("Agency or company *", "Agencia o empresa *")}>
            <input required id="partner-agency" name="agency" type="text" placeholder={t("Firm or developer name", "Nombre de la agencia o promotora")} className="form-input" value={form.agency} onChange={set("agency")} />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="partner-role" label={t("Your role *", "Su cargo *")}>
            <select required id="partner-role" name="role" className="form-input w-full" value={form.role} onChange={set("role")}>
              <option value="">{t("Select…", "Seleccionar…")}</option>
              <option value="Listing Agent">{t("Listing Agent", "Agente captador")}</option>
              <option value="Team Lead / Sales Director">{t("Team Lead / Sales Director", "Responsable de equipo o director comercial")}</option>
              <option value="Agency Director / Owner">{t("Agency Director / Owner", "Director o propietario de agencia")}</option>
              <option value="Developer / Project Sales">{t("Developer / Project Sales", "Promotor o ventas de obra nueva")}</option>
              <option value="Property Manager">{t("Property Manager", "Administrador de propiedades")}</option>
              <option value="Other">{t("Other", "Otro")}</option>
            </select>
          </Field>
          <Field id="partner-country" label={markets ? t("Market *", "Mercado *") : t("Country or market *", "País o mercado *")}>
            {markets ? (
              <select required id="partner-country" name="country" className="form-input w-full" value={form.country} onChange={set("country")}>
                <option value="">{t("Select…", "Seleccionar…")}</option>
                {markets.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            ) : (
              <input required id="partner-country" name="country" type="text" placeholder={t("Spain, Colombia, Mexico…", "España, Colombia, México…")} className="form-input" value={form.country} onChange={set("country")} />
            )}
          </Field>
        </div>

        {/* Contact */}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="partner-email" label={t("Email *", "Email *")}>
            <input required id="partner-email" name="email" type="email" placeholder={t("your@agency.com", "nombre@agencia.com")} className="form-input" value={form.email} onChange={set("email")} />
          </Field>
          <Field id="partner-whatsapp" label={t("WhatsApp or phone", "WhatsApp o teléfono")}>
            <input id="partner-whatsapp" name="whatsapp" type="tel" placeholder="+34 600 000 000" className="form-input" value={form.whatsapp} onChange={set("whatsapp")} />
          </Field>
        </div>

        <Field id="partner-website" label={t("Agency website", "Web de la agencia")}>
          <input id="partner-website" name="website" type="url" placeholder={t("https://youragency.com", "https://suagencia.com")} className="form-input" value={form.website} onChange={set("website")} />
        </Field>

        {/* Inventory */}
        <div className="border-t border-bone pt-6">
          <p className="mb-4 font-serif text-xl">{t("The property", "La propiedad")}</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="partner-inventoryType" label={t("Type of property *", "Tipo de inmueble *")}>
              <select required id="partner-inventoryType" name="inventoryType" className="form-input w-full" value={form.inventoryType} onChange={set("inventoryType")}>
                <option value="">{t("Select…", "Seleccionar…")}</option>
                <option value="Luxury Apartments / Penthouses">{t("Luxury Apartments / Penthouses", "Apartamentos de lujo y áticos")}</option>
                <option value="Villas / Single-Family Estates">{t("Villas / Single-Family Estates", "Villas y casas unifamiliares")}</option>
                <option value="New Development / Pre-Construction">{t("New Development / Pre-Construction", "Obra nueva o preventa")}</option>
                <option value="Branded Residences">{t("Branded Residences", "Residencias de marca")}</option>
                <option value="Mixed Portfolio">{t("Mixed Portfolio", "Cartera mixta")}</option>
                <option value="Commercial / Investment">{t("Commercial / Investment", "Comercial o inversión")}</option>
                <option value="Other">{t("Other", "Otro")}</option>
              </select>
            </Field>
            <Field id="partner-priceRange" label={t("Price range *", "Rango de precio *")}>
              <select required id="partner-priceRange" name="priceRange" className="form-input w-full" value={form.priceRange} onChange={set("priceRange")}>
                <option value="">{t("Select…", "Seleccionar…")}</option>
                <option>€500K – €1M</option>
                <option>€1M – €2.5M</option>
                <option>€2.5M – €5M</option>
                <option>€5M – €10M</option>
                <option>€10M+</option>
                <option value="Varies across portfolio">{t("Varies across portfolio", "Varía según la propiedad")}</option>
              </select>
            </Field>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="partner-numberOfListings" label={t("Number of listings", "Número de propiedades")}>
            <input id="partner-numberOfListings" name="numberOfListings" type="text" placeholder="1, 3–5, 10+…" className="form-input" value={form.numberOfListings} onChange={set("numberOfListings")} />
          </Field>
          <Field id="partner-listingUrl" label={t("Link to the listing (optional)", "Enlace a la propiedad (opcional)")}>
            <input id="partner-listingUrl" name="listingUrl" type="url" placeholder={t("Link to property or portfolio page", "Enlace a la propiedad o cartera")} className="form-input" value={form.listingUrl} onChange={set("listingUrl")} />
          </Field>
        </div>

        <Field id="partner-message" label={t("Message *", "Mensaje *")}>
          <textarea
            required
            id="partner-message"
            name="message"
            rows={5}
            placeholder={t("Tell Carlos about the property or portfolio and what you want to achieve.", "Cuéntele a Carlos cómo es la propiedad o cartera y qué quiere conseguir.")}
            className="form-input"
            value={form.message}
            onChange={set("message")}
          />
        </Field>

        {/* Consent */}
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="partner-consent"
            name="consent"
            className="mt-0.5 h-4 w-4 flex-shrink-0 accent-gold"
            checked={!!form.consent}
            onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked ? "yes" : "" }))}
          />
          <label htmlFor="partner-consent" className="font-sans text-sm leading-relaxed text-navy/80">
            {t(
              "I am a real estate professional or developer and I authorize Carlos Uzcategui (HomesProfessional.com) to contact me about this inquiry. This submission is not a binding agreement. Any collaboration requires professional review and a written agreement.",
              "Soy profesional inmobiliario o promotor y autorizo a Carlos Uzcategui (HomesProfessional.com) a contactarme sobre esta consulta. Este envío no es un acuerdo vinculante. Toda colaboración requiere revisión profesional y un acuerdo por escrito.",
            )}
          </label>
        </div>

        {status === "error" && (
          <p role="alert" className="font-sans text-sm text-red-700">{err}</p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="group flex w-full items-center justify-center gap-3 bg-navy py-4 font-mono text-xs uppercase tracking-[0.12em] text-white transition-all hover:bg-gold disabled:opacity-60"
        >
          {status === "submitting" ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Send size={16} />
          )}
          {status === "submitting" ? t("Sending…", "Enviando…") : t("Submit for review", "Enviar para revisión")}
        </button>

        <p className="text-center font-mono text-xs uppercase tracking-[0.12em] text-navy/70">
          {t("Confidential · No obligation", "Confidencial · Sin compromiso")} · {PUBLIC_COMPLIANCE}
        </p>
      </form>
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-mono text-xs uppercase tracking-[0.12em] text-navy/70">{label}</label>
      {children}
    </div>
  );
}
