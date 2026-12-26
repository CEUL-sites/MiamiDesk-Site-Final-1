# Journal editorial mix (approved by Carlos 2026-12-18)

## Why this exists

On 2026-12-18, Carlos said:

> "my journal is all seller posts. And even if you're a seller, you want to see how I know how to deal with buyers."

An audit of the 92 public posts that day found:

| content_goal | posts |
|---|---|
| seller_lead | 76 (83%) |
| international_listing | 8 |
| market_report | 4 |
| buyer_lead | 2 |
| lead_generation | 2 |

By category: Seller Strategy 62, Market Analysis 16, International 12, Buyer Guide 2.

Search Console shows buyer-side demand that the journal does not answer. In the window 2026-12-04 to 2026-12-17, these queries appeared and landed on generic pages:

- "real estate buyer agent south florida"
- "weston fha loan"
- "buying a mixed use property aventura, fl"
- "who are the best real estate agents for buying a luxury condo in aventura as a primary residence?"

## Weekly rotation (America/New_York date)

| Day | Audience | Slot |
|---|---|---|
| Mon | Both | Market data: a city or county report, read for buyers and for sellers |
| Tue | Buyer | How Carlos represents buyers: the buyer agreement and compensation, offer strategy, inspections, appraisal gaps, negotiating repairs |
| Wed | International | Global Desk, alternating weeks: foreign buyers purchasing in South Florida, then owners abroad selling (max 2 Spain/LATAM posts per 7 days) |
| Thu | Seller | Seller process, the contract, pricing |
| Fri | Buyer | Buyer due diligence: condo and HOA documents, insurance, flood, taxes, financing and loan limits |
| Sat | Relocation | Moving to or from South Florida: sequencing a buy and a sale, choosing an area, commuting, costs |
| Sun | Seller | Net proceeds, valuation, preparing the home |

That gives a target of about 2 seller, 2 buyer, 1 international, 1 relocation and 1 market-data post per week. Seller posts stay under 40% of any rolling 14 days.

Search data still picks the topic, but only within the day's slot. Pick the best query for that audience. Never write a seller post on a buyer day.

## Rules by audience

**Buyer posts**

- Set `category: "Buyer Guide"` and `content_goal: "buyer_lead"`.
- Show how Carlos works for buyers, step by step, and the judgment he applies.
- End with:
  - `## First Step`, linking to `/buy` ("Book a Buyer Strategy Consultation"), with the contacts.
  - A short `## What This Means If You Are Selling` section, linking to `/home-value`. This section is the proof Carlos asked for: sellers see that he knows what buyers check.

**Seller posts**

- Add a short `## What Buyers Will Check` section, so sellers see the buyer side as well.

**Relocation posts**

- Set `category: "Relocation"`.
- Set `content_goal` to `buyer_lead` or `seller_lead`, whichever the post's First Step serves.

**Market data posts**

- Set `content_goal: "market_report"`.
- Include one line for buyers and one line for sellers.

**All posts**

- Every post ends with a clear next step and the compliance line, as in CLAUDE.md.
- No guarantees.
- No figure without a primary source.

## Property-based posts: "Available Now" and "Recent Sale" (approved by Carlos 2026-12-19)

On 2026-12-18, Carlos proposed two things. First, to feature MLS listings cleared for advertising. Second, in his words, to write about "actual real estate transactions and why they are a deal or why they stand out on a certain market" instead of only information posts. The feed already returns active listings and closed sales: see `netlify/functions/closed-sales-ticker.ts` and the listings functions.

Carlos approved this section on 2026-12-19 ("approved"), after reviewing the sample in PR 368. Display rules and their sources: `docs/sources/MIAMI-MLS-IDX-DISPLAY-RULES.md`. Until that file confirms sold-listing display, the Monday post stays a market-data post that uses recent closed sales only as comparable rows in a table, and Tuesday plus alternate Friday carry the Available Now posts.

**Cadence: 2 to 3 property posts a week, inside the existing slots.**

| Day | Post | What it is |
|---|---|---|
| Mon | Recent Sale | Market data, built on 2 to 4 recent closed sales in one city: what they sold for against the city's published median, and what set them apart |
| Tue | Available Now | 3 to 5 active listings in one area or theme, each with the data point that makes it stand out |
| Fri | Available Now | Alternates with buyer due-diligence topics, in a different area from Tuesday's |

The other days stay as above.

**"Stands out" must be shown with data, never asserted.** Allowed comparisons:

- list or sale price per square foot against the city's published median from a named release
- days on market against the county median
- price changes recorded in the listing history

Never use the words "deal", "bargain", "below market" or "steal". Write instead, for example: "listed at $X per sq ft; the city's Q3 2026 median was $Y (MIAMI REALTORS® + RWorld)".

Realtor.com data is not used: its terms do not permit republishing. The Miami MLS feed through Bridge IDX is the only listing source.

**Source:** only listings in the Bridge IDX feed that are marked for internet display (IDX), pulled through the existing server-side functions on the day of the post. Re-check every listing's status before the PR is opened. Never show a listing whose seller opted out of internet display.

**Per-property analysis (Carlos 2026-12-18):** each featured property gets a short buyer's analysis built from `/.netlify/functions/listing-brief?key=<ListingKey>`:

- the estimated property tax for a buyer, calculated from the list price (see "Property tax" below), never the current owner's bill
- the association fee and how often it is charged, where present
- the year built
- 3 to 6 recent closed sales in the same ZIP code and property type, from the last 180 days, set out as a table of price, price per sq ft and close date

The post then explains why the property stands out against those sales.

**Property tax (Carlos 2026-12-25):** never publish the current owner's tax bill or an earlier year's bill, and never use either one to work out the estimate. `listing-brief` no longer returns the owner's bill. It returns `taxEstimate`: the county, the estimated tax for a year and the county estimator link. If an owner's bill appears in any other source, leave it out of the post, its FAQs, images, video and social copy. From February 1, 2027, [section 689.261(3), Florida Statutes](https://www.flsenate.gov/Laws/Statutes/2026/689.261) requires estimated taxes on homes shown on a listing platform. We apply this rule to every property post, and it is stricter than the law, which allows the owner's taxes as labelled history in some cases.

Each property post shows all four of these:

1. **The estimate:** list price x the county's current countywide average rate / 1,000. Take the rate from the [Florida Department of Revenue page](https://floridarevenue.com/property/Pages/TaxEstimator.aspx) on the day of the post, because it changes every year. If `taxEstimate` gives a different figure that day, the rates in `netlify/functions/_shared/floridaTaxRates.json` are out of date: use the Department's rate and update that file. Example: $950,000 x 19.5839 (Broward, 2026) / 1,000 = $18,604.71 a year.
2. **The label:** "Estimated property tax for a buyer", with a note that it is our calculation and not from the MLS.
3. **The link** to that county property appraiser's tax estimator, or to its homepage if it has none.
4. **The disclaimer:** "Tax rates vary within a county. The estimate does not include non-ad valorem assessments, exemptions, discounts or other tax benefits, such as the transfer of a homestead assessment difference."

If the rate cannot be confirmed that day, hold the post. If the list price changes, recalculate the estimate. Model to follow: `src/content/journal/available-now-plantation-westport-lakefront-home-2026.md`.

Insurance is shown only as a labelled estimate with its source, for example a published Citizens rate, or else left out. It is never stated as fact.

**Visitors stay on the site.** There are no links out to the MLS. Each property shows:

- a photo
- the basic facts
- its on-site listing page
- a "Request details or schedule a showing" call to action that goes to the lead forms

**Each property shows:**

- address or area, exactly as the feed permits
- list price
- beds, baths and living area
- one or two facts from the listing record
- the listing brokerage's name: "Listing courtesy of <brokerage>"
- a link to its page on /listings

**Each post shows:** the site's IDX disclaimer (`IDX_DISCLAIMER`), the MLS source and the date and time the data was pulled. A post that uses MLS statistics also carries the Section 15.4 notice, with the period filled in, directly under the source line. The text is in `docs/sources/MIAMI-MLS-IDX-DISPLAY-RULES.md`.

**Language:**

- Never "deal", "bargain", "below market" or "steal". A price comparison is allowed only when the post sets the list price beside a primary statistic it names. For example: "listed at $X per square foot; the city's Q3 2026 median was $Y (MIAMI REALTORS® + RWorld)".
- Photos only where the feed licenses them for display.
- No claims about the condition of a property beyond the listing remarks.

**Pending and recently sold:** shown only where the MLS IDX rules allow it, and only as permitted. If the rules do not allow the price, no price is shown. Where the rules are unclear, they are left out.

**First Step:** "Book a Buyer Strategy Consultation" (/buy). Carlos represents the buyer, not the listing seller, unless the property is his own listing.

**Before the first post:** confirm the current Miami MLS IDX display rules, including pending, sold and attribution, against the MLS's own rules document, and record the version in docs/sources/.

## Automations

- **Claude's morning run** follows this rotation.
- **Antigravity's daily city valuation posts** are seller posts. On a seller or market day, they count as that day's post. On a buyer, relocation or international day, Claude still writes the slot post, and Antigravity's post waits for Carlos to merge it on a seller day.
- **The afternoon refresh** alternates. On odd dates it upgrades a buyer, relocation or international post, or adds a "What Buyers Will Check" section to a ranking seller post. On even dates it follows search data as before.
