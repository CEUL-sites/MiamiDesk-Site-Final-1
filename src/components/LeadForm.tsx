import { Consultation } from "./Consultation";
import React, { useId, useRef, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { CONTACT, PUBLIC_COMPLIANCE } from "../constants";
import { trackLead, pushEvent } from "../lib/analytics";
import { getAttribution, getLeadSource } from "../lib/attribution";
import { submitWithBackup } from "../lib/leadNotify";
import { usePropertyPhotos } from "../lib/leadPhotos";
import { PropertyPhotosField } from "./forms/PropertyPhotosField";

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  phone: "",
  propertyAddress: "",
  city: "",
  timeline: "30-90 days",
  inquiryIntent: "",
  message: ""
};

const encodeForm = (data: Record<string, string>) =>
  new URLSearchParams(data).toString();

/**
 * @param desk Optional desk segment from the contact-page query string
 *   (e.g. "spain-developer", "spain-agency", "global"). When present it is
 *   submitted with the lead and attached to analytics so inbound requests
 *   arrive pre-segmented to the right desk.
 */
export type ContactIntent = "seller" | "buyer" | "international" | "referral";
export function LeadForm({ desk: suppliedDesk, intent = "seller", compactHeading = false }: { desk?: string; intent?: ContactIntent; compactHeading?: boolean } = {}) {
  const Heading = compactHeading ? "h2" : "h3";
  const desk = suppliedDesk || (intent === "international" ? "global" : intent === "seller" ? undefined : intent);
  const contactMode = intent !== "seller" || !!suppliedDesk;
  const intentLabel = { seller: "Seller Strategy", buyer: "Buyer Consultation", international: "International Partnership", referral: "Professional Referral" }[intent];
  const whatsapp = `https://wa.me/19548656622?text=${encodeURIComponent(`Hello Carlos, I would like to discuss a ${intentLabel.toLowerCase()}.`)}`;
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const photos = usePropertyPhotos();
  const formStartFired = useRef(false);
  const renderedAt = useRef(Date.now());
  const uid = useId();
  const fid = (k: string) => `${uid}-${k}`;

  const handleFormFocus = () => {
    if (formStartFired.current || navigator.webdriver) return;
    formStartFired.current = true;
    pushEvent("form_start", {
      form_name: "seller-consultation",
      page_path: window.location.pathname,
      funnel_stage: "bottom_funnel",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    // Optional photos upload as they are picked; wait briefly for any still sending.
    const photoFields = await photos.finalize(20000);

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
          ...formData,
          ...photoFields,
          ...(desk ? { desk } : {}),
          sourcePage: "seller-consultation",
          ...getAttribution()
        })
      }),
        {
        name: formData.name, email: formData.email, phone: formData.phone,
        propertyAddress: formData.propertyAddress, city: formData.city, timeline: formData.timeline,
        message: formData.message, sourcePage: "seller-consultation", formName: "seller-consultation", leadSource: getLeadSource(),
        botField: "", formRenderedAt: String(renderedAt.current),
        ...(desk ? { desk } : {}),
        crmFields: { inquiryIntent: formData.inquiryIntent, ...(photoFields.photoBatch ? photoFields : {}) },
      },
      );
      trackLead(desk ? (desk === "buyer" ? "buyer" : "agent") : formData.inquiryIntent === "seller" ? "seller" : formData.inquiryIntent === "buyer" ? "buyer" : "inquiry", { form: "seller-consultation", form_location: window.location.pathname, ...(desk ? { desk } : {}) });
      setStatus("success");
      setFormData(INITIAL_FORM_DATA);
      photos.reset();
    } catch (error) {
      const message =
        error instanceof DOMException && error.name === "AbortError"
          ? "The request timed out. Please use WhatsApp or try again."
          : "The form could not be submitted. Please use WhatsApp or try again.";
      setErrorMessage(message);
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="relative overflow-hidden border border-bone bg-gradient-to-b from-white to-ivory p-5 shadow-2xl md:p-8 lg:p-12">
        <div className="absolute inset-x-0 top-0 h-1 bg-gold" />
        <div className="relative z-10 py-7 text-center md:py-12">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold md:mb-6">
            <CheckCircle2 size={34} />
          </div>
          <div className="font-mono mb-3 text-xs uppercase tracking-[0.12em] text-gold-ink">Request Received</div>
          <Heading className="font-serif text-2xl text-navy md:text-3xl">Our team will review your inquiry.</Heading>
          <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-navy/70">
            Your request has been routed through HomesProfessional.com. For urgent timing, use WhatsApp at {CONTACT.phoneUS}.
          </p>
          {intent !== "referral" && <Consultation initial={intent} />}
          <button type="button" onClick={() => setStatus("idle")} className="mt-8 bg-navy px-8 py-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-gold">
            Send Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden border border-bone bg-white p-5 shadow-2xl md:p-8 lg:p-12">
      <div className="absolute inset-x-0 top-0 h-1 bg-gold" />
      <div className="absolute right-0 top-0 h-32 w-32 -translate-y-16 translate-x-16 -rotate-45 bg-ivory" />
      <div className="relative z-10">
        <div className={`${compactHeading ? "contact-form-heading " : ""}mb-5 md:mb-8`}>
          <div className="font-mono mb-2 text-xs uppercase tracking-[0.12em] text-gold-ink">Private Access · Carlos Uzcategui</div>
          <Heading className="font-serif text-2xl text-navy md:text-3xl">{contactMode ? intentLabel : "Request a Seller Strategy Review"}</Heading>
          <p className="mt-3 font-sans text-[13px] font-light leading-relaxed text-navy/70">
            {contactMode ? "Share your objectives and how Carlos can reach you. Property details are optional for buyers, partners and referrals." : "Share your property address, timing and objectives so Carlos can prepare for your conversation."}
          </p>
        </div>

        <form name="seller-consultation" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} onFocus={handleFormFocus} className="space-y-4 md:space-y-6">
          <input type="hidden" name="form-name" value="seller-consultation" />
          {desk && <input type="hidden" name="desk" value={desk} readOnly />}
          {!desk && <div className="flex flex-col gap-2">
            <label className="input-label" htmlFor={fid("inquiryIntent")}>What would you like to discuss? (optional)</label>
            <select id={fid("inquiryIntent")} name="inquiryIntent" className="form-input" value={formData.inquiryIntent} onChange={(e) => setFormData({ ...formData, inquiryIntent: e.target.value })}>
              <option value="">Please select</option><option value="seller">Selling a property</option><option value="buyer">Buying a property</option><option value="professional">Professional or business inquiry</option><option value="unsure">Something else / not sure</option>
            </select>
          </div>}
          <div style={{ position: "absolute", left: "-9999px", top: "-9999px" }} aria-hidden="true">
            <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-2">
              <label className="input-label" htmlFor={fid("name")}>Full Name</label>
              <input required id={fid("name")} name="name" type="text" autoComplete="name" placeholder="Name" className="form-input" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="input-label" htmlFor={fid("email")}>Email Address</label>
              <input required id={fid("email")} name="email" type="email" autoComplete="email" placeholder="Email" className="form-input" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-2">
              <label className="input-label" htmlFor={fid("phone")}>Phone / WhatsApp</label>
              <input required id={fid("phone")} name="phone" type="tel" autoComplete="tel" placeholder="+1..." className="form-input" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="input-label" htmlFor={fid("timeline")}>Timeline</label>
              <div className="relative">
                <select id={fid("timeline")} name="timeline" className="form-input w-full cursor-pointer appearance-none pr-9" value={formData.timeline} onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}>
                  <option>Immediately</option>
                  <option>30-90 days</option>
                  <option>3-6 months</option>
                  <option>6+ months</option>
                  <option>Exploring options</option>
                </select>
                <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gold-ink">▾</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col gap-2">
              <label className="input-label" htmlFor={fid("propertyAddress")}>Property address{contactMode ? " (optional)" : ""}</label>
              <input required={!contactMode} id={fid("propertyAddress")} name="propertyAddress" type="text" autoComplete="street-address" placeholder="Street address" className="form-input" value={formData.propertyAddress} onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="input-label" htmlFor={fid("city")}>City{contactMode ? " (optional)" : ""}</label>
              <input required={!contactMode} id={fid("city")} name="city" type="text" autoComplete="address-level2" placeholder="Weston, Coral Gables, Brickell" className="form-input" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
            </div>
          </div>

          <PropertyPhotosField photos={photos} tone="light" />

          <div className="flex flex-col gap-2">
            <label className="input-label" htmlFor={fid("message")}>Message</label>
            <textarea id={fid("message")} name="message" rows={4} placeholder="What would you like Carlos to help you decide?" className="form-input" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
          </div>

          <p role="alert" aria-live="assertive" className="min-h-0">
            {status === "error" && (
              <span className="font-sans text-sm text-red-700 font-medium mt-2 inline-block">
                {errorMessage}
              </span>
            )}
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono text-xs uppercase tracking-[0.12em] text-navy/70">
            <span className="text-navy/70">Prefer to talk now?</span>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center text-gold-ink underline hover:text-gold-deep">
              WhatsApp US +1 954-865-6622
            </a>
            <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-6 items-center text-gold-ink underline hover:text-gold-deep">
              {CONTACT.email}
            </a>
          </div>

          <button type="submit" disabled={status === "submitting"} className="group flex w-full items-center justify-center gap-3 bg-navy py-5 font-sans text-xs font-bold uppercase tracking-[0.28em] text-white shadow-lg shadow-gold/10 transition-all hover:bg-gold disabled:opacity-60">
            {status === "submitting" ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />}
            {status === "submitting" ? "Sending…" : "Request a Private Conversation"}
          </button>
          <p className="font-mono text-center text-xs uppercase tracking-[0.12em] text-navy/70">
            {PUBLIC_COMPLIANCE}
          </p>
        </form>
      </div>
    </div>
  );
}
