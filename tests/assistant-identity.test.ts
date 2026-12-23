// Carlos's rule: the assistant carries his photograph, so visitors must see, in
// plain words, that they are talking with his AI assistant and not with him.
// These tests draw every place that shows the photograph and read what a sighted
// visitor reads. Words kept for screen readers do not count.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { after } from "node:test";
import { buildSync } from "esbuild";
import { ASSISTANT_PHOTO, CARD, IDENTITY } from "../src/components/assistant/assistantIdentity";
import { COPY } from "../src/components/assistant/assistantCopy";
import { guardAiDeskResponse } from "../netlify/functions/_shared/aiDeskResponseGuardrails";

const temporary = mkdtempSync(join(tmpdir(), "assistant-identity-"));
after(() => rmSync(temporary, { recursive: true, force: true }));

// The window restores a conversation from the browser's session storage.
const page = { storage: new Map<string, string>() };
Object.defineProperty(globalThis, "sessionStorage", {
  configurable: true,
  value: { getItem: (k: string) => page.storage.get(k) ?? null, setItem() {}, removeItem() {} },
});
const bundle = buildSync({
  stdin: {
    contents: `
      import React from "react";
      import { renderToStaticMarkup } from "react-dom/server";
      import { MemoryRouter } from "react-router-dom";
      import { AssistantCard } from "./src/components/assistant/AssistantCard";
      import { AssistantHeader } from "./src/components/assistant/AssistantDialog";
      import { AssistantLauncherButton } from "./src/components/assistant/AssistantLauncher";
      import { AssistantPanel } from "./src/components/assistant/AssistantPanel";
      import { AssistantTurn } from "./src/components/assistant/AssistantTurn";
      import { HomeFlagshipFilm } from "./src/components/HomeFlagshipFilm";
      const html = (node) => renderToStaticMarkup(<MemoryRouter>{node}</MemoryRouter>);
      export const draw = {
        launcher: (lang) => html(<AssistantLauncherButton lang={lang} onOpen={() => {}} />),
        header: (lang) => html(<AssistantHeader lang={lang} onClose={() => {}} />),
        panel: (lang) => html(<AssistantPanel lang={lang} pagePath="/" />),
        reply: (lang) => html(<AssistantTurn lang={lang}><p>Text of the reply.</p></AssistantTurn>),
        card: (lang) => html(<AssistantCard lang={lang} location="test" />),
        film: () => html(<HomeFlagshipFilm />),
      };`,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  bundle: true,
  platform: "node",
  format: "cjs",
  jsx: "automatic",
  write: false,
  logLevel: "silent",
  define: { "import.meta.env": "{}" },
  loader: { ".css": "empty" },
});
const compiled = join(temporary, "assistant.cjs");
writeFileSync(compiled, bundle.outputFiles[0].contents);
const { draw } = createRequire(import.meta.url)(compiled) as { draw: Record<string, (lang: string) => string> };

const NAME = { en: "Carlos’s AI assistant", es: "Asistente de IA de Carlos" } as const;
const LANGS = ["en", "es"] as const;
const count = (text: string, part: string) => text.split(part).length - 1;

/** What a sighted visitor reads: no attributes, nothing hidden or kept for screen readers. */
function seen(html: string): string {
  return html
    .replace(/<(\w+)[^>]*(?:class="[^"]*\b(?:sr-only|hidden|invisible)\b[^"]*"|\shidden(?:=""|[\s>]))[^>]*>.*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, " ");
}

function assertNamed(html: string, lang: keyof typeof NAME, where: string, photos = 1) {
  const drawn = (html.match(/<img[^>]*>/g) ?? []).filter((img) => img.includes(ASSISTANT_PHOTO)).length;
  assert.equal(drawn, photos, `${where}: photographs`);
  assert.ok(count(seen(html), NAME[lang]) >= photos, `${where} (${lang}) must show “${NAME[lang]}” beside each photograph. It shows: ${seen(html)}`);
}

test("the check itself does not count words kept for screen readers", () => {
  assert.doesNotMatch(seen(`<div><span class="sr-only">${NAME.en}: </span><p>Hello</p></div>`), /AI assistant/);
  assert.doesNotMatch(seen(`<button aria-label="${NAME.en}"><img alt="${NAME.en}"></button>`), /AI assistant/);
  assert.match(seen(`<p class="ca-by">${NAME.en}</p>`), /AI assistant/);
});

for (const lang of LANGS) {
  test(`the photograph always has the AI assistant's name beside it (${lang})`, () => {
    page.storage.clear();
    assertNamed(draw.launcher(lang), lang, "closed button");
    assertNamed(draw.header(lang), lang, "window header");
    assertNamed(draw.reply(lang), lang, "a reply");
    assertNamed(draw.card(lang), lang, "page card");
    assertNamed(draw.panel(lang), lang, "first message");
    assert.ok(seen(draw.header(lang)).includes(IDENTITY[lang].subtitle), "the header says it is not Carlos in person");
    assert.ok(seen(draw.panel(lang)).includes(COPY[lang].opening), "the first message says it is an automated tool");
  });

  test(`every reply in a conversation is named, not only the first (${lang})`, () => {
    page.storage = new Map([
      ["ai-desk-session", "token"],
      ["ai-desk-chat-state", JSON.stringify({ sessionToken: "token", history: [
        { role: "user", content: "One" }, { role: "assistant", content: "First reply" },
        { role: "user", content: "Two" }, { role: "assistant", content: "Second reply" },
      ] })],
    ]);
    const html = draw.panel(lang);
    assert.match(html, /First reply[\s\S]*Second reply/);
    assertNamed(html, lang, "conversation", 2);
    page.storage.clear();
  });
}

test("the film button on the home page names it too", () => assertNamed(draw.film("en"), "en", "film button"));

test("nothing else on the site draws the assistant's photograph", () => {
  const files = readdirSync("src", { recursive: true, encoding: "utf8" }).map((f) => f.replace(/\\/g, "/")).filter((f) => /\.(tsx?|css)$/.test(f));
  const drawing = files.filter((f) => /ASSISTANT_PHOTO|ceul-headshot-assistant/.test(readFileSync(`src/${f}`, "utf8"))).sort();
  // A new place needs the visible name and its own line in the tests above.
  assert.deepEqual(drawing, [
    "components/HomeFlagshipFilm.tsx",
    "components/assistant/AssistantCard.tsx",
    "components/assistant/AssistantDialog.tsx",
    "components/assistant/AssistantLauncher.tsx",
    "components/assistant/AssistantTurn.tsx",
    "components/assistant/assistantIdentity.ts",
  ]);
});

test("no style hides the name", () => {
  const css = ["src/components/assistant/assistant.css", "src/components/homepage-seller-hero.css"].map((f) => readFileSync(f, "utf8")).join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
  const named = /\.ca-by\b|\.ca-launcher-button span|\.ca-header (?:div|h2|p)\b|\.ca-card-title|\.hp-flagship-chat span/;
  const hides = /display:\s*none|visibility:\s*hidden|opacity:\s*0(?:[;\s]|$)|font-size:\s*0|text-indent:\s*-|clip(?:-path)?:|color:\s*transparent/;
  for (const [, selector, rules] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (named.test(selector)) assert.doesNotMatch(rules, hides, selector.trim());
  }
  assert.match(css, /\.ca-by \{/, "the name beside a reply has its own style");
});

test("nothing suggests that Carlos is present or typing", () => {
  const words = (value: unknown): string[] =>
    typeof value === "string" ? [value] : typeof value === "function" ? [String(value(2))] : value && typeof value === "object" ? Object.values(value).flatMap(words) : [];
  const presence = /\btyping\b|is writing|\bonline\b|available now|live chat|escribiendo|en línea|conectado|disponible ahora|chat en vivo/i;
  for (const line of LANGS.flatMap((lang) => [...words(IDENTITY[lang]), ...words(CARD[lang]), ...words(COPY[lang])])) assert.doesNotMatch(line, presence, line);
  for (const lang of LANGS) assert.match(COPY[lang].thinking, /automat|automátic/, "the waiting line says the answer is automated");
  for (const f of readdirSync("src/components/assistant")) {
    assert.doesNotMatch(readFileSync(`src/components/assistant/${f}`, "utf8"), /(?:online|status|presence)[-_]?dot|animate-p(?:ing|ulse)|emerald|bg-green/i, f);
  }
});

test("a reply that speaks as Carlos is corrected before anyone reads it", () => {
  const cases: [string, string][] = [
    ["Hello, I'm Carlos.", "Hello, I'm Carlos’s AI assistant."],
    ["I am Carlos Uzcategui, a Florida REALTOR®. How can I help?", "I am Carlos’s AI assistant. How can I help?"],
    ["This is Carlos. What is the address?", "This is Carlos’s AI assistant. What is the address?"],
    ["My name is Carlos.", "I am Carlos’s AI assistant."],
    ["Hola, soy Carlos.", "Hola, soy el asistente de IA de Carlos."],
    ["Soy Carlos Uzcátegui, agente en Florida. ¿Dónde está la casa?", "Soy el asistente de IA de Carlos. ¿Dónde está la casa?"],
    ["Me llamo Carlos.", "Soy el asistente de IA de Carlos."],
    ["Carlos is typing.", "Carlos will follow up."],
    ["Carlos is online now.", "Carlos will follow up."],
    ["Carlos está conectado.", "Carlos le dará seguimiento."],
    ["Carlos está escribiendo.", "Carlos le dará seguimiento."],
    ["Carlos está disponible ahora.", "Carlos le dará seguimiento."],
  ];
  for (const [said, shown] of cases) assert.equal(guardAiDeskResponse(said), shown);
  for (const fine of [
    "I am Carlos’s AI assistant, an automated tool.",
    "I'm Carlos's AI assistant.",
    "I am Carlos Uzcategui’s AI assistant.",
    "This is Carlos's website.",
    "No, this is not Carlos.",
    "Soy el asistente de IA de Carlos, una herramienta automática.",
    "Carlos is licensed in Florida.",
    "Carlos can review recent sales near you.",
    "Carlos está licenciado en Florida.",
    "Carlos está conectado con agentes en España.",
  ]) assert.equal(guardAiDeskResponse(fine), fine);
});
