import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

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
  assert.match(page, /<ReferralIntakeForm \/>/);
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
  assert.match(page, /Featured Briefing/);
  assert.match(page, /id="journal-list-breadcrumb"/);
  assert.match(page, /Complete Publication Index/);
});

test("contact page surfaces direct advisory channels in top fold, renders FaqAccordion with FAQPage and BreadcrumbList schema, and reserves mobile sticky CTA space", async () => {
  const page = await readFile("src/pages/ContactPage.tsx", "utf8");
  assert.match(page, /pb-28 lg:pb-0/);
  assert.match(page, /Direct Advisory Channels/);
  assert.match(page, /<FaqAccordion faqs=\{CONTACT_FAQS\}/);
  assert.match(page, /id="contact-faq"/);
  assert.match(page, /id="contact-breadcrumb"/);
  assert.match(page, /<AboutContact showForm=\{false\} compact \/>/);
});

test("about page structures four advisory disciplines, renders FaqAccordion with FAQPage and BreadcrumbList schema, and reserves mobile sticky CTA space", async () => {
  const page = await readFile("src/pages/AboutPage.tsx", "utf8");
  assert.match(page, /pb-28 lg:pb-0/);
  assert.match(page, /Direct Principal Advisory Across Four Corridors/);
  assert.match(page, /<FaqAccordion faqs=\{ABOUT_FAQS\}/);
  assert.match(page, /id="about-person"/);
  assert.match(page, /id="about-faq"/);
  assert.match(page, /id="about-breadcrumb"/);
  assert.match(page, /<AboutContact[\s\S]*showForm=\{false\}[\s\S]*compact/);
});

test("phase 11 mounts primary Bridge IDX browser on Home and Buyers, interactive ReviewModal/ReviewMarquee, and GILMAR Spain Desk across Global Desk, Agents, and Buyers", async () => {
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
  assert.match(reviews, /<ReviewMarquee/);
  assert.match(reviews, /<ReviewModal/);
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
  assert.match(hero, /seller-entry__primary seller-reach-primary/, "keep CookieBanner’s desktop CTA visibility observer");
  assert.match(hero, /carlos-headshot-320\.webp/);
  assert.match(hero, /<LazyVideo src=\{media.src\} poster=\{media.poster\} idle/);
  assert.match(hero, /prefers-reduced-motion/);
  assert.match(hero, /Pause background video/);
  assert.match(hero, /href="#post-occupancy-video"/);
  assert.doesNotMatch(hero, /<HouseBotHero|role="tab"/);
  assert.match(page, /id="selling-system"><SellerSellingSystem/);
  assert.match(form, /"Not sure yet", "Under \$500K"/);
});

test("buyers page offers a private REO search without publishing listing data", async () => {
  const page = await readFile("src/pages/BuyersPage.tsx", "utf8");
  assert.match(page, /id="foreclosure-search"/);
  assert.match(page, /Short Sales and Foreclosure Resource \(SFR®\)/);
  assert.match(page, /REO_SEARCH_URL\.searchParams\.set/);
  assert.match(page, /bank-owned single-family homes listed at \$1 million or more in Broward or Miami-Dade/);
  assert.match(page, /type: "buyer_reo_search"/);
  assert.doesNotMatch(page, /portal\.onehome\.com|A12016819/);
  assert.ok(page.indexOf('id="foreclosure-search"') < page.indexOf("<ListingsBrowser"));
});
