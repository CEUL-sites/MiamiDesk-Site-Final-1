import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Consultation } from "./Consultation";
import { CONTACT, PUBLIC_COMPLIANCE } from "../constants";
import { trackContact, trackLead, pushEvent } from "../lib/analytics";
import { getAttribution, getLeadSource } from "../lib/attribution";
import { submitWithBackup } from "../lib/leadNotify";
import { usePropertyPhotos } from "../lib/leadPhotos";
import { PropertyPhotosField } from "./forms/PropertyPhotosField";
import { CONTACT_TOPICS, parseReach, topicFields, type ContactTopic } from "./contactFormModel";

type Lang = "en" | "es";

const EMPTY = { name: "", reach: "", answer: "", timeline: "", message: "" };

const COPY = {
  en: {
    title: "Write to Carlos",
    topicsLabel: "What is it about?",
    topics: { seller: "Selling", buyer: "Buying", international: "International property", referral: "Referring a client", other: "Something else" },
    questions: {
      seller: { label: "Which property are you thinking of selling?", hint: "Address, city or community" },
      buyer: { label: "What are you looking for?", hint: "Area, type of home and budget" },
      international: { label: "Where is the property, and what is your goal?", hint: "City, type of property and number of units" },
      referral: { label: "What does your client need?", hint: "Buying or selling, area and timing" },
      other: { label: "How can Carlos help?", hint: "A sentence is enough" },
    },
    name: "Your name", reach: "Phone or email", reachHint: "Whichever you prefer",
    details: "Add timing, photos or notes (optional)", when: "When would you like to move?", whenEmpty: "Choose a time",
    times: ["Immediately", "30-90 days", "3-6 months", "6+ months", "Exploring options"],
    notes: "Anything else he should know?",
    send: "Send to Carlos", sending: "Sending", note: "No commitment. Carlos replies personally, in English or Spanish.",
    errors: {
      name: "Please enter your name.",
      reach: "Please enter a phone number with its area code, or an email address.",
      timeout: "The request timed out. Please try again, or call or send a WhatsApp message.",
      failed: "The message could not be sent. Please try again, or call or send a WhatsApp message.",
    },
    doneTitle: "Carlos has your message.",
    doneBody: "He will reply to the phone or email you gave. If it cannot wait, call or send a WhatsApp message.",
    whatsapp: "WhatsApp Carlos", again: "Send another message",
  },
  es: {
    title: "Escriba a Carlos",
    topicsLabel: "¿De qué se trata?",
    topics: { seller: "Vender", buyer: "Comprar", international: "Propiedad internacional", referral: "Referir un cliente", other: "Otro tema" },
    questions: {
      seller: { label: "¿Qué propiedad piensa vender?", hint: "Dirección, ciudad o comunidad" },
      buyer: { label: "¿Qué está buscando?", hint: "Zona, tipo de vivienda y presupuesto" },
      international: { label: "¿Dónde está la propiedad y cuál es su objetivo?", hint: "Ciudad, tipo de propiedad y número de unidades" },
      referral: { label: "¿Qué necesita su cliente?", hint: "Comprar o vender, zona y plazo" },
      other: { label: "¿En qué puede ayudarle Carlos?", hint: "Una frase es suficiente" },
    },
    name: "Su nombre", reach: "Teléfono o correo", reachHint: "El que prefiera",
    details: "Agregar plazo, fotos o notas (opcional)", when: "¿Cuándo le gustaría mudarse?", whenEmpty: "Elija un plazo",
    times: ["De inmediato", "30-90 días", "3-6 meses", "6+ meses", "Explorando opciones"],
    notes: "¿Algo más que deba saber?",
    send: "Enviar a Carlos", sending: "Enviando", note: "Sin compromiso. Carlos responde personalmente, en español o inglés.",
    errors: {
      name: "Indique su nombre.",
      reach: "Indique un teléfono con código de área o un correo electrónico.",
      timeout: "La solicitud tardó demasiado. Inténtelo de nuevo, llame o escriba por WhatsApp.",
      failed: "No se pudo enviar el mensaje. Inténtelo de nuevo, llame o escriba por WhatsApp.",
    },
    doneTitle: "Carlos tiene su mensaje.",
    doneBody: "Responderá al teléfono o correo que indicó. Si no puede esperar, llame o escriba por WhatsApp.",
    whatsapp: "WhatsApp con Carlos", again: "Enviar otro mensaje",
  },
} as const;

const encodeForm = (data: Record<string, string>) => new URLSearchParams(data).toString();

/**
 * The short contact form: a topic, a name, a phone or email, and one question that fits the topic.
 *
 * @param topic Topic chosen by the link that brought the visitor (`?intent=`), if any.
 * @param desk  Global Desk segment from `?desk=`. Sent only while the topic is international.
 */
export function LeadForm({ lang = "en", topic: initialTopic, desk, compactHeading = false }: {
  lang?: Lang; topic?: ContactTopic; desk?: string; compactHeading?: boolean;
} = {}) {
  const t = COPY[lang];
  const Heading = compactHeading ? "h2" : "h3";
  const [topic, setTopic] = useState<ContactTopic | null>(initialTopic ?? null);
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState<{ field?: "name" | "reach"; text: string } | null>(null);
  const photos = usePropertyPhotos();
  const started = useRef(false);
  const renderedAt = useRef(Date.now());
  const nameRef = useRef<HTMLInputElement>(null);
  const reachRef = useRef<HTMLInputElement>(null);
  const uid = useId();
  const fid = (key: string) => `${uid}-${key}`;
  useEffect(() => { if (initialTopic) setTopic(initialTopic); }, [initialTopic]);

  const question = t.questions[topic ?? "other"];
  const askAddress = topic === "seller";
  const askDetails = topic === "seller" || topic === "buyer" || topic === "international";
  const set = (key: keyof typeof EMPTY, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (error?.field === key) setError(null);
  };

  const onFocus = () => {
    if (started.current || navigator.webdriver) return;
    started.current = true;
    pushEvent("form_start", { form_name: "seller-consultation", page_path: window.location.pathname, funnel_stage: "bottom_funnel" });
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "submitting") return;
    const name = form.name.trim();
    const reach = parseReach(form.reach);
    if (!name) { setError({ field: "name", text: t.errors.name }); nameRef.current?.focus(); return; }
    if (!reach) { setError({ field: "reach", text: t.errors.reach }); reachRef.current?.focus(); return; }
    setStatus("submitting");
    setError(null);
    // Optional photos upload as they are picked; wait briefly for any still sending.
    const photoFields = await photos.finalize(20000);
    const route = topicFields(topic, desk);
    const answer = form.answer.trim();
    const lead = {
      name, email: reach.email, phone: reach.phone,
      propertyAddress: askAddress ? answer : "",
      city: "",
      timeline: askDetails ? form.timeline : "",
      message: [askAddress ? "" : answer, askDetails ? form.message.trim() : ""].filter(Boolean).join("\n\n"),
    };
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      await submitWithBackup(
        () => fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          signal: controller.signal,
          body: encodeForm({
            "form-name": "seller-consultation",
            "bot-field": "",
            formRenderedAt: String(renderedAt.current),
            ...lead,
            inquiryIntent: route.inquiryIntent,
            language: lang,
            ...photoFields,
            ...(route.desk ? { desk: route.desk } : {}),
            sourcePage: "seller-consultation",
            ...getAttribution(),
          }),
        }),
        {
          ...lead, sourcePage: "seller-consultation", formName: "seller-consultation", leadSource: getLeadSource(),
          botField: "", formRenderedAt: String(renderedAt.current),
          ...(route.desk ? { desk: route.desk } : {}),
          crmFields: { inquiryIntent: route.inquiryIntent, language: lang, ...(photoFields.photoBatch ? photoFields : {}) },
        },
      );
      trackLead(topic === "seller" ? "seller" : topic === "buyer" ? "buyer" : route.desk ? "agent" : "inquiry", {
        form: "seller-consultation", form_location: window.location.pathname, ...(route.desk ? { desk: route.desk } : {}),
      });
      setStatus("success");
      setForm(EMPTY);
      photos.reset();
    } catch (cause) {
      setError({ text: cause instanceof DOMException && cause.name === "AbortError" ? t.errors.timeout : t.errors.failed });
      setStatus("idle");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const whatsapp = lang === "es" ? CONTACT.whatsappHelloEs : CONTACT.whatsappHello;

  if (status === "success") {
    return (
      <div className="cf" role="status" aria-live="polite">
        <Heading className="cf-title">{t.doneTitle}</Heading>
        <p>{t.doneBody}</p>
        <p className="cf-links">
          <a href={CONTACT.phoneUSLink} onClick={() => trackContact("phone", "contact_form")}>{CONTACT.phoneUSDisplay}</a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp", "contact_form")}>{t.whatsapp}</a>
        </p>
        {topic !== "referral" && topic !== "other" && topic && <Consultation initial={topic} es={lang === "es"} />}
        <button type="button" className="cf-again" onClick={() => setStatus("idle")}>{t.again}</button>
      </div>
    );
  }

  return (
    <form
      className="cf" name="seller-consultation" method="POST" data-netlify="true" netlify-honeypot="bot-field"
      onSubmit={submit} onFocus={onFocus} noValidate
    >
      <input type="hidden" name="form-name" value="seller-consultation" />
      <div style={{ position: "absolute", left: "-9999px", top: "-9999px" }} aria-hidden="true">
        <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
      </div>
      <Heading className="cf-title">{t.title}</Heading>

      <fieldset className="cf-topics">
        <legend>{t.topicsLabel}</legend>
        <div>
          {CONTACT_TOPICS.map((value) => (
            <label key={value}>
              <input type="radio" name="inquiryTopic" value={value} checked={topic === value} onChange={() => setTopic(value)} />
              <span>{t.topics[value]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="cf-pair">
        <div>
          <label htmlFor={fid("name")}>{t.name}</label>
          <input
            ref={nameRef} id={fid("name")} name="name" type="text" autoComplete="name" required value={form.name}
            aria-invalid={error?.field === "name"} aria-describedby={error?.field === "name" ? fid("error") : undefined}
            onChange={(event) => set("name", event.target.value)}
          />
        </div>
        <div>
          <label htmlFor={fid("reach")}>{t.reach}</label>
          <input
            ref={reachRef} id={fid("reach")} name="reach" type="text" autoComplete="email" autoCapitalize="none" spellCheck={false} required
            placeholder={t.reachHint} value={form.reach}
            aria-invalid={error?.field === "reach"} aria-describedby={error?.field === "reach" ? fid("error") : undefined}
            onChange={(event) => set("reach", event.target.value)}
          />
        </div>
      </div>

      <div>
        <label htmlFor={fid("answer")}>{question.label}</label>
        {askAddress ? (
          <input id={fid("answer")} name="propertyAddress" type="text" autoComplete="street-address" placeholder={question.hint} value={form.answer} onChange={(event) => set("answer", event.target.value)} />
        ) : (
          <textarea id={fid("answer")} name="message" rows={3} placeholder={question.hint} value={form.answer} onChange={(event) => set("answer", event.target.value)} />
        )}
      </div>

      {askDetails && (
        <details className="cf-more">
          <summary>{t.details}</summary>
          <div>
            <label htmlFor={fid("timeline")}>{t.when}</label>
            <select id={fid("timeline")} name="timeline" value={form.timeline} onChange={(event) => set("timeline", event.target.value)}>
              <option value="">{t.whenEmpty}</option>
              {/* The stored value stays in English so the CRM and lead score read one list. */}
              {t.times.map((time, index) => <option key={time} value={COPY.en.times[index]}>{time}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={fid("notes")}>{t.notes}</label>
            <textarea id={fid("notes")} name="notes" rows={3} value={form.message} onChange={(event) => set("message", event.target.value)} />
          </div>
          {topic !== "buyer" && <PropertyPhotosField photos={photos} lang={lang} tone="light" />}
        </details>
      )}

      <p id={fid("error")} role="alert" className="cf-error">{error?.text}</p>
      <button type="submit" className="cf-send" disabled={status === "submitting"}>
        {status === "submitting" && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
        {status === "submitting" ? t.sending : t.send}
      </button>
      <p className="cf-note">{t.note}</p>
      <p className="cf-note">{lang === "es" ? "Carlos Uzcategui, REALTOR® · Agente asociado con licencia de Florida SL705771 · United Realty Group · Igualdad de Oportunidad en la Vivienda." : PUBLIC_COMPLIANCE}</p>
    </form>
  );
}
