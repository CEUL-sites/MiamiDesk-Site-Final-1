// react-snap saves <head> in the order the browser finished building it, which puts the
// route's stylesheets after a dozen script preloads. On a phone the scripts then take the
// connection first and the page stays blank until the last stylesheet arrives. This puts
// stylesheets ahead of every script and marks the script preloads as low priority, so the
// prerendered text and hero photograph show first. Nothing is added or removed.
//
// Wired into the build: package.json postbuild runs this after react-snap.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const STYLESHEET = /<link\b(?=[^>]*\brel="stylesheet")(?=[^>]*\bhref="\/assets\/)[^>]*>/g;
const PRELOAD = /<link\b(?=[^>]*\brel="modulepreload")(?![^>]*\bfetchpriority=)[^>]*>/g;

export function stylesBeforeScripts(html) {
  const end = html.indexOf('</head>');
  if (end === -1) return html;
  let head = html.slice(0, end);
  const styles = head.match(STYLESHEET);
  const firstScript = head.search(/<script\b/);
  if (!styles || firstScript === -1) return html;
  head = head.replace(STYLESHEET, '').replace(PRELOAD, (tag) => tag.replace('<link', '<link fetchpriority="low"'));
  const at = head.search(/<script\b/);
  return head.slice(0, at) + styles.join('') + head.slice(at) + html.slice(end);
}

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(full) : entry.name.endsWith('.html') ? [full] : [];
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'dist');
  let changed = 0;
  for (const file of htmlFiles(dist)) {
    const before = fs.readFileSync(file, 'utf8');
    const after = stylesBeforeScripts(before);
    if (after !== before) { fs.writeFileSync(file, after); changed += 1; }
  }
  console.log(`Moved stylesheets ahead of scripts in ${changed} pages.`);
}
