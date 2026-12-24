# Media asset index — HomesProfessional.com

Where to find the current approved video and which older exports are superseded.
Read this before putting any video on the site or in marketing.

Last updated: 2026-12-13.

## Current flagship film — "Who's behind the sale of your home?"

The current flagship for HomesProfessional.com, approved December 2026. English, about 40 seconds.
Full handoff notes: [`docs/handoffs/flagship-film-2026-12/HANDOFF.md`](handoffs/flagship-film-2026-12/HANDOFF.md).

| Version | Use | Where |
|---|---|---|
| Website cut, 16:9 (1280x720) | **Website only.** Live on the homepage. The ending points to the site's Miami Desk chat button, so it makes no sense outside the site. | Site: `public/videos/homesprofessional-flagship-en-v1.mp4`, played by `src/components/HomeFlagshipFilm.tsx`. Drive copy: "01 - Website Film - Live Homepage Copy (16x9).mp4" in [AI Videos RE Marketing › HomesProfessional Flagship Video · December 2026](https://drive.google.com/drive/folders/1zoMX-jXWU_JLL5VPgEoMe8_35XemYEgr) |
| English captions | Paired with the website cut | Site: `public/videos/homesprofessional-flagship-en-v1.vtt`. Drive: "01 - Website Film - English Captions.vtt" (same folder) |
| Homepage loop + poster | Muted background loop and still frame for the homepage hero | `public/videos/homesprofessional-hero-loop-v1.mp4`, `public/images/homesprofessional-hero-poster-v1.webp` |
| Full-quality master, 16:9 | Source file for any new edit. Same website-only ending | Drive: "01 - Website Film - Full Quality Master (16x9).mp4" in the [private reuse kit](https://drive.google.com/drive/folders/1AN6Tvgr-IxxO8R3iBxQhT_UL74FipIy_) |
| Captions (SRT) | For the master | Drive reuse kit: "01 - Website Film - English Captions.srt" |
| Social Reel, 9:16 (1080x1920) | The cut for social use. Captions are built in, and it ends on a HomesProfessional.com call to action instead of the chat button | Drive reuse kit: "02 - Social Reel - Whos Behind the Sale (9x16).mp4" |
| Reel cover | Cover image for the Reel | Drive reuse kit: "02 - Social Reel - Cover.jpg" |
| Start Here note | Explains which version to use where | Drive reuse kit: "START HERE - Which version to use.txt" |

The reuse kit is a private folder ("HomesProfessional Flagship · Reuse Assets (not queued)").
Saving a file there does not mean it is approved to publish or schedule. Ask Carlos before posting anything.

### Rules for using it

- **Never use the website cut, or its ending, off the site** (YouTube, Instagram, Facebook, LinkedIn). For social, use the 9:16 Reel.
- For a landscape YouTube trailer, start from the full-quality master and replace the website-only ending before review (from the Start Here note).
- Keep the on-screen AI-illustration disclosures. The luxury walkthrough and planning scene are illustrations, and the market ticker is not live MLS data (from the Start Here note).
- Check music and footage rights for each new destination.

### Messaging the film carries

Copy written around the film (captions, landing copy, post text) stays seller-first:

1. **Who:** Carlos Uzcategui, 25 years of South Florida experience.
2. **Backing:** United Realty Group, 19 Florida office locations and 3,500+ agents (figures from `src/data/figures.json`; say "19 Florida office locations" or "Florida office network", never 20).
3. **What the seller gets:** pricing based on what comparable homes actually sold for, marketing that shows the home well and reaches agents working with buyers, negotiation, and help planning the next move.
4. **AI is support, not the headline.** It helps with research and follow-up. Don't lead with it.

All copy still follows the compliance rules and verified figures in `CLAUDE.md`.

## Superseded exports — keep, don't use, don't delete

These are older versions. They are kept for the record. Do not put them on the site or in new marketing, and do not delete them.

| File | Where | Replaced by |
|---|---|---|
| "South-Florida-Who-Is-Behind-Your-Listing.mp4" (Dec 3, 2026) | Drive, daily content folder "2026-12-03" | The December 2026 flagship film above (Reel for social, website cut for the site) |
| Any earlier landscape social export of this film | Drive | The 9:16 Reel. The Start Here note says not to use an earlier landscape social export in its place |
| `seller-promo-30s.mp4`, `seller-promo-30s-v2.mp4`, `seller-promo-30s-v3.mp4` (Dec 6, 2026 seller promos) | Claude project files, `promo-video/` | The flagship film, as the main seller video. Kept for reference |
| "No hero video" decision in `docs/hero-redesign-assets.json` | This repo | The homepage now plays the flagship film (#316) |

When a new version replaces the flagship, add it to the top section and move the old row here with the date.
