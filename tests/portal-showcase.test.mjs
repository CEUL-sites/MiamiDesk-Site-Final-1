import assert from 'node:assert/strict';
import test from 'node:test';
import { sanitizePortal, decodePortalPhoto } from '../netlify/functions/_shared/portalShowcase.mjs';

const row = over => ({ id: 'HP-20261221-AB12C', country: 'Spain', region: 'Marbella', type: 'Villa', price: '2500000', currency: 'EUR', bedrooms: '5', headline: 'Villa near the coast', photos: ['FILE3abcdefghij'], ...over });

test('only the public fields reach a visitor', () => {
  const [p] = sanitizePortal({ properties: [row({ email: 'ana@example.com', phone: '+34 600 000 000', fee: '3%', contact: 'Ana' })] });
  assert.deepEqual(Object.keys(p).sort(), ['bathrooms', 'bedrooms', 'builtArea', 'country', 'currency', 'headline', 'id', 'photos', 'plotArea', 'plotUnit', 'price', 'region', 'type']);
  assert.ok(!JSON.stringify(p).includes('ana@'));
});

test('contact details and fee percentages are removed from free text', () => {
  const [p] = sanitizePortal({ properties: [row({ headline: 'Call +34 600 123 456 or ana@x.es, 3% fee, see https://x.es' })] });
  assert.ok(!/600|@|%|https/.test(p.headline), p.headline);
});

test('Florida properties, rows without photos and bad ids never show', () => {
  const out = sanitizePortal({ properties: [
    row({ id: 'HP-20261221-FL001', country: 'United States', region: 'Weston, FL' }),
    row({ id: 'HP-20261221-FL002', region: 'Miami, Florida' }),
    row({ id: 'HP-20261221-NOPIC', photos: [] }),
    row({ id: 'bad' }),
    row(),
  ] });
  assert.deepEqual(out.map(p => p.id), ['HP-20261221-AB12C']);
});

test('photos are images only', () => {
  assert.equal(decodePortalPhoto({ success: true, mimeType: 'text/html', data: 'eA==' }), null);
  assert.equal(decodePortalPhoto({ success: true, mimeType: 'image/jpeg', data: 'eA==' }).type, 'image/jpeg');
});
