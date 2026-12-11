# Environment Variables — HomesProfessional.com
Set all values in Netlify → Site Settings → Environment Variables.
Never commit real values to the repository.

HUBSPOT_SYNC_ENABLED / HUBSPOT_PRIVATE_APP_TOKEN / HUBSPOT_OWNER_ID
  What it does: Turns on the CRM sync worker (hubspot-inquiry-sync.ts, every
                minute), which saves each lead to HubSpot as a note + task with
                a reminder for HUBSPOT_OWNER_ID.
  REQUIRED FOR THE OWNER WHATSAPP ALERT: the WhatsApp alert (CallMeBot or Cloud
                API, below) is sent only by this worker, after the CRM save.
                All three must be set — HUBSPOT_SYNC_ENABLED exactly "true" —
                or the sync reports `not_configured` and NO WhatsApp alert is
                sent. Sheets and Resend email alerts are unaffected.
  Used by: netlify/functions/_shared/hubspotQueue.mjs (syncConfigured),
           netlify/functions/hubspot-inquiry-sync.ts
  How to get: HubSpot → Settings → Integrations → Private Apps → create an app
              with CRM contacts/notes/tasks scopes → copy the access token.
              HUBSPOT_OWNER_ID: Settings → Users & Teams → the owner's user ID.
  IMPORTANT: server-side only. Never prefix with VITE_.

GA4_MEASUREMENT_ID / GA4_API_SECRET
  What it does: Sends the server-side `qualified_lead_server` event through the
                GA4 Measurement Protocol for verified Netlify Forms leads.
                Optional — without both, the server event is skipped silently.
  Used by: netlify/functions/submission-created.ts
           (via netlify/functions/_shared/ga4Measurement.ts)
  How to get: GA4 → Admin → Data streams → web stream → Measurement ID
              (G-XXXXXXXXXX) and Measurement Protocol API secrets → Create.
  IMPORTANT: GA4_API_SECRET is server-side only. Never prefix with VITE_.

SELLER_NURTURE_ENABLED
  What it does: Set exactly "true" to enrol eligible seller leads in the Resend
                nurture drip and let the @daily seller-nurture run send it.
                Any other value (or unset) leaves the drip off.
  Used by: netlify/functions/submission-created.ts,
           netlify/functions/seller-nurture.ts

CALLMEBOT_APIKEY
  What it does: Optional personal WhatsApp relay to Carlos's US number
                for minimal "new website inquiry" alerts.
  Scope: Server-side Netlify Functions ONLY. No client JavaScript/VITE_.
  Recipient: WHATSAPP_ALERT_TO = +19548656622 (never change US Florida CTAs).
  The relay sends only a lead category and an authenticated HubSpot link;
  client identity and property details are not sent to CallMeBot.
  Sender: https://api.callmebot.com/whatsapp.php, uses the existing key.
  Reauthorization if HTTP 403: The official 2026 migration instructions at
  https://www.callmebot.com/move/ say to add +34 623 78 64 49 on Carlos's
  *US personal WhatsApp*, then send the phrase:
    I allow callmebot to send me messages
  Wait for API Activated. Existing APIKEY is retained. Do NOT send the key to
  AI agents or put it in a URL in chat.
  Important: CallMeBot documents its free API for PERSONAL USE ONLY; this
  business-lead notification use may not be permitted without provider consent.
  The service has been unstable / HTTP 403 previously. Never claim delivery
  until a real message is received; preserve CRM and email notifications.

GOOGLE_SHEETS_WEBHOOK_URL
  What it does: Posts every lead submission to Google Sheets
  Used by: netlify/functions/submission-created.ts
  How to get: Google Apps Script → Deploy → Manage deployments → copy /exec URL

RESEND_API_KEY
  What it does: Sends email to contact@carlosre.com on every lead
  Used by: netlify/functions/submission-created.ts
  How to get: resend.com → API Keys → Create API Key → verify homesprofessional.com domain

WHATSAPP_CLOUD_TOKEN
  What it does: OPTIONAL alternative owner-alert sender through Meta's
                WhatsApp Cloud API after HubSpot sync. The live configuration
                prefers CALLMEBOT_APIKEY when present; Meta is not required
                for that route. When neither provider is configured, WhatsApp
                is unavailable but HubSpot task and Resend alerts remain.
  Used by: netlify/functions/hubspot-inquiry-sync.ts
           (via netlify/functions/_shared/whatsapp.ts)
  How to get (one-time, in Meta — business.facebook.com / developers.facebook.com):
    1. Create a Meta app with the WhatsApp product and a WhatsApp Business Account.
    2. Register an authorized Cloud API sending number. Prefer a separate dedicated
       sender; do not move the Spanish WhatsApp Business app number merely to
       send website lead alerts to Carlos's U.S. WhatsApp. If the same Spanish
       number is required, verify Meta Coexistence eligibility and explicitly
       preserve the WhatsApp Business mobile app before onboarding.
    3. Create a utility template named "website_lead_alert" (language: English) with
       this body and wait for approval:
         New website inquiry: {{1}}. Name: {{2}}. Contact: {{3}}. Location: {{4}}. HubSpot: {{5}}
    4. Business settings → System users → generate a permanent token with
       whatsapp_business_messaging. That value is WHATSAPP_CLOUD_TOKEN.
  IMPORTANT: server-side only. Never prefix with VITE_.

WHATSAPP_PHONE_NUMBER_ID
  What it does: The sending number's ID (WhatsApp → API Setup in the Meta app).
                Required together with WHATSAPP_CLOUD_TOKEN.

WHATSAPP_ALERT_TEMPLATE / WHATSAPP_ALERT_TEMPLATE_LANG / WHATSAPP_ALERT_TO / WHATSAPP_API_VERSION
  What they do: Optional overrides. Defaults: "website_lead_alert", "en",
                +19548656622 (Carlos), and the Graph API version pinned in
                _shared/whatsapp.ts.

VITE_GOOGLE_MAPS_KEY
  What it does: Powers the address autocomplete + map-pin preview on the seller
                forms (Property Address field). WITHOUT this key the field still
                works as a plain text box, but no address suggestions drop down
                and no map preview appears.
  Used by: src/lib/googlePlaces.ts → HeroSellerForm + SellerIntakeForm (client-side)
  IMPORTANT: Must be prefixed VITE_ so Vite exposes it to the browser at build time.
             After setting it, trigger a new deploy — it is baked in at build time,
             not read at runtime.
  How to get: console.cloud.google.com → APIs & Services
    1. Enable BOTH "Maps JavaScript API" and "Places API"
    2. Ensure billing is enabled on the project (Google requires it even for
       free-tier usage; without billing the API silently returns no results)
    3. Credentials → Create API key
    4. Restrict the key: Application restriction → HTTP referrers →
       add https://homesprofessional.com/* and https://*.netlify.app/*
       (and http://localhost:*/ for local dev)
    5. API restriction → limit to Maps JavaScript API + Places API

GEMINI_API_KEY
  What it does: Powers the AI Intelligence Desk
  Used by: netlify/functions/ai-desk.ts server-side only
  How to get: aistudio.google.com → Get API key

AI_DESK_DAILY_CAP (optional)
  What it does: Site-wide ceiling on Miami Desk AI questions per UTC day.
    Past it, the chat stops calling the AI and offers WhatsApp / the
    contact form instead. Bounds the worst-case Gemini bill.
  Used by: netlify/functions/ai-desk.ts
  Default: 300

AI_DESK_SESSION_SECRET (optional)
  What it does: Signs Miami Desk chat session tokens so the per-visitor
    question limit (5 free, 15 after registering) cannot be reset by the
    browser. If unset, a secret is derived from GEMINI_API_KEY.
  Used by: netlify/functions/ai-desk.ts, ai-desk-register.ts (server only)
  How to get: any long random string, e.g. `openssl rand -hex 32`

TURNSTILE_SECRET_KEY + VITE_TURNSTILE_SITE_KEY (optional, set both)
  What it does: Cloudflare Turnstile — an invisible human check run once
    when a visitor starts a Miami Desk conversation. Blocks scripted
    traffic before it reaches the AI. Off until both keys are set.
  Used by: netlify/functions/_shared/aiDeskQuota.ts (secret, server only);
    src/lib/turnstile.ts (site key, public by design)
  How to get: dash.cloudflare.com → Turnstile → Add widget →
    hostnames homesprofessional.com and miamidesk.netlify.app →
    Widget mode "Invisible". Copy the Site Key and Secret Key.
    Changing VITE_TURNSTILE_SITE_KEY needs a redeploy (build-time value).

BRIDGE_API_TOKEN
  What it does: Fetches live MLS listings from the Bridge Data Output API
  Used by: netlify/functions/bridge-listings.ts (server-side only)
  How to get: bridgedataoutput.com → Login → API Access → Server Token
  IMPORTANT: Must be the SERVER token, not the browser/public token.
  No spaces, no quotes, no line breaks. 32 hex characters.

BRIDGE_DATASET_ID
  What it does: Identifies your MLS dataset in the Bridge API URL
  Used by: netlify/functions/bridge-listings.ts
  Default: miamire (Miami Realtors Exchange)
  How to get: bridgedataoutput.com → Login → check the dataset slug shown
             in your API endpoint URLs. Common values: "miamire", "mar"
  Note: If this is wrong the API returns 403. Set it explicitly in Netlify
        env vars if "miamire" does not match your Bridge account dataset.

GLOBAL_DESK_ADMIN_TOKEN
  What it does: Bearer secret protecting the private /global-desk-admin
                approval-gate workspace for reviewing, editing, approving,
                holding, or deleting submitted international properties, as
                well as previewing unapproved property photos before publication.
                Must be at least 16 characters; verified server-side with
                crypto.timingSafeEqual. If unset or shorter than 16 characters,
                admin endpoints fail closed with HTTP 503.
  Used by: netlify/functions/_shared/globalInventory.ts (verifyAdminRequest),
           netlify/functions/global-inventory-admin.ts,
           netlify/functions/global-inventory-media.ts
  How to get: Generate a high-entropy secret, e.g. `openssl rand -hex 32`,
              and store it in Netlify → Site Settings → Environment Variables.
  IMPORTANT: server-side only. Never prefix with VITE_.
