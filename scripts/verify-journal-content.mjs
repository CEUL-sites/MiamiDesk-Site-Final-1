import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const journalDir = path.join(root, 'src', 'content', 'journal');
const packagePath = path.join(root, 'package.json');

const requiredFrontmatter = ['title', 'date', 'slug', 'excerpt', 'category'];
// Canonical rule-7 compliance line. The site Footer component injects the full
// compliance footer on every journal page, so posts are NOT required to embed
// it in the body — but any body line that looks like a compliance footer must
// match this exact form (no "(R)", no pipe separators).
const complianceFooter = 'Carlos Uzcategui, REALTOR® · Florida licensed real estate sales associate SL705771 · United Realty Group · Equal Housing Opportunity.';
const footerLikePattern = /Licensed\s+Realtor.*Equal\s+Housing/i;
const verifiedFigureViolations = [
  {
    pattern: /\b(?:20|21)\s+(?:Florida\s+)?(?:branch(?:es)?|office(?:s)?|office\s+locations)\b/i,
    message: 'Use the currently verified United Realty Group wording: 19 Florida office locations.',
  },
  {
    pattern: /\b19\s+(?:Florida\s+)?(?:branch(?:es)?|office(?:s)?)(?!\s+locations\b)/i,
    message: 'Use the precise wording "19 Florida office locations," not "19 offices" or "19 branches."',
  },
  {
    pattern: /\$\s*69\s*B\b|69\s*billion/i,
    message: 'The $69B / $69 billion network-volume figure is banned from all public copy. Use approved United Realty Group facts (3,500+ agents across 19 Florida office locations) instead.',
  },
  {
    pattern: /Realtors?\s*\(\s*R\s*\)/i,
    message: 'Use the "®" symbol, not "(R)": write "Realtor®".',
  },
];

// Rule 5 — banned vocabulary in public-facing copy. Previously this rule was
// enforced only by human/agent review, which is fine for hand-written posts
// but not for the daily automated publisher: it ships a post most mornings
// with no human in the loop, so an unreviewed superlative could go live and
// sit there indefinitely. Checked against the body AND the title/excerpt,
// since those become the <title> and meta description.
const bannedVocabulary = [
  { pattern: /\bdreams?\b/i, word: 'dream' },
  { pattern: /\bpassionate(ly)?\b/i, word: 'passionate' },
  { pattern: /\bbest\b/i, word: 'best' },
  { pattern: /\bstunning(ly)?\b/i, word: 'stunning' },
  { pattern: /\bamazing(ly)?\b/i, word: 'amazing' },
  { pattern: /\brare gem\b/i, word: 'rare gem' },
  { pattern: /\bworld[- ]class\b/i, word: 'world-class' },
  { pattern: /\bexcit(ed|ing|ement)\b/i, word: 'excited' },
];

// Exclamation marks are banned too, but markdown image syntax "![alt](url)"
// is documented as supported — strip those before checking so a post with a
// legitimate inline image isn't failed for punctuation it never wrote.
const withoutImageSyntax = (text) => text.replace(/!\[/g, '[');

function fail(errors) {
  console.error('Journal content verification failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw, hasFrontmatter: false };

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*"?([^"]*)"?\s*$/);
    if (kv) meta[kv[1].trim()] = kv[2].trim();
  }

  return { meta, body: match[2], hasFrontmatter: true };
}

if (!fs.existsSync(journalDir)) {
  fail([`Missing journal directory: ${path.relative(root, journalDir)}`]);
}

const files = fs
  .readdirSync(journalDir)
  .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
  .sort();

const errors = [];
const slugs = new Map();

if (files.length === 0) {
  errors.push('No public journal Markdown posts found in src/content/journal.');
}

for (const file of files) {
  const filePath = path.join(journalDir, file);
  const raw = fs.readFileSync(filePath, 'utf8');
  const { meta, body, hasFrontmatter } = parseFrontmatter(raw);
  const label = `src/content/journal/${file}`;
  const expectedSlug = file.replace(/\.md$/, '');

  if (!hasFrontmatter) {
    errors.push(`${label}: missing frontmatter block.`);
    continue;
  }

  for (const key of requiredFrontmatter) {
    if (!meta[key]) errors.push(`${label}: missing required frontmatter field "${key}".`);
  }

  if (meta.date && !/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) {
    errors.push(`${label}: date must use YYYY-MM-DD format.`);
  }

  if (meta.slug && meta.slug !== expectedSlug) {
    errors.push(`${label}: slug "${meta.slug}" must match filename "${expectedSlug}".`);
  }

  if (meta.slug) {
    if (slugs.has(meta.slug)) errors.push(`${label}: duplicate slug also used by ${slugs.get(meta.slug)}.`);
    slugs.set(meta.slug, label);
  }

  // SEO length limits (commit fa877b9): keep titles <= 60 chars and excerpts <= 155 chars
  // so Google SERPs do not truncate them.
  const effectiveTitle = meta.seoTitle || meta.title || '';
  if (effectiveTitle.length > 60) {
    errors.push(`${label}: seoTitle/title is ${effectiveTitle.length} chars (must be <= 60).`);
  }
  if (meta.excerpt && meta.excerpt.length > 155) {
    errors.push(`${label}: excerpt is ${meta.excerpt.length} chars (must be <= 155).`);
  }

  // Link hygiene (commit fa877b9): internal links must not carry UTM query params
  // (pollutes GA4 attribution) or point at the legacy /sell-south-florida redirect.
  const internalUtm = body.match(/\]\((\/|https:\/\/homesprofessional\.com\/)[^)]*utm_/gi);
  if (internalUtm) {
    errors.push(`${label}: contains ${internalUtm.length} internal link(s) with UTM query params — strip UTMs from internal links.`);
  }
  if (/\]\(\/sell-south-florida\b/i.test(body)) {
    errors.push(`${label}: links to /sell-south-florida (redirect) — use canonical /sell or /sell-<city>.`);
  }

  // A post pointing at a card that isn't there ships a broken og:image to every
  // scraper that reads the page.
  if (meta.image?.startsWith('/') && !fs.existsSync(path.join(root, 'public', meta.image))) {
    errors.push(`${label}: image "${meta.image}" has no file at public${meta.image}.`);
  }

  for (const line of body.split(/\r?\n/)) {
    if (footerLikePattern.test(line) && line.trim() !== complianceFooter) {
      errors.push(`${label}: malformed compliance footer "${line.trim()}" — must be exactly "${complianceFooter}".`);
    }
  }

  for (const rule of verifiedFigureViolations) {
    if (rule.pattern.test(raw)) errors.push(`${label}: ${rule.message}`);
  }

  // Rule 5 — banned vocabulary across body copy and the two frontmatter
  // fields that render publicly.
  const publicCopy = [body, meta.title ?? '', meta.excerpt ?? ''].join('\n');
  for (const { pattern, word } of bannedVocabulary) {
    const hit = publicCopy.match(pattern);
    if (hit) {
      errors.push(
        `${label}: banned word "${hit[0]}" (rule 5 bans "${word}"). Rewrite without it — ` +
          `e.g. "best" → "right"/"strongest", "best planned" → "better planned".`,
      );
    }
  }
  if (withoutImageSyntax(publicCopy).includes('!')) {
    errors.push(`${label}: exclamation marks are banned in public copy (rule 5).`);
  }
}

// journal-faqs.ts renders ON journal pages (and feeds their FAQPage JSON-LD),
// so it is the same public surface as the post bodies above and belongs under
// the same rule-5 gate. Checking it separately rather than folding it into the
// src-wide sweep is deliberate: components mix copy with code comments
// ("best-effort city detection"), and src/data/reviews.ts + ProofStrip.tsx hold
// verbatim client testimonials. Rewriting a named person's quoted words to
// satisfy a style rule would falsify the testimonial — a worse problem than the
// superlative — so neither surface is swept here.
// The journal CTA is the only conversion path out of 76 posts, so its routing
// is asserted rather than trusted. Two of its three variants used to hardcode
// /contact while only the first used the market map — a reader finishing a
// Brickell article and clicking "Request a Seller Strategy Review" landed on a
// generic form instead of /sell-brickell. Nothing failed loudly when that was
// true, which is exactly why it survived.
const ctaPath = path.join(root, 'src', 'components', 'JournalSellerCTA.tsx');
if (fs.existsSync(ctaPath)) {
  const cta = fs.readFileSync(ctaPath, 'utf8');

  const hardcoded = cta.match(/to="\/[a-z-]*"/g) ?? [];
  if (hardcoded.length) {
    errors.push(
      `JournalSellerCTA: ${hardcoded.length} hardcoded Link target(s) ${hardcoded.join(', ')} — ` +
        `every variant must route via sellHref so the CTA lands on the post's own market page.`,
    );
  }

  const variants = (cta.match(/to=\{sellHref\}/g) ?? []).length;
  if (variants < 3) {
    errors.push(
      `JournalSellerCTA: only ${variants} of 3 variants route via sellHref (top, mid, bottom must all use it).`,
    );
  }

  // A market mapped to a route that no longer exists would send readers to the
  // SPA 404 instead of a seller page.
  const mainTsx = fs.readFileSync(path.join(root, 'src', 'main.tsx'), 'utf8');
  for (const [, route] of cta.matchAll(/'[^']+':\s*'(\/[a-z-]+)'/g)) {
    if (!mainTsx.includes(`path="${route}"`)) {
      errors.push(`JournalSellerCTA: maps a market to "${route}", which is not a route in main.tsx.`);
    }
  }
}

const journalFaqsPath = path.join(root, 'src', 'content', 'journal-faqs.ts');
if (fs.existsSync(journalFaqsPath)) {
  // Only strip whole-line comments: a "//" mid-line could be inside a URL, and
  // truncating there would silently stop checking the rest of that line.
  const faqCopy = fs
    .readFileSync(journalFaqsPath, 'utf8')
    .split(/\r?\n/)
    .filter((line) => !line.trim().startsWith('//'))
    .join('\n');

  for (const { pattern, word } of bannedVocabulary) {
    const hit = faqCopy.match(pattern);
    if (hit) {
      errors.push(
        `journal-faqs.ts: banned word "${hit[0]}" (rule 5 bans "${word}") in FAQ copy that renders on journal pages.`,
      );
    }
  }
}

if (fs.existsSync(packagePath)) {
  const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
  const include = new Set(pkg.reactSnap?.include ?? []);

  if (!include.has('/journal')) {
    errors.push('package.json reactSnap.include is missing /journal.');
  }

  for (const slug of slugs.keys()) {
    const route = `/journal/${slug}`;
    if (!include.has(route)) errors.push(`package.json reactSnap.include is missing ${route}.`);
  }
} else {
  errors.push('Missing package.json; cannot verify prerender route coverage.');
}

if (errors.length > 0) fail(errors);

console.log(`Journal content verification passed for ${files.length} public posts.`);
