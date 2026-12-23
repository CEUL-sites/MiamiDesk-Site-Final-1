import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { bridgeQuery, listingContact, resetRejectedFields } from "../netlify/functions/_shared/bridgeQuery";
import { NEIGHBORHOOD_ZIPS, SEARCH_CITIES, parseSearch, publicListing } from "../netlify/functions/_shared/listingSearch";
import { pendingFilter, selectPending } from "../netlify/functions/_shared/closedSalesTicker";
import {
  AREA_ZIPS, DEFAULT_FILTERS, SEARCH_AREAS, activeFilterCount, filtersFromSearch, filtersToSearch, isSouthFloridaZip, listedBy, pinPrice, sizeLine,
} from "../src/components/listings/propertySearchModel";
import { dotLanes, pricePosition, priceTicks, publishedFigures, reportRows } from "../src/components/marketReportModel";
import { ReportTable } from "../src/components/MarketReport";
import { deedTax } from "../src/components/saleNumbersModel";

/* ── Listing brokerage contact (MLS Rules 30.6.12) ─────────────────────── */

assert.equal(listingContact({ ListOfficePhone: "3055551234" }), "(305) 555-1234");
assert.equal(listingContact({ ListOfficeEmail: "Office@Example.com" }), "office@example.com");
assert.equal(listingContact({}), "", "a missing contact is never invented");

/* ── Unsupported optional fields are dropped, not fatal ────────────────── */

resetRejectedFields();
const asked: string[] = [];
const fakeBridge = (async (input: string | URL | Request) => {
  const url = decodeURIComponent(String(input));
  asked.push(url);
  return url.includes("ListOfficePhone")
    ? new Response(JSON.stringify({ error: { message: "Invalid field ListOfficePhone" } }), { status: 400 })
    : new Response(JSON.stringify({ value: [{ ListingKey: "1" }], "@odata.count": 1 }), { status: 200 });
}) as typeof fetch;
const quiet = console.warn;
console.warn = () => {};
const answer = await bridgeQuery(fakeBridge, {
  base: "https://example.test/Property", token: "t", filter: "x", orderby: "y", top: 1,
  required: ["ListingKey"], optional: ["ListOfficePhone"],
});
console.warn = quiet;
assert.equal(answer.rows.length, 1);
assert.ok(asked.length >= 2, "the query retries without the rejected field");
resetRejectedFields();

/* ── Search request ────────────────────────────────────────────────────── */

assert.equal(parseSearch({ zone: "Atlantis" }), null, "unknown areas are refused");
assert.match(JSON.stringify(parseSearch({ zone: "Brickell" })), /33131/, "Brickell is matched by ZIP: the MLS city is Miami");
assert.match(JSON.stringify(parseSearch({ q: "33326" })), /33326/);
assert.doesNotMatch(JSON.stringify(parseSearch({ q: "x' or 1 eq 1" })), /[^']' or 1/, "quotes in typed text are escaped");
for (const area of SEARCH_AREAS) assert.ok(parseSearch({ zone: area }), `${area} is accepted by the server`);
for (const city of SEARCH_CITIES) assert.ok((SEARCH_AREAS as readonly string[]).includes(city), `${city} is offered on the page`);
for (const [area, zips] of Object.entries(NEIGHBORHOOD_ZIPS)) assert.equal(AREA_ZIPS[area], zips.join(", "), `${area} ZIPs match the server`);

/* ── Seller opt-outs (30.6.3) ──────────────────────────────────────────── */

const home = {
  ListingKey: "1", City: "Weston", UnparsedAddress: "1 Example St", Latitude: 26.1, Longitude: -80.4,
  ListOfficeName: "Example Realty", ListOfficePhone: "3055551234", ListPrice: 900_000, StandardStatus: "Active",
};
assert.equal(publicListing({ ...home, InternetEntireListingDisplayYN: false }, false), null, "a full opt-out is never shown");
const hidden = publicListing({ ...home, InternetAddressDisplayYN: false }, false);
assert.ok(hidden && !hidden.UnparsedAddress && hidden.Latitude === undefined, "an address opt-out hides the address and the map pin");
const shown = publicListing(home, false);
assert.equal(shown?.ListOfficeContact, "(305) 555-1234");

/* ── Page model ────────────────────────────────────────────────────────── */

const filters = { ...DEFAULT_FILTERS, zone: "Doral", minPrice: "500000" };
assert.deepEqual(filtersFromSearch(`?${filtersToSearch(filters)}`), filters, "a shared link restores the search");
assert.equal(filtersToSearch(DEFAULT_FILTERS), "");
// The default home list says South Florida, so homes farther north stay out of it.
assert.deepEqual(["33326", "33131", "33480", "33040", "32960", "34986", undefined].map(isSouthFloridaZip), [true, true, true, true, false, false, false]);
assert.equal(activeFilterCount({ ...filters, sort: "price-asc" }), 2, "sorting is not a filter");
assert.equal(filtersFromSearch("?q=coral+gables").zone, "Coral Gables", "a typed place name selects the area");
assert.equal(filtersFromSearch("?type=Condominium").type, "condo", "old links keep working");
assert.equal(pinPrice(1_450_000), "$1.45M");
assert.equal(pinPrice(685_000), "$685K");
const listing = { ListingKey: "1", BedroomsTotal: 3, BathroomsTotalDecimal: 2.5, LivingArea: 2100, ListOfficeName: "Example Realty", ListOfficeContact: "(305) 555-1234" } as Parameters<typeof listedBy>[0];
assert.equal(sizeLine(listing, "en"), "3 beds, 2.5 baths, 2,100 sq ft");
assert.equal(listedBy(listing, "en"), "Listed by Example Realty, (305) 555-1234");

/* ── Pending homes and the report ──────────────────────────────────────── */

assert.match(pendingFilter(), /StandardStatus eq 'Pending'/);
const pendingRaw = {
  ListingKey: "p1", City: "Weston", StandardStatus: "Pending", PropertyType: "Residential", PropertySubType: "Single Family Residence",
  BedroomsTotal: 4, BathroomsTotalDecimal: 3, LivingArea: 2800, ListOfficeName: "Example Realty", ListOfficePhone: "3055551234",
  ListPrice: 990_000, PurchaseContractDate: "2026-12-15", UnparsedAddress: "1 Example St",
};
const pending = selectPending([pendingRaw, { ...pendingRaw, ListingKey: "p2", ListOfficeName: "" }], "2026-12-22", 10);
assert.equal(pending.length, 1, "a home without its listing brokerage is dropped");
assert.doesNotMatch(JSON.stringify(pending), /Example St/, "no street address reaches the page");
const window = { from: "2026-12-22", to: "2026-12-22" };
const rows = reportRows({ live: true, status: "pending", pending, window }, "pending", "en");
assert.equal(rows[0].price, 990_000);
assert.equal(reportRows({ live: false, pending, window }, "pending", "en").length, 0);
const table = renderToStaticMarkup(createElement(ReportTable, { rows, status: "pending", lang: "en" }));
assert.match(table, /Asking price/);
assert.doesNotMatch(table, /Closed price/, "a pending home never shows a closed price");
assert.match(table, /Example Realty, \(305\) 555-1234/);

const ticks = priceTicks([300_000, 4_200_000]);
assert.deepEqual([ticks[0], ticks[ticks.length - 1]], [250_000, 5_000_000]);
assert.ok(priceTicks([500_000]).length >= 2, "one price still has an axis");
assert.equal(pricePosition(250_000, ticks), 0);
assert.equal(new Set(dotLanes([10, 10, 10])).size, 3, "equal prices do not hide each other");
assert.equal(publishedFigures("Broward", "Single Family Homes")?.medianPrice, 650_000, "published figures are transcribed from marketStats.json");
assert.match(publishedFigures("Broward", "Single Family Homes")?.source ?? "", /broward/);
assert.doesNotMatch(publishedFigures("Miami-Dade", "Single Family Homes")?.source ?? "", /broward|palm-beach/);

/* ── Florida deed tax example ──────────────────────────────────────────── */

assert.equal(deedTax(1_220_000, "Broward"), 8_540);
assert.equal(deedTax(1_220_000, "Miami-Dade"), 7_320);
assert.equal(deedTax(100_001, "Broward"), 700.7, "part of $100 is taxed as $100");

console.log("verify:property-search passed");
