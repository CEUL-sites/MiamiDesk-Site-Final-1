// AI assistant chat → HubSpot + email alert, for visitors who type their contact
// details into the conversation instead of registering.
//
// When the model hands off ([HANDOFF_READY]) the visitor is told Carlos will
// respond personally, so the lead must reach the same places every website
// form reaches: the HubSpot inquiry queue (whose sync also sends the optional
// owner WhatsApp alert) and the Resend email to Carlos. If neither accepts it,
// the lead is kept in the dead-letter store rather than lost.
//
// A visitor who registered through the chat form has already been delivered
// down the standard two paths, so this module only handles unregistered
// sessions. Only the visitor's own messages are read, and only contact details
// a parser recognises are taken: no contact found means no lead (the handoff
// panel still offers WhatsApp and phone).
//
// scripts/verify-ai-desk-handoff-lead.ts asserts on the pure parts.

import { findPhoneNumbersInText, type CountryCode } from "libphonenumber-js/min";
import type { AiDeskIntent, DeskMessage } from "./aiDeskIntentRouter";
import { assessLeadSpam, storeQuarantine } from "./leadSpam";
import { formatLeadEmail, formatLeadEmailSubject, scoreLead } from "./leadScore";
import { storeDeadLetter } from "./leadDeadLetter";
import { enqueueBackupLead } from "./hubspotQueue.mjs";
import { classifyInquiry } from "./hubspotSync.mjs";
import { conversationNeed } from "../../../src/components/assistant/registrationModel";

/** Same Netlify form-name as the chat registration panel, so HubSpot classifies it identically. */
export const CHAT_LEAD_FORM = "ai-desk-registration";

const EMAIL_RE = /[A-Z0-9._%+-]{1,64}@[A-Z0-9.-]{1,253}\.[A-Z]{2,24}/i;
// "My name is Ana Ruiz", "I am Carlos", "me llamo María José", "soy Luis Pérez".
// The name must start with a capital letter, so "I'm selling" or "soy propietario" never match.
const NAME_RE =
  /(?:^|[\s,.;:¿¡])(?:[Mm]y name is|I am|I['’]m|[Mm]e llamo|[Mm]i nombre es|[Ss]oy)\s+([A-ZÁÉÍÓÚÑÜ][a-záéíóúñü'’-]+(?:\s+[A-ZÁÉÍÓÚÑÜ][a-záéíóúñü'’-]+){0,3})/;
const NOT_NAMES = new Set(["Selling", "Looking", "Buying", "Interested", "Calling", "Here", "From", "Not", "Just", "Trying"]);

export interface ChatContact {
  name: string;
  email: string;
  phone: string;
}

/** Contact details the visitor typed. The latest mention wins; prices and years are never read as phones. */
export function extractChatContact(messages: DeskMessage[], defaultCountry: CountryCode = "US"): ChatContact {
  const contact: ChatContact = { name: "", email: "", phone: "" };
  for (const m of messages) {
    if (m.role !== "user" || typeof m.content !== "string") continue;
    const text = m.content;
    const email = text.match(EMAIL_RE)?.[0];
    if (email) contact.email = email.toLowerCase();
    const phones = findPhoneNumbersInText(text, { defaultCountry });
    if (phones.length) contact.phone = phones[phones.length - 1].number.number;
    const name = text.match(NAME_RE)?.[1]?.trim();
    if (name && !NOT_NAMES.has(name.split(/\s+/)[0])) contact.name = name.slice(0, 120);
  }
  return contact;
}

/**
 * What the visitor wants and where the property is, read from their own
 * messages with the same rules the registration uses, so HubSpot files both
 * alike. A property outside Florida never arrives as a South Florida seller.
 */
export function chatLeadFields(visitorType: AiDeskIntent["visitorType"], messages: DeskMessage[]): Record<string, string> {
  const need = conversationNeed(visitorType, messages.filter((m) => m.role === "user").map((m) => m.content));
  const fields: Record<string, string> = {
    interest: need.interest,
    city: need.interest === "referral" ? "" : need.place.city,
    country: need.interest === "referral" ? "" : need.place.country,
    propertyRegion: need.interest === "referral" ? "" : need.place.region ?? "",
    submitterType: need.role,
  };
  return Object.fromEntries(Object.entries(fields).filter(([, value]) => value));
}

/** Carlos's context: what the visitor asked, newest last, bounded. */
export function chatTranscript(messages: DeskMessage[], max = 1500): string {
  const lines = messages
    .filter((m) => m.role === "user")
    .slice(-8)
    .map((m) => `Q: ${m.content.replace(/\s+/g, " ").trim()}`);
  const joined = lines.join("\n");
  return joined.length > max ? `…${joined.slice(-(max - 1))}` : joined;
}

export function sourcePageFor(pagePath: string | undefined): string {
  const path = (pagePath ?? "/").replace(/[^a-z0-9/_-]/gi, "").replace(/\/+$/, "");
  return `ai-desk-chat${path.replace(/\//g, "-")}`.slice(0, 80);
}

export type HandoffDelivery = "no_contact" | "dropped" | "quarantined" | "delivered" | "dead_letter";

export async function deliverChatHandoffLead(
  intent: AiDeskIntent,
  messages: DeskMessage[],
  pagePath: string | undefined,
  spainRoute: boolean,
): Promise<HandoffDelivery> {
  const contact = extractChatContact(messages, spainRoute ? "ES" : "US");
  if (!contact.email && !contact.phone) return "no_contact";

  const spam = assessLeadSpam({ ...contact, botField: "", formRenderedAt: "", timestampExpected: false });
  if (spam.verdict === "drop") return "dropped";
  if (spam.verdict === "quarantine") {
    await storeQuarantine("ai-desk-chat", { ...contact }, spam);
    return "quarantined";
  }

  const { city = intent.city ?? "", ...structured } = chatLeadFields(intent.visitorType, messages);
  const lead = {
    ...contact,
    formName: CHAT_LEAD_FORM,
    sourcePage: sourcePageFor(pagePath),
    leadSource: "ai-desk-chat",
    city,
    language: intent.language === "spanish" ? "es" : "en",
    message: `Left contact details in the conversation with Carlos's AI assistant.\nRequest: ${structured.interest}\n${chatTranscript(messages)}`,
    // Consent to WhatsApp/SMS is only ever given through the form checkbox.
    messagingConsent: "no",
  };

  let queued = false;
  try {
    const res = await enqueueBackupLead({ ...lead, crmFields: { ...structured, language: lead.language, pagePath: pagePath ?? "" } });
    queued = res.status === "queued" || res.status === "synced";
  } catch (err) {
    console.error("[ai-desk] HubSpot queue failed:", err instanceof Error ? err.name : "unknown");
  }

  let emailed = false;
  const key = (process.env.RESEND_API_KEY ?? "").trim();
  if (key) {
    const scored = scoreLead({ ...lead, inquiryCategory: classifyInquiry(CHAT_LEAD_FORM, { ...lead, ...structured }) });
    const timestamp = new Date().toLocaleString("en-US", { timeZone: "America/New_York" });
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          from: process.env.RESEND_FROM ?? "leads@homesprofessional.com",
          to: "contact@carlosre.com",
          subject: formatLeadEmailSubject(lead, scored),
          text: formatLeadEmail(lead, scored, { timestamp, via: "AI assistant conversation" }),
        }),
        signal: AbortSignal.timeout(4_000),
      });
      emailed = res.ok;
      if (!res.ok) console.error("[ai-desk] Resend error:", res.status);
    } catch (err) {
      console.error("[ai-desk] Resend failed:", err instanceof Error ? err.name : "unknown");
    }
  }

  if (!queued && !emailed) {
    await storeDeadLetter("ai-desk-chat", { ...lead, ...structured, results: { hubspot: queued, email: emailed } });
    return "dead_letter";
  }
  return "delivered";
}
