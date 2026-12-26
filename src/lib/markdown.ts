import { loadChunk } from './chunkReload';
import journalIndex from '../data/journalIndex.json';

// Lazy loaders for on-demand article body rendering — splits each markdown
// post into its own lightweight chunk instead of bundling all 98 articles into one.
const postLoaders = import.meta.glob('../content/journal/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

export interface PostMeta {
  title: string;
  /**
   * Optional short form of `title` used only for the <title> tag and the
   * search result it produces. `title` stays the on-page H1, which is free to
   * be longer and more descriptive than the ~60 characters Google displays.
   * Falls back to `title` when absent.
   */
  seoTitle: string;
  date: string;
  /** Optional `updated:` frontmatter (YYYY-MM-DD). Drives schema dateModified. */
  updated: string;
  slug: string;
  excerpt: string;
  category: string;
  image: string;
  readTime: number;
  body?: string;
  filename?: string;
  /** Who produced this post — used for attribution reporting. */
  created_by?: "claude" | "codex" | "manual" | "unknown";
  /** Primary conversion goal — used for GA4 event context. */
  content_goal?: "seller_lead" | "buyer_lead" | "agent_referral" | "international_listing" | "credibility" | "market_report";
  /** Primary geographic market targeted by this post. */
  market?: string;
  /** Funnel position of this content. */
  funnel_stage?: "awareness" | "consideration" | "bottom_funnel";
}

// ---------------------------------------------------------------------------
// Frontmatter parser
// Extracts key: "value" pairs between the first pair of --- delimiters.
// ---------------------------------------------------------------------------
function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const fm: Record<string, string> = {};

  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: fm, body: raw };

  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*"?([^"]*)"?\s*$/);
    if (kv) fm[kv[1].trim()] = kv[2].trim();
  }

  return { meta: fm, body: match[2] };
}

// ---------------------------------------------------------------------------
// Inline formatter — runs on text within block elements
// ---------------------------------------------------------------------------
function inline(text: string): string {
  // Links: [text](url) — external links open in new tab, internal links navigate in-place
  text = text.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_m, label: string, href: string) => {
      const isExternal = href.startsWith('http');
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${href}" class="text-gold underline underline-offset-2 hover:text-gold/70 transition-colors"${attrs}>${label}</a>`;
    },
  );
  // Bold: **text**
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-navy">$1</strong>');
  // Italic: *text*
  text = text.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');
  // Inline code: `code`
  text = text.replace(/`([^`]+)`/g, '<code class="font-mono text-[0.85em] bg-gold/10 px-1.5 py-0.5 rounded">$1</code>');
  return text;
}

// ---------------------------------------------------------------------------
// Block-level Markdown → HTML converter
// Supports: ##, ###, -, *, 1., >, ---, ![img](), | tables |, paragraphs
// ---------------------------------------------------------------------------
const TABLE_ROW = /^\|.*\|$/;
const TABLE_SEPARATOR = /^\|(\s*:?-{3,}:?\s*\|)+$/;

function tableCells(row: string): string[] {
  return row.slice(1, -1).split('|').map((cell) => cell.trim());
}

// A GitHub-style pipe table: header row, separator row, then body rows.
function tableToHtml(rows: string[]): string {
  const [head, , ...body] = rows;
  const th = tableCells(head)
    .map((c) => `<th scope="col" class="text-left font-semibold text-navy px-4 py-3 border-b border-gold/40">${inline(c)}</th>`)
    .join('');
  const tr = body
    .map((r) => `<tr class="border-b border-bone">${tableCells(r).map((c) => `<td class="px-4 py-3 align-top">${inline(c)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="overflow-x-auto my-9"><table class="w-full text-sm text-navy/85 border-collapse"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}

function markdownToHtml(md: string): string {
  const lines = md.split(/\r?\n/);
  const html: string[] = [];

  type State = 'none' | 'p' | 'ul' | 'ol' | 'blockquote';
  let state: State = 'none';

  const close = () => {
    if (state === 'p') html.push('</p>');
    else if (state === 'ul') html.push('</ul>');
    else if (state === 'ol') html.push('</ol>');
    else if (state === 'blockquote') html.push('</blockquote>');
    state = 'none';
  };

  for (let i = 0; i < lines.length; i += 1) {
    const t = lines[i].trim();

    // Blank line — close current block
    if (t === '') { close(); continue; }

    // Pipe table: a row, then a separator row, then any further rows
    if (TABLE_ROW.test(t) && TABLE_SEPARATOR.test((lines[i + 1] ?? '').trim())) {
      close();
      const rows: string[] = [];
      while (i < lines.length && TABLE_ROW.test(lines[i].trim())) {
        rows.push(lines[i].trim());
        i += 1;
      }
      i -= 1;
      html.push(tableToHtml(rows));
      continue;
    }

    // Horizontal rule (--- or ***) — must check before list detection
    if (/^[-*]{3,}$/.test(t)) {
      close();
      html.push('<hr class="border-bone my-12" />');
      continue;
    }

    // H3 ###
    if (t.startsWith('### ')) {
      close();
      html.push(`<h3 class="font-serif text-xl text-navy mt-11 mb-3.5">${inline(t.slice(4))}</h3>`);
      continue;
    }

    // H2 ##
    if (t.startsWith('## ')) {
      close();
      html.push(`<h2 class="font-serif text-2xl text-navy mt-14 mb-5 border-b border-bone pb-3">${inline(t.slice(3))}</h2>`);
      continue;
    }

    // Blockquote >
    if (t.startsWith('> ')) {
      if (state !== 'blockquote') {
        close();
        html.push('<blockquote class="border-l-2 border-gold/50 pl-6 italic text-lg leading-relaxed text-navy/80 my-9 space-y-2">');
        state = 'blockquote';
      }
      html.push(`<p>${inline(t.slice(2))}</p>`);
      continue;
    }

    // Unordered list: - or *
    if (/^[-*] /.test(t)) {
      if (state !== 'ul') {
        close();
        html.push('<ul class="list-disc pl-6 mb-7 space-y-3 text-navy/85 marker:text-gold/60">');
        state = 'ul';
      }
      html.push(`<li class="leading-relaxed pl-1.5">${inline(t.slice(2))}</li>`);
      continue;
    }

    // Ordered list: 1.
    if (/^\d+\. /.test(t)) {
      if (state !== 'ol') {
        close();
        html.push('<ol class="list-decimal pl-6 mb-7 space-y-3 text-navy/85 marker:text-gold/60">');
        state = 'ol';
      }
      html.push(`<li class="leading-relaxed pl-1.5">${inline(t.replace(/^\d+\. /, ''))}</li>`);
      continue;
    }

    // Image: ![alt](src)
    const img = t.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (img) {
      close();
      // Video: ![caption](/videos/clip.mp4) or ![caption](/videos/clip.mp4 /images/poster.jpg)
      const [src, poster] = img[2].trim().split(/\s+/);
      // Audio: ![caption](/audio/journal/clip.m4a) renders a native audio player
      if (/\.(m4a|mp3|aac|ogg)$/i.test(src)) {
        const caption = img[1].replace(/"/g, '&quot;');
        html.push(
          `<figure class="my-8 border border-bone bg-ivory px-5 py-4">` +
            (img[1] ? `<figcaption class="mb-3 text-sm text-navy/70">${inline(img[1])}</figcaption>` : '') +
            `<audio src="${src}" controls preload="none" aria-label="${caption}" class="w-full"></audio>` +
            '</figure>',
        );
        continue;
      }
      if (/\.(mp4|webm)$/i.test(src)) {
        const caption = img[1].replace(/"/g, '&quot;');
        const posterAttr = poster ? ` poster="${poster}"` : '';
        html.push(
          `<figure class="my-10"><video src="${src}"${posterAttr} controls playsinline muted preload="metadata" aria-label="${caption}" class="w-full max-h-[80vh] bg-navy border border-bone"></video>` +
            (img[1] ? `<figcaption class="mt-3 text-sm text-navy/70">${inline(img[1])}</figcaption>` : '') +
            '</figure>',
        );
        continue;
      }
      html.push(`<img src="${img[2]}" alt="${img[1]}" loading="lazy" class="w-full my-10 border border-bone" />`);
      continue;
    }

    // Paragraph text
    if (state !== 'p') {
      close();
      html.push('<p class="leading-relaxed text-navy/85 mb-6">');
      state = 'p';
    } else {
      html.push(' ');
    }
    html.push(inline(t));
  }

  close();
  return html.join('');
}

// ---------------------------------------------------------------------------
// Post metadata access & on-demand body loading
// ---------------------------------------------------------------------------
const htmlCache = new Map<string, string>();

export const allPosts: PostMeta[] = journalIndex as PostMeta[];

export function getAllPosts(): PostMeta[] {
  return allPosts;
}

export function getPostBySlug(slug: string): PostMeta | undefined {
  return allPosts.find((p) => p.slug === slug);
}

export function getCachedPostHtml(slug: string): string | undefined {
  return htmlCache.get(slug);
}

export async function loadPostHtml(slug: string): Promise<string> {
  const cached = htmlCache.get(slug);
  if (cached) return cached;

  const meta = getPostBySlug(slug);
  if (!meta) return '';

  const filename = meta.filename || `${slug}.md`;
  const loaderKey = `../content/journal/${filename}`;
  const loader = postLoaders[loaderKey];
  if (!loader) return '';

  const raw = await loadChunk(loader);
  const { body } = parseFrontmatter(raw);
  const html = markdownToHtml(body);
  htmlCache.set(slug, html);
  return html;
}
