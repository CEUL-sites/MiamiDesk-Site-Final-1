import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { isSpanishLangRoute } from "../constants";
import { getConsent, setConsent as storeConsent, type Consent } from "../lib/consent";

// How long to wait for a route's hero CTA to mount before concluding the page
// has none. Every page except the homepage is a lazy chunk, so the CTA is not
// in the DOM when this component's effects first run.
const CTA_SETTLE_MS = 1500;

// Primary hero conversion actions the banner must not cover on desktop: the
// shared seller form button plus the video-hero CTAs on Home, Sellers, Buyers,
// Markets and Global Desk.
const HERO_CTA_SELECTOR = [
  ".hero-cta-main",
  ".city-hero .hh-ask button",
  ".seller-reach-primary",
  ".advisory-hero .advisory-primary",
  ".global-desk-hero-primary",
].join(", ");

const COPY = {
  en: {
    label: "Cookie preference", title: "Cookie Notice", short: "We use analytics cookies. ",
    long: "We use analytics cookies to understand site usage. Declining does not affect core functionality. ",
    policy: "Privacy Policy", accept: "Accept", decline: "Decline",
  },
  es: {
    label: "Preferencias de cookies", title: "Aviso de cookies", short: "Usamos cookies de análisis. ",
    long: "Usamos cookies de análisis para entender el uso del sitio. Rechazarlas no afecta las funciones principales. ",
    policy: "Privacidad (en inglés)", accept: "Aceptar", decline: "Rechazar",
  },
};

export function CookieBanner() {
  const { pathname } = useLocation();
  const t = COPY[isSpanishLangRoute(pathname) ? "es" : "en"];
  const [consent, setConsentState] = useState<Consent>("accepted"); // start hidden to avoid SSR flash
  const [ctaCovered, setCtaCovered] = useState(false);
  // Whether we yet know if this route has a hero CTA in view. Until it settles
  // the banner holds, so it can't flash over a CTA that is still loading.
  const [ctaResolved, setCtaResolved] = useState(false);
  // Backstop so yielding to the CTA can never swallow the prompt entirely: a
  // visitor who reads the hero without ever scrolling still gets the choice.
  const [waitedOut, setWaitedOut] = useState(false);

  useEffect(() => {
    setConsentState(getConsent());
  }, []);

  // On desktop the homepage seller form sits on the right, so the banner yields while the
  // primary CTA is visible and, after the backstop timeout, appears in the
  // lower-left copy column instead of covering the conversion action.
  //
  // Mobile is deliberately untouched: there the banner spans the full width
  // well below the CTA and never covers it, and MobileStickyCTA waits on the
  // consent choice, so delaying the banner there would delay the pill too.
  //
  // This does not weaken consent. Non-essential storage is gated independently
  // of this banner — Google Consent Mode defaults to denied for EU/EEA/UK/ES,
  // and pixelsAllowed() in index.html holds Meta/LinkedIn until an explicit
  // opt-in — so nothing fires early just because the banner renders later.
  //
  // Every route except the homepage is a lazy chunk, so querying for the CTA
  // once on mount found nothing on exactly the pages that have one
  // (/sell-south-florida, /buy, /global-desk) and the banner rendered straight
  // over it. Watch the tree until the CTA mounts, and re-run per route so a
  // client-side navigation re-evaluates instead of keeping the previous page's
  // answer.
  useEffect(() => {
    setCtaCovered(false);
    setCtaResolved(false);

    const desktop = window.matchMedia("(min-width: 768px)");
    let observer: IntersectionObserver | null = null;
    let mutation: MutationObserver | null = null;
    let settle: number | undefined;
    let cta: Element | null = null;

    const sync = () => {
      observer?.disconnect();
      observer = null;
      if (!cta) return;
      if (!desktop.matches) {
        setCtaCovered(false);
        setCtaResolved(true);
        return;
      }
      // Resolve inside the callback, not at observe() time: the first
      // intersection record arrives a frame later, and resolving early would
      // show the banner for that frame.
      observer = new IntersectionObserver(
        ([entry]) => {
          setCtaCovered(entry.isIntersecting);
          setCtaResolved(true);
        },
        { threshold: 0.1 }
      );
      observer.observe(cta);
    };

    const findCta = () => {
      const found = document.querySelector(HERO_CTA_SELECTOR);
      if (!found || found === cta) return;
      cta = found;
      mutation?.disconnect();
      mutation = null;
      window.clearTimeout(settle);
      sync();
    };

    findCta();
    if (!cta) {
      mutation = new MutationObserver(findCta);
      mutation.observe(document.body, { childList: true, subtree: true });
      // No CTA showed up in time — this page has none, so stop holding.
      settle = window.setTimeout(() => setCtaResolved(true), CTA_SETTLE_MS);
    }

    desktop.addEventListener("change", sync);
    return () => {
      observer?.disconnect();
      mutation?.disconnect();
      window.clearTimeout(settle);
      desktop.removeEventListener("change", sync);
    };
  }, [pathname]);

  useEffect(() => {
    const id = window.setTimeout(() => setWaitedOut(true), 12000);
    return () => window.clearTimeout(id);
  }, []);

  // The 12s backstop overrides both gates, so a slow or missing CTA can never
  // suppress the prompt for the whole visit.
  const shown = consent === null && (waitedOut || (ctaResolved && !ctaCovered));

  // Phones: publish the banner's height as --cookie-banner-h while it is on
  // screen, so the bottom-anchored assistant dock and chat dialog sit above it
  // instead of underneath it (the banner's z-index wins). Layout only — the
  // consent state and its gating are untouched.
  const bannerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const el = bannerRef.current;
    if (!shown || !el) {
      // The published HTML can arrive with the height already written on <html>.
      root.style.removeProperty("--cookie-banner-h");
      return;
    }
    const phone = window.matchMedia("(max-width: 767px)");
    const update = () => {
      if (phone.matches) root.style.setProperty("--cookie-banner-h", `${Math.ceil(el.getBoundingClientRect().height)}px`);
      else root.style.removeProperty("--cookie-banner-h");
    };
    update();
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
    ro?.observe(el);
    phone.addEventListener("change", update);
    return () => {
      ro?.disconnect();
      phone.removeEventListener("change", update);
      root.style.removeProperty("--cookie-banner-h");
    };
  }, [shown]);

  if (!shown) return null;

  // storeConsent persists the choice and emits "hp-consent-change" so the
  // tracking layer (src/lib/analytics.ts) honors it immediately this session.
  const accept = () => { storeConsent("accepted"); setConsentState("accepted"); };
  const decline = () => { storeConsent("declined"); setConsentState("declined"); };

  return (
    <div
      ref={bannerRef}
      role="dialog"
      aria-label={t.label}
      className="cookie-consent-dialog fixed bottom-0 left-0 right-0 z-[9999] flex items-center gap-3 border-t border-gold/25 bg-navy-deep/95 px-4 py-2.5 shadow-2xl backdrop-blur md:bottom-6 md:left-6 md:right-auto md:block md:max-w-xs md:rounded-lg md:border md:px-5 md:py-4"
    >
      {/* Phones: one slim row (≈56px) so the banner never covers the hero address field. */}
      <p className="hidden font-mono text-xs uppercase tracking-[0.12em] text-gold md:block">{t.title}</p>
      <p className="min-w-0 flex-1 font-sans text-xs leading-snug text-white/75 md:mt-1 md:leading-relaxed">
        <span className="md:hidden">{t.short}</span>
        <span className="hidden md:inline">{t.long}</span>
        <a href="/privacy" className="underline hover:text-gold">{t.policy}</a>
      </p>
      <div className="flex shrink-0 gap-2 md:mt-2.5">
        <button
          onClick={accept}
          className="min-h-[40px] bg-gold px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-navy transition-opacity hover:opacity-90 md:flex-1 md:py-2.5"
        >
          {t.accept}
        </button>
        <button
          onClick={decline}
          className="min-h-[40px] border border-white/20 px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-white/40 hover:text-white md:flex-1 md:py-2.5"
        >
          {t.decline}
        </button>
      </div>
    </div>
  );
}
