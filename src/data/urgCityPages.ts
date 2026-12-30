// Content for the United Realty Group coverage-city pages (/sell-<city>).
//
// Carlos's licence is held at the URG Weston office (his Google Business
// Profile address). The other URG Florida office cities are his coverage area.
// Seven of them already have hand-built Sell<City>Page files; this file holds
// the cities that did not, rendered by src/pages/SellUrgCityPage.tsx. Miramar
// and Davie have no URG office: they are here for their sales volume and are
// served from Weston. The Davie page also covers Southwest Ranches.
//
// Rules for this file (CLAUDE.md compliance section applies in full):
// - Describe the place and the housing, never the people who live there.
// - Every number shown on these pages comes from src/data/cityMarketStats.ts
//   (official Q3 2026 city reports). No figures are typed here.
// - No outcome, price or timeline promises.
// - Orlando is a URG office city but sits outside Carlos's South Florida service
//   area (urgOffices.json → carlosSouthFloridaServiceAreas), so it has no page.

export interface UrgCityArea {
  name: string;
  note: string;
}

export interface UrgCityFaq {
  q: string;
  a: string;
}

export interface UrgCityPageContent {
  slug: string;
  city: string;
  county: "Miami-Dade" | "Broward" | "Palm Beach";
  /** urgOffices.json branch id for the URG office in this city. Left out when there is none. */
  officeId?: string;
  /** MLS `City` value for the closed sales and current listings. */
  mlsZone: string;
  title: string;
  metaDescription: string;
  heroTitle: string;
  heroSecond: string;
  /** Two sentences, at most 38 words. */
  heroIntro: string;
  /** Claim about price or the sale, at most 9 words. */
  contextHeading: string;
  context: string[];
  areasHeading: string;
  areas: UrgCityArea[];
  /** Explains what the official city figures do and do not cover. */
  dataNote?: string;
  buyerPoints: string[];
  /** Journal reports about this city, listed before the shared seller guides. */
  guides?: { href: string; title: string }[];
  faqs: UrgCityFaq[];
}

export const URG_CITY_PAGES: UrgCityPageContent[] = [
  {
    slug: "sell-boca-raton",
    city: "Boca Raton",
    county: "Palm Beach",
    officeId: "boca-raton",
    mlsZone: "Boca Raton",
    title: "Sell Your Home in Boca Raton, FL | Listing Agent",
    metaDescription:
      "Real estate agent for Boca Raton sellers and buyers: pricing from official city data, MLS positioning and negotiation. Carlos Uzcategui, United Realty Group.",
    heroTitle: "Sell your Boca Raton home.",
    heroSecond: "East and west are two different markets.",
    heroIntro:
      "Boca Raton runs from Intracoastal homes in the east to gated golf communities in the west. Carlos prices yours against sales on its own side of the city, not against a citywide average.",
    contextHeading: "The right comparison depends on your side of town.",
    context: [
      "East of I-95, value follows water: Intracoastal frontage, dock depth, bridge clearance and distance to the beach. Downtown, condos and townhomes around Mizner Park trade on walkability and building condition.",
      "In west Boca, many homes carry a Boca Raton mailing address but sit in unincorporated Palm Beach County, some of them inside gated golf and country-club communities. There, club membership rules, HOA fees and the age of the roof and systems shape the price as much as square footage does.",
    ],
    areasHeading: "Where Boca Raton pricing changes",
    areas: [
      { name: "Downtown and Mizner Park", note: "Condos and townhomes priced on building, amenities and walkability." },
      { name: "Intracoastal and east Boca", note: "Waterfront single-family homes where dock and bridge details move value." },
      { name: "Central Boca", note: "Established single-family streets close to I-95 and Glades Road." },
      { name: "West Boca (unincorporated)", note: "Gated golf and country-club communities with membership terms to review." },
    ],
    dataNote:
      "The official figures on this page cover the City of Boca Raton. Homes in unincorporated west Boca are reported under Palm Beach County, so Carlos prices those from their own community's sales.",
    buyerPoints: [
      "A short list matched to budget, commute and club preferences",
      "Review of HOA, club equity and insurance costs before you offer",
      "Offer strategy based on how long similar homes have sat on the market",
    ],
    faqs: [
      {
        q: "Is a West Boca address inside the City of Boca Raton?",
        a: "Often not. Many western communities use a Boca Raton mailing address but are in unincorporated Palm Beach County, which affects property taxes, local services and which sales data applies. Carlos confirms the jurisdiction for each property before pricing it.",
      },
      {
        q: "How do club memberships affect a Boca Raton sale?",
        a: "In mandatory-membership communities the buyer usually pays an initiation or equity fee on top of the price, and that cost changes what buyers can offer. Carlos reviews the club's current terms with you so the list price accounts for them. Any figures come from the club's own documents.",
      },
      {
        q: "What drives value for waterfront homes in east Boca?",
        a: "Frontage, seawall condition, dock depth, distance to the inlet and fixed-bridge clearance. Each one is verified per property, because two homes on the same canal can suit very different boats.",
      },
    ],
  },
  {
    slug: "sell-boynton-beach",
    city: "Boynton Beach",
    county: "Palm Beach",
    officeId: "boynton-beach",
    mlsZone: "Boynton Beach",
    title: "Sell Your Home in Boynton Beach, FL | Listing Agent",
    metaDescription:
      "Boynton Beach real estate agent for sellers and buyers: city-limit and west Boynton pricing, 55+ community rules, MLS positioning. United Realty Group.",
    heroTitle: "Sell your Boynton Beach home.",
    heroSecond: "Price it by community, coast to turnpike.",
    heroIntro:
      "Carlos prices your home from sales in its own community and gathers the association paperwork before you list. A condo by the marina and a house off Jog Road are two very different sales.",
    contextHeading: "Your community's rules are part of the sale.",
    context: [
      "East of I-95 the city has older single-family streets, Intracoastal condos and the marina district, where waterfront access and building condition lead the price conversation.",
      "Farther west, around Jog Road and Hagen Ranch Road, most homes sit in planned communities, many of them age-restricted (55+). Association approval, lease rules and community fees are part of every sale there.",
    ],
    areasHeading: "Where Boynton Beach pricing changes",
    areas: [
      { name: "Downtown and the marina district", note: "Condos and townhomes near the Intracoastal and the inlet." },
      { name: "Coastal single-family streets", note: "Older homes east of I-95 where updates and flood zone matter." },
      { name: "West Boynton planned communities", note: "Gated communities with association approval and fee schedules." },
      { name: "Age-restricted (55+) communities", note: "Resale governed by community rules on occupancy and leasing." },
    ],
    dataNote:
      "The official figures on this page cover the City of Boynton Beach. Much of west Boynton is unincorporated Palm Beach County and is priced from its own community's sales.",
    buyerPoints: [
      "A clear read on association rules, fees and approval steps",
      "Comparison of coastal and western options against your budget",
      "Insurance and flood-zone questions raised before you offer",
    ],
    faqs: [
      {
        q: "How does association approval affect selling in west Boynton?",
        a: "Many communities require the buyer to be approved before closing, and some have rules on leasing and occupancy. Carlos gathers the association's requirements at the start so buyers and their agents know the steps before they write an offer.",
      },
      {
        q: "Can anyone buy in a 55+ community?",
        a: "Age-restricted communities follow federal and Florida rules on occupancy, and each one sets its own policies within them. Carlos reviews the community's current documents with you and with buyer agents so expectations are clear from the first showing.",
      },
      {
        q: "Is it better to price against the city or the community?",
        a: "Against your own community. Citywide figures are useful context, but sales inside your community, of similar age and layout, are what appraisers and buyers compare.",
      },
    ],
  },
  {
    slug: "sell-cooper-city",
    city: "Cooper City",
    county: "Broward",
    officeId: "cooper-city",
    mlsZone: "Cooper City",
    title: "Sell Your Home in Cooper City, FL | Listing Agent",
    metaDescription:
      "Cooper City real estate agent near Weston: pricing from official city data, lot and pool value drivers, MLS positioning. United Realty Group.",
    heroTitle: "Sell your Cooper City home.",
    heroSecond: "Lot, pool and roof carry the price.",
    heroIntro:
      "Buyers often look at Cooper City alongside Davie, Pembroke Pines and Weston. Carlos works from the nearby Weston office and sets a price that holds up in that side-by-side comparison.",
    contextHeading: "Buyers compare it with the cities next door.",
    context: [
      "Most of Cooper City is single-family housing, from 1970s and 1980s ranch homes to newer gated communities such as Monterra. Lot size, pool, roof age and impact windows separate one listing from the next more than the neighborhood name does.",
      "Because buyers often search Cooper City, Weston and Pembroke Pines together, a listing here has to hold up in a side-by-side comparison. Carlos prices against sales across all three where the homes are truly comparable.",
    ],
    areasHeading: "Where Cooper City pricing changes",
    areas: [
      { name: "Embassy Lakes", note: "Established lake community with varied lot and model sizes." },
      { name: "Rock Creek", note: "Established streets priced on lot, view and updates." },
      { name: "Monterra", note: "Newer gated community with townhomes and single-family homes." },
      { name: "East Cooper City streets", note: "Older ranch homes on larger lots, priced on condition and land." },
    ],
    buyerPoints: [
      "Side-by-side comparison of Cooper City, Weston and Pembroke Pines options",
      "Roof, insurance and permit history reviewed before you offer",
      "Offer terms based on how quickly similar homes have gone under contract",
    ],
    faqs: [
      {
        q: "How close is Cooper City to Carlos's office?",
        a: "Carlos's license is held at the United Realty Group Weston office, a short drive west, and United Realty Group also has a Cooper City branch on SW 53rd Street.",
      },
      {
        q: "What matters most when pricing a Cooper City home?",
        a: "Lot size, pool, roof age, impact windows and updates. Two homes in the same community can differ widely on those points, so Carlos prices from closely matched sales rather than a community average.",
      },
      {
        q: "Do buyers compare Cooper City with Weston?",
        a: "Often. Many buyers search the two together, along with Pembroke Pines and Davie, so the listing is positioned to stand up in that comparison.",
      },
    ],
  },
  {
    slug: "sell-delray-beach",
    city: "Delray Beach",
    county: "Palm Beach",
    officeId: "delray-beach",
    mlsZone: "Delray Beach",
    title: "Sell Your Home in Delray Beach, FL | Listing Agent",
    metaDescription:
      "Delray Beach real estate agent for sellers and buyers: downtown, beach and west Delray pricing from official data, MLS positioning. United Realty Group.",
    heroTitle: "Sell your Delray Beach home.",
    heroSecond: "Here, price changes block by block.",
    heroIntro:
      "Distance to Atlantic Avenue, the size of the lot and the rules of a western community can each change the price. Carlos studies those details with you before the home reaches the MLS.",
    contextHeading: "The lot can matter as much as the house.",
    context: [
      "Near Atlantic Avenue and the Pineapple Grove arts district, buyers pay for walkability, and many older lots are valued for what can be built on them. Along the beach and the Intracoastal, frontage and building condition lead.",
      "West of I-95, much of what carries a Delray Beach address is in planned or age-restricted communities, some in unincorporated Palm Beach County. Community approval and fees are part of every sale there.",
    ],
    areasHeading: "Where Delray Beach pricing changes",
    areas: [
      { name: "Atlantic Avenue and downtown", note: "Walkable streets where lot and redevelopment value can lead." },
      { name: "Pineapple Grove", note: "Arts district north of Atlantic with townhomes and renovated homes." },
      { name: "Beach and Intracoastal", note: "Condos and waterfront homes priced on frontage and building." },
      { name: "West Delray communities", note: "Planned and 55+ communities with approval steps and fees." },
    ],
    dataNote:
      "The official figures on this page cover the City of Delray Beach. Western communities outside city limits are priced from their own sales.",
    buyerPoints: [
      "Options compared by distance to downtown, the beach and your commute",
      "Condo reserve and inspection status reviewed before you offer",
      "Flood zone and insurance questions raised early",
    ],
    faqs: [
      {
        q: "Does land value matter near downtown Delray?",
        a: "On many older lots close to Atlantic Avenue, buyers weigh what can be built as much as the existing house. Carlos reviews recent lot and new-build sales nearby so the price reflects both. Zoning questions go to the city or a land-use professional.",
      },
      {
        q: "What should condo sellers prepare in Delray Beach?",
        a: "The association's budget, reserve study and any inspection reports required under Florida's condominium safety laws. Buyers and lenders ask for these early, so it helps to have them ready.",
      },
      {
        q: "Are west Delray homes inside the city?",
        a: "Some are and some are in unincorporated Palm Beach County. Carlos confirms the jurisdiction for each property, since it affects taxes, services and which sales data applies.",
      },
    ],
  },
  {
    slug: "sell-hialeah",
    city: "Hialeah",
    county: "Miami-Dade",
    officeId: "hialeah",
    mlsZone: "Hialeah",
    title: "Sell Your Home in Hialeah, FL | Listing Agent",
    metaDescription:
      "Hialeah real estate agent for sellers and buyers: pricing from official city data, duplex and single-family know-how, bilingual service. United Realty Group.",
    heroTitle: "Sell your Hialeah home.",
    heroSecond: "Get the permits right before you list.",
    heroIntro:
      "Many Hialeah homes have been added to over the years, and buyers’ lenders ask about it. Carlos checks the permit history first, then prices the home or duplex with you, in English or Spanish.",
    contextHeading: "Permits can change what a buyer can pay.",
    context: [
      "Many Hialeah homes have been expanded over the decades. Whether additions and conversions are permitted affects financing, appraisal and the price buyers can pay, so Carlos checks permit history before setting the price.",
      "Duplexes and small multi-unit buildings are valued on rent and expenses as well as condition. Those listings need the leases and a list of current rents ready before the first showing.",
    ],
    areasHeading: "Where Hialeah pricing changes",
    areas: [
      { name: "Central Hialeah", note: "Mid-century single-family homes and duplexes near the Palmetto." },
      { name: "West Hialeah", note: "Newer single-family homes and townhomes toward the Turnpike." },
      { name: "Leah Arts District area", note: "Light-industrial blocks with nearby residential streets." },
      { name: "Condo buildings", note: "Older and newer buildings priced on association health and fees." },
    ],
    buyerPoints: [
      "Permit and condition questions answered before you make an offer",
      "Income-property review using actual rents and expenses",
      "Condo association reserve and inspection status checked early",
    ],
    faqs: [
      {
        q: "Do unpermitted additions affect a Hialeah sale?",
        a: "They can. Lenders and appraisers may not count unpermitted space, which can limit what a buyer is able to finance. Carlos checks the permit record early so you can decide whether to price around it or resolve it first. Either way, ask an attorney what you must disclose to the buyer. Permit questions go to the city or a licensed professional.",
      },
      {
        q: "How are duplexes priced in Hialeah?",
        a: "On comparable duplex sales and on income: current rents, lease terms and expenses. Having the leases and a list of current rents ready lets buyers and lenders check the numbers.",
      },
      {
        q: "Can I work with Carlos in Spanish?",
        a: "Yes. Carlos works in English and Spanish at every stage, from the first review to closing.",
      },
    ],
  },
  {
    slug: "sell-lighthouse-point",
    city: "Lighthouse Point",
    county: "Broward",
    officeId: "lighthouse-point",
    mlsZone: "Lighthouse Point",
    title: "Sell Your Home in Lighthouse Point, FL | Listing Agent",
    metaDescription:
      "Lighthouse Point real estate agent for canal-front sellers and buyers: dock, seawall and inlet details, official city data, MLS positioning. United Realty Group.",
    heroTitle: "Sell your Lighthouse Point home.",
    heroSecond: "The water behind it sets the price.",
    heroIntro:
      "Before your home is listed, Carlos records the dock, the seawall, the canal and the route to Hillsboro Inlet. Those facts explain why two houses on nearby canals can have different prices.",
    contextHeading: "The dock and seawall are part of the price.",
    context: [
      "Most single-family homes in Lighthouse Point sit on canals with access to the Intracoastal and the Hillsboro Inlet. Buyers compare frontage, dock size, lift capacity and seawall age, and they ask about the route to open water.",
      "Ocean access does not mean every boat fits: fixed bridges, canal depth and turning room differ from street to street. Carlos records these facts for each listing so buyers can check the home against their own boat.",
    ],
    areasHeading: "Where Lighthouse Point pricing changes",
    areas: [
      { name: "Wide-canal frontage", note: "Homes with room for larger boats, priced on frontage and dock." },
      { name: "Interior canals", note: "Homes where bridge clearance and depth decide which boats fit." },
      { name: "Dry-lot streets", note: "Non-waterfront homes priced on lot, updates and proximity to the water." },
      { name: "Condos near the Intracoastal", note: "Older buildings priced on association condition and fees." },
    ],
    buyerPoints: [
      "Homes matched to your boat's size, draft and air clearance",
      "Seawall and dock inspection questions raised before you offer",
      "Flood zone and insurance costs reviewed early",
    ],
    faqs: [
      {
        q: "Will my boat fit at a Lighthouse Point home?",
        a: "It depends on the home. Canal depth, fixed-bridge clearance and turning room vary, so every property is checked for your boat's size, draft and air clearance. No listing can promise a fit without that check.",
      },
      {
        q: "How much does seawall condition affect price?",
        a: "Buyers and inspectors look closely at seawall age and condition because repairs are costly. Having recent inspection or repair records ready helps buyers judge the home fairly.",
      },
      {
        q: "Why do the condo figures differ so much from the house figures?",
        a: "Most condos in the city are in older buildings, while single-family homes are mostly waterfront. The official figures on this page report the two separately for that reason.",
      },
    ],
  },
  {
    slug: "sell-davie",
    city: "Davie",
    county: "Broward",
    mlsZone: "Davie",
    title: "Sell Your Home in Davie, FL | Listing Agent",
    metaDescription:
      "Selling a home in Davie or Southwest Ranches? See official Davie figures, recent closed sales and how land, fees and age change the price. United Realty Group.",
    heroTitle: "Sell your Davie home.",
    heroSecond: "The land can matter as much.",
    heroIntro:
      "A house in Forest Ridge and a home on an acre need different comparable sales. Carlos works from the nearby Weston office and prices the house, the land and the association fees together.",
    contextHeading: "Acreage and subdivision homes need different comparisons.",
    context: [
      "Davie has planned communities, many built in the 1980s and 1990s, beside older homes on acreage with no homeowners association. Two houses of the same size can sell far apart because of lot size, permitted uses, fees and condition.",
      "Southwest Ranches, next to Davie, is a town of its own, where most recent sales were homes on about an acre or more. Few homes sell there in any quarter, so Carlos looks further back in time and compares land first.",
    ],
    areasHeading: "Where Davie pricing changes",
    areas: [
      { name: "Forest Ridge, Shenandoah and Hawkes Bluff", note: "Planned communities where the model, updates, roof age and association fee set homes apart." },
      { name: "Homes on acreage", note: "Lot size, fencing, outbuildings and permitted uses are priced along with the house." },
      { name: "Southwest Ranches", note: "A separate town of larger lots. Sales are few, so each comparison needs closer study." },
      { name: "Condos and townhomes", note: "Pine Island Ridge and similar communities, where fees, reserves and rules affect what buyers can pay." },
    ],
    dataNote:
      "The official figures at the top of this page cover Davie only. Southwest Ranches is reported separately.",
    guides: [
      { href: "/journal/west-broward-home-price-reductions-2026", title: "What a price reduction does to a sale in Davie and six nearby cities" },
    ],
    buyerPoints: [
      "Permitted uses of the land confirmed with the town before you offer",
      "Well, septic, fencing and outbuilding permits checked early where they apply",
      "Davie homes compared with Cooper City, Plantation and Weston",
    ],
    faqs: [
      {
        q: "How is a Davie home on acreage priced?",
        a: "Carlos starts with sales of similar lots, then adjusts for the house, its condition, outbuildings, fencing and what the zoning allows. Price per square foot of the house alone can mislead, because it leaves out the land.",
      },
      {
        q: "Does Carlos also sell homes in Southwest Ranches?",
        a: "Yes. It is a separate town with its own rules and few sales in any quarter. Carlos looks at a longer period and compares lot size and use before the house itself.",
      },
      {
        q: "What should I gather before listing a property with land?",
        a: "Start with the survey, permits for barns, sheds, fences and additions, and any well or septic records. The town can confirm zoning and permitted uses. Having these ready helps you answer a buyer’s questions early.",
      },
      {
        q: "Does United Realty Group have an office in Davie?",
        a: "No. Carlos’s license is held at the United Realty Group Weston office, and he works with Davie owners from there. He can meet you at your property, by appointment, in English or Spanish.",
      },
    ],
  },
  {
    slug: "sell-miramar",
    city: "Miramar",
    county: "Broward",
    mlsZone: "Miramar",
    title: "Sell Your Home in Miramar, FL | Listing Agent",
    metaDescription:
      "Selling a home in Miramar, FL? See official city figures, recent closed sales and what changes the price from east Miramar to Silver Lakes. United Realty Group.",
    heroTitle: "Sell your Miramar home.",
    heroSecond: "East and west are priced differently.",
    heroIntro:
      "An older house in east Miramar and a newer one in a west Miramar community need different comparable sales. Carlos works from the nearby Weston office and prices yours against homes of its own kind.",
    contextHeading: "One city average can misprice your home.",
    context: [
      "Many houses in east Miramar were built from the 1950s to the 1970s. West of there, most communities date from the 1990s and 2000s, with a few newer ones such as Tuscan Isles. Age, lot, association fees and lake views change what a buyer will pay.",
      "Miramar also shares a long border with Pembroke Pines, and Silver Lakes has homes in both cities. Buyers compare across that line, so Carlos checks sales on both sides when the homes are truly comparable.",
    ],
    areasHeading: "Where Miramar pricing changes",
    areas: [
      { name: "East Miramar", note: "Older houses, priced on condition, roof age, permits and lot." },
      { name: "Monarch Lakes, Riviera Isles and Vizcaya", note: "Planned communities where the model, view and association fee separate one home from the next." },
      { name: "Silver Lakes and Sunset Lakes", note: "Lake communities in the west. Lot position and updates carry weight." },
      { name: "Condos and townhomes", note: "Priced apart from houses, with the association’s fees, reserves and rules in view." },
    ],
    guides: [
      { href: "/journal/west-broward-home-price-reductions-2026", title: "What a price reduction does to a sale in Miramar and six nearby cities" },
    ],
    buyerPoints: [
      "Homes in Miramar and Pembroke Pines compared side by side",
      "Association fees, rules and approval steps reviewed before you offer",
      "Roof age, permits and insurance questions raised early on older homes",
    ],
    faqs: [
      {
        q: "How is a Miramar home priced?",
        a: "Carlos starts with recent sales in your own community or on nearby streets, then adjusts for size, condition, roof age, lot, view and association fees. A city average is only background, because east and west Miramar have very different homes.",
      },
      {
        q: "Should I replace an older roof before selling?",
        a: "Not always. Roof age can affect a buyer’s insurance options, so it comes up early. Carlos compares likely repair costs with what similar homes sold for, and a licensed roofer and an insurance agent can confirm the condition and the coverage.",
      },
      {
        q: "What does my homeowners association need to provide?",
        a: "Most sales in an association need an estoppel certificate, which shows what is owed at closing, plus the governing documents and any buyer approval steps. Carlos asks for these at the start so they do not hold up the closing.",
      },
      {
        q: "Does United Realty Group have an office in Miramar?",
        a: "No. Carlos’s license is held at the United Realty Group Weston office, and he works with Miramar owners from there. He can meet you at your home, by appointment, in English or Spanish.",
      },
    ],
  },
  {
    slug: "sell-palm-beach-gardens",
    city: "Palm Beach Gardens",
    county: "Palm Beach",
    officeId: "palm-beach-gardens",
    mlsZone: "Palm Beach Gardens",
    title: "Sell Your Home in Palm Beach Gardens, FL | Listing Agent",
    metaDescription:
      "Palm Beach Gardens real estate agent: golf and club communities, PGA corridor pricing from official city data, MLS positioning. United Realty Group.",
    heroTitle: "Sell your Palm Beach Gardens home.",
    heroSecond: "Put the club terms in the plan early.",
    heroIntro:
      "In many Palm Beach Gardens communities, a buyer pays club and association costs on top of the price. Carlos gathers those terms first and builds them into your asking price and selling plan.",
    contextHeading: "Club costs change what a buyer can pay.",
    context: [
      "A large share of homes sit inside gated golf communities such as PGA National, BallenIsles, Mirasol and Old Palm. Membership categories, initiation fees and annual dues differ widely, so two similar houses can carry very different total costs for a buyer.",
      "Closer to The Gardens Mall and PGA Boulevard, condos and townhomes trade on location and building condition. Buyers often compare the Gardens with Jupiter and North Palm Beach in the same search.",
    ],
    areasHeading: "Where Palm Beach Gardens pricing changes",
    areas: [
      { name: "PGA National", note: "Resort community with a range of home types and club options." },
      { name: "BallenIsles and Mirasol", note: "Gated club communities where membership terms affect price." },
      { name: "Old Palm and newer gated estates", note: "Homes priced on lot, finish and club terms." },
      { name: "PGA Boulevard condos and townhomes", note: "Close to shopping and offices, priced on building and fees." },
    ],
    buyerPoints: [
      "Club communities compared on total cost, not price alone",
      "HOA, club and insurance documents reviewed before you offer",
      "Options across the Gardens, Jupiter and North Palm Beach weighed together",
    ],
    faqs: [
      {
        q: "How do club fees affect selling in Palm Beach Gardens?",
        a: "Buyers add initiation fees and dues to the price when they compare homes. Carlos lists the club's current terms, taken from the club's own documents, so buyers and their agents can compare fairly.",
      },
      {
        q: "Do buyers compare Palm Beach Gardens with Jupiter?",
        a: "Often. Many buyers search the Gardens, Jupiter and North Palm Beach together, so Carlos prices with those alternatives in mind.",
      },
      {
        q: "Does the URG Palm Beach Gardens office help with my sale?",
        a: "United Realty Group has a branch on Donald Ross Road, part of the same brokerage. Carlos's license is held at the Weston office, and he leads the pricing, marketing and negotiation for your sale.",
      },
    ],
  },
  {
    slug: "sell-royal-palm-beach",
    city: "Royal Palm Beach",
    county: "Palm Beach",
    officeId: "royal-palm-beach",
    mlsZone: "Royal Palm Beach",
    title: "Sell Your Home in Royal Palm Beach, FL | Listing Agent",
    metaDescription:
      "Royal Palm Beach real estate agent for sellers and buyers: lake and canal homes, official village data, MLS positioning. United Realty Group.",
    heroTitle: "Sell your Royal Palm Beach home.",
    heroSecond: "Lot, lake and condition make the price.",
    heroIntro:
      "Carlos compares your home with recent sales on similar lots, whether it sits on a lake, a canal or an interior street. He also looks at Wellington, because buyers often consider both villages.",
    contextHeading: "Your home will be compared with Wellington, too.",
    context: [
      "The village is largely single-family housing from the 1970s onward, with many homes on lakes and canals. Lake frontage, pool, roof age and updates are the main drivers of price.",
      "Buyers here often compare Royal Palm Beach with Wellington and Loxahatchee Groves, weighing lot size, commute to West Palm Beach and community fees. A listing has to show clearly how it stands against those options.",
    ],
    areasHeading: "Where Royal Palm Beach pricing changes",
    areas: [
      { name: "Lake-front streets", note: "Homes on the village's lakes, priced on frontage and view." },
      { name: "Canal-front streets", note: "Homes on the village canals where frontage and seawall matter." },
      { name: "Newer gated communities", note: "Townhomes and single-family homes with HOA amenities." },
      { name: "Near Royal Palm Beach Commons Park", note: "Central streets close to parks and shopping." },
    ],
    dataNote:
      "Royal Palm Beach is a village. The official report lists it as \"Royal Palm Beach (Village)\".",
    buyerPoints: [
      "Royal Palm Beach, Wellington and nearby options compared by total cost",
      "Roof, insurance and HOA documents reviewed before you offer",
      "Commute and lot-size trade-offs laid out clearly",
    ],
    faqs: [
      {
        q: "Is Royal Palm Beach the same as Wellington?",
        a: "No. They are separate villages that border each other. Buyers often look at both, so Carlos prices a Royal Palm Beach home with Wellington alternatives in mind.",
      },
      {
        q: "Do lake views change the price?",
        a: "They can. Carlos compares recent sales of lakefront homes with sales of similar homes on interior lots, so any difference comes from closed sales and is not assumed.",
      },
      {
        q: "What should sellers fix before listing?",
        a: "Items buyers and insurers check first: roof, AC, water heater and windows. Carlos helps you decide what is worth doing and what is better priced in.",
      },
    ],
  },
  {
    slug: "sell-tamarac",
    city: "Tamarac",
    county: "Broward",
    officeId: "tamarac",
    mlsZone: "Tamarac",
    title: "Sell Your Home in Tamarac, FL | Listing Agent",
    metaDescription:
      "Tamarac real estate agent for sellers and buyers: condo, 55+ and single-family pricing from official city data, MLS positioning. United Realty Group.",
    heroTitle: "Sell your Tamarac home.",
    heroSecond: "Every community has its own rules.",
    heroIntro:
      "A condo, a villa and a golf-course house in Tamarac each need their own price and paperwork. Carlos reviews the association’s rules, fees and reserves with you before the first showing.",
    contextHeading: "The association's finances are part of the price.",
    context: [
      "Condos and villas make up a big share of Tamarac's sales, and many sit in established 55+ communities. Association finances, special assessments and approval rules weigh on what buyers can pay and on the paperwork a sale needs.",
      "Single-family homes, including golf-course neighborhoods, compete with nearby Coral Springs, Sunrise and North Lauderdale. Roof age, updates and HOA fees are among the first things buyers compare.",
    ],
    areasHeading: "Where Tamarac pricing changes",
    areas: [
      { name: "Kings Point and other 55+ communities", note: "Condos and villas governed by community rules and approval." },
      { name: "Golf-course neighborhoods", note: "Single-family homes priced on view, updates and fees." },
      { name: "Woodlands and Colony West areas", note: "Established homes with varied lot sizes." },
      { name: "Newer townhome communities", note: "Recent construction priced on HOA amenities and fees." },
    ],
    buyerPoints: [
      "Condo reserve and inspection status checked before you offer",
      "Community rules on age, leasing and pets reviewed early",
      "Single-family options compared with Coral Springs and Sunrise",
    ],
    faqs: [
      {
        q: "What do condo buyers in Tamarac look at first?",
        a: "The association's reserves, recent or planned special assessments, and inspection reports required under Florida's condominium safety laws. Having these ready lets you answer buyers and lenders from the start.",
      },
      {
        q: "How do 55+ rules affect a Tamarac sale?",
        a: "Age-restricted communities follow federal and Florida occupancy rules, and each community adds its own approval process. Carlos gathers the requirements at the start so the buyer's agent knows the steps.",
      },
      {
        q: "Why is the condo median so different from the single-family median?",
        a: "They are different kinds of housing. The official report lists them separately, and Carlos prices each home against others of its own kind.",
      },
    ],
  },
  {
    slug: "sell-wellington",
    city: "Wellington",
    county: "Palm Beach",
    officeId: "wellington",
    mlsZone: "Wellington",
    title: "Sell Your Home in Wellington, FL | Listing Agent",
    metaDescription:
      "Wellington real estate agent for equestrian, golf and residential properties: official village data, seasonal timing, MLS positioning. United Realty Group.",
    heroTitle: "Sell your Wellington property.",
    heroSecond: "A farm is not a golf home.",
    heroIntro:
      "Carlos prices a horse farm on its barns, arenas and acreage, and a golf community home on its lot, condition and fees. Each gets its own comparison and its own selling plan.",
    contextHeading: "Horse farms and houses need separate comparisons.",
    context: [
      "Near the show grounds and polo fields, equestrian properties are valued on barn stalls, arenas, paddocks, acreage and distance to the venues. The winter show season shapes the calendar here, so preparation starts early.",
      "Elsewhere in the village, gated golf communities and established residential neighborhoods are priced on lot size, pool, updates and community fees. These homes compete with Royal Palm Beach and Lake Worth-area options.",
    ],
    areasHeading: "Where Wellington pricing changes",
    areas: [
      { name: "Equestrian estates", note: "Farms near the show grounds priced on facilities and acreage." },
      { name: "Palm Beach Point and Grand Prix Village", note: "Equestrian communities with private barns and riding access." },
      { name: "Golf and country-club communities", note: "Homes where club terms and fees shape the price." },
      { name: "Established residential neighborhoods", note: "Single-family homes priced on lot, pool and updates." },
    ],
    dataNote:
      "Wellington is a village. The official report lists it as \"Wellington (Village)\". Equestrian estates are few and very different from typical homes, so Carlos prices them from their own sales, not the village median.",
    buyerPoints: [
      "Equestrian facilities and zoning questions raised before you offer",
      "Club and HOA costs compared across communities",
      "Residential options compared with Royal Palm Beach and nearby areas",
    ],
    faqs: [
      {
        q: "When should I list an equestrian property in Wellington?",
        a: "Many sellers prepare their listing ahead of the winter show season. Every property is different, and timing depends on your plans and the facilities.",
      },
      {
        q: "How are equestrian properties priced?",
        a: "From sales of comparable farms, weighing stalls, arenas, paddocks, acreage, condition and distance to the show grounds. The village median does not apply to these properties.",
      },
      {
        q: "Do non-equestrian homes sell differently?",
        a: "Yes. Most Wellington homes are in residential and golf communities and are priced on lot, condition and community fees, much like nearby areas.",
      },
    ],
  },
];

export function getUrgCityPage(slug: string): UrgCityPageContent | undefined {
  return URG_CITY_PAGES.find((page) => page.slug === slug);
}
