// Carlos's AI assistant: the registration it takes, and what reaches HubSpot.
// Fictional contacts only. Nothing here touches the network.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { CARD, COMPLIANCE_FOOTER, IDENTITY } from "../src/components/assistant/assistantIdentity";
import * as copy from "../src/components/assistant/assistantCopy";
import { freeTop, isLauncherSuppressedRoute, type Box } from "../src/components/assistant/launcherModel";
import { describePlace, readPlace } from "../src/components/assistant/placeModel";
import {
  EMPTY_ANSWERS,
  TOPICS,
  buildRegistration,
  normalizePhone,
  restoreFlow,
  stepsFor,
  toSavedFlow,
  topicForVisitor,
  validateStep,
  type Answers,
  type Topic,
} from "../src/components/assistant/registrationModel";
import { classifyAiDeskIntent } from "../netlify/functions/_shared/aiDeskIntentRouter";
import { CHAT_LEAD_FORM, chatLeadFields } from "../netlify/functions/_shared/aiDeskHandoffLead";
import { backupInquiryInput } from "../netlify/functions/_shared/hubspotQueue.mjs";
import {
  buildContactProperties,
  classifyInquiry,
  eligibleForSellerNurture,
  inquiryNote,
  makeJob,
  suggestedNextAction,
  syncJob,
} from "../netlify/functions/_shared/hubspotSync.mjs";

const FORM = "ai-desk-registration";
const answers = (a: Partial<Answers>): Answers => ({ ...EMPTY_ANSWERS, name: "Pat Example", method: "Email", email: "pat@example.com", ...a });
const register = (topic: Topic, a: Partial<Answers>, ctx: Partial<Parameters<typeof buildRegistration>[2]> = {}) =>
  buildRegistration(topic, answers(a), { lang: "en", pagePath: "/", ...ctx });

/** The registration as HubSpot gets it from Netlify Forms, and from the backup path. */
function bothPaths(record: Record<string, string>) {
  const { name, email, phone, propertyAddress, city, timeline, message, sourcePage, messagingConsent, ...crmFields } = record;
  const backup = backupInquiryInput({
    name, email, phone, propertyAddress, city, timeline, message, sourcePage, messagingConsent,
    formName: FORM, leadSource: "direct", crmFields, formRenderedAt: "1",
  });
  return [record, backup.fields as Record<string, string>];
}

const CASES: { title: string; topic: Topic; a: Partial<Answers>; category: string; city: string; address?: string; interest: string }[] = [
  { title: "Weston home, from Sell", topic: "sell", a: { location: "1234 Example Lane, Weston, FL 33327" }, category: "south_florida_seller", interest: "selling", city: "Weston", address: "1234 Example Lane" },
  { title: "Doral home, from home value", topic: "value", a: { location: "Doral" }, category: "south_florida_seller", interest: "valuation", city: "Doral" },
  { title: "Marbella home, from the Global Desk", topic: "global", a: { role: "Owner", location: "Marbella, Spain" }, category: "international_owner", interest: "global", city: "Marbella, Spain" },
  { title: "Marbella home, from Sell", topic: "sell", a: { location: "Marbella" }, category: "international_owner", interest: "global", city: "Marbella, Spain" },
  { title: "Madrid street address, from home value", topic: "value", a: { location: "Calle Serrano 12, Madrid" }, category: "international_owner", interest: "global", city: "Madrid, Spain", address: "Calle Serrano 12" },
  { title: "Town the site does not know, country asked", topic: "sell", a: { location: "Villa Example", region: "international", country: "Colombia" }, category: "international_owner", interest: "global", city: "Villa Example, Colombia" },
  { title: "Spanish agency", topic: "global", a: { role: "Agent or agency", location: "Madrid, Spain" }, category: "agency_developer", interest: "global", city: "Madrid, Spain" },
  { title: "Developer in Mexico", topic: "global", a: { role: "Developer", location: "Tulum, Mexico" }, category: "agency_developer", interest: "global", city: "Tulum, Mexico" },
  { title: "Weston home, from the Global Desk", topic: "global", a: { role: "Owner", location: "Weston, FL" }, category: "south_florida_seller", interest: "selling", city: "Weston" },
  { title: "Home in another state", topic: "sell", a: { location: "Austin, TX" }, category: "needs_review", interest: "selling", city: "Austin" },
  { title: "Buyer", topic: "buy", a: { location: "Coral Gables or Pinecrest" }, category: "buyer", interest: "buying", city: "Coral Gables or Pinecrest" },
];

for (const c of CASES) {
  test(`segment and property: ${c.title}`, () => {
    const record = register(c.topic, { timing: "3-6 months", ...c.a });
    assert.equal(record.interest, c.interest);
    for (const fields of bothPaths(record)) {
      assert.equal(classifyInquiry(FORM, fields), c.category);
      const job = makeJob(FORM, fields, c.title);
      const p = buildContactProperties(job, {}, "owner");
      assert.ok(p.hp_property_city.startsWith(c.city), `${p.hp_property_city} should start with ${c.city}`);
      if (c.address) assert.ok(p.hp_property_address.includes(c.address), "the address is kept");
      assert.equal(p.hp_selling_timeline, "3-6 months");
      assert.equal(p.hp_language, "en");
      assert.equal(p.hp_preferred_contact, "Email");
      if (c.category === "needs_review") assert.equal(p.hp_inquiry_categories, undefined, "an unplaced request is not labelled a seller");
      else assert.equal(p.hp_inquiry_categories, c.category);
    }
  });
}

test("a referral belongs to the person referring, and the client's area stays with the client", () => {
  const record = register("refer", { clientNeed: "seller", location: "Aventura" });
  for (const fields of bothPaths(record)) {
    assert.equal(classifyInquiry(FORM, fields), "referral_partner");
    const p = buildContactProperties(makeJob(FORM, fields, "r"), {}, "owner");
    assert.equal(p.hp_property_city, undefined);
    assert.equal(p.hp_agent_registration_purpose, "client_referral");
  }
  assert.match(record.message, /Client's area: Aventura/);
  assert.match(record.message, /Client wants to: Sell a property/);
});

test("a visitor who only asked questions keeps the place they mentioned", () => {
  const history = [{ role: "user" as const, content: "I want to sell my villa in Marbella" }, { role: "assistant" as const, content: "Carlos can review it." }];
  const record = register("talk", {}, { history, visitorType: "spanish_property_owner" });
  assert.equal(classifyInquiry(FORM, record), "international_owner");
  assert.equal(record.city, "Marbella");
  assert.equal(record.country, "Spain");
  assert.match(record.message, /Visitor: I want to sell my villa in Marbella/);
  // Nothing known about the need: a person reviews it, it is not called a seller.
  assert.equal(classifyInquiry(FORM, register("talk", {})), "needs_review");
});

test("contact details typed in the chat follow the same rules on the server", () => {
  const u = (content: string) => ({ role: "user", content });
  const category = (type: Parameters<typeof chatLeadFields>[0], text: string) => classifyInquiry(CHAT_LEAD_FORM, chatLeadFields(type, [u(text)]));
  assert.equal(category("spanish_property_owner", "Quiero vender mi piso en Madrid"), "international_owner");
  assert.equal(category("spanish_property_owner", "I live in Spain and want to sell"), "international_owner");
  assert.equal(category("spanish_real_estate_agency", "Somos una agencia en Marbella"), "agency_developer");
  assert.equal(category("developer_new_construction", "I am a developer with new construction in Mexico"), "agency_developer");
  assert.equal(category("latam_cross_border_inquiry", "Tengo una casa en Colombia y la quiero vender"), "international_owner");
  assert.equal(category("latam_cross_border_inquiry", "Quiero invertir en Miami desde Colombia"), "buyer");
  assert.equal(category("south_florida_seller", "I want to sell my house in Weston"), "south_florida_seller");
  assert.equal(category("south_florida_buyer", "I am looking to buy in Doral"), "buyer");
  assert.equal(category("agent_referral_partner", "I want to refer a client in Brickell"), "referral_partner");
  assert.equal(category("general_real_estate_question", "How is the market?"), "needs_review");
});

test("someone who wants to buy is a buyer, even when they mention new construction or Spain", () => {
  // The type comes from the server's own reading of the words, not from this test.
  const read = (text: string) => {
    const messages = [{ role: "user" as const, content: text }];
    const type = classifyAiDeskIntent(messages).visitorType;
    return { type, category: classifyInquiry(CHAT_LEAD_FORM, chatLeadFields(type, messages)), topic: topicForVisitor(type, [text]) };
  };
  for (const text of [
    "I want to buy new construction in Miami",
    "What new construction is there in Brickell?",
    "Busco comprar obra nueva en Doral",
    "I want to buy directly from the developer",
    "I'm a software developer looking for a condo in Brickell",
    "I am interested in a property in Madrid",
    "Me interesa una casa en Marbella",
    "Quiero invertir en España",
  ]) {
    const got = read(text);
    assert.match(got.type, /^(developer_new_construction|spain_investment_inquiry)$/, text);
    assert.deepEqual([got.category, got.topic], ["buyer", "buy"], text);
  }
  for (const text of ["I am a developer with new construction in Mexico", "Somos promotores en Marbella", "We are a residential developer in Spain with an investment project"]) {
    assert.deepEqual([read(text).category, read(text).topic], ["agency_developer", "global"], text);
  }
  // An owner is still an owner, and a question about the desk is not a purchase.
  assert.equal(read("I want to sell my new construction home in Weston").category, "south_florida_seller");
  assert.equal(read("I want to sell my villa in Marbella").category, "international_owner");
  assert.equal(read("How does the Global Desk work?").category, "needs_review");
});

test("every field sent is declared for Netlify and survives the backup path", () => {
  const html = readFileSync("index.html", "utf8");
  const form = html.slice(html.indexOf(`<form name="${FORM}"`)).split("</form>")[0];
  const fixture = JSON.parse(readFileSync("tests/fixtures/netlify-form-fields.json", "utf8"));
  const list = (Array.isArray(fixture) ? fixture : Object.values(fixture).flat()) as { name: string; fields: string[] }[];
  const declared = list.find((f) => f.name === FORM)!.fields;
  for (const topic of TOPICS) {
    const record = register(topic, { location: "Madrid, Spain", role: "Owner", clientNeed: "buyer", phone: "+34 600 000 000", listingUrl: "example.com/home", note: "Note" });
    assert.ok(Object.keys(record).length <= 35, "the backup path keeps at most 40 structured fields");
    for (const key of Object.keys(record)) {
      assert.match(key, /^[A-Za-z]{1,40}$/, `${key} would be dropped by the backup path`);
      assert.ok(form.includes(`name="${key}"`), `${key} is missing from the hidden form in index.html`);
      assert.ok(declared.includes(key), `${key} is missing from the form fixture`);
    }
  }
});

test("whoever follows up gets who, what, where, when, and a next step", async () => {
  const record = register(
    "global",
    { role: "Owner", location: "Marbella, Spain", timing: "30-90 days", method: "WhatsApp", phone: "600 000 000", email: "", note: "Two <b>terraces</b>", listingUrl: "https://example.com/villa" },
    { lang: "es", pagePath: "/es/spain-desk", history: [{ role: "user", content: "¿Cómo funciona?" }] },
  );
  assert.equal(record.phone, "+34600000000");
  const [, fields] = bothPaths(record);
  const job = makeJob(FORM, { ...fields, utm_source: "newsletter" }, "brief");
  const note = inquiryNote(job);
  for (const part of ["International Owner", "Suggested next action", "Pat Example", "+34600000000", "Marbella, Spain", "30-90 days", "Spanish", "/es/spain-desk", "newsletter", "https://example.com/villa", "¿Cómo funciona?"]) {
    assert.ok(note.includes(part), `the note is missing: ${part}`);
  }
  assert.ok(!note.includes("<b>terraces"), "what a visitor typed is escaped");
  assert.match(suggestedNextAction(job), /WhatsApp message in Spanish for Carlos to approve/);
  assert.match(suggestedNextAction(job), /exact address/, "a missing address is asked for");

  // One contact, one note, one task. Nothing else is written, and nothing is sent to the visitor.
  const calls: string[] = [];
  let task: Record<string, string> = {};
  const api = {
    findContact: async () => null,
    createContact: async () => (calls.push("contact"), { id: "1" }),
    updateContact: async () => calls.push("update"),
    createNote: async () => (calls.push("note"), { id: "2" }),
    createTask: async (p: Record<string, string>) => (calls.push("task"), (task = p), { id: "3" }),
  };
  await syncJob(job, api, async () => {}, "owner");
  assert.deepEqual(calls, ["contact", "note", "task"]);
  assert.match(task.hs_task_subject, /International Owner — Pat Example · Marbella, Spain/);
  assert.match(task.hs_task_body, /Suggested next action/);
});

test("every segment has a next step that a person carries out and Carlos approves", () => {
  const jobs = [...CASES.map((c) => register(c.topic, c.a)), register("refer", { clientNeed: "buyer", location: "Miami" }), register("talk", {})].map((r, i) => makeJob(FORM, r, String(i)));
  for (const job of jobs) {
    const action = suggestedNextAction(job);
    assert.match(action, /^Prepare .* for Carlos to approve\./);
    assert.doesNotMatch(action, /guarantee|direct MLS|!/i);
  }
  assert.match(suggestedNextAction(makeJob(FORM, register("sell", { location: "Austin, TX" }), "x")), /outside Florida/);
});

test("registering in the chat never starts an automatic message", () => {
  for (const c of CASES) assert.equal(eligibleForSellerNurture(FORM, register(c.topic, c.a)), false);
  const dir = "src/components/assistant/";
  for (const file of readdirSync(dir)) assert.doesNotMatch(readFileSync(dir + file, "utf8"), /lead-acknowledgment/);
});

test("one question at a time, and few of them", () => {
  assert.deepEqual(stepsFor("sell", answers({ location: "Weston" })), ["location", "timing", "name", "contact"]);
  assert.deepEqual(stepsFor("sell", answers({ location: "Exampleville" })), ["location", "region", "timing", "name", "contact"]);
  assert.deepEqual(stepsFor("sell", answers({ location: "Exampleville", region: "international" })), ["location", "region", "country", "timing", "name", "contact"]);
  assert.deepEqual(stepsFor("global", answers({ location: "Marbella, Spain" })), ["role", "location", "timing", "name", "contact"]);
  assert.deepEqual(stepsFor("global", answers({ location: "Exampleville" })), ["role", "location", "country", "timing", "name", "contact"]);
  assert.deepEqual(stepsFor("talk", answers({})), ["name", "contact"]);
  for (const topic of TOPICS) assert.ok(stepsFor(topic, answers({ location: "Weston" })).length <= 5);
});

test("one phone or one email is enough, and an unclear number is asked again", () => {
  assert.equal(validateStep("contact", answers({})), "");
  assert.equal(validateStep("contact", answers({ email: "" })), "email");
  assert.equal(validateStep("contact", answers({ method: "WhatsApp", email: "", phone: "(954) 555-0101" })), "");
  assert.equal(validateStep("contact", answers({ method: "Phone", phone: "12345" })), "phone");
  assert.equal(normalizePhone("(954) 555-0101"), "+19545550101");
  assert.equal(normalizePhone("1 954 555 0101"), "+19545550101");
  assert.equal(normalizePhone("0034 600 000 000"), "+34600000000");
  assert.equal(normalizePhone("600 000 000", readPlace("Madrid, Spain")), "+34600000000");
  assert.equal(normalizePhone("300 555 0101", readPlace("Bogotá, Colombia")), "", "a Colombian number is not guessed to be American");
  // The number accepted by the form is the number that is sent.
  const chatAboutMadrid = register("talk", { method: "Phone", phone: "(954) 555-0101" }, { visitorType: "spanish_property_owner", history: [{ role: "user", content: "I want to sell in Madrid" }] });
  assert.equal(chatAboutMadrid.phone, "+19545550101");
  assert.equal(register("sell", { location: "Weston", phone: "954 555 0101", consent: true }).messagingConsent, "yes");
  assert.equal(register("sell", { location: "Weston", consent: true }).messagingConsent, "no", "no phone, no message consent");
});

test("saved progress never holds who the visitor is", () => {
  const saved = toSavedFlow({ topic: "sell", step: "contact", answers: answers({ location: "Weston", phone: "+19545550101", note: "private" }) });
  assert.doesNotMatch(JSON.stringify(saved), /Pat|example\.com|9545550101|private/);
  const back = restoreFlow(JSON.parse(JSON.stringify(saved)))!;
  assert.equal(back.step, "name");
  assert.equal(back.answers.location, "Weston");
  assert.equal(restoreFlow({ topic: "nope" }), null);
});

test("the offer after an answer matches what the visitor said", () => {
  assert.equal(topicForVisitor("south_florida_seller"), "sell");
  assert.equal(topicForVisitor("spanish_property_owner", ["I want to sell in Madrid"]), "global");
  assert.equal(topicForVisitor("spanish_property_owner", ["I live abroad and want to sell my condo in Doral"]), "sell");
  assert.equal(topicForVisitor("investor"), "buy");
  assert.equal(topicForVisitor("agent_referral_partner"), "refer");
  assert.equal(topicForVisitor(null), "talk");
});

test("the place is read back the way the visitor knows it", () => {
  assert.equal(describePlace(readPlace("Weston")), "Weston, Florida");
  assert.equal(describePlace(readPlace("Marbella")), "Marbella, Spain");
  // A Spanish visitor reads the country in Spanish; the record for HubSpot stays in English.
  assert.equal(describePlace(readPlace("Marbella"), "es"), "Marbella, España");
  assert.equal(describePlace(readPlace("Madrid, España"), "es"), "Madrid, España");
  assert.equal(describePlace(readPlace("Weston"), "es"), "Weston, Florida");
});

// ── What visitors read ────────────────────────────────────────────────────

const strings = (value: unknown): string[] =>
  typeof value === "string" ? [value]
  : typeof value === "function" ? [String(value(1)), String(value(3))]
  : value && typeof value === "object" ? Object.values(value).flatMap(strings)
  : [];
const publicCopy = (["en", "es"] as const).flatMap((lang) => [
  ...strings(IDENTITY[lang]), ...strings(CARD[lang]), ...strings(copy.COPY[lang]), ...strings(copy.MENU[lang]), ...strings(copy.TOPIC_LABEL[lang]),
  ...strings(copy.OPTION_LABEL[lang]), ...strings(copy.ERRORS[lang]), ...strings(copy.REGION_NOTE[lang]),
  ...["south_florida_seller", "spanish_property_owner", "investor", "agent_referral_partner", null].flatMap((v) => strings(copy.followUps(lang, v))),
  ...TOPICS.flatMap((topic) => stepsFor(topic, EMPTY_ANSWERS).flatMap((step) => strings(copy.questionFor(lang, topic, step)))),
]);

test("it always says it is an AI assistant and never speaks as Carlos", () => {
  for (const [lang, ai] of [["en", /AI assistant/], ["es", /asistente de IA/i]] as const) {
    assert.match(`${IDENTITY[lang].launcherTop} ${IDENTITY[lang].launcherBottom}`, ai, "launcher");
    assert.match(IDENTITY[lang].launcherLabel, ai);
    assert.match(IDENTITY[lang].title, ai, "header");
    assert.match(copy.COPY[lang].opening, ai, "first message");
    assert.match(CARD[lang].title, ai);
  }
  assert.match(IDENTITY.en.subtitle, /not Carlos in person/);
  assert.match(IDENTITY.es.subtitle, /No es Carlos en persona/);
  for (const line of publicCopy) assert.doesNotMatch(line, /\bI(?:'|’)?m Carlos\b|\bI am Carlos\b(?!’s)|\bsoy Carlos\b|\bonline\b|en línea|\btyping\b/i, line);
});

test("public wording follows the site's rules in both languages", () => {
  const banned = /\b(dream|passionate|best|stunning|amazing|world-class|excited|fastest|broker|corredor|largest|guarantee\w*|garantiza\w*|mejor)\b|rare gem|[!¡]|\$\s?69|#1|within \d+|24 (?:hours|horas)|same day|mismo día|direct MLS|\+34 ?6/i;
  for (const line of publicCopy) assert.doesNotMatch(line, banned, line);
  assert.equal(COMPLIANCE_FOOTER, "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.");
  assert.deepEqual(Object.keys(copy.COPY.en).sort(), Object.keys(copy.COPY.es).sort());
  assert.deepEqual(copy.MENU.en.map((o) => o.topic), copy.MENU.es.map((o) => o.topic));
  assert.deepEqual(Object.keys(copy.OPTION_LABEL.en), Object.keys(copy.OPTION_LABEL.es));
});

test("one WhatsApp number, and replies are corrected to it", async () => {
  for (const file of ["AssistantPanel.tsx", "ContactLinks.tsx", "assistantCopy.ts"]) {
    assert.doesNotMatch(readFileSync(`src/components/assistant/${file}`, "utf8"), /34646|phoneES|whatsappSpain/i);
  }
  const { guardAiDeskResponse } = await import("../netlify/functions/_shared/aiDeskResponseGuardrails");
  for (const old of ["+34 646 85 30 78", "+34646853078", "0034 646 853 078", "646 85 30 78"])
    assert.equal(guardAiDeskResponse(`Escriba al ${old} por WhatsApp.`), "Escriba al +1 954-865-6622 por WhatsApp.");
  // A visitor's own number is repeated back as they gave it.
  assert.equal(guardAiDeskResponse("Su número es +34 600 00 00 00."), "Su número es +34 600 00 00 00.");
  assert.equal(guardAiDeskResponse("WhatsApp +1 954-865-6622."), "WhatsApp +1 954-865-6622.");
  const prompt = readFileSync("netlify/functions/_shared/aiDeskSystemPrompt.ts", "utf8");
  assert.doesNotMatch(prompt, /\+34/);
  assert.match(prompt, /You are software, not a person and not Carlos/);
});

// ── The launcher ──────────────────────────────────────────────────────────

test("the launcher rests only on free space", () => {
  const size = { left: 220, right: 378, height: 52 };
  const box = (top: number, bottom: number): Box => ({ top, bottom, left: 16, right: 374 });
  assert.equal(freeTop(size, [], 350, 776), 776);
  // Above the phone action bar.
  const top = freeTop(size, [box(780, 832)], 350, 776)!;
  assert.ok(top + 52 <= 780 - 8);
  // Between two fields when the gap is large enough; nowhere when it is not.
  const between = freeTop(size, [box(300, 500), box(600, 844)], 350, 776)!;
  assert.ok(between >= 508 && between + 52 <= 592, `clear of both fields: ${between}`);
  assert.equal(freeTop(size, [box(300, 560), box(600, 844)], 350, 776), null);
  // Something in the other half of the screen does not matter.
  assert.equal(freeTop(size, [{ top: 700, bottom: 844, left: 16, right: 200 }], 350, 776), 776);
  assert.ok(isLauncherSuppressedRoute("/thanks/seller/"));
  assert.ok(isLauncherSuppressedRoute("/es/gracias/vendedor"));
  assert.ok(!isLauncherSuppressedRoute("/sell"));
});

// ── The registration endpoint ─────────────────────────────────────────────

test("a visitor can register before asking anything", async () => {
  process.env.AI_DESK_SESSION_SECRET = "test-only";
  delete process.env.TURNSTILE_SECRET_KEY;
  const { handler } = await import("../netlify/functions/ai-desk-register");
  const quiet = console.error;
  console.error = () => {};
  const call = async (body: Record<string, unknown>, ip: string) => {
    const res = await (handler as unknown as (e: unknown) => Promise<{ statusCode: number; body: string }>)({
      httpMethod: "POST",
      headers: { origin: "https://homesprofessional.com", "user-agent": "Mozilla/5.0 (Macintosh)", "x-nf-client-connection-ip": ip },
      body: JSON.stringify(body),
    });
    return { status: res.statusCode, ...JSON.parse(res.body) };
  };
  const contact = { ...register("sell", { location: "Weston" }), formRenderedAt: String(Date.now() - 20_000), botField: "" };
  const first = await call(contact, "192.0.2.1");
  assert.equal(first.status, 200);
  assert.equal(first.unlocked, true);
  assert.equal(first.turnsLeft, 15);
  assert.ok(first.sessionToken);
  const again = await call({ ...contact, sessionToken: first.sessionToken }, "192.0.2.1");
  assert.equal(again.unlocked, true);
  assert.equal(again.sessionToken, undefined, "the same conversation continues");
  assert.equal((await call({ ...contact, botField: "x" }, "192.0.2.2")).status, 400);
  assert.equal((await call({ ...contact, email: "", phone: "" }, "192.0.2.3")).status, 400);
  console.error = quiet;
});
