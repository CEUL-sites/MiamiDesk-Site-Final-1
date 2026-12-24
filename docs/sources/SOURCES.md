# Verified figure sources

Primary documents backing every network statistic used on the site. Keep this
file current whenever `src/data/figures.json` changes. PDFs supplied by Carlos
Uzcategui, July 2026.

## 1. MIAMI REALTORS® / RWorld merger announcement — April 20, 2026

File: `miami-rworld-merger-announcement-2026-04-20.pdf`
URL: https://www.miamirealtors.com/2026/04/20/miami-realtors-and-rworld-announce-merger-creating-the-worlds-largest-local-realtor-association/

Verified facts:

- **93,000 members** — Miami and South Florida REALTORS®, effective May 11, 2026;
  the **largest local Realtor association in the world** (MIAMI 56,000 + RWorld 37,000).
- Membership is **larger than 47 state associations**, **more than double the
  next-largest U.S. local association (43,000)**, and **~33% larger than the next
  largest in the world**.
- **$69 billion** — total real estate volume sold by MIAMI and RWorld members
  in 2025. Attribute to the association network only — never to Carlos
  Uzcategui or United Realty Group.
- Combined MLS (when formed): **third-largest MLS in the nation** (~93,000
  subscribers). Bright MLS (101,000) and CRMLS (99,000) are larger, per T3
  Sixty 2025 rankings. It will be the **largest MLS owned by one U.S. Realtor
  association**. ⚠️ Do **not** claim "largest local MLS in the world" — the
  association's own release ranks it third nationally by subscribers.
- **437+ signed international agreements** with global real estate associations.
- **11 data exchanges** with the largest MLSs in the U.S. and Canada.
- 2,830+ educational seminars/year; 300+ premium marketing tools (member-facing;
  usable if ever needed, sourced here).
- GDX (Global Data Exchange) participation is announced as upcoming — do not
  present as live.

## 2. MIAMI listings reach promo (member marketing sheet)

File: `miami-realtors-listing-reach-promo.pdf`

Verified facts:

- Listings featured on **200+ websites and apps** around the world
  (with the association's own disclaimer: *not all properties appear on all
  websites & apps; sites may change* — mirror this caveat where the figure is
  used prominently).
- Shared with **260+ MLSs across the country via RPR**.
- Marketed in **19 languages**.

## 3. United Realty Group office locations — verified August 31, 2026

Primary source: `https://www.urgfl.com/office-locations/`.

Verified facts:

- The official page heading states **21 branch locations** and lists 19 Florida
  locations plus San Antonio, Texas, and Greensboro, North Carolina.
- Pembroke Pines is listed as **Opening Soon** and must not be silently treated
  as an active office.
- The official names are **Hialeah** and **Fort Lauderdale**, not "Hialeah
  Gardens" or "East Fort Lauderdale."
- The live directory conflicts with the earlier internal count confirmation
  and July photo. Until the brokerage confirms its intended public count, site
  copy uses **Florida office network** without a number.
- `src/data/urgOffices.json` is the canonical current dataset. Carlos's South
  Florida service areas and Spain/LATAM referral markets are stored separately
  and are not physical office claims.

## 4. NAR 2025 Profile of Home Buyers and Sellers — buyer use of agents

- Source: National Association of REALTORS®, 2025 Profile of Home Buyers and
  Sellers (transactions July 2024 – June 2025).
  https://www.nar.realtor/newsroom/first-time-home-buyer-share-falls-to-historic-low-of-21-median-age-rises-to-40
- Printed figure: **88%** of home buyers purchased through an agent or broker.
- Approved public phrasing: **"nearly 9 of 10 buyers purchase through an agent
  or broker"** (`figures.buyerAgentShare`). It is a national figure; never
  restate it as "more than 90%" or as a share of South Florida MLS sales.
  `npm run verify:banned-figures` fails on the retired ">90%" wording.

## United Realty Group transaction rankings — read December 22, 2026

- Brokerage table "Most Transactions" (`https://www.urgfl.com/` and `/join-the-family/`):
  2016 #3, 2017 #2, 2018 #2, 2019 #1, 2020 #1, 2021 #2, 2022 #2. The table does **not** state
  the ranking area, the publisher or any year after 2022. Approved wording: "top 3 for most
  transactions every year from 2016 to 2022, and first in 2019 and 2020", credited to the brokerage.
- The site's undated headline "Ranked #1 Most Closed Homes" is **not** used: it has no year or source.
- Independent support: The Real Deal, September 2018, ranked the brokerage second in Broward County
  by closed sales volume (about $690 million, August 2017 to July 2018, MLS data) and dates its start to 2002.
  https://therealdeal.com/magazine/miami-september-2018/ranking-the-top-residential-brokerages-of-south-florida/
- Not the same company as United Real Estate (Dallas). Never use that firm's rankings.

## MIAMI REALTORS® network and member tools — read December 22, 2026

Used by `src/components/AssociationReach.tsx` on /agents, /global-desk and
their Spanish versions.

- **437+ and 300+ are different counts. Never swap them.** 437+ counts *signed
  international agreements* (merger announcement, April 20, 2026). 300+ counts
  *partner organizations* (https://www.miamirealtors.com/global/partners/, page
  updated December 15, 2026, and the Global Exposure page). One organization can
  hold more than one agreement. The two pages use 300+.
- The earlier source link `/global/global-partners/` no longer exists. The
  current address is `/global/partners/`.
- **282,000+ REALTORS®** in MLSs with shared access, **260+ MLSs** through RPR,
  **200+ websites and apps**, **19 languages**: "Link to the World" flyer
  (© 2025, public co-brand page https://www.miamirealtors.com/cobrand). Keep the
  association caveat that not every property appears everywhere.
- Shared MLS access with California, Georgia, Michigan, Colorado and Mexico;
  NEO; Global Property Exchange; Referral Network:
  https://www.miamirealtors.com/services/products-and-services/globalexposure/
- ListHub: the brokerage selects the publishers
  (https://www.miamirealtors.com/mls/resources/faqs).
- The Global Exposure page gives two different totals for connected
  professionals ("more than 1 million" and "over 100,000"). Do not use either.
- Member benefits (contract forms, Legal Hotline):
  https://www.floridarealtors.org/membership/benefits
- Logo and REALTOR® mark: NAR Membership Marks Manual
  (https://www.nar.realtor/membership-marks-manual). Show the association logo
  unaltered, beside the member or firm name.
- The association video "Ok to Advertise with MIAMI Products and Services" needs
  a member login and has **not** been checked.

- Downsizing film figures: `downsizing-film-worksheet.md`, using
  `miami-dade-2026-adopted-millage-chart.pdf` (Miami-Dade County Property Appraiser).
