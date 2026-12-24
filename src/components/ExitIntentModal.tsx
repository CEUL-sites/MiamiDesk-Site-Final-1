import { getAttribution, getLeadSource } from "../lib/attribution";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Download, FileText, Loader2, X } from "lucide-react";
import { LEAD_MAGNETS } from "../constants";
import { pushEvent, trackFunnelEvent } from "../lib/analytics";
import { submitWithBackup } from "../lib/leadNotify";
import { useDialogFocus } from "../lib/useDialogFocus";

// Abandonment capture — once per session, deliberately quiet.
// Desktop: when the cursor leaves through the top of the viewport (closing or
// switching tabs), offer the Seller's Net Sheet for an email. Arms after a 12s
// dwell so quick bounces never see it.
// Mobile (no exit-intent signal exists): arms after a longer dwell AND requires
// engagement (the visitor scrolled into the page), then fires on a quick scroll
// back to the top. Switching apps is not a trigger: people do that to look up an
// address or to open WhatsApp, and came back to a form covered by this dialog.
// It never opens once the visitor has typed in a form or tapped WhatsApp or a
// phone number: they are already getting in touch.

const SHOWN_KEY = "hp_exit_intent_shown";
const ARM_DELAY_MS = 12_000;
const MOBILE_ARM_DELAY_MS = 20_000;

const encodeForm = (data: Record<string, string>) => new URLSearchParams(data).toString();

type Lang = "en" | "es";

const COPY = {
  en: {
    dialogAriaLabel: "Free Seller's Net Sheet",
    closeLabel: "Close",
    declineLabel: "No thanks",
    pdfNote: "",
    eyebrow: "Before you go",
    headline: "Know what you'd actually keep.",
    bodyPrefix: "The free",
    bodySuffix: "— commissions, taxes, and closing costs, line by line.",
    emailPlaceholder: "Your email address",
    emailAriaLabel: "Email address to receive the guide",
    errorMessage: "Could not send — please try again.",
    submitLabel: "Send Me the Free Guide",
    submittingLabel: "Sending…",
    footnote: "One email. No subscription. No listing commitment.",
    altLinkText: "Or get a free home valuation instead →",
    altLinkHref: "/home-value",
    successReadyLabel: "Ready to download",
    downloadLabel: "Download Net Sheet",
    successBodyPrefix: "A copy is on its way to your inbox. When you'd like numbers for your specific property,",
    successLinkText: "request a free, no-obligation valuation →",
    successLinkHref: "/home-value",
  },
  es: {
    // TODO: native Madrid editor review
    dialogAriaLabel: "Hoja de Ganancias Gratuita del Vendedor",
    // TODO: native Madrid editor review
    closeLabel: "Cerrar",
    declineLabel: "No, gracias",
    pdfNote: " (PDF en inglés)",
    // TODO: native Madrid editor review
    eyebrow: "Antes de irse",
    // TODO: native Madrid editor review
    headline: "Sepa lo que realmente se quedaría.",
    // TODO: native Madrid editor review
    bodyPrefix: "La",
    // TODO: native Madrid editor review
    bodySuffix: "gratuita — comisiones, impuestos y costos de cierre, línea por línea.",
    // TODO: native Madrid editor review
    emailPlaceholder: "Su correo electrónico",
    // TODO: native Madrid editor review
    emailAriaLabel: "Correo electrónico para recibir la guía",
    // TODO: native Madrid editor review
    errorMessage: "No se pudo enviar — inténtelo de nuevo.",
    // TODO: native Madrid editor review
    submitLabel: "Enviarme la Guía Gratuita",
    // TODO: native Madrid editor review
    submittingLabel: "Enviando…",
    // TODO: native Madrid editor review
    footnote: "Un solo correo. Sin suscripción. Sin compromiso de listado.",
    // TODO: native Madrid editor review
    altLinkText: "O solicite una valoración gratuita de su casa →",
    altLinkHref: "/es/vender#informe",
    // TODO: native Madrid editor review
    successReadyLabel: "Listo para descargar",
    // TODO: native Madrid editor review
    downloadLabel: "Descargar Hoja de Ganancias",
    // TODO: native Madrid editor review
    successBodyPrefix: "Una copia va en camino a su correo. Cuando desee cifras para su propiedad específica,",
    // TODO: native Madrid editor review
    successLinkText: "solicite una valoración gratuita y sin compromiso →",
    successLinkHref: "/es/vender#informe",
  },
} as const;

export function ExitIntentModal({ lang = "en" }: { lang?: Lang } = {}) {
  const t = COPY[lang];
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  // Spam timing is measured from when the form became visible, not page load.
  const renderedAt = useRef(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogFocus(open, dialogRef);
  useEffect(() => {
    if (!open) return;
    renderedAt.current = Date.now();
    closeRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SHOWN_KEY) === "1") return;
    } catch { return; }

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    let armed = false;

    const trigger = (reason: string) => {
      try { sessionStorage.setItem(SHOWN_KEY, "1"); } catch { /* private mode */ }
      setOpen(true);
      trackFunnelEvent("exit_intent_shown", {
        offer: "seller-net-sheet",
        device: isTouch ? "mobile" : "desktop",
        trigger: reason,
        lang,
      });
      cleanup();
    };

    // Desktop — cursor leaves through the top of the viewport.
    const onMouseOut = (e: MouseEvent) => {
      if (!armed || e.relatedTarget || e.clientY > 0) return;
      trigger("mouseout");
    };

    // Mobile — engaged (scrolled in) + a leaving gesture.
    let engaged = false;
    let lastY = typeof window !== "undefined" ? window.scrollY : 0;
    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0 && y / docH > 0.4) engaged = true;
      // Fast scroll back up to the top after engaging = "I'm leaving."
      if (armed && engaged && y < 80 && lastY - y > 12) trigger("scroll-up");
      lastY = y;
    };
    const standDown = () => {
      try { sessionStorage.setItem(SHOWN_KEY, "1"); } catch { /* private mode */ }
      cleanup();
    };
    const onInput = (e: Event) => {
      if (e.target instanceof Element && e.target.closest("form")) standDown();
    };
    const onContactClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('a[href*="wa.me/"], a[href^="tel:"], a[href^="mailto:"]')) standDown();
    };

    const armTimer = window.setTimeout(() => { armed = true; }, isTouch ? MOBILE_ARM_DELAY_MS : ARM_DELAY_MS);

    function cleanup() {
      window.clearTimeout(armTimer);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("click", onContactClick, true);
    }

    if (isTouch) {
      window.addEventListener("scroll", onScroll, { passive: true });
    } else {
      document.addEventListener("mouseout", onMouseOut);
    }
    document.addEventListener("input", onInput, true);
    document.addEventListener("click", onContactClick, true);
    return cleanup;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    try {
      const formRenderedAt = String(renderedAt.current);
      const pagePath = window.location.pathname;
      // Both paths, independently — see submitWithBackup. formRenderedAt keeps
      // this form out of the "missing timestamp" spam signal on both paths.
      await submitWithBackup(
        () => fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encodeForm({
            "form-name": "lead-magnet-download",
            ...getAttribution(),
            pagePath,
            "bot-field": "",
            formRenderedAt,
            email,
            guide: "seller-net-sheet-2026-exit-intent",
            language: lang,
          }),
        }),
        {
          email,
          sourcePage: `exit-intent${pagePath.replace(/\/+$/, "").replace(/\//g, "-")}`,
          formName: "lead-magnet-download",
          leadSource: getLeadSource(),
          message: "Seller's Net Sheet 2026 (exit intent)",
          crmFields: { guide: "seller-net-sheet-2026-exit-intent", language: lang },
          botField: "",
          formRenderedAt,
        },
      );
      // Deliver the guide by email so the lead keeps it even if they never click
      // the on-page download, and gets a branded, down-funnel touch.
      fetch("/.netlify/functions/lead-acknowledgment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formName: "lead-magnet-download", email, guide: "seller-net-sheet-2026-exit-intent", language: lang }),
      }).catch(() => {});
      trackFunnelEvent("exit_intent_capture", { offer: "seller-net-sheet", lang });
      // GA4 lead event only. Deliberately NOT trackLead(): an email-only PDF
      // download must not feed the Meta "Lead" / LinkedIn conversions that
      // ad sets optimize toward.
      pushEvent("generate_lead", { form_name: "lead-magnet-download", form: "lead-magnet-download", lead_type: "content_download", lang });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/70 p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.dialogAriaLabel}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md border border-gold/30 bg-white shadow-2xl shadow-black/50"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t.closeLabel}
          className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-gold-soft"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="border-b border-bone bg-navy-deep py-6 pl-8 pr-14">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.eyebrow}</p>
          <h3 className="mt-2 font-serif text-2xl leading-snug text-white">
            {t.headline}
          </h3>
        </div>

        <div className="p-8">
          {status === "success" ? (
            <div className="flex flex-col items-start gap-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
                <CheckCircle2 size={13} /> {t.successReadyLabel}
              </span>
              <a
                href={LEAD_MAGNETS.sellerNetSheet.url}
                download
                className="inline-flex items-center gap-2 bg-gold px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
              >
                <Download size={13} />
                {t.downloadLabel}
              </a>
              <p className="font-sans text-sm leading-relaxed text-navy/70">
                {t.successBodyPrefix}{" "}
                <a href={t.successLinkHref} onClick={() => setOpen(false)} className="text-gold-ink underline underline-offset-2 hover:text-navy">
                  {t.successLinkText}
                </a>
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center border border-gold/30 bg-gold/8">
                  <FileText size={18} className="text-gold" />
                </div>
                <p className="font-sans text-sm leading-relaxed text-navy/65">
                  {t.bodyPrefix} <strong className="text-navy">{LEAD_MAGNETS.sellerNetSheet.title}</strong>{t.pdfNote}{" "}
                  {t.bodySuffix}
                </p>
              </div>
              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
                <input
                  required
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  autoComplete="email"
                  inputMode="email"
                  className="w-full border border-hairline bg-ivory px-4 py-3 font-sans text-base text-navy outline-none transition-colors placeholder:text-navy/70 focus:border-gold/50"
                  aria-label={t.emailAriaLabel}
                />
                {status === "error" && (
                  <p className="font-sans text-xs text-red-600/80">{t.errorMessage}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex items-center justify-center gap-2 bg-navy-deep px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {status === "submitting"
                    ? <><Loader2 size={13} className="animate-spin" /> {t.submittingLabel}</>
                    : <><Download size={13} /> {t.submitLabel}</>}
                </button>
              </form>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-navy/70">
                {t.footnote}
              </p>
              <a href={t.altLinkHref} onClick={() => setOpen(false)} className="mt-4 inline-block font-sans text-xs text-gold-ink underline underline-offset-2 hover:text-navy">
                {t.altLinkText}
              </a>
              <button type="button" onClick={() => setOpen(false)} className="mt-2 flex min-h-11 w-full items-center justify-center font-sans text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold-ink">
                {t.declineLabel}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
