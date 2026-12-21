import { createHash } from 'node:crypto';

const PROPERTY_ROUTES = new Set(['private_property', 'private_portfolio', 'private_campaign', 'private_exclusive']);

/** Native form and backup share the same render timestamp for one request.
 * This only changes alert identity for Global Desk's private-match flows. */
export function privateMatchAlertKey(form, fields, formRenderedAt, contactKey) {
  const stamp = String(formRenderedAt ?? '');
  if (!contactKey || !/^\d{13}$/.test(stamp)) return null;
  let route;
  if (form === 'global-desk-listing' && PROPERTY_ROUTES.has(fields?.listPath)) {
    route = fields.listPath;
  } else if ((form === 'referral-intake' || form === 'referral-intake-es') &&
      fields?.sourcePage === 'global-desk-agent-search' &&
      fields?.referralType === 'International buyer search') {
    route = 'private_buyer';
  } else {
    return null;
  }
  return 'private-match:' + createHash('sha256')
    .update(JSON.stringify([form, route, contactKey, stamp])).digest('hex');
}
