// Guards the wording of the public PDF briefs (scripts/public-briefs/). The PDFs
// are binary, so the other verify scripts cannot read them; this checks their source.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { CONTACT, LEAD_MAGNETS, NAR_MEMBERSHIP_NOTICE, PUBLIC_COMPLIANCE } from "../src/constants";
import { findFairHousingIssues } from "./fair-housing.mjs";
import { buyerBrief } from "./public-briefs/buyer-brief";
import { spainBrief } from "./public-briefs/spain-brief";

const BANNED: [RegExp, string][] = [
  [/\bTODO\b|native .{0,20}editor/i, "internal note"],
  [/\+34\b/, "retired Spain phone line"],
  [/direct (?:MLS )?access|direct access to/i, "direct MLS access"],
  [/immediately|simultaneously|day one|same day|\d+ hours|\d+\s*[-–]\s*\d+ days/i, "timing promise"],
  [/legally correct|principal of record|fiduciary/i, "legal conclusion"],
  [/\$\s?69|\b385\b|\b70\+/, "banned or retired figure"],
  [/€|\bEUR\b/, "internal price"],
  [/\b(?:best|dream|stunning|amazing|passionate|world-class|excited)\b|!/i, "banned vocabulary"],
  [/Licensed REALTOR/i, "descriptive word before the REALTOR® mark"],
  [/school|famil(?:y|ies) (?:buyers|with)|buyer profile|language note/i, "buyer or family-status profile"],
];

for (const brief of [buyerBrief(""), spainBrief("")]) {
  const text = brief.html
    .replace(/^<!doctype[^>]*>/i, "")
    .replace(/<style>[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
  for (const [re, why] of BANNED) {
    const hit = text.match(re);
    assert.ok(!hit, `${brief.file}: ${why}: "${hit?.[0]}"`);
  }
  assert.deepEqual(findFairHousingIssues(text), [], `${brief.file}: fair housing wording`);
  assert.ok(text.includes(CONTACT.phoneUS), `${brief.file}: phone number missing`);
  assert.ok(text.includes(PUBLIC_COMPLIANCE) && text.includes(NAR_MEMBERSHIP_NOTICE), `${brief.file}: compliance footer missing`);

  const pdf = fs.readFileSync(path.join(process.cwd(), "public", brief.file));
  assert.equal(pdf.subarray(0, 5).toString("latin1"), "%PDF-", `${brief.file}: not a PDF`);
}

// The seller net sheet has no source file, but its text is stored uncompressed (WinAnsi), so read the PDF itself.
const netSheet = fs
  .readFileSync(path.join(process.cwd(), "public", LEAD_MAGNETS.sellerNetSheet.url))
  .toString("latin1")
  .replace(/\\(\d{3})/g, (_, octal: string) => String.fromCharCode(parseInt(octal, 8)));
for (const line of [PUBLIC_COMPLIANCE, NAR_MEMBERSHIP_NOTICE]) {
  assert.ok(netSheet.includes(`(${line}) Tj`), `seller net sheet: missing "${line}"`);
}
assert.ok(!/Florida Licensed Realtor|\+34\b/i.test(netSheet), "seller net sheet: retired licence line or phone number");

const linked = [LEAD_MAGNETS.buyerBrief.url, LEAD_MAGNETS.spainActivation.url];
assert.deepEqual(linked, [`/${buyerBrief("").file}`, `/${spainBrief("").file}`], "LEAD_MAGNETS must point at the rendered files");
console.log("Public briefs verification passed for 3 PDFs.");
