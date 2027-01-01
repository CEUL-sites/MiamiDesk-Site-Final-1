import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { shouldRenderMobileSticky } from "../src/components/mobileStickyModel";
import {
  nextHeroSellerStep,
  previousHeroSellerStep,
  validateHeroSellerStepOne,
} from "../src/components/heroSellerFormModel";
import * as heroSellerFormModel from "../src/components/heroSellerFormModel";
import { HOMEPAGE_FAQS, homepageFaqSchema } from "../src/components/HomepageFaq";
import { SELLER_FAQS } from "../src/components/FAQ";

const validStepOne = {
  propertyAddress: "15951 SW 41 St, Weston, FL",
  name: "Carlos Uzcategui",
  phone: "+1 954-865-6622",
};

assert.deepEqual(
  validateHeroSellerStepOne({ ...validStepOne, propertyAddress: "" }),
  { valid: false, firstInvalid: "propertyAddress" },
  "Step 1 must stop on a missing property address",
);
assert.deepEqual(
  validateHeroSellerStepOne({ ...validStepOne, name: " " }),
  { valid: false, firstInvalid: "name" },
  "Step 1 must stop on a missing full name",
);
assert.deepEqual(
  validateHeroSellerStepOne({ ...validStepOne, phone: "" }),
  { valid: false, firstInvalid: "phone" },
  "Step 1 must stop on a missing phone or WhatsApp number",
);
assert.deepEqual(validateHeroSellerStepOne(validStepOne), { valid: true });
assert.equal(nextHeroSellerStep(1, validStepOne), 2, "valid Step 1 advances without submitting");
assert.equal(
  nextHeroSellerStep(1, { ...validStepOne, phone: "" }),
  1,
  "invalid Step 1 remains visible",
);
assert.equal(previousHeroSellerStep(2), 1, "Back returns to Step 1 without clearing data");

const restoreManualAddressEntry = (
  heroSellerFormModel as unknown as {
    restoreManualAddressEntry?: (
      input: { disabled: boolean; placeholder: string; style: { backgroundImage: string } },
      placeholder: string,
    ) => void;
  }
).restoreManualAddressEntry;
assert.equal(
  typeof restoreManualAddressEntry,
  "function",
  "the hero form must expose a manual-address fallback when Google Places authentication fails",
);
const placesFailedInput = {
  disabled: true,
  placeholder: "Oops! Something went wrong.",
  style: { backgroundImage: "url(error-icon.svg)" },
};
restoreManualAddressEntry!(placesFailedInput, "Property address — South Florida or Spain");
assert.deepEqual(
  placesFailedInput,
  {
    disabled: false,
    placeholder: "Property address — South Florida or Spain",
    style: { backgroundImage: "" },
  },
  "the fallback must restore an editable, correctly labelled address field",
);

assert.equal(
  shouldRenderMobileSticky({ formVisible: false, consentPending: false, guardVisible: false }),
  true,
  "the seller CTA should remain available when no other bottom action is active",
);
assert.equal(
  shouldRenderMobileSticky({ formVisible: true, consentPending: false, guardVisible: false }),
  false,
  "the seller CTA should hide while the in-page form is visible",
);
assert.equal(
  shouldRenderMobileSticky({ formVisible: false, consentPending: true, guardVisible: false }),
  false,
  "the seller CTA should hide while the cookie choice occupies the bottom action area",
);
assert.equal(
  shouldRenderMobileSticky({ formVisible: false, consentPending: false, guardVisible: true }),
  false,
  "the seller CTA should hide while a guarded element (e.g. the review card) crosses the bottom action area",
);

const [
  home,
  hero,
  heroCopy,
  below,
  heroAnimation,
  form,
  approach,
  objectives,
  consultation,
  authority,
  execution,
  distribution,
  proof,
  about,
  contactPage,
  cookie,
  indexCss,
  mobileSticky,
  footer,
  figures,
] = await Promise.all([
  readFile("src/pages/HomePage.tsx", "utf8"),
  readFile("src/components/Hero.tsx", "utf8"),
  readFile("src/components/homeHeroCopy.ts", "utf8"),
  readFile("src/components/HomeBelowTicker.tsx", "utf8"),
  readFile("src/components/HeroPropertyAnimation.tsx", "utf8"),
  readFile("src/components/HeroSellerForm.tsx", "utf8"),
  readFile("src/components/HomepageListingApproach.tsx", "utf8"),
  readFile("src/components/HomepageObjectives.tsx", "utf8"),
  readFile("src/components/HomepageConsultation.tsx", "utf8"),
  readFile("src/components/SellerAuthorityStrip.tsx", "utf8"),
  readFile("src/components/SellerExecutionSystem.tsx", "utf8"),
  readFile("src/components/Distribution.tsx", "utf8"),
  readFile("src/components/Proof.tsx", "utf8"),
  readFile("src/components/AboutContact.tsx", "utf8"),
  readFile("src/pages/ContactPage.tsx", "utf8"),
  readFile("src/components/CookieBanner.tsx", "utf8"),
  readFile("src/index.css", "utf8"),
  readFile("src/components/MobileStickyCTA.tsx", "utf8"),
  readFile("src/components/Footer.tsx", "utf8"),
  readFile("src/data/figures.json", "utf8"),
]);

assert.match(heroCopy, /Sell with the reach of the world’s largest local REALTOR® association\./);
assert.match(heroCopy, /Association ranking per its April 2026 merger announcement/, "the ranking always carries its source");
assert.match(hero, /mode === "sell" && <span>\{t\.ranking\}/, "the ranking's source shows in the hero with the claim");
assert.match(heroCopy, /button: "Plan my sale"/);
assert.match(heroCopy, /field: "Your property address"/);
assert.match(heroCopy, /licensed since 2001/i);
assert.match(heroCopy, /label: "Florida office locations"/);
assert.match(heroCopy, /figures\.urgAgents\.value/, "the agent count comes from figures.json");
assert.match(hero, /<button type="submit">\{copy\.button\}/, "the primary CTA submits the address in one step");
assert.match(hero, /<HeroVideoBackdrop name=\{HERO_SCENE\[mode\]\}/, "the homepage hero keeps its background clip");
assert.match(hero, /trackContact\("whatsapp", "hero"\)/, "the hero direct line is tracked as a contact");
assert.doesNotMatch(hero, /inputEl\.value\s*=|Tilt3D|HeroPropertyAnimation|autoPlay|seller-hero-stats/);
assert.match(below, /<HomeFlagshipFilm \/>/);
assert.match(below, /aria-label="Miami and South Florida REALTORS® network figures"/, "the distribution figures stay visible, not folded away");
assert.match(below, /<summary>Ask Carlos’s AI assistant<\/summary>/);
assert.match(below, /Cooperating agents can discover eligible listings/);
assert.doesNotMatch(below, /agents work from (?:this MLS )?daily/);
assert.match(below, /Sources: Miami and South Florida REALTORS®/, "network figures carry a displayed source line");
assert.match(hero, /getElementById\("list-here"\)/, "the hero CTA hands the address to the consultation intake");
assert.match(consultation, /id="list-here"/, "the consultation section provides the stable list-here anchor");
assert.match(consultation, /<HeroSellerForm[\s\S]*compact[\s\S]*progressiveDesktop[\s\S]*consultation/);
assert.equal((hero.match(/<motion\.h1|<h1/g) ?? []).length, 1, "the homepage hero must render one H1");
assert.match(heroCopy, /United Realty Group/);
const heroFigures = JSON.parse(figures);
assert.equal(heroFigures.yearsLicensed.value, "25");
assert.equal(heroFigures.members.value, "93,000");
assert.equal(heroFigures.urgAgents.value, "3,500+");
assert.match(form, /compact = false/, "compact hero presentation must be opt-in");
assert.match(form, /Request Your Private Seller Strategy Review/);
assert.match(form, /WhatsApp Carlos/);
assert.match(heroAnimation, /\/media\/hero-property-network\.mp4/);
assert.match(heroAnimation, /\/images\/hero-property-network\.webp/);
assert.match(heroAnimation, /width="1280"/);
assert.match(heroAnimation, /height="720"/);
assert.match(heroAnimation, /Property → Miami agent network → coordinated buyer & investor introductions\./);
assert.match(heroAnimation, /prefers-reduced-motion: reduce/);
assert.match(heroAnimation, /connection\?\.saveData/);
assert.match(heroAnimation, /IntersectionObserver/);
assert.match(heroAnimation, /visibilitychange/);
assert.match(heroAnimation, /fetchPriority="high"/);
assert.match(authority, /REALTOR® · FL SL705771/);
assert.match(authority, /CLHMS Luxury Specialist/);
assert.match(authority, /Verified Realtor\.com® reviews/);
assert.match(execution, /What Our Team Does After the Listing Goes Live/);
for (const [label, copy] of [
  ["POSITION", "Price strategy, presentation, buyer profile, property narrative and launch timing."],
  ["ACTIVATE", "Identify and reach agents working with relevant buyers by location, property type and price range."],
  ["REPORT", "Provide structured updates on showing activity, online engagement, buyer-agent response and competing inventory."],
  ["ADJUST", "Recommend changes from market evidence, property response and competitive movement—not guesswork."],
]) {
  assert.match(execution, new RegExp(label));
  assert.match(execution, new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
}
assert.match(distribution, /The Listing System/);
assert.match(distribution, /PILLARS\.map/);
assert.match(distribution, /data-distribution-scene=/);
const distributionMetrics = await readFile("src/components/DistributionMetrics.tsx", "utf8");
assert.match(distributionMetrics, /Association members/);
assert.match(footer, /93,000 ASSOCIATION MEMBERS/);
assert.doesNotMatch(footer, /94,000\+ ASSOCIATION MEMBERS/);

assert.match(approach, /Position\. Distribute\. Activate\./);
assert.match(approach, /Why Our Listing Approach/);
assert.match(objectives, /Choose Your Property Objective/);
assert.match(objectives, /Sell in South Florida/);
assert.match(consultation, /Meet Carlos · Private Consultation/);

const sectionOrder = [
  "<Hero",
  '<ClosedSalesTicker period="month" />',
  "<HomeWhyAgents />",
  "<HomepageConsultation",
  "<HomeNetwork />",
  "<HomepageListingApproach />",
  "<Proof />",
  "<HomepageObjectives />",
  "<ListingsBrowser compact />",
  "<Footer />",
];
for (let index = 1; index < sectionOrder.length; index += 1) {
  assert.ok(
    home.indexOf(sectionOrder[index - 1]) < home.indexOf(sectionOrder[index]),
    `${sectionOrder[index - 1]} must render before ${sectionOrder[index]}`,
  );
}
assert.match(home, /<title>South Florida Listing Agent \| Carlos Uzcategui<\/title>/);
assert.match(
  home,
  /Request a private South Florida seller review with Carlos Uzcategui\. Get a local price range, estimated sale proceeds, and a plan for when to sell\./,
);
assert.match(form, /Private Property Strategy/);
assert.match(form, /Estrategia Privada de la Propiedad/);
assert.match(form, /Solicitar revisión privada de mi estrategia de venta/);
assert.equal(
  (form.match(/trackLead\("seller"/g) ?? []).length,
  1,
  "the seller form must retain exactly one final lead event",
);
for (const field of [
  "propertyAddress",
  "name",
  "phone",
  "email",
  "city",
  "timeline",
  "messagingConsent",
]) {
  assert.match(form, new RegExp(`name="${field}"`), `seller-hero must retain the ${field} field`);
}
assert.match(form, /onFocus=\{initPlaces\}/, "address suggestions load only on user focus");
assert.match(form, /restoreManualAddressEntry/, "manual address entry survives Places failure");
assert.doesNotMatch(form, /mapUrl/, "the compact form must not load a map preview");
const buyerForm = await readFile(new URL("../src/components/forms/BuyerMandateForm.tsx", import.meta.url), "utf8");
assert.match(buyerForm, /name="phone"/);
assert.match(buyerForm, /type="tel"/);
assert.match(buyerForm, /phone: form\.phone/);
assert.match(buyerForm, /Phone \/ WhatsApp \*/);
assert.match(about, /Your strategy is personal\. The infrastructure behind it is institutional\./);
assert.match(about, /urg-weston-office\.webp/);
assert.match(about, /urg-logo-original\.webp/);
assert.match(about, /brightness-0 invert/);
assert.match(form, /submitWithBackup\(/, "seller hero must send the backup independently of the Netlify Forms POST");
assert.doesNotMatch(
  form,
  /\/\.netlify\/functions\/lead-acknowledgment/,
  "seller hero uses personal follow-up instead of automated lead-acknowledgment",
);
assert.match(form, /status === "success"/);
assert.match(cookie, /cookie-consent-dialog/);
assert.match(indexCss, /@media \(min-width: 48rem\)[\s\S]*\.cookie-consent-dialog[\s\S]*left: 1\.5rem;[\s\S]*right: auto;/);
assert.match(proof, /id="client-reviews"/);
assert.doesNotMatch(about, /founded in 2002|in-house title|Est\. 2002/i);
assert.match(about, /3,500\+ agents and \{URG_FLORIDA_OFFICE_COUNT\} Florida office locations/);
assert.match(about, /URG_FLORIDA_OFFICE_NAMES\.map/);
assert.match(about, /View the Florida office network/);
assert.match(about, /showForm = true/);
assert.match(about, /\{showForm && \(/, "AboutContact must support a reusable no-form profile mode");
assert.equal(
  (contactPage.match(/<LeadForm/g) ?? []).length,
  1,
  "ContactPage must render exactly one desk-aware LeadForm",
);
assert.match(
  contactPage,
  /<AboutContact showForm=\{false\}/,
  "ContactPage must use the Carlos profile without adding another form",
);
assert.match(
  contactPage,
  /id="listing-request"/,
  "the contact page's only form must expose the sticky-CTA suppression target",
);
assert.match(
  mobileSticky,
  /getElementById\("list-here"\)\s*\?\?\s*document\.getElementById\("listing-request"\)\s*\?\?\s*document\.getElementById\("contact"\)/,
  "the visible lead form must take priority over a lower profile/contact section",
);
assert.doesNotMatch(home, /<meta name="keywords"/, "homepage metadata must not contain a keyword-stuffed tag");
assert.match(home, /twitter:title" content="South Florida Listing Agent \| Carlos Uzcategui"/);
assert.match(home, /og:title" content="South Florida Listing Agent \| Carlos Uzcategui"/);
assert.match(
  mobileSticky,
  /querySelectorAll\("\[data-sticky-cta-guard\]"\)/,
  "the seller CTA must observe guarded elements so it never covers them",
);
assert.match(
  mobileSticky,
  /rootMargin: `-\$\{topInset\}px/,
  "the guard band must be sized in pixels from the pill's footprint — a viewport-percentage band is shallower than the pill on short landscape screens",
);
assert.doesNotMatch(
  mobileSticky,
  /rootMargin: "-\d+%/,
  "the guard band must not be expressed as a viewport percentage",
);

// Homepage FAQ: the questions answer engines quote about the agent. The schema
// must be built from the visible array, must not repeat /sell's questions, and
// every answer that quotes a figure must carry its source inline.
{
  const homeSource = await readFile("src/pages/HomePage.tsx", "utf8");
  assert.match(homeSource, /<HomepageFaq \/>/, "HomePage must render the homepage FAQ");
  assert.equal(homepageFaqSchema.mainEntity.length, HOMEPAGE_FAQS.length, "FAQPage schema must mirror the visible FAQ");
  homepageFaqSchema.mainEntity.forEach((entry, i) => {
    assert.equal(entry.name, HOMEPAGE_FAQS[i].q);
    assert.equal(entry.acceptedAnswer.text, HOMEPAGE_FAQS[i].a);
  });
  const sellQuestions = new Set(SELLER_FAQS.map((f) => f.q));
  for (const { q, a } of HOMEPAGE_FAQS) {
    assert.ok(!sellQuestions.has(q), `Homepage FAQ duplicates a /sell question: ${q}`);
    assert.doesNotMatch(a, /\$\s?69|69 ?billion|!|\bbest\b|\bbroker\b|within 24 hours|same day/i, `Homepage FAQ answer breaks a compliance rule: ${q}`);
    if (/\d{2,}/.test(a.replace(/SL705771|2001|2026|2025|\d{3}[- ]\d{3}[- ]\d{4}|15951|33331|#700|41 St|41st St|Suite 700/g, ""))) {
      assert.match(a, /\(sources?: /, `Homepage FAQ answer quotes a figure without a source: ${q}`);
    }
  }
}

// Homepage films: the holiday film leads only in season, and every file a visitor can open exists.
{
  const { HOME_FILMS, heroFilmFor } = await import("../src/components/homeFilms");
  const { HOME_COPY } = await import("../src/components/homeHeroCopy");
  assert.equal(heroFilmFor(new Date(2026, 11, 24)), "thanks", "The thank-you film leads the hero in the holidays");
  assert.equal(heroFilmFor(new Date(2026, 11, 30, 23, 59)), "thanks", "The thank-you film leads until December 31");
  assert.equal(heroFilmFor(new Date(2026, 11, 31)), "newYear", "The countdown takes over on December 31, 2026");
  assert.equal(heroFilmFor(new Date(2027, 0, 6, 23, 59)), "newYear", "The countdown stays through January 6, 2027");
  assert.equal(heroFilmFor(new Date(2027, 0, 7)), "door", "The countdown leaves by itself on January 7");
  assert.notEqual(heroFilmFor(new Date(2027, 11, 31)), "newYear", "The 2027 countdown never returns the next year");
  assert.equal(heroFilmFor(new Date(2027, 0, 15)), "door", "The year-round film leads the hero after January 6");
  for (const film of Object.values(HOME_FILMS)) {
    for (const file of [film.src, film.teaser, film.poster, film.captions.en, film.captions.es]) {
      assert.ok((await readFile(`public${file.split("?")[0]}`)).length > 0, `Missing homepage film file: ${file}`);
    }
  }
  for (const { modes } of Object.values(HOME_COPY)) {
    for (const { title, accent } of Object.values(modes)) assert.ok(title.endsWith(accent), `Gold words must close the headline: ${title}`);
  }
  for (const page of ["src/pages/SellSouthFloridaPage.tsx", "src/pages/es/EsVenderPage.tsx"]) {
    assert.match(await readFile(page, "utf8"), /<NextMoveFilms/, `${page} must show the next-move films`);
  }
  for (const page of ["src/pages/HomePage.tsx", "src/pages/es/EsHomePage.tsx"]) {
    assert.match(await readFile(page, "utf8"), /<TwoSides/, `${page} must show the two-sides section`);
  }
}

console.log("homepage conversion contract verified");
