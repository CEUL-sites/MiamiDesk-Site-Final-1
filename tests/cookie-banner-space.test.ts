// The cookie notice reserves space at the bottom of a phone (--cookie-banner-h)
// so the assistant window sits above it. The published pages can arrive with that
// space already written on <html>, so it must be cleared when no notice is shown.
// This runs the real component with a small stand-in for React and the browser.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { after } from "node:test";
import { build } from "esbuild";

const temporary = mkdtempSync(join(tmpdir(), "cookie-banner-"));
after(() => rmSync(temporary, { recursive: true, force: true }));

const SPACE = "--cookie-banner-h";
const NOTICE_HEIGHT = 57;

async function openPage(consent: "accepted" | "declined" | null) {
  const root = new Map([[SPACE, "129px"]]); // what the published HTML carries
  const timers: Array<() => void> = [];
  const slots: any[] = [];
  let at = 0;
  let dirty = true;
  const stand = {
    useState(first: unknown) {
      const i = at++;
      slots[i] ??= { value: first };
      return [slots[i].value, (next: unknown) => { if (next !== slots[i].value) { slots[i].value = next; dirty = true; } }];
    },
    useRef(first: unknown) {
      return (slots[at++] ??= { current: first });
    },
    useEffect(run: () => void | (() => void), deps: unknown[]) {
      const slot = (slots[at++] ??= { effect: true });
      if (!slot.deps || deps.some((d, n) => d !== slot.deps[n])) Object.assign(slot, { run, deps, due: true });
    },
    useLocation: () => ({ pathname: "/es" }),
    h: (type: unknown, props: any, ...children: unknown[]) => ({ type, props: props ?? {}, children }),
  };
  const media = (query: string) => ({ matches: query.includes("max-width"), addEventListener() {}, removeEventListener() {} });
  const page: Record<string, unknown> = {
    __stand: stand,
    window: { matchMedia: media, setTimeout: (f: () => void) => timers.push(f), clearTimeout() {}, dispatchEvent() {} },
    document: {
      body: {},
      querySelector: () => null,
      documentElement: { style: { setProperty: (k: string, v: string) => root.set(k, v), removeProperty: (k: string) => root.delete(k) } },
    },
    localStorage: { getItem: () => consent, setItem() {} },
    MutationObserver: class { observe() {} disconnect() {} },
  };
  for (const [name, value] of Object.entries(page)) Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });

  const bundled = await build({
    entryPoints: ["src/components/CookieBanner.tsx"],
    bundle: true, write: false, platform: "node", format: "cjs", logLevel: "silent",
    tsconfigRaw: { compilerOptions: { jsx: "react", jsxFactory: "__stand.h" } },
    plugins: [{ name: "stand-in", setup(b) {
      b.onResolve({ filter: /^react(-router-dom)?$/ }, () => ({ path: "stand", namespace: "stand" }));
      b.onLoad({ filter: /.*/, namespace: "stand" }, () => ({ contents: "module.exports = globalThis.__stand;" }));
    } }],
  });
  const file = join(temporary, `${consent}.cjs`);
  writeFileSync(file, bundled.outputFiles[0].text);
  const { CookieBanner } = createRequire(import.meta.url)(file);

  let notice: any = null;
  const settle = () => {
    for (let turn = 0; dirty; turn++) {
      assert.ok(turn < 20, "the notice settles");
      dirty = false;
      at = 0;
      notice = CookieBanner();
      const ref = slots.find((s) => "current" in s);
      ref.current = notice && { getBoundingClientRect: () => ({ height: NOTICE_HEIGHT }) };
      const due = slots.filter((s) => s.due);
      for (const s of due) s.cleanup?.();
      for (const s of due) { s.due = false; s.cleanup = s.run(); }
    }
  };
  settle();
  const find = (node: any, label: string): any =>
    node?.children?.flat().map((c: any) => (c?.type === "button" && c.children.join("").trim() === label ? c : find(c, label))).find(Boolean);
  return {
    space: () => root.get(SPACE),
    visible: () => notice !== null,
    wait() { timers.splice(0).forEach((f) => f()); settle(); },
    press(label: string) { find(notice, label).props.onClick(); settle(); },
  };
}

for (const saved of ["accepted", "declined"] as const) {
  test(`no space is kept for the cookie notice once a visitor has ${saved}`, async () => {
    const page = await openPage(saved);
    assert.equal(page.visible(), false);
    assert.equal(page.space(), undefined);
    page.wait();
    assert.equal(page.visible(), false);
    assert.equal(page.space(), undefined);
  });
}

test("the space matches the notice while it shows, and goes when it is answered", async () => {
  const page = await openPage(null);
  page.wait();
  assert.equal(page.visible(), true);
  assert.equal(page.space(), `${NOTICE_HEIGHT}px`);
  page.press("Aceptar"); // the notice follows the page language, and this page is /es
  assert.equal(page.visible(), false);
  assert.equal(page.space(), undefined);
});

test("the assistant window ends where that space begins", () => {
  const css = readFileSync("src/components/assistant/assistant.css", "utf8");
  assert.match(css, /\.ca-dialog \{\s*position: fixed;[^}]*inset: 0 0 var\(--cookie-banner-h, 0px\);/);
});
