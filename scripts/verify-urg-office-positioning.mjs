import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataPath = path.join(root, "src", "data", "urgOffices.json");
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

assert.equal(data.verifiedAt, "2026-11-11", "re-verified against urgfl.com/office-locations (Carlos, 2026-11-11)");
assert.equal(data.sourceUrl, "https://www.urgfl.com/office-locations/");
assert.equal(data.publicNetworkLabel, "Florida office network");
assert.equal(data.officialBranches.length, 21, "official source should retain all listed branches");

const floridaBranches = data.officialBranches.filter((branch) => branch.state === "FL");
const nonFloridaBranches = data.officialBranches.filter((branch) => branch.state !== "FL");
assert.equal(floridaBranches.length, 19, "official source currently lists 19 Florida locations");
assert.deepEqual(nonFloridaBranches.map((branch) => branch.state).sort(), ["NC", "TX"]);

const byId = new Map(data.officialBranches.map((branch) => [branch.id, branch]));
assert.equal(byId.get("hialeah")?.name, "Hialeah");
assert.equal(byId.get("fort-lauderdale")?.name, "Fort Lauderdale");
assert.equal(byId.get("pembroke-pines")?.status, "opening-soon");
assert.ok(byId.has("weston"), "Weston must remain an official branch");
assert.ok(data.carlosSouthFloridaServiceAreas.includes("Broward County"));
assert.ok(data.crossBorderReferralMarkets.includes("Spain"));

// The public branch directory (UrgCorporateShowcase) keeps its own card list with
// photos and phones. It must carry exactly the official branches, same names and
// addresses, so the directory never drifts from the source of truth.
{
  const showcase = fs.readFileSync(path.join(root, "src", "components", "UrgCorporateShowcase.tsx"), "utf8");
  const start = showcase.indexOf("const ALL_OFFICIAL_BRANCHES");
  const listSource = showcase.slice(start, showcase.indexOf("];", start));
  const cards = [...listSource.matchAll(/id: "([^"]+)",\s*name: "([^"]+)",[\s\S]*?address: "([^"]+)"/g)].map(([, id, name, address]) => ({ id, name, address }));
  assert.equal(cards.length, data.officialBranches.length, "branch directory card count matches urgOffices.json");
  for (const card of cards) {
    const official = byId.get(card.id);
    assert.ok(official, `branch directory card ${card.id} is not an official branch`);
    assert.equal(card.name, official.name, `branch directory name for ${card.id}`);
    assert.equal(card.address, official.address, `branch directory address for ${card.id}`);
  }
  assert.doesNotMatch(listSource + showcase, /label: "(?:Broward|Palm Beach|Miami-Dade) \(\d+\)"/, "filter counts must be derived from the directory, not typed in");
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "dist", "node_modules", "_drafts"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(?:md|mjs|ts|tsx|json|txt)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const publicRoots = ["src", "public", "netlify"].map((folder) => path.join(root, folder));
const publicFiles = publicRoots.flatMap((folder) => walk(folder));
const staleOfficeCount = /\b(?:20|21)\s+(?:Florida\s+|FL\s+)?(?:branch(?:es)?|office(?:s)?|office\s+locations)\b/i;
const impreciseNineteenClaim = /\b19\s+(?:Florida\s+|FL\s+)?(?:branch(?:es)?|office(?:s)?)(?!\s+locations\b)/i;
for (const file of publicFiles) {
  if (file === dataPath) continue;
  const source = fs.readFileSync(file, "utf8");
  assert.doesNotMatch(source, staleOfficeCount, `stale URG office count remains in ${path.relative(root, file)}`);
  assert.doesNotMatch(source, impreciseNineteenClaim, `use "19 Florida office locations" in ${path.relative(root, file)}`);
}

const about = fs.readFileSync(path.join(root, "src", "components", "AboutContact.tsx"), "utf8");
const distribution = fs.readFileSync(path.join(root, "src", "components", "Distribution.tsx"), "utf8");
assert.match(about, /URG_FLORIDA_OFFICE_NAMES\.map/);
assert.match(about, /View the Florida office network/);
assert.match(about, /URG_FLORIDA_OFFICE_COUNT/);
assert.match(about, /Pembroke Pines, marked opening soon/);
assert.match(distribution, /United Realty Group · Florida office network/);

const logo = fs.readFileSync(path.join(root, "src", "components", "UrgLogo.tsx"), "utf8");
assert.match(logo, /urg-logo-original\.webp/);
assert.doesNotMatch(logo, /<svg|<path|<text/, "URG logo must use the approved asset, not a redrawn SVG");

const constants = fs.readFileSync(path.join(root, "src", "constants.ts"), "utf8");
assert.match(constants, /Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity\./);
for (const rel of [
  "src/components/Footer.tsx",
  "src/components/LeadForm.tsx",
  "src/components/forms/SellerIntakeForm.tsx",
  "src/components/forms/BuyerMandateForm.tsx",
  "src/components/forms/AgencyPartnerForm.tsx",
]) {
  assert.match(fs.readFileSync(path.join(root, rel), "utf8"), /PUBLIC_COMPLIANCE/, `${rel} must use canonical professional identification`);
}

console.log("URG office positioning verification passed: canonical directory with opening-soon status, neutral office label, official logo, and professional identification are intact.");
