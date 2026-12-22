// verify:housebot — the House Bot figure lives only in the older GILMAR page
// file, which no route uses; every live page shows Carlos's AI assistant with his photograph.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  BUBBLE_COPY,
  HOUSEBOT_ASSETS,
  shouldAnimate2D,
  COMPLIANCE_FOOTER,
  UI_COPY,
  canLookAgain,
  clipForLook,
  lookDirectionFor,
  shouldRender3D,
} from "../src/components/housebot/houseBotModel.ts";

// Compliance footer is verbatim (CLAUDE.md rule 7).
assert.equal(COMPLIANCE_FOOTER, "Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.");

const allCopy = [
  ...Object.values(BUBBLE_COPY),
  ...Object.values(UI_COPY.en),
  ...Object.values(UI_COPY.es),
] as string[];
const banned = /\b(dream|passionate|best|stunning|amazing|world-class|excited)\b|rare gem|!|\$69|69 billion|#1|largest|within 24|same day|guarantee|broker\b|Realtor\(R\)/i;
for (const line of allCopy) assert.ok(!banned.test(line), `banned wording in: ${line}`);
// No statistics in bubbles (rule 9 would require a displayed source).
for (const line of Object.values(BUBBLE_COPY)) {
  assert.ok(!/\d/.test(line), `bubble line carries a figure without a displayed source: ${line}`);
}
assert.equal(UI_COPY.en.openLabel, "Open the Miami Desk AI assistant");

// Rendering gate: poster unless desktop + motion + real browser + WebGL.
const ok = { desktop: true, reducedMotion: false, automated: false, webgl: true };
assert.ok(shouldRender3D(ok));
assert.ok(!shouldRender3D({ ...ok, desktop: false }));
assert.ok(!shouldRender3D({ ...ok, reducedMotion: true }));
assert.ok(!shouldRender3D({ ...ok, automated: true }));
assert.ok(!shouldRender3D({ ...ok, webgl: false }));

// Phones animate with the rendered image; reduced motion and prerender stay still.
assert.ok(shouldAnimate2D({ desktop: false, reducedMotion: false, automated: false, webgl: true }));
assert.ok(!shouldAnimate2D({ desktop: false, reducedMotion: true, automated: false, webgl: true }));
assert.ok(!shouldAnimate2D({ desktop: false, reducedMotion: false, automated: true, webgl: true }));
assert.ok(!shouldAnimate2D({ desktop: true, reducedMotion: false, automated: false, webgl: true }));
const css = readFileSync("src/index.css", "utf8");
assert.match(css, /prefers-reduced-motion: reduce\)\s*\{\s*\.housebot-float \{ animation: none; \}/);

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

// One chat window, opened from everywhere. Carlos's own photograph, resized and
// cropped only, replaces the figure on every live page.
const read = (f: string) => readFileSync(f, "utf8");
const dialog = read("src/components/assistant/AssistantDialog.tsx");
assert.match(dialog, /import\("\.\/AssistantPanel"\)/, "the conversation loads only when the window opens");
assert.ok(!/fetch\(/.test(dialog), "the window must reuse AssistantPanel, not call ai-desk itself");
assert.match(dialog, /e\.key === "Escape"/);
assert.match(dialog, /aria-modal=\{sheet\}/);
assert.match(dialog, /t\.disclosure\} \{COMPLIANCE_FOOTER\}/, "AI disclosure and compliance line stay in the window");
const main = read("src/main.tsx");
assert.match(main, /<AssistantLauncher\/>/);
assert.match(main, /<AssistantDialog \/>/);
const identity = read("src/components/assistant/assistantIdentity.ts");
const photo = identity.match(/ASSISTANT_PHOTO = "([^"]+)"/)?.[1];
assert.ok(photo?.startsWith("/images/ceul-headshot"), "the assistant shows Carlos's own headshot");
const photoFile = readFileSync(`public${photo}`);
assert.equal(photoFile.toString("ascii", 8, 12), "WEBP");
assert.ok(photoFile.length < 20_000, "the photograph loads on every page and must stay small");
for (const f of ["AssistantLauncher", "AssistantDialog", "AssistantCard", "AssistantPanel"]) {
  assert.ok(!/HOUSEBOT_ASSETS|HouseBotStage/.test(read(`src/components/assistant/${f}.tsx`)), `${f} must not draw the house figure`);
}
assert.match(read("src/components/housebot/HouseBotHero.tsx"), /props\.variant === "globalDesk" \? <HouseFigure/);
const assistantCss = read("src/components/assistant/assistant.css");
assert.match(assistantCss, /prefers-reduced-motion: reduce\) \{\s*\.ca-spin \{ animation: none; \}/);
assert.match(assistantCss, /\.ca-launcher\[data-resting\], \.ca-launcher:focus-within/, "the launcher shows only on free space, and always for keyboard users");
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
// Model replies: disclaimers render as fine print; stray *italics* never show
// asterisks. The assistant's own copy is checked in tests/assistant-registration.test.ts.
{
  const { parseAssistantMessage, stripItalics } = await import("../src/components/assistant/chatMessageModel.ts");
  const blocks = parseAssistantMessage("Answer.\n\n*MLS information is deemed reliable but not guaranteed.*");
  assert.equal(blocks[1].type, "note");
  assert.equal(stripItalics("a *b* **c**"), "a b **c**");
}

console.log("verify:housebot ✓ copy, compliance footer, headshot assistant, render gate, lazy-load guards");
