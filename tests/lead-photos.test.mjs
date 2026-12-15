import test from 'node:test';
import assert from 'node:assert/strict';
import { attachLeadPhotos, isPhotoBatch, purgeOldPhotoBatches, sniffImageType, photoKey, PHOTO_RETENTION_MS } from '../netlify/functions/_shared/leadPhotos.mjs';
import { HubSpotClient } from '../netlify/functions/_shared/hubspotSync.mjs';

const NOW = Date.UTC(2026, 11, 15, 12);
const batchAt = (at, uuid = '3f2b8c1e-7a4d-4b9e-9c2f-1a2b3c4d5e6f') => `${at}-${uuid}`;
const BATCH = batchAt(NOW);
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 0, 0, 1]);
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0x0d, 0x49, 0x48, 0x44, 0x52]);

function photoStore(entries = {}) {
  const data = new Map(Object.entries(entries));
  return {
    data,
    list: async ({ prefix = '' } = {}) => ({ blobs: [...data.keys()].filter(k => k.startsWith(prefix)).map(key => ({ key })) }),
    get: async k => (data.has(k) ? data.get(k).slice().buffer : null),
    delete: async k => { data.delete(k); },
  };
}

function fakeApi({ failUpload = null } = {}) {
  const uploads = [], notes = [];
  let next = 1;
  return {
    uploads, notes,
    uploadFile: async (bytes, name, type, folder) => {
      if (failUpload) throw Object.assign(new Error(`HubSpot file HTTP ${failUpload}`), { status: failUpload });
      uploads.push({ name, type, folder, size: bytes.byteLength });
      return { id: `file-${next++}` };
    },
    createNote: async (properties, contactId, referredContactId) => {
      notes.push({ properties, contactId, referredContactId });
      return { id: `note-${notes.length}` };
    },
  };
}

const job = (fields = {}) => ({ key: 'k1', form: 'seller-hero', at: new Date(NOW).toISOString(), contactId: 'c1', fields: { name: 'Test Seller', propertyAddress: '123 Main St, Weston', photoBatch: BATCH, ...fields } });

test('batch ids must be a 13-digit time plus a v4 uuid, and recent when checked against now', () => {
  assert.ok(isPhotoBatch(BATCH));
  assert.ok(isPhotoBatch(BATCH, NOW + 60_000));
  assert.ok(!isPhotoBatch(BATCH, NOW + 2 * 24 * 60 * 60 * 1000), 'two days old is refused for upload');
  assert.ok(!isPhotoBatch('123-abc'));
  assert.ok(!isPhotoBatch(`${NOW}-3f2b8c1e-7a4d-1b9e-9c2f-1a2b3c4d5e6f`), 'not a v4 uuid');
  assert.ok(!isPhotoBatch(`${BATCH}/../x`));
});

test('only real image bytes are accepted', () => {
  assert.equal(sniffImageType(JPEG).type, 'image/jpeg');
  assert.equal(sniffImageType(PNG).type, 'image/png');
  assert.equal(sniffImageType(new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50])).type, 'image/webp');
  assert.equal(sniffImageType(new Uint8Array([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x63])).type, 'image/heic');
  assert.equal(sniffImageType(new TextEncoder().encode('%PDF-1.7 not an image')), null);
  assert.equal(sniffImageType(new TextEncoder().encode('<svg onload=alert(1)>')), null);
});

test('photos upload privately, attach to the contact in one note, and leave the holding store', async () => {
  const store = photoStore({ [photoKey(BATCH, 1)]: JPEG, [photoKey(BATCH, 3)]: PNG });
  const api = fakeApi();
  const j = job();
  let saves = 0;
  await attachLeadPhotos(j, api, store, async () => { saves++; }, 'owner-1');
  assert.equal(j.photos, 'attached');
  assert.deepEqual(api.uploads.map(u => [u.name, u.type, u.folder]), [
    ['2026-12-15-123-main-st-weston-1.jpg', 'image/jpeg', '/Website property photos'],
    ['2026-12-15-123-main-st-weston-3.png', 'image/png', '/Website property photos'],
  ]);
  assert.equal(api.notes.length, 1);
  assert.equal(api.notes[0].properties.hs_attachment_ids, 'file-1;file-2');
  assert.equal(api.notes[0].properties.hubspot_owner_id, 'owner-1');
  assert.equal(api.notes[0].contactId, 'c1');
  assert.match(api.notes[0].properties.hs_note_body, /2 photos sent with the website form \(seller-hero\) · 123 Main St, Weston/);
  assert.equal(store.data.size, 0);
  assert.ok(saves >= 3);
  // A second run does nothing.
  await attachLeadPhotos(j, api, store, async () => {});
  assert.equal(api.uploads.length, 2);
  assert.equal(api.notes.length, 1);
});

test('at most five photos attach even if more slots were used', async () => {
  const entries = {};
  for (let i = 1; i <= 7; i++) entries[photoKey(BATCH, i)] = JPEG;
  const api = fakeApi();
  const j = job();
  await attachLeadPhotos(j, api, photoStore(entries), async () => {});
  assert.equal(api.uploads.length, 5);
  assert.equal(api.notes[0].properties.hs_attachment_ids.split(';').length, 5);
});

test('a lead without photos, or with a forged batch id, never touches HubSpot files', async () => {
  const api = fakeApi();
  const none = job({ photoBatch: '' });
  await attachLeadPhotos(none, api, photoStore(), async () => {});
  assert.equal(none.photos, undefined);
  const forged = job({ photoBatch: '../../other' });
  await attachLeadPhotos(forged, api, photoStore(), async () => {});
  assert.equal(forged.photos, 'invalid_batch');
  const empty = job();
  await attachLeadPhotos(empty, api, photoStore(), async () => {});
  assert.equal(empty.photos, 'none_found');
  assert.equal(api.uploads.length + api.notes.length, 0);
});

test('a missing files permission stops at once and leaves a note on the contact', async () => {
  const store = photoStore({ [photoKey(BATCH, 1)]: JPEG });
  const api = fakeApi({ failUpload: 403 });
  const j = job();
  await attachLeadPhotos(j, api, store, async () => {});
  assert.equal(j.photos, 'failed_http_403');
  assert.equal(api.notes.length, 1);
  assert.match(api.notes[0].properties.hs_note_body, /Property photos not attached/);
  assert.match(api.notes[0].properties.hs_note_body, /"files" scope/);
  assert.equal(store.data.size, 1, 'photos stay until the purge');
});

test('a temporary HubSpot error retries, then gives up after five tries', async () => {
  const store = photoStore({ [photoKey(BATCH, 1)]: JPEG });
  const api = fakeApi({ failUpload: 503 });
  const j = job();
  for (let i = 1; i < 5; i++) {
    await assert.rejects(attachLeadPhotos(j, api, store, async () => {}), e => e.photoRetry === true);
    assert.equal(j.photos, undefined);
  }
  await attachLeadPhotos(j, api, store, async () => {});
  assert.equal(j.photos, 'failed');
  assert.equal(api.notes.length, 1);
});

test('the uploader sends a private multipart file to the HubSpot Files API', async () => {
  let seen;
  const api = new HubSpotClient('token-x', async (url, init) => { seen = { url, init }; return Response.json({ id: '77' }); });
  const file = await api.uploadFile(JPEG, 'a.jpg', 'image/jpeg', '/Website property photos');
  assert.equal(file.id, '77');
  assert.equal(seen.url, 'https://api.hubapi.com/files/v3/files');
  assert.equal(seen.init.headers.Authorization, 'Bearer token-x');
  const body = seen.init.body;
  assert.equal(body.get('folderPath'), '/Website property photos');
  assert.equal(JSON.parse(body.get('options')).access, 'PRIVATE');
  assert.equal(body.get('file').size, JPEG.byteLength);
  const denied = new HubSpotClient('t', async () => new Response('{}', { status: 403 }));
  await assert.rejects(denied.uploadFile(JPEG, 'a.jpg', 'image/jpeg', '/x'), e => e.status === 403);
});

test('photos older than the retention window are purged', async () => {
  const old = batchAt(NOW - PHOTO_RETENTION_MS - 1000);
  const store = photoStore({ [photoKey(old, 1)]: JPEG, [photoKey(BATCH, 1)]: JPEG, 'junk/1': JPEG });
  const removed = await purgeOldPhotoBatches(store, NOW);
  assert.equal(removed, 2);
  assert.deepEqual([...store.data.keys()], [photoKey(BATCH, 1)]);
});
