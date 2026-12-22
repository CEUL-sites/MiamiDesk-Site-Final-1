import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { CONTACT, isSpainLineRoute, isSpainMarketRoute, spainMarketWhatsapp } from '../src/constants';

// Carlos, December 22, 2026: one number everywhere, +1 954-865-6622. Only the
// GILMAR Spain desk (page, form, thank-you page, confirmation email) keeps +34.
const SPAIN_NUMBER = /646[\s.\-]?85[\s.\-]?3[\s.\-]?0[\s.\-]?78/;

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name).replaceAll('\\', '/');
    return entry.isDirectory() ? files(path) : /\.(tsx?|mjs|md|txt|html|json)$/.test(path) ? [path] : [];
  });

const source = [...files('src'), ...files('netlify/functions'), ...files('public'), 'index.html', 'scripts/daily-journal-publisher.mjs'];

test('the Spain number is written only in the shared settings and the GILMAR confirmation email', () => {
  const found = source.filter((path) => SPAIN_NUMBER.test(readFileSync(path, 'utf8')));
  assert.deepEqual(found.sort(), ['netlify/functions/lead-acknowledgment.ts', 'src/constants.ts']);
  const email = readFileSync('netlify/functions/lead-acknowledgment.ts', 'utf8');
  assert.equal(email.split('${WHATSAPP_ES}').length - 1, 2, 'only the two GILMAR lines (Spanish and English) use it');
});

test('only GILMAR pieces and the shared page frame use the Spain contact settings', () => {
  const users = files('src').filter((path) => /CONTACT\.(phoneSpain|whatsappSpain)\w*/.test(
    readFileSync(path, 'utf8').replaceAll(/CONTACT\.whatsappSpainOwner(Es)?/g, ''),
  ));
  assert.deepEqual(users.sort(), [
    'src/components/Footer.tsx',
    'src/components/SEO/SchemaOrg.tsx',
    'src/components/forms/BuyerMandateForm.tsx',
    'src/constants.ts',
    'src/pages/thanks/BuyerThanksPage.tsx',
  ]);
});

test('pages for owners and agencies in Spain open WhatsApp on the US line', () => {
  for (const route of ['/spain-mls-listing', '/es/venta-de-fincas-rusticas', '/vender-madrid', '/vender-marbella', '/vender-costa-blanca', '/vender-ibiza', '/vender-barcelona', '/vender-valencia/']) {
    assert(isSpainMarketRoute(route), route);
    assert(!isSpainLineRoute(route), route);
    assert.match(spainMarketWhatsapp(route), /^https:\/\/wa\.me\/19548656622\?text=/, route);
  }
  assert(isSpainLineRoute('/gilmar-spain') && isSpainLineRoute('/gilmar-spain/'));
  assert.equal(spainMarketWhatsapp('/gilmar-spain'), CONTACT.whatsappSpain);
});
