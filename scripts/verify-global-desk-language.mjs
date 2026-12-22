import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// The page, its sections and the introduction video make up one visible page in both languages.
const page = await readFile("src/pages/GlobalDeskPage.tsx", "utf8");
const sections = await readFile("src/components/GlobalDeskSections.tsx", "utf8");
const video = await readFile("src/components/GlobalDeskVideo.tsx", "utf8");
const spanishPage = await readFile("src/pages/es/EsSpainDeskPage.tsx", "utf8");
const source = [page, sections, video].join("\n");
const form = await readFile("src/components/forms/GlobalDeskListingForm.tsx", "utf8");
const schema = await readFile("src/components/SEO/SchemaOrg.tsx", "utf8");

// Language, naming, canonical, and public compliance contract.
assert.match(source, /useState<Lang>\("en"\)/);
assert.match(source, /hrefLang="en"/);
assert.match(source, /hrefLang="es"/);
assert.match(source, /rel="canonical" href="https:\/\/homesprofessional\.com\/global-desk"/);
assert.match(spanishPage, /rel="canonical" href="https:\/\/homesprofessional\.com\/es\/spain-desk"/);
assert.match(spanishPage, /<GlobalDeskBody lang="es" \/>/, "both addresses must show the same content");
assert.match(sections, />Miami Global Desk</);
assert.doesNotMatch(source + form, /Miami Global Listing Desk|Global Desk Miami|Miami Desk|International Desk/, "use the approved Miami Global Desk service name");
assert.match(source, /Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity/);

// Outreach deep links (?lang=es, ?desk=cooperation) must keep working: Spanish
// agencies are sent straight to the Spanish intake by email and WhatsApp.
assert.match(source, /params\.get\("lang"\)/);
assert.match(source, /params\.get\("desk"\)/);
for (const anchor of ["listing-request", "agency-cooperation", "enviar-listing", "how-it-works", "local-network", "international-distribution", "brokerage-partnership", "gilmar-global-desk", "mandate", "carlos", "global-desk-video", "global-desk-infografia"]) {
  assert.ok(source.includes(`id="${anchor}"`), `links already sent must keep landing: #${anchor}`);
}

// July 23 Martin County merger supersedes the May membership total.
// Membership must remain explicitly separate from listing reach in both locales.
for (const signal of [
  "total membership does not represent the reach of a listing",
  "total de miembros de la asociación no representa el alcance de una ficha",
  "https://www.miamirealtors.com/2026/07/23/worlds-largest-local-realtor-association-solidifies-southeast-florida-marketplace-with-martin-county-realtors-merger/",
  "world’s largest local REALTOR® association per its April 2026 merger announcement",
]) {
  assert.ok(source.includes(signal), `missing association context: ${signal}`);
}
assert.doesNotMatch(source, /93[,.]000/);

// The network figures live in one shared, sourced section. 300+ counts partner organizations and
// 437+ counts signed agreements: the page must never present one as the other.
const reach = await readFile("src/components/AssociationReach.tsx", "utf8");
assert.match(page, /<AssociationReach lang=\{lang\}/);
assert.match(reach, /figures\.partnerOrganizations\.value/);
assert.doesNotMatch(source + reach, /internationalAgreements|437\+ (?:partner|countries|países|organiza)/);
assert.match(reach, /Wider exposure does not guarantee a buyer, a price or a date/);

// The hero offers the paid campaign, the free private review and the buyer brief, and the three
// options follow it. Paid campaign and exclusive inquiries remain separate from free matching.
const hero = sections.split("export function GlobalDeskWork")[0];
const routes = await readFile("src/components/CooperationRoutes.tsx", "utf8");
const portal = await readFile("src/components/portal/PortalBrowser.tsx", "utf8");
// The headline may speak of exposure and competing buyers, never of a price or a sure sale. The
// membership total comes from figures.json and is a floor ("more than"), as later notices are higher.
assert.match(hero, /more than \$\{figures\.members\.value\} members/);
assert.match(hero, /más de \$\{figures\.members\.value\.replace/);
assert.doesNotMatch(hero, /highest price|higher price|top dollar|mejor precio|precio más alto|garantiza/i);
assert.match(page, /<GlobalDeskHero lang=\{lang\} \/>\s*<CooperationRoutes lang=\{lang\} compact/);
assert.match(hero, /href=\{COOPERATION_REGISTER_PATH\[lang\]\+"#campaign-review"\}/);
assert.match(hero, /href=\{COOPERATION_REGISTER_PATH\[lang\]\+"#register"\}/);
assert.match(hero, /href=\{PORTAL_AGENT_HASH\}/);
assert.match(hero, /global_desk_cta_click/);
for (const event of ["campaign_review", "cooperation_register", "international_portal"]) {
  assert.ok(hero.includes(`track("${event}")`), `missing hero event: ${event}`);
}
assert.doesNotMatch(hero, /mailto:/);
assert.match(routes, /id="routes"/);
assert.match(routes, /No public page or promotion/);
assert.match(routes, /Miami MLS placement requires approval/);
assert.match(routes, /No placement, inquiry or sale is guaranteed/);
for (const target of ["#register", "#campaign-review", "#exclusive-strategy"]) {
  assert.ok(routes.includes(`+"${target}"`), `missing option link: ${target}`);
}
// The property review tab moved from the options into the buyer and property desk.
assert.match(portal, /PORTAL_SUBMIT_HASH = "#international-portal-submit"/);
assert.match(portal, /id=\{PORTAL_SUBMIT_HASH\.slice\(1\)\}/);
// Carlos answers on the U.S. line in both languages.
assert.doesNotMatch(source + routes, /wa\.me\/34|whatsapp(?:Broker)?Spain/);
assert.match(sections, /CONTACT\.whatsappBrokerUSEs : CONTACT\.whatsappBroker/);
assert.match(source, /href="#listing-request"/);
assert.match(source, /global_desk_cta_click/);

// Brokerage-mediated, property-by-property language and outcome qualifications.
for (const phrase of [
  "property by property",
  "subject to brokerage approval, platform rules, property eligibility, cooperation terms, and applicable compliance requirements",
  "Can you promise exposure or a buyer?",
  "keeps the mandate, client relationship, local negotiation, and closing",
]) {
  assert.match(source, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"));
}
assert.doesNotMatch(source, /guaranteed (?:placement|buyer|commission|sale)/i);

// The page shows who does what, in order, and real photographs of Carlos and the brokerage.
for (const step of ["You send the property", "Carlos reviews it", "You approve the plan", "Miami agents evaluate it", "The inquiry comes to you"]) {
  assert.ok(source.includes(step), `missing working step: ${step}`);
}
assert.match(sections, /carlos-miami-river\.webp/);
assert.doesNotMatch(source, /carlos-property-media-team/);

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
