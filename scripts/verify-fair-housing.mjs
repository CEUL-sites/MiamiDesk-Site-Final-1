// Fails when area-facing public copy describes a place by the national origin,
// ethnicity or religion of its buyers or residents. Rules: scripts/fair-housing.mjs.
//
// Scope: per-city seller pages (EN + ES), the Spanish buyer page, the markets
// page, the county explorer, the Spain market pages (/vender-<market>),
// the Spain MLS and ranch pages, the partner network section, and every published journal post except the
// Global Desk service posts listed in SERVICE_POSTS, which describe the
// Spain/LATAM cooperation service rather than any South Florida area.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { findFairHousingIssues } from './fair-housing.mjs';

const root = process.cwd();
const SERVICE_POSTS = new Set([
  'international-luxury-properties-miami-buyer-agents-global-desk.md',
  'miami-listing-desk-spanish-prime-real-estate.md',
  'spain-american-investors-2026.md',
  'global-luxury-investment-buyer-agent-network-2026.md',
]);

const files = [];
const pages = path.join(root, 'src/pages');
for (const name of fs.readdirSync(pages)) if (/^Sell.*Page\.tsx$/.test(name)) files.push(path.join(pages, name));
const es = path.join(pages, 'es');
for (const name of fs.readdirSync(es)) if (/^EsVender.*Page\.tsx$/.test(name) || name === 'EsComprarPage.tsx') files.push(path.join(es, name));
files.push(path.join(root, 'src/components/CountyExplorer.tsx'));
files.push(path.join(root, 'src/data/urgCityPages.ts'));
const spainMarkets = path.join(root, 'src/data/spainMarkets.ts');
files.push(spainMarkets);
for (const f of ['src/pages/SpainMlsListingPage.tsx', 'src/pages/RanchDeskPage.tsx', 'src/components/GlobalPartnerNetwork.tsx']) files.push(path.join(root, f));
const journal = path.join(root, 'src/content/journal');
for (const e of fs.readdirSync(journal, { withFileTypes: true })) {
  if (e.isFile() && e.name.endsWith('.md') && !e.name.startsWith('_') && !SERVICE_POSTS.has(e.name)) files.push(path.join(journal, e.name));
}
assert.ok(files.length > 40, `fair-housing scope looks broken: only ${files.length} files`);

const failures = [];
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  for (const issue of findFairHousingIssues(text)) {
    const line = text.slice(0, issue.index).split('\n').length;
    failures.push(`${path.relative(root, file)}:${line}  [${issue.rule}]  "${issue.match}"`);
  }
}

// The Spain market pages describe property and agents only, so there any
// nationality or origin word is a failure, whatever noun it sits next to.
const ORIGIN_WORD_ES = /(?<![a-záéíóúñ])(?:estadounidenses?|(?:latino|norte|sud)?american[oa]s?|(?:norte)?europe[oa]s?|británic[oa]s?|ingles[ea]s|alem(?:án|anes|anas?)|belgas?|neerlandes(?:es|as?)|neerlandés|frances(?:es|as?)|escandinav[oa]s?|rus[oa]s?|árabes?|asiátic[oa]s?|latin[oa]s?|hispan[oa]s?|mexican[oa]s?|venezolan[oa]s?|colombian[oa]s?|argentin[oa]s?|extranjer[oa]s?|oriente medio|familias?)(?![a-záéíóúñ])/gi;
const spainText = fs.readFileSync(spainMarkets, 'utf8');
for (const m of spainText.matchAll(ORIGIN_WORD_ES)) {
  if (/^\s*\/\//.test(spainText.slice(spainText.lastIndexOf('\n', m.index) + 1))) continue;
  // "una ciudad europea" is a place, not a person.
  if (/^europea$/i.test(m[0]) && /ciudad $/i.test(spainText.slice(0, m.index))) continue;
  failures.push(`src/data/spainMarkets.ts:${spainText.slice(0, m.index).split('\n').length}  [origin-word-es]  "${m[0]}"`);
}

if (failures.length) {
  console.error(`Fair housing check failed — ${failures.length} hit(s). Describe the property and the place, not the people:\n` + failures.join('\n'));
  process.exit(1);
}
console.log(`Fair housing check passed for ${files.length} files.`);
