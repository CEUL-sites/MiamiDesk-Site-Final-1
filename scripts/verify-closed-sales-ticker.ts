import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  closedSalesFilter,
  closedWindow,
  monthWindow,
  parsePeriod,
  selectClosedSales,
  trailingWindow,
  type RawClosedSale,
} from "../netlify/functions/_shared/closedSalesTicker";
import { ownershipDisclosure, sourceNotice, usableSales, saleSpecs, tickerDurationSeconds, tickerTitle } from "../src/components/closedSalesTickerModel";
import { ClosedSalesTickerView } from "../src/components/ClosedSalesTicker";

/* ── Window + filter ───────────────────────────────────────────────────── */

const window = closedWindow(new Date("2026-12-15T11:00:00Z"));
assert.deepEqual(window, { from: "2026-12-09", to: "2026-12-15" }, "the window is the last 7 days, inclusive");
const filter = closedSalesFilter(window);
assert.match(filter, /StandardStatus eq 'Closed'/);
assert.match(filter, /CloseDate ge 2026-12-09 and CloseDate le 2026-12-15/);
assert.match(filter, /City eq 'Weston'/);
assert.match(filter, /City eq 'Coral Gables'/);
assert.doesNotMatch(filter, /City eq 'Boca Raton'/, "Palm Beach cities stay out — the ticker is Broward and Miami-Dade");

/* ── Selection ─────────────────────────────────────────────────────────── */

const base = {
  StandardStatus: "Closed", PropertyType: "Residential", PropertySubType: "Single Family Residence",
  BedroomsTotal: 4, BathroomsTotalDecimal: 3, LivingArea: 2800, ListOfficeName: "Example Realty",
};
const raw: RawClosedSale[] = [
  { ...base, ListingKey: "a1", City: "Weston", ClosePrice: 1_050_000, CloseDate: "2026-12-14" },
  { ...base, ListingKey: "a1", City: "Weston", ClosePrice: 1_050_000, CloseDate: "2026-12-14" }, // duplicate
  { ...base, ListingKey: "a2", City: "Miami", ClosePrice: 640_000, CloseDate: "2026-12-13", PropertySubType: "Condominium", LivingArea: 1100 },
  { ...base, ListingKey: "a3", City: "Boca Raton", ClosePrice: 900_000, CloseDate: "2026-12-13" }, // wrong county
  { ...base, ListingKey: "a4", City: "Doral", ClosePrice: 700_000, CloseDate: "2026-12-01" }, // outside window
  { ...base, ListingKey: "a5", City: "Plantation", ClosePrice: 800_000, CloseDate: "2026-12-12", ListOfficeName: "" }, // no attribution
  { ...base, ListingKey: "a6", City: "Davie", ClosePrice: 800_000, CloseDate: "2026-12-12", StandardStatus: "Active" },
  { ...base, ListingKey: "a7", City: "Coral Gables", ClosePrice: 50_000_000, CloseDate: "2026-12-12", LivingArea: 1000 }, // ppsf out of range
  { ...base, ListingKey: "a8", City: "Fort Lauderdale", ClosePrice: 1_400_000, CloseDate: "2026-12-11", PropertySubType: "Townhouse" },
  { ...base, ListingKey: "a9", City: "Coral Gables", ClosePrice: 2_100_000, CloseDate: "2026-12-10" },
];
const picked = selectClosedSales(raw, window);
assert.deepEqual(picked.map((sale) => sale.key), ["a2", "a1", "a9", "a8"], "newest first, alternating Miami-Dade and Broward, invalid rows dropped");
assert.ok(picked.every((sale) => sale.listOffice.length > 0), "every item names its listing brokerage");
assert.ok(!("UnparsedAddress" in picked[0]), "no street address is carried to the page");

const manyMiami = Array.from({ length: 8 }, (_, i) => ({ ...base, ListingKey: `m${i}`, City: "Miami", ClosePrice: 500_000 + i, CloseDate: "2026-12-14" }));
assert.equal(selectClosedSales(manyMiami, window).length, 3, "at most three sales per city keep the band varied");

/* ── Display model ─────────────────────────────────────────────────────── */

assert.equal(saleSpecs(picked[0]), "4 bd · 3 ba · 1,100 sf");
assert.equal(tickerDurationSeconds(30), 150);
assert.equal(saleSpecs({ ...picked[0], beds: 0 }), "Studio · 3 ba · 1,100 sf", "zero bedrooms reads as a studio");
assert.equal(
  sourceNotice(window),
  "Based on information from the Southeast Florida MLS (SEFMLS) and Miami and South Florida REALTORS® for the period Dec 9, 2026 through Dec 15, 2026, provided through IDX.",
  "the SEFMLS source-and-period notice prints the exact window",
);
const sixSales = Array.from({ length: 6 }, (_, i) => ({ ...picked[i % picked.length], key: `k${i}` }));
assert.equal(usableSales({ live: true, value: sixSales, window }).length, 6);
assert.equal(usableSales({ live: false, value: sixSales, window }).length, 0, "a non-live payload shows nothing");
assert.equal(usableSales({ live: true, value: sixSales.slice(0, 5), window }).length, 0, "too few sales shows nothing");
assert.equal(usableSales({ live: true, value: sixSales }).length, 0, "no period, no ticker — the notice is required");
assert.equal(usableSales({ live: true, value: sixSales.map((s) => ({ ...s, listOffice: " " })), window }).length, 0, "unattributed sales are never shown");

/* ── Rendered markup ───────────────────────────────────────────────────── */

const html = renderToStaticMarkup(createElement(ClosedSalesTickerView, { sales: sixSales, period: window }));
assert.match(html, /aria-label="Pause closed sales ticker"/, "a visible pause control exists (WCAG 2.2.2)");
assert.match(html, /<ul class="closed-ticker-dup flex" aria-hidden="true">/, "the loop copy is hidden from screen readers");
assert.match(html, /Southeast Florida MLS \(SEFMLS\)/);
assert.match(html, /reliable but not guaranteed/);
assert.match(html, /Listing: Example Realty/);

const css = await readFile(new URL("../src/index.css", import.meta.url), "utf8");
assert.match(css, /\.closed-ticker:hover \.closed-ticker-track/, "pauses on hover");
assert.match(css, /\.closed-ticker:focus-within \.closed-ticker-track/, "pauses on keyboard focus");
assert.match(css, /prefers-reduced-motion: reduce\)\s*\{\s*\.closed-ticker \.closed-ticker-track\s*\{\s*animation: none/, "stops under reduced motion");

const page = await readFile(new URL("../src/pages/HomeValuePage.tsx", import.meta.url), "utf8");
assert.match(page, /<ClosedSalesTicker \/>/, "the ticker sits in the home value hero");

/* ── Month-to-date mode ("Sold · December 2026") ──────────────────────── */

const month = monthWindow(new Date("2026-12-18T13:00:00Z"));
assert.deepEqual(month, { from: "2026-12-01", to: "2026-12-18" }, "month window runs from the 1st to today");
assert.deepEqual(trailingWindow(new Date("2027-01-02T13:00:00Z")), { from: "2026-12-04", to: "2027-01-02" }, "early-month fallback is the trailing 30 days");
assert.equal(parsePeriod("month"), "month");
assert.deepEqual(
  selectClosedSales(raw, { from: "2026-12-01", to: "2026-12-15" }, 40, "price").map((sale) => sale.key),
  ["a9", "a8", "a4", "a1", "a2"],
  "the month band leads with the month's top closings, alternating counties",
);
assert.equal(parsePeriod("anything"), "week", "unknown periods fall back to the week");
assert.equal(tickerTitle(month, "month"), "Sold · December 2026");
assert.equal(tickerTitle(month, "month", "es"), "Vendidas · diciembre de 2026");
assert.equal(tickerTitle({ from: "2026-12-04", to: "2027-01-02" }, "month"), "Recently Sold", "a window that is not month-to-date never claims a month");
assert.equal(tickerTitle(window, "week"), "Closed This Week");
assert.match(ownershipDisclosure("en"), /not listings or sales of Carlos Uzcategui or United Realty Group/);
assert.match(ownershipDisclosure("es"), /No son listados ni ventas de Carlos Uzcategui ni de United Realty Group/);

const monthHtml = renderToStaticMarkup(createElement(ClosedSalesTickerView, { sales: sixSales, period: month, mode: "month" }));
assert.match(monthHtml, /Sold · December 2026/);
assert.match(monthHtml, /not listings or sales of Carlos Uzcategui/, "the band says these are not Carlos's sales");
assert.match(monthHtml, /for the period Dec 1, 2026 through Dec 18, 2026/, "source notice prints the month-to-date window");
const esHtml = renderToStaticMarkup(createElement(ClosedSalesTickerView, { sales: sixSales, period: month, mode: "month", lang: "es" }));
assert.match(esHtml, /Vendidas · diciembre de 2026/);
assert.match(esHtml, /Listado: Example Realty/);
assert.match(esHtml, /Southeast Florida MLS \(SEFMLS\)/, "the official source notice stays verbatim on Spanish pages");

for (const file of ["HomePage.tsx", "BuyersPage.tsx", "ListingsPage.tsx"]) {
  const src = await readFile(new URL(`../src/pages/${file}`, import.meta.url), "utf8");
  assert.match(src, /<ClosedSalesTicker period="month" \/>/, `${file} shows the month-to-date band`);
}
for (const file of ["EsHomePage.tsx", "EsComprarPage.tsx"]) {
  const src = await readFile(new URL(`../src/pages/es/${file}`, import.meta.url), "utf8");
  assert.match(src, /<ClosedSalesTicker period="month" lang="es" \/>/, `${file} shows the Spanish month-to-date band`);
}

console.log("verify:closed-sales-ticker passed");
