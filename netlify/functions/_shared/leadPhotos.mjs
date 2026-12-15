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
// The HubSpot sync worker attaches the batch AFTER the contact, note and task
// exist (attachLeadPhotos below): each photo goes to HubSpot's private file
// manager and one "Property photos" note on the contact carries them as
// attachments. Then the batch is deleted. A photo failure never blocks or
// re-sends a lead. Batches nobody attached (quarantined leads, abandoned
// forms) are purged after PHOTO_RETENTION_MS by the daily digest.
// ──────────────────────────────────────────────────────────────────────────

export const LEAD_PHOTO_STORE = 'lead-photos';
export const MAX_LEAD_PHOTOS = 5;
/** Upload slots per batch: a removed photo's slot is never reused, so re-picks get fresh ones. */
export const MAX_PHOTO_SLOTS = 9;
/** Per photo, after the browser has resized it. Netlify caps a function request at 6 MB. */
export const MAX_LEAD_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_RETENTION_MS = 14 * 24 * 60 * 60 * 1000;
export const MAX_PHOTO_ATTEMPTS = 5;
export const HUBSPOT_PHOTO_FOLDER = '/Website property photos';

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
 * Attach a job's photo batch to its HubSpot contact. Never throws for a
 * permanent problem; throws an error marked `photoRetry` for a transient one
 * so drainInquiries retries later (the lead itself is already synced).
 *
 * Progress lives on the job (photoFileIds, photosNoteId) and is saved after
 * every step, so a retry never uploads a photo twice or adds a second note.
 */
export async function attachLeadPhotos(job, api, store, save, owner = '', deadline = Infinity) {
  const batch = job.fields?.photoBatch;
  if (!batch || job.photos) return;
  if (!isPhotoBatch(batch)) { job.photos = 'invalid_batch'; await save(job); return; }

  job.photoFileIds ||= {};
  const f = job.fields;
  const date = (job.at || new Date().toISOString()).slice(0, 10);
  const base = [date, slug(photoAddress(f)) || slug(f.name) || 'property'].join('-');
  try {
    const { blobs } = await store.list({ prefix: batch + '/' });
    const keys = blobs.map(b => b.key)
      .filter(k => /^[1-9]$/.test(k.slice(batch.length + 1)))
      .sort()
      .slice(0, MAX_LEAD_PHOTOS);
    if (keys.length === 0 && Object.keys(job.photoFileIds).length === 0) { job.photos = 'none_found'; await save(job); return; }
    for (const key of keys) {
      const index = key.slice(batch.length + 1);
      if (job.photoFileIds[index]) continue;
      if (Date.now() > deadline - 6000) throw Object.assign(new Error('Photo upload budget reached'), { photoRetry: true });
      const bytes = await store.get(key, { type: 'arrayBuffer' });
      if (!bytes) continue;
      const kind = sniffImageType(new Uint8Array(bytes));
      if (!kind) continue;
      const file = await api.uploadFile(new Uint8Array(bytes), `${base}-${index}.${kind.ext}`, kind.type, HUBSPOT_PHOTO_FOLDER);
      if (!file?.id) throw Object.assign(new Error('HubSpot file id missing'), { photoRetry: true });
      job.photoFileIds[index] = String(file.id);
      await save(job);
    }
    const ids = Object.keys(job.photoFileIds).sort().map(i => job.photoFileIds[i]);
    if (ids.length === 0) { job.photos = 'none_readable'; await save(job); return; }
    if (!job.photosNoteId) {
      const address = photoAddress(f);
      const body = `<p><strong>Property photos</strong> · ${ids.length} photo${ids.length === 1 ? '' : 's'} sent with the website form (${escapeHtml(job.form)})${address ? ` · ${escapeHtml(address)}` : ''}</p>`;
      const owned = owner ? { hubspot_owner_id: owner } : {};
      const note = await api.createNote({ hs_timestamp: new Date().toISOString(), hs_note_body: body, hs_attachment_ids: ids.join(';'), ...owned }, job.contactId, job.referredContactId);
      if (!note?.id) throw Object.assign(new Error('Photo note id missing'), { photoRetry: true });
      job.photosNoteId = String(note.id);
      await save(job);
    }
    job.photos = 'attached';
    await save(job);
    await Promise.all(keys.map(k => store.delete(k).catch(() => {})));
  } catch (e) {
    // 4xx other than 429 will not get better by retrying (for example the
    // private app lacks the `files` scope). Keep the photos for the purge
    // window and record why; the lead is unaffected.
    const status = e?.status;
    const permanent = status && status !== 429 && status >= 400 && status < 500;
    job.photoAttempts = (job.photoAttempts || 0) + 1;
    job.photoError = String(e?.message || 'unknown').slice(0, 160);
    if (permanent || job.photoAttempts >= MAX_PHOTO_ATTEMPTS) {
      job.photos = permanent ? `failed_http_${status}` : 'failed';
      await save(job);
      // Tell Carlos on the contact itself, so photos never go missing silently.
      if (!job.photosNoteId) {
        try {
          const hint = status === 403 || status === 401 ? ' HubSpot refused the file upload: the website private app needs the "files" scope.' : '';
          await api.createNote({ hs_timestamp: new Date().toISOString(), hs_note_body: `<p><strong>Property photos not attached</strong> · The website form included photos, but they could not be added here (${escapeHtml(job.photoError)}).${hint} Ask the contact to send them by WhatsApp or email.</p>`, ...(owner ? { hubspot_owner_id: owner } : {}) }, job.contactId, job.referredContactId);
        } catch { /* the lead note already exists; nothing more to do */ }
      }
      console.error('Lead photos not attached', { key: job.key, error: job.photoError });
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
