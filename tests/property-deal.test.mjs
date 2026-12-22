import assert from 'node:assert/strict';
import test from 'node:test';
import { buildDealProperties, syncPropertyDeal, PROPERTY_PIPELINE, PROPERTY_STAGE_NEW } from '../netlify/functions/_shared/propertyDeal.mjs';

const job = (form = 'cooperation-register', fields = {}) => ({
  key: 'k', form, contactId: '101',
  fields: { email: 'ana@example.com', country: 'Spain', regionCity: 'Marbella', propertyType: 'Villa', askingPrice: '2.500.000', currency: 'EUR', feePercent: '3,5', feePayer: 'Owner', offerValidUntil: '2027-06-30', listingLink: 'https://example.com/villa', ...fields },
});
const api = (over = {}) => ({ calls: [], appHost: 'app-eu1.hubspot.com',
  async createDeal(p, c) { this.calls.push(['deal', p, c]); return { id: '900' }; },
  async portalId() { return '4242'; }, ...over });
const drive = (info, found) => ({ configured: true, linked: [],
  async info() { return info; }, async lookupProperty() { return found; },
  async linkHubspot(p) { this.linked.push(p); return true; } });

test('deal fields come from the form and never include contact details', () => {
  const p = buildDealProperties(job(), { propertyId: 'HP-20261221-AB12C', folderUrl: 'https://drive.google.com/drive/folders/abc' }, '77');
  assert.equal(p.dealname, 'HP-20261221-AB12C · Villa · Marbella');
  assert.equal(p.pipeline, PROPERTY_PIPELINE); assert.equal(p.dealstage, PROPERTY_STAGE_NEW);
  assert.equal(p.sp_asking_price, '2500000'); assert.equal(p.sp_buyer_agent_fee_pct, '3.5');
  assert.equal(p.sp_price_currency, 'EUR'); assert.equal(p.sp_offer_valid_until, '2027-06-30');
  assert.equal(p.sp_drive_photos_folder, 'https://drive.google.com/drive/folders/abc');
  assert.equal(p.hubspot_owner_id, '77'); assert.ok(!JSON.stringify(p).includes('ana@example.com'));
});

test('a property row from the script gives the deal its ID and gets the deal link back', async () => {
  const a = api(); const d = drive({ version: 4 }, { success: true, found: true, propertyId: 'HP-20261221-AB12C', folderUrl: '' });
  const j = job(); const saves = [];
  await syncPropertyDeal(j, a, d, async x => saves.push({ ...x }), '77');
  assert.equal(j.dealId, '900'); assert.equal(j.propertyId, 'HP-20261221-AB12C'); assert.equal(j.propertyDeal, 'created');
  assert.equal(a.calls[0][2], '101');
  assert.deepEqual(d.linked, [{ propertyId: 'HP-20261221-AB12C', recordUrl: 'https://app-eu1.hubspot.com/contacts/4242/record/0-3/900' }]);
  await syncPropertyDeal(j, a, d, async () => {}, '77');
  assert.equal(a.calls.length, 1, 'never a second deal');
});

test('a submission the script does not count as a property gets no deal', async () => {
  const a = api(); const j = job('global-desk-listing', { listPath: 'materials' });
  await syncPropertyDeal(j, a, drive({ version: 4 }, { success: true, found: false }), async () => {});
  assert.equal(j.propertyDeal, 'not_a_property'); assert.equal(a.calls.length, 0);
});

test('an older script still gets a deal from the form fields, without a Property ID', async () => {
  const a = api(); const j = job('ranch-listing', { location: 'Baztan', country: 'Spain' });
  await syncPropertyDeal(j, a, drive({ version: 3 }, null), async () => {});
  assert.equal(j.propertyDeal, 'created'); assert.equal(a.calls[0][1].dealname, 'Ranch · Baztan'); assert.ok(!a.calls[0][1].sp_property_id);
});

test('a refused deal is recorded and never blocks the lead', async () => {
  const a = api({ async createDeal() { throw Object.assign(new Error('HubSpot HTTP 403'), { status: 403 }); } });
  const j = job();
  await syncPropertyDeal(j, a, drive({ version: 4 }, { success: true, found: true, propertyId: 'HP-20261221-AB12C' }), async () => {});
  assert.equal(j.propertyDeal, 'failed'); assert.match(j.dealError, /403/);
});

test('other forms and leads without a contact are left alone', async () => {
  const a = api(); const j = job('seller-intake');
  await syncPropertyDeal(j, a, drive({ version: 4 }, {}), async () => {});
  assert.equal(j.propertyDeal, undefined); assert.equal(a.calls.length, 0);
});
