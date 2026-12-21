// ──────────────────────────────────────────────────────────────────────────
// One HubSpot deal per submitted property, in the "Submitted Properties"
// pipeline, linked to the submitter's contact.
//
// The property row (Property ID, Drive photos folder) lives on the Properties
// tab of Carlos's Google Sheet, written by his Apps Script (version 4). The
// sync asks the script for that row ("lookupProperty"), files the deal with the
// same Property ID, and writes the deal link back on the row ("linkHubspot"),
// so Drive, the sheet and HubSpot point to each other.
//
// Never blocks or repeats the lead: a failure is recorded on the job and the
// lead completes. With a script older than version 4 the deal is still filed
// from the form fields alone, without a Property ID.
// ──────────────────────────────────────────────────────────────────────────

export const PROPERTY_PIPELINE = '4497271027';
export const PROPERTY_STAGE_NEW = '6697883883';
export const PROPERTY_FORMS = new Set(['cooperation-register', 'global-desk-listing', 'spain-seller', 'ranch-listing']);
const MAX_DEAL_ATTEMPTS = 5;
const PROPERTY_ID_RE = /^HP-\d{8}-[A-Z0-9]{5}$/;
const DRIVE_FOLDER_RE = /^https:\/\/drive\.google\.com\/[A-Za-z0-9/_?=&.-]+$/;

const clean = v => String(v ?? '').trim();
const number = v => {
  const s = clean(v).replace(/[^\d.,]/g, '');
  if (!s) return '';
  // "2.500.000" / "2,500,000" / "3,5" → digits with one decimal point.
  const lastSep = Math.max(s.lastIndexOf('.'), s.lastIndexOf(','));
  const decimals = lastSep >= 0 ? s.length - lastSep - 1 : 0;
  const n = decimals > 0 && decimals <= 2
    ? Number(s.slice(0, lastSep).replace(/[.,]/g, '') + '.' + s.slice(lastSep + 1))
    : Number(s.replace(/[.,]/g, ''));
  return Number.isFinite(n) ? String(n) : '';
};
const isoDate = v => (/^\d{4}-\d{2}-\d{2}$/.test(clean(v)) ? clean(v) : '');
const currency = v => (/^eur|€/i.test(clean(v)) ? 'EUR' : /^usd|\$/i.test(clean(v)) ? 'USD' : clean(v) ? 'other' : '');
const publicUrl = v => { try { const u = new URL(clean(v)); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : ''; } catch { return ''; } };

/** Deal fields from the form, mirroring how the sheet's Properties tab reads each form. */
export function propertyDealFields(form, f) {
  if (form === 'cooperation-register') return {
    country: f.country, region: f.regionCity, type: f.propertyType, price: f.askingPrice, currency: f.currency,
    fee: f.feePercent, feePaidBy: f.feePayer, validUntil: f.offerValidUntil, link: f.listingLink,
  };
  if (form === 'global-desk-listing') return {
    country: f.jurisdiction, region: f.location || f.propertyAddress, type: f.type || f.projectName, price: f.askingPrice, link: f.listingUrl,
  };
  if (form === 'spain-seller') return { country: 'Spain', region: f.location || f.propertyAddress, type: f.propertyType, price: '' };
  if (form === 'ranch-listing') return { country: f.country, region: f.location || f.propertyAddress, type: 'Ranch' };
  return null;
}

export function buildDealProperties(job, row = {}, owner = '') {
  const d = propertyDealFields(job.form, job.fields || {}) || {};
  const id = PROPERTY_ID_RE.test(clean(row.propertyId)) ? clean(row.propertyId) : '';
  const name = [id, clean(d.type), clean(d.region)].filter(Boolean).join(' · ').slice(0, 200) || 'Submitted property';
  const p = {
    dealname: name, pipeline: PROPERTY_PIPELINE, dealstage: PROPERTY_STAGE_NEW,
    sp_property_id: id, sp_property_country: clean(d.country).slice(0, 120), sp_property_region_city: clean(d.region).slice(0, 200),
    sp_property_type: clean(d.type).slice(0, 120), sp_asking_price: number(d.price), sp_price_currency: currency(d.currency),
    sp_buyer_agent_fee_pct: number(d.fee), sp_fee_paid_by: clean(d.feePaidBy).slice(0, 120), sp_offer_valid_until: isoDate(d.validUntil),
    sp_listing_route: 'to_decide', sp_listing_link: publicUrl(d.link),
    sp_drive_photos_folder: DRIVE_FOLDER_RE.test(clean(row.folderUrl)) ? clean(row.folderUrl) : '',
    hubspot_owner_id: owner,
  };
  return Object.fromEntries(Object.entries(p).filter(([, v]) => v !== ''));
}

/** HubSpot record link for the sheet. portalId comes from the API's account info when available. */
export const dealRecordUrl = (portalId, dealId, host = 'app.hubspot.com') =>
  portalId && dealId ? `https://${host}/contacts/${portalId}/record/0-3/${dealId}` : '';

/**
 * Files the property's deal once. Progress lives on the job (dealId,
 * propertyId, propertyDeal) so a retry never makes a second deal.
 */
export async function syncPropertyDeal(job, api, drive, save, owner = '', deadline = Infinity) {
  if (!PROPERTY_FORMS.has(job.form) || job.propertyDeal || !job.contactId) return;
  try {
    let row = {};
    let canLink = false;
    if (drive?.configured) {
      const info = await drive.info(deadline).catch(() => null);
      if (info?.version >= 4) {
        canLink = true;
        const found = await drive.lookupProperty({ email: job.fields?.email || '', form: job.form }, deadline);
        // The script decides what offers a property (a materials request does not).
        if (found && found.found === false) { job.propertyDeal = 'not_a_property'; await save(job); return; }
        row = found || {};
      }
    }
    if (!job.dealId) {
      const deal = await api.createDeal(buildDealProperties(job, row, owner), job.contactId);
      if (!deal?.id) throw new Error('Deal id missing');
      job.dealId = String(deal.id);
      if (row.propertyId) job.propertyId = row.propertyId;
      await save(job);
    }
    if (canLink && job.propertyId) {
      const url = dealRecordUrl(await api.portalId().catch(() => ''), job.dealId, api.appHost);
      if (url) await drive.linkHubspot({ propertyId: job.propertyId, recordUrl: url }, deadline).catch(() => {});
    }
    job.propertyDeal = 'created';
    await save(job);
  } catch (e) {
    job.dealAttempts = (job.dealAttempts || 0) + 1;
    job.dealError = String(e?.message || 'unknown').slice(0, 160);
    if (job.dealAttempts >= MAX_DEAL_ATTEMPTS || e?.status === 403 || e?.status === 400) job.propertyDeal = 'failed';
    await save(job);
    console.error('Property deal not filed', { key: job.key, error: job.dealError });
  }
}
