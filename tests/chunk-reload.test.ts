import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { loadChunk, shouldReloadForChunk } from "../src/lib/chunkReload";

test("a missing page file reloads once, never in a loop and never offline", () => {
  assert.equal(shouldReloadForChunk(0, 1_000_000, true), true);
  assert.equal(shouldReloadForChunk(990_000, 1_000_000, true), false);
  assert.equal(shouldReloadForChunk(0, 1_000_000, false), false);
});

test("loadChunk reloads on the first failure and passes the second one on", async () => {
  const store = new Map<string, string>();
  let reloads = 0;
  const set = (key: string, value: unknown) => Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
  set("sessionStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
  set("navigator", { onLine: true });
  set("window", { location: { reload: () => { reloads += 1; } } });
  const missing = () => Promise.reject(new Error("404"));

  const first = await Promise.race([loadChunk(missing).then(() => "settled", () => "settled"), new Promise((r) => setTimeout(() => r("waiting"), 20))]);
  assert.equal(first, "waiting", "nothing renders while the page reloads");
  assert.equal(reloads, 1);
  await assert.rejects(loadChunk(missing), /404/);
  assert.equal(reloads, 1);
  assert.equal(await loadChunk(async () => "page"), "page");
});

test("a failed landing page keeps the prerendered HTML and routes sit inside the error boundary", () => {
  const main = readFileSync("src/main.tsx", "utf8");
  assert.doesNotMatch(main, /preload\(\)\.then\(mount, mount\)/);
  assert.match(main, /<ChunkErrorBoundary>\s*<Suspense/);
});
