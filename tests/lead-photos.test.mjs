import test from 'node:test';
import assert from 'node:assert/strict';
import { attachLeadPhotos, isPhotoBatch, purgeOldPhotoBatches, sniffImageType, photoKey, makeDriveClient, PHOTO_RETENTION_MS } from '../netlify/functions/_shared/leadPhotos.mjs';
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

function fakeApi() {
  const notes = [];
  return {
    notes,
    createNote: async (properties, contactId, referredContactId) => {
      notes.push({ properties, contactId, referredContactId });
      return { id: `note-${notes.length}` };
    },
  };
}

const FOLDER = 'https://drive.google.com/drive/folders/abc123';
function fakeDrive({ ready = true, fail = null } = {}) {
  const saved = [];
  return {
    saved, configured: true,
    ready: async () => ready,
    savePhoto: async payload => {
      if (fail) throw new Error(fail);
      saved.push(payload);
      return { success: true, folderUrl: FOLDER, fileId: `drive-${saved.length}` };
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

test('photos are saved to one Drive folder, flagged on the contact with the link, and leave the holding store', async () => {
  const store = photoStore({ [photoKey(BATCH, 1)]: JPEG, [photoKey(BATCH, 3)]: PNG });
  const api = fakeApi();
  const drive = fakeDrive();
  const j = job({ email: 'seller@example.com' });
  let saves = 0;
  await attachLeadPhotos(j, api, store, async () => { saves++; }, 'owner-1', Infinity, drive);
  assert.equal(j.photos, 'saved_to_drive');
  assert.deepEqual(drive.saved.map(p => [p.batch, p.index, p.fileName, p.mimeType]), [
    [BATCH, 1, '2026-12-15-123-main-st-weston-1.jpg', 'image/jpeg'],
    [BATCH, 3, '2026-12-15-123-main-st-weston-3.png', 'image/png'],
  ]);
  assert.equal(Buffer.from(drive.saved[0].data, 'base64').length, JPEG.byteLength);
  assert.deepEqual(drive.saved[0].lead, { form: 'seller-hero', name: 'Test Seller', email: 'seller@example.com', phone: '', address: '123 Main St, Weston', date: '2026-12-15' });
  assert.equal(api.notes.length, 1);
  assert.equal(api.notes[0].properties.hs_attachment_ids, undefined, 'no files go to HubSpot');
  assert.equal(api.notes[0].properties.hubspot_owner_id, 'owner-1');
  assert.equal(api.notes[0].contactId, 'c1');
  assert.match(api.notes[0].properties.hs_note_body, /2 photos sent with the website form \(seller-hero\) · 123 Main St, Weston · saved in Google Drive/);
  assert.ok(api.notes[0].properties.hs_note_body.includes(`href="${FOLDER}"`));
  assert.equal(store.data.size, 0);
  assert.ok(saves >= 3);
  // A second run does nothing.
  await attachLeadPhotos(j, api, store, async () => {}, '', Infinity, drive);
  assert.equal(drive.saved.length, 2);
  assert.equal(api.notes.length, 1);
});

test('at most five photos are saved even if more slots were used', async () => {
  const entries = {};
  for (let i = 1; i <= 7; i++) entries[photoKey(BATCH, i)] = JPEG;
  const drive = fakeDrive();
  const j = job();
  await attachLeadPhotos(j, fakeApi(), photoStore(entries), async () => {}, '', Infinity, drive);
  assert.equal(drive.saved.length, 5);
  assert.match(j.photoDriveIds && Object.keys(j.photoDriveIds).join(','), /^1,2,3,4,5$/);
});

test('a lead without photos, or with a forged batch id, never reaches Drive or HubSpot', async () => {
  const api = fakeApi();
  const drive = fakeDrive();
  const none = job({ photoBatch: '' });
  await attachLeadPhotos(none, api, photoStore(), async () => {}, '', Infinity, drive);
  assert.equal(none.photos, undefined);
  const forged = job({ photoBatch: '../../other' });
  await attachLeadPhotos(forged, api, photoStore(), async () => {}, '', Infinity, drive);
  assert.equal(forged.photos, 'invalid_batch');
  const empty = job();
  await attachLeadPhotos(empty, api, photoStore(), async () => {}, '', Infinity, drive);
  assert.equal(empty.photos, 'none_found');
  assert.equal(drive.saved.length + api.notes.length, 0);
});

test('until the Drive script is deployed, photos wait without using up a try', async () => {
  const store = photoStore({ [photoKey(BATCH, 1)]: JPEG });
  const api = fakeApi();
  const j = job();
  for (let i = 0; i < 8; i++) {
    await assert.rejects(attachLeadPhotos(j, api, store, async () => {}, '', Infinity, fakeDrive({ ready: false })), e => e.photoRetry && e.photoWaiting);
  }
  assert.equal(j.photos, undefined);
  assert.equal(j.photoAttempts, undefined);
  assert.equal(j.photoWaiting, 'drive_script_not_ready');
  assert.equal(api.notes.length, 0);
  const drive = fakeDrive();
  await attachLeadPhotos(j, api, store, async () => {}, '', Infinity, drive);
  assert.equal(j.photos, 'saved_to_drive');
  assert.equal(j.photoWaiting, undefined);
  assert.equal(drive.saved.length, 1);
});

test('a Drive error retries, then gives up after five tries with a note on the contact', async () => {
  const store = photoStore({ [photoKey(BATCH, 1)]: JPEG });
  const api = fakeApi();
  const drive = fakeDrive({ fail: 'Drive script: quota' });
  const j = job();
  for (let i = 1; i < 5; i++) {
    await assert.rejects(attachLeadPhotos(j, api, store, async () => {}, '', Infinity, drive), e => e.photoRetry === true);
    assert.equal(j.photos, undefined);
  }
  await attachLeadPhotos(j, api, store, async () => {}, '', Infinity, drive);
  assert.equal(j.photos, 'failed');
  assert.equal(api.notes.length, 1);
  assert.match(api.notes[0].properties.hs_note_body, /Property photos not saved/);
  assert.equal(store.data.size, 1, 'photos stay until the purge');
});

test('the Drive client checks the script version first and posts one photo at a time', async () => {
  const calls = [];
  const fetchOk = async (url, init) => {
    calls.push({ url, method: init.method, body: init.body });
    if (init.method === 'GET') return Response.json({ ok: true, photos: true });
    return Response.json({ success: true, folderUrl: FOLDER, fileId: 'f9' });
  };
  const drive = makeDriveClient('https://script.google.com/macros/s/x/exec', fetchOk);
  assert.equal(await drive.ready(), true);
  const out = await drive.savePhoto({ batch: BATCH, index: 1, fileName: 'a.jpg', mimeType: 'image/jpeg', data: 'AA==', lead: {} });
  assert.equal(out.folderUrl, FOLDER);
  assert.equal(JSON.parse(calls[1].body).action, 'savePhoto');
  // An older script without doGet answers with an HTML page: not ready, nothing posted.
  const old = makeDriveClient('https://script.google.com/macros/s/x/exec', async () => new Response('<html>Script function not found: doGet</html>'));
  assert.equal(await old.ready(), false);
  assert.equal(await makeDriveClient('').ready(), false);
  const err = makeDriveClient('u', async () => Response.json({ error: 'boom' }));
  await assert.rejects(err.savePhoto({}), /boom/);
});

test('photos older than the retention window are purged', async () => {
  const old = batchAt(NOW - PHOTO_RETENTION_MS - 1000);
  const store = photoStore({ [photoKey(old, 1)]: JPEG, [photoKey(BATCH, 1)]: JPEG, 'junk/1': JPEG });
  const removed = await purgeOldPhotoBatches(store, NOW);
  assert.equal(removed, 2);
  assert.deepEqual([...store.data.keys()], [photoKey(BATCH, 1)]);
});
