import fs from 'node:fs';

// Router + published journal index own route coverage. Preserve existing hreflang blocks.
const origin = 'https://homesprofessional.com';
const router = fs.readFileSync('src/main.tsx', 'utf8');
const routes = [...router.matchAll(/<Route\s+path="([^"*:]+)"\s+element=\{(?!<Navigate)([^\n]+)\}/g)].map(match => match[1]);
const posts = JSON.parse(fs.readFileSync('src/data/journalIndex.json', 'utf8'));
const all = [...new Set([...routes, ...posts.map(post => `/journal/${post.slug}`)])];
const noindex = route =>
  route.startsWith('/thanks/') ||
  route === '/es/gracias/agente' ||
  route === '/la-comision-secreta' ||
  route === '/privacy' ||
  route === '/terms';
const postLastmod = new Map(posts.map(post => [`/journal/${post.slug}`, post.updated || post.date || '']));
// Change the date here when a page is rebuilt. Not taken from git: the build may
// use a shallow clone, and today's date on every build would mean nothing.
const PAGE_LASTMOD = new Map(
  ['/', '/es', '/sell', '/es/vender', '/home-value', '/buy', '/es/comprar', '/contact', '/es/contacto', '/agents', '/es/agentes', '/global-desk', '/es/spain-desk', '/about', '/reviews', '/journal', '/vender-madrid', '/vender-marbella', '/vender-costa-blanca', '/vender-ibiza', '/vender-barcelona', '/vender-valencia']
    .map(route => [route, '2026-12-24'])
    .concat(['/spain-mls-listing', '/ranch-and-farmland-sales', '/es/venta-de-fincas-rusticas'].map(route => [route, '2026-12-26'])),
);
const HREFLANG_PAIRS = [
  { en: '/', es: '/es' },
  { en: '/sell', es: '/es/vender' },
  { en: '/buy', es: '/es/comprar' },
  { en: '/listings', es: '/es/propiedades' },
  { en: '/market-report', es: '/es/informe-de-mercado' },
  { en: '/agents', es: '/es/agentes' },
  { en: '/contact', es: '/es/contacto' },
  { en: '/global-desk', es: '/es/spain-desk' },
  { en: '/global-desk/cooperation-register', es: '/es/registro-cooperacion' },
  { en: '/sell-doral', es: '/es/vender-doral' },
  { en: '/sell-brickell', es: '/es/vender-brickell' },
  { en: '/sell-coral-gables', es: '/es/vender-coral-gables' },
  { en: '/sell-weston', es: '/es/vender-weston' },
  { en: '/sell-miami', es: '/es/vender-miami' },
  { en: '/sell-hialeah', es: '/es/vender-hialeah' },
  { en: '/sell-kendall', es: '/es/vender-kendall' },
  { en: '/sell-pembroke-pines', es: '/es/vender-pembroke-pines' },
  { en: '/sell-aventura', es: '/es/vender-aventura' },
  { en: '/sell-fort-lauderdale', es: '/es/vender-fort-lauderdale' },
];
const pairByRoute = new Map();
for (const pair of HREFLANG_PAIRS) {
  pairByRoute.set(pair.en, pair);
  pairByRoute.set(pair.es, pair);
}

function formatSitemapBlock(route, existing) {
  const loc = origin + route;
  const journalDate = postLastmod.get(route);
  let block = existing;
  if (!block) {
    const lastmod = journalDate || '2026-11-24';
    const priority = journalDate ? '0.70' : '0.80';
    block = `<url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  } else {
    block = block.replace(/\s*<xhtml:link\b[^>]*\/>/g, '');
    if (journalDate) {
      const lmMatch = block.match(/<lastmod>([^<]+)<\/lastmod>/);
      if (!lmMatch) {
        block = block.replace(
          /<loc>[^<]+<\/loc>/,
          `<loc>${loc}</loc>\n    <lastmod>${journalDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.70</priority>`,
        );
      } else if (journalDate > lmMatch[1]) {
        block = block.replace(/<lastmod>[^<]+<\/lastmod>/, `<lastmod>${journalDate}</lastmod>`);
      }
    }
  }
  const pageDate = PAGE_LASTMOD.get(route);
  if (pageDate) block = block.replace(/<lastmod>([^<]+)<\/lastmod>/, (tag, date) => (pageDate > date ? `<lastmod>${pageDate}</lastmod>` : tag));
  const pair = pairByRoute.get(route);
  if (pair) {
    const hreflangLines = [
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin + pair.en}"/>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${origin + pair.en}"/>`,
      `    <xhtml:link rel="alternate" hreflang="es" href="${origin + pair.es}"/>`,
    ].join('\n');
    block = block.replace(/\s*<\/url>$/, `\n${hreflangLines}\n  </url>`);
  }
  return block;
}

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
pkg.reactSnap.include = all;
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
const sitemapPath = 'public/sitemap.xml';
const old = fs.readFileSync(sitemapPath, 'utf8');
const blocks = new Map([...old.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => [match[1].match(/<loc>([^<]+)<\/loc>/)?.[1], match[0]]));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${all.filter(route => !noindex(route)).map(route => formatSitemapBlock(route, blocks.get(origin + route))).join('\n')}\n</urlset>\n`;
fs.writeFileSync(sitemapPath, sitemap);
const redirects = JSON.parse(fs.readFileSync('scripts/route-redirects.json', 'utf8'));
const lines = ['# Generated by scripts/generate-route-assets.mjs; edit router / route-redirects.json.'];
for (const rule of redirects) lines.push(`${rule.from} ${rule.to} ${rule.status}${rule.force ? '!' : ''}`);
// Canonicals, the sitemap and internal links all use the non-slash URL. A non-forced
// rewrite loses to Netlify's directory handling, which 301s /route to /route/, so every
// canonical URL answered with a redirect. Force the rewrite so /route serves its HTML
// directly. The /route/ rule is a fallback: Netlify normalizes slashes before it reads
// this file, so netlify/edge-functions/strip-trailing-slash.ts does the real 301.
for (const route of all.filter(route => route !== '/')) lines.push(`${route} ${route}/index.html 200!`, `${route}/ ${route} 301!`);
// Every router route and legacy redirect is listed above, so anything else is a real
// HTTP 404 (react-snap's crawl emits dist/404.html). Never a catch-all 200: soft 404s.
lines.push('/journal/* /404.html 404', '/assets/* /404.html 404', '/images/* /404.html 404', '/videos/* /404.html 404', '/* /404.html 404');
fs.writeFileSync('public/_redirects', lines.join('\n') + '\n');
console.log(`Generated ${all.length} prerender routes and ${all.filter(route => !noindex(route)).length} sitemap URLs.`);
