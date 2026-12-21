// ──────────────────────────────────────────────────────────────────────────
// Properties shown to registered visitors of the Miami Global Desk portal.
//
// Source: rows of the Properties tab in Carlos's Google Sheet that he marked
// "Show" (only after the owner opted in), served by his Apps Script
// (version 4, view=portal). The script already leaves out the contact, email,
// phone and buyer-agent fee; this layer checks again, so nothing but the
// fields below can ever reach a visitor, and drops any Florida property
// (Florida listings go to the MLS, never to this portal).
// ──────────────────────────────────────────────────────────────────────────

export const PORTAL_ID_RE = /^HP-\d{8}-[A-Z0-9]{5}$/;
const FILE_ID_RE = /^[A-Za-z0-9_-]{10,100}$/;
const FIELDS = ['country', 'region', 'type', 'price', 'currency', 'builtArea', 'plotArea', 'plotUnit', 'bedrooms', 'bathrooms', 'headline'];
const MAX_ITEMS = 60;
const MAX_TEXT = 160;
// Anything that looks like a way to reach the owner is removed from free text.
const CONTACT_RE = /[^\s@]+@[^\s@]+|https?:\/\/\S+|www\.\S+|\+?\d[\d\s().-]{6,}\d|wa\.me\S*/gi;
const FEE_RE = /\d+([.,]\d+)?\s*%/g;
const FLORIDA_RE = /\bflorida\b|,\s*fl\b|\bFL\s+\d{5}\b/i;

const clean = v => String(v ?? '').replace(CONTACT_RE, '').replace(FEE_RE, '').replace(/\s+/g, ' ').trim().slice(0, MAX_TEXT);

export function sanitizePortal(payload) {
  const list = Array.isArray(payload?.properties) ? payload.properties : [];
  const out = [];
  for (const raw of list) {
    if (out.length >= MAX_ITEMS) break;
    const id = String(raw?.id ?? '');
    if (!PORTAL_ID_RE.test(id)) continue;
    const item = { id };
    for (const k of FIELDS) item[k] = clean(raw?.[k]);
    if (FLORIDA_RE.test([item.country, item.region].join(' ')) || /^(us|usa|united states)$/i.test(item.country) && /\bfl\b|florida/i.test(item.region)) continue;
    item.photos = (Array.isArray(raw?.photos) ? raw.photos : []).map(String).filter(f => FILE_ID_RE.test(f)).slice(0, 5);
    if (!item.photos.length) continue; // a frame needs at least one photo
    out.push(item);
  }
  return out;
}

const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
export function decodePortalPhoto(payload) {
  if (!payload?.success || !IMAGE_TYPES.has(payload.mimeType) || typeof payload.data !== 'string') return null;
  const bytes = Buffer.from(payload.data, 'base64');
  return bytes.length > 0 && bytes.length <= 6 * 1024 * 1024 ? { type: payload.mimeType, bytes } : null;
}

export const isPortalFileId = v => FILE_ID_RE.test(String(v ?? ''));
