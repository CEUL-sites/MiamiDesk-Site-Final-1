// Guards the dual lead path contract: the backup (lead-notify) must be sent
// independently of the Netlify Forms POST. It previously ran only after
// `if (!res.ok) throw`, so a failed or timed-out primary POST lost the lead on
// both paths — the exact failure the redundancy exists to survive.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { submitWithBackup } from "../src/lib/leadNotify";

type Behaviour = "ok" | "fail" | "throw";
let calls: string[] = [];

function mockFetch(backup: Behaviour) {
  (globalThis as { fetch: unknown }).fetch = async (url: string) => {
    calls.push(String(url));
    if (backup === "throw") throw new Error("network");
    return { ok: backup === "ok", status: backup === "ok" ? 200 : 503 } as Response;
  };
}
const primary = (b: Behaviour) => async () => {
  calls.push("primary");
  if (b === "throw") throw new DOMException("timeout", "AbortError");
  return { ok: b === "ok", status: b === "ok" ? 200 : 500 } as Response;
};
const lead = { email: "test@example.invalid", formName: "verify", formRenderedAt: "1" };

async function outcome(p: Behaviour, b: Behaviour): Promise<"resolved" | unknown> {
  calls = [];
  mockFetch(b);
  try {
    await submitWithBackup(primary(p), lead);
    return "resolved";
  } catch (err) {
    return err;
  }
}

// Backup is sent before the primary POST is awaited, in every case.
for (const p of ["ok", "fail", "throw"] as Behaviour[]) {
  await outcome(p, "ok");
  assert.equal(calls[0], "/.netlify/functions/lead-notify", `backup must start first (primary=${p})`);
  assert.ok(calls.includes("primary"), "primary must still be sent");
}

// Success when either path accepted the lead.
assert.equal(await outcome("ok", "ok"), "resolved");
assert.equal(await outcome("ok", "fail"), "resolved");
assert.equal(await outcome("ok", "throw"), "resolved");
assert.equal(await outcome("fail", "ok"), "resolved", "primary 5xx + backup ok must not lose the lead");
assert.equal(await outcome("throw", "ok"), "resolved", "primary timeout + backup ok must not lose the lead");

// Error only when both failed, and it is the primary's error (forms map
// AbortError to their timeout message).
const both = await outcome("throw", "fail");
assert.ok(both instanceof DOMException && both.name === "AbortError", "both failed: primary error re-thrown");
assert.ok((await outcome("fail", "throw")) instanceof Error);

// Static guard: no form may gate the backup on the primary response again.
const roots = ["src/components", "src/pages"];
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : []);
}
const files = roots.flatMap((r) => walk(r));
const POSTS_FORM = /fetch\("\/",[\s\S]{0,400}?form-name/;
// Unrendered components, exempt ONLY while nothing imports them (scheduled for
// deletion). Rendering one re-arms the guard.
const UNRENDERED = ["LeadMagnetStrip"];
const allSrc = files.map((f) => readFileSync(f, "utf8")).join("\n");
const offenders: string[] = [];
for (const name of UNRENDERED) {
  if (new RegExp(`import[^;]*\\b${name}\\b`).test(allSrc)) offenders.push(`${name} is now imported: give it an independent backup path`);
}
for (const f of files) {
  const src = readFileSync(f, "utf8");
  if (UNRENDERED.some((n) => f.endsWith(`/${n}.tsx`))) continue;
  if (!POSTS_FORM.test(src)) continue;
  if (/!\s*\w+\.ok[\s\S]{0,200}?notifyLeadDirect\(/.test(src)) offenders.push(`${f}: notifyLeadDirect after an ok check`);
  const independent = src.includes("submitWithBackup(") || /void fetch\("\/"[\s\S]*?notifyLeadDirect\(/.test(src);
  if (!independent) offenders.push(`${f}: posts a Netlify form without an independent backup path`);
}
assert.deepEqual(offenders, [], offenders.join("\n"));

console.log(`verify:lead-backup ✓ backup sent first and independently; either path succeeds; ${files.length} files scanned`);
