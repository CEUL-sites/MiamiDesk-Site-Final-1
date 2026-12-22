import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { LeadForm } from '../src/components/LeadForm';
import { Footer } from '../src/components/Footer';
import { HeroSellerForm } from '../src/components/HeroSellerForm';
import { MarketPulse } from '../src/components/MarketPulse';
import { Distribution } from '../src/components/Distribution';
import { MarketingReel3D } from '../src/components/MarketingReel3D';
import { WhatsAppFloat } from '../src/components/WhatsAppFloat';
import { isSpainMarketRoute } from '../src/constants';

test('footer shows only the US line, except on the GILMAR Spain desk', () => {
 for (const route of ['/', '/sell-weston', '/es/vender-doral', '/global-desk', '/es/spain-desk', '/spain-mls-listing', '/vender-madrid', '/es/venta-de-fincas-rusticas']) {
  const html = renderToStaticMarkup(<MemoryRouter initialEntries={[route]}><Footer /></MemoryRouter>);
  assert(!html.includes('34646853078'), route);
  assert(html.includes('SL705771') && html.includes('Equal Housing Opportunity'));
 }
 const html = renderToStaticMarkup(<MemoryRouter initialEntries={['/gilmar-spain']}><Footer /></MemoryRouter>);
 assert(html.includes('34646853078'));
 for (const route of ['/global-desk', '/es/spain-desk']) {
  assert.match(renderToStaticMarkup(<MemoryRouter initialEntries={[route]}><WhatsAppFloat /></MemoryRouter>), /wa\.me\/19548656622/);
 }
 assert(!isSpainMarketRoute('/es/vender-brickell'));
});

test('honeypot has no instruction text or keyboard focus', () => {
 const html = renderToStaticMarkup(<HeroSellerForm compact progressiveDesktop />);
 assert(!html.includes("Don&#x27;t fill this out"));
 assert.match(html, /<input(?=[^>]*name="bot-field")(?=[^>]*tabindex="-1")[^>]*>/);
});

test('market pulse labels each segment period and provides pricing advice', () => {
 const html = renderToStaticMarkup(<MemoryRouter><MarketPulse /></MemoryRouter>);
 assert.match(html, /May 2026|Q2 2026|Q3 2026/);
 assert.match(html, /Seller strategy/);
 assert.match(html, /Source review/);
});

test('homepage distribution exposes the complete approved infrastructure in both languages', () => {
 for (const lang of ['en', 'es'] as const) {
  const html = renderToStaticMarkup(<Distribution lang={lang} />);
  for (const metric of ['93,000', '200+', '260+', '437+', '3,500+']) {
   assert(html.includes(metric), `${lang}: missing visible distribution figure ${metric}`);
  }
  assert(html.includes(lang === 'en' ? '19 Florida office locations' : '19 ubicaciones en Florida'));
  // Compliance rule 1: the association's volume figure is not displayed.
  assert(!/\$69|69 Billion|69 mil millones/.test(html), `${lang}: association volume figure must not be displayed`);
 }
});

test('homepage distribution and media CTAs return to the unified seller form', () => {
 for (const lang of ['en', 'es'] as const) {
  for (const component of [<Distribution lang={lang} />, <MarketingReel3D lang={lang} />]) {
   const html = renderToStaticMarkup(component);
   assert.match(html, /href="#list-here" class="story-cta/);
   assert(!html.includes('/sell#contact') && !html.includes('/es/vender#contact'));
  }
 }
});

test('shared media supports a page-specific contact target', () => {
 const html = renderToStaticMarkup(<MarketingReel3D ctaHref="#contact" />);
 assert.match(html, /href="#contact" class="story-cta/);
 assert(!html.includes('href="#list-here" class="story-cta'));
});


test('contact inquiry uses a section heading directly below the page h1', () => {
 const html = renderToStaticMarkup(<LeadForm topic="buyer" compactHeading />);
 assert.match(html, /<h2[^>]*>Write to Carlos<\/h2>/);
 assert.match(html, /What are you looking for\?/);
});
