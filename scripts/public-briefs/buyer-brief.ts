// Source of public/miami-buyer-brief-q3-2026.pdf.
// Describe the property, the price and the place. Never the nationality,
// language, religion or family status of the people who live or buy there.
import { CONTACT } from "../../src/constants";
import { CITY_MARKET_STATS, type SegmentStats } from "../../src/data/cityMarketStats";
import figures from "../../src/data/figures.json";
import { contactBlock, document, legalBlock, link, type Brief } from "./layout";

/** The city reports this edition was written from. The renderer stops if cityMarketStats.ts has moved on. */
export const BUYER_EDITION = { period: "Q3 2026", released: "October 16, 2026" };

const SOURCES_READ = "December 22, 2026";
const IRS = "https://www.irs.gov/individuals/international-taxpayers";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const cells = (s?: SegmentStats) =>
  s ? `<td>${usd(s.medianSalePrice)}</td><td>${s.medianDaysToContract}</td><td>${s.monthsSupply.toFixed(1)}</td>` : `<td>–</td><td>–</td><td>–</td>`;

const TABLE_CITIES = ["Miami", "Miami Beach", "Coral Gables", "Key Biscayne", "Bal Harbour", "Sunny Isles Beach", "Pinecrest", "Weston"];
const rows = TABLE_CITIES.map((city) => {
  const stats = CITY_MARKET_STATS[city];
  return `<tr><th scope="row">${city === "Miami" ? "City of Miami" : city}</th>${cells(stats.singleFamily)}${cells(stats.condoTownhome)}</tr>`;
}).join("");

const market = (name: string, body: string, check: string) =>
  `<div class="market"><h3>${name}</h3><p>${body}</p><p class="check"><strong>What to check:</strong> ${check}</p></div>`;

const howTo = `<h2>How to use this brief</h2>
<p>This is a working reference for someone preparing to buy in South Florida from another country, or without a U.S. credit history. It covers eight markets, the questions to settle with a lender, the federal withholding rule known as FIRPTA, and the steps from an accepted offer to a recorded deed.</p>
<p>Every home is open to every qualified buyer, in line with federal and Florida fair housing law. The market pages describe property, price and location so you can compare them on your own terms.</p>
<h3 class="gap">Prices side by side, ${BUYER_EDITION.period}</h3>
<table class="num"><thead>
<tr class="group"><th></th><th colspan="3">Single-family homes</th><th colspan="3">Condos and townhomes</th></tr>
<tr><th>Market</th><th>Median<br>sale price</th><th>Days to<br>contract</th><th>Months<br>of supply</th><th>Median<br>sale price</th><th>Days to<br>contract</th><th>Months<br>of supply</th></tr></thead>
<tbody>${rows}</tbody></table>
<p class="note">Brickell and Coconut Grove are neighborhoods of the City of Miami, and the report does not publish them separately. A dash means this brief has no verified figure for that property type. Days to contract is the median from listing to contract. Months of supply is how long the current inventory would last at the recent pace of sales. Medians can move sharply in small markets, where few homes sell in a quarter.</p>
<p class="note">Source: Florida REALTORS® and MIAMI REALTORS®, Local Residential Market Metrics, ${BUYER_EDITION.period} city reports, released ${BUYER_EDITION.released}.</p>`;

const marketsOne = `<h2>The markets</h2>
${market("Brickell", "A high-rise district directly south of Downtown Miami, across the Miami River. Homes are mainly condominiums, from established buildings on Brickell Avenue and Brickell Key to recent towers. Metrorail and the Metromover serve the area, and shops and restaurants are within walking distance of most buildings.", "the association’s budget, reserves and insurance, any special assessment, the building’s inspection and reserve study reports, and its rental rules.")}
${market("Coconut Grove", "A bayfront neighborhood between Brickell and Coral Gables. The housing is mixed: older single-family homes, townhomes, new construction, and condominium towers near the marinas. The village center is walkable, under a mature tree canopy.", "flood zone and elevation, the permit history of renovated homes, and tree protection rules if you plan to build or extend.")}
${market("Coral Gables", "A planned city southwest of Downtown Miami, known for Mediterranean Revival architecture and tree-lined streets. Single-family homes lead the market, with condominiums near Miracle Mile. Some homes sit on waterways that reach Biscayne Bay.", "the city’s design review for exterior changes, any historic designation, and dock and bridge clearance on waterway homes.")}
${market("Key Biscayne", "An island village reached by the Rickenbacker Causeway, between Crandon Park and Bill Baggs Cape Florida State Park. Homes are split between condominiums, many of them on the ocean, and single-family houses on interior and bayfront streets.", "flood and wind insurance quotes, association reserves, and travel times on the causeway, which is the only road to the island.")}`;

const marketsTwo = `<h2>The markets, continued</h2>
${market("Bal Harbour and Sunny Isles Beach", "Two oceanfront municipalities north of Miami Beach. Bal Harbour is a small village beside the Bal Harbour Shops. Sunny Isles Beach is a longer line of oceanfront towers, some of them carrying a design, car or hotel brand. Both are mainly condominium markets.", "monthly association fees and what they include, pending assessments, inspection and reserve reports, and the terms behind any brand name.")}
${market("Pinecrest", "A suburban village in south Miami-Dade with single-family homes on large lots. The housing runs from original ranch homes to new custom construction.", "whether the home uses septic or sewer, how much of the lot can be built on, and permits for pools and additions.")}
${market("Weston", "A planned city in western Broward County, beside the Everglades. Most homes are single-family houses in gated communities, with some townhomes and condominiums. Carlos works from the United Realty Group office in Weston.", "association fees and rules, limits on renting, and district assessments on the property tax bill.")}
${market("Miami Beach", "A barrier-island city that runs from South Beach to North Beach. Condominiums range from small Art Deco buildings to recent towers. Single-family homes are concentrated on the residential islands in Biscayne Bay and in the middle of the city.", "whether short-term rental is allowed at that address, historic district rules, and the building’s inspection and reserve reports.")}`;

const financing = `<h2>Paying with a loan</h2>
<p>Some lenders offer mortgages to buyers who have no U.S. credit history, often called foreign-national loans. The terms belong to each lender and change with the borrower, the property and the market. For that reason this brief does not quote a rate, a down payment or a loan limit.</p>
<h3 class="gap">Questions for a licensed mortgage professional</h3>
<table><tbody>
<tr><th scope="row">Down payment</th><td>What is the minimum for my case, and what would change it?</td></tr>
<tr><th scope="row">Rate and fees</th><td>Is the rate fixed or adjustable? What are the total costs, in writing?</td></tr>
<tr><th scope="row">Documents</th><td>Which bank, income and tax records do you need from my country? Must they be translated?</td></tr>
<tr><th scope="row">Reserves</th><td>How much money must remain in the bank after closing, and where?</td></tr>
<tr><th scope="row">The building</th><td>Will you lend in this condominium, given its reserves, insurance and rental rules?</td></tr>
<tr><th scope="row">Timing</th><td>How long does your review take with a complete file? Match the contract dates to the answer.</td></tr>
</tbody></table>
<h3 class="gap">If you pay cash</h3>
<p>There is no loan approval or lender appraisal to wait for. Inspections, the title search and the association’s documents still matter, and the contract should leave time for them.</p>
<h3 class="gap">The ITIN</h3>
<p>An Individual Taxpayer Identification Number is issued by the IRS, on Form W-7, to people who need a U.S. taxpayer number and cannot obtain a Social Security number. It is for federal tax purposes only. Ask your lender and your tax adviser whether you need one, and when.</p>
<p class="note">Source: ${link("https://www.irs.gov/individuals/individual-taxpayer-identification-number", "IRS, Individual taxpayer identification number")}, reviewed by the IRS October 28, 2026.</p>`;

const firpta = `<h2>FIRPTA, the withholding rule</h2>
<p>The Foreign Investment in Real Property Tax Act applies when the <strong>seller</strong> of U.S. real estate is a foreign person for tax purposes. The buyer generally has to withhold part of the price and send it to the IRS. It is an advance payment toward the seller’s U.S. tax, not the final tax.</p>
<table><tbody>
<tr><th scope="row">Why it matters to a buyer</th><td>The buyer must find out whether the seller is a foreign person. A buyer who should have withheld and did not can be held liable for the tax.</td></tr>
<tr><th scope="row">General rate</th><td>15% of the amount realized, which is generally the sale price and not the seller’s gain.</td></tr>
<tr><th scope="row">Reduced rate</th><td>10% when the amount realized is more than $300,000 and not more than $1 million, and the buyer will use the property as a residence under the IRS test.</td></tr>
<tr><th scope="row">No withholding</th><td>Possible when the amount realized is $300,000 or less, the buyer is an individual, and the property will be the buyer’s residence under the same test.</td></tr>
<tr><th scope="row">The residence test</th><td>The buyer or a family member has definite plans to live there for at least half of the days the property is in use, in each of the first two 12-month periods after the transfer.</td></tr>
<tr><th scope="row">Filing</th><td>The buyer files Forms 8288 and 8288-A and pays the amount withheld by the 20th day after the transfer.</td></tr>
<tr><th scope="row">Lower withholding</th><td>An application on Form 8288-B can be submitted on or before the transfer date. The IRS says it normally acts within 90 days of receiving everything it needs.</td></tr>
</tbody></table>
<p style="margin-top:14pt">The same rule can apply to you later, if you are a foreign person when you sell. Speak with a U.S. tax attorney or CPA before you sign a contract with a foreign seller.</p>
<p class="note">Sources: IRS, ${link(`${IRS}/firpta-withholding`, "FIRPTA withholding")}, ${link(`${IRS}/exceptions-from-firpta-withholding`, "Exceptions from FIRPTA withholding")} and ${link(`${IRS}/reporting-and-paying-tax-on-us-real-property-interests`, "Reporting and paying tax on U.S. real property interests")}, read ${SOURCES_READ}. Rules and thresholds can change.</p>`;

const closing = `<h2>From accepted offer to recorded deed</h2>
<p>There is no standard number of days. A cash purchase skips the loan steps, and a loan adds documents. The dates that count are the ones in your contract.</p>
<ol class="steps">
<li><strong>Offer and contract</strong>The contract sets the price, the deposit, the deadlines and who pays each cost.</li>
<li><strong>Deposit</strong>Funds go to the escrow agent named in the contract. Confirm wire instructions by phone, on a number you already know.</li>
<li><strong>Inspections</strong>An inspector reviews the property within the period the contract allows. The contract decides what you can do with the results.</li>
<li><strong>Loan and appraisal</strong>If you are borrowing, the lender reviews your file and orders an appraisal.</li>
<li><strong>Title and association</strong>The title company searches the public record and issues a commitment for title insurance. For a condominium or a gated community, review the budget, reserves, rules and pending assessments.</li>
<li><strong>Closing Disclosure</strong>With most mortgages, you must receive the final loan costs at least three business days before closing.</li>
<li><strong>Walk-through and signing</strong>You check the property, sign and send the balance. If you are abroad, ask the title company early which signing methods it accepts. Florida law allows online notarization.</li>
<li><strong>Recording</strong>The deed is recorded in the county’s public records.</li>
</ol>
<p class="note">Sources: ${link("https://www.consumerfinance.gov/ask-cfpb/when-do-i-get-a-closing-disclosure-en-179/", "Consumer Financial Protection Bureau, When do I get a Closing Disclosure?")}, reviewed August 8, 2024; ${link("https://www.flsenate.gov/Laws/Statutes/2025/117.265", "Florida Statutes, section 117.265 (2025)")}.</p>`;

const next = `<h2>A brief for your own search</h2>
<p>Send four things: the areas you are considering, your price range, the type of property, and how you plan to pay. Carlos prepares a buyer brief around them and reviews it with you, in English or Spanish.</p>
${contactBlock("Write to Carlos directly, or start online at " + link("https://homesprofessional.com/buy", "homesprofessional.com/buy") + ".")}
<h3 class="gap">Who prepared this</h3>
<p>Carlos Uzcategui has been a Florida licensed real estate sales associate since 2001. He works with United Realty Group, a brokerage with ${figures.urgAgents.value} agents and ${figures.urgOfficeNetwork.value} Florida office locations, and is a member of Miami and South Florida REALTORS®, an association of ${figures.members.value} members.</p>
<p class="note">Sources: United Realty Group (urgfl.com); Miami and South Florida REALTORS®, membership after the May 11, 2026 merger.</p>
${legalBlock("General information, not legal, tax, lending or investment advice. Consult a licensed mortgage professional, a U.S. tax adviser and a Florida attorney about your own case. Market figures come from the sources shown, are believed reliable but may contain errors, and can change without notice.")}`;

export function buyerBrief(photo: string): Brief {
  const title = `Miami Buyer Brief ${BUYER_EDITION.period}`;
  return {
    file: "miami-buyer-brief-q3-2026.pdf",
    title: `${title} | ${CONTACT.name}`,
    html: document(
      title,
      {
        photo,
        focus: "50% 60%",
        title: "Miami Buyer Brief",
        second: BUYER_EDITION.period,
        lead: "Eight South Florida markets with sourced prices, questions for your lender, the FIRPTA withholding rule, and the steps from accepted offer to recorded deed.",
        edition: "For buyers purchasing from abroad or without a U.S. credit history",
      },
      [howTo, marketsOne, marketsTwo, financing, firpta, closing, next],
    ),
  };
}
