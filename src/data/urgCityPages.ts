// Content for the United Realty Group coverage-city pages (/sell-<city>).
//
// Carlos's licence is held at the URG Weston office (his Google Business
// Profile address). The other URG Florida office cities are his coverage area.
// Seven of them already have hand-built Sell<City>Page files; this file holds
// the cities that did not, rendered by src/pages/SellUrgCityPage.tsx.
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
  /** urgOffices.json branch id for the URG office in this city. */
  officeId: string;
  /** MLS `City` value for the live listings sample. */
  mlsZone: string;
  title: string;
  metaDescription: string;
  heroIntro: string;
  contextHeading: string;
  context: string[];
  areasHeading: string;
  areas: UrgCityArea[];
  /** Explains what the official city figures do and do not cover. */
  dataNote?: string;
  sellerPoints: string[];
  buyerPoints: string[];
  faqs: UrgCityFaq[];
  nearby: string[];
}

export const URG_CITY_PAGES: UrgCityPageContent[] = [
  {
    slug: "sell-boca-raton",
    city: "Boca Raton",
    county: "Palm Beach",
    officeId: "boca-raton",
    mlsZone: "Boca Raton",
    title: "Boca Raton Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Real estate agent for Boca Raton sellers and buyers: pricing from official city data, MLS positioning and negotiation. Carlos Uzcategui, United Realty Group.",
    heroIntro:
      "Boca Raton runs from Intracoastal and beach-side homes in the east to gated golf communities in the west, and the two halves price very differently. Carlos prices each home against its own segment, then positions it on the MLS for the buyer agents who work that segment.",
    contextHeading: "Two markets under one name.",
    context: [
      "East of I-95, value follows water: Intracoastal frontage, dock depth, bridge clearance and distance to the beach. Downtown, condos and townhomes around Mizner Park trade on walkability and building condition.",
      "West of the Turnpike, many homes carry a Boca Raton mailing address but sit in unincorporated Palm Beach County, inside gated golf and country-club communities. There, club membership rules, HOA fees and the age of the roof and systems shape the price as much as square footage does.",
    ],
    areasHeading: "Where Boca Raton pricing changes",
    areas: [
      { name: "Downtown and Mizner Park", note: "Condos and townhomes priced on building, amenities and walkability" },
      { name: "Intracoastal and east Boca", note: "Waterfront single-family homes where dock and bridge details move value" },
      { name: "Central Boca near FAU", note: "Established single-family streets close to I-95 and Glades Road" },
      { name: "West Boca (unincorporated)", note: "Gated golf and country-club communities with membership terms to review" },
    ],
    dataNote:
      "The official figures below cover the City of Boca Raton. Homes in unincorporated west Boca are reported under Palm Beach County, so Carlos prices those from their own community's sales.",
    sellerPoints: [
      "A pricing review built on sales inside your own segment, east or west of I-95",
      "Club, HOA and waterfront documents gathered before the first showing",
      "MLS positioning aimed at the buyer agents active in your price band",
    ],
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
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales in its segment, a suggested pricing range and a distribution plan. There is no listing commitment.",
      },
    ],
    nearby: ["sell-delray-beach", "sell-boynton-beach", "sell-lighthouse-point", "sell-coral-springs"],
  },
  {
    slug: "sell-boynton-beach",
    city: "Boynton Beach",
    county: "Palm Beach",
    officeId: "boynton-beach",
    mlsZone: "Boynton Beach",
    title: "Boynton Beach Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Boynton Beach real estate agent for sellers and buyers: city-limit and west Boynton pricing, 55+ community rules, MLS positioning. United Realty Group.",
    heroIntro:
      "Boynton Beach covers a coastal city with a marina downtown and, to the west along Jog Road, a large spread of gated and age-restricted communities. Each part has its own buyer pool and its own paperwork, and Carlos plans the sale around both.",
    contextHeading: "A coastal city and a gated western corridor.",
    context: [
      "East of I-95 the city has older single-family streets, Intracoastal condos and the marina district, where waterfront access and building condition lead the price conversation.",
      "West of the Turnpike, around Jog Road and Hagen Ranch Road, most homes sit in planned communities, many of them age-restricted (55+). Association approval, lease rules and community fees decide who can buy and how quickly the sale can close.",
    ],
    areasHeading: "Where Boynton Beach pricing changes",
    areas: [
      { name: "Downtown and the marina district", note: "Condos and townhomes near the Intracoastal and the inlet" },
      { name: "Coastal single-family streets", note: "Older homes east of I-95 where updates and flood zone matter" },
      { name: "West Boynton planned communities", note: "Gated communities with association approval and fee schedules" },
      { name: "Age-restricted (55+) communities", note: "Resale governed by community rules on occupancy and leasing" },
    ],
    dataNote:
      "The official figures below cover the City of Boynton Beach. Much of west Boynton is unincorporated Palm Beach County and is priced from its own community's sales.",
    sellerPoints: [
      "Association approval steps and documents prepared before you list",
      "Pricing from sales in your own community, not a citywide average",
      "MLS positioning for buyer agents who work your community type",
    ],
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
        a: "Against your own community and segment. Citywide figures are useful context, but sales inside your community, of similar age and layout, are what appraisers and buyers compare.",
      },
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-delray-beach", "sell-boca-raton", "sell-wellington", "sell-royal-palm-beach"],
  },
  {
    slug: "sell-cooper-city",
    city: "Cooper City",
    county: "Broward",
    officeId: "cooper-city",
    mlsZone: "Cooper City",
    title: "Cooper City Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Cooper City real estate agent next door to Weston: pricing from official city data, lot and pool value drivers, MLS positioning. United Realty Group.",
    heroIntro:
      "Cooper City sits beside Davie, Pembroke Pines and Southwest Ranches, close to Carlos's Weston office. It is a low-density city of single-family homes, many on larger lots, and buyers compare it directly with its neighbors.",
    contextHeading: "A small city that buyers shop against its neighbors.",
    context: [
      "Most of Cooper City is single-family housing, from 1970s and 1980s ranch homes to newer gated communities in the west. Lot size, pool, roof age and impact windows separate one listing from the next more than the neighborhood name does.",
      "Because buyers often search Cooper City, Weston and Pembroke Pines together, a listing here has to hold up in a side-by-side comparison. Carlos prices against sales across all three where the homes are truly comparable.",
    ],
    areasHeading: "Where Cooper City pricing changes",
    areas: [
      { name: "Embassy Lakes", note: "Established lake community with varied lot and model sizes" },
      { name: "Rock Creek", note: "Golf-course setting where view and updates move value" },
      { name: "Monterra", note: "Newer gated community with townhomes and single-family homes" },
      { name: "East Cooper City streets", note: "Older ranch homes on larger lots, priced on condition and land" },
    ],
    sellerPoints: [
      "Pricing that holds up against Weston and Pembroke Pines comparables",
      "Condition items buyers check first (roof, windows, AC) reviewed up front",
      "MLS positioning for the buyer agents working west Broward",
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
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-weston", "sell-pembroke-pines", "sell-plantation", "sell-tamarac"],
  },
  {
    slug: "sell-delray-beach",
    city: "Delray Beach",
    county: "Palm Beach",
    officeId: "delray-beach",
    mlsZone: "Delray Beach",
    title: "Delray Beach Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Delray Beach real estate agent for sellers and buyers: downtown, beach and west Delray pricing from official data, MLS positioning. United Realty Group.",
    heroIntro:
      "Delray Beach is priced block by block: distance to Atlantic Avenue and the beach, lot size near downtown, and in the west, community rules. Carlos builds the pricing review around those details before the home reaches the MLS.",
    contextHeading: "Downtown, the beach, and the communities to the west.",
    context: [
      "Near Atlantic Avenue and the Pineapple Grove arts district, buyers pay for walkability, and many older lots are valued for what can be built on them. Along the beach and the Intracoastal, frontage and building condition lead.",
      "West of I-95, much of what carries a Delray Beach address is in planned or age-restricted communities, some in unincorporated Palm Beach County. Community approval and fees are part of every sale there.",
    ],
    areasHeading: "Where Delray Beach pricing changes",
    areas: [
      { name: "Atlantic Avenue and downtown", note: "Walkable streets where lot and redevelopment value can lead" },
      { name: "Pineapple Grove", note: "Arts district north of Atlantic with townhomes and renovated homes" },
      { name: "Beach and Intracoastal", note: "Condos and waterfront homes priced on frontage and building" },
      { name: "West Delray communities", note: "Planned and 55+ communities with approval steps and fees" },
    ],
    dataNote:
      "The official figures below cover the City of Delray Beach. Western communities outside city limits are priced from their own sales.",
    sellerPoints: [
      "Pricing that separates house value from land value where that applies",
      "Community and condo documents gathered before the first showing",
      "MLS positioning for buyer agents active in your part of Delray",
    ],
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
        a: "The association's budget, reserve study and any inspection reports required under Florida's condominium safety laws. Buyers and lenders ask for these early, so having them ready avoids delays.",
      },
      {
        q: "Are west Delray homes inside the city?",
        a: "Some are and some are in unincorporated Palm Beach County. Carlos confirms the jurisdiction for each property, since it affects taxes, services and which sales data applies.",
      },
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-boca-raton", "sell-boynton-beach", "sell-wellington", "sell-lighthouse-point"],
  },
  {
    slug: "sell-hialeah",
    city: "Hialeah",
    county: "Miami-Dade",
    officeId: "hialeah",
    mlsZone: "Hialeah",
    title: "Hialeah Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Hialeah real estate agent for sellers and buyers: pricing from official city data, duplex and single-family know-how, bilingual service. United Realty Group.",
    heroIntro:
      "Hialeah's housing is mostly mid-century single-family homes, duplexes and condos, close to Miami International Airport and the Palmetto Expressway. Carlos prices each property on its own condition, permits and income potential, and works in English and Spanish.",
    contextHeading: "Homes, duplexes and income property close to the airport.",
    context: [
      "Many Hialeah homes have been expanded over the decades. Whether additions and conversions are permitted affects financing, appraisal and the price buyers can pay, so Carlos checks permit history before setting the price.",
      "Duplexes and small multi-unit buildings attract both owner-occupants and investors, who value them on rent and expenses. Those listings need the rent roll and leases ready when the first buyer agent calls.",
    ],
    areasHeading: "Where Hialeah pricing changes",
    areas: [
      { name: "Central Hialeah", note: "Mid-century single-family homes and duplexes near the Palmetto" },
      { name: "West Hialeah", note: "Newer single-family homes and townhomes toward the Turnpike" },
      { name: "Leah Arts District area", note: "Light-industrial blocks with nearby residential streets" },
      { name: "Condo buildings", note: "Older and newer buildings priced on association health and fees" },
    ],
    sellerPoints: [
      "Permit history reviewed up front so additions don't surprise a lender",
      "Rent rolls and leases organized for duplex and income-property buyers",
      "Bilingual English and Spanish communication through closing",
    ],
    buyerPoints: [
      "Permit and condition questions answered before you make an offer",
      "Income-property review using actual rents and expenses",
      "Condo association reserve and inspection status checked early",
    ],
    faqs: [
      {
        q: "Do unpermitted additions affect a Hialeah sale?",
        a: "They can. Lenders and appraisers may not count unpermitted space, which narrows the buyer pool. Carlos checks the permit record early so you can decide whether to price around it or resolve it first. Legal and permit questions go to the city or a licensed professional.",
      },
      {
        q: "How are duplexes priced in Hialeah?",
        a: "On comparable duplex sales and on income: current rents, lease terms and expenses. Having leases and a rent roll ready helps buyer agents and lenders move.",
      },
      {
        q: "Can I work with Carlos in Spanish?",
        a: "Yes. Carlos works in English and Spanish at every stage, from the first review to closing.",
      },
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-doral", "sell-miami", "sell-kendall", "sell-pembroke-pines"],
  },
  {
    slug: "sell-lighthouse-point",
    city: "Lighthouse Point",
    county: "Broward",
    officeId: "lighthouse-point",
    mlsZone: "Lighthouse Point",
    title: "Lighthouse Point Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Lighthouse Point real estate agent for canal-front sellers and buyers: dock, seawall and inlet details, official city data, MLS positioning. United Realty Group.",
    heroIntro:
      "Lighthouse Point is a small Broward city of canal-front homes near the Hillsboro Inlet. Price here depends on the water: canal width, dock and seawall condition, and the route to the inlet. Carlos documents those details before the home is listed.",
    contextHeading: "A boating city where the water sets the price.",
    context: [
      "Most single-family homes in Lighthouse Point sit on canals with access to the Intracoastal and the Hillsboro Inlet. Buyers compare frontage, dock size, lift capacity and seawall age, and they ask about the route to open water.",
      "Ocean access does not mean every boat fits: fixed bridges, canal depth and turning room differ from street to street. Carlos records these facts for each listing so buyer agents can match the right boat owner to the right home.",
    ],
    areasHeading: "Where Lighthouse Point pricing changes",
    areas: [
      { name: "Wide-canal frontage", note: "Homes with room for larger boats, priced on frontage and dock" },
      { name: "Interior canals", note: "Quieter water where bridge clearance and depth set the buyer pool" },
      { name: "Dry-lot streets", note: "Non-waterfront homes priced on lot, updates and proximity to the water" },
      { name: "Condos near the Intracoastal", note: "Older buildings priced on association condition and fees" },
    ],
    sellerPoints: [
      "Dock, lift, seawall and route-to-inlet facts documented for buyer agents",
      "Pricing from closely matched waterfront sales, not a city average",
      "MLS positioning for agents who work with boating buyers",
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
        a: "Most condos in the city are in older buildings, while single-family homes are mostly waterfront. The official figures below report the two separately for that reason.",
      },
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-pompano-beach", "sell-boca-raton", "sell-fort-lauderdale", "sell-coral-springs"],
  },
  {
    slug: "sell-palm-beach-gardens",
    city: "Palm Beach Gardens",
    county: "Palm Beach",
    officeId: "palm-beach-gardens",
    mlsZone: "Palm Beach Gardens",
    title: "Palm Beach Gardens Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Palm Beach Gardens real estate agent: golf and club communities, PGA corridor pricing from official city data, MLS positioning. United Realty Group.",
    heroIntro:
      "Palm Beach Gardens is built around golf and club communities along the PGA Boulevard and Donald Ross Road corridors. Club terms, community fees and home condition shape what buyers can pay, and Carlos builds them into the price from the start.",
    contextHeading: "Club communities and the PGA corridor.",
    context: [
      "A large share of homes sit inside gated golf communities such as PGA National, BallenIsles, Mirasol and Old Palm. Membership categories, initiation fees and annual dues differ widely, so two similar houses can carry very different total costs for a buyer.",
      "Closer to The Gardens Mall and PGA Boulevard, condos and townhomes trade on location and building condition. Buyers relocating to northern Palm Beach County often compare the Gardens with Jupiter and North Palm Beach in the same search.",
    ],
    areasHeading: "Where Palm Beach Gardens pricing changes",
    areas: [
      { name: "PGA National", note: "Resort community with a range of home types and club options" },
      { name: "BallenIsles and Mirasol", note: "Gated club communities where membership terms affect price" },
      { name: "Old Palm and newer gated estates", note: "Higher price points priced on lot, finish and club" },
      { name: "PGA Boulevard condos and townhomes", note: "Close to shopping and offices, priced on building and fees" },
    ],
    sellerPoints: [
      "Club and community costs laid out so buyers see the full picture",
      "Pricing from sales inside your own community and membership type",
      "MLS positioning for buyer agents working northern Palm Beach County",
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
        a: "Often. Buyers moving to northern Palm Beach County tend to search the Gardens, Jupiter and North Palm Beach together, so the listing is positioned for that comparison.",
      },
      {
        q: "Does the URG Palm Beach Gardens office help with my sale?",
        a: "United Realty Group has a branch on Donald Ross Road, part of the same brokerage network. Carlos's license is held at the Weston office, and he leads the pricing, marketing and negotiation for your sale.",
      },
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-royal-palm-beach", "sell-wellington", "sell-boynton-beach", "sell-delray-beach"],
  },
  {
    slug: "sell-royal-palm-beach",
    city: "Royal Palm Beach",
    county: "Palm Beach",
    officeId: "royal-palm-beach",
    mlsZone: "Royal Palm Beach",
    title: "Royal Palm Beach Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Royal Palm Beach real estate agent for sellers and buyers: lake and canal homes, official village data, MLS positioning. United Realty Group.",
    heroIntro:
      "Royal Palm Beach is a village west of West Palm Beach, between Southern Boulevard and Okeechobee Boulevard, made up mostly of single-family homes around lakes, canals and parks. Carlos prices each home on its lot, water view and condition.",
    contextHeading: "A lake-and-park village west of West Palm Beach.",
    context: [
      "The village is largely single-family housing from the 1970s onward, with many homes on lakes and canals. Lake frontage, pool, roof age and updates are the main drivers of price.",
      "Buyers here often compare Royal Palm Beach with Wellington and Loxahatchee Groves, weighing lot size, commute to West Palm Beach and community fees. A listing has to show clearly how it stands against those options.",
    ],
    areasHeading: "Where Royal Palm Beach pricing changes",
    areas: [
      { name: "Lake-front streets", note: "Homes on the village's lakes, priced on frontage and view" },
      { name: "Canal-front streets", note: "Homes on the village canals where frontage and seawall matter" },
      { name: "Newer gated communities", note: "Townhomes and single-family homes with HOA amenities" },
      { name: "Near Royal Palm Beach Commons Park", note: "Central streets close to parks and shopping" },
    ],
    dataNote:
      "Royal Palm Beach is a village. The official report lists it as \"Royal Palm Beach (Village)\" and Florida law treats villages and cities the same for these figures.",
    sellerPoints: [
      "Pricing from closely matched lake, canal and interior sales",
      "Condition items buyers check first reviewed before you list",
      "MLS positioning for buyer agents working the western communities",
    ],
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
        a: "Yes, lake frontage and open views usually carry a premium over interior lots of the same size. The size of that premium is read from recent matched sales, not assumed.",
      },
      {
        q: "What should sellers fix before listing?",
        a: "Items buyers and insurers check first: roof, AC, water heater and windows. Carlos helps you decide what is worth doing and what is better priced in.",
      },
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-wellington", "sell-palm-beach-gardens", "sell-boynton-beach", "sell-delray-beach"],
  },
  {
    slug: "sell-tamarac",
    city: "Tamarac",
    county: "Broward",
    officeId: "tamarac",
    mlsZone: "Tamarac",
    title: "Tamarac Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Tamarac real estate agent for sellers and buyers: condo, 55+ and single-family pricing from official city data, MLS positioning. United Realty Group.",
    heroIntro:
      "Tamarac mixes single-family neighborhoods, golf communities and a large number of condos, many in age-restricted (55+) communities. Each type sells to a different buyer, and Carlos plans pricing and paperwork for the one your home fits.",
    contextHeading: "Condos, golf communities and single-family streets.",
    context: [
      "Condos and villas make up a big share of Tamarac's sales, and many sit in established 55+ communities. Association finances, special assessments and approval rules weigh heavily on what buyers can pay and how smoothly a sale closes.",
      "Single-family homes, including golf-course neighborhoods, compete with nearby Coral Springs, Sunrise and North Lauderdale. Roof age, updates and HOA fees separate the listings that move from the ones that sit.",
    ],
    areasHeading: "Where Tamarac pricing changes",
    areas: [
      { name: "Kings Point and other 55+ communities", note: "Condos and villas governed by community rules and approval" },
      { name: "Golf-course neighborhoods", note: "Single-family homes priced on view, updates and fees" },
      { name: "Woodlands and Colony West areas", note: "Established homes near golf with varied lot sizes" },
      { name: "Newer townhome communities", note: "Recent construction priced on HOA amenities and fees" },
    ],
    sellerPoints: [
      "Association budget, reserves and assessments reviewed before you list",
      "Approval steps explained to buyer agents from the first showing",
      "Pricing from sales in your own community and building",
    ],
    buyerPoints: [
      "Condo reserve and inspection status checked before you offer",
      "Community rules on age, leasing and pets reviewed early",
      "Single-family options compared with Coral Springs and Sunrise",
    ],
    faqs: [
      {
        q: "What do condo buyers in Tamarac look at first?",
        a: "The association's reserves, recent or planned special assessments, and inspection reports required under Florida's condominium safety laws. Sellers who have these ready give buyers and lenders fewer reasons to hesitate.",
      },
      {
        q: "How do 55+ rules affect a Tamarac sale?",
        a: "Age-restricted communities follow federal and Florida occupancy rules, and each community adds its own approval process. Carlos gathers the requirements at the start so the buyer's agent knows the steps.",
      },
      {
        q: "Why is the condo median so different from the single-family median?",
        a: "The two segments serve different buyers and housing types. The official report lists them separately, and Carlos prices each home against its own segment.",
      },
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-coral-springs", "sell-sunrise", "sell-plantation", "sell-lighthouse-point"],
  },
  {
    slug: "sell-wellington",
    city: "Wellington",
    county: "Palm Beach",
    officeId: "wellington",
    mlsZone: "Wellington",
    title: "Wellington Real Estate Agent | Carlos Uzcategui",
    metaDescription:
      "Wellington real estate agent for equestrian, golf and residential properties: official village data, seasonal timing, MLS positioning. United Realty Group.",
    heroIntro:
      "Wellington is known for its equestrian estates and the winter show season, but most of its homes are in residential and golf communities. Carlos prices each property for its own buyer, from horse farms to homes in gated golf communities.",
    contextHeading: "Equestrian estates, golf communities and residential streets.",
    context: [
      "Near the show grounds and polo fields, equestrian properties are valued on barn stalls, arenas, paddocks, acreage and distance to the venues. Buyer interest in these properties tends to follow the winter season, so timing and preparation matter.",
      "Elsewhere in the village, gated golf communities and established residential neighborhoods sell year-round on lot size, pool, updates and community fees. These homes compete with Royal Palm Beach and Lake Worth-area options.",
    ],
    areasHeading: "Where Wellington pricing changes",
    areas: [
      { name: "Equestrian estates", note: "Farms near the show grounds priced on facilities and acreage" },
      { name: "Palm Beach Point and Grand Prix Village", note: "Equestrian communities with private barns and riding access" },
      { name: "Golf and country-club communities", note: "Homes where club terms and fees shape the price" },
      { name: "Established residential neighborhoods", note: "Single-family homes priced on lot, pool and updates" },
    ],
    dataNote:
      "Wellington is a village. The official report lists it as \"Wellington (Village)\". Equestrian estates are few and very different from typical homes, so Carlos prices them from their own sales, not the village median.",
    sellerPoints: [
      "Barn, arena and acreage details documented for equestrian buyers",
      "Listing timing planned around the winter show season where it applies",
      "MLS positioning for buyer agents who work equestrian and club buyers",
    ],
    buyerPoints: [
      "Equestrian facilities and zoning questions raised before you offer",
      "Club and HOA costs compared across communities",
      "Residential options compared with Royal Palm Beach and nearby areas",
    ],
    faqs: [
      {
        q: "When should I list an equestrian property in Wellington?",
        a: "Buyer activity for horse properties tends to build around the winter show season, so many sellers prepare their listing ahead of it. Every property is different, and timing depends on your plans and the facilities.",
      },
      {
        q: "How are equestrian properties priced?",
        a: "From sales of comparable farms, weighing stalls, arenas, paddocks, acreage, condition and distance to the show grounds. The village median does not apply to these properties.",
      },
      {
        q: "Do non-equestrian homes sell differently?",
        a: "Yes. Most Wellington homes are in residential and golf communities and sell year-round on lot, condition and community fees, much like nearby areas.",
      },
      {
        q: "What does the free strategy review include?",
        a: "A confidential look at your property, recent comparable sales, a suggested pricing range and a distribution plan, with no listing commitment.",
      },
    ],
    nearby: ["sell-royal-palm-beach", "sell-palm-beach-gardens", "sell-boynton-beach", "sell-delray-beach"],
  },
];

export function getUrgCityPage(slug: string): UrgCityPageContent | undefined {
  return URG_CITY_PAGES.find((page) => page.slug === slug);
}
