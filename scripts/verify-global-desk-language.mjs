import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile("src/pages/GlobalDeskPage.tsx", "utf8");
const form = await readFile("src/components/forms/GlobalDeskListingForm.tsx", "utf8");
const schema = await readFile("src/components/SEO/SchemaOrg.tsx", "utf8");

// Language, naming, canonical, and public compliance contract.
assert.match(source, /useState<Lang>\("en"\)/);
assert.match(source, /localStorage\.getItem\("gd-lang"\)/);
assert.match(source, /hrefLang="en"/);
assert.match(source, /hrefLang="es"/);
assert.match(source, /rel="canonical" href="https:\/\/homesprofessional\.com\/global-desk"/);
assert.match(source, /Miami Global Desk · International Listing Activation/);
assert.doesNotMatch(source, /Miami Global Listing Desk|Global Desk Miami|Miami Desk|International Desk/, "use the approved Miami Global Desk service name");
assert.match(source, /Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity/);

// Outreach deep links (?lang=es, ?desk=cooperation) must keep working: Spanish
// agencies are sent straight to the Spanish intake by email and WhatsApp.
assert.match(source, /params\.get\("lang"\)/);
assert.match(source, /params\.get\("desk"\)/);
assert.match(source, /id="listing-request"/);

// July 23 Martin County merger supersedes the May membership total.
// Membership must remain explicitly separate from listing reach in both locales.
for (const signal of [
  "94,000 members do not represent the reach of a listing",
  "94.000 miembros no representan el alcance de una ficha",
  "https://www.miamirealtors.com/2026/07/23/worlds-largest-local-realtor-association-solidifies-southeast-florida-marketplace-with-martin-county-realtors-merger/",
  "World’s largest", "437+",
]) {
  assert.ok(source.includes(signal), `missing association context: ${signal}`);
}
assert.doesNotMatch(source, /93[,.]000/);

// The editorial hero offers private registration, buyer search and comparison.
// Paid campaign and exclusive inquiries remain separate from free matching.
const entry = await readFile("src/components/PropertyWalkthrough.tsx", "utf8");
const hero = entry.split("export function PropertyWalkthroughExample")[0];
const routes = await readFile("src/components/CooperationRoutes.tsx", "utf8");
assert.match(source, /<PropertyWalkthrough /);
assert.match(source, /<CooperationRoutes lang=\{lang\} compact/);
assert.match(hero, /href=\{COOPERATION_REGISTER_PATH\[lang\]\+"#register"\}/);
assert.match(hero, /href=\{PORTAL_AGENT_HASH\}/);
assert.match(hero, /href="#routes"/);
assert.match(hero, /global_desk_cta_click/);
for (const event of ["cooperation_register", "international_portal", "compare_options"]) {
  assert.ok(hero.includes(`track("${event}")`), `missing hero event: ${event}`);
}
assert.doesNotMatch(hero, /mailto:/);
assert.match(routes, /No public page or promotion/);
assert.match(routes, /Miami MLS placement requires approval/);
assert.match(routes, /#register/);
assert.match(routes, /#campaign-review/);
assert.match(routes, /#exclusive-strategy/);
assert.match(source, /href="#listing-request"/);
assert.match(source, /global_desk_cta_click/);

// Brokerage-mediated, property-by-property language and outcome qualifications.
for (const phrase of [
  "property by property",
  "subject to brokerage approval, platform rules, property eligibility, cooperation terms, and applicable compliance requirements",
  "Is exposure or a buyer guaranteed?",
  "keeps the mandate, client relationship, local negotiation, and closing",
]) {
  assert.match(source, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"));
}
assert.doesNotMatch(source, /guaranteed (?:placement|buyer|commission|sale)/i);

// The local-network section must foreground authentic agent collaboration. Keep
// the team video proportional and privacy-enhanced; do not restore the unrelated
// property-media photo or the oversized dark video wrapper it previously used.
assert.match(source, /youtube-nocookie\.com\/embed\/M8Hx5D5ghag/);
assert.match(source, /className="relative aspect-video w-full overflow-hidden bg-navy-deep"/);
assert.doesNotMatch(source, /carlos-property-media-team/);
for (const collaborationStep of [
  "Greater Miami agent review",
  "Buyer representation",
  "Broker-to-broker coordination",
]) {
  assert.ok(source.includes(collaborationStep), `missing local-network step: ${collaborationStep}`);
}
assert.match(source, /cta_type: "network_activation"/);

// Intake remains the existing Netlify form with its attribution and safeguards.
assert.match(form, /const FORM_NAME = "global-desk-listing"/);
assert.match(form, /data-netlify="true"/);
assert.match(form, /netlify-honeypot="bot-field"/);
assert.match(form, /fd\.append\("sourcePage", window\.location\.pathname\)/);
assert.match(form, /submitterType/);
assert.match(form, /listPath/);
assert.match(form, /authorization/);
assert.match(form, /consent/);

// Structured data cannot imply that the Florida license covers foreign territory.
for (const block of [...schema.matchAll(/areaServed:\s*(\[[^\]]*\]|"[^"]*")/g)].map((m) => m[1])) {
  assert.doesNotMatch(
    block,
    /"(?:Madrid|Spain|España|Latin America|Europe|Middle East|Canada|Barcelona|Marbella|Ibiza)"/i,
    `areaServed must stay within the Florida license: ${block.replace(/\s+/g, " ").slice(0, 100)}`,
  );
}

console.log("global desk language and conversion contract verified");
