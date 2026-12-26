import { MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { COOPERATION_REGISTER_PATH } from "./CooperationRoutes";
import { isSpainMarketRoute, isSpanishLangRoute, pageWhatsapp } from "../constants";
import { trackContact, trackMicroConversion } from "../lib/analytics";
import { getConsent } from "../lib/consent";
import { shouldRenderMobileSticky } from "./mobileStickyModel";

// The pill sits 20px (bottom-5) above the viewport bottom and stands ~68px
// tall. Reserve slightly more than its full footprint so the guard band always
// covers it, whatever the viewport height.
const STICKY_CTA_RESERVED_PX = 96;

type Props = {
  lang?: "en" | "es";
  /** For pages whose subject is not selling in Florida, such as Global Desk and buyer articles. */
  action?: { label: string; href: string };
};

export function MobileStickyCTA({ lang, action }: Props = {}) {
  const { pathname } = useLocation();
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const globalDeskRoute = normalizedPathname === "/global-desk" || normalizedPathname === "/es/spain-desk";
  const spanishLabels = lang ? lang === "es" : isSpanishLangRoute(pathname);
  // Agents and Global Desk answer on the U.S. line in both languages.
  const agentRoute = normalizedPathname === "/agents" || normalizedPathname === "/es/agentes";
  const spainMarket = !globalDeskRoute && !agentRoute && isSpainMarketRoute(pathname);
  // Spanish pages for owners with a property in Spain.
  const spainOwnerRoute = normalizedPathname.startsWith("/vender-");
  const buyerRoute = normalizedPathname === "/buy" || normalizedPathname === "/es/comprar";
  // The GILMAR desk converts agents and Spain-portfolio buyers, not sellers:
  // the action must open its own registration desk, never the Miami /sell form.
  const gilmarRoute = normalizedPathname === "/gilmar-spain";
  const defaultActionHref = gilmarRoute ? "#register-desk" : globalDeskRoute ? `${COOPERATION_REGISTER_PATH[spanishLabels ? "es" : "en"]}#campaign-review` : spainOwnerRoute ? "#consulta" : agentRoute ? "#south-florida-referral" : buyerRoute
    ? normalizedPathname === "/buy"
      ? "#buyer-mandate"
      : "/es/contacto"
    : spanishLabels
      ? "/es/vender#contact"
      : "/sell#contact";

  // These pages act on the default above even when they also carry a longer form further down.
  const keepsDefault = agentRoute || globalDeskRoute || spainOwnerRoute;

  const [hidden, setHidden] = useState(false);
  const [consentPending, setConsentPending] = useState(true);
  const [guardVisible, setGuardVisible] = useState(false);
  // Default to the route's primary funnel. If the page has an in-page form,
  // target that instead so we never navigate the user away mid-decision.
  const [actionHref, setActionHref] = useState(defaultActionHref);

  // Hide when the relevant form is visible — the user is already in the funnel.
  useEffect(() => {
    const el = buyerRoute
      ? document.getElementById("buyer-mandate") ?? document.getElementById("contact")
      : agentRoute ? document.getElementById("agent-intake") : spainOwnerRoute ? document.getElementById("consulta") : document.getElementById("register-desk") ??
        document.getElementById("list-here") ??
        document.getElementById("listing-request") ??
        document.getElementById("contact");
    setActionHref(el && !keepsDefault ? `#${el.id}` : defaultActionHref);
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [agentRoute, buyerRoute, defaultActionHref, keepsDefault, spainOwnerRoute]);

  // Elements marked data-sticky-cta-guard (e.g. the review spotlight card)
  // must never sit under the pill. The observer root is shrunk to the bottom
  // band of the viewport where the pill lives, so the pill yields only while
  // a guarded element actually crosses that band.
  //
  // The band is sized in pixels from the pill's own footprint, not as a share
  // of the viewport: on short landscape screens a percentage band goes
  // shallower than the pill, and a card could clear the band while still
  // sitting under the pill's upper edge — the very overlap this prevents.
  useEffect(() => {
    const intersecting = new Set<Element>();
    let observer: IntersectionObserver | null = null;
    let guards = new Set<Element>();

    const observeGuards = () => {
      observer?.disconnect();
      intersecting.clear();
      // Inset the root's top edge so only the pill's own strip remains.
      const topInset = Math.max(0, window.innerHeight - STICKY_CTA_RESERVED_PX - 24);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) intersecting.add(entry.target);
            else intersecting.delete(entry.target);
          }
          setGuardVisible(intersecting.size > 0);
        },
        { rootMargin: `-${topInset}px 0px 0px 0px`, threshold: 0 }
      );
      guards.forEach((guard) => observer?.observe(guard));
    };

    const syncGuards = () => {
      const next = new Set(document.querySelectorAll("[data-sticky-cta-guard]"));
      if (next.size === guards.size && [...next].every(el => guards.has(el))) return;
      guards = next;
      observeGuards();
    };
    guards = new Set(document.querySelectorAll("[data-sticky-cta-guard]"));
    observeGuards();
    // Below-the-fold sections are lazy mounted after this component's effect.
    const mutations = new MutationObserver(syncGuards);
    mutations.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", observeGuards);
    window.addEventListener("orientationchange", observeGuards);
    return () => {
      observer?.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", observeGuards);
      window.removeEventListener("orientationchange", observeGuards);
    };
  }, [pathname]);

  // The cookie dialog temporarily owns the mobile bottom action area. Hiding
  // this bar until a choice is made prevents two competing fixed controls.
  useEffect(() => {
    const syncConsent = () => setConsentPending(getConsent() === null);
    syncConsent();
    window.addEventListener("hp-consent-change", syncConsent);
    return () => window.removeEventListener("hp-consent-change", syncConsent);
  }, []);

  if (!shouldRenderMobileSticky({ formVisible: hidden, consentPending, guardVisible })) return null;

  // One US line (+1) for every page except the GILMAR Spain desk. Spanish pages
  // get a Spanish prefill, and Spain pages a message about Spain.
  const whatsappHref = pageWhatsapp(pathname, spanishLabels);
  const actionLabel = gilmarRoute ? (spanishLabels ? "Registrarse" : "Register") : globalDeskRoute ? (spanishLabels ? "Evaluar campaña" : "Campaign review") : spainOwnerRoute ? "Presentar mi propiedad" : agentRoute ? (spanishLabels ? "Referir cliente" : "Refer a client") : buyerRoute
    ? spanishLabels
      ? "Iniciar búsqueda"
      : "Start My Search"
    : spanishLabels
      ? "Vender mi casa"
      : spainMarket
        ? "List My Property"
        : "Sell My Home";

  return (
    <div className="pointer-events-none fixed bottom-[calc(12px+env(safe-area-inset-bottom))] left-0 right-0 z-50 flex justify-center px-3 lg:hidden">
      <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-gold/25 bg-navy-deep/92 px-2.5 py-2 shadow-2xl shadow-black/60 backdrop-blur-md">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackContact("whatsapp", "mobile_sticky");
            trackMicroConversion("hp_cta_click", {
              type: gilmarRoute ? "whatsapp_es" : "whatsapp_us",
              location: "mobile_sticky",
            });
          }}
          className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-white/85 transition-all duration-100 active:scale-95"
        >
          <MessageSquare size={13} className="text-gold" />
          WhatsApp
        </a>
        <a
          href={action?.href ?? actionHref}
          onClick={() => {
            trackMicroConversion("hp_cta_click", {
              type: "mobile_sticky_action",
              location: "mobile_sticky",
            });
          }}
          className="flex items-center gap-2 whitespace-nowrap rounded-full bg-gold px-4 py-3 font-sans text-xs font-bold uppercase tracking-[0.05em] text-navy transition-all duration-100 hover:bg-gold-soft active:scale-95"
        >
          {action?.label ?? actionLabel}
        </a>
      </div>
    </div>
  );
}
