import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("every page pair told to search engines is also in the language switch", () => {
  const script = readFileSync("scripts/generate-route-assets.mjs", "utf8");
  const switcher = readFileSync("src/components/LanguageSwitcher.tsx", "utf8");
  const pairs = [...script.matchAll(/\{ en: '([^']+)', es: '([^']+)' \}/g)].map((m) => [m[1], m[2]]);
  assert.ok(pairs.length > 10);
  for (const [en, es] of pairs) {
    assert.ok(switcher.includes(`"${en}"`) && switcher.includes(`"${es}"`), `${en} ↔ ${es}`);
  }
});
