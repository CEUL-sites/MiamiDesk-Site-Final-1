// Shared page shell for the public PDF briefs. Each page is one fixed Letter
// sheet, so nothing can split across pages; the renderer fails if a sheet overflows.
import { CONTACT, NAR_MEMBERSHIP_NOTICE, PUBLIC_COMPLIANCE } from "../../src/constants";

export interface Brief {
  /** File name under public/. Linked from LEAD_MAGNETS, lead-acknowledgment.ts and sent emails: do not rename. */
  file: string;
  title: string;
  html: string;
}

export interface Cover {
  photo: string;
  /** CSS object-position for the photo. */
  focus: string;
  title: string;
  second: string;
  lead: string;
  edition: string;
}

const FONTS =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Raleway:wght@400;500;600;700&display=block";

const CSS = `
@page { size: 8.5in 11in; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font: 500 10.6pt/1.58 "Raleway"; color: #34425b; font-variant-numeric: lining-nums; background: #fff; }
a { color: inherit; text-decoration: underline; text-decoration-color: #b08d57; text-underline-offset: 2pt; }
.contact a { white-space: nowrap; }
strong { font-weight: 700; color: #0b1e3f; }

.page { position: relative; width: 8.5in; height: 11in; padding: 0.8in 0.85in 0.95in; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
.foot { position: absolute; left: 0.85in; right: 0.85in; bottom: 0.48in; display: flex; justify-content: space-between; font-size: 8pt; line-height: 1.4; color: #5b6880; }

h1, h2, h3 { font-family: "Playfair Display"; font-weight: 500; color: #0b1e3f; line-height: 1.18; text-wrap: balance; }
.page h2 { font-size: 25pt; margin-bottom: 14pt; }
.page h3 { font-size: 15pt; margin-bottom: 5pt; }
.page h2 + p, .lead { font-size: 11.6pt; }
p + p { margin-top: 9pt; }
.gap { margin-top: 24pt; }
.note { font-size: 8.8pt; line-height: 1.55; color: #53617a; margin-top: 12pt; }

table { width: 100%; border-collapse: collapse; margin-top: 16pt; }
th, td { text-align: left; vertical-align: top; padding: 8.5pt 12pt 8.5pt 0; border-top: 0.75pt solid #d9d3c7; }
tr:last-child > * { border-bottom: 0.75pt solid #d9d3c7; }
tbody th { font-weight: 700; color: #0b1e3f; width: 32%; }
thead th { font-size: 8.8pt; line-height: 1.35; font-weight: 600; color: #53617a; vertical-align: bottom; border-top: 0; padding-bottom: 6pt; }
.num td, .num thead th:not(:first-child) { text-align: right; white-space: nowrap; padding-right: 0; padding-left: 10pt; }
.num tbody th { width: 22%; }
.num tbody td:nth-child(5), .num thead tr:not(.group) th:nth-child(5) { padding-left: 26pt; }
.num .group th { padding-bottom: 0; font-size: 10pt; font-weight: 700; color: #0b1e3f; }

.market { margin-top: 20pt; padding-top: 16pt; border-top: 0.75pt solid #d9d3c7; }
.market:first-of-type { margin-top: 6pt; }
.check { margin-top: 6pt; }

.steps { list-style: none; counter-reset: s; margin-top: 14pt; }
.steps li { counter-increment: s; position: relative; padding: 9pt 0 9pt 38pt; border-top: 0.75pt solid #d9d3c7; }
.steps li::before { content: counter(s); position: absolute; left: 0; top: 5pt; font: 500 19pt/1.2 "Playfair Display"; font-variant-numeric: lining-nums; color: #8a6a36; }
.steps strong { display: block; }

.figures { display: grid; grid-template-columns: 1fr 1fr; column-gap: 34pt; margin-top: 14pt; }
.figures div { padding: 11pt 0; border-top: 0.75pt solid #d9d3c7; }
.figures b { display: block; font: 500 27pt/1.15 "Playfair Display"; font-variant-numeric: lining-nums; color: #0b1e3f; white-space: nowrap; }

ul.plain { list-style: none; margin-top: 10pt; }
ul.plain li { padding: 7pt 0; border-top: 0.75pt solid #d9d3c7; }
.contact { margin-top: 18pt; padding: 18pt 20pt; background: #0b1e3f; color: #fff; }
.contact p { font-size: 11.4pt; line-height: 1.75; }
.contact strong { color: #fff; }
.legal { position: absolute; left: 0.85in; right: 0.85in; bottom: 0.78in; padding-top: 10pt; border-top: 0.75pt solid #d9d3c7; font-size: 8.2pt; line-height: 1.55; color: #53617a; }
.legal p + p { margin-top: 5pt; }

.cover { padding: 0; background: #0b1e3f; color: #fff; }
.cover img { display: block; width: 100%; height: 5.35in; object-fit: cover; }
.cover .in { padding: 0.55in 0.85in 0; }
.cover h1 { font-size: 40pt; font-weight: 400; color: #fff; line-height: 1.1; }
.cover h1 span { display: block; color: #e6c88f; }
.cover .lead { margin-top: 18pt; max-width: 6in; font-size: 12.6pt; line-height: 1.55; color: #e4e9f0; }
.cover .edition { margin-top: 14pt; color: #cbd5e0; }
.cover .foot { color: #cbd5e0; font-size: 8.6pt; display: block; }
`;

const IDENTITY = `${CONTACT.licenseDisplay} · ${CONTACT.brokerage}`;

export const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;

export function contactBlock(intro: string): string {
  return `<div class="contact"><p>${intro}</p>
    <p><strong>WhatsApp and phone</strong> ${link(CONTACT.whatsappHello, CONTACT.phoneUS)}<br>
    <strong>Email</strong> ${link(`mailto:${CONTACT.email}`, CONTACT.email)}</p></div>`;
}

export function legalBlock(disclaimer: string): string {
  return `<div class="legal"><p>${disclaimer}</p><p>${PUBLIC_COMPLIANCE} ${NAR_MEMBERSHIP_NOTICE}</p></div>`;
}

export function document(title: string, cover: Cover, pages: string[]): string {
  const sheets = pages.map(
    (body, i) => `<section class="page">${body}<div class="foot"><span>${IDENTITY}</span><span>${i + 2}</span></div></section>`,
  );
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<meta name="author" content="${IDENTITY}"><link rel="stylesheet" href="${FONTS}"><style>${CSS}</style></head><body>
<section class="page cover"><img src="${cover.photo}" alt="" style="object-position:${cover.focus}">
<div class="in"><h1>${cover.title} <span>${cover.second}</span></h1><p class="lead">${cover.lead}</p><p class="edition">${cover.edition}</p></div>
<div class="foot">${IDENTITY}<br>${CONTACT.phoneUS} · ${CONTACT.email}</div></section>
${sheets.join("\n")}</body></html>`;
}
