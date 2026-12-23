import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFile } from "node:fs/promises";
import {
  clearSellerPlanContext,
  formatChannelLabel,
  readSellerPlanContext,
  saveSellerPlanContext,
} from "../src/lib/sellerPlanContext";
import { SellerReview, toAmount } from "../src/components/forms/SellerReview";
import { SellerIntakeForm } from "../src/components/forms/SellerIntakeForm";

function withMockSessionStorage(fn: (store: Map<string, string>) => void) {
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const store = new Map<string, string>();
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      sessionStorage: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => store.set(k, v),
        removeItem: (k: string) => store.delete(k),
      },
    },
  });
  try {
    fn(store);
  } finally {
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
    else delete (globalThis as { window?: unknown }).window;
  }
}

test("sellerPlanContext persists only non-PII summary fields and expires after 24h", () => {
  withMockSessionStorage((store) => {
    const saved = saveSellerPlanContext({
      city: "Weston",
      propertyType: "House",
      focusChannel: "international",
      timeline: "0 – 3 months",
      preferredContact: "Email",
      lang: "en",
      hasNetScenario: true,
      // Attempted extra fields should never persist
      ...({ propertyAddress: "15951 SW 41 St", email: "owner@example.com", phone: "9545550101" } as Record<string, unknown>),
    });
    assert.ok(saved);
    const raw = store.get("hp_seller_plan_context") ?? "";
    assert.doesNotMatch(raw, /15951 SW 41 St|owner@example\.com|9545550101/);
    const read = readSellerPlanContext(saved.savedAt + 1000);
    assert.equal(read?.city, "Weston");
    assert.equal(read?.propertyType, "House");
    assert.equal(read?.focusChannel, "international");
    assert.equal(read?.hasNetScenario, true);
    assert.equal(formatChannelLabel("international", "en"), "Spain and LATAM channels");
    assert.equal(formatChannelLabel("international", "es"), "Canales de España y Latinoamérica");

    const expired = readSellerPlanContext(saved.savedAt + 25 * 60 * 60 * 1000);
    assert.equal(expired, null);

    saveSellerPlanContext({ city: "Brickell", lang: "es" });
    clearSellerPlanContext();
    assert.equal(readSellerPlanContext(), null);
  });
});

test("SellerReview renders EN and ES preview immediately with 3-tier channel distinction and compliant copy", () => {
  for (const es of [false, true]) {
    const html = renderToStaticMarkup(
      <SellerReview
        es={es}
        city={es ? "Brickell" : "Weston"}
        answers={{ propertyType: "Condo" }}
        update={() => {}}
        focusChannel="national"
      />,
    );
    assert.doesNotMatch(html, /!/, "zero exclamation marks in public seller preview copy");
    assert.doesNotMatch(html, /\b(dream|passionate|best agent|excited|world-class|amazing)\b/i);
    assert.doesNotMatch(html, /\$69|69\s*billion/i);
    assert.doesNotMatch(html, /Confirm address and build my report|Confirmar dirección y preparar mi informe/);

    if (es) {
      assert.match(html, /¿A qué compradores podría llegar su propiedad\?/);
      assert.match(html, /Disponible para propiedades elegibles/);
      assert.match(html, /Sujeto a aprobación o acuerdo/);
      assert.match(html, /Qué coordina Carlos personalmente/);
      assert.match(html, /distinto de la sindicación/);
    } else {
      assert.match(html, /Which buyers could your property reach\?/);
      assert.match(html, /Available for eligible listings/);
      assert.match(html, /Needs approval or written agreement/);
      assert.match(html, /What Carlos personally coordinates/);
      assert.match(html, /research access is distinct from listing syndication/);
    }
  }
});

test("SellerIntakeForm asks for the address first in EN and ES and says what comes next", () => {
  const enHtml = renderToStaticMarkup(<SellerIntakeForm sourcePage="sell-weston" />);
  assert.match(enHtml, /Get my price range/);
  assert.match(enHtml, /name="propertyAddress"/);

  const esHtml = renderToStaticMarkup(<SellerIntakeForm sourcePage="es-vender" es />);
  assert.match(esHtml, /Recibir mi rango de precio/);
  assert.match(esHtml, /name="propertyAddress"/);
});

test("SellerThanksPage reads non-PII plan context safely in useEffect and preserves consultation and compliance", async () => {
  const src = await readFile(
    new URL("../src/pages/thanks/SellerThanksPage.tsx", import.meta.url),
    "utf8",
  );
  assert.match(src, /useEffect\(\(\) => \{\s*setPlanContext\(readSellerPlanContext\(\)\);\s*\}, \[\]\)/);
  assert.match(src, /data-testid="attached-plan-context"/);
  assert.match(src, /<Consultation initial="valuation" \/>/);
  assert.match(src, /CONTACT\.licenseDisplay/);
  assert.match(src, /Equal Housing Opportunity/);
});

test("SellerIntakeForm preserves dual pipeline, double-tap lock, and non-PII plan context", async () => {
  const src = await readFile(
    new URL("../src/components/forms/SellerIntakeForm.tsx", import.meta.url),
    "utf8",
  );
  assert.match(src, /locked\.current/);
  assert.match(src, /submitWithBackup\(/);
  assert.match(src, /saveSellerPlanContext\(/);
  assert.match(src, /checked=\{form\.messagingConsent === "yes"\}/);
  assert.doesNotMatch(src, /figures\[0\]|salePrice|mortgagePayoff/);
  // Contact fields come straight after the address; the planner is optional and below them.
  assert.ok(src.indexOf('name="phone"') < src.indexOf("<SellerReview"));
  assert.doesNotMatch(src, /confirmed/);
  // A bad calculator number inside the closed planner must not block the request.
  const review = await readFile(new URL("../src/components/forms/SellerReview.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(review, /type="number"|\brequired\b|\bmin=/);

  const heroSrc = await readFile(
    new URL("../src/components/HeroSellerForm.tsx", import.meta.url),
    "utf8",
  );
  assert.match(heroSrc, /submittingRef\.current/);
});

test("calculator amounts accept the ways owners write them", () => {
  for (const text of ["900000", "900,000", "900.000", "$900,000", "$ 900,000"]) assert.equal(toAmount(text), 900000);
  assert.equal(toAmount("1,250,000"), 1250000);
  assert.equal(toAmount("1.250.000"), 1250000);
  assert.equal(toAmount("1200.50"), 1200.5);
  assert.ok(Number.isNaN(toAmount("abc")));
});
