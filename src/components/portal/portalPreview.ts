/**
 * True only in builds made with VITE_PORTAL_PREVIEW=1, which netlify.toml sets
 * for deploy previews and never for production. It shows the internal partner
 * preview (unapproved listings, preview partners) and puts the Cooperation
 * Register in test mode, where a submission is not sent, stored or emailed.
 */
export const PORTAL_PREVIEW: boolean = import.meta.env.VITE_PORTAL_PREVIEW === "1";
