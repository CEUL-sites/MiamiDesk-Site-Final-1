// Guards the International Property Portal (src/data/portalListings.ts).
// - every published entry is eligible (outside Florida; Clear Cooperation sends
//   Florida listings to the MLS)
// - no fee percentages, paid-tier prices, owner contact details or banned words
// - every photo exists in public/
// - the portal is a block on the Global Desk page, never mixed with MLS (IDX) data
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PORTAL_LISTINGS } from "../src/data/portalListings";
import { PORTAL_PREVIEW_LISTINGS } from "../src/data/portalPreviewListings";
import { PORTAL_PARTNERS } from "../src/data/portalPartners";
import { isPortalEligible, filterPortalListings, PORTAL_DEFAULTS, visiblePortalData } from "../src/components/portal/portalModel";

const ids = new Set<string>();
for (const l of PORTAL_LISTINGS) {
  assert.ok(!l.previewOnly, `${l.id}: preview entries belong in portalPreviewListings.ts`);
  assert.ok(!ids.has(l.id), `duplicate portal id ${l.id}`);
  ids.add(l.id);
  assert.ok(isPortalEligible(l), `${l.id}: Florida property cannot appear on the portal (Clear Cooperation)`);
  const text = JSON.stringify(l);
  assert.ok(!/\d+(\.\d+)?\s*%/.test(text), `${l.id}: no fee percentage on public portal entries`);
  assert.ok(!/EUR\s*(200|100|1[.,]?200)\b|€\s*(200|100|1[.,]?200)\b/.test(text.replace(/"price":\d+/g, "")), `${l.id}: no paid-tier pricing`);
  assert.ok(!/@|\+\d{2}\s?\d{3}|wa\.me/i.test(text), `${l.id}: no owner contact details`);
  assert.ok(!/\b(dream|stunning|best|passionate)\b|!/i.test(text), `${l.id}: banned wording`);
  for (const p of l.photos) assert.ok(existsSync(`public${p.src}`), `${l.id}: missing photo public${p.src}`);
}

const visible = filterPortalListings(PORTAL_LISTINGS, PORTAL_DEFAULTS);
assert.ok(visible.every((l) => l.approved), "only approved entries are shown");

const browser = readFileSync("src/components/portal/PortalBrowser.tsx", "utf8");
assert.match(browser, /role="tablist"/, "portal search and submit are tabs of one block");
assert.match(browser, /CooperationRegisterForm/, "submissions go through the Cooperation Register (Sheets + HubSpot)");
const desk = readFileSync("src/pages/GlobalDeskPage.tsx", "utf8");
assert.match(desk, /<PortalBrowser lang=\{lang\} \/>/, "the portal block lives on the Global Desk page");
assert.ok(!/ListingsBrowser|fetchListings|bridge/i.test(browser), "PortalBrowser must not mix MLS (IDX) data");
assert.match(browser, /Not MLS/, "portal cards must label their source");

// Internal preview entries: same content rules, never shown in production.
for (const l of PORTAL_PREVIEW_LISTINGS) {
  assert.ok(l.previewOnly === true, `${l.id}: preview entries must be marked previewOnly`);
  assert.ok(!ids.has(l.id), `duplicate portal id ${l.id}`);
  ids.add(l.id);
  assert.ok(isPortalEligible(l), `${l.id}: Florida property cannot appear on the portal`);
  const text = JSON.stringify(l);
  assert.ok(!/\d+(\.\d+)?\s*%/.test(text), `${l.id}: no fee percentage`);
  assert.ok(!/EUR\s*(200|100|1[.,]?200)\b|€\s*(200|100|1[.,]?200)\b/.test(text.replace(/"price":\d+/g, "")), `${l.id}: no paid-tier pricing`);
  assert.ok(!/@|\+\d{2}\s?\d{3}|wa\.me|https?:\/\//i.test(text), `${l.id}: no contact details or links`);
  assert.ok(!/\b(dream|stunning|best|passionate|amazing|world-class)\b|!/i.test(text), `${l.id}: banned wording`);
  assert.ok(!/\b(commission|comisi[oó]n|honorarios|fee)\b/i.test(text), `${l.id}: no compensation wording`);
  assert.ok(l.photos.length === 0, `${l.id}: preview entries carry no photos until rights are granted`);
}

// Partners: collections point at real entries, ids are unique, and an example
// slot never holds listings or goes live.
const collectionIds = new Set<string>();
for (const p of PORTAL_PARTNERS) {
  assert.ok(!/\d+(\.\d+)?\s*%/.test(JSON.stringify(p)), `${p.id}: no fee percentage in partner data`);
  if (!p.isRealPartner) assert.equal(p.status, "preview", `${p.id}: an example slot never goes live`);
  for (const c of p.collections) {
    assert.ok(!collectionIds.has(c.id), `duplicate collection id ${c.id}`);
    collectionIds.add(c.id);
    if (!p.isRealPartner) assert.equal(c.listingIds.length, 0, `${c.id}: an example slot holds no listings`);
    for (const id of c.listingIds) assert.ok(ids.has(id), `${c.id}: unknown listing ${id}`);
  }
}

// Production never shows preview entries or preview partners; preview builds do.
const prod = visiblePortalData(PORTAL_LISTINGS, PORTAL_PREVIEW_LISTINGS, PORTAL_PARTNERS, false);
assert.ok(prod.listings.every((l) => !l.previewOnly), "production shows no preview entries");
assert.equal(prod.listings.length, PORTAL_LISTINGS.length, "production shows exactly the approved entries");
assert.ok(prod.partners.every((p) => p.status === "live" && p.collections.every((c) => c.status === "live")), "production shows live partners only");
const prev = visiblePortalData(PORTAL_LISTINGS, PORTAL_PREVIEW_LISTINGS, PORTAL_PARTNERS, true);
assert.equal(prev.listings.length, PORTAL_LISTINGS.length + PORTAL_PREVIEW_LISTINGS.length, "preview shows approved plus preview entries");
const madrid = filterPortalListings(prev.listings, { ...PORTAL_DEFAULTS, collection: "gilmar-madrid" }, prev.partners);
assert.equal(madrid.length, 6, "the GILMAR Madrid collection holds its six entries");
assert.ok(madrid.every((l) => l.country === "Spain"), "Madrid collection holds Spain only");

// The register: preview builds run a dry run, every submission starts private,
// and paying or registering never implies MLS placement.
const form = readFileSync("src/components/forms/CooperationRegisterForm.tsx", "utf8");
assert.match(form, /PUBLICATION_STATUS_ON_SUBMIT = "private_pending_review"/, "submissions start private");
assert.match(form, /if \(preview\) \{[\s\S]*?return;\s*\}[\s\S]*?submitWithBackup/, "preview builds return before any network call");
assert.match(form, /never places a property on the MLS/, "the register says registering or paying never places a property on the MLS");
for (const f of ["propertyRef", "availability", "floorPlansLink"]) assert.match(form, new RegExp(`"${f}"`), `register captures ${f}`);
assert.doesNotMatch(form, /Up to 10|hasta 10|10 imágenes|10 images/i, "photo limit text matches the 5-photo limit");
const toml = readFileSync("netlify.toml", "utf8");
const prodBlock = toml.split("[context.production.environment]")[1]?.split("[")[0] ?? "";
assert.doesNotMatch(prodBlock, /VITE_PORTAL_PREVIEW/, "the portal preview is never switched on in production");
assert.match(browser, /PORTAL_PREVIEW/, "the portal reads the preview switch");

console.log(`verify:portal ok (${PORTAL_LISTINGS.length} approved, ${PORTAL_PREVIEW_LISTINGS.length} preview, ${PORTAL_PARTNERS.length} partners)`);
