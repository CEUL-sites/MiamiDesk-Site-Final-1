import { getAttribution, getLeadSource } from "../../lib/attribution";
import { submitWithBackup } from "../../lib/leadNotify";

export type MatchKind = "property" | "portfolio" | "buyer" | "campaign" | "exclusive";
export type Lang = "es" | "en";
export const matchFormName = (kind: MatchKind, lang: Lang) =>
  kind === "buyer" ? (lang === "es" ? "referral-intake-es" : "referral-intake") : "global-desk-listing";

// Only send fields declared on the two existing Netlify intakes. Never construct
// a cooperation-register submission or a client referral from an initial brief.
export async function requestMatch(data: FormData, kind: MatchKind, language: Lang, rendered: number) {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const buyer = kind === "buyer";
  const multiple = kind === "portfolio" || kind === "campaign";
  const formName = matchFormName(kind, language);
  const formRenderedAt = String(rendered);
  const name = value("name"), email = value("email"), company = value("company");
  const location = value("location"), type = value("type"), timeline = value("timeline");
  const price = [value("amount"), value("currency")].join(" ");
  const count = multiple ? Number(value("count")) : 1;
  const role = value("role");
  const botField = value("bot-field");
  if (botField || !value("consent") || !value("authority") || !name || !email || !location || !type ||
      !Number.isInteger(count) || count < (kind === "campaign" ? 3 : multiple ? 2 : 1) ||
      (!buyer && (!role || !value("transaction"))) || (role !== "owner" && !company) ||
      (buyer && !timeline) || ((!multiple || value("amount")) && !(Number(value("amount")) > 0))) {
    throw new Error("Incomplete brief");
  }
  const sourcePage = buyer ? "global-desk-agent-search" : window.location.pathname;
  const cooperation = value("discuss") ? "Open to discussing cooperation, subject to written brokerage review." : "";
  const summary = [buyer ? "Florida agent buyer brief" : "Private review: " + kind,
    location, type, buyer ? "" : value("transaction"), multiple ? String(count) + " properties" : "",
    value("amount") ? price : "", timeline, value("reference"), cooperation,
    buyer && value("beds") ? "Min beds: "+value("beds") : "",
    buyer && value("representation") ? "Preferred role: "+value("representation") : "",
    buyer && value("propertyRef") ? "Request written cooperation terms: "+value("propertyRef") : "",
    buyer ? "Agent authority and contact consent confirmed" : "Authority and contact consent confirmed"
  ].filter(Boolean).join(" · ");
  const fields: Record<string,string> = { email, language, sourcePage };
  if (buyer) {
    Object.assign(fields, {licenseeName:name, brokerageName:company, role:"Florida agent", preferredContact:"Email",
      registrationPurpose:"agent_registration", registrationVersion:"2", source:sourcePage,
      referralType:"International buyer search", clientSummary:summary,
      clientBudget:price, clientTimeline:timeline, clientLocation:location, clientNeed:type});
  } else {
    Object.assign(fields, {name, company, location, type, submitterType:role, propertyCount:String(count),
      listPath:"private_" + kind, askingPrice:value("amount") ? price : "", description:summary,
      timeline, authorization:"yes", consent:"yes"});
  }

  const body = new URLSearchParams({...getAttribution(), ...fields, "form-name":formName, "bot-field":botField, formRenderedAt});
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 20000);
  try {
    await submitWithBackup(async () => {
      const response = await fetch("/", {method:"POST", body, signal:controller.signal});
      // A generic 200 JSON (e.g. filtered request) is not a receipt.
      if (response.ok && response.headers.get("content-type")?.includes("json")) {
        const receipt = await response.json();
        if (receipt?.accepted !== true) throw new Error("Missing receipt");
      }
      return response;
    }, {name, email, city:location, timeline, message:summary, sourcePage, formName,
      leadSource:getLeadSource(), crmFields:fields, botField, formRenderedAt});
  } finally {
    window.clearTimeout(timer);
  }
  // Existing guarded acknowledgment, with a private-review template.
  void fetch("/.netlify/functions/lead-acknowledgment", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({name,email,language,desk:"private-match",formName,botField,formRenderedAt})
  }).catch(() => {});
}
