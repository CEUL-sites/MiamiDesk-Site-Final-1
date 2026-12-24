import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import stripTrailingSlash from "../netlify/edge-functions/strip-trailing-slash";
import { stylesBeforeScripts } from "../scripts/styles-before-scripts.mjs";
import { ES_CITY_PAGES } from "../src/data/esCityPages";
import journalIndex from "../src/data/journalIndex.json";
import { isSpanishPost, relatedTo } from "../src/pages/journalTopics";

const site = "https://homesprofessional.com";
const location = (path: string, init?: RequestInit) =>
  stripTrailingSlash(new Request(site + path, init))?.headers.get("Location") ?? null;

test("addresses ending in a slash move permanently to the canonical one", () => {
  assert.equal(stripTrailingSlash(new Request(`${site}/sell-doral/`))?.status, 301);
  assert.equal(location("/sell-doral/"), `${site}/sell-doral`);
  assert.equal(location("/journal/some-post/?utm_source=x"), `${site}/journal/some-post?utm_source=x`);
  assert.equal(location("/"), null);
  assert.equal(location("/.netlify/functions/lead-notify/"), null);
  assert.equal(location("/sell/", { method: "POST" }), null, "a form post is never redirected");
  assert.equal(location("//evil.example/"), `${site}/evil.example`, "never redirects to another site");
});

test("every article is linked from other articles, in its own language", () => {
  const inbound = new Map(journalIndex.map((post) => [post.slug, 0]));
  for (const post of journalIndex) {
    const related = relatedTo(post, journalIndex);
    assert.equal(related.length, 3);
    for (const item of related) {
      assert.notEqual(item.slug, post.slug);
      assert.equal(isSpanishPost(item.slug), isSpanishPost(post.slug), `${post.slug} -> ${item.slug}`);
      inbound.set(item.slug, (inbound.get(item.slug) ?? 0) + 1);
    }
  }
  const orphans = [...inbound].filter(([, links]) => links === 0).map(([slug]) => slug);
  assert.deepEqual(orphans, []);
});

test("Spanish city pages are complete, distinct and paired with their English page", () => {
  const router = fs.readFileSync("src/main.tsx", "utf8");
  const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
  const sentences = new Map<string, string>();
  for (const page of ES_CITY_PAGES) {
    assert.ok(router.includes(`path="/${page.slug}"`), page.slug);
    assert.ok(router.includes(`path="/${page.alternate?.en}"`), page.slug);
    assert.ok(sitemap.includes(`<loc>${site}/${page.slug}</loc>`), page.slug);
    assert.ok(page.seo.title.length <= 60, page.seo.title);
    assert.ok(page.seo.description.length <= 160, page.seo.description);
    const text = [...page.local.paragraphs, ...page.local.factors.map((f) => f.body), ...page.faqs.map((f) => f.a)].join(" ");
    for (const sentence of text.split(/(?<=[.?])\s+/).filter((s) => s.length > 45)) {
      assert.equal(sentences.get(sentence), undefined, `"${sentence}" repeated on ${page.slug}`);
      sentences.set(sentence, page.slug);
    }
  }
});

test("stylesheets load ahead of scripts in prerendered pages", () => {
  const css = '<link href="/assets/a.css" rel="stylesheet" crossorigin="">';
  const html = `<head><title>x</title><script>gtag()</script><link href="/assets/a.js" rel="modulepreload">${css}</head><body>b</body>`;
  const out = stylesBeforeScripts(html);
  assert.ok(out.indexOf(css) < out.indexOf("<script>"));
  assert.equal(out.split(css).length, 2, "moved, not copied");
  assert.match(out, /<link fetchpriority="low" href="\/assets\/a\.js"/);
  assert.equal(stylesBeforeScripts(out), out, "running it twice changes nothing");
});
