import { getAttribution } from "./attribution";
import { isTrackingAllowed } from "./consent";

// Raw first-touch values stay in the CRM submission only.
export function analyticsAttribution(raw: Record<string,string>) {
  const clean: Record<string,string> = {};
  for (const key of ["utm_source","utm_medium","utm_campaign","utm_content"]) {
    const value = raw[key];
    if (/^[a-z][a-z0-9_-]{0,49}$/i.test(value || "") && !/\d{7}/.test(value)) clean[key] = value;
  }
  if (raw.landing_page) clean.landing_page = raw.landing_page.split(/[?#]/)[0];
  return clean;
}

export type EventPayload = Record<string, unknown>;

export type PageLanguage = "en" | "es";
export type BusinessDivision =
  | "sfl_seller"
  | "spain_global_desk"
  | "seo_journal"
  | "buyer_desk"
  | "agents_recruiting"
  | "listings_markets"
  | "brand_core";

/**
 * Classify a site pathname into institutional language and business division
 * dimensions for GA4 reporting across Carlos's operating lines.
 */
export function classifyRouteContext(pathname: string): {
  page_language: PageLanguage;
  business_division: BusinessDivision;
} {
  const clean = (pathname || "/")
    .split(/[?#]/)[0]
    .toLowerCase()
    .replace(/\/+$/, "") || "/";

  const page_language: PageLanguage =
    clean === "/es" ||
    clean.startsWith("/es/") ||
    clean.startsWith("/vender-") ||
    clean === "/la-comision-secreta"
      ? "es"
      : "en";

  let business_division: BusinessDivision = "brand_core";
  if (
    clean === "/global-desk" ||
    clean === "/gilmar-spain" ||
    clean === "/spain-mls-listing" ||
    clean === "/es/spain-desk" ||
    clean.startsWith("/vender-")
  ) {
    business_division = "spain_global_desk";
  } else if (clean === "/journal" || clean.startsWith("/journal/")) {
    business_division = "seo_journal";
  } else if (
    clean === "/sell" ||
    clean.startsWith("/sell-") ||
    clean === "/es/vender" ||
    clean.startsWith("/es/vender-") ||
    clean === "/home-value" ||
    clean === "/thanks/seller"
  ) {
    business_division = "sfl_seller";
  } else if (
    clean === "/buy" ||
    clean === "/es/comprar" ||
    clean === "/new-construction" ||
    clean === "/thanks/buyer"
  ) {
    business_division = "buyer_desk";
  } else if (
    clean === "/agents" ||
    clean === "/es/agentes" ||
    clean === "/la-comision-secreta" ||
    clean === "/thanks/agent" ||
    clean === "/es/gracias/agente"
  ) {
    business_division = "agents_recruiting";
  } else if (clean === "/listings" || clean === "/market-data") {
    business_division = "listings_markets";
  }

  return { page_language, business_division };
}

function currentRouteContext(): Partial<{
  page_language: PageLanguage;
  business_division: BusinessDivision;
}> {
  if (typeof window === "undefined" || !window.location?.pathname) {
    return {};
  }
  return classifyRouteContext(window.location.pathname);
}

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    lintrk?: (action: string, payload?: Record<string, unknown>) => void;
  }
}

/**
 * Navigate to `url` after giving the queued analytics tags a chance to send.
 *
 * Every lead form used to do `trackLead(...); window.location.href = "/thanks/x"`
 * on one line. `trackLead` pushes to `dataLayer` synchronously, but GTM
 * dispatching the GA4 and Meta requests is asynchronous — so the browser could
 * begin unloading the page before those beacons left, and the conversion was
 * simply never recorded. The lead itself was never at risk (the Netlify Forms
 * POST and the keepalive backup both complete independently); what was lost was
 * the record of it, which is the number used to judge whether the site is
 * working at all.
 *
 * GTM's `eventCallback` fires once the tags for the queued pushes have run, so
 * the common case navigates as soon as the beacons are away — typically well
 * under the timeout, not after it.
 *
 * Navigation is guaranteed regardless: `go` is idempotent and a hard timer
 * fires it even when GTM is absent, blocked by an ad blocker, or broken. A
 * visitor must always reach the thank-you page, so analytics never gets a vote
 * on whether the redirect happens — only on how long it may wait.
 */
export function navigateAfterTracking(url: string, timeoutMs = 600): void {
  let navigated = false;
  const go = () => {
    if (navigated) return;
    navigated = true;
    window.location.href = url;
  };

  // Consent declined means nothing was queued, so there is nothing to wait for.
  if (!isTrackingAllowed()) {
    go();
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "nav_flush", eventCallback: go, eventTimeout: timeoutMs });
  window.setTimeout(go, timeoutMs);
}

export function pushEvent(eventName: string, payload?: EventPayload): void {
  if (!isTrackingAllowed()) return; // visitor declined analytics cookies
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...payload });
}

export function trackMicroConversion(eventName: string, params: Record<string, string>): void {
  if (typeof window !== "undefined") pushEvent(eventName, params);
}

/** Convert snake_case to PascalCase for Meta custom event names. */
function toPascalCase(name: string): string {
  return name
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

/**
 * Fire a mid-funnel intent signal to GTM and Meta Pixel as a CUSTOM event.
 *
 * These are NOT full lead conversions — they are warm-intent signals used to
 * build retargeting audiences in Meta Ads Manager and GA4 (via GTM):
 *   - seller_intake_step1   → visitor entered a property address
 *   - exit_intent_shown     → exit-intent modal was displayed
 *   - exit_intent_capture   → visitor submitted their email in the exit modal
 *   - net_sheet_download    → visitor downloaded the Seller's Net Sheet
 *   - sticky_cta_home_value → visitor clicked "Get My Home Value" in sticky bar
 *
 * GTM: pushed as snake_case dataLayer events (same pattern as pushEvent).
 * Meta Pixel: fired as fbq("trackCustom", PascalCaseName) so they appear in
 *   Events Manager as custom events and can be used to define Custom Audiences.
 * LinkedIn: intentionally omitted — Insight Tag custom conversions are
 *   URL-match / conversion-ID based and don't benefit from JS custom events.
 *
 * Attribution (UTM / referrer / landing page) is attached automatically,
 * identical to trackLead, so every audience segment is source-attributable.
 */
export function trackFunnelEvent(name: string, payload?: EventPayload): void {
  const attribution = analyticsAttribution(getAttribution());
  const detail: EventPayload = { ...attribution, ...payload };

  // GTM / GA4 dataLayer
  pushEvent(name, detail);

  // Meta Pixel — custom event (not standard Lead)
  if (isTrackingAllowed() && typeof window.fbq === "function") {
    window.fbq("trackCustom", toPascalCase(name), detail);
  }
}

export type LeadType = "seller" | "buyer" | "agent" | "inquiry";

export type ContactMethod = "phone" | "whatsapp";

/**
 * Fire a contact-intent conversion when a visitor taps a call or WhatsApp link.
 *
 * Phone calls and WhatsApp chats are a major share of seller contacts (the
 * equity-rich seller demographic skews toward calling), but were previously
 * untracked — so Meta/Google couldn't optimize ad delivery toward call-intent
 * users, and the channel's ROI was invisible.
 *   • GTM / GA4  — `contact_click` event with method + location
 *   • Meta Pixel — standard `Contact` event (ad sets can optimize for it)
 *
 * Attribution (UTM/referrer/landing page) is attached so each contact is
 * source-attributable, identical to trackLead. We deliberately fire `Contact`
 * (not `Lead`) so form submissions remain the clean primary conversion and
 * calls/chats are a distinct, measurable mid-funnel signal.
 */
export function trackContact(method: ContactMethod, location: string): void {
  const attribution = analyticsAttribution(getAttribution());
  const detail: EventPayload = {
    ...currentRouteContext(),
    contact_method: method,
    location,
    ...attribution,
  };

  // GTM / GA4 dataLayer
  pushEvent("contact_click", detail);

  // Meta Pixel — standard Contact event.
  if (isTrackingAllowed() && typeof window.fbq === "function") {
    window.fbq("track", "Contact", detail);
  }
}

/**
 * Fire a lead conversion across every connected channel at once:
 *   • GTM dataLayer  — `generate_lead` + the existing form_submit_* event
 *   • Meta Pixel     — standard `Lead` event (so ad sets can optimize for it)
 *   • LinkedIn       — Insight Tag conversion
 *
 * The first-touch attribution (UTM/referrer/campaign) is attached automatically
 * so every conversion is tied back to the channel that produced it.
 */
export function trackLead(type: LeadType, payload?: EventPayload): void {
  const attribution = analyticsAttribution(getAttribution());
  const detail: EventPayload = {
    ...currentRouteContext(),
    lead_type: type,
    ...attribution,
    ...payload,
  };
  // Spec param name. `form` stays for existing GA4 reports.
  if (detail.form !== undefined && detail.form_name === undefined) detail.form_name = detail.form;

  // GTM / GA4 — generic conversion + keep the legacy granular event.
  pushEvent("generate_lead", detail);
  pushEvent(`form_submit_${type}`, detail);

  // Meta Pixel — standard Lead event.
  if (isTrackingAllowed() && typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_category: type,
      content_name: payload?.form ?? type,
      ...attribution,
    });
  }

  // LinkedIn Insight Tag conversion.
  if (isTrackingAllowed() && typeof window.lintrk === "function") {
    window.lintrk("track", { conversion_id: `lead_${type}` });
  }
}
