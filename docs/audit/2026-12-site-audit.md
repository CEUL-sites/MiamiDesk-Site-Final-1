# Site Audit — homesprofessional.com / The Miami Desk

**Date:** 2026-12-03 · **Branch audited:** `ccr-e6292620-hu4ede` @ `9a73e06` · **Phase:** 1–2 (read-only)
**Status:** Awaiting Carlos's approval of fix batches. No source file has been changed.

---

## 0. Method and limits

- Read CLAUDE.md, the five `.claude/agents/*`, `docs/GLOBAL-DESK-COMMERCIAL-POLICY.md`, the router and `figures.json`.
- Ran `npm run lint` (pass), `npm run verify` (all checks pass) and `npm run build` (pass; react-snap prerendered 135 routes; postbuild verified 130).
- Audited the **prerendered `dist/` HTML** for titles, descriptions, H1, canonical, hreflang, JSON-LD and footer.
- Ran the build locally at a **390 × 844 mobile viewport** in Playwright, with all third-party requests blocked so no pixel or lead fired. Recorded every visible CTA above the fold.
- Swept for banned and retired terms with grep across `src/`, `index.html`, `netlify/`. Every hit was reviewed in context.
- The project `auditor` agent mapped the lead flow, tracking and env vars. I re-checked its top finding (backup lead path ordering) in the code myself.
- **Not done yet:**
  - Lighthouse. It needs the Netlify preview and is scheduled for Phase 4.
  - Live form submissions, HubSpot records, GA4 DebugView. These need a preview and a test inbox.
  - The GTM container contents. I can't see them from the repo.

### Which repo serves what

| Repo | Serves | In scope |
|---|---|---|
| `MiamiDesk-Site-Final-1` | homesprofessional.com, every route below, including `/global-desk` and the GILMAR section at `/gilmar-spain` | Yes |
| `gilmar-global-desk` | A standalone GILMAR × URG agent portal (Node server + Netlify function). Its own `docs/RELEASE_BLOCKERS.md` says it is **not deployed** and is awaiting your written sign-off. It serves no homesprofessional.com route. | Inventory only. No changes proposed. |

---

## 1. Phase 1 — Inventory

### 1.1 Route map (main pages)

Routes are declared in `src/main.tsx`. Every live route renders real content; no placeholder pages were found.

| Page | EN route → component | ES pair | Notes |
|---|---|---|---|
| Home | `/` → `HomePage` (eager) | `/es` → `EsHomePage` | |
| Sell | `/sell` → `SellSouthFloridaPage` | `/es/vender` → `EsVenderPage` | `/sell-south-florida` now redirects **to** `/sell`. CLAUDE.md says the reverse, so the doc is stale. |
| Sell (city) | 16 × `/sell-{city}` | Only 4: `/es/vender-{doral,brickell,coral-gables,weston}` | 12 city pages have no ES counterpart |
| Sell (Spain) | 6 × `/vender-{marbella,madrid,costa-blanca,ibiza,barcelona,valencia}` → `SellSpainMarketPage` | Spanish-only (`lang="es"`) | No `/es/` prefix |
| Buy | `/buy` → `BuyersPage` | `/es/comprar` | |
| Markets | `/markets` → `MarketsPage`, `/market-data` | none | |
| Agents | `/agents` → `AgentsPage` | `/es/agentes` | |
| Global Desk | `/global-desk` → `GlobalDeskPage`, `/spain-mls-listing`, `/gilmar-spain` | `/es/spain-desk` | `/gilmar-spain` is EN, with no hreflang |
| Contact | `/contact` → `ContactPage` | none | |
| Journal | `/journal`, `/journal/:slug` (75 posts) | none | |
| Other | `/home-value`, `/about`, `/reviews`, `/leave-a-review`, `/listings`, `/new-construction`, `/privacy`, `/terms`, `/la-comision-secreta` (noindex), `/thanks/*` (noindex) | | |

`reactSnap.include` covers every route and all 75 posts. `sitemap.xml` covers every indexable route. Its exclusions (privacy, terms, thanks, la-comision-secreta) are correct. It carries 9 reciprocal EN/ES/x-default hreflang pairs.

### 1.2 Where copy and figures live

- Copy is mostly inline JSX in `src/pages/*` and `src/components/*`. `src/i18n/locales/{en,es}.json` is used by a few shared sections. Journal posts are in `src/content/journal/*.md` and FAQs in `src/content/journal-faqs.ts`.
- `src/data/figures.json` is the single source of truth, mirrored in `src/constants.ts`. `scripts/daily-journal-publisher.mjs` keeps its own `VERIFIED_FIGURE_PHRASES` mirror.

### 1.3 Lead flow

There are 12 Netlify form names, all registered statically in `index.html:193-414`. **There is no Firestore anywhere.**

```
Form ──POST "/"──► Netlify Forms ──► submission-created.ts ──► leadSpam ─► HubSpot queue ─► hubspot-inquiry-sync.ts (cron, every minute)
  │                                                          ├► Google Sheets webhook          └► WhatsApp owner alert (CallMeBot → Cloud API)
  │                                                          ├► Resend email · GA4 MP qualified_lead_server · nurture drip
  └──(only if POST succeeded)──► lead-notify.ts ──► same spam check ─► delayed HubSpot copy (10 min) · Sheets · Resend
                                   leadDedup (30 min window) · leadDeadLetter when Sheets AND email both fail
```

| Form | Pages | Backup path | Honeypot | After submit |
|---|---|---|---|---|
| seller-hero (HeroSellerForm) | Home, home-value entry, all Sell pages, journal posts, ES home/vender | yes | clean | inline |
| seller-consultation (LeadForm, SellerNetCalculator) | Contact; home-value, Sell, ES vender | yes | LeadForm clean; calculator has none rendered | inline |
| seller-intake / seller-valuation-step1 | Sell pages, home-value | yes (step 1 by design no) | clean | `/thanks/seller` |
| buyer-mandate | Buy, GILMAR | yes | clean | thanks |
| agency-partner-intake | Agents, Global Desk, Spain MLS, ES spain-desk | yes | clean | `/thanks/agent` |
| referral-intake / -es | Agents, ES agentes, GILMAR | yes | clean | thanks |
| global-desk-listing | Global Desk | yes | clean | inline |
| spain-seller | `/vender-*` | yes | clean | inline |
| ai-desk-registration | AI desk chat | yes | has "Leave empty" label | in-chat |
| lead-magnet-download (ExitIntentModal) | Sell pages, journal, ES vender | **no** | none | inline |

### 1.4 Tracking

| Tag | Loads from | Consent |
|---|---|---|
| GTM-K3CKFM94 | hardcoded `index.html:98-102` (+ noscript `:177`) | Consent Mode v2 defaults set first (granted globally; denied for EU/EEA/UK/ES) |
| GA4 G-58B7QJ4M8F | **not in the repo**, so it must be configured inside GTM. No hardcoded duplicate. | via Consent Mode |
| Meta Pixel 1342120122583302 | hardcoded `index.html:114` (+ noscript `:180`), library deferred to idle/interaction/4 s | Gated only by an `Europe/` **timezone** check, not by consent |
| LinkedIn 537660125 | hardcoded `index.html:116-119` (+ noscript `:181`) | Same timezone check |
| reb2b visitor-ID script | hardcoded `index.html:146` | Same timezone check |

Every analytics event is blocked during prerender by `navigator.webdriver`.

### 1.5 Crawlability verdict: **PASS**

react-snap prerenders all 130 indexable routes. In the raw HTML of every main route I checked, there is real body copy (1,500–3,900 words), one H1, a canonical, JSON-LD, and the compliance footer. Search and AI crawlers can read the site without JavaScript. `robots.txt` explicitly allows the major AI crawlers.

### 1.6 Netlify functions and env var names (names only)

- **Functions:** see the CLAUDE.md table, plus `hubspot-inquiry-sync`, `lead-quarantine-digest` and `lead-acknowledgment`.
- **Server env:** AI_DESK_DAILY_CAP, AI_DESK_SESSION_SECRET, BRIDGE_API_TOKEN, BRIDGE_BASE_URL, BRIDGE_DATASET, BRIDGE_DATASET_ID, CALLMEBOT_APIKEY, GA4_API_SECRET, GA4_MEASUREMENT_ID, GCP_VERTEX_CLIENT_EMAIL, GCP_VERTEX_LOCATION, GCP_VERTEX_PRIVATE_KEY, GCP_VERTEX_PROJECT, GEMINI_API_KEY, Gemini_API_Key, GEMINI_MODEL, GOOGLE_CLOUD_LOCATION, GOOGLE_CLOUD_PROJECT, GOOGLE_SHEETS_WEBHOOK_URL, HUBSPOT_OWNER_ID, HUBSPOT_PRIVATE_APP_TOKEN, HUBSPOT_SYNC_ENABLED, MARKET_FEED_REFRESH_SECRET, NURTURE_REFRESH_SECRET, NURTURE_SECRET, RESEND_API_KEY, RESEND_FROM, SELLER_NURTURE_ENABLED, TURNSTILE_SECRET_KEY, VERTEX_MODEL, WHATSAPP_ALERT_TEMPLATE, WHATSAPP_ALERT_TEMPLATE_LANG, WHATSAPP_ALERT_TO, WHATSAPP_API_VERSION, WHATSAPP_CLOUD_TOKEN, WHATSAPP_PHONE_NUMBER_ID.
- **Browser env:** VITE_GOOGLE_MAPS_KEY, VITE_TURNSTILE_SITE_KEY. Both are public by design.
- **Scripts/CI:** NETLIFY_AUTH_TOKEN, CHROME_PATH, PLAYWRIGHT_BROWSERS_PATH, PUPPETEER_EXECUTABLE_PATH.

---

## 2. One-page summary

**Overall verdict: structurally sound, conversion-leaky.**

The compliance foundations are strong:
- zero `$69B`;
- the footer is on 100% of routes;
- every route is prerendered;
- no secrets in `dist/`;
- the verify suite is green.

The weaknesses are in what happens **at the moment a seller acts**:
- the redundant lead path fails exactly when it is needed;
- two money pages show no CTA on a phone's first screen;
- conversion tracking doesn't match the event names you specified;
- Spanish visitors get an English footer and English WhatsApp prefill text.

### Top 10 issues, ranked by impact on seller leads

| # | Pri | Issue |
|---|---|---|
| 1 | P0 | **The backup lead path only fires if the primary POST succeeds.** Every form calls `notifyLeadDirect` *after* `if (!res.ok) throw` (e.g. `HeroSellerForm.tsx:244-245`, `SellerIntakeForm.tsx:214-215`). If Netlify Forms errors or times out (12 s abort), the lead is lost on both paths. Verified in code. |
| 2 | P0 | **The owner WhatsApp alert silently depends on three undocumented env vars:** `HUBSPOT_SYNC_ENABLED`, `HUBSPOT_PRIVATE_APP_TOKEN`, `HUBSPOT_OWNER_ID` (`hubspotQueue.mjs:6,130`). They are missing from `.env.example` and `ENVIRONMENT_VARIABLES.md`. **Please confirm they are set in Netlify.** |
| 3 | P1 | **`/home-value` has no form or CTA above the fold at 390 px.** The page built for valuation requests opens with three explanatory steps. |
| 4 | P1 | **The exit-intent lead magnet has a single path and no spam timestamp.** No `lead-notify` backup, no `formRenderedAt` (so it counts toward quarantine), no `<label>`, and no `generate_lead`. |
| 5 | P1 | **Conversion events don't match the spec.** Details in §4 F. |
| 6 | P1 | **LinkedIn conversions are likely not recording.** `lintrk("track",{conversion_id:"lead_seller"})` (`analytics.ts:258`) passes a string, but LinkedIn requires a numeric ID. |
| 7 | P1 | **Spanish pages: English footer and English WhatsApp prefill.** `Footer.tsx` is English-only on all 10 `/es` pages; only the mandated compliance line is correctly identical. 18 `CONTACT.whatsappUS` links on `/es/*` carry English prefill text. |
| 8 | P1 | **`/contact` has no CTA above the fold at 390 px.** `/es/comprar` and `/es/spain-desk` place their primary CTA at y≈730–750, partly under the cookie banner. |
| 9 | P1 | **Retired name "MIAMI Association of REALTORS®" appears in 21 places**, including public UI: `MiamiRealtorsBadge.tsx:21` ("Member of the MIAMI Association of REALTORS®"), `ReachAdvantage.tsx:141` alt text, 8 video titles in `RealtorAssociationVideoHub.tsx`, and 5 journal source notes. |
| 10 | P1 | **Meta, LinkedIn and reb2b load before consent** for any visitor whose browser timezone isn't `Europe/*`. That includes EU residents with non-European device timezones and Spanish speakers in the Americas. Flagged for legal review only; I'm not designing a policy. |

---

## 3. Scorecard

Legend: **P** Pass · **F** Fix · **X** Fail · — not applicable · ⏳ measured in Phase 4. Columns: A Message · B CTA/forms · C Compliance · D Credibility · E SEO/AI · F Tracking · G Perf/A11y · H Security.

| Page | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| Home `/` | P | F | P | P | P | F | ⏳ | P |
| Home `/es` | P | F | F | P | P | F | ⏳ | P |
| Sell `/sell` | P | F | P | P | P | F | ⏳ | P |
| Sell `/es/vender` | P | F | F | P | F | F | ⏳ | P |
| Sell cities (16 EN / 4 ES) | P | F | P | P | F | F | ⏳ | P |
| Home value `/home-value` | F | X | P | P | P | F | ⏳ | P |
| Buy `/buy` | P | P | P | P | P | F | ⏳ | P |
| Buy `/es/comprar` | P | F | F | P | P | F | ⏳ | P |
| Markets `/markets` | P | P | P | P | F | F | ⏳ | P |
| Agents `/agents` · `/es/agentes` | P | P | F | P | P | F | ⏳ | P |
| Global Desk `/global-desk` | F | P | F | P | F | F | ⏳ | P |
| Global Desk `/es/spain-desk` | P | F | F | P | P | F | ⏳ | P |
| GILMAR `/gilmar-spain` | F | P | F | F | F | F | ⏳ | P |
| Contact `/contact` | P | F | P | P | F | F | ⏳ | P |
| Journal `/journal` + posts | P | P | F | P | F | F | ⏳ | P |

`/es/agentes` is marked F on C because of its English footer.

---

## 4. Findings by area

Format: `[Priority] · page · file:line · finding · proposed fix`

### A. Message and persuasion

- **[P1]** · `/home-value` · `HomeValuePage.tsx` · The page answers "what will happen" but not "why Carlos specifically" above the fold, and has no first step there. · Move the address-entry form (`HomeValueEntry`) to the top of the page with an outcome-named button, and keep the 3 steps below it.
- **[P1]** · `/global-desk` · `GlobalDeskPage.tsx` · The H1 "International Property. Miami Agent Connections." doesn't state the distribution thesis. The CTA label "Discuss Your Listing" doesn't name an outcome. · Change the CTA label to e.g. "Request a Miami distribution review for my property". Any thesis rewrite needs your approval.
- **[P2]** · `/contact` · `ContactPage.tsx` · The card heading "MLS Valuation, 93,000-Agent Distribution…" reads close to "distribution to 93,000 agents" (rule 3). · Rephrase it as placement in the ecosystem that 93,000 members work from.
- **[P2]** · all · `Footer.tsx:51` · The footer says "works with local teams in South Florida, Spain and Latin America". It's consistent with "locally present in Miami and Madrid". **I found no "remote agent" framing anywhere.** No change proposed.
- **Pass:** "Sales Associate / never broker". Every "broker" hit refers to URG the brokerage or to broker-to-broker cooperation.

### B. CTAs and conversion

- **[P0]** · all forms · `HeroSellerForm.tsx:244`, `LeadForm.tsx:80`, `SellerIntakeForm.tsx:214`, `BuyerMandateForm.tsx:167`, `AgencyPartnerForm.tsx:97`, `GlobalDeskListingForm.tsx:288`, `ReferralIntakeForm.tsx:77`, `SpainSellerForm.tsx:174`, `SellerNetCalculator.tsx:196` · The backup path is gated on primary success. · Call `notifyLeadDirect` **before** the `res.ok` check, i.e. always. Also show the success state when either path succeeds. The server-side dedup already absorbs the duplicate.
- **[P1]** · Sell pages, journal · `ExitIntentModal.tsx:164-180,252` · The lead magnet has a single path, no `formRenderedAt`, a placeholder-only input, and no `generate_lead`. · Add the backup call, the timestamp, a visually-hidden `<label>`, and `trackLead`.
- **[P1]** · `/home-value` · 390 px fold · No CTA visible. · See A.
- **[P1]** · `/contact` · 390 px fold · No CTA visible; the form starts below an AI-assistant bubble. · Add an above-fold primary CTA that anchors to the form ("Request a private strategy conversation"), plus WhatsApp and phone chips.
- **[P1]** · `/es/comprar`, `/es/spain-desk` · CTA at y≈752 / 731 · The CTA sits under the cookie banner on first view. · Shorten the hero copy block so the CTA clears y≈680.
- **[P1]** · `/es/*` · e.g. `EsVenderPage.tsx:210`, `EsComprarPage.tsx:247`, `HeroSellerForm.tsx:293,502` · US-line WhatsApp links carry **English** prefill text on Spanish pages. · Add a `whatsappUSEs` constant with Spanish prefill text and use it on `/es/*`.
- **[P2]** · all · `constants.ts:13-24` · WhatsApp prefill text names the topic but not the page. · Append the page name, e.g. "(Página: Vender Weston)".
- **[P2]** · all · The Spain number is formatted two ways: `+34 646 85 30 78` (24 uses) and `+34 646 853 078` (6). · Standardise on the first.
- **[P2]** · AI chat · `ChatRegistrationPanel.tsx:130` · The honeypot has the label "Leave empty". · Remove the instruction text.
- **[P2]** · dead code · `LeadMagnetStrip.tsx` (labelled honeypot), `IntelligenceDesk.tsx`, `AiRobotMascot.tsx`, `NanaBananaStager.tsx` · Not rendered anywhere. · Delete them in Batch 5. They also hold the only "Powered by Gemini" UI strings.
- **[P2]** · server · `leadScore.ts:218-230` · `referral-intake-es` is missing from `FORM_INTENT` and scores 6 vs 7 for EN. · Add it.
- **[P2]** · server · `lead-notify.ts:196` vs `submission-created.ts:151` · The Sheets `formType` column holds `sourcePage` or `formName` depending on which path wins. · Use `formName` on both.
- **[P2]** · server · `leadDedup.ts:51` · The dedup marker is written after the send, so two near-simultaneous paths can double-alert. This is accepted fail-open behaviour; I'm noting it, not proposing a change.
- **Pass:** No "Learn more / Click here / Submit / Contact us" labels; no `href="#"`; no horizontal overflow at 390 px. Every form has labels, `required`, an error state with `role="alert"`, and a honeypot (except as noted). `tel:`, `mailto:` and `wa.me` values are correct.

### C. Compliance and copy

- **Banned figures** (`$69B`, `$69 billion`, `69 mil millones`, `69.000 millones`): **0 hits**.
- **Retired figures:**
  - `60,000`, `1M+`, `500+` and `385` gave **0 true hits**. The matches were dollar amounts, `3,500+` and data values.
  - **"MIAMI Association of REALTORS®" has 21 hits. [P1]**
    - Public UI: `MiamiRealtorsBadge.tsx:21`, `ReachAdvantage.tsx:141`, `ReachFlow3D.tsx:27` and `RealtorAssociationVideoHub.tsx:255-295`.
    - Journal source notes: 5 posts, e.g. `selling-doral-home-2026.md:48`.
    - `partnerAssociations.ts`.
    - **Fix:** replace with "Miami and South Florida REALTORS®". **Question for you:** the video titles name real association videos. Should their displayed titles be renamed?
  - **[P1] · `figures.json`:** the `source` fields of `partnerAssociations`, `internationalAgreements` and `mlsDataExchanges` cite "MIAMI Association of REALTORS®". **Fix in Batch 1 via `data-updater`:** source text only, values unchanged.
  - **[P2] · `figures.json` holds figures outside your verified list:**
    - `countries 75+`, used in journal source notes;
    - `mlsRank 3rd`;
    - `memberComparison 2×`;
    - `buyerAgentShare` (which *is* on your list).
    - All carry sources. Question: keep or retire `75+` and `2×`?
- **Banned vocabulary:** the only hits are inside **verbatim client reviews**:
  - "dream home", `reviews.ts:75-76`;
  - "Amazing", `reviews.ts:86-87` and `ProofStrip.tsx:16`;
  - "espectacular", `reviews.ts:195`.
  - Editing a real review would misquote the client. **Question for you:** keep them verbatim as attributed quotes, or drop these quotes from the rotation? There are **0 hits** in our own copy, EN or ES.
- **Exclamation marks in body copy:** 0.
- **Time-based promises — [P0] (acceptance criterion requires 0):** `relocating-out-of-south-florida-sequence-the-sale-2026.md:51,63` uses "from day one" twice. It isn't a timeline promise, but it matches the banned phrase. · Reword to "from the first day on market" or "from launch". The other "same day" hit is factual ("sold at different prices… on the same day") and is fine.
- **Footer:** `PUBLIC_COMPLIANCE` renders the exact line on **100%** of the 130 prerendered routes. Pass.
- **Build tools in public copy:**
  - Live hits are "Google Gemini" in `TermsPage.tsx:52` and `PrivacyPage.tsx:44,62`. These are data-processor disclosures and are arguably *required* in a privacy policy. **Question for you / legal:** keep them? I recommend keeping them.
  - The UI hits are dead code (see B).
- **Third-party agencies named in public copy (flag only, not removed):**
  - **GILMAR:** 140 mentions in `GilmarSpainPage.tsx`, 18 in `SpainPartnerPortal.tsx`, 10 in `BuyerMandateForm.tsx`, 8 in `BuyerThanksPage.tsx`, 7 in `GlobalDeskPage.tsx`, 4 in `BuyersPage.tsx`, 4 in `MobileStickyCTA.tsx`, 3 each in `AgentsPage.tsx` and `Navbar.tsx`, plus `ReferralIntakeForm`, `constants`, `analytics`, `houseBotModel` and 1 journal post.
  - **Lucas Fox:** 0 mentions. No other agency names found.
  - **→ Please confirm a signed cooperation agreement covers the GILMAR name and logo** (CLAUDE.md rule 8). The unreleased GILMAR repo's own blockers say media and brand redistribution sign-off is still pending.
- **Fee, commission and retainer amounts:** 0 in public copy. The EUR 200 + EUR 100/month figures stay internal in the policy doc. Pass.
- **Fair housing:** no area described by the race, national origin or religion of its residents. Bilingual and Global Desk references are not tied to an area's make-up. Pass. The `/es/comprar` H1 targets buyers "desde España o Latinoamérica"; that is a service audience, not an area description.
- **AI visuals:** no AI footage presented as a listing was found. `NanaBananaStager` (AI virtual staging) is not rendered. Pass.

### D. Credibility

- **[P1]** · `/journal/weston-homebuyer-purchase-assistance-2026` · `.md:48` · Links to `/buyers`, which **404s** (react-snap warned "page not found /buyers"). · Change it to `/buy`.
- **[P2]** · `/gilmar-spain` · The 73-character title "GILMAR × United Realty Group" co-brands a third party. This depends on the agreement question in C.
- **Pass:** no lorem ipsum, "coming soon", placeholder listings or broken internal routes (besides the one above). Reviews are real and attributed in `reviews.ts`. SL705771, the Weston address and the URG affiliation are consistent everywhere they appear.

### E. SEO and AI search

- **[P1] Titles over 60 characters (10):**

  | Route | Length |
  |---|---|
  | `/gilmar-spain` | 73 |
  | `/vender-marbella` | 83 |
  | `/vender-barcelona` | 85 |
  | `/la-comision-secreta` (noindex) | 88 |
  | `/vender-ibiza` | 90 |
  | `/vender-valencia` | 93 |
  | `/vender-madrid` | 94 |
  | `/vender-costa-blanca` | 96 |
  | `/es/gracias/agente` and `/thanks/agent` (noindex) | 67 / 63 |

  · Shorten them to 60 or fewer.
- **[P1] Descriptions over 155 characters (26):**
  - `/es/vender` (209), `/global-desk` (196), all six `/vender-*` (167–181), `/gilmar-spain` (162);
  - 16 journal posts at 156–160. The journal gate allows 160, so it needs tightening to 155.
  - · Trim them.
- **[P1] Missing hreflang / no Spanish counterpart:** `/markets`, `/contact`, `/journal`, `/home-value`, `/about`, and 12 of 16 Sell city pages. · **Question for you:** build ES versions, or accept EN-only? Per the prompt's rules I won't create new pages without approval. `/vender-*` and `/gilmar-spain` carry no `en` alternate; that's correct if they're single-language.
- **[P2]** · `/global-desk` · The title "International Listing Activation" is approved vocabulary under the commercial policy. No change; noted for your confirmation.
- **Pass:**
  - **JSON-LD:** `RealEstateAgent`, `Organization`, `Person`, `BreadcrumbList`, `Service`, `FAQPage` and `Article`/`BlogPosting`, all parse with 0 syntax errors on every audited route.
  - One H1 per route, with no duplicate titles across 130 routes.
  - Canonicals present, and `robots.txt` is correct.
  - The sitemap lists only live routes.
- **AI-search answer blocks:** each money page has a quotable who/what/where statement in the hero and FAQ. **[P2]** `/global-desk` and `/contact` lack a 2–3 sentence factual summary near the top that includes the distribution figures.

### F. Tracking

- **[P1]** Event names differ from the spec:

  | Spec | Current | Proposed fix |
  |---|---|---|
  | `generate_lead` with `form_name` | present, but the param is `form` | add `form_name` (keep `form` for existing GA4 reports) |
  | `whatsapp_click` with `region` | `whatsapp_click_us` / `whatsapp_click_madrid` / `contact_whatsapp` (`line`) | add `whatsapp_click {region: us\|es}` alongside the existing events, so nothing breaks |
  | `phone_click` | `contact_call` | add `phone_click` |
  | `email_click` | **none** (about 15 mailto links untracked) | add a delegated mailto listener |
  | `valuation_start` | `address_start`, `seller_intake_step1` | add `valuation_start` |
  | `valuation_complete` | covered by `generate_lead` on seller forms | add `valuation_complete` |
  | `booking_click` | **none** | add it on strategy-review CTAs |

  **Tracking IDs stay untouched; these are additive events only.** GTM triggers for the new names must be added in the GTM UI. That's your action, or I can write the spec.
- **[P1]** `analytics.ts:258` · The LinkedIn conversion ID is a string. · **I need the numeric conversion ID(s) from LinkedIn Campaign Manager.**
- **[P1]** `/thanks/*` fire no events of their own, and 5 forms never redirect. · Document that conversions fire at submit, and update CLAUDE.md. No ad conversion should be keyed to a `/thanks` URL. Please confirm how your Meta/LinkedIn/Google Ads conversions are configured.
- **[P1]** Consent: Meta, LinkedIn and reb2b are gated by browser timezone only (`index.html:136-171`), and `isTrackingAllowed()` is opt-out (`consent.ts:68`). · Flagged for legal review; no policy change proposed.
- **[P2]** Meta may be double-firing if GTM also holds a Meta tag. · Check the GTM container.
- **Pass:** no duplicate GA4 (it lives only in GTM); prerender guards are in place.

### G. Performance and accessibility

- ⏳ Lighthouse mobile (Home, Sell, Global Desk) runs on the Netlify preview in Phase 4.
- **[P2]** The ExitIntentModal input has no label (see B).
- **[P2]** Vite warns about chunks over 500 kB. Bundle analysis is pending Lighthouse.
- **[P2]** The floating "Miami Desk assistant" dock (y≈670) and the cookie banner (y≈784–844) together cover about 20% of the 390 px first screen.
- **Pass:** `<html lang>` switches to `es` on `/es/*` and `/vender-*` in the prerendered HTML.

### H. Security

- `dist/` secret scan (Google keys, `sk-`, HubSpot `pat-`, Resend `re_`, Apps Script URLs, private keys, env names) found **0 hits**. Pass.
- There are no `VITE_` secrets, and nothing in `src/` reads server secrets. Pass. Note: the prompt says "only `VITE_BRIDGE_TOKEN` may be client-side", but **no `VITE_BRIDGE_TOKEN` exists**. Bridge is fully server-side, which is stricter.
- Gemini is called only from `netlify/functions/*`. `@google/genai` is in `package.json` but not imported in `src/`. Pass.
- **[P2]** `.env.example` and `ENVIRONMENT_VARIABLES.md` omit GA4_MEASUREMENT_ID, GA4_API_SECRET, HUBSPOT_SYNC_ENABLED, HUBSPOT_PRIVATE_APP_TOKEN, HUBSPOT_OWNER_ID and SELLER_NURTURE_ENABLED. `.env.example` also omits CALLMEBOT_APIKEY and WHATSAPP_ALERT_TO. · Document the names; values are not touched.
- **Reminder:** please confirm the previously exposed **Bridge credentials were rotated**. I can't verify this from the repo.

---

## 5. Proposed fix batches

The Phase 3 rules apply: one batch per branch/commit; `compliance-reviewer` runs on every copy diff; `deploy-gate` handles the preview only.

| Batch | Scope | Files (approx.) | Est. diff |
|---|---|---|---|
| **1 · P0** | (a) Backup lead path fires regardless of the primary POST result, in 9 form components. (b) ExitIntentModal: backup path + `formRenderedAt` + label + `generate_lead`. (c) "day one" ×2 in the relocating post. (d) "MIAMI Association of REALTORS®" → "Miami and South Florida REALTORS®" in UI, alt text and journal notes, pending your answer on video titles. (e) `figures.json` source strings via `data-updater`. (f) Document the HubSpot/GA4 env var **names** in `.env.example` and `ENVIRONMENT_VARIABLES.md`. (g) A `verify:*` assertion that `notifyLeadDirect` is not gated on `res.ok`. | ~20 | ~250 lines |
| **2 · P1** | (a) Above-fold CTA on `/home-value` (move the address entry up) and `/contact` (anchor CTA + chips). (b) Raise the CTA position on `/es/comprar` and `/es/spain-desk`. (c) Additive tracking events: `form_name`, `whatsapp_click{region}`, `phone_click`, `email_click`, `valuation_start`, `valuation_complete`, `booking_click`. (d) LinkedIn numeric conversion ID, once you provide it. (e) `referral-intake-es` intent score; consistent Sheets `formType`. (f) Global Desk CTA label. | ~15 | ~300 lines |
| **3 · P1 SEO** | (a) Shorten 10 titles and 26 descriptions. (b) Fix the `/buyers` → `/buy` link. (c) Tighten the journal excerpt gate from 160 to 155. (d) Answer-ready summary blocks on `/global-desk` and `/contact`. (e) Sync stale CLAUDE.md facts (`/sell` canonical, Spain routing, `/thanks` tracking). | ~40 (mostly journal frontmatter) | ~150 lines |
| **4 · P1 ES parity** | (a) A language-aware `Footer` for `/es/*`. The mandated compliance line stays identical. (b) Spanish WhatsApp prefill on `/es/*`. (c) ES counterparts of every string changed in Batches 1–3. (d) Unify the +34 number format. | ~15 | ~250 lines |
| **5 · P2** | Delete dead components (`IntelligenceDesk`, `AiRobotMascot`, `NanaBananaStager`, `LeadMagnetStrip`). Remove the honeypot instruction label. Lighthouse-driven fixes (chunking, image dimensions, contrast) after Phase 4 measurement. Assistant-dock/cookie-banner fold overlap. | ~10 | TBD after Lighthouse |

**Not proposed (needs your decision first):** new ES pages for markets, contact, journal, home-value, about and 12 cities. Any H1/thesis rewrite. Consent-policy changes.

---

## 6. Conflicts between this prompt and CLAUDE.md / your standing preferences

Please say which wins in each case.

1. **Design tokens.** The prompt lists `#04080F / #071528 / #C9A870`. **None of these exist in this repo.** The code uses CLAUDE.md's `#0B1E3F / #B08D57 / #F9F7F2`, plus Playfair Display / Raleway / JetBrains Mono (those three match). I will change no tokens either way. Which set should the docs record?
2. **Office count.** Your personal preferences say "20 URG Florida offices"; CLAUDE.md and this prompt say **19** ("20" is retired). I'm following 19.
3. **$69B.** Your personal preferences list it as a verified figure; CLAUDE.md and this prompt ban it. I'm following the ban.
4. **Spain WhatsApp routing.** CLAUDE.md says all `/es/*` use +34. The code (`constants.ts:48-71`) deliberately routes Spanish-language **Miami** pages to +1 and Spain-market pages to +34. Which is intended? I recommend the code's rule, with Spanish prefill text.
5. **Browser keys.** The prompt allows `VITE_BRIDGE_TOKEN` client-side; CLAUDE.md forbids it, and it doesn't exist. I'm keeping it server-only.
6. **"Never name build tools" vs. the Privacy/Terms Gemini disclosure.** I recommend keeping the disclosure (see C).
7. **The 93,000 framing.** The prompt says "93,000 members who can find and present the property"; CLAUDE.md says "90,000+ South Florida agents work from daily". Both avoid "blast". Which phrasing is canonical?

## 7. Questions for Carlos

1. Approve, reject or reorder **Batches 1–5**.
2. Is a **signed cooperation agreement on file with GILMAR** covering use of its name and logo on homesprofessional.com?
3. Are `HUBSPOT_SYNC_ENABLED`, `HUBSPOT_PRIVATE_APP_TOKEN` and `HUBSPOT_OWNER_ID` **set in Netlify production**? If not, owner WhatsApp alerts are off today.
4. Your **LinkedIn numeric conversion ID(s)**.
5. Verbatim client reviews containing "dream", "Amazing" and "espectacular": keep them as quotes, or drop them from rotation?
6. Association video titles that say "MIAMI Association of REALTORS®": rename the displayed titles?
7. Keep or retire `75+ countries` and `2× next-largest association` from `figures.json`?
8. Spanish counterparts for markets, contact, journal, home-value, about and 12 city pages: build them now, later, or not at all?
9. Is a **test inbox / HubSpot test pipeline** available for the Phase 4 form tests? I will not submit to real recipients.
10. Which **Netlify preview mechanism** should `deploy-gate` use: branch deploys on `audit/*`, or deploy previews on the draft PR?
11. **Reminder:** please confirm the previously exposed Bridge credentials were rotated.
