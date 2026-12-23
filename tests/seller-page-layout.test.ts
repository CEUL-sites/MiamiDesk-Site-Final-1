import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { CITY_GUIDES, CITY_RECORDS, cityName, marketCondition, needsCare, yearChange } from "../src/components/marketDataModel";

const pagePaths = [
  "src/pages/HomePage.tsx",
  "src/pages/SellSouthFloridaPage.tsx",
  "src/pages/HomeValuePage.tsx",
  "src/pages/BuyersPage.tsx",
] as const;

test("seller entry pages omit the retired three-pillar module", async () => {
  for (const path of pagePaths) {
    const source = await readFile(path, "utf8");
    assert.doesNotMatch(source, /SellerPillars/);
  }
});

test("seller entry pages reserve enough mobile space for the sticky CTA", async () => {
  for (const path of pagePaths) {
    const source = await readFile(path, "utf8");
    assert.match(source, /pb-28 lg:pb-0/);
  }
});

test("seller FAQ schema uses the same questions and answers as visible copy", async () => {
  const { SELLER_FAQS, sellerFaqSchema } = await import("../src/components/FAQ");
  assert.deepEqual(
    sellerFaqSchema.mainEntity.map(item => ({ q: item.name, a: item.acceptedAnswer.text })),
    SELLER_FAQS,
  );
  const page = await readFile("src/pages/SellSouthFloridaPage.tsx", "utf8");
  assert.doesNotMatch(page, /sell-south-florida-faq/);
  assert.doesNotMatch(page, /"totalTime"/);
  assert.match(page, /<FAQ \/>/);
  assert.doesNotMatch(JSON.stringify(sellerFaqSchema), /every agent's buyer pipeline/);
});

test("home value page places intake in top fold, uses FaqAccordion, and avoids outreach campaign phrasing", async () => {
  const page = await readFile("src/pages/HomeValuePage.tsx", "utf8");
  assert.match(page, /<SellerIntakeForm sourcePage="home-value" \/>/);
  assert.match(page, /<FaqAccordion faqs=\{HOME_VALUE_FAQS\}/);
  assert.doesNotMatch(page, /buyer-agent outreach/i);
  assert.doesNotMatch(page, /NEIGHBORHOODS/);
});

test("buyers page renders visible FaqAccordion matching FAQPage schema and omits inline NeoEmbed and raw YouTube iframe", async () => {
  const page = await readFile("src/pages/BuyersPage.tsx", "utf8");
  assert.match(page, /<FaqAccordion faqs=\{BUYER_FAQS\}/);
  assert.doesNotMatch(page, /<NeoEmbed/);
  assert.doesNotMatch(page, /youtube\.com\/embed/);
  assert.doesNotMatch(page, /WhatsApp · Spain Line/);
  const schemaOrg = await readFile("src/components/SEO/SchemaOrg.tsx", "utf8");
  assert.doesNotMatch(schemaOrg, /buyer-agent outreach/i);
});

test("agents page renders visible FaqAccordion matching FAQPage schema, 2-tab intake desk, and omits RevealText truncation", async () => {
  const page = await readFile("src/pages/AgentsPage.tsx", "utf8");
  assert.match(page, /pb-28 lg:pb-0/);
  assert.match(page, /<FaqAccordion faqs=\{AGENTS_FAQS\}/);
  // The tab says "Refer a client", so the form opens on that purpose, not on agent registration.
  assert.match(page, /<ReferralIntakeForm initialPurpose="client_referral" \/>/);
  assert.match(page, /<AgencyPartnerForm \/>/);
  assert.doesNotMatch(page, /<RevealText/);
  assert.doesNotMatch(page, /<SectionTabs/);
  assert.doesNotMatch(page, /<GlobalResearchLinks/);
});

test("global desk page preserves 2-tab intake desk, uses FaqAccordion with single FAQPage schema, and avoids motion opacity traps", async () => {
  const page = await readFile("src/pages/GlobalDeskPage.tsx", "utf8");
  assert.match(page, /pb-28 lg:pb-0/);
  assert.match(page, /<FaqAccordion/);
  assert.match(page, /<PortalBrowser lang=\{lang\} onReview=/);
  assert.match(page, /<GlobalDeskListingForm lang=\{lang\} start=\{listingStart\} \/>/);
  assert.match(page, /<AgencyPartnerForm/);
  assert.equal((page.match(/id="global-desk-faq"/g) ?? []).length, 1);
  assert.doesNotMatch(page, /initial="hidden"/);
});

test("journal index paginates initial grid to 12 articles, elevates featured briefing, and preserves full archive links", async () => {
  const page = await readFile("src/pages/JournalListPage.tsx", "utf8");
  assert.match(page, /pb-28 lg:pb-0/);
  assert.match(page, /const INITIAL_VISIBLE_COUNT = 12/);
  assert.match(page, /\[sellerFeature, featuredPost\]/);
  assert.match(page, /id="journal-list-breadcrumb"/);
  assert.match(page, /See all \{posts\.length\} articles by title/);
  assert.match(page, /\{posts\.map\(\(post\) => \(\s*<li key=\{post\.slug\}><Link/);
});

test("contact page surfaces direct advisory channels in top fold, renders FaqAccordion with FAQPage and BreadcrumbList schema, and reserves mobile sticky CTA space", async () => {
  const page = await readFile("src/pages/ContactPage.tsx", "utf8");
  assert.match(page, /pb-28 lg:pb-0/);
  const hero = await readFile("src/components/ContactSections.tsx", "utf8");
  assert.match(page, /<ContactHero desk=\{desk\}>/);
  assert.match(hero, /CONTACT\.phoneUSLink/);
  assert.match(hero, /CONTACT\.whatsappHello/);
  assert.match(hero, /mailto:/);
  assert.match(page, /<FaqAccordion faqs=\{CONTACT_FAQS\}/);
  assert.match(page, /id="contact-faq"/);
  assert.match(page, /id="contact-breadcrumb"/);
  assert.match(page, /<AboutContact showForm=\{false\} compact \/>/);
});

test("about page explains the work, keeps its FAQ and breadcrumb schema, has one form and reserves mobile sticky CTA space", async () => {
  const page = await readFile("src/pages/AboutPage.tsx", "utf8");
  assert.match(page, /pb-28 lg:pb-0/);
  assert.match(page, /What he does for you/);
  assert.doesNotMatch(page, /Principal-Led|Zero Junior|U\.S\. MLS Principal of Record|Florida Realtor®/);
  assert.match(page, /<FaqAccordion faqs=\{ABOUT_FAQS\}/);
  assert.match(page, /id="about-person"/);
  assert.match(page, /id="about-faq"/);
  assert.match(page, /id="about-breadcrumb"/);
  assert.equal(page.match(/<LeadForm/g)?.length, 1);
  assert.match(page, /contact-form\.css/, "the form needs its own styles on this page");
});

test("phase 11 mounts primary Bridge IDX browser on Home and Buyers, reviews in full, and GILMAR Spain Desk across Global Desk, Agents, and Buyers", async () => {
  const [home, buyers, globalDesk, agents, reviews, listings, proof, gilmar] = await Promise.all([
    readFile("src/pages/HomePage.tsx", "utf8"),
    readFile("src/pages/BuyersPage.tsx", "utf8"),
    readFile("src/pages/GlobalDeskPage.tsx", "utf8"),
    readFile("src/pages/AgentsPage.tsx", "utf8"),
    readFile("src/pages/ReviewsPage.tsx", "utf8"),
    readFile("src/pages/ListingsPage.tsx", "utf8"),
    readFile("src/components/Proof.tsx", "utf8"),
    readFile("src/components/SpainPartnerPortal.tsx", "utf8"),
  ]);

  assert.match(home, /<ListingsBrowser compact \/>/);
  assert.match(buyers, /<ListingsBrowser[\s\S]*compact/);
  assert.match(buyers, /<SpainPartnerPortal variant="buyers" \/>/);
  // Agents and Buyers carry the compact GILMAR partner gateway. Global Desk is a
  // partner-neutral, HomesProfessional-branded introduction: no GILMAR branding,
  // only an understated link to the Florida agent referral program on /gilmar-spain.
  assert.doesNotMatch(globalDesk, /<SpainPartnerPortal/);
  assert.doesNotMatch(globalDesk, /<GilmarGlobalDeskSection/);
  assert.match(globalDesk, /id="international-distribution"/);
  assert.match(globalDesk, /id="brokerage-partnership"/);
  assert.match(globalDesk, /id="gilmar-global-desk"/, "legacy inbound anchor must keep resolving");
  assert.match(globalDesk, /agentHref: "\/gilmar-spain"/);
  assert.match(agents, /<SpainPartnerPortal variant="agents" \/>/);
  assert.match(reviews, /VERIFIED_REVIEWS/);
  assert.match(reviews, /CLIENT_TESTIMONIALS\.map/);
  assert.match(reviews, /pb-28 lg:pb-0/);
  assert.match(proof, /<ReviewMarquee/);
  assert.match(listings, /pb-28 lg:pb-0/);
  assert.match(listings, /id="listings-faq"/);
  assert.doesNotMatch(listings, /at no additional cost to you/i);
  assert.match(gilmar, /\/gilmar-spain/);
  // Compensation gating: no rate or amount is published; terms follow client registration.
  assert.doesNotMatch(gilmar, /\d\s?%/);
  assert.doesNotMatch(gilmar, /buyer-agent commission/i);
  assert.doesNotMatch(agents, /GILMAR Spain \d/);
  assert.match(gilmar, /Register a client and receive the written terms/);
});


test("the seller campaign has one review form directly after the personal hero and before extended content", async () => {
  const [page, hero, form] = await Promise.all([
    readFile("src/pages/SellSouthFloridaPage.tsx", "utf8"),
    readFile("src/components/SellersReachHero.tsx", "utf8"),
    readFile("src/components/forms/SellerIntakeForm.tsx", "utf8"),
  ]);
  assert.equal((page.match(/id="contact"/g) ?? []).length, 1);
  assert.equal((page.match(/<SellerIntakeForm\b/g) ?? []).length, 1);
  assert.ok(page.indexOf("<SellersReachHero />") < page.indexOf('id="contact"'));
  assert.ok(page.indexOf('id="contact"') < page.indexOf("<SellerVideoExplainers />"));
  assert.match(hero, /href="#contact"/);
  assert.match(hero, /hh-button seller-reach-primary/, "keep CookieBanner’s desktop CTA visibility observer");
  // Carlos asked for a home-tour film here (2026-12-22). His photograph closes the page.
  assert.match(hero, /useHomeTour\(lang, "sv-hero-photo sv-hero-photo--film"\)/);
  assert.match(page, /<CarlosBand source="sellers_close" \/>/);
  assert.doesNotMatch(hero, /<LazyVideo|<video/);
  assert.match(hero, /href="#post-occupancy-video"/);
  assert.doesNotMatch(hero, /<HouseBotHero|role="tab"/);
  assert.match(page, /id="selling-system"><SellerSellingSystem/);
  assert.match(form, /"Not sure yet", "Under \$500K"/);
});

test("market data sorts figures by place and property type, never by who lives there", async () => {
  const [page, sections, model] = await Promise.all([
    readFile("src/pages/MarketDataPage.tsx", "utf8"),
    readFile("src/components/MarketDataSections.tsx", "utf8"),
    readFile("src/components/marketDataModel.ts", "utf8"),
  ]);
  const all = page + sections + model;
  assert.doesNotMatch(all, /famil(?:y|ies) communit|relocating|school|migration|wealth|Latin America|corridor/i);
  assert.doesNotMatch(all, /emerald|text-green|bg-green/);
  assert.equal(page.match(/<SellerIntakeForm/g)?.length, 1);
  assert.match(page, /sourcePage="market-data"/);
});

test("market data applies the association's supply bands and reports price changes in words", () => {
  assert.equal(marketCondition(5.9), "Seller’s market");
  assert.equal(marketCondition(6), "Balanced market");
  assert.equal(marketCondition(9), "Balanced market");
  assert.equal(marketCondition(9.1), "Buyer’s market");
  assert.equal(yearChange(0.083), "Up 8.3%");
  assert.equal(yearChange(-0.02), "Down 2.0%");
  assert.equal(yearChange(0), "No change");
  assert.equal(yearChange(null), "Not published");
  assert.equal(cityName("Miami (City)"), "Miami");
  assert.equal(cityName("Palm Beach (Town)"), "Town of Palm Beach", "the town must not read as the county");
  const lantana = CITY_RECORDS.find((record) => record.area === "Lantana" && record.reportType === "Single Family Homes");
  assert(lantana && !lantana.flagged && needsCare(lantana), "a city with 14 sales carries the caution even when the data is not marked");
  for (const area of Object.keys(CITY_GUIDES)) {
    assert(CITY_RECORDS.some((record) => record.area === area), `${area} has a seller page link but no figures`);
  }
});
