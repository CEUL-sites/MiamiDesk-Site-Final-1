// verify:seasonal-snow — Route gating, seasonal window, accessibility, copy compliance & source guards.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  SEASONAL_SNOW_ENABLED,
  SEASONAL_TAG_COPY,
  flakeCountForWidth,
  isSeasonalSnowRoute,
  isSeasonalWindowActive,
  seasonalLangForPath,
  shouldAnimateSnow,
  shouldShowSeasonalTag,
} from "../src/components/seasonalSnowModel.ts";

// 1. Route gating: active on homepage, Global Desk, sell/buy, and landing pages.
for (const activeRoute of [
  "/",
  "/es",
  "/global-desk",
  "/es/spain-desk",
  "/gilmar-spain",
  "/spain-mls-listing",
  "/sell",
  "/buy",
  "/es/vender",
  "/es/comprar",
  "/home-value",
  "/new-construction",
  "/sell-weston",
  "/sell-brickell/",
  "/es/vender-doral",
  "/vender-marbella",
  "/agents",
  "/es/agentes",
  "/la-comision-secreta",
]) {
  assert.equal(
    isSeasonalSnowRoute(activeRoute),
    true,
    `expected seasonal snow to be active on ${activeRoute}`,
  );
}

// Non-landing / legal / post-conversion / utility routes stay excluded.
for (const inactiveRoute of [
  "/journal",
  "/journal/selling-weston-florida-2026",
  "/privacy",
  "/terms",
  "/thanks/seller",
  "/es/gracias/agente",
  "/leave-a-review",
  "/contact",
  "/es/contacto",
  "/about",
  "/reviews",
  "/listings",
  "/market-data",
]) {
  assert.equal(
    isSeasonalSnowRoute(inactiveRoute),
    false,
    `expected seasonal snow to be inactive on ${inactiveRoute}`,
  );
}

// 2. Seasonal window boundaries (Nov 25 through Jan 6 inclusive).
assert.equal(isSeasonalWindowActive(new Date(2026, 10, 24)), false, "Nov 24 is before window");
assert.equal(isSeasonalWindowActive(new Date(2026, 10, 25)), true, "Nov 25 opens window");
assert.equal(isSeasonalWindowActive(new Date(2026, 11, 4)), true, "Dec 4 is inside window");
assert.equal(isSeasonalWindowActive(new Date(2026, 11, 25)), true, "Dec 25 is inside window");
assert.equal(isSeasonalWindowActive(new Date(2027, 0, 6)), true, "Jan 6 closes window");
assert.equal(isSeasonalWindowActive(new Date(2027, 0, 7)), false, "Jan 7 is after window");

// 3. Render gates: respect reduced-motion, prerender automation, enabled flag, window & route.
const baseEnv = {
  enabled: SEASONAL_SNOW_ENABLED,
  inWindow: true,
  routeActive: true,
  reducedMotion: false,
  automated: false,
};
assert.equal(shouldAnimateSnow(baseEnv), true);
assert.equal(shouldAnimateSnow({ ...baseEnv, reducedMotion: true }), false);
assert.equal(shouldAnimateSnow({ ...baseEnv, automated: true }), false);
assert.equal(shouldAnimateSnow({ ...baseEnv, enabled: false }), false);
assert.equal(shouldAnimateSnow({ ...baseEnv, inWindow: false }), false);
assert.equal(shouldAnimateSnow({ ...baseEnv, routeActive: false }), false);

// Static seasonal tag stays visible under reducedMotion / automated when route + window + enabled hold.
assert.equal(shouldShowSeasonalTag({ enabled: true, inWindow: true, routeActive: true }), true);
assert.equal(shouldShowSeasonalTag({ enabled: true, inWindow: false, routeActive: true }), false);
assert.equal(shouldShowSeasonalTag({ enabled: true, inWindow: true, routeActive: false }), false);

// 4. Language resolution for EN, ES, /vender-* and /global-desk docLang toggling.
assert.equal(seasonalLangForPath("/"), "en");
assert.equal(seasonalLangForPath("/sell-weston"), "en");
assert.equal(seasonalLangForPath("/es"), "es");
assert.equal(seasonalLangForPath("/es/vender-doral"), "es");
assert.equal(seasonalLangForPath("/vender-marbella"), "es");
assert.equal(seasonalLangForPath("/la-comision-secreta"), "es");
assert.equal(seasonalLangForPath("/global-desk", "en"), "en");
assert.equal(seasonalLangForPath("/global-desk", "es"), "es");
assert.equal(seasonalLangForPath("/gilmar-spain", "es-ES"), "es");

// 5. Responsive flake density caps.
assert.equal(flakeCountForWidth(375), 30);
assert.equal(flakeCountForWidth(768), 46);
assert.equal(flakeCountForWidth(1440), 64);

// 6. Copy & brand compliance checks.
const banned = /\b(dream|passionate|best|stunning|amazing|world-class|excited)\b|!|\$69|69 billion|#1|guarantee/i;
for (const langCopy of [SEASONAL_TAG_COPY.en, SEASONAL_TAG_COPY.es]) {
  for (const field of [langCopy.lead, langCopy.note, langCopy.ariaLabel]) {
    assert.ok(!banned.test(field), `banned copy detected: ${field}`);
    assert.ok(!/\d/.test(field), `unexpected figure in seasonal tag: ${field}`);
  }
}
assert.match(SEASONAL_TAG_COPY.en.lead, /Christmas/i);
assert.match(SEASONAL_TAG_COPY.en.note, /Thankful/i);
assert.match(SEASONAL_TAG_COPY.es.lead, /Navidad/i);
assert.match(SEASONAL_TAG_COPY.es.note, /Agradecidos/i);

// 7. Source guards.
const mainSrc = readFileSync("src/main.tsx", "utf8");
assert.match(mainSrc, /<SeasonalSnow\s*\/>/, "src/main.tsx must mount <SeasonalSnow />");

const navbarSrc = readFileSync("src/components/Navbar.tsx", "utf8");
assert.match(navbarSrc, /<p[\s\S]*seasonal-tag-bar/, "Navbar must render seasonal-tag-bar on a <p> element");

const cssSrc = readFileSync("src/index.css", "utf8");
assert.match(
  cssSrc,
  /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*\.seasonal-snow-canvas\s*\{\s*display:\s*none;\s*\}/,
  "src/index.css must hide .seasonal-snow-canvas under prefers-reduced-motion: reduce",
);

console.log("verify:seasonal-snow ✓ routes, window, reduced-motion, copy compliance, source guards");
