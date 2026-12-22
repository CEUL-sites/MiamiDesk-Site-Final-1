// AI assistant chat handoff → HubSpot. Asserts on the pure parts of
// netlify/functions/_shared/aiDeskHandoffLead.ts and on how ai-desk.ts uses it.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  CHAT_LEAD_FORM,
  chatLeadFields,
  chatTranscript,
  extractChatContact,
  sourcePageFor,
} from "../netlify/functions/_shared/aiDeskHandoffLead.ts";
import { classifyInquiry, makeJob } from "../netlify/functions/_shared/hubspotSync.mjs";

const u = (content: string) => ({ role: "user", content });
const a = (content: string) => ({ role: "assistant", content });

// English: name + US phone.
assert.deepEqual(extractChatContact([u("Hi"), u("My name is Ana Ruiz, call me at (305) 555-0142")]), {
  name: "Ana Ruiz",
  email: "",
  phone: "+13055550142",
});
// Spanish: name + email.
assert.deepEqual(extractChatContact([u("Me llamo María José Pérez, mi correo es Maria@Example.com")]), {
  name: "María José Pérez",
  email: "maria@example.com",
  phone: "",
});
// Prices, years and plain numbers are never phones; lowercase words are never names.
assert.deepEqual(extractChatContact([u("I'm selling a condo, budget 1.250.000 € built in 2019, 3 beds")]), {
  name: "",
  email: "",
  phone: "",
});
// A national Spanish mobile is read on Spain-market pages.
assert.equal(extractChatContact([u("Soy Luis, mi móvil 646 85 30 78")], "ES").phone, "+34646853078");
// Only the visitor's own messages: the assistant quoting Carlos's line is not a lead.
assert.equal(extractChatContact([a("WhatsApp +1 954-865-6622"), u("thanks")]).phone, "");
// The latest mention wins.
assert.equal(extractChatContact([u("a@b.co"), u("use c@d.co instead")]).email, "c@d.co");

// The need and the place come from the visitor's own words. A property abroad is
// a Global Desk owner, never a South Florida seller.
assert.equal(chatLeadFields("south_florida_seller", [u("Sell my home in Weston")]).interest, "selling");
assert.deepEqual(chatLeadFields("spanish_property_owner", [u("I want to sell my villa in Marbella")]), {
  interest: "global", city: "Marbella", country: "Spain", propertyRegion: "international", submitterType: "Owner",
});
assert.equal(chatLeadFields("south_florida_buyer", [u("Buying in Doral")]).interest, "buying");
assert.equal(chatLeadFields("investor", [u("cap rate in Miami")]).interest, "investing");
assert.equal(chatLeadFields("agent_referral_partner", [u("refer a client")]).interest, "referral");
assert.equal(chatLeadFields("general_real_estate_question", [u("How is the market?")]).interest, "other");
assert.equal(chatLeadFields("spanish_property_owner", [a("Marbella"), u("quiero vender")]).city, undefined, "the assistant's own words are not a place");

assert.equal(sourcePageFor("/sell-weston"), "ai-desk-chat-sell-weston");
assert.equal(sourcePageFor("/"), "ai-desk-chat");
assert.ok(chatTranscript([u("x".repeat(3000))]).length <= 1500);
assert.ok(!chatTranscript([u("q1"), a("secret reply")]).includes("secret reply"), "transcript holds only visitor questions");

// HubSpot accepts the chat lead and routes it like a registration.
assert.equal(classifyInquiry(CHAT_LEAD_FORM, chatLeadFields("spanish_property_owner", [u("vender mi piso en Madrid")])), "international_owner");
assert.equal(classifyInquiry(CHAT_LEAD_FORM, { interest: "selling" }), "south_florida_seller");
assert.equal(classifyInquiry(CHAT_LEAD_FORM, { interest: "buying" }), "buyer");
assert.ok(makeJob(CHAT_LEAD_FORM, { name: "", email: "", phone: "+13055550142", interest: "selling" }, "t"), "phone-only chat lead is a valid HubSpot job");

// ai-desk.ts: the Google Sheets post is gone; unregistered handoffs reach HubSpot + email.
const desk = readFileSync("netlify/functions/ai-desk.ts", "utf8");
assert.doesNotMatch(desk, /GOOGLE_SHEETS_WEBHOOK_URL|postLeadToSheets/, "the chat no longer writes to Google Sheets");
assert.match(desk, /if \(handoffReady && !session\.registered\)[\s\S]{0,200}deliverChatHandoffLead\(/);
const mod = readFileSync("netlify/functions/_shared/aiDeskHandoffLead.ts", "utf8");
assert.match(mod, /enqueueBackupLead\(/, "chat leads join the HubSpot inquiry queue");
assert.match(mod, /storeDeadLetter\(/, "a lead neither channel accepted is kept, not lost");
assert.match(mod, /messagingConsent: "no"/, "chat text never implies WhatsApp/SMS consent");

console.log("verify:ai-desk-handoff-lead ✓ chat contact parsing, HubSpot routing, no Sheets path");
