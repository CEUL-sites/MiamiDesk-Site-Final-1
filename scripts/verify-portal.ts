// Guards the International Property Portal (src/data/portalListings.ts).
// - every published entry is eligible (outside Florida; Clear Cooperation sends
//   Florida listings to the MLS)
// - no fee percentages, paid-tier prices, owner contact details or banned words
// - every photo exists in public/
// - the portal is a block on the Global Desk page, never mixed with MLS (IDX) data
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PORTAL_LISTINGS } from "../src/data/portalListings";
import { isPortalEligible, filterPortalListings, PORTAL_DEFAULTS } from "../src/components/portal/portalModel";

const ids = new Set<string>();
for (const l of PORTAL_LISTINGS) {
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
assert.match(browser, /cooperation-register/, "cooperation registration stays accessible");
assert.match(browser, /ReferralIntakeForm/, "buyer searches require agent registration");
const desk = readFileSync("src/pages/GlobalDeskPage.tsx", "utf8");
assert.match(desk, /<PortalBrowser lang=\{lang\} onReview/, "the portal block lives on the Global Desk page");
assert.ok(!/ListingsBrowser|fetchListings|bridge/i.test(browser), "PortalBrowser must not mix MLS (IDX) data");
assert.equal(visible.length, 0, "no private inventory in the public catalog");

console.log(`verify:portal ok (${PORTAL_LISTINGS.length} entries)`);
