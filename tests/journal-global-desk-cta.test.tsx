import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { barActionFor, hasSellerForm, JournalSellerCTA, offerFor } from "../src/components/JournalSellerCTA";
import journalIndex from "../src/data/journalIndex.json";
import type { PostMeta } from "../src/lib/markdown";

const targetSlug = "international-luxury-properties-miami-buyer-agents-global-desk";

const post = {
  title: "International Luxury Properties",
  seoTitle: "International Luxury Properties",
  date: "2026-09-07",
  updated: "",
  slug: targetSlug,
  excerpt: "Approved Global Desk article",
  category: "Global Desk",
  image: "",
  readTime: 1,
  body: "",
  content_goal: "international_listing",
  funnel_stage: "bottom_funnel",
} satisfies PostMeta;

function render(variant: "top" | "mid" | "bottom", targetPost = post): string {
  return renderToStaticMarkup(
    <MemoryRouter>
      <JournalSellerCTA post={targetPost} variant={variant} />
    </MemoryRouter>,
  ).replaceAll("&amp;", "&");
}

test("Global Desk article uses its approved CTA copy and not seller copy", () => {
  const html = render("bottom");

  assert.match(html, /Miami Global Desk · International Property/);
  assert.match(html, /Request a private Global Desk property review/);
  assert.match(
    html,
    /Our team will review the property, mandate structure, South Florida buyer-agent fit, and professional cooperation terms before recommending activation\./,
  );
  assert.match(html, /Request a Global Desk Review/);
  assert.doesNotMatch(html, /Private Seller Desk|No listing commitment is required/);
});

test("all Global Desk article CTA variants preserve attribution and route to listing-request", () => {
  for (const variant of ["top", "mid", "bottom"] as const) {
    const html = render(variant);
    const href = html.match(/href="([^"]*\/global-desk[^"]*)"/)?.[1];

    assert.ok(href, `${variant} CTA must link to /global-desk`);
    assert.match(href, /^\/global-desk\?/);
    assert.doesNotMatch(href, /utm_/);
    assert.match(href, new RegExp(`journal_origin=${targetSlug}`));
    assert.match(href, /journal_offer=global-desk/);
    assert.match(href, new RegExp(`journal_cta=${variant}`));
    assert.match(href, /#listing-request$/);
  }
});

test("Florida seller articles lead to the seller page of their city", () => {
  const otherPost = { ...post, slug: "unrelated-seller-article", market: "Weston" };
  const html = render("bottom", otherPost);

  assert.match(html, /Private Seller Desk · South Florida/);
  assert.match(html, /What could you keep from your sale\?/);
  assert.match(html, /href="\/sell-weston\?[^\"]*#contact"/);
  assert.match(html, /No listing commitment is required/);
});

test("with the seller form in the article, the strip jumps to it and the last band opens the city page", () => {
  const cityPost = { ...post, slug: "unrelated-seller-article", market: "Weston" };
  const markup = (variant: "top" | "bottom") => renderToStaticMarkup(
    <MemoryRouter><JournalSellerCTA post={cityPost} variant={variant} formOnPage /></MemoryRouter>,
  );
  assert.match(markup("top"), /href="#contact"/);
  assert.match(markup("bottom"), /href="\/sell-weston\?[^"#]*"/);
});

test("every article offers the next step that fits its reader", () => {
  const bySlug = (slug: string) => {
    const found = journalIndex.find((entry) => entry.slug === slug);
    assert.ok(found, `${slug} is in the journal index`);
    return found as unknown as PostMeta;
  };
  // Heirs and owners abroad who hold Florida property are sellers here.
  for (const slug of ["sell-inherited-florida-home-from-abroad-2026", "international-owners-south-florida-mls-2026", "post-occupancy-agreement-south-florida-2026"]) {
    assert.equal(hasSellerForm(bySlug(slug)), true, slug);
  }
  // Property outside Florida goes to the Global Desk, in the language of the article.
  assert.equal(offerFor(bySlug("miami-listing-desk-spanish-prime-real-estate")).destination, "/global-desk");
  assert.equal(offerFor(bySlug("vender-propiedad-espana-compradores-miami-eeuu-2027")).destination, "/es/spain-desk");
  assert.equal(offerFor(bySlug("moving-from-new-york-to-miami-beach-buying-primary-residence-2026")).destination, "/buy");
  for (const entry of journalIndex) {
    const offer = offerFor(entry as unknown as PostMeta);
    const spanish = /^(vender|valoracion|gastos)-/.test(entry.slug);
    if (spanish) assert.match(offer.destination ?? "", /^\/es\//, entry.slug);
    assert.doesNotMatch(offer.heading + offer.body + offer.ctaLabel, /!|\bbest\b|guarantee/i, entry.slug);
  }
});

test("sitemap contains the approved Global Desk article URL and lastmod", () => {
  const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
  const escapedUrl = targetSlug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  assert.match(
    sitemap,
    new RegExp(
      `<url>\\s*<loc>https://homesprofessional\\.com/journal/${escapedUrl}</loc>\\s*<lastmod>2026-09-15</lastmod>`,
    ),
  );
});

test("Global Desk article states the verified professional infrastructure and safeguards", () => {
  const article = fs.readFileSync(
    "src/content/journal/international-luxury-properties-miami-buyer-agents-global-desk.md",
    "utf8",
  );

  assert.match(article, /updated: "2026-09-15"/);
  assert.match(article, /93,000 members/);
  assert.doesNotMatch(article, /\$69 (?:billion|B)/);
  assert.match(article, /more than 437 international agreements/);
  assert.match(article, /11 data exchanges/);
  assert.match(
    article,
    /https:\/\/www\.miamirealtors\.com\/2026\/04\/20\/miami-realtors-and-rworld-announce-merger-creating-the-worlds-largest-local-realtor-association\//,
  );
  assert.match(article, /3,500\+ real estate professionals across 19 Florida office locations/);
  assert.match(article, /Professional representation/);
  assert.match(article, /Professional distribution/);
  assert.match(article, /Buyer-agent activation/);
  assert.match(article, /Transaction execution/);
  assert.match(article, /does not mean that every international property is automatically accepted/);
  assert.match(article, /not direct access to an MLS/);
  assert.match(article, /compensation arrangements are established separately in writing/);
});

test("the phone bar only offers to sell on articles for Florida sellers", () => {
  for (const post of journalIndex as PostMeta[]) {
    const action = barActionFor(post);
    if (hasSellerForm(post)) assert.equal(action, undefined, post.slug);
    else assert.match(action?.href ?? "", /^\/(global-desk|es\/spain-desk|buy|contact)(#|$)/, post.slug);
  }
});
