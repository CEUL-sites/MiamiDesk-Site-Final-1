// verify:housebot — House Bot copy, compliance and behaviour model.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  BUBBLE_COPY,
  HOUSEBOT_ASSETS,
  MAX_TIPS_PER_PAGE,
  TIP_COPY,
  TIP_LABEL,
  shouldAnimate2D,
  tipTargetsFor,
  travelLift,
  COMPLIANCE_FOOTER,
  UI_COPY,
  bubbleLine,
  canLookAgain,
  clipForLook,
  isDockSuppressedRoute,
  langForPath,
  lookDirectionFor,
  shouldRender3D,
} from "../src/components/housebot/houseBotModel.ts";

// Compliance footer is verbatim (CLAUDE.md rule 7).
assert.equal(COMPLIANCE_FOOTER, "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.");

const allCopy = [
  ...Object.values(BUBBLE_COPY.en),
  ...Object.values(BUBBLE_COPY.es),
  ...Object.values(UI_COPY.en),
  ...Object.values(UI_COPY.es),
  ...Object.values(TIP_COPY.en),
  ...Object.values(TIP_COPY.es),
  ...Object.values(TIP_LABEL),
] as string[];
const banned = /\b(dream|passionate|best|stunning|amazing|world-class|excited)\b|rare gem|!|\$69|69 billion|#1|largest|within 24|same day|guarantee|broker\b|Realtor\(R\)/i;
for (const line of allCopy) assert.ok(!banned.test(line), `banned wording in: ${line}`);
// No statistics in bubbles (rule 9 would require a displayed source).
for (const line of [...Object.values(BUBBLE_COPY.en), ...Object.values(BUBBLE_COPY.es)] as string[]) {
  assert.ok(!/\d/.test(line), `bubble line carries a figure without a displayed source: ${line}`);
}
// Every EN hero has a line; ES exists for every ES hero we mount.
for (const v of ["home", "sellers", "buyers", "globalDesk", "agents", "markets", "contact"] as const) assert.ok(bubbleLine(v, "en"));
for (const v of ["home", "sellers", "buyers", "globalDesk", "agents"] as const) assert.ok(bubbleLine(v, "es"));
assert.equal(UI_COPY.en.openLabel, "Open the Miami Desk AI assistant");

// Routing.
assert.equal(langForPath("/es/vender/"), "es");
assert.equal(langForPath("/sell-weston"), "en");
assert.ok(isDockSuppressedRoute("/thanks/seller"));
assert.ok(!isDockSuppressedRoute("/"));

// Rendering gate: poster unless desktop + motion + real browser + WebGL.
const ok = { desktop: true, reducedMotion: false, automated: false, webgl: true };
assert.ok(shouldRender3D(ok));
assert.ok(!shouldRender3D({ ...ok, desktop: false }));
assert.ok(!shouldRender3D({ ...ok, reducedMotion: true }));
assert.ok(!shouldRender3D({ ...ok, automated: true }));
assert.ok(!shouldRender3D({ ...ok, webgl: false }));

// Section guide: bounded, never a numeric claim, targets exist per route.
assert.ok(MAX_TIPS_PER_PAGE <= 3, "the guide must not nag");
for (const line of [...Object.values(TIP_COPY.en), ...Object.values(TIP_COPY.es)]) assert.ok(!/\d/.test(line), `tip carries a figure: ${line}`);
assert.ok(tipTargetsFor("/").length >= 3);
assert.deepEqual(tipTargetsFor("/thanks/seller"), []);
// Phones aim below the headline; desktop level with it; never under the header.
assert.equal(travelLift(700, 100, 844, 72, true), 700 - 124);
assert.equal(travelLift(700, 100, 844, 72, false), 700 - Math.min(844 - 72 - 200, 100 + Math.round(844 * 0.4)));
assert.equal(travelLift(700, -500, 844, 72, true), 700 - 88);
// Phones animate with the rendered image; reduced motion and prerender stay still.
assert.ok(shouldAnimate2D({ desktop: false, reducedMotion: false, automated: false, webgl: true }));
assert.ok(!shouldAnimate2D({ desktop: false, reducedMotion: true, automated: false, webgl: true }));
assert.ok(!shouldAnimate2D({ desktop: false, reducedMotion: false, automated: true, webgl: true }));
assert.ok(!shouldAnimate2D({ desktop: true, reducedMotion: false, automated: false, webgl: true }));
const css = readFileSync("src/index.css", "utf8");
assert.match(css, /prefers-reduced-motion: reduce\)\s*\{\s*\.housebot-float, \.housebot-pop, \.housebot-tip-in \{ animation: none; \}/);

// Look gesture: far-left/right only, throttled to once per 4s.
assert.equal(lookDirectionFor(100, 800, 900), "left");
assert.equal(lookDirectionFor(1400, 800, 900), "right");
assert.equal(lookDirectionFor(850, 800, 900), null);
assert.ok(canLookAgain(1000, null));
assert.ok(!canLookAgain(4999, 1000));
assert.ok(canLookAgain(5000, 1000));
assert.equal(clipForLook("left"), "Look_Left");

// Source guards: one chat system, lazy three.js, capped DPR, no CDN HDR.
const stage = readFileSync("src/components/housebot/HouseBotStage.tsx", "utf8");
assert.match(stage, /lazy\(\(\) => import\("\.\/HouseBotCanvas"\)\)/);
const canvas = readFileSync("src/components/housebot/HouseBotCanvas.tsx", "utf8");
assert.match(canvas, /dpr=\{\[1, DPR_CAP\]\}/);
assert.ok(!/preset=/.test(canvas), "Environment presets fetch HDRs from a third-party CDN");
const dialog = readFileSync("src/components/housebot/MiamiDeskChatDialog.tsx", "utf8");
assert.match(dialog, /import\("\.\.\/IntelligenceDesk"\)/);
assert.ok(!/fetch\(/.test(dialog), "dialog must reuse AiPanel, not call ai-desk itself");
for (const f of ["src/pages/HomePage.tsx", "src/main.tsx"]) {
  assert.ok(!/from ["'](three|@react-three)/.test(readFileSync(f, "utf8")), `${f} must not import three.js eagerly`);
}

const model = readFileSync(`public${HOUSEBOT_ASSETS.glb}`);
assert.equal(model.toString("ascii", 0, 4), "glTF");
const modelData = JSON.parse(model.toString("utf8", 20, 20 + model.readUInt32LE(12)));
for (const name of ["WoodArm_Left", "WoodArm_Right", "WoodLeg_Left", "WoodLeg_Right"]) {
  const part = modelData.nodes.findIndex((node: { name?: string }) => node.name === name);
  assert.ok(part >= 0);
  assert.ok(modelData.nodes.find((node: { name?: string }) => node.name === "HouseBot_Root").children.includes(part));
}
const wavePart = modelData.nodes.findIndex((node: { name?: string }) => node.name === "WoodArm_Right");
const greet = modelData.animations.find((clip: { name: string }) => clip.name === "Greet");
assert.ok(greet.channels.some((channel: { target: { node: number; path: string } }) =>
  channel.target.node === wavePart && channel.target.path === "rotation"
));
for (const asset of [HOUSEBOT_ASSETS.idle2D, HOUSEBOT_ASSETS.greet2D]) {
  const webp = readFileSync(`public${asset}`);
  assert.equal(webp.toString("ascii", 8, 12), "WEBP");
  assert.ok(webp.includes(Buffer.from("ANIM")), "mobile variant is animated");
}
assert.match(dialog, /src=\{HOUSEBOT_ASSETS.poster\}/, "chat header uses the shared character");
// Miami Desk chat: guided buttons and copy follow the same rules.
{
  const { CHAT_COPY, START_OPTIONS, followUpChips, interestForVisitor } = await import("../src/components/housebot/miamiDeskChatCopy.ts");
  const { parseAssistantMessage, stripItalics } = await import("../src/components/housebot/chatMessageModel.ts");
  const chatLines: string[] = [];
  for (const lang of ["en", "es"] as const) {
    for (const v of Object.values(CHAT_COPY[lang])) if (typeof v === "string") chatLines.push(v);
    for (const o of START_OPTIONS[lang]) chatLines.push(o.label, o.message);
    for (const vt of ["south_florida_seller", "south_florida_buyer", "investor", "agent_referral_partner", "unknown"]) {
      const chips = followUpChips(lang, vt);
      assert.ok(chips.some((c) => c.kind === "lead"), `every chip set offers a path to Carlos (${lang}/${vt})`);
      for (const c of chips) chatLines.push(c.label, c.kind === "ask" ? c.message : "");
    }
  }
  for (const line of chatLines) assert.ok(!banned.test(line), `banned wording in chat copy: ${line}`);
  assert.equal(START_OPTIONS.en.length, START_OPTIONS.es.length);
  assert.equal(interestForVisitor("south_florida_seller"), "selling");
  assert.equal(interestForVisitor(null), "other");
  // Model disclaimers render as fine print; stray *italics* never show asterisks.
  const blocks = parseAssistantMessage("Answer.\n\n*MLS information is deemed reliable but not guaranteed.*");
  assert.equal(blocks[1].type, "note");
  assert.equal(stripItalics("a *b* **c**"), "a b **c**");
}

console.log("verify:housebot ✓ copy, compliance footer, render gate, look throttle, lazy-load guards");
