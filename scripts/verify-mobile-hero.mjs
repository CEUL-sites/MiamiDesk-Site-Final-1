import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [form, hero, animation, figures] = await Promise.all([
  readFile("src/components/HeroSellerForm.tsx", "utf8"),
  readFile("src/components/Hero.tsx", "utf8"),
  readFile("src/components/HeroPropertyAnimation.tsx", "utf8"),
  readFile("src/data/figures.json", "utf8"),
]);

assert.match(form, /onFocus=\{initPlaces\}/, "address suggestions are requested on user focus");
assert.match(form, /restoreManualAddressEntry/, "the address remains editable after API failure");

assert.match(
  animation,
  /src=\{POSTER_SRC\}/,
  "the preserved property-animation component must retain its approved poster",
);
assert.match(
  animation,
  /fetchPriority="high"/,
  "the preserved property-animation poster must remain prioritized",
);
assert.match(hero, /Start with your property address/);
assert.match(hero, /See your price range, net proceeds, and move plan <em>before you list\.<\/em>/);
assert.match(hero, /Start My Seller Review/);
assert.doesNotMatch(hero, /<HomeHeroMotion \/>/);
assert.match(hero, /aria-label="Miami and South Florida REALTORS® network figures"/, "the distribution figures stay visible in the hero, not folded away");
assert.doesNotMatch(hero, /<summary>Listing network and reach<\/summary>/);
assert.match(hero, /<summary>Ask the Miami Desk AI assistant<\/summary>/);
assert.doesNotMatch(hero, /seller-hero-stats/);
assert.match(hero, /<SampleSellerReviewCard[\s\S]*?lang="en"/);
assert.ok(hero.indexOf("Start My Seller Review") < hero.indexOf('aria-label="Miami and South Florida REALTORS® network figures"'));
assert.match(hero, /<button type="submit">Start My Seller Review/, "the primary CTA submits the address in one step");
assert.match(hero, /trackContact\("whatsapp", "hero"\)/, "the hero direct line is tracked as a contact");
assert.doesNotMatch(hero, /Tilt3D/);
assert.match(hero, /Licensed Since 2001/i);
assert.match(hero, /Cooperating agents can discover eligible listings/);
assert.doesNotMatch(hero, /agents work from (?:this MLS )?daily/);
assert.match(hero, /Sources: Miami and South Florida REALTORS®/, "hero figures carry a displayed source line");
assert.doesNotMatch(hero, /HeroPropertyAnimation/);
assert.doesNotMatch(hero, /autoPlay/, "motion stays isolated in the homepage media component");
assert.match(hero, /<HomeFlagshipFilm \/>/);
assert.equal((hero.match(/<motion\.h1|<h1/g) ?? []).length, 1, "the hero must render one H1");
assert.match(hero, /getElementById\("list-here"\)/, "the primary hero cta hands the address to the private consultation intake");
assert.match(hero, /United Realty Group/);
assert.doesNotMatch(hero, /urgOfficeNetwork|Florida Office Locations/);
const heroFigures = JSON.parse(figures);
assert.equal(heroFigures.yearsLicensed.value, "25");
assert.equal(heroFigures.members.value, "93,000");
assert.equal(heroFigures.urgAgents.value, "3,500+");
assert.match(form, /compact = false/);
assert.match(form, /Request Your Private Seller Strategy Review/);
assert.match(form, /WhatsApp Carlos/);
assert.match(animation, /width="1280"/);
assert.match(animation, /height="720"/);
assert.match(animation, /Property → Miami agent network → coordinated buyer & investor introductions\./);
assert.match(animation, /src=\{shouldLoadVideo \? VIDEO_SRC : undefined\}/);
assert.match(animation, /muted/);
assert.match(animation, /playsInline/);
assert.match(animation, /loop/);
assert.match(animation, /size-11/);
assert.match(animation, /role="note"/);
assert.match(animation, /aria-describedby=\{captionId\}/);

const film = await readFile("src/components/HomeFlagshipFilm.tsx", "utf8");
assert.doesNotMatch(film, /autoPlay|<dialog/);
assert.match(film, /preload="none"/, "inline film does not preload the video stream");
assert.ok(hero.indexOf('className="hp-seller-address"') < hero.indexOf("<HomeFlagshipFilm />"), "address intake stays above collapsed film");
assert.ok(hero.indexOf("<SampleSellerReviewCard") < hero.indexOf("<HomeFlagshipFilm />"), "sample seller review stays above collapsed film");
assert.match(film, /kind="captions"/);
assert.match(film, /<img className="hp-flagship-house" src=\{HOUSEBOT_ASSETS.poster\} alt=""/);
const heroCss = await readFile("src/components/homepage-seller-hero.css", "utf8");
assert.match(heroCss, /prefers-reduced-motion: no-preference[\s\S]*animation: hp-flagship-house-greet/);
assert.match(film, /openMiamiDeskChat\(\)/, "film chat button opens the existing Miami Desk");
console.log("Mobile hero regression checks passed.");
