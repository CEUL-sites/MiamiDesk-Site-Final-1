// ──────────────────────────────────────────────────────────────────────────
// Optional property photos sent with a lead form (up to MAX_LEAD_PHOTOS).
//
// Netlify Forms keeps only one file per file field and caps a submission at
// 8 MB, so photos do not travel inside the form POST. Instead the browser
// resizes each photo and uploads it to the lead-photos function as soon as it
// is chosen. The function holds it in the `lead-photos` Blobs store under a
// batch id; the form then submits only `photoBatch` + `photoCount`, on both
// lead paths, so the lead itself never waits on or depends on the photos.
//
// The HubSpot sync worker files the batch AFTER the contact, note and task
// exist (attachLeadPhotos below): each photo is sent to Carlos's Google Apps
// Script web app (the same one that logs leads to the Sheet), which saves it
// into one Google Drive folder per lead. HubSpot gets only a flag: one
// "Property photos" note on the contact with the Drive folder link. Then the
// batch is deleted. A photo failure never blocks or re-sends a lead. Batches
// nobody filed (quarantined leads, abandoned forms, or a script that has not
// been updated yet) are purged after PHOTO_RETENTION_MS by the daily digest.
// ──────────────────────────────────────────────────────────────────────────

export const LEAD_PHOTO_STORE = 'lead-photos';
export const MAX_LEAD_PHOTOS = 5;
/** Upload slots per batch: a removed photo's slot is never reused, so re-picks get fresh ones. */
export const MAX_PHOTO_SLOTS = 9;
/** Per photo, after the browser has resized it. Netlify caps a function request at 6 MB. */
export const MAX_LEAD_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_RETENTION_MS = 14 * 24 * 60 * 60 * 1000;
export const MAX_PHOTO_ATTEMPTS = 5;

// <epoch ms>-<uuid v4>. The timestamp lets the purge age a batch from its key alone.
const BATCH_RE = /^(\d{13})-([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/;

/** True for a well-formed batch id. `now` given: also within a day of now (upload time). */
export function isPhotoBatch(value, now) {
  const m = typeof value === 'string' ? BATCH_RE.exec(value) : null;
  if (!m) return false;
  if (now === undefined) return true;
  return Math.abs(now - Number(m[1])) <= 24 * 60 * 60 * 1000;
}
export const batchCreatedAt = batch => Number(BATCH_RE.exec(batch)?.[1] ?? NaN);
export const photoKey = (batch, index) => `${batch}/${index}`;

/** Identify an image from its first bytes, never from the client's Content-Type. */
export function sniffImageType(bytes) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { type: 'image/jpeg', ext: 'jpg' };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { type: 'image/png', ext: 'png' };
  const ascii = (from, to) => String.fromCharCode(...b.subarray(from, to));
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return { type: 'image/webp', ext: 'webp' };
  if (ascii(4, 8) === 'ftyp' && /^(heic|heix|hevc|heim|heis|mif1|msf1)$/.test(ascii(8, 12))) return { type: 'image/heic', ext: 'heic' };
  return null;
}

const slug = v => String(v || '').normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
const escapeHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Address the photos belong to: the referred client's property for a client referral. */
function photoAddress(f) {
  return f.clientPropertyAddress || f.propertyAddress || f.location || f.regionCity || f.city || '';
}

/**
 * Client for the Apps Script web app (GOOGLE_SHEETS_WEBHOOK_URL).
 * ready(): the deployed script answers GET with { photos: true } only once it
 * has the Drive version; an older script has no doGet, so nothing is sent to it
 * (its doPost would add a blank Sheet row for every photo).
 * savePhoto(): one photo per POST, so a slow Drive write never loses progress.
 */
export function makeDriveClient(url, fetchImpl = fetch) {
  const call = async (init, deadline) => {
    const ms = Math.max(1000, Math.min(15_000, deadline - Date.now()));
    const res = await fetchImpl(url, { redirect: 'follow', signal: AbortSignal.timeout(ms), ...init });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch { /* an HTML error page */ }
    return { ok: res.ok, status: res.status, data };
  };
  return {
    configured: Boolean(url),
    async ready(deadline = Infinity) {
      if (!url) return false;
      const { ok, data } = await call({ method: 'GET' }, deadline);
      return Boolean(ok && data && data.photos === true);
    },
    /** { version, photos, portal } from the deployed script, or null. Version 4 adds folders, deals and the portal. */
    async info(deadline = Infinity) {
      if (!url) return null;
      const { ok, data } = await call({ method: 'GET' }, deadline);
      return ok && data && typeof data === 'object' ? { ...data, version: Number(data.version) || 0 } : null;
    },
    async lookupProperty(payload, deadline = Infinity) {
      const { ok, status, data } = await call({ method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'lookupProperty', ...payload }) }, deadline);
      if (!ok || !data?.success) throw new Error(`Drive script lookup ${ok ? String(data?.error || 'failed').slice(0, 80) : 'HTTP ' + status}`);
      return data;
    },
    async linkHubspot(payload, deadline = Infinity) {
      const { ok, data } = await call({ method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'linkHubspot', ...payload }) }, deadline);
      return Boolean(ok && data?.success);
    },
    async savePhoto(payload, deadline = Infinity) {
      const { ok, status, data } = await call({ method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'savePhoto', ...payload }) }, deadline);
      if (!ok) throw Object.assign(new Error(`Drive script HTTP ${status}`), { driveStatus: status });
      if (!data?.success || !data.folderUrl) throw new Error('Drive script: ' + String(data?.error || 'no folder link returned').slice(0, 120));
      return data;
    },
  };
}

const toBase64 = bytes => Buffer.from(bytes).toString('base64');
const DRIVE_FOLDER_RE = /^https:\/\/drive\.google\.com\/[A-Za-z0-9/_?=&.-]+$/;

/**
 * Save a job's photo batch to Google Drive and flag it on the HubSpot contact.
 * Never throws for a permanent problem; throws an error marked `photoRetry`
 * for a transient one so drainInquiries retries later (the lead itself is
 * already synced).
 *
 * Progress lives on the job (photoDriveIds, photoFolderUrl, photosNoteId) and
 * is saved after every step, so a retry never saves a photo twice or adds a
 * second note.
 */
export async function attachLeadPhotos(job, api, store, save, owner = '', deadline = Infinity, drive) {
  const batch = job.fields?.photoBatch;
  if (!batch || job.photos) return;
  if (!isPhotoBatch(batch)) { job.photos = 'invalid_batch'; await save(job); return; }

  job.photoDriveIds ||= {};
  const f = job.fields;
  const date = (job.at || new Date().toISOString()).slice(0, 10);
  const address = photoAddress(f);
  const base = [date, slug(address) || slug(f.name) || 'property'].join('-');
  let keys = [];
  try {
    const { blobs } = await store.list({ prefix: batch + '/' });
    keys = blobs.map(b => b.key)
      .filter(k => /^[1-9]$/.test(k.slice(batch.length + 1)))
      .sort()
      .slice(0, MAX_LEAD_PHOTOS);
    if (keys.length === 0 && Object.keys(job.photoDriveIds).length === 0) { job.photos = 'none_found'; await save(job); return; }

    const pending = keys.filter(k => !job.photoDriveIds[k.slice(batch.length + 1)]);
    if (pending.length) {
      // Until the Drive version of the script is deployed, the photos wait in
      // the holding store (no attempt is used up), so leads sent before the
      // redeploy are still filed afterwards, within the retention window.
      if (!drive?.configured || !(await drive.ready(deadline))) {
        job.photoWaiting = 'drive_script_not_ready';
        await save(job);
        throw Object.assign(new Error('Drive photo script not deployed yet'), { photoRetry: true, photoWaiting: true });
      }
      delete job.photoWaiting;
    }
    const lead = { form: job.form || '', name: f.name || '', email: f.email || '', phone: f.phone || '', address, date };
    for (const key of pending) {
      const index = key.slice(batch.length + 1);
      if (Date.now() > deadline - 8000) throw Object.assign(new Error('Photo upload budget reached'), { photoRetry: true });
      const bytes = await store.get(key, { type: 'arrayBuffer' });
      if (!bytes) continue;
      const kind = sniffImageType(new Uint8Array(bytes));
      if (!kind) continue;
      const saved = await drive.savePhoto({ batch, index: Number(index), fileName: `${base}-${index}.${kind.ext}`, mimeType: kind.type, data: toBase64(new Uint8Array(bytes)), lead }, deadline);
      if (!DRIVE_FOLDER_RE.test(saved.folderUrl)) throw new Error('Drive script returned an unexpected folder link');
      job.photoFolderUrl = saved.folderUrl;
      if (saved.folderName) job.photoFolderName = String(saved.folderName).slice(0, 160);
      if (/^HP-\d{8}-[A-Z0-9]{5}$/.test(String(saved.propertyId || ''))) job.propertyId ||= saved.propertyId;
      job.photoDriveIds[index] = String(saved.fileId || 'saved');
      await save(job);
    }
    const count = Object.keys(job.photoDriveIds).length;
    if (count === 0 || !job.photoFolderUrl) { job.photos = 'none_readable'; await save(job); return; }
    if (!job.photosNoteId) {
      const folder = job.photoFolderName ? `Drive folder <strong>${escapeHtml(job.photoFolderName)}</strong>` : 'Google Drive';
      const body = `<p><strong>Property photos</strong> · ${count} photo${count === 1 ? '' : 's'} sent with the website form (${escapeHtml(job.form)})${address ? ` · ${escapeHtml(address)}` : ''}${job.propertyId ? ` · Property ${escapeHtml(job.propertyId)}` : ''} · saved in ${folder}: <a href="${escapeHtml(job.photoFolderUrl)}">open the photo folder</a></p>`;
      const owned = owner ? { hubspot_owner_id: owner } : {};
      const note = await api.createNote({ hs_timestamp: new Date().toISOString(), hs_note_body: body, ...owned }, job.contactId, job.referredContactId);
      if (!note?.id) throw Object.assign(new Error('Photo note id missing'), { photoRetry: true });
      job.photosNoteId = String(note.id);
      await save(job);
    }
    // The property's deal (filed earlier in this sync) gets the folder link too.
    if (job.dealId && !job.dealFolderSet) {
      try { await api.updateDeal(job.dealId, { sp_drive_photos_folder: job.photoFolderUrl }); job.dealFolderSet = true; }
      catch { /* the note on the contact already carries the link */ }
    }
    job.photos = 'saved_to_drive';
    await save(job);
    await Promise.all(keys.map(k => store.delete(k).catch(() => {})));
  } catch (e) {
    if (e?.photoWaiting) throw e;
    job.photoAttempts = (job.photoAttempts || 0) + 1;
    job.photoError = String(e?.message || 'unknown').slice(0, 160);
    if (job.photoAttempts >= MAX_PHOTO_ATTEMPTS) {
      job.photos = 'failed';
      await save(job);
      // Tell Carlos on the contact itself, so photos never go missing silently.
      if (!job.photosNoteId) {
        try {
          const link = job.photoFolderUrl ? ` Some were saved: <a href="${escapeHtml(job.photoFolderUrl)}">open the photo folder</a>.` : '';
          await api.createNote({ hs_timestamp: new Date().toISOString(), hs_note_body: `<p><strong>Property photos not saved</strong> · The website form included photos, but they could not be saved to Google Drive (${escapeHtml(job.photoError)}).${link} Ask the contact to send them by WhatsApp or email.</p>`, ...(owner ? { hubspot_owner_id: owner } : {}) }, job.contactId, job.referredContactId);
        } catch { /* the lead note already exists; nothing more to do */ }
      }
      console.error('Lead photos not saved', { key: job.key, error: job.photoError });
      return;
    }
    await save(job);
    throw Object.assign(new Error('Lead photos will retry: ' + job.photoError), { photoRetry: true });
  }
}

/** Delete batches older than the retention window. Returns how many photos were removed. */
export async function purgeOldPhotoBatches(store, now = Date.now()) {
  const { blobs } = await store.list();
  const old = blobs.filter(b => {
    const at = batchCreatedAt(b.key.split('/')[0]);
    return !Number.isFinite(at) || now - at > PHOTO_RETENTION_MS;
  });
  await Promise.all(old.map(b => store.delete(b.key).catch(() => {})));
  return old.length;
}
