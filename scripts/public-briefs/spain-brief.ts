// Source of public/spain-mls-activation-methodology-brief.pdf.
// Claims boundary: docs/GLOBAL-DESK-COMMERCIAL-POLICY.md. No direct MLS access,
// no guaranteed acceptance, placement, buyers, price or timing, no prices, no legal advice.
import { CONTACT, LEAD_MAGNETS } from "../../src/constants";
import figures from "../../src/data/figures.json";
import { contactBlock, document, legalBlock, link, type Brief } from "./layout";

const why = `<h2>Why South Florida’s agents</h2>
<p>A portal shows your property to people who are already searching in Spain. An agent works the other way round: they start with a buyer and look for the property that fits.</p>
<p>In South Florida, agents find, share and record sales in the Miami MLS. A property that is eligible and approved for it can be found there by agents who belong to an association of ${figures.members.value} members. Each agent then decides whether it suits a buyer they represent.</p>
<p>Agents matter because most purchases pass through one. In the United States, ${figures.buyerAgentShare.value} buyers purchase through an agent or broker.</p>
<p>This is professional visibility. It is not a promise of a buyer, a price or a date.</p>
<h3 class="gap">What stays with you</h3>
<p>Your agency keeps the mandate, the client and the local representation. Your team leads the visits, the negotiation and the closing in Spain. Carlos adds the work in South Florida, under a written agreement between the brokerages.</p>
<p class="note">Sources: Miami and South Florida REALTORS®, membership after the May 11, 2026 merger; National Association of REALTORS®, 2025 Profile of Home Buyers and Sellers (88% of buyers, national figure).</p>`;

const network = `<h2>The network behind the work</h2>
<p>Carlos is a member of Miami and South Florida REALTORS®, ${figures.associationRank.phrase} ${figures.associationRank.attribution}. These figures describe the association’s network, not a result for any one property.</p>
<div class="figures">
<div><b>${figures.members.value}</b>association members</div>
<div><b>${figures.usMls.value}</b>U.S. MLSs connected through the RPR data exchange</div>
<div><b>${figures.globalWebsites.value}</b>websites and apps that feature association listings</div>
<div><b>${figures.languages.value}</b>languages across those websites</div>
<div><b>${figures.partnerOrganizations.value}</b>partner organizations around the world</div>
<div><b>${figures.internationalAgreements.value}</b>signed international agreements</div>
<div><b>${figures.countries.value}</b>countries in the referral network</div>
<div><b>${figures.mlsDataExchanges.value}</b>data exchanges with other MLSs</div>
</div>
<p style="margin-top:18pt">Placement depends on the property, MLS rules and each site. Not every property appears everywhere, and participating sites change.</p>
<p class="note">Sources: Miami and South Florida REALTORS®, merger announcement (April 20, 2026), “Link to the World” (2025), ${link(figures.partnerOrganizations.cite, "Global Partners")} page (December 2026) and International Referral Network; Realtors Property Resource (RPR). Agreements and organizations are counted separately, because one organization can hold several agreements.</p>`;

const roles = `<h2>Who does what</h2>
<p>The work is divided by market and by licence. Each side acts only where it is authorized to act.</p>
<table><tbody>
<tr><th scope="row">Your agency or company in Spain</th><td>Holds the mandate and the client relationship. Confirms the authority to offer the property. Provides the facts, documents and photographs. Leads visits, negotiation and closing.</td></tr>
<tr><th scope="row">Carlos Uzcategui, through United Realty Group</th><td>Reviews how the property fits South Florida buyers. Prepares it in English for buyer agents. Submits it for the brokerage and platform reviews that apply. Presents it to Florida agents and passes their inquiries to you.</td></tr>
<tr><th scope="row">The buyer’s agent in Florida</th><td>Represents the buyer and decides whether the property suits them.</td></tr>
</tbody></table>
<h3 class="gap">Approval comes first</h3>
<p>Before any placement, a property needs written authority from the owner or mandate holder, review by the brokerage, and approval under the rules of the Miami MLS or the platform concerned. Some properties will not qualify. When that happens, Carlos tells you, and other forms of professional cooperation can still be discussed.</p>
<h3 class="gap">Licence and advice</h3>
<p>Carlos is a Florida licensed real estate sales associate. He is not licensed in Spain and does not represent clients there. He does not give legal, tax or investment advice, so have your own counsel review the agreement.</p>
<h3 class="gap">Compensation</h3>
<p>Compensation is specific to each property. It is agreed in writing through the brokerages before any work that depends on it.</p>`;

const steps = `<h2>Five steps, agreed in writing</h2>
<ol class="steps">
<li><strong>You send the property</strong>Location, price, documents and your written authority to offer it.</li>
<li><strong>Carlos reviews it</strong>How it fits South Florida buyers, what is missing, and whether it can be submitted for the Miami MLS.</li>
<li><strong>You approve the plan</strong>What is shared, with whom and on what terms. The plan also sets what will be reported to you and how often.</li>
<li><strong>Miami agents evaluate it</strong>Carlos presents the property to agents who work in its price range and property type. Each agent decides whether it suits a buyer they represent.</li>
<li><strong>The inquiry comes to you</strong>Your team leads from there. Carlos stays the contact for the Florida agent.</li>
</ol>
<p style="margin-top:14pt">The timing depends on the documents, the reviews and the platform. This brief gives no dates, because none can be promised.</p>
<h3 class="gap">What to have ready</h3>
<ul class="plain">
<li>The mandate, or the owner’s written authority to offer the property abroad</li>
<li>Exact location, areas, price and current status, including licences for new construction</li>
<li>Floor plans, and photographs you have the right to share</li>
<li>The cooperation terms you are prepared to discuss with a Florida brokerage</li>
<li>One contact person for questions, visits and offers</li>
</ul>`;

const ways = `<h2>Three ways to work together</h2>
<table><tbody>
<tr><th scope="row">Free private review<br><span style="font-weight:500;color:#53617a">One property or more</span></th><td>A private review of one property or a portfolio. No payment or listing agreement is required, and nothing is published or promoted.</td></tr>
<tr><th scope="row">Paid 90-day campaign<br><span style="font-weight:500;color:#53617a">Three properties or more</span></th><td>For eligible portfolios of at least three properties. Bilingual pages, contact with South Florida agents, and inquiries routed to you. Miami MLS placement requires approval.</td></tr>
<tr><th scope="row">Exclusive representation<br><span style="font-weight:500;color:#53617a">Separate mandate</span></th><td>A separate mandate discussed with Carlos and a local agency. Minimum six months, or twelve for rural estates, farms and ranches. Terms are agreed in writing.</td></tr>
</tbody></table>
<p style="margin-top:14pt">The review is the place to start. It shows whether a property is ready for South Florida’s agents and what it would need first.</p>
${contactBlock("Send one property, or ask for a campaign review, at " + link("https://homesprofessional.com/global-desk", "homesprofessional.com/global-desk") + ". English or Spanish.")}
${legalBlock("This brief describes a professional method of cooperation. It is not a listing agreement, an offer of representation outside Florida, or legal, tax or investment advice. It does not promise acceptance, placement, inquiries, a buyer, a price, a date or a sale. Services are subject to property, brokerage, platform, legal and compliance review. Figures come from the sources shown and can change.")}`;

export function spainBrief(photo: string): Brief {
  const title = LEAD_MAGNETS.spainActivation.title;
  return {
    file: "spain-mls-activation-methodology-brief.pdf",
    title: `${title} | ${CONTACT.name}`,
    html: document(
      title,
      {
        photo,
        focus: "50% 30%",
        title: "Activating Spanish Inventory",
        second: "Through South Florida",
        lead: "How a selected property in Spain can be reviewed, prepared and presented to South Florida buyer agents, while your agency keeps the mandate and the client.",
        edition: "For developers, agencies and property owners in Spain · 2026 edition",
      },
      [why, network, roles, steps, ways],
    ),
  };
}
