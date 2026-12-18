import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { classifyRouteContext, pushEvent } from "../lib/analytics";
import { captureAttribution } from "../lib/attribution";
import { isTrackingAllowed } from "../lib/consent";

// react-snap (puppeteer) sets navigator.webdriver = true during prerender builds.
// We use this to suppress all analytics during the static-site generation pass
// so build-time page visits don't appear as real sessions in GA4 / Meta / LinkedIn.
const isPrerender = typeof navigator !== "undefined" && navigator.webdriver;

// Delegated tracking for every contact CTA on the site (WhatsApp, phone, and
// guide downloads) so we don't have to wire an onClick into each of the dozens
// of anchors spread across pages. Fires both the legacy event names (kept for
// existing GTM triggers) and the standardized Batch-2 names with a
// form_location param so each contact is attributable to the page it came from.
function handleGlobalClick(e: MouseEvent) {
  const target = (e.target as Element).closest("a");
  if (!target) return;

  const href = target.getAttribute("href") ?? "";
  const form_location = typeof window !== "undefined" ? window.location.pathname : "";
  const routeCtx = classifyRouteContext(form_location);

  // Legacy names stay (existing GTM triggers); the spec names are additive.
  if (href.includes("wa.me/1954")) {
    pushEvent("whatsapp_click_us", { destination: href.split(/[?#]/)[0] });
    pushEvent("contact_whatsapp", { line: "us", destination: href.split(/[?#]/)[0], form_location, ...routeCtx });
    pushEvent("whatsapp_click", { region: "us", destination: href.split(/[?#]/)[0], form_location, ...routeCtx });
  } else if (href.includes("wa.me/346") || href.includes("wa.me/34")) {
    pushEvent("whatsapp_click_madrid", { destination: href.split(/[?#]/)[0] });
    pushEvent("contact_whatsapp", { line: "es", destination: href.split(/[?#]/)[0], form_location, ...routeCtx });
    pushEvent("whatsapp_click", { region: "es", destination: href.split(/[?#]/)[0], form_location, ...routeCtx });
  }

  if (href.startsWith("tel:")) {
    const region = href.startsWith("tel:+34") ? "es" : "us";
    pushEvent("contact_call", { destination: href.split(/[?#]/)[0], form_location, ...routeCtx });
    pushEvent("phone_click", { region, destination: href.split(/[?#]/)[0], form_location, ...routeCtx });
  }

  if (href.startsWith("mailto:")) {
    // Destination omitted on purpose: the domain is enough and keeps the
    // address itself out of analytics.
    pushEvent("email_click", { form_location, ...routeCtx });
  }

  // Strategy-conversation CTAs: every booking path on the site routes to the
  // /contact form (there is no external scheduler).
  if (/^(https:\/\/homesprofessional\.com)?\/contact(?:[?#]|$)/.test(href)) {
    const cta_text = (target.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 100);
    pushEvent("booking_click", { destination: href.split(/[?#]/)[0], cta_text, form_location, ...routeCtx });
  }

  if (target.hasAttribute("download")) {
    const url = (target.getAttribute("href") ?? "").split(/[?#]/)[0];
    const filename = url.split("/").pop() ?? url;
    pushEvent("lead_magnet_download", { file: filename, url });
    pushEvent("download_guide", { guide: filename, form_location, ...routeCtx });
  }
}

export function Analytics() {
  const location = useLocation();

  useEffect(() => {
    if (isPrerender) return;
    captureAttribution();
  }, []);

  useEffect(() => {
    if (isPrerender) return;
    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, []);

  useEffect(() => {
    if (isPrerender || !isTrackingAllowed()) return; // visitor declined analytics cookies
    const path = location.pathname;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "spa_pageview",
      page_path: path,
      page_location: window.location.origin + path,
      page_title: document.title,
      ...classifyRouteContext(location.pathname),
    });

    if (typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }, [location]);

  return null;
}
