import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [form, hero, heroCopy, below, animation, figures] = await Promise.all([
  readFile("src/components/HeroSellerForm.tsx", "utf8"),
  readFile("src/components/Hero.tsx", "utf8"),
  readFile("src/components/homeHeroCopy.ts", "utf8"),
  readFile("src/components/HomeBelowTicker.tsx", "utf8"),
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
assert.match(below, /<summary>Ask the Miami Desk AI assistant<\/summary>/);
assert.match(below, /Cooperating agents can discover eligible listings/);
assert.doesNotMatch(below, /agents work from (?:this MLS )?daily/);
assert.match(below, /Sources: Miami and South Florida REALTORS®/, "network figures carry a displayed source line");
assert.equal((hero.match(/<motion\.h1|<h1/g) ?? []).length, 1, "the hero must render one H1");
assert.match(hero, /getElementById\("list-here"\)/, "the primary hero cta hands the address to the private consultation intake");
assert.match(heroCopy, /United Realty Group/);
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
const home = await readFile("src/pages/HomePage.tsx", "utf8");
assert.ok(home.indexOf("<Hero ") < home.indexOf("<HomeNetwork />"), "address entry appears above the inline film");
assert.match(film, /kind="captions"/);
assert.match(film, /<img className="hp-flagship-house" src=\{HOUSEBOT_ASSETS.poster\} alt=""/);
const heroCss = await readFile("src/components/homepage-seller-hero.css", "utf8");
assert.match(heroCss, /prefers-reduced-motion: no-preference[\s\S]*animation: hp-flagship-house-greet/);
assert.match(film, /openMiamiDeskChat\(\)/, "film chat button opens the existing Miami Desk");
console.log("Mobile hero regression checks passed.");
