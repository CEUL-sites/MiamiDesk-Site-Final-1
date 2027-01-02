// Optional FAQ data for journal posts, keyed by slug.
// When a post has entries here, JournalPostPage renders an accessible FAQ
// section and emits FAQPage structured data so the Q&As are eligible for
// Google rich results. Keep answers concise, factual, and route tax/legal
// questions to a qualified professional (compliance).
export interface JournalFaq {
  q: string;
  a: string;
}

export const JOURNAL_FAQS: Record<string, JournalFaq[]> = {
  'moving-to-south-florida-choosing-county-2027': [
    {
      q: 'Which is cheaper to buy in, Miami-Dade, Broward or Palm Beach?',
      a: 'In November 2026 the median single-family sale price was $650,000 in Broward, $673,000 in Palm Beach and $700,000 in Miami-Dade, and the median condo price was $257,000 in Broward, $302,000 in Palm Beach and $397,490 in Miami-Dade, according to Miami and South Florida REALTORS®. Prices vary widely by neighborhood within each county.',
    },
    {
      q: 'Is it a buyer\'s or seller\'s market in South Florida right now?',
      a: 'It depends on the property type. In November 2026 single-family supply was 4.4 to 5.5 months across the three counties, which the association describes as a seller\'s market, while condo supply was 9.1 to 13.1 months, which it describes as a buyer\'s market.',
    },
    {
      q: 'When can I get the Florida homestead exemption after moving?',
      a: 'You qualify if you hold title and make the home your permanent residence on January 1, and you apply to the county property appraiser on or before March 1. A buyer who closes and moves in during 2027 is looking at the January 1, 2028 status date.',
    },
    {
      q: 'What should I check before buying a condo in South Florida?',
      a: 'For buildings of three or more habitable stories, ask for the milestone inspection report required by section 553.899, the structural integrity reserve study required by section 718.112(2)(g), the budget and recent board minutes. They show the building\'s condition, likely assessments and whether lenders will finance the unit.',
    },
  ],
  'latin-american-buyers-miami-property-advisor-2026': [
    {
      q: 'Can a foreigner from Latin America buy property in Miami?',
      a: 'Yes. Most buyers from Latin America can buy Miami property in their own name or through an entity. At purchase every buyer signs an affidavit under section 692.203, Florida Statutes, confirming they are not a prohibited foreign principal. Buyers domiciled in Cuba or under the Venezuelan regime of Nicolás Maduro who are not U.S. citizens or permanent residents should have the law reviewed by a Florida real estate attorney before choosing a property.',
    },
    {
      q: 'What does a Miami property advisor do for a Latin American buyer?',
      a: 'The advisor, a Florida licensed real estate professional working under a written buyer agreement, compares each property with recent closed sales, reviews condominium documents and ownership costs, raises the Florida foreign-principal and tax questions early, negotiates the offer and inspection items, and coordinates a remote closing with the title company or closing attorney.',
    },
    {
      q: 'How is rental income from a Miami property taxed for a nonresident?',
      a: 'According to the IRS, rental income from U.S. real property owned by a nonresident alien is taxed at 30%, or a lower treaty rate, when it is not effectively connected with a U.S. trade or business. Under Internal Revenue Code section 871(d) the owner can elect to be taxed on net income instead. A U.S. tax advisor should review the choice before the purchase.',
    },
    {
      q: 'Do I need to sign a buyer agreement to tour Miami homes from abroad?',
      a: 'Yes. Since August 17, 2024, an agent who is an MLS participant must have a written buyer agreement signed before the first tour, including live virtual tours. The agreement states the agent compensation in a specific amount, and that amount is negotiable.',
    },
  ],
  'buyer-agent-agreement-miami-2026': [
    {
      q: 'Do I have to sign a buyer agreement before touring a home in Miami?',
      a: 'In most cases, yes. Since August 17, 2024, an MLS participant working with a buyer must have a written agreement before touring a home, in person or live virtual. Visiting an open house on your own does not require one.',
    },
    {
      q: 'Who pays the buyer agent in Florida after the NAR settlement?',
      a: 'Your written agreement sets what your agent earns. The seller may still offer to pay it outside the MLS, you can ask the seller to pay it in your offer, or you pay all or part of it yourself. The agent cannot collect more than the agreed amount from any source.',
    },
    {
      q: 'What is the difference between a single agent and a transaction broker in Florida?',
      a: 'Under section 475.278, Florida Statutes, licensees are presumed to be transaction brokers, who give limited representation without loyalty. A single agent, established in writing, owes loyalty, confidentiality, obedience and full disclosure to the buyer.',
    },
    {
      q: 'Is buyer agent compensation negotiable in Miami?',
      a: 'Yes. The written agreement must state that broker commissions are not set by law and are fully negotiable, and the amount must be clear rather than open-ended.',
    },
  ],
  'west-broward-home-price-reductions-2026': [
    {
      q: 'How long does it take to sell a house in Broward after a price reduction?',
      a: 'In seven West Broward cities, four-bedroom houses that closed from July 3 to December 30, 2026 after a price reduction took a median of 51 to 94 days on the market, depending on the city. Homes that sold with no reduction took a median of 9 to 18 days. Source: Southeast Florida MLS.',
    },
    {
      q: 'What percentage of homes reduce their price before selling?',
      a: 'Of 842 four-bedroom houses that closed in seven West Broward cities from July 3 to December 30, 2026, 344 had reduced their price, about 4 in 10. The share ran from 34% in Cooper City to 49% in Weston. Source: Southeast Florida MLS.',
    },
    {
      q: 'How much below the asking price do homes sell for in Pembroke Pines?',
      a: 'Four-bedroom houses that sold with no price reduction closed at a median of 98.9% of the first asking price. Those that reduced their price closed at a median of 94.2% of it. The period is July 3 to December 30, 2026. Source: Southeast Florida MLS.',
    },
    {
      q: 'What is the median price of a four-bedroom house in Miramar and Davie?',
      a: 'Among four-bedroom houses that closed from July 3 to December 30, 2026, the median sale price was $715,000 in Miramar and $900,000 in Davie. A median is not a valuation of a specific home. Source: Southeast Florida MLS.',
    },
  ],
  'south-florida-housing-market-november-2026-sellers-buyers': [
    {
      q: 'How is the real estate market in South Florida right now?',
      a: 'In November 2026, single-family median prices rose year over year in all three counties: $700,000 in Miami-Dade (+4.3%), $650,000 in Broward (+8.3%) and $673,000 in Palm Beach (+11.2%), according to the Miami and South Florida REALTORS® releases of December 15, 2026. Condo medians were flat or lower, with 9.1 to 13.1 months of supply.',
    },
    {
      q: 'Is South Florida a buyer\'s or seller\'s market for condos?',
      a: 'Condo buyers had more choice than house buyers in November 2026. Condo months of supply was 13.1 in Miami-Dade, 10.9 in Broward and 9.1 in Palm Beach, two to three times the single-family figure, and condo sellers received a median 93% of their original list price.',
    },
    {
      q: 'What is the average home price in South Florida?',
      a: 'The monthly releases publish medians. In November 2026 the single-family median was $700,000 in Miami-Dade, $650,000 in Broward and $673,000 in Palm Beach; the condo and townhouse median was $397,490, $257,000 and $302,000. A county median is not a valuation of a specific home.',
    },
    {
      q: 'Should I sell my South Florida home before 2027?',
      a: 'It depends on your property type, area and net proceeds, not on the county median. Houses went under contract faster in November 2026 than a year earlier, while condos faced more competition. A written valuation with comparable sales and an estimated net sheet is the way to decide; the property address is enough to start.',
    },
  ],
  'available-now-plantation-westport-lakefront-home-2026': [
    {
      q: 'How do I know if a Plantation, FL home is priced right?',
      a: 'Compare its price per square foot with recent closed sales of similar homes in the same ZIP code, then adjust for size, waterfront, pool and condition. For 551 NW 108th Avenue in Westport, the twelve most recent single-family sales in 33324 closed at a median of $340 per square foot (Southeast Florida MLS via IDX, pulled December 22, 2026), against $274 for this listing. The closest match, 10912 NW 2nd Street in the same community, closed on December 2, 2026 at $342 per square foot.',
    },
    {
      q: 'Why do larger homes in Plantation sell for less per square foot?',
      a: 'Land, kitchens, bathrooms and garages cost roughly the same whatever the living area, so each extra square foot adds less to the price. In the twelve 33324 sales used in this post, the four homes above 2,600 square feet closed at a median of $324 per square foot, below the $340 median for all twelve.',
    },
    {
      q: 'What should a buyer check before making an offer on a Plantation lakefront home?',
      a: 'An inspection with four-point and wind-mitigation reports, the FEMA flood zone and the seller\'s flood disclosure under section 689.302 of the Florida Statutes, an insurance quote during the inspection period, the tax reassessment after the sale, the association documents and what the lot rights include along the lake.',
    },
    {
      q: 'Does a price reduction mean a seller will negotiate?',
      a: 'Often, but not always. A long time on the market with a reduction usually means the first price was ahead of what buyers would pay. Carlos Uzcategui builds the offer on recent comparable sales and sets inspection, appraisal and financing deadlines that protect the buyer\'s deposit. No outcome is guaranteed.',
    },
  ],
  'boca-raton-home-valuation-cma-net-proceeds-2027': [
    {
      q: 'What Are Boca Raton Home and Condo Prices Entering 2027?',
      a: 'In MIAMI REALTORS® and Florida REALTORS® Q3 2026 official city reports, Boca Raton single-family homes recorded a $1,410,000 median sale price (+24.8% YoY) and a $2,568,318 average across 3.4 months of supply, 26 median days to contract, and a 94.2% list-to-sale ratio. Condominiums and townhouses posted a $569,000 median (+45.9% YoY) across 7.4 months of supply, 79 median days, and a 92.4% list-to-sale ratio, compared with Palm Beach County November 2026 medians of $673,000 for single-family homes (4.9 months) and $302,000 for condos (9.1 months).',
    },
    {
      q: 'Why Do Automated Valuation Models Misprice Boca Raton Homes?',
      a: "Consumer portals frequently show blended Boca Raton figures near $780,000 to $800,000, obscuring the $1,158,318 spread between Boca Raton's Q3 2026 single-family median ($1,410,000) and average ($2,568,318). An institutional Comparative Market Analysis (CMA) separates Intracoastal and yacht-club estates from West Boca and downtown Mizner Park inventory, factors mandatory country-club equity contributions ($50,000 to $200,000+), isolates solar and BMAP/septic disclosures on December 7 Form SPDR-5, and verifies condo SIRS compliance under Form RCD-9.",
    },
    {
      q: 'What Closing Costs, Title Insurance, and Documentary Stamps Do Boca Raton Sellers Pay?',
      a: "Under Florida Statutes § 201.02, Palm Beach County sellers pay state deed documentary stamps at $0.70 per $100 of consideration ($9,870 on a $1,410,000 single-family sale or $3,983 on a $569,000 condo). Unlike Broward and Miami-Dade, Palm Beach County FR/BAR closing custom assigns owner's title insurance and closing-agent selection to the seller ($6,100 base on $1,410,000 or $2,920 base on $569,000 under Florida Rule 69O-186.003) unless negotiated otherwise, alongside tax prorations, HOA or condo estoppels, municipal lien searches, and negotiated brokerage compensation.",
    },
    {
      q: 'How Do 2027 Loan Limits, Citizens Insurance, and Florida Tax Laws Affect Net Proceeds?',
      a: "Effective January 1, 2027, FHFA's $855,400 conforming loan limit lifts the 20%-down purchase ceiling to $1,069,250, keeping Boca Raton's $569,000 condo median inside conforming underwriting at 7.15% 30-year fixed rates (Freddie Mac PMMS, December 17, 2026) while $1,410,000+ single-family estates rely on jumbo financing or cash. Sellers also navigate Citizens' 2026 Palm Beach County HO-3 rate cut (-11.7% average) alongside the January 1, 2027 flood mandate, December 31, 2026 Amendment 3 and condo SIRS cutoffs, February 1, 2027 Fla. Stat. § 689.261 portal tax rules, and the March 1, 2027 deadline for homestead (Form DR-501) and portability (Form DR-501T).",
    },
  ],
  'vender-casa-doral-valoracion-cma-gastos-netos-2027': [
    {
      q: '¿Cuáles son los precios de casas y condominios en Doral al entrar a 2027?',
      a: 'En los reportes municipales Q3 2026 de MIAMI REALTORS®, las casas unifamiliares en Doral registraron una mediana de $1,010,000 (+2.5% interanual) y un promedio de $1,186,239 con 6.3 meses de oferta, 49 días medianos al contrato y 95.8% de relación venta-lista. Los condominios y townhomes marcaron $489,000 (-2.2% interanual) y $506,429 promedio con 7.8 meses de oferta, 74 días medianos y 95.6% de realización, frente a medianas de Miami-Dade en octubre de 2026 de $706,000 para casas (5.4 meses) y $397,500 para condominios (12.7 meses).',
    },
    {
      q: '¿Por qué las estimaciones en línea fallan al valorar una propiedad en Doral?',
      a: 'Los algoritmos mezclan comunidades cerradas con doble HOA y cuotas CDD en los códigos postales 33166, 33172 y 33178 en un promedio genérico por pie cuadrado, ocultando la diferencia de $176,239 entre la mediana ($1,010,000) y el promedio ($1,186,239) unifamiliar. Un Análisis Comparativo de Mercado (CMA) evalúa comparables exactos por urbanización, créditos OIR-B1-1802, permisos municipales, divulgaciones de paneles solares y sistemas sépticos del Formulario SPDR-5 (7 de diciembre de 2026) y cumplimiento SIRS/RCD-9.',
    },
    {
      q: '¿Qué gastos de cierre y timbre documental paga el vendedor en Doral (Miami-Dade)?',
      a: 'Bajo Fla. Stat. § 201.02 y § 201.031(1), las escrituras individuales de viviendas unifamiliares y condominios residenciales en Miami-Dade están exentas de la sobretasa de $0.45 y pagan $0.60 por cada $100 ($6,060 en una casa de $1,010,000 o $2,934 en un condominio de $489,000). Por costumbre FR/BAR de Miami-Dade, el comprador suele elegir la compañía de títulos y pagar el seguro de título del propietario ($5,100 base en $1,010,000 bajo Rule 69O-186.003), mientras el vendedor cubre prorrateos de predial y CDD, estoppels HOA, búsqueda de gravámenes y compensación pactada.',
    },
    {
      q: '¿Cómo afectan los límites de $855,400, Citizens, FIRPTA y las leyes 2027 su neto?',
      a: 'Desde el 1 de enero de 2027, el límite conforme FHFA de $855,400 eleva el techo con 20% de inicial a $1,069,250, manteniendo la mediana unifamiliar de Doral ($1,010,000) y condominios ($489,000) dentro de financiamiento conforme con tasas de 7.23% (Freddie Mac PMMS, 10 de diciembre de 2026). También aplican el mandato de inundación de Citizens desde el 1 de enero (tras recortes de -8.6% en Miami-Dade), la ley § 689.261 en portales el 1 de febrero, la fecha de residencia de Amendment 3 (31 dic), la solicitud de homestead (DR-501) y portabilidad (DR-501T) hasta el 1 de marzo, y retenciones FIRPTA para propietarios extranjeros no residentes.',
    },
  ],
  'vender-vivienda-lujo-madrid-compradores-miami-eeuu-2027': [
    {
      q: '¿Cómo está el precio de la vivienda en Madrid y la demanda extranjera entrando en 2027?',
      a: 'Según la Estadística Registral Inmobiliaria del Colegio de Registradores para el tercer trimestre (3T 2026), Madrid capital alcanzó 5.597 €/m² y la Comunidad de Madrid lideró España con 4.565 €/m² frente a 2.512 €/m² de media nacional, mientras la demanda extranjera marcó un récord histórico del 16,05% nacional. Tras la supresión de la Golden Visa inmobiliaria mediante la Ley Orgánica 1/2025, los compradores de Estados Unidos continúan adquiriendo en Salamanca, Chamberí y La Moraleja mediante NIE y recursos propios.',
    },
    {
      q: '¿Cómo afectan el ITP del 6%, el Patrimonio y el ITSGF al comprador estadounidense en Madrid?',
      a: 'En segunda mano en la Comunidad de Madrid se aplica el 6% general de ITP (frente al 10% IVA más 0.75% AJD en obra nueva), calculado sobre el mayor valor entre escritura y valor de referencia del Catastro. Madrid mantiene una bonificación del 100% en el Impuesto sobre el Patrimonio autonómico, pero superar €2,000,000 en bienes brutos exige presentar el Modelo 714 y el ITSGF estatal grava patrimonios netos desde €3,000,000 (€3,700,000 efectivos con el mínimo exento de €700,000).',
    },
    {
      q: '¿Qué cambia el Plan RESIDE y el Decreto 27/2026 al vender un piso en Salamanca o Chamberí?',
      a: 'En el perímetro del Centro Histórico (APE 00.01, que incluye Centro, casi todo Chamberí y zonas de Salamanca y Retiro), el Plan RESIDE prohíbe nuevas viviendas de uso turístico dispersas en edificios residenciales. Fuera de ese perímetro exige acceso independiente en planta baja o primera, certificado CIVUT conforme al Decreto 27/2026 y aprobación de 3/5 de la comunidad de propietarios bajo la Ley Orgánica 1/2025, con multas desde 30.001 € por incumplimiento.',
    },
    {
      q: '¿Qué impuestos y trámites aplican si el propietario vendedor reside en Estados Unidos?',
      a: 'El comprador retiene el 3% del precio de venta (Modelo 211 en el plazo de un mes) a cuenta del 19% sobre la ganancia patrimonial neta del no residente (art. 25.1.f LIRNR, Modelo 210 en cuatro meses), además de la Plusvalía municipal dentro de los 30 días hábiles siguientes en Madrid. Si el propietario no viaja a notaría, puede otorgar poder ante Notary Public en EE. UU. con Apostilla de La Haya y traducción jurada, sin ceder la agencia española su mandato ni el cierre local al cooperar con el Miami Global Desk.',
    },
  ],
  'sell-house-as-is-needing-repairs-north-miami-2026': [
    {
      q: 'Can I sell my house as-is in North Miami, FL?',
      a: 'Yes. In a typical Florida as-is contract the seller does not agree to fund repairs, and the buyer has an inspection period in which to cancel if the results are not acceptable. The seller must still disclose known facts that materially affect the value and are not readily observable (Johnson v. Davis, 1985) and give the flood disclosure required by section 689.302, Florida Statutes.',
    },
    {
      q: 'Who buys houses that need repairs in North Miami?',
      a: 'Cash buyers, including investors and renovators, and financed buyers. In Q3 2026, 24 of the 59 single-family closings in the City of North Miami were paid in cash (MIAMI REALTORS® + RWorld, Q3 2026 Local Residential Market Metrics). Financed buyers usually pay more, but the lender and the insurer look at condition, so items such as an old roof or open permits can stop the loan until they are fixed.',
    },
    {
      q: 'Should I repair my house before selling or sell it as-is?',
      a: 'Compare the net proceeds of three paths: as-is, repair before listing, and offering a credit after the buyer inspection. Use real repair bids and recent sales of similar homes nearby. Fixing the items that block financing and insurance often reaches a larger pool of buyers; cosmetic work is usually better left to the buyer.',
    },
    {
      q: 'How long does it take to sell a house in North Miami in 2026?',
      a: 'In Q3 2026 the median time to contract for single-family homes was 59 days in the City of North Miami and 63 days in North Miami Beach, compared with 45 days across Miami-Dade County (MIAMI REALTORS® + RWorld). A house that needs work can take longer if it is priced above its condition.',
    },
  ],
  'moving-from-new-york-to-miami-beach-buying-primary-residence-2026': [
    {
      q: 'What is the Florida homestead exemption for new residents in 2027?',
      a: 'Under Amendment 3, approved by Florida voters on November 3, 2026, owners who were permanent Florida residents by December 31, 2026 can qualify for a non-school homestead exemption of up to $150,000 for tax year 2027 and $250,000 for 2028, according to the Miami-Dade Property Appraiser. New residents who establish permanent residency on or after January 1, 2027 initially qualify for up to $50,000 and become eligible for the higher amount in their fifth year with the exemption. The school board exemption stays at $25,000. Confirm your position with a Florida tax professional.',
    },
    {
      q: 'How do I prove Florida residency when moving from New York?',
      a: 'The Miami-Dade Property Appraiser accepts evidence such as a Florida driver license or ID card, Florida vehicle registration, Florida voter registration, a recorded Declaration of Domicile, and records such as a prior-year tax return, bank statements or utility payments at the Florida address. New York applies its own residency tests, so a New York tax adviser should review the plan.',
    },
    {
      q: 'Can I keep my New York apartment after moving to Florida?',
      a: 'You can, but the New York State Department of Taxation and Finance treats you as a statutory resident if you keep a permanent place of abode in New York for substantially all of the year and spend 184 days or more in the state, and as a resident if you remain domiciled there. Review the plan with a New York tax adviser before you decide.',
    },
    {
      q: 'What should I check before buying a condo in Miami Beach?',
      a: 'Ask for the milestone structural inspection report where the building is subject to one (section 553.899, Florida Statutes), the structural integrity reserve study and reserve funding (section 718.112), 12 months of board minutes, rental and pet rules, the master insurance policy, and the FEMA flood zone with a flood insurance quote before the inspection period ends.',
    },
  ],
  'florida-real-estate-closing-process-sellers-2026': [
    {
      q: 'What happens at a real estate closing in Florida for the seller?',
      a: 'The seller signs the deed, the settlement statement and the closing affidavits, the closing agent receives the buyer\'s funds, pays off the seller\'s mortgage and other liens, records the deed and disburses the net proceeds. Most of the work, including the title search, payoff letters and any association estoppel, happens in the weeks before closing day.',
    },
    {
      q: 'How long does it take to close on a house in South Florida?',
      a: 'The contract sets the closing date, and financed sales take longer than cash sales. In the MIAMI REALTORS® + RWorld October 2026 Broward release, single-family homes took a median 41 days from listing to contract and 78 days from listing to sale.',
    },
    {
      q: 'Does the seller have to be present at closing in Florida?',
      a: 'Not always. Florida allows online notarization under section 117.265 of the Florida Statutes, and sellers can often sign in advance or through a power of attorney the title company accepts. The title company decides which method it will accept, so confirm it early.',
    },
    {
      q: 'Who pays documentary stamp tax on the deed in Florida?',
      a: 'The seller usually pays it, but the contract controls. Section 201.02 sets the state rate at 70 cents per $100 of consideration, and Miami-Dade County applies a different rate structure. The title company calculates the exact amount on the settlement statement.',
    },
  ],
  'plantation-home-valuation-cma-net-proceeds-2027': [
    {
      q: 'What Are Plantation Home and Condo Prices Entering 2027?',
      a: 'In MIAMI REALTORS® Q3 2026 official municipal reports, Plantation single-family homes recorded a $695,000 median sale price (+0.6% YoY) and an $888,122 average across 3.6 months of supply, 30 median days to contract, and a 95.6% list-to-sale ratio. Condominiums and townhouses posted a $266,000 median (-3.5% YoY) across 8.6 months of supply, 68 median days, and a 94.9% list-to-sale ratio, compared with Broward County October 2026 medians of $610,000 for single-family homes (4.4 months) and $240,300 for condos (10.6 months).',
    },
    {
      q: 'Why Do Automated Valuation Models Misprice Plantation Homes?',
      a: 'Automated valuation algorithms blend acreage estates in Plantation Acres, golf-course residences in Jacaranda, non-HOA parcels in Plantation Isles, and townhome communities near Central Park into a flat $490,000 to $550,000 average, masking the $193,122 spread between Plantation\'s Q3 2026 single-family median ($695,000) and average ($888,122). An accurate Comparative Market Analysis (CMA) isolates lot size, OIR-B1-1802 wind-mitigation credits, septic/BMAP and solar disclosures on December 7 Form SPDR-5, and condo SIRS compliance under Form RCD-9.',
    },
    {
      q: 'What Closing Costs and Documentary Stamps Do Plantation Sellers Pay in Broward County?',
      a: "Under Florida Statutes § 201.02, Broward County sellers pay state deed documentary stamps at $0.70 per $100 of consideration ($4,865 on a $695,000 single-family sale or $1,862 on a $266,000 condo). By Broward County FR/BAR closing custom, the buyer customarily selects the closing agent and pays for the owner's title insurance policy ($3,550 base on $695,000 under Florida Rule 69O-186.003) unless negotiated otherwise, while sellers pay prorated property taxes, municipal lien searches, HOA or condo estoppels, and negotiated brokerage compensation.",
    },
    {
      q: 'How Do 2027 Loan Limits, Citizens Insurance, and Florida Tax Laws Affect Net Proceeds?',
      a: "Effective January 1, 2027, FHFA's $855,400 conforming loan limit lifts the 20%-down purchase ceiling to $1,069,250, keeping Plantation's $695,000 single-family median inside conforming underwriting at 7.23% 30-year fixed rates (Freddie Mac PMMS, December 10, 2026) while higher-end Plantation Acres estates rely on jumbo financing or cash buyers. Sellers also navigate Citizens' 2026 Broward HO-3 rate cut (-12.6% average) alongside the January 1, 2027 flood mandate, December 31, 2026 Amendment 3 and condo SIRS cutoffs, February 1, 2027 Fla. Stat. § 689.261 portal tax rules, and the March 1, 2027 deadline for homestead (Form DR-501) and portability (Form DR-501T).",
    },
  ],
  'sell-inherited-florida-home-from-abroad-2026': [
    {
      q: 'Can I sell an inherited house in Florida if I live in another country?',
      a: 'Yes. Heirs who live in Spain, Latin America or elsewhere can sell an inherited Florida home without moving to Florida, but someone must first have legal authority to sign the deed. That is usually a personal representative appointed through Florida probate, or ancillary administration under section 734.102 when the deceased owner lived outside Florida. Once that authority is in place, the closing documents can be signed abroad or by power of attorney if the title company accepts the method.',
    },
    {
      q: 'Can a nonresident be the personal representative of a Florida estate?',
      a: 'Only if he or she is a close relative. Under section 733.304 of the Florida Statutes, a person not domiciled in Florida can serve only if he or she is a legally adopted child or adoptive parent of the deceased, is related by lineal consanguinity, is a spouse, brother, sister, uncle, aunt, nephew or niece of the deceased or related by lineal consanguinity to one of them, or is the spouse of a person who qualifies. A family friend abroad usually cannot serve.',
    },
    {
      q: 'What is ancillary probate in Florida?',
      a: 'Ancillary administration is the Florida court process used when a nonresident dies leaving property in Florida. Under section 734.102, the court appoints an ancillary personal representative, with preference for a person the will names for Florida property and then the foreign personal representative. The representative must give notice to creditors under chapter 733, may sell the Florida property, and the court can then order the remaining property distributed to the beneficiaries.',
    },
    {
      q: 'Does FIRPTA apply when foreign heirs sell an inherited Florida home?',
      a: 'Generally yes, when the sellers are foreign persons for U.S. tax purposes. The IRS sets the general FIRPTA withholding at 15% of the amount realized, with exceptions such as a buyer residence purchased for $300,000 or less. The withholding is a prepayment, not the final tax, and inherited property generally takes a basis equal to its fair market value at the date of death under IRS Publication 551. A seller can apply on Form 8288-B for reduced withholding. A U.S. tax professional should review each heir\'s filing.',
    },
  ],
  'sell-house-in-foreclosure-south-florida-2026': [
    {
      q: 'Can I sell my house if it is in foreclosure in Florida?',
      a: 'Yes. Under section 45.0315 of the Florida Statutes, the owner can redeem the property by paying the amount owed until the clerk files the certificate of sale after the auction, or a later time if the judgment sets one. A sale to a buyer that closes and pays off the lender before that point ends the foreclosure. A signed contract alone does not stop the auction, so the closing date has to come before the sale date unless the lender agrees in writing to postpone it.',
    },
    {
      q: 'How long does the foreclosure process take in Florida?',
      a: 'Florida forecloses through the courts, so the length depends on the court calendar, the lender and whether the owner responds. Federal servicing rules in 12 CFR 1024.41 bar the first foreclosure filing until the loan is more than 120 days delinquent. Once the court enters a final judgment, section 45.031 sets the clerk\'s sale not less than 20 days or more than 35 days later, unless the lender consents to a later date. The case docket shows where a specific case stands.',
    },
    {
      q: 'Is a short sale better than foreclosure in Florida?',
      a: 'A short sale lets the owner sell for less than the payoff with the lender\'s written approval, instead of losing the property at auction. Under section 702.06, a deficiency judgment is at the court\'s discretion, and for owner-occupied homes it is limited to the gap between the debt and fair market value on the sale date. Section 95.11 gives the lender one year to sue for a residential deficiency. The approval letter should state in writing how the shortfall is treated, and a tax adviser should review any forgiven debt.',
    },
    {
      q: 'What happens to my equity if my house is sold at a foreclosure auction?',
      a: 'The auction pays the judgment and costs first. Any amount bid above that becomes surplus, which the owner or other lienholders must claim from the clerk before the clerk reports the funds as unclaimed, as the final judgment must state under section 45.031. A market sale before the auction usually returns more, because buyers compete on price and the owner receives the equity at closing. In October 2026, distressed sales were only 0.4% of Miami-Dade closings and 1.2% of Broward closings, according to MIAMI REALTORS® + RWorld.',
    },
  ],
  'sell-luxury-condo-miami-2026-market-report': [
    {
      q: 'How do I sell a luxury condo in Miami in 2026?',
      a: 'Price it against closed and active sales in the same building and its direct competitors, have the association records ready (milestone inspection, structural integrity reserve study, budgets, assessments, insurance), and list it where buyer agents work. In October 2026, Miami-Dade had 125 condo sales at $1,000,000 or more against 2,477 active listings in that range (Florida REALTORS®).',
    },
    {
      q: 'How many luxury condos sell in Miami each month?',
      a: 'In October 2026, Miami-Dade County recorded 125 condo and townhouse sales at $1,000,000 or more, down 1.6% from October 2025, according to the Florida REALTORS® Monthly Market Detail released November 16, 2026.',
    },
    {
      q: 'What is the median condo price in Bal Harbour and Key Biscayne?',
      a: 'In Q3 2026, the median condo and townhouse sale price was $2,087,500 in Bal Harbour (46 median days to contract) and $1,400,000 in Key Biscayne (60 days), according to Florida REALTORS® Q3 2026 Local Residential Market Metrics.',
    },
    {
      q: 'Is it a buyer\'s market for Miami condos in 2026?',
      a: 'Across all prices, Miami-Dade condos and townhouses had 12.7 months of supply in October 2026, which gives buyers more choice than in a balanced market. Luxury inventory at $1,000,000 or more was 2,477 active listings, 8.7% fewer than a year earlier.',
    },
  ],
  'weston-home-valuation-cma-net-proceeds-2027': [
    {
      q: 'What is the median home price in Weston, FL entering 2027?',
      a: 'In the MIAMI REALTORS® Q3 2026 Broward city report, Weston single-family homes recorded a $900,000 median sale price (-0.6% year over year), a $1,104,237 average, 4.1 months of supply, 46 median days to contract and 94.0% of original list price received. Weston townhouses and condos recorded a $444,500 median (+20.1%) with 8.3 months of supply and 43 median days to contract.',
    },
    {
      q: 'Why is an online estimate often wrong for a Weston home?',
      a: 'Automated estimates average price per square foot across Weston neighborhoods that buyers treat as separate markets. They rarely capture lake, golf or preserve exposure, guard-gated versus non-gated communities and HOA terms, public school assignment, or roof age and wind mitigation, which change the buyer\'s insurance cost. A Comparative Market Analysis prices the individual home from adjusted closed sales.',
    },
    {
      q: 'What closing costs does a Weston seller pay?',
      a: "Weston is in Broward County, where the seller customarily pays Florida deed documentary stamps at $0.70 per $100 under Fla. Stat. § 201.02, which is $6,300 on a $900,000 sale. By Broward custom the buyer usually pays the owner's title insurance policy. The seller also pays the mortgage payoff, prorated property taxes, HOA or condo estoppel fees and brokerage compensation as agreed in writing.",
    },
    {
      q: 'Can I keep my homestead savings if I sell in Weston and buy again in Florida?',
      a: 'Through Florida homestead portability, an owner who establishes a new Florida homestead may carry the lesser of $500,000 or the difference between the prior home\'s just value and assessed value, scaled down when the new home is worth less. County property appraisers state that Amendment 3 does not change portability. Confirm eligibility and filing with the property appraiser and a tax professional.',
    },
  ],
  'coral-gables-home-valuation-cma-net-proceeds-2027': [
    {
      q: 'What Are Coral Gables Home and Condo Prices Entering 2027?',
      a: 'In MIAMI REALTORS® Q3 2026 official city reports, Coral Gables single-family homes recorded a $2,150,000 median sale price (+9.5% YoY) and a $3,112,403 average across 4.5 months of supply, 42 median days to contract, and a 93.3% list-to-sale ratio. Condominiums and townhouses posted a $597,500 median (+13.8% YoY) across 7.0 months of supply, 85 median days, and a 93.5% list-to-sale ratio, compared with Miami-Dade County October 2026 medians of $706,000 for single-family homes (5.4 months) and $397,500 for condos (12.7 months).',
    },
    {
      q: 'Why Do Automated Valuation Models Misprice Coral Gables Homes?',
      a: 'Automated valuation algorithms blend waterfront enclaves such as Gables Estates and Cocoplum with historic Merrick-era residences, mid-century ranch homes, and downtown Gables condominiums into a flat price-per-square-foot estimate. An accurate Comparative Market Analysis (CMA) isolates Board of Architects and historic constraints, open municipal permits, wind-mitigation credits, solar terms disclosed on December 7 Form SPDR-5, and condo SIRS compliance under Form RCD-9.',
    },
    {
      q: 'What Closing Costs and Documentary Stamps Do Coral Gables Sellers Pay in Miami-Dade?',
      a: "Under Florida Statutes § 201.02 and § 201.031(1), individual single-family and residential condo deeds in Miami-Dade County are exempt from the $0.45 county surtax and pay $0.60 per $100 of consideration ($12,900 on a $2,150,000 single-family sale or $3,585 on a $597,500 condo). By Miami-Dade FR/BAR closing custom, the buyer customarily selects the closing agent and pays owner's title insurance ($7,950 base on $2,150,000 under Florida Rule 69O-186.003) unless negotiated otherwise, while sellers pay prorated taxes, municipal lien searches, HOA or condo estoppels, and negotiated brokerage compensation.",
    },
    {
      q: 'How Do Jumbo Loan Limits, Citizens Insurance, and Florida Tax Laws Affect Net Proceeds?',
      a: "Starting January 1, 2027, FHFA's $855,400 conforming loan limit lifts the 20%-down purchase ceiling to $1,069,250, keeping Coral Gables' $597,500 condo median inside conforming underwriting for warrantable buildings while $2,150,000 single-family sales rely on jumbo financing or all-cash buyers (37.9% of Miami-Dade sales in October 2026) at 7.23% 30-year fixed rates (Freddie Mac PMMS, December 10, 2026). Sellers also navigate Citizens' 2026 Miami-Dade personal-lines cut (-8.6% average) alongside the January 1, 2027 flood mandate, December 31, 2026 Amendment 3 and SIRS cutoffs, February 1, 2027 Fla. Stat. § 689.261 portal tax rules, and the March 1, 2027 deadline for homestead (Form DR-501) and portability (Form DR-501T).",
    },
  ],
  'coral-springs-home-valuation-cma-net-proceeds-2027': [
    {
      q: 'What Are Coral Springs Home and Condo Prices Entering 2027?',
      a: 'In MIAMI REALTORS® Q3 2026 official city reports, Coral Springs single-family homes recorded a $705,000 median sale price (+3.5% YoY) and a $741,237 average across 2.4 months of supply, 23 median days to contract, and a 96.9% list-to-sale ratio. Condominiums and townhouses posted a $236,250 median (+7.4% YoY) across 10.8 months of supply, 56 median days, and a 94.0% list-to-sale ratio, compared with Broward County October 2026 medians of $610,000 for single-family homes (4.4 months) and $240,300 for condos (10.6 months).',
    },
    {
      q: 'Why Do Automated Valuation Models Misprice Coral Springs Properties?',
      a: 'Automated valuation algorithms blend gated master-planned enclaves such as Heron Bay and Eagle Trace with non-HOA single-family tracts and older condo associations into a broad price-per-square-foot average. In a market with 2.4 months of single-family supply versus 10.8 months for condos, an accurate Comparative Market Analysis (CMA) isolates school-zone boundaries, 4-Point and OIR-B1-1802 wind-mitigation credits, solar lease or financing terms disclosed on December 7 Form SPDR-5, and building-level condo reserve compliance.',
    },
    {
      q: 'What Closing Costs and Documentary Stamps Do Coral Springs Sellers Pay in Broward County?',
      a: "Under Florida Statutes § 201.02, Broward County sellers pay state deed documentary stamps at $0.70 per $100 of the sale price ($4,935 on a $705,000 single-family sale or $7,000 on $1,000,000). By Broward County closing custom, the buyer customarily pays for the owner's title insurance policy ($3,600 base on $705,000 under Florida Rule 69O-186.003) and chooses the closing agent unless negotiated otherwise in the FR/BAR contract, while sellers pay prorated property taxes, HOA or condo estoppel fees, and negotiated brokerage compensation.",
    },
    {
      q: 'How Do 2027 Loan Limits, Citizens Insurance, and Florida Tax Laws Affect Net Proceeds?',
      a: "Effective January 1, 2027, FHFA's $855,400 conforming loan limit lifts the 20%-down purchase ceiling to $1,069,250, keeping Coral Springs' $705,000 single-family median inside conforming underwriting at 7.23% 30-year fixed rates (Freddie Mac PMMS, December 10, 2026). Sellers also navigate Citizens' 2026 Broward HO-3 rate relief (-12.6% average) alongside the January 1, 2027 flood coverage mandate, the December 31, 2026 Amendment 3 and condo SIRS cutoffs, February 1, 2027 Fla. Stat. § 689.261 portal tax rules, and the March 1, 2027 deadline for homestead (Form DR-501) and portability (Form DR-501T).",
    },
  ],
  'sell-vacant-house-weston-south-florida-2026': [
    {
      q: 'Can I sell a vacant house in Weston, FL?',
      a: 'Yes. A vacant house sells like any other, but the owner should settle four things before listing: whether the insurance policy still covers an empty home, what the move does to the homestead exemption, the monthly carrying cost, and how the empty rooms will be presented. In Q3 2026, Weston single-family homes took a median of 46 days to go under contract, according to Florida REALTORS®.',
    },
    {
      q: 'Does homeowners insurance cover a vacant house in Florida?',
      a: 'It depends on the policy. Many homeowner policies contain a vacancy or unoccupancy clause that limits coverage for certain losses once a home has been empty for a period the policy sets. Read the clause in your own policy and ask your insurer or licensed agent, in writing, whether a vacancy endorsement or a separate policy is needed while the home is for sale.',
    },
    {
      q: 'Do I lose my Florida homestead exemption if I move out before selling?',
      a: 'Homestead status is set on January 1. Under section 196.031 of the Florida Statutes, an owner who held title and made the home a permanent residence on January 1 is entitled to that year\'s exemption, so moving out during the year generally does not remove it. If the home is no longer the permanent residence on the next January 1, the exemption does not continue, and the owner should notify the property appraiser.',
    },
    {
      q: 'Is it better to sell a house vacant or furnished in South Florida?',
      a: 'Furnished or staged rooms usually photograph larger and help buyers judge scale; virtual staging, clearly labelled, is an alternative. An empty home in good condition suits renovation buyers and investors. Whichever you choose, keep power and air conditioning on, the pool clean and the yard maintained so the home shows as cared for.',
    },
  ],
  'florida-open-expired-permits-home-sellers-2026': [
    {
      q: 'Can I sell my Florida house with an open or expired permit?',
      a: 'Yes, but the permit stays attached to the property and is likely to surface in the buyer\'s title or permit search. Sellers can close or complete the permit before listing, disclose it and reflect it in the price, or negotiate a credit or holdback. Searching the record before listing gives the owner time to choose.',
    },
    {
      q: 'Does Florida automatically close old building permits after six years?',
      a: 'No. Section 553.79(17)(c) of the Florida Statutes says a local enforcement agency may close a building permit 6 years after it was issued, even without a final inspection, if it determines that no apparent safety hazards exist. It is permission, not an automatic closure, and owners usually need to ask the building department.',
    },
    {
      q: 'Is a buyer responsible for the previous owner\'s open permit in Florida?',
      a: 'Under section 553.79(18)(a), a local enforcement agency may not deny a building permit to, issue a notice of violation to, or fine an arm\'s-length purchaser for value solely because a permit applied for by a previous owner was not closed. The agency keeps its rights against the owner and contractor on the permit, and buyers, lenders and title companies may still ask for it to be resolved.',
    },
    {
      q: 'How do I close an expired permit in the City of Miami?',
      a: 'The City of Miami requires a Permit Completion request for an expired permit. Where the remaining work is valued at $10,000 or less the request is made in iBuild; above that it goes for approval on a paper application. An approved completion allows 180 days to finish the work and pass inspections. Confirm current requirements with the Building Department.',
    },
  ],
  'aventura-condo-valuation-sirs-net-proceeds-2027': [
    {
      q: 'What are Aventura condo prices and inventory levels entering 2027?',
      a: 'In MIAMI REALTORS® Q3 2026 city reports, Aventura condominiums and townhomes recorded a $445,000 median sale price (-6.2% YoY) and a $603,412 average price across 16.8 months of supply, 119 median days to contract, and 90.0% of original list price received. Across Miami-Dade County in October 2026, condos posted a $397,500 median with 12.7 months of supply and a 48.4% all-cash buyer share.',
    },
    {
      q: 'How do SIRS reserves and Florida Realtors Form RCD-9 affect an Aventura condo sale?',
      a: 'Under Florida Statutes § 553.899, § 718.112, and HB 913, buildings three habitable stories or higher face a December 31, 2026 compliance cutoff for Structural Integrity Reserve Studies tied to 2026 Milestone Inspections, and associations cannot waive reserves for core structural components. Starting December 7, 2026, updated Florida Realtors Form RCD-9 separates statutory condo disclosures under § 718.503 from negotiated association documents.',
    },
    {
      q: 'What documentary stamp tax and closing costs apply to an Aventura condo seller?',
      a: "Under Florida Statutes § 201.02 and § 201.031(1), individual residential condominium deeds in Miami-Dade County qualify for the single-family residence exemption from the $0.45 county surtax and pay $0.60 per $100 of consideration ($2,670 on a $445,000 sale or $6,000 on $1,000,000). By Miami-Dade custom, the buyer typically pays owner's title insurance unless negotiated otherwise, while the seller pays prorated taxes, condo estoppels, and negotiated brokerage compensation.",
    },
    {
      q: 'How do Fannie Mae warrantability and the 2027 $855,400 loan limit impact Aventura sellers?',
      a: "With only 21 of 2,397 tri-county condo buildings (0.9%) holding active FHA approval and Freddie Mac 30-year fixed rates at 7.21% on December 3, 2026, conventional financing relies on Fannie Mae Full Review (Form 1076) reserve compliance. Effective January 1, 2027, FHFA's $855,400 conforming loan limit lifts the 20%-down purchase ceiling to $1,069,250 for compliant buildings, while non-warrantable towers rely on South Florida's all-cash buyer pool.",
    },
  ],
  'sell-florida-property-from-abroad-power-of-attorney-2026': [
    {
      q: 'Can I sell my Florida property without traveling to Florida for the closing?',
      a: 'Yes. Florida law allows three routes: signing the deed and closing documents before a notary or U.S. consular officer in your country, appointing an agent in Florida under a power of attorney, or signing through a Florida online notary. Agree on the route with the closing agent and the title insurer before you list, and have the documents reviewed by a Florida real estate attorney before signing.',
    },
    {
      q: 'What does Florida require for a power of attorney used to sell real estate?',
      a: 'Under section 709.2105 of the Florida Statutes, the power of attorney must be signed by the principal and by two subscribing witnesses and acknowledged before a notary public or as otherwise provided in section 695.03. The agent must be a natural person 18 or older or a qualifying financial institution with trust powers. Send the draft to the closing agent so the title insurer can confirm it will accept the form before you sign it abroad.',
    },
    {
      q: 'Can a notary in Spain or Latin America notarize a Florida deed?',
      a: 'Section 695.03(3) of the Florida Statutes allows an acknowledgment made in a foreign country to be taken before a notary public of that country, a civil-law notary with an official seal, or a U.S. consular officer, with the certificate under the officer\'s seal. The deed still needs two subscribing witnesses, and since January 1, 2024 each witness\'s printed name and post-office address must appear on it for recording. Ask the closing agent in writing whether an apostille is also required.',
    },
    {
      q: 'How much is FIRPTA withholding when a foreign owner sells Florida property?',
      a: 'The IRS states that the buyer generally must withhold 15% of the amount realized. There is an exception when the amount realized is $300,000 or less and the buyer plans to use the property as a residence, and a buyer or seller can apply on Form 8288-B for a withholding certificate that reduces or eliminates withholding. Review your situation with a U.S. tax professional before accepting an offer.',
    },
  ],
  'florida-as-is-contract-seller-disclosure-2026': [
    {
      q: 'Do I have to make repairs if I sell my Florida house as is?',
      a: 'No. On the Florida Realtors/Florida Bar AS IS contract the seller has no obligation to repair what the buyer\'s inspection finds. The seller must keep the property in its Effective Date condition, ordinary wear and tear excepted, and give the buyer access for inspections. The buyer can still cancel during the inspection period or ask for a lower price, so condition still affects the final number.',
    },
    {
      q: 'Does an as is clause mean I do not have to disclose defects in Florida?',
      a: 'No. Under Johnson v. Davis (Fla. 1985), a seller who knows of facts materially affecting the value of a home that are not readily observable and not known to the buyer must disclose them, and Florida Realtors\' legal guidance notes that an as is clause does not waive that duty in a residential sale. Statutory disclosures, such as the flood disclosure and the radon notice, apply as well. Have specific questions reviewed by a Florida real estate attorney.',
    },
    {
      q: 'How long is the inspection period on a Florida AS IS contract?',
      a: 'It is whatever the parties write in the contract. If the blank is left empty, the printed default is 15 days after the Effective Date. During that period the buyer may cancel for any reason and recover the deposit by delivering written notice before the period ends. Sellers can negotiate a shorter, clearly dated period as part of the offer.',
    },
    {
      q: 'What changed in the Florida seller\'s property disclosure in December 2026?',
      a: 'Florida Realtors announced updated forms on December 3, 2026, available from December 7, 2026. The Seller\'s Property Disclosure (SPDR-5) adds questions on enhanced nutrient-reducing septic systems, basin management action plan areas, and solar systems, including whether a system is owned, leased or financed and any balance owed. The residential and AS IS contracts also clarify how deadlines are counted.',
    },
  ],
  'doral-home-valuation-cma-net-proceeds-2026-2027': [
    {
      q: 'What are Doral median home and condo prices entering 2027?',
      a: 'In MIAMI REALTORS® Q3 2026 city reports, Doral single-family homes recorded a $1,010,000 median sale price (+2.5% YoY) with 6.3 months of supply, 49 median days to contract, and a 95.8% list-to-sale ratio, while Doral condos and townhouses posted a $489,000 median (-2.2% YoY) with 7.8 months of supply, 74 median days, and a 95.6% list-to-sale ratio.',
    },
    {
      q: 'What documentary stamp tax rate applies when selling a Doral home or condo?',
      a: 'Under Florida Statutes § 201.02 and § 201.031, Miami-Dade deeds transferring a single-family residence or individual residential condominium unit are exempt from the $0.45 surtax and pay $0.60 per $100 of consideration ($6,060 on a $1,010,000 sale or $2,934 on $489,000). Commercial, multi-family, vacant land, and bulk transfers pay $1.05 per $100.',
    },
    {
      q: 'How does the 2027 $855,400 conforming loan limit affect Doral sellers?',
      a: "Effective January 1, 2027, FHFA's $855,400 1-unit conforming loan limit creates a $1,069,250 purchase price ceiling at 20% down. That places Doral's $1,010,000 Q3 2026 single-family median inside conforming mortgage financing rather than requiring jumbo underwriting.",
    },
    {
      q: "Who pays owner's title insurance and CDD assessments in a Doral sale?",
      a: "By local Miami-Dade closing custom, the buyer typically pays for the owner's title insurance policy and selects the closing agent unless negotiated otherwise in the FR/BAR contract. Property taxes and Community Development District (CDD) assessments are paid in arrears and prorated through the closing date as a seller credit.",
    },
  ],
  'vender-propiedad-espana-compradores-miami-eeuu-2027': [
    {
      q: '¿Pueden seguir comprando vivienda en España los compradores de Miami y EE. UU. en 2027 sin la Golden Visa?',
      a: 'Sí. Aunque la Ley Orgánica 1/2025 derogó la Golden Visa inmobiliaria desde el 3 de abril de 2025, ciudadanos y residentes de EE. UU. pueden adquirir propiedades en España sin restricciones de propiedad tras obtener un NIE. Quienes desean residir de forma continua utilizan vías migratorias separadas como el visado de nómada digital o la residencia no lucrativa.',
    },
    {
      q: '¿La agencia española pierde su mandato o el cierre local al activar una propiedad en el Miami Global Desk?',
      a: 'No. La agencia o promotor originador conserva íntegramente el mandato en España, la relación directa con el propietario, las visitas en destino, la negociación y la formalización ante notario. Carlos Uzcategui actúa únicamente bajo su licencia de Florida (SL705771) y coordina las vías de visibilidad y cooperación profesional en el sur de Florida.',
    },
    {
      q: '¿Cómo funciona la compensación de cooperación entre una agencia en España y Florida?',
      a: 'La compensación por transacción se define caso por caso, es independiente de cualquier tarifa de activación y se acuerda siempre por escrito entre las partes profesionales o firmas de corretaje autorizadas antes de iniciar la comercialización bilateral, sin que exista compensación automática ni garantizada.',
    },
    {
      q: '¿Qué impuestos clave evalúa un comprador estadounidense antes de presentar oferta en España?',
      a: 'Además del ITP regional en segunda mano (6% en Madrid, 7% en Andalucía o 10% en Valencia, calculado sobre el mayor valor entre escritura y valor de referencia catastral) o el 10% de IVA más AJD en obra nueva, los propietarios no UE/EEE tributan un 24% sobre renta bruta en el IRNR (Modelo 210 del 1 al 20 de abril según Orden HAC/623/2026) y quedan sujetos al ITSGF a partir de 3 millones de euros netos.',
    },
  ],
  'fort-lauderdale-home-valuation-cma-net-proceeds-2026-2027': [
    {
      q: 'What are Fort Lauderdale single-family and condo median prices entering 2027?',
      a: 'In MIAMI REALTORS® Q3 2026 official city reports, Fort Lauderdale single-family homes posted a $720,000 median sale price (+2.9% YoY) and $1,391,841 average across 6.0 months of supply and 50 median days to contract, while condominiums posted a $500,000 median (+23.5% YoY) and $754,746 average across 10.5 months of supply and 102 median days.',
    },
    {
      q: 'How does the FHFA Q3 2026 Fort Lauderdale index differ from MLS median prices?',
      a: 'Released November 24, 2026, the FHFA Q3 2026 repeat-sales index for the Fort Lauderdale–Pompano Beach–Sunrise MSAD rose +0.80% year-over-year while holding property quality constant across identical single-family homes. Monthly or quarterly MLS medians reflect the specific mix of homes sold in that period rather than constant-quality appreciation.',
    },
    {
      q: 'What closing costs do Fort Lauderdale sellers pay in Broward County?',
      a: "Broward County sellers typically pay Florida deed documentary stamps at $0.70 per $100 of sale price ($5,040 on a $720,000 sale), prorated property taxes through the closing date, HOA or condo estoppel fees, mortgage payoff release costs, and negotiated brokerage compensation. By Broward County custom, the buyer generally pays for the owner's title insurance policy unless negotiated otherwise in the FR/BAR contract.",
    },
    {
      q: 'Which 2026–2027 Florida rules affect Fort Lauderdale home valuations and buyer budgets?',
      a: "Key cutoffs include December 31, 2026 for condo SIRS/Milestone Inspection compliance and Amendment 3 permanent Florida residency tiers, January 1, 2027 for FHFA's $855,400 conforming loan limit and Citizens' mandatory flood coverage rule (following a 12.6% average Broward Citizens HO-3 rate cut), and February 1, 2027 for Florida Statutes § 689.261, which bars portals from using sellers' Save Our Homes-capped tax bills as the buyer's estimate and keeps them out of printed listing materials.",
    },
  ],
  'selling-house-with-tenants-florida-2026': [
    {
      q: 'What happens to the security deposit when a rented house is sold in Florida?',
      a: 'Under section 83.49(7) of the Florida Statutes, all security deposits and advance rents held for the tenants must be transferred to the new owner at the sale, together with any earned interest and an accurate accounting for each tenant. Once the funds and records are transferred and the new owner gives a written receipt, the seller is released from the obligation to hold that money. Showing the transfer as a credit on the settlement statement keeps the record clear.',
    },
    {
      q: 'Does the lease end when a Florida rental property is sold?',
      a: 'A sale does not, by itself, end an existing residential lease. The buyer generally takes the property subject to the lease and becomes the landlord. Whether the lease can end earlier depends on its own wording, and section 83.575 limits notice clauses in fixed-term leases to between 30 and 60 days. A Florida real estate attorney should read the lease before an owner relies on any early-termination clause.',
    },
    {
      q: 'How much notice is needed to end a month-to-month tenancy in Florida before selling?',
      a: 'Section 83.57 of the Florida Statutes requires written notice of not less than 30 days before the end of a monthly period to end a month-to-month tenancy. Year-to-year tenancies need 60 days before the end of the annual period, quarter-to-quarter 30 days, and week-to-week 7 days. The notice must be given in the manner the statute references, so owners should have the form and delivery checked.',
    },
    {
      q: 'Can a Florida tenant refuse to let buyers see the house?',
      a: 'Under section 83.53, a tenant may not unreasonably withhold consent for the landlord to enter to show the home to prospective or actual purchasers. For that purpose the landlord may enter with the tenant\'s consent, in an emergency, when consent is unreasonably withheld, or when the tenant has been absent for half a rental period. The landlord may not abuse the right of access or use it to harass the tenant, so an agreed showing schedule usually works better than relying on the statute alone.',
    },
  ],
  'gastos-de-cierre-y-firpta-al-vender-casa-miami-broward-2026': [
    {
      q: '¿Cuánto paga el vendedor de impuesto de timbre documental en Miami-Dade frente a Broward?',
      a: 'En Florida el vendedor suele pagar el impuesto de timbre documental sobre la escritura. En Miami-Dade la tasa es de $0.60 por cada $100 para viviendas unifamiliares (otras clases de propiedad pueden tener tasas distintas) y de $0.70 por cada $100 en Broward y Palm Beach.',
    },
    {
      q: '¿Quién paga el seguro de título del propietario al vender en Miami-Dade o Broward?',
      a: 'A diferencia de la mayoría de los condados de Florida, en Miami-Dade y Broward la costumbre local establece que el comprador paga el seguro de título del propietario y elige la compañía de cierre, aunque esta asignación puede negociarse expresamente en el contrato FR/BAR.',
    },
    {
      q: '¿La retención FIRPTA del 15% es un impuesto definitivo al vender como extranjero?',
      a: 'No. FIRPTA es una retención anticipada sobre el precio bruto de venta (15% como regla general, 10% entre $300,001 y $1,000,000 si el comprador la ocupa como residencia principal, o 0% hasta $300,000 con uso residencial del comprador). El impuesto definitivo sobre la ganancia neta se determina al presentar el Formulario 1040-NR y puede ajustarse antes del cierre mediante el Formulario 8288-B con un CPA.',
    },
    {
      q: '¿Los honorarios de corretaje inmobiliario están fijados por ley en Florida?',
      a: 'No. Los honorarios de corretaje no están establecidos por ley ni por ninguna asociación; se negocian libremente por escrito entre el propietario y la firma de corretaje en el acuerdo de listado antes de comercializar la propiedad.',
    },
  ],
  'broward-county-real-estate-market-2026-2027-guide': [
    {
      q: 'What are Broward County median home and condo prices entering 2027?',
      a: 'In MIAMI REALTORS® November 2026 county reports, Broward County single-family homes posted a $650,000 median sale price (+8.3% year-over-year) with 4.4 months of supply and 40 median days to contract, while condominiums and townhouses posted a $257,000 median (-2.0% YoY) across 10.9 months of supply, 66 median days, and a 52.7% all-cash share. In the Q3 2026 quarterly summary, Broward single-family homes posted a $645,000 median (+3.4% YoY) at 4.2 months of supply.',
    },
    {
      q: 'How did Broward County perform in the FHFA Q3 2026 House Price Index?',
      a: 'In the November 24, 2026 FHFA Q3 2026 House Price Index release, the Fort Lauderdale–Pompano Beach–Sunrise MSAD all-transactions repeat-sales index rose +0.80% year-over-year (Q3 2025 to Q3 2026), trailing Miami (+3.65%), West Palm Beach (+5.34%), Florida (+2.13%), and the U.S. national index (+2.52%). Unlike monthly MLS medians, FHFA indices hold property quality constant across repeat single-family sales.',
    },
    {
      q: 'How do Fort Lauderdale, Weston, Plantation, and Coral Springs compare in Q3 2026?',
      a: 'In Q3 2026 MIAMI REALTORS® official city reports, single-family medians stood at $1,247,000 in Parkland (3.5 months supply), $900,000 in Weston (4.1 months), $810,000 in Davie (3.5 months), $720,000 in Fort Lauderdale (6.0 months), $705,000 in Coral Springs (2.4 months, 23 days), $695,000 in Plantation (3.6 months), and $685,000 in Pembroke Pines (3.2 months), while condo supply reached 10.5 months in Fort Lauderdale ($500,000), 13.5 months in Hollywood ($269,500), and 19.0 months in Hallandale Beach ($244,950).',
    },
    {
      q: 'What 2026–2027 deadlines, forms, and closing costs affect Broward sellers?',
      a: "December 7, 2026 introduced updated Florida Realtors Form SPDR-5 and Form RCD-9 disclosures, while December 31, 2026 marks both the HB 913 condo SIRS/Milestone Inspection cutoff and the Amendment 3 permanent Florida residency cutoff ($150,000 in 2027 and $250,000 in 2028 non-school tiers). On January 1, 2027, FHFA's $855,400 conforming loan limit and Citizens' flood insurance mandate take effect (after a 12.6% average Broward HO-3 rate cut), followed by Florida's February 1, 2027 portal property tax rule, while Broward sellers customarily pay $0.70 per $100 deed documentary stamps and owner's title insurance.",
    },
  ],
  'miami-dade-county-real-estate-market-2026-2027-guide': [
    {
      q: 'What are Miami-Dade County median home and condo prices entering 2027?',
      a: 'In MIAMI REALTORS® November 2026 county reports, Miami-Dade County single-family homes posted a $700,000 median sale price (+4.3% year-over-year) with 5.5 months of supply and 43 median days to contract, while condominiums and townhouses posted a $397,490 median (+0.6% YoY) across 13.1 months of supply and 69 median days to contract.',
    },
    {
      q: 'How did Miami-Dade perform in the FHFA Q3 2026 House Price Index?',
      a: 'In the November 24, 2026 FHFA Q3 2026 House Price Index release, the Miami–Miami Beach–Kendall MSAD all-transactions repeat-sales index rose +3.65% year-over-year (Q3 2025 to Q3 2026), outperforming Florida statewide (+2.13%), the U.S. national index (+2.5%), and Fort Lauderdale (+0.80%). Unlike monthly MLS medians, FHFA indices hold property quality constant across repeat single-family sales.',
    },
    {
      q: 'How do Coral Gables, Doral, Kendall, and Brickell/Miami compare in Q3 2026 city reports?',
      a: 'In Q3 2026 MIAMI REALTORS® official city reports, single-family medians stood at $2,150,000 in Coral Gables (4.5 months supply), $2,925,000 in Pinecrest (6.3 months), $1,200,000 in Kendall (3.6 months), $1,010,000 in Doral (6.3 months), and $815,070 across the City of Miami (6.1 months), while condo medians ranged from $445,000 in Aventura (16.8 months) and $489,000 in Doral (7.8 months) to $555,000 in the City of Miami (16.8 months).',
    },
    {
      q: 'What year-end 2026 deadlines and closing costs affect Miami-Dade sellers in 2027?',
      a: "December 31, 2026 marks both the statutory SIRS and Milestone Inspection cutoff for qualifying Florida condo associations under HB 913 and the permanent Florida residency deadline for Amendment 3's expanded $150,000 (2027) and $250,000 (2028) non-school homestead tiers. On January 1, 2027, FHFA's $855,400 conforming loan limit and Citizens' flood coverage rule take effect, followed by Florida's February 1, 2027 portal property tax display law, while Miami-Dade sellers pay $0.60 per $100 in residential deed documentary stamps.",
    },
  ],
  'south-florida-spain-cross-border-real-estate-2027-guide': [
    {
      q: 'How much of South Florida real estate closes all-cash entering 2027?',
      a: 'In MIAMI REALTORS® November 2026 county reports, all-cash buyers accounted for 37.3% of Miami-Dade closings, 40.2% in Broward, and 53.8% in Palm Beach. Across international residential transactions in South Florida, MIAMI REALTORS® International Report benchmarks show 51% close all-cash and 51% target condominiums.',
    },
    {
      q: 'How do FIRPTA and Florida Amendment 3 affect non-resident owners in 2027?',
      a: 'Under FIRPTA (IRC § 1445), foreign sellers generally face 15% withholding on the gross sale price (or 10% between $300,001 and $1,000,000 if a buyer signs a residential-use affidavit), though IRS Form 8288-B can reduce withholding to estimated tax liability. Separately, Florida Amendment 3 lowers the annual non-homestead assessment cap from 10% to 5% starting in 2027 for second homes and rental properties.',
    },
    {
      q: 'What changed for U.S. buyers in Spain after the Golden Visa repeal?',
      a: "Spain's Ley Orgánica 1/2025 repealed the €500,000 real estate Golden Visa pathway effective April 3, 2025, so property purchases no longer confer residency. Non-EU buyers such as U.S. residents also budget 6% ITP resale transfer tax in Madrid or 7% in Andalucía (10% IVA plus stamp duty on new builds) and a 24% non-resident tax on gross rental income with no expense deductions.",
    },
    {
      q: 'How does the Miami Global Desk distribute Spanish prime listings in South Florida?',
      a: 'Subject to property, brokerage, platform, legal, and compliance review, the Miami Global Desk prepares eligible international inventory with English narratives, square-foot metrics, and dollar context for buyer-agent activation inside the Miami and South Florida REALTORS® ecosystem of 93,000 members while the originating Spanish agency retains the client relationship and local representation.',
    },
  ],
  'palm-beach-county-real-estate-market-2026-2027-guide': [
    {
      q: 'Is Palm Beach County a buyer\'s or seller\'s market in 2026?',
      a: 'It depends on the property type. In November 2026, Palm Beach County single-family homes had 4.9 months of supply and a median 35 days to contract, which favors sellers, while condos and townhouses had 9.1 months of supply, which gives buyers more choice. Source: MIAMI REALTORS® November 2026 Palm Beach County report.',
    },
    {
      q: 'What are Palm Beach County median home and condo prices entering 2027?',
      a: 'In MIAMI REALTORS® November 2026 county reports, Palm Beach County single-family homes posted a $673,000 median sale price (+11.2% year-over-year) with 4.9 months of supply and 35 median days to contract, while condos and townhouses posted a $302,000 median (-5.6% YoY) with 9.1 months of supply.',
    },
    {
      q: 'How do Boca Raton, Delray Beach, Jupiter, and West Palm Beach compare?',
      a: 'In Florida REALTORS® Q3 2026 city reports, single-family medians stood at $1,410,000 in Boca Raton (3.4 months supply), $925,000 in Jupiter (2.8 months), $760,000 in Delray Beach (4.7 months), and $599,500 in West Palm Beach (4.1 months), while condo medians ranged from $316,000 in West Palm Beach to $569,000 in Boca Raton.',
    },
    {
      q: 'Why is Palm Beach County more insulated from 7%-plus mortgage rates than other markets?',
      a: 'In November 2026, all-cash buyers accounted for 46.9% of Palm Beach County single-family closings and 63.6% of condo closings. Combined with the 2027 conforming loan limit increasing to $855,400 on January 1, 2027, high cash liquidity supports well-priced single-family homes and reserve-compliant condos.',
    },
    {
      q: 'What must Palm Beach County home and condo sellers prepare before listing in 2027?',
      a: 'Single-family sellers should prepare an official County Property Appraiser tax estimate for the February 1, 2027 portal rule alongside current 4-Point and wind-mitigation records, while condo sellers should assemble Phase 1 and Phase 2 Milestone Inspection reports, SIRS reserve studies, and association financials upfront.',
    },
  ],
  'florida-2027-online-listing-property-tax-estimate-law-south-florida': [
    {
      q: "What does Florida's February 1, 2027 online listing property tax law require?",
      a: "From February 1, 2027, Florida Statutes § 689.261 requires online listing platforms to estimate a buyer's property taxes from the listing price and current millage rates. The current owner's taxes cannot be used in the estimate and may appear only as historical tax information. A platform without a calculator may not show them and must link to the County Property Appraiser. Printed listing materials may not include the current owner's property taxes. Social media platforms, as the statute defines them, are excluded.",
    },
    {
      q: 'Why do Florida property taxes often jump after a South Florida home purchase?',
      a: "Florida's Save Our Homes cap restricts annual homestead assessment increases to 3% or CPI for existing owners. When a property changes ownership, the County Property Appraiser removes the prior owner's cap and reassesses the home at market value on the next January 1, which can substantially raise the buyer's subsequent tax bill.",
    },
    {
      q: 'How does Florida Amendment 3 interact with 2027 buyer property tax estimates?',
      a: 'The estimate on a listing does not include exemptions, so a buyer who qualifies for homestead may pay less. Under Florida Amendment 3, homestead owners whose permanent residence was in Florida by December 31, 2026 are eligible for a non-school exemption of up to $150,000 in 2027 and up to $250,000 in 2028. Newer residents start at up to $50,000 and generally reach the larger amount in their fifth year of exemption. School taxes keep a $25,000 exemption.',
    },
    {
      q: 'How should South Florida sellers prepare for higher portal tax estimates in 2027?',
      a: 'Sellers should run an official County Property Appraiser tax estimate before launch, pair it with current 4-Point and wind-mitigation insurance documentation, and price accurately against local single-family or condo inventory so financed buyers underwrite true monthly carrying costs upfront without mid-contract renegotiation.',
    },
  ],
  'florida-citizens-2027-flood-insurance-mandate-south-florida-sellers': [
    {
      q: 'Does Citizens require flood insurance in 2027?',
      a: 'Yes. According to Citizens Property Insurance, from January 1, 2027 every Citizens personal residential policy with wind coverage must also have a separate flood policy, regardless of the FEMA flood zone or the dwelling value. Homes in a special flood hazard area already had to carry flood coverage.',
    },
    {
      q: 'Are Florida condominium unit owners exempt from the Citizens 2027 flood requirement?',
      a: 'Citizens states that condominium unit-owner policies, tenant contents policies and policies that exclude windstorm or hail are not required to buy flood insurance. Condo buyers still review the association master policy, reserves and lender approval of the building.',
    },
    {
      q: 'How does the Citizens flood requirement affect a South Florida home sale?',
      a: 'A financed buyer qualifies on the full monthly payment, including insurance. If Citizens insures the home, the buyer will need a flood policy too, so sellers who show the current declarations page, flood zone, 4-point and wind-mitigation reports with the listing give buyers the full cost before the offer.',
    },
    {
      q: 'What is the Citizens 20% eligibility rule?',
      a: 'Under section 627.351(6)(c)5, Florida Statutes, a primary residence is generally not eligible for Citizens when an authorized private insurer offers comparable coverage at a premium no more than 20% above the Citizens premium. A private carrier sets its own underwriting rules, so buyers may compare both routes with their insurance agent.',
    },
  ],
  'south-florida-2027-conforming-loan-limits-855400-guide': [
    {
      q: 'What is the 2027 conforming loan limit in Miami-Dade, Broward, and Palm Beach?',
      a: 'On November 24, 2026, FHFA set the 2027 baseline conforming loan limit for Miami-Dade, Broward, and Palm Beach counties at $855,400 for 1-unit properties, $1,095,250 for 2-unit duplexes, $1,323,900 for 3-unit triplexes, and $1,645,350 for 4-unit fourplexes, effective January 1, 2027.',
    },
    {
      q: 'How expensive a home can you buy in South Florida before needing a jumbo loan in 2027?',
      a: 'Because the $855,400 limit applies to the loan balance rather than the sale price, a 1-unit buyer can purchase up to $900,421 with 5% down, $950,444 with 10% down, $1,006,353 with 15% down, $1,069,250 with 20% down, or $1,140,533 with 25% down before crossing into jumbo territory.',
    },
    {
      q: 'Do South Florida condominiums qualify for the $855,400 2027 conforming loan limit?',
      a: 'Yes, eligible warrantable condominiums and townhomes share the $855,400 1-unit limit, provided the association clears Fannie Mae Full Review or Freddie Mac project standards covering insurance, reserves, and Florida Milestone Inspection and SIRS compliance. Non-warrantable buildings still require cash or portfolio loans.',
    },
    {
      q: 'How should South Florida sellers priced between $900,000 and $1,140,000 use the 2027 loan limit?',
      a: 'Sellers in Weston, Doral, Fort Lauderdale, Miami, Plantation, and Boca Raton can align asking prices or targeted closing-cost credits so 10% to 20% down buyers keep their loan at or below $855,400, avoiding jumbo reserve requirements and expanding qualified financed demand.',
    },
  ],
  'south-florida-new-construction-vs-resale-rate-buydowns-2026': [
    {
      q: 'Is a seller-funded 2-1 mortgage rate buydown more effective than a price cut in South Florida?',
      a: 'On an illustrative $700,000 home with 20% down ($560,000 loan at 7.28%), a $20,000 asking price cut lowers monthly principal and interest by $109. A seller-funded 2-1 buydown costing roughly $13,218 (1.89%) lowers Year 1 payments by $729 per month and Year 2 by $373 per month while costing the seller $6,782 less and preserving comparable sales.',
    },
    {
      q: 'How much can a Florida home seller contribute toward a rate buydown under Fannie Mae and FHA rules?',
      a: 'Under Fannie Mae Selling Guide B3-4.1-02 for primary residences and second homes, seller concessions (including temporary buydowns) are capped at 3% above 90% LTV, 6% from 75.01% to 90% LTV, and 9% at 75% LTV or less, with a 2% cap on investment properties. FHA loans allow a flat 6% seller or builder concession cap. Concessions cannot fund down payments.',
    },
    {
      q: 'What should South Florida buyers verify before accepting a builder rate buydown?',
      a: 'Buyers should compare the builder\'s captive-lender Loan Estimate against an independent lender quote to check origination fees and base pricing, confirm ongoing CDD and HOA fees, budget for full improved-value property tax reassessment, and confirm with the county property appraiser which Amendment 3 homestead exemption applies to them. That depends on whether their permanent residence was in Florida by December 31, 2026, not on the closing date.',
    },
    {
      q: 'Do buyers still need to qualify at the full mortgage note rate on a 2-1 buydown?',
      a: 'Yes. Conventional and FHA underwriting requires borrowers to qualify at the full permanent note rate rather than the reduced Year 1 promotional payment. Consult a licensed mortgage loan officer to verify exact program eligibility and payment schedules.',
    },
  ],
  'south-florida-condo-warrantability-fannie-mae-full-review-2026': [
    {
      q: 'Why do so few South Florida condos qualify for FHA or conventional loans in 2026?',
      a: 'According to MIAMI REALTORS® and HUD data, only 21 of 2,397 condo buildings (0.9%) across Miami-Dade, Broward, and Palm Beach hold active FHA approval. For conventional loans, Fannie Mae retired Limited Review on most projects over 10 units, requiring a Full Review of reserves, master insurance, HOA delinquencies, litigation, and critical repairs.',
    },
    {
      q: 'What is the December 31, 2026 Florida condo SIRS deadline under HB 913?',
      a: 'Associations with three or more habitable stories that coordinate their Structural Integrity Reserve Study (SIRS) with a required Milestone Inspection must complete the SIRS no later than December 31, 2026. HB 913 raised the structural reserve-item cost threshold to $25,000 and allows a temporary reserve-contribution pause of up to two consecutive annual budgets by majority owner vote following a milestone inspection to prioritize urgent repairs.',
    },
    {
      q: 'How can a condo seller close cleanly if a building is non-warrantable?',
      a: 'Sellers in non-warrantable buildings should disclose Milestone Inspection, SIRS, and assessment status upfront, price accurately against competing cash-closing inventory, and leverage global MLS syndication to reach all-cash domestic and international buyers—who already account for nearly half of Miami-Dade condo closings and 82% at $1 million and above.',
    },
    {
      q: 'What documents should a South Florida condo buyer review before waiving contingencies?',
      a: 'Buyers should obtain the completed Phase 1 and Phase 2 Milestone Inspection reports, the current SIRS study, adopted annual budget, reserve balances, master insurance declaration page, recent board meeting minutes, and a pre-offer lender check against Fannie Mae Form 1076 requirements. Legal review of association documents belongs with a Florida real estate attorney.',
    },
  ],
  'sell-south-florida-home-now-or-wait-until-2027': [
    {
      q: 'Should a South Florida homeowner sell in late 2026 or wait until spring 2027?',
      a: 'If your property is single-family or a reserve-compliant condo, listing during the late-2026 winter arrival window captures cash and relocation buyers before spring inventory rises further and while 7.28% mortgage rates sideline competing leveraged listings.',
    },
    {
      q: 'Why are condo prices softening while single-family medians hold firm?',
      a: 'Miami-Dade condo supply sits at 12.7 months versus 5.4 months for single-family homes, driven by stricter agency lending reviews and December 31, 2026 SIRS reserve deadlines that shift leverage toward cash buyers.',
    },
    {
      q: 'Do lower Citizens insurance rates help home sellers right now?',
      a: 'Yes. Approved 2026 Citizens rate reductions (-8.7% HO-3 and -10.4% HO-6) alongside private-market depopulation reduce buyer carrying-cost friction when paired with current wind-mitigation documentation.',
    },
  ],
  'florida-listing-agreement-what-sellers-sign-2026': [
    {
      q: 'What must a Florida listing agreement include?',
      a: 'Section 475.25(1)(r) of the Florida Statutes requires a written listing agreement to include a definite expiration date, a description of the property, the price and terms, the fee or commission, and the proper signature of each owner. The owner must receive a legible, signed copy, and the agreement may not require the owner to notify the broker of an intention to cancel after the expiration date. The commercial terms beyond those minimums are negotiated between the owner and the brokerage.',
    },
    {
      q: 'Can a Florida listing agreement renew automatically?',
      a: 'The statute says a written listing agreement may contain no provision requiring the owner to notify the broker of an intention to cancel the listing after its definite expiration date. In practice, that rules out a clause that keeps the listing alive unless the owner objects in writing. An owner who wants to continue after expiration can sign an extension; one who does not simply lets the date pass. Specific contract questions belong with a Florida real estate attorney.',
    },
    {
      q: 'Is my listing agreement with the agent or with the brokerage?',
      a: 'With the brokerage. Under section 475.42(1)(d) of the Florida Statutes, a sales associate may not collect a commission, deposit or other money in a brokerage transaction except in the name of the employing broker and with the broker\'s express consent. The agreement therefore names the brokerage, and the brokerage\'s supervision and escrow practices stand behind the sale, even though the owner usually works day to day with an individual agent.',
    },
    {
      q: 'What is the difference between a transaction broker and a single agent in Florida?',
      a: 'Under section 475.278, a transaction broker provides limited, nonfiduciary representation and may assist the buyer, the seller or both, with duties such as honest dealing, accounting for funds and limited confidentiality. A single agent represents only one party as a fiduciary and adds loyalty, full confidentiality, obedience and full disclosure. Florida presumes transaction brokerage unless a single agent relationship is established in writing, and dual agency is prohibited.',
    },
  ],
  'sell-and-buy-house-same-time-florida-2026': [
    {
      q: 'How do I sell my house and buy a new one at the same time in Florida?',
      a: 'Start by getting pre-approved for the next purchase both with the current home still owned and with it sold, and estimate the net proceeds the sale will release. Then choose a structure: sell first and negotiate an extended closing or a post-closing occupancy, buy first with a bridge loan or a HELOC, or make the purchase contingent on the sale. List the current home with the closing terms you need already decided, write the purchase contract to the same timeline, and close in sequence so the sale proceeds fund the purchase or repay the bridge financing.',
    },
    {
      q: 'What Florida taxes apply to a bridge loan or a HELOC?',
      a: 'Two state taxes apply when a mortgage is recorded in Florida. Documentary stamp tax under section 201.08 is 35 cents on each $100 of the debt, and the nonrecurring intangible tax under section 199.133 is 2 mills per dollar. On a $500,000 closed-end bridge loan that is $1,750 plus $1,000, or $2,750, before lender fees. A line of credit is handled differently: intangible tax is paid on the maximum line at recording, while documentary stamp tax is paid on the initial debt and then on each advance. Your lender\'s closing disclosure shows the exact charges.',
    },
    {
      q: 'Does a bridge loan count against my debt-to-income ratio when I buy before selling?',
      a: 'Under the Fannie Mae Selling Guide, a bridge or swing loan used to buy a new principal residence before the current one is sold is a contingent liability that must be included in the debt-to-income ratio. Fannie Mae waives that requirement only when the lender has a fully executed sales contract for the current residence and confirmation that its financing contingencies have been cleared. Other loan programs and lenders apply their own rules, so the answer for a specific purchase should come from your lender.',
    },
    {
      q: 'Is an extended closing safer than a post-closing occupancy agreement for Florida sellers?',
      a: 'They protect different things. With an extended closing, the seller keeps ownership, insurance and risk until the later closing date, but the buyer must agree to wait and the longer contract period leaves more time for a financing or appraisal problem. With a post-closing occupancy, the sale closes on schedule and the seller stays under a separate written agreement, so occupancy terms, insurance and any escrowed funds must be settled before closing. Both should be drafted or reviewed by a Florida real estate attorney.',
    },
    {
      q: 'What is the cheapest way to buy and sell a house at the same time in Florida without moving twice?',
      a: 'Selling first usually adds the least cost, because it requires no new financing and so no interest or recording taxes on gap borrowing. The seller then negotiates an extended closing or a post-closing occupancy to stay in the home until the next purchase closes. Whether that is available depends on demand for the current home and the buyer\'s flexibility. Buying first with a bridge loan or a HELOC adds interest and Florida\'s taxes on the new mortgage, which on a $500,000 closed-end bridge loan total $2,750 before lender fees.',
    },
  ],
  'how-to-price-single-family-home-broward-county-2026': [
    {
      q: 'What is the median single-family home price in Broward County in late 2026?',
      a: 'The most recent figure is October 2026. MIAMI REALTORS® + RWorld reported a Broward County single-family median sale price of $610,000, compared with $611,250 in October 2025, a decrease of 0.20%. A county median blends very different neighborhoods and property sizes, so it shows the direction of the market rather than the value of any one home. A pricing analysis for a specific property should rely on recent closed sales in the same subdivision or immediate area.',
    },
    {
      q: 'How many months of single-family housing supply does Broward County have right now?',
      a: 'Broward County had 4.4 months of single-family supply in October 2026, which the association\'s report describes as a seller\'s market. The same report describes a balanced market as six to nine months of supply. Single-family active listings fell 16.72% from a year earlier, to 4,467 from 5,364. Supply varies by price band and neighborhood, so an owner should also count the listings that would compete directly with their home.',
    },
    {
      q: 'Are Broward County home sellers still getting near asking price at 7% mortgage rates?',
      a: 'Broward single-family sellers received a median 96% of their original list price in October 2026, and the median home went under contract in 41 days, down from 55 days a year earlier. Mortgage rates remain elevated: the Freddie Mac 30-year fixed average was 7.11% on November 12, 2026, against 6.24% a year earlier. Homes priced in line with recent comparable sales are the ones closing near list; overpriced homes tend to need reductions.',
    },
    {
      q: 'How should I set the list price for a Broward single-family home?',
      a: 'Start from recent closed sales in the same subdivision, weighting the newest most heavily, because the county median has been flat and the FHFA repeat-sales index for the Fort Lauderdale metropolitan division rose only 0.77% in the year to Q2 2026. Adjust for size, condition, roof age and insurance readiness, then check the active listings in your price band. Agree before launch on the showing and feedback level that would confirm the price. A licensed agent can prepare the comparable-sales analysis; tax questions belong with an accountant.',
    },
  ],
  'selling-florida-condo-special-assessment-2026': [
    {
      q: 'Who pays the special assessment when you sell a condo in Florida?',
      a: 'Florida law settles who the association can collect from, not how the seller and buyer split the cost. Under section 718.116 of the Florida Statutes, a new owner is jointly and severally liable with the previous owner for unpaid assessments that came due up to the transfer of title. How an approved assessment that is not yet due is divided is negotiated in the purchase contract: the seller may pay it at closing, the buyer may assume the remaining installments, or the parties may agree on a credit or a price adjustment. Have a Florida real estate attorney review that contract language.',
    },
    {
      q: 'Can I sell my Florida condo if there is a special assessment?',
      a: 'Yes. Nothing in the Florida condominium statute prevents an owner from selling a unit while a special assessment is pending or being paid in installments. The assessment will appear in the association\'s estoppel certificate, which must itemize special assessments owed and those scheduled to come due, and the association holds a lien on the unit to secure payment. The practical work is documenting the assessment early, deciding how it will be allocated, and pricing the unit against comparable sales in the same building.',
    },
    {
      q: 'What does a condo estoppel certificate show about special assessments?',
      a: 'Under section 718.116, the estoppel certificate must give an itemized list of all assessments, special assessments and other moneys owed on the date it is issued, and an itemized list of additional assessments and special assessments scheduled to become due during its effective period. The association must issue it within 10 business days after a written or electronic request. A certificate delivered by hand or electronically has a 30-day effective period, and one sent by regular mail has a 35-day effective period.',
    },
    {
      q: 'What documents must a Florida condo seller give the buyer?',
      a: 'Under section 718.503, as published in the 2025 Florida Statutes, a buyer from an owner who is not the developer is entitled, at the seller\'s expense, to current copies of the declaration, articles, bylaws and rules, the annual financial statement and budget, the milestone inspection summary where applicable, the latest structural integrity reserve study or a statement that none has been completed, the turnover inspection report where applicable, and the Frequently Asked Questions document, plus a governance form. If they are not delivered in time, the buyer may void the contract during a 7-day period, excluding weekends and legal holidays.',
    },
  ],
  'selling-house-vs-condo-south-florida-2026': [
    {
      q: 'Why are South Florida single-family homes holding value better than condos in late 2026?',
      a: 'Supply is the main reason. In October 2026, Miami-Dade single-family homes had 5.4 months of supply and Broward 4.4 months, which the association\'s reports describe as seller\'s markets, while condos had 12.7 months in Miami-Dade and 10.6 months in Broward, described as buyer\'s markets. The Miami-Dade single-family median rose 3.52% to $706,000, while the Broward condo median fell 7.22%. Higher association costs, reserve requirements and narrower conventional financing weigh on many condo buildings.',
    },
    {
      q: 'How do Florida milestone inspections and SIRS reserves affect selling a condo?',
      a: 'Florida requires a milestone structural inspection for condominium buildings three habitable stories or more by December 31 of the year the building reaches 30 years of age, and every 10 years after that, and a structural integrity reserve study at least every 10 years. Buildings that need critical repairs, failed a mandatory inspection or face certain litigation can be ineligible for Fannie Mae financing, which removes many financed buyers. Sellers in those buildings should expect more cash buyers and should prepare the association\'s documents before pricing.',
    },
    {
      q: 'What preparation helps South Florida single-family homeowners avoid price cuts?',
      a: 'Obtain a current four-point inspection and a wind-mitigation report before listing, so buyers can secure insurance quotes early, and set the asking price from recent comparable sales and current neighborhood absorption rather than from the highest past sale. With 30-year mortgage rates averaging 7.11% in mid-November 2026, financed buyers are price-sensitive, and listings priced above the evidence tend to sit.',
    },
    {
      q: 'Should I sell my South Florida home now?',
      a: 'It depends on the property type and your plans. Single-family owners are selling into short supply, so the main risk is overpricing. Condo owners in buildings with completed inspections and funded reserves can compete on documentation, while owners in buildings with work still ahead should understand those costs before pricing. Tax position, the next purchase and personal timing matter as much as the market; discuss those with a tax adviser and attorney, and use a pricing analysis built on your own street or building.',
    },
  ],
  'private-listing-vs-mls-south-florida-sellers-2026': [
    {
      q: 'What is a pocket listing or private listing in South Florida?',
      a: 'A pocket listing or private listing is a property marketed without full exposure on the MLS. In South Florida, the Miami MLS rules call the formal version an office exclusive: the owner, advised in writing of the benefits of the MLS, instructs the listing broker in writing not to distribute the listing publicly or to other MLS participants. The listing is still filed with the MLS, showings are permitted, and the seller signs an authorization form acknowledging the exposure being waived.',
    },
    {
      q: 'Should I sell my house off-market or list it on the MLS?',
      a: 'It depends on the objective. Limited exposure can fit an owner with a security, privacy or access concern, or a property that is not ready to show. When the objective is price, the Miami MLS seller form for office exclusive listings is direct: restricting marketing limits broad access to information and may affect the sale price, and it may reduce the number of potential buyers. Ask the listing agent which status is proposed and read the form first. This is general information, not legal or financial advice.',
    },
    {
      q: 'Does a private listing sell for more or less than an MLS listing?',
      a: 'Published studies disagree. A national brokerage\'s own study found privately pre-marketed homes sold for more, while a listing portal\'s study released in May 2026 and an MLS-sponsored analysis found off-MLS sales brought less. An academic study of Dallas–Fort Worth sales found a premium in older data that was no longer statistically significant after the Clear Cooperation Policy took effect. None of these measures a specific South Florida property, and none predicts the outcome of a sale. A pricing analysis of current comparables is the relevant evidence.',
    },
    {
      q: 'Can I keep my home off public websites and still have it in the MLS?',
      a: 'Under the Miami MLS, yes. The association\'s seller form describes an option labeled Active – Internet N, in which information about the property is not publicly displayed or distributed on the internet or third-party websites but is still shared with other MLS participants and subscribers, who can share it with their own customers. An owner may also ask in the listing agreement that the address be withheld from online publication to third parties. Confirm the current rule with the listing agent before signing.',
    },
    {
      q: 'Can I switch from an office exclusive to a full MLS listing later?',
      a: 'Yes. The Miami MLS seller authorization form for office exclusive listings states that the seller may, at any time, instruct the listing broker to enter the listing into the MLS. While a property is held as an office exclusive, days on market do not accrue under the MLS rules. Owners should agree in advance, in writing, on the point at which the property moves to full distribution if the private period does not produce an acceptable offer. Contract questions belong with a Florida real estate attorney.',
    },
  ],
  'florida-amendment-3-home-sellers-homestead-portability-2026': [
    {
      q: 'Does Amendment 3 change Save Our Homes or portability in Florida?',
      a: 'County property appraisers say it does not. The Volusia County and Leon County offices both state that Amendment 3 does not eliminate or replace Save Our Homes and does not change Florida\'s portability provisions. Annual increases in a homestead\'s assessment remain limited to the lower of 3% or the change in the Consumer Price Index, and portability still allows up to $500,000 of the Save Our Homes difference to move to a new homestead established inside the three-year window. Ask your county property appraiser how the rules apply to your parcel.',
    },
    {
      q: 'If I sell my Florida home and buy another, which homestead exemption applies under Amendment 3?',
      a: 'The amendment\'s smaller, newcomer tier is written for a person who had not maintained a permanent residence in Florida as of December 31, 2026. County appraisers say permanent Florida residents as of that date are eligible for the larger amounts, including residents who buy later and apply for homestead. The text has no sentence addressing an owner who sells one homestead and establishes another, and implementing legislation is still required. Confirm your situation with the property appraiser in the county of the next home before you close.',
    },
    {
      q: 'Will I need to wait five years for the larger homestead exemption?',
      a: 'The five-year rule is aimed at newcomers. Under the text, a person who had not maintained a permanent residence in Florida as of December 31, 2026 is exempt up to $50,000 for non-school levies and reaches the larger amount beginning with the fifth year of exemption. County appraisers describe this as four years of homestead exemption, with eligibility on January 1 of the fifth year. Owners who were permanent Florida residents by that date are described by the same offices as eligible for the larger amounts beginning in 2027.',
    },
    {
      q: 'Do I need to do anything to qualify for the Amendment 3 exemption in 2027?',
      a: 'It depends on your situation, and guidance is still developing. The Leon County Property Appraiser says additional guidance may be necessary to determine whether owners will need to provide documentation or take other steps for the increased exemption. A newly purchased home always needs its own homestead application; the Broward County Property Appraiser lists March 1, 2027 as the end of the timely filing period for a 2027 homestead exemption. Check your own county property appraiser\'s site for current instructions.',
    },
    {
      q: 'When does Amendment 3 show up on a Florida property tax bill?',
      a: 'Not on the 2026 bill. Amendment 3 takes effect on January 1, 2027. The Leon County Property Appraiser states that it does not affect 2026 property tax bills and that the changes will first be reflected on the August 2027 notices of proposed property taxes and the tax bills mailed in November 2027. The non-school homestead exemption is up to $150,000 of assessed value for 2027 and up to $250,000 beginning in 2028, while the school-levy exemption stays at up to $25,000.',
    },
  ],
  'florida-flood-disclosure-home-sellers-2026': [
    {
      q: 'Do you have to disclose flooding when selling a house in Florida?',
      a: 'Yes. Section 689.302 of the Florida Statutes requires a seller of residential real property to complete and provide a flood disclosure to the purchaser at or before the time the sales contract is executed. The statutory form asks whether the seller knows of flooding that damaged the property during ownership, whether the seller filed a flood insurance claim, and whether the seller received assistance for flood damage. Questions about how the law applies to a specific property belong with a Florida real estate attorney.',
    },
    {
      q: 'What does the Florida flood disclosure form ask a seller?',
      a: "The form opens with a statement that homeowners' insurance policies do not include coverage for damage resulting from floods. The seller then checks boxes stating whether they have knowledge of flooding that damaged the property during their ownership, whether they filed a flood damage claim with an insurance provider, including the National Flood Insurance Program, and whether they received assistance for flood damage, including from the Federal Emergency Management Agency.",
    },
    {
      q: 'When must a Florida seller give the buyer the flood disclosure?',
      a: 'The statute requires the disclosure at or before the time the sales contract is executed. In practice, sellers prepare it with the listing file so a buyer reads it before making an offer. A buyer who reads the answers early prices them into the offer, while information that surfaces after a contract is signed tends to reopen negotiation.',
    },
    {
      q: 'Does homeowners insurance cover flood damage in Florida?',
      a: "The statutory flood disclosure form states that homeowners' insurance policies do not include coverage for damage resulting from floods, and encourages the buyer to discuss separate flood insurance with an insurance agent. Sellers should keep the declarations page of any current flood policy and elevation certificate in the listing file, because buyers and their insurers routinely ask for them.",
    },
    {
      q: 'How does the January 1, 2027 Citizens flood mandate interact with Florida flood disclosure?',
      a: 'Effective January 1, 2027, under Florida Statutes § 627.351(6), all remaining Citizens personal wind policies require separate flood coverage regardless of FEMA flood zone (including Zone X; HO-6 condo and HO-4 tenant policies remain exempt). Supplying your § 689.302 flood disclosure alongside current policy declarations and elevation data helps financed South Florida buyers underwrite total escrow costs upfront.',
    },
  ],
  'international-investor-south-florida-income-property-2026': [
    {
      q: 'How does an international investor find good South Florida investment property?',
      a: 'The strongest opportunities are often evaluated first by professionals working the market, not surfaced by public portal alerts. A cross-border investor closes that access gap with local buyer representation inside the professional network — a buyer’s agent who can source, screen, and present opportunities in the investor’s language, then run a disciplined process. Carlos Uzcategui searches through the Miami and South Florida REALTORS® network of roughly 93,000 members.',
    },
    {
      q: 'What should a disciplined acquisition process include?',
      a: 'Before any offer: a defined mandate (asset type, target basis, hold horizon, return profile), independent valuation against comparable sales and active inventory, conservative income and cost modeling, financing clarity for a foreign buyer, full due diligence (title, association, condition, restrictions), and an exit view. This does not guarantee a return; it reduces avoidable mistakes.',
    },
    {
      q: 'What extra considerations apply to a cross-border purchase?',
      a: 'A non-U.S. buyer may face entity-structure choices, foreign-national financing terms, currency and transfer logistics, coastal insurance, and specific tax and withholding rules. The professional standard is that an experienced agent coordinates the transaction while a qualified U.S. attorney and CPA handle the legal, tax, and structuring decisions — engaged before the contract is signed.',
    },
    {
      q: 'Does the Global Desk help investors buy as well as sell?',
      a: 'Yes. The Global Desk is two-sided. An investor abroad can acquire South Florida income property through professional representation, and an investor already holding South Florida assets can reach international buyers and opportunities through the same cooperation network — one bilingual point of contact for cross-border acquisition and disposition.',
    },
  ],
  'global-luxury-investment-buyer-agent-network-2026': [
    {
      q: 'How does a luxury or investment seller reach high-net-worth buyers who already have agents?',
      a: 'High-net-worth and investment buyers typically act through a trusted agent rather than public portals. A seller reaches them by listing inside a professional network that routes the property agent-to-agent — including international cooperation channels — so the representatives who hold qualified buyers can find, evaluate, and present it. Carlos Uzcategui positions listings through the Miami and South Florida REALTORS® network of roughly 93,000 members.',
    },
    {
      q: 'Does the Global Desk work for a property in Spain as well as Miami?',
      a: 'Yes. The Global Desk is bidirectional. The same cooperation network that carries a South Florida listing to international buyer agents can carry a Spanish prime listing to the Miami, U.S., and Latin American agents whose clients are buying it — and connects international buyer representatives to Miami inventory. It is one point of contact for prime or investment property wherever it sits.',
    },
    {
      q: 'What network does Carlos Uzcategui use to market luxury and investment property?',
      a: 'Listings are positioned through the Miami and South Florida REALTORS® — the world’s largest local REALTOR® association (per its April 2026 merger announcement) — with roughly 93,000 members, 200+ global portals in 19 languages, 437+ international cooperation agreements across 75+ countries, plus United Realty Group’s 3,500+ agents across 19 Florida office locations. Network reach does not guarantee a price or timeline.',
    },
    {
      q: 'Why do luxury and investment properties benefit most from a large buyer-agent network?',
      a: 'Their buyer pools are small and specialized. Luxury residences trade to a limited set of capable buyers concentrated inside professional and referral relationships, and investment property sells to representatives evaluating yield and financing. A wider agent-to-agent network raises the odds the right buyers are reached during the launch window while preserving discretion.',
    },
  ],
  'doral-home-prices-may-2026-market-report': [
    {
      q: 'What was the median single-family home price in Doral in May 2026?',
      a: 'The median single-family sale price in Doral was $1,074,000 in May 2026, up about 30% year-over-year, according to Florida REALTORS®/MIAMI REALTORS® City and ZIP statistics released June 16, 2026. Median figures reflect the mix of homes sold in the period, not individual-home appreciation.',
    },
    {
      q: 'Is Doral a seller’s market in 2026?',
      a: 'May 2026 data showed strong demand in Doral single-family homes — closed sales up about 26% year-over-year and new pending sales up about 83% — while active inventory was down about 9%. New listings also rose about 45%, so sellers face more competition even with demand strong. Conditions vary by community and price band.',
    },
    {
      q: 'Why did the Doral median price rise so much year-over-year?',
      a: 'A large move in a citywide median usually reflects a shift in the mix of homes that sold — for example, more higher-end closings — rather than a uniform jump in every home’s value. A property-specific analysis against comparable sales in the same community is the right way to estimate an individual home’s price.',
    },
    {
      q: 'What should a Doral homeowner do before listing?',
      a: 'Start with a property-specific home value review against current MLS comparables, identify the active listings and recent closed sales in the same community and price band, and set a distribution plan that reaches qualified buyers and agents — including Doral’s international buyer segment — before the listing goes public.',
    },
  ],
  'florida-homestead-portability-benefits-2026': [
    {
      q: 'What is the Florida Homestead Exemption worth?',
      a: 'Under Amendment 3, approved by voters on November 3, 2026, up to $150,000 of a homestead\'s assessed value is exempt from non-school property taxes in 2027, and up to $250,000 in 2028. School taxes keep a $25,000 exemption. The larger amount is for owners whose permanent residence was in Florida by December 31, 2026; newer residents start at up to $50,000. A new owner must apply with the county property appraiser, generally by March 1. The Legislature still has to write the detailed rules.',
    },
    {
      q: 'What is the Save Our Homes cap?',
      a: 'Save Our Homes limits how much the assessed value of a homesteaded property can rise each year to 3% or the change in the Consumer Price Index, whichever is lower. Over time this can keep your taxable value well below market value.',
    },
    {
      q: 'Can I transfer my Save Our Homes benefit to a new home?',
      a: 'Yes. Portability lets you transfer up to $500,000 of your accumulated Save Our Homes benefit to a new homestead within Florida, using form DR-501T filed with the new Homestead Exemption application (DR-501) by March 1. Amendment 3 does not change portability.',
    },
    {
      q: 'How long do I have to establish a new homestead for portability?',
      a: 'The new homestead must be in place within three years of January 1 of the year you gave up the old one. The Florida Department of Revenue states that this is not three years after the sale. For a homestead given up during 2027, that means January 1, 2030. Confirm timing with your county property appraiser.',
    },
  ],
  'home-sale-capital-gains-exclusion-500k-2026': [
    {
      q: 'How much capital gain can a Florida homeowner exclude under IRC Section 121?',
      a: 'Under IRC Section 121, a single filer may exclude up to $250,000 of capital gain on the sale of a primary residence, and a married couple filing jointly may exclude up to $500,000, provided the ownership and use tests are met. Florida charges zero state individual income tax.',
    },
    {
      q: 'What are the 2-of-5-year ownership, use, and frequency rules?',
      a: 'During the five years ending on the closing date, you must have owned the home for at least two years and lived in it as your main residence for at least two years (both spouses must meet the use test for the $500,000 exclusion). Generally, you cannot claim the exclusion again within two years of another excluded sale.',
    },
    {
      q: 'Does Section 121 apply to South Florida rentals, second homes, or foreign sellers?',
      a: 'No. Section 121 covers primary residences only. Rental or home-office depreciation may require recapture, investment properties use IRC Section 1031 exchanges, and foreign-person sellers face federal FIRPTA withholding. Consult a licensed CPA or tax attorney.',
    },
    {
      q: 'How does federal capital gains planning interact with Florida Homestead Portability and Amendment 3?',
      a: 'Federal Section 121 excludes sale gain, while Florida Save Our Homes portability transfers up to $500,000 of accumulated homestead assessment savings to a new Florida primary residence. Establishing permanent Florida residency by December 31, 2026 may also affect eligibility for Amendment 3’s expanded non-school exemption tiers; confirm the current tiers with your county property appraiser.',
    },
  ],
  '1031-exchange-south-florida-investment-property-2026': [
    {
      q: 'What is a 1031 exchange?',
      a: 'A 1031 exchange (IRC Section 1031) lets an investor defer capital gains tax by reinvesting the proceeds from the sale of investment or business real property into like-kind real property.',
    },
    {
      q: 'Does a 1031 exchange apply to my primary residence?',
      a: 'No. Section 1031 applies only to real property held for investment or business use. The sale of a primary residence is instead governed by the Section 121 exclusion.',
    },
    {
      q: 'What are the 1031 exchange deadlines?',
      a: 'You have 45 calendar days from the sale to identify replacement property in writing, and 180 calendar days to close on it. These periods run concurrently and are not routinely extended.',
    },
    {
      q: 'Does a 1031 exchange eliminate capital gains tax?',
      a: 'No. It defers the tax — potentially indefinitely if you keep exchanging — but does not erase it. A qualified intermediary must hold the proceeds for the exchange to qualify.',
    },
  ],
  'post-occupancy-agreement-south-florida-2026': [
    {
      q: 'How do FR/BAR Rider U and a Florida Chapter 83 lease work in post-closing occupancy?',
      a: 'FR/BAR Comprehensive Rider U preserves the seller right to stay after closing as a contract contingency, requiring both parties to sign a separate written lease or occupancy agreement before closing—commonly governed by Florida Statutes Chapter 83, Part II so both sides have clear statutory remedies.',
    },
    {
      q: 'How long can a South Florida seller stay after closing?',
      a: 'Post-closing occupancy is structured for short bridges, typically 7 to 60 days. When the buyer finances as an owner-occupant, mortgage notes generally require the buyer to take occupancy within 60 days of closing.',
    },
    {
      q: 'Who pays daily rent, escrow deposits, and insurance during post-closing occupancy?',
      a: 'Sellers typically pay a daily occupancy fee aligned with the buyer prorated PITI carrying costs, leave a refundable security deposit in escrow with the title or closing agent, and carry renter insurance for personal contents while the buyer maintains the hazard policy as the new owner.',
    },
    {
      q: 'Does post-closing occupancy affect HOA approvals or Florida Homestead Portability?',
      a: 'Condo and HOA communities may still require occupant registration or leasing approval even for a former owner, so association rules must be checked early. A short post-closing occupancy may not affect Save Our Homes portability if the seller establishes the next Florida homestead within the statutory period. Confirm with your county property appraiser.',
    },
  ],
  'listing-online-vs-activating-the-market-south-florida-2026': [
    {
      q: 'What is the difference between listing a home online and activating the market?',
      a: 'Listing online makes a property findable by buyers already searching that price band and starts the days-on-market clock. Activating the market is the deliberate work of positioning a correctly priced property in front of qualified buyers and the agents who represent them — through MLS distribution, buyer-agent outreach, and international and relocation channels — before days-on-market begins to work against the seller.',
    },
    {
      q: 'Does more online exposure guarantee a higher sale price?',
      a: 'No. No agent can guarantee a price or timeline. Broad distribution creates a structural advantage — more qualified buyers and agents become aware of the property — but the result still depends on pricing supported by current MLS data, condition, presentation, timing, and negotiation.',
    },
    {
      q: 'What questions should a South Florida seller ask before listing?',
      a: 'Beyond "what is my home worth," a seller should ask who will actually see the property, how it will be positioned against current competition, which buyers and agents will be activated, what market data supports the price, and what the plan is after the sale — for example downsizing, relocating, a 1031 exchange, or porting a homestead benefit.',
    },
    {
      q: 'How does MLS distribution help a South Florida seller reach more buyers?',
      a: 'A property listed through the Miami and South Florida REALTORS® enters the infrastructure of the world’s largest local REALTOR® association (per its April 2026 merger announcement) — roughly 93,000 members, 200+ global portals in 19 languages, 437+ international agreements, and syndication across 260+ U.S. MLSs — plus United Realty Group’s 3,500+ agents across 19 Florida office locations. This widens the pool of qualified buyer agents who can present the property.',
    },
  ],
  'review-equity-before-selling-south-florida-2026': [
    {
      q: 'Why should I review my equity before listing my home?',
      a: 'Because sale price is not what you keep. A short equity review estimates your net proceeds after commissions, closing costs, loan payoff, and prorations — the number that actually shapes whether you can downsize, relocate, or reinvest comfortably.',
    },
    {
      q: 'What is a seller net sheet?',
      a: 'A seller net sheet is an itemized estimate of what a seller would keep from a sale after typical costs are deducted from the sale price. It is illustrative, not a guarantee; actual proceeds vary by lender payoff and negotiated terms.',
    },
    {
      q: 'Is a home value review the same as an online estimate?',
      a: 'No. An online estimate compares your property to broad datasets. A professional home value review uses current Miami and South Florida REALTORS® MLS data and adjusts for condition, location, view, and submarket dynamics that automated models miss.',
    },
  ],
  'south-florida-may-2026-market-report-home-sellers': [
    {
      q: 'What did South Florida single-family inventory do in May 2026?',
      a: 'Per Florida REALTORS® and MIAMI REALTORS® data released June 16, 2026, single-family active inventory fell about 19.1% year-over-year in Miami-Dade (to 4,599 listings) and about 22.2% in Broward (to 4,560 listings). Months’ supply dropped to 5.2 in Miami-Dade and 4.5 in Broward.',
    },
    {
      q: 'What was the median single-family sale price in Miami-Dade and Broward in May 2026?',
      a: 'The median single-family sale price was $680,000 in Miami-Dade (up 0.7% year-over-year) and $630,000 in Broward (up 0.8%), according to Florida REALTORS®/MIAMI REALTORS® May 2026 statistics.',
    },
    {
      q: 'Does lower inventory mean every South Florida seller can raise their price?',
      a: 'No. Lower months’ supply strengthens conditions for well-prepared, correctly priced homes, but a property’s defensible price still depends on its submarket, condition, lot, and active competition. Median figures reflect the mix of homes sold, not individual-home appreciation.',
    },
    {
      q: 'How fast were homes going under contract in May 2026?',
      a: 'Median time to contract was about 41 days in Miami-Dade and 35 days in Broward, with sellers receiving roughly 95–96% of original list price — a signal that correctly priced single-family homes were transacting close to ask.',
    },
  ],
  'miami-dade-condo-sellers-may-2026-market': [
    {
      q: 'Is the Miami-Dade condo market a buyer’s market in 2026?',
      a: 'By the conventional months-of-supply measure, yes. May 2026 data from Florida REALTORS®/MIAMI REALTORS® showed about 12.9 months of condo and townhouse supply in Miami-Dade — well above the roughly six-month threshold generally used to define a buyer’s market.',
    },
    {
      q: 'What was the median Miami-Dade condo sale price in May 2026?',
      a: 'The median townhouse/condo sale price was $415,000, down 2.4% year-over-year, with the average sale price down 9.1%, per May 2026 statistics released June 16, 2026. Median time to sale was about 106 days.',
    },
    {
      q: 'How should a condo seller approach a high-supply market?',
      a: 'With pricing discipline, strong presentation, and active distribution. With over a year of supply, homes priced to the current comparable set and exposed to the widest pool of qualified buyers and buyer agents tend to compete most effectively. No approach guarantees a price or timeline.',
    },
    {
      q: 'Why does distribution matter more when condo inventory is high?',
      a: 'When inventory is scarce, almost any listing is seen. With 12,000-plus active condos, visibility is not automatic — the property must be carried to the right buyers through MLS, buyer-agent, relocation, and international referral channels rather than published and left to wait.',
    },
  ],
  'downsizing-south-florida-homestead-portability-example-2026': [
    {
      q: 'How much can a married couple exclude from capital gains when selling a primary home?',
      a: 'Under IRC Section 121, a married couple filing jointly can exclude up to $500,000 of gain on the sale of a primary residence if they meet the ownership and use tests — generally owning and living in the home at least two of the five years before the sale. Documented capital improvements add to your cost basis and can further reduce taxable gain. Confirm your situation with a CPA.',
    },
    {
      q: 'How is Florida portability calculated when you downsize?',
      a: 'When you buy a less expensive home, Florida transfers a proportional share of your Save Our Homes benefit: (new market value ÷ old market value) × your accumulated benefit, up to $500,000. For example, moving from a $1.1M home to a $550,000 home transfers 50% of the benefit. Your county property appraiser calculates the exact figure.',
    },
    {
      q: 'Can downsizing eliminate a mortgage payment?',
      a: 'Often, yes. If net sale proceeds exceed the price of the replacement home, a seller can purchase the next home outright and remove the mortgage principal and interest entirely — typically the largest line in a monthly housing budget — while also lowering property taxes through portability and reducing insurance on a smaller home.',
    },
    {
      q: 'Does a higher sale price change the whole downsizing plan?',
      a: 'Yes. Net proceeds drive every later step — the cash available for the next home, the reserve left over, and the monthly cost reset. Because the realized sale price depends heavily on how the home is positioned and distributed, the sale strategy is the most controllable variable in the plan.',
    },
  ],
  'relocating-out-of-south-florida-sequence-the-sale-2026': [
    {
      q: 'Should I sell my South Florida home before or after buying out of state?',
      a: 'It depends on your numbers. Selling first locks in your proceeds and lets you buy with certainty, but may create an interim gap. Buying first means one move but possibly carrying two homes. Concurrent closings are ideal but require disciplined timing. The right sequence depends on your equity, whether the new purchase needs the Florida proceeds, and your moving deadline.',
    },
    {
      q: 'Does Florida portability transfer if I move to another state?',
      a: 'No. The Save Our Homes assessment benefit and portability apply only to a Florida homestead. When you establish residency in another state, that accumulated benefit is left behind. Portability can only be transferred to another home within Florida.',
    },
    {
      q: 'Do I still get the capital gains exclusion if I move out of Florida?',
      a: 'The federal IRC Section 121 exclusion (up to $250,000 single / $500,000 married filing jointly) follows you regardless of where you move, provided you meet the ownership and use tests on the home you are selling. Documented improvements raise your basis and reduce taxable gain. Confirm eligibility with a CPA, especially when changing state residency.',
    },
    {
      q: 'How can I avoid moving twice when relocating?',
      a: 'A post-closing occupancy agreement (a seller leaseback) lets you remain in the home for a defined short period after closing under agreed terms, which can turn two moves into one. It is negotiated as part of the contract and has constraints tied to the buyer’s financing, so plan it early.',
    },
  ],
  'downsizing-lower-housing-costs-south-florida-homestead-playbook-2026': [
    {
      q: 'What housing costs can downsizing actually reduce?',
      a: 'Beyond a smaller mortgage (or none, if you buy the next home outright), downsizing can lower property taxes, homeowner/windstorm/flood insurance, HOA or CDD fees, maintenance and major-system replacement costs, and monthly utilities. It can also free equity that was otherwise sitting idle in an over-large home.',
    },
    {
      q: 'Do I lose my Homestead tax benefits if I downsize?',
      a: 'Not if you stay within Florida. You can claim the Homestead Exemption on your next permanent residence, which Amendment 3 raises to as much as $150,000 for non-school taxes in 2027 and $250,000 in 2028 for owners whose permanent residence was in Florida by December 31, 2026. You can also use portability to carry up to $500,000 of your accumulated Save Our Homes benefit. When downsizing, the benefit transfers proportionally — (new market value ÷ old market value) × your benefit — as calculated by your county property appraiser.',
    },
    {
      q: 'Can downsizing eliminate my mortgage payment entirely?',
      a: 'Often, yes. If the net proceeds from your sale exceed the price of the replacement home, you may be able to purchase the next home with cash and remove the principal-and-interest payment — typically the largest recurring housing cost — while keeping a cash reserve.',
    },
    {
      q: 'Are lower monthly costs guaranteed after downsizing?',
      a: 'No. Savings depend on choices: high HOA dues can offset reduced maintenance, and a coastal condo may carry insurance comparable to a larger inland home. The goal is a net reduction in predictable monthly cost, which is why a property-specific review of taxes, insurance, dues, and reserves matters before you commit.',
    },
  ],
  'seller-closing-costs-south-florida-2026': [
    {
      q: 'What closing costs does a seller pay in South Florida?',
      a: 'In South Florida, sellers customarily pay the real estate commission, the documentary stamp tax on the deed, prorated property taxes, an HOA estoppel fee where applicable, and a closing/settlement fee. The owner’s title insurance policy is customarily paid by the seller in Palm Beach County and by the buyer in Miami-Dade and Broward. The exact allocation is negotiable in the contract.',
    },
    {
      q: 'How much is the Florida documentary stamp tax when I sell?',
      a: 'Florida generally charges deed documentary stamp tax at $0.70 per $100 (or portion thereof) of consideration. In Miami-Dade, the base rate is $0.60 per $100, with an additional $0.45 per $100 when the surtax applies. The surtax does not apply to a deed conveying only a qualifying single-family residence, which can include a single condominium unit. On $1,000,000 of taxable consideration, that is $6,000 without the surtax or $10,500 with it. Ask your closing agent to confirm how the deed will be treated.',
    },
    {
      q: 'Is the real estate commission a fixed rate in Florida?',
      a: 'No. Commission is not set by law — it is negotiated as part of the listing agreement. A well-structured agreement addresses both the listing-side fee and compensation that motivates the buyer-agent network to show the property.',
    },
    {
      q: 'How do I estimate my net proceeds?',
      a: 'Start with the expected sale price, then subtract the mortgage payoff, commission, documentary stamp tax, owner’s title insurance if the contract assigns it to you, prorated taxes, and any HOA estoppel or settlement fees. A seller net sheet prepared for your specific property gives the most accurate figure; this article is general information, not a guarantee of any amount.',
    },
  ],
  'what-is-my-home-worth-south-florida-2026': [
    {
      q: 'Are online home value estimates accurate in South Florida?',
      a: 'Automated valuation models (AVMs) can be a starting point but often miss condition, floor, view, upgrades, HOA health, and submarket dynamics. Independent analysis has documented AVM median error rates of 7–14% in the Miami-Dade luxury segment, which on a $2M property is a $140,000–$280,000 swing in either direction.',
    },
    {
      q: 'What is a Comparative Market Analysis (CMA)?',
      a: 'A CMA is a professional evaluation prepared by a licensed real estate professional using current MLS data — active, pending, sold, and expired comparables — adjusted for your property’s specific characteristics to produce a realistic price range and positioning strategy. It is not a public-records pull or a website estimate.',
    },
    {
      q: 'What data is a South Florida home valuation based on?',
      a: 'A property-specific CMA references current Miami and South Florida REALTORS® MLS data. Values vary based on condition, location, improvements, and current market activity, so the analysis produces a range rather than a single guaranteed number.',
    },
    {
      q: 'Is a professional home valuation free?',
      a: 'Carlos Uzcategui (FL SL705771, United Realty Group) prepares property-specific CMAs that are confidential, free, and carry no obligation to list.',
    },
  ],
  'how-to-choose-a-listing-agent-south-florida-2026': [
    {
      q: 'What questions should I ask before signing a listing agreement?',
      a: 'Ask how the price was determined and to see the comparables; whether the listing will be entered into the Miami and South Florida REALTORS® MLS and where it syndicates beyond that; how buyer agents will be made aware of and motivated to show it; and the full terms — commission, agreement length, and how you can exit.',
    },
    {
      q: 'Should I choose the agent who quotes the highest list price?',
      a: 'Be cautious. An inflated list price is a common reason good properties accumulate days on market and then sell below where they should have. Ask for the comparables and the reasoning behind any number, not just the headline figure.',
    },
    {
      q: 'Why does MLS and buyer-agent exposure matter when selling?',
      a: 'Buyer agents represent most of the buyers in the market. Entering the listing into the Miami and South Florida REALTORS® MLS and giving buyer agents a reason to show it is central to generating competitive offers.',
    },
  ],
  'when-to-list-south-florida-home-2026': [
    {
      q: 'Is there a peak season to sell a home in South Florida?',
      a: 'South Florida does not follow a single traditional selling season the way colder markets do. Demand is influenced by seasonal residents, international buyers, and interest-rate conditions, so the right timing depends on your property type and submarket rather than a fixed calendar month.',
    },
    {
      q: 'Does waiting to list cost me money?',
      a: 'It can. Carrying costs — taxes, insurance, HOA dues, and maintenance — continue while you wait, and market conditions can shift. The article reviews general South Florida patterns using Miami and South Florida REALTORS® MLS data; it is not a guarantee of price or timeline.',
    },
    {
      q: 'How is the right time to list determined for my property?',
      a: 'Timing is set against current inventory, comparable activity, and demand in your specific submarket — analyzed with current MLS data — rather than a one-size-fits-all rule.',
    },
  ],
  'pre-listing-checklist-south-florida-2026': [
    {
      q: 'Should I get a pre-listing inspection in Miami, FL?',
      a: 'It usually pays when the roof, A/C or water heater is near the end of its life, the home is older or has had water intrusion, or you do not know what a buyer\'s inspector will find. Under Johnson v. Davis (Fla. 1985), a seller who knows of a defect that materially affects value and is not readily observable must disclose it, so plan with your agent and a Florida real estate attorney whether to repair, credit or price each finding.',
    },
    {
      q: 'What should I do before listing my South Florida home?',
      a: 'Typical pre-listing steps include addressing deferred maintenance and visible repairs, deep cleaning and decluttering, completing required disclosures, gathering HOA or condo documents where applicable, and preparing the property for professional photography ahead of the MLS launch.',
    },
    {
      q: 'Should I make repairs or renovations before selling?',
      a: 'Small, high-visibility fixes often matter more than large renovations. The right scope depends on your price point and submarket — a pre-listing walkthrough with a licensed real estate professional helps prioritize work that supports the sale rather than over-improving.',
    },
    {
      q: 'What documents do South Florida sellers need to prepare?',
      a: 'Common items include the deed and any survey, mortgage payoff information, property tax records, and — for condos and HOA communities — governing documents and account/estoppel information. Your closing agent will confirm the full list for your transaction.',
    },
  ],
  'hoa-impact-home-sale-south-florida-2026': [
    {
      q: 'What is an HOA estoppel letter and who pays for it?',
      a: 'An estoppel letter (or certificate) is issued by the association certifying the account status and any outstanding balances on a unit. In South Florida the seller customarily obtains it; fees are commonly a few hundred dollars and are regulated under Florida law.',
    },
    {
      q: 'Can an HOA or condo association block my sale?',
      a: 'Associations generally cannot block a standard sale, but unpaid dues, special assessments, or governing-document requirements such as association approval of the buyer can affect timing. Review your documents early so issues are resolved before closing.',
    },
    {
      q: 'How do HOA dues and assessments affect buyers?',
      a: 'High monthly dues, pending special assessments, or reserve shortfalls can affect what buyers will offer and how some lenders underwrite a condo. Disclosing these clearly up front helps avoid renegotiation later in the transaction.',
    },
  ],
  'selling-inherited-home-south-florida-2026': [
    {
      q: 'How do I sell a home I inherited in South Florida?',
      a: 'The home generally must pass through the estate before it can be sold — often via Florida probate — and the personal representative typically signs on behalf of the estate. Confirm title, authority to sell, and any liens with a probate attorney and title company before listing.',
    },
    {
      q: 'What is the stepped-up basis on an inherited home?',
      a: 'For tax purposes, an inherited property’s cost basis is generally “stepped up” to its fair market value as of the date of death, which can significantly reduce taxable gain when you sell. Tax treatment varies by situation — consult a qualified tax professional.',
    },
    {
      q: 'Do all heirs have to agree to sell?',
      a: 'When a property is inherited by multiple heirs, the sale generally requires their cooperation or the authority of the estate’s personal representative. A probate attorney can advise on how decisions are made for your specific estate.',
    },
  ],
  'international-owners-south-florida-mls-2026': [
    {
      q: 'Can a foreign national sell property in South Florida?',
      a: 'Yes. Non-U.S. owners can sell South Florida real estate. The property is marketed through the Miami and South Florida REALTORS® MLS like any other listing, with additional attention to remote signing, funds transfer, and tax-withholding requirements.',
    },
    {
      q: 'What is FIRPTA and how does it affect foreign sellers?',
      a: 'FIRPTA is a federal law requiring the buyer to withhold a percentage of the sale price when purchasing U.S. real property from a foreign person, remitted to the IRS toward the seller’s potential tax. Withholding rates and exemptions depend on the facts — consult a qualified tax professional or attorney.',
    },
    {
      q: 'Do I need to be in Florida to close on my sale?',
      a: 'Not necessarily. Many international sellers close remotely using powers of attorney, mail-away packages, and wire transfers coordinated by the title company. Requirements depend on your situation and should be arranged early in the process.',
    },
  ],
  'international-buyers-south-florida-2026': [
    {
      q: 'Why do buyers from other states and abroad shop in South Florida?',
      a: 'South Florida draws relocating, second-home and international buyers for its location, connectivity, established communities, and the depth of the Miami and South Florida REALTORS® MLS, which distributes listings across a large network of agents and international portals.',
    },
    {
      q: 'How do I market my home to international buyers?',
      a: 'Listings entered into the Miami and South Florida REALTORS® MLS reach a broad buyer-agent network and syndicate to international portals. Bilingual representation and familiarity with cross-border buyers help when offers come from outside the U.S.',
    },
    {
      q: 'Can international buyers get financing for South Florida property?',
      a: 'Some buyers pay cash and others use foreign-national mortgage programs offered by certain lenders. Terms differ from standard domestic loans; buyers should confirm options with a lender experienced in cross-border financing.',
    },
  ],
  'selling-miami-beach-condo-2026': [
    {
      q: 'What affects the value of a Miami Beach condo?',
      a: 'Condo value is driven by line and floor, view, building amenities and condition, monthly dues, any special assessments, reserve health, and recent comparable sales in the same or similar buildings — analyzed using current Miami and South Florida REALTORS® MLS data.',
    },
    {
      q: 'What documents do I need to sell a Miami Beach condo?',
      a: 'Beyond standard seller documents, condo sales typically require the association’s governing documents, financials, and an estoppel certificate, plus disclosure of any pending special assessments. Some buildings also require association approval of the buyer.',
    },
    {
      q: 'How are condos marketed to international buyers in Miami Beach?',
      a: 'Eligible condos are entered into the Miami and South Florida REALTORS® MLS and syndicated to international portals, reaching both local buyer agents and overseas buyers. Pricing and positioning are set against current comparable activity in the building and submarket.',
    },
  ],
  'south-florida-market-by-market-what-buyers-verify-2026': [
    {
      q: 'How Do Single-Family and Condo Supply Differ Across South Florida Entering 2027?',
      a: 'In MIAMI REALTORS® November 2026 county reports (released December 15, 2026), single-family homes held 4.4 months of supply in Broward ($650,000 median), 4.9 months in Palm Beach ($673,000), and 5.5 months in Miami-Dade ($700,000), whereas condos carried 9.1 months in Palm Beach ($302,000), 10.9 months in Broward ($257,000), and 13.1 months in Miami-Dade ($397,490). At Q3 2026 city level, tight single-family markets like Boca Raton (3.4 months) and Plantation (3.6 months) contrast sharply with Brickell/Miami (16.8 months) and Sunny Isles Beach (18.9 months) condos.',
    },
    {
      q: 'What Documents Should South Florida Sellers Assemble Before Going Live in 2027?',
      a: 'Single-family sellers should assemble municipal permit records, recent surveys, elevation certificates, OIR-B1-1802 wind mitigation and 4-point roof/HVAC reports, HOA/CDD budgets, and Florida Realtors Form SPDR-5 (Rev. 12/26). Condominium sellers should compile Form RCD-9 (Rev. 12/26), HB 913 Structural Integrity Reserve Studies, milestone inspections, budgets, and Fannie Mae Form 1076 financing packages because only 21 of 2,397 (0.9%) tri-county condo buildings hold active FHA approval.',
    },
    {
      q: 'Should Sellers Fix Every Inspection Item Before Listing a South Florida Property?',
      a: 'Not necessarily. Open permits, code violations, and roof or electrical issues that block buyer insurance underwriting should typically be cured or documented upfront, whereas cosmetic updates are often better priced into the Comparative Market Analysis. A pre-listing review determines which repairs protect net proceeds versus which items can be disclosed and priced cleanly.',
    },
    {
      q: 'How Do the 2027 Conforming Loan Limit, Citizens Flood Mandate, and Amendment 3 Affect Negotiations?',
      a: "Effective January 1, 2027, FHFA's $855,400 conforming loan limit lifts the 20%-down purchase threshold to $1,069,250, while Citizens personal wind policies (excluding HO-6 condo policies) require separate flood coverage. Homestead owners whose permanent residence was in Florida by December 31, 2026 are eligible for Amendment 3's expanded non-school homestead tiers ($150,000 in 2027; $250,000 in 2028); new homestead applications are due March 1, 2027 on Form DR-501. Fla. Stat. § 689.261 changes online portal tax displays on February 1, 2027.",
    },
  ],
  'selling-pembroke-pines-home-2026': [
    {
      q: 'How should I price a home in Pembroke Pines before listing?',
      a: 'Pricing in Pembroke Pines should be anchored to recent 90-day comparable sales within your specific community section and HOA amenity tier rather than a citywide average. Comparable homes in Silver Lakes, Pembroke Falls, and Chapel Trail trade on different amenity and governance profiles.',
    },
    {
      q: 'Why do HOA documents matter when selling in Pembroke Pines?',
      a: 'Buyers and their agents examine reserve balances, budgets, and deferred maintenance exposure during diligence. Having HOA governing documents organized before going live reduces late-contract renegotiation.',
    },
    {
      q: 'Does a Pembroke Pines listing reach buyers outside Broward County?',
      a: 'Yes. An eligible listing enters the Miami and South Florida REALTORS® MLS across 93,000 association members and approved syndication portals, reaching local, out-of-state, and international buyer agents.',
    },
  ],
  'selling-doral-home-2026': [
    {
      q: 'What affects home values most within Doral communities?',
      a: 'Buyers in Doral compare gated access, HOA financial health, build year, community amenities, school proximity, and expressway or airport access. A property-specific CMA compares recent sales inside the same community and model tier.',
    },
    {
      q: 'Can you handle a Doral home sale in English and Spanish?',
      a: 'Yes. Carlos Uzcategui and the team work in both English and Spanish for local Doral owners and out-of-country sellers, coordinating documentation, buyer-agent communication, and closing logistics.',
    },
    {
      q: 'When should HOA and permit records be gathered in Doral?',
      a: 'Before the property goes live on the MLS. Complete community financials, warranty status, and permit history let buyer agents underwrite the home cleanly and avoid delays after a contract is signed.',
    },
  ],
  'selling-weston-florida-2026': [
    {
      q: 'Why does Weston pricing depend on the specific community and lot?',
      a: 'Weston is organized around distinct master-planned communities where golf, lake, or preserve frontage and HOA governance create wide spreads between similar floor plans. Community-level comparables over the past 90 to 120 days are the reliable benchmark.',
    },
    {
      q: 'What HOA items should Weston sellers assemble before listing?',
      a: 'Current financial statements, reserve balances, recent annual meeting minutes, any special assessment history, CC&Rs, and architectural review rules help buyers complete diligence without delaying closing.',
    },
    {
      q: 'Is an online estimate reliable for a Weston estate home?',
      a: 'Online estimates cannot inspect interior updates, roof and impact-window age, lot orientation, or HOA health. A property-specific comparative market analysis using current MLS data provides a more grounded range.',
    },
  ],
  'selling-fort-lauderdale-waterfront-2026': [
    {
      q: 'What separates waterfront home values in Fort Lauderdale?',
      a: 'Usable ocean access, fixed-bridge clearance, dock length, mean-low-tide depth, turning-basin width, and seawall condition create major price differences even along the same canal.',
    },
    {
      q: 'What waterfront documents should a Fort Lauderdale seller prepare early?',
      a: 'A current survey, seawall repair history, dock and lift permits and capacity specifications, and flood elevation documentation give boating buyers and their agents verified answers before inspection.',
    },
    {
      q: 'How are Fort Lauderdale waterfront homes marketed to out-of-state yachting buyers?',
      a: 'Eligible listings enter the Miami and South Florida REALTORS® MLS with precise access and dockage remarks and syndicate across 200+ global portals in 19 languages, reaching national and international buyer agents.',
    },
  ],
  'selling-brickell-condo-2026': [
    {
      q: 'What drives the price of a Brickell condominium?',
      a: 'In Brickell, buyers underwrite both the building and the unit: structural reserve funding, insurance and assessment status, leasing policies, unit line, floor height, view corridor, and interior finish level.',
    },
    {
      q: 'Why do building financials matter so much in Brickell?',
      a: 'Lenders and cash buyers review association budgets, structural inspection milestones, and reserve balances before committing. Having the building package ready supports underwriting and reduces financing surprises.',
    },
    {
      q: 'Can Brickell condo owners work with your team in Spanish?',
      a: 'Yes. Carlos Uzcategui handles seller positioning, buyer-agent coordination, and closing preparation in both English and Spanish for local and international Brickell owners.',
    },
  ],
  'selling-coral-gables-2026': [
    {
      q: 'How are Coral Gables homes evaluated compared to neighboring areas?',
      a: 'Coral Gables pricing depends heavily on the specific block, lot dimensions, architectural provenance, closed municipal permits for past additions, and any historic or board-of-architects review requirements.',
    },
    {
      q: 'Why is permit history critical before listing a Coral Gables property?',
      a: 'Older architectural homes often carry decades of updates. Unpermitted additions discovered during municipal and title searches routinely stall or re-price contracts late in escrow.',
    },
    {
      q: 'How do you market Coral Gables properties to international buyers?',
      a: 'Through the Miami and South Florida REALTORS® MLS and United Realty Group’s 3,500+ agent network, eligible Coral Gables listings syndicate to 200+ global portals in 19 languages and 437+ international cooperation channels.',
    },
  ],
  'vender-casa-miami-sur-florida-guia-2026': [
    {
      q: '¿Cómo se determina el precio inicial al vender una casa en Miami o el Sur de Florida en 2026?',
      a: 'Se calibra mediante un análisis comparativo de mercado (CMA) basado en ventas cerradas de los últimos 90 a 120 días, inventario activo competidor y contratos pendientes en su misma comunidad o línea de edificio en el MLS de Miami and South Florida REALTORS®.',
    },
    {
      q: '¿Qué documentos conviene preparar antes de publicar una propiedad en el Sur de Florida?',
      a: 'Conviene reunir historial de permisos municipales, edad de techo y sistemas, certificaciones de viento y documentación financiera o reservas de la HOA o asociación de condominio para evitar renegociaciones tardías durante la inspección.',
    },
    {
      q: '¿Cómo conecta la publicación en el MLS de Miami con compradores locales e internacionales?',
      a: 'Las propiedades elegibles en el MLS de Miami and South Florida REALTORS® entran en el entorno diario de 93,000 miembros y sindican a más de 200 portales globales en 19 idiomas, 260+ MLS de EE. UU. mediante RPR y 437+ acuerdos internacionales junto a los 3,500+ agentes de United Realty Group en 19 ubicaciones en Florida.',
    },
  ],
  'valoracion-casa-miami-broward-espanol-2026': [
    {
      q: '¿Por qué un estimador automático en línea difiere del valor real de venta en Miami o Broward?',
      a: 'Los portales públicos promedian datos por código postal y no inspeccionan factores locales clave como frente de agua sin puentes fijos, vista, permisos cerrados, edad del techo, ventanas de impacto o reservas del condominio.',
    },
    {
      q: '¿Qué datos incluye un Análisis Comparativo de Mercado (CMA) en el MLS?',
      a: 'Evalúa cierres recientes comparables de 90 a 180 días, inventario activo que compite hoy, contratos pendientes y listados expirados o cancelados dentro de la misma comunidad o radio inmediato en el MLS de Miami and South Florida REALTORS®.',
    },
    {
      q: '¿La revisión confidencial del valor de la propiedad tiene costo o compromiso de listado?',
      a: 'No. Carlos Uzcategui (Florida licensed real estate sales associate SL705771, licenciado desde 2001) prepara cada revisión en español e inglés de forma confidencial y sin obligación de firmar contrato de listado ni garantía de precio o plazo.',
    },
  ],
  'beyond-offer-price-south-florida-representation-2026': [
    {
      q: 'Why is the highest offer not always the strongest executable offer for a South Florida seller?',
      a: 'Contract structure around price — financing reliability, escrow deposit size, inspection timelines, credits, and closing flexibility — often determines whether a contract actually closes cleanly and protects the seller’s net proceeds.',
    },
    {
      q: 'What negotiations commonly happen after a South Florida contract is signed?',
      a: 'Post-contract discussions frequently arise around inspection findings, insurance and insurability reviews, appraisal outcomes, association approvals, and closing possession schedules.',
    },
    {
      q: 'How do Homestead, Section 121, and Section 1031 timelines affect real estate planning?',
      a: 'Residency timing, occupancy windows, and exchange rules must be coordinated with a qualified CPA or real estate attorney before closing so the transaction sequence supports eligibility requirements.',
    },
  ],
  'firpta-withholding-foreign-seller-south-florida-2026': [
    {
      q: 'Is FIRPTA withholding an extra tax on a non-resident seller’s profit?',
      a: 'No. FIRPTA withholding is a federal advance collection calculated on the amount realized — typically the gross sale price — rather than the gain, with the final tax determined separately when a U.S. return is filed.',
    },
    {
      q: 'What is the standard FIRPTA withholding rate and when can it be reduced?',
      a: 'The default IRS rate is 15 percent of the amount realized, with narrower residential-use exceptions or a pre-closing Withholding Certificate process when expected actual tax is materially lower.',
    },
    {
      q: 'What should a foreign owner prepare before listing a South Florida property?',
      a: 'Confirm tax classification with a CPA early, prepare ITIN and closing documentation well ahead of contract deadlines, and align buyer timelines before going live on the MLS.',
    },
  ],
  'florida-amendment-3-property-tax-investors-landlords-2027': [
    {
      q: 'What does Florida Amendment 3 change for non-homestead property owners starting in 2027?',
      a: 'Approved by voters on November 3, 2026 and effective January 1, 2027, Amendment 3 lowers the annual assessment-growth limit for qualifying non-homestead property such as rentals and second homes from 10% to 5%.',
    },
    {
      q: 'Does a seller’s existing 5% or 10% assessment cap transfer to a buyer on acquisition?',
      a: 'No. Under Florida reassessment rules, a qualifying change of ownership or control generally resets the property’s assessed value to just value on the following tax roll, so buyers should underwrite on post-sale tax assumptions.',
    },
    {
      q: 'How can renovations affect non-homestead property tax assessments in South Florida?',
      a: 'Depending on property category and local rules, qualifying additions and improvements can enter the tax roll at just value on the next assessment cycle, making parcel-specific confirmation with the county property appraiser important.',
    },
    {
      q: 'Is the Florida Amendment 3 5% cap a cap on my property tax bill?',
      a: 'No. From January 1, 2027 it limits the yearly increase in assessed value on qualifying non-homestead property for non-school levies. School taxes, millage rates and non-ad valorem assessments still change the bill, and a sale resets the assessment for the buyer.',
    },
  ],
  'highest-price-buyer-agent-network-south-florida-2026': [
    {
      q: 'Why do buyer agents play a decisive role in achieving top sale price in South Florida?',
      a: 'Many relocation, move-up, and international buyers who pay strong prices rely on a trusted buyer agent to identify and validate properties rather than browsing portals alone.',
    },
    {
      q: 'What distribution channels does an eligible Miami MLS listing access?',
      a: 'Eligible properties enter the daily working ecosystem of 93,000 Miami and South Florida REALTORS® members and approved syndication across 200+ global portals in 19 languages, 260+ U.S. MLSs via RPR, and 437+ international agreements.',
    },
    {
      q: 'Does broader MLS exposure guarantee a specific sale price or timeline?',
      a: 'No. Broad MLS and brokerage reach increases qualified buyer-agent discovery and competitive leverage, while final outcome always depends on pricing discipline, property condition, terms, and negotiation.',
    },
  ],
  'insurability-roof-wind-mitigation-south-florida-sale-2026': [
    {
      q: 'Why do insurance issues frequently reprice South Florida sales late in escrow?',
      a: 'Buyers often apply for homeowners insurance after inspections and appraisals are complete; undocumented roof age or missing wind-mitigation credits can trigger unexpected carrier quotes and late credit requests.',
    },
    {
      q: 'What property documentation should sellers assemble before listing for underwriting clarity?',
      a: 'Collect closed municipal roof permits, final inspection records, four-point electrical/plumbing/HVAC details, and a uniform wind mitigation inspection where applicable.',
    },
    {
      q: 'How does insurability work differently when selling a South Florida condominium?',
      a: 'For condos, underwriting focuses heavily on the association’s master policy, deductible structure, structural inspection compliance, and reserve funding status alongside unit-level systems.',
    },
  ],
  'international-luxury-properties-miami-buyer-agents-global-desk': [
    {
      q: 'What does the Miami Global Desk do for international property owners and agencies?',
      a: 'Directed by Carlos Uzcategui (Florida licensed real estate sales associate SL705771) within United Realty Group, the Global Desk provides a structured U.S. brokerage activation and buyer-agent cooperation layer while the local international agency retains its local mandate.',
    },
    {
      q: 'Does the Global Desk replace the local agency or provide foreign brokerage licensing?',
      a: 'No. Carlos Uzcategui holds a Florida real estate license only and does not replace local Spanish or international brokerage mandates; each jurisdiction’s licensed professionals handle local showings and local closing execution.',
    },
    {
      q: 'Are acceptance, MLS placement, buyers, or pricing guaranteed through the Global Desk?',
      a: 'No. Inventory is reviewed selectively, compensation and cooperation terms are documented property by property in writing, and no buyers, placement, price, or closing timeline are guaranteed.',
    },
  ],
  'miami-listing-desk-spanish-prime-real-estate': [
    {
      q: 'Why should Spanish luxury agencies and developers position prime inventory in Miami’s brokerage ecosystem?',
      a: 'Affluent U.S. and Latin American buyers evaluating Madrid, Marbella, or Mallorca frequently make decisions alongside an established Florida real estate advisor rather than contacting an overseas portal unassisted.',
    },
    {
      q: 'How does the Miami Listing Desk make Spanish properties agent-ready for South Florida buyer agents?',
      a: 'The Desk prepares agent-facing presentation materials, verified brokerage cooperation terms, and clear buyer-registration protection so Florida agents within United Realty Group and Miami and South Florida REALTORS® can introduce qualified inventory professionally.',
    },
    {
      q: 'How are compensation and regulatory boundaries handled between Spain and Florida?',
      a: 'Compensation and referral structures are property-specific and agreed in writing subject to applicable laws, brokerage approval, and MLS policies, with Carlos Uzcategui operating strictly under Florida license SL705771.',
    },
  ],
  'mortgage-rate-lock-in-south-florida-sellers-2026': [
    {
      q: 'Does a 7.18% national mortgage rate determine what a South Florida home is worth?',
      a: 'No. National mortgage rates provide financing context, while an individual property’s value is set by current competing inventory, recent closed comparables, condition, insurability, and buyer demand in its submarket.',
    },
    {
      q: 'Why should locked-in homeowners calculate both net proceeds and replacement monthly cost before listing?',
      a: 'Selling at a favorable price can still squeeze household cash flow if a replacement mortgage creates a large payment jump; modeling net equity alongside replacement PITI, taxes, insurance, and HOA fees clarifies the full move.',
    },
    {
      q: 'What three decisions should a move-up seller review before choosing a listing date?',
      a: 'Establish usable net cash after closing expenses, model replacement-property financing or cash scenarios, and evaluate submarket inventory competition and days-to-contract before launching on the MLS.',
    },
  ],
  'selling-aventura-florida-2026': [
    {
      q: 'What variables drive condo pricing differences across Aventura buildings?',
      a: 'In Aventura, pricing varies materially by building financial health, structural certification status, floor height, stack orientation, exposure, and whether a tower sits along the Williams Island or Turnberry waterfront corridor.',
    },
    {
      q: 'Why do the first 30 days on market carry added weight for Aventura condominiums?',
      a: 'Because towers often feature multiple similar floor plans, overpricing on launch invites buyers to compare competing units in the same line and weakens leverage as days on market climb.',
    },
    {
      q: 'How does Miami MLS distribution support Aventura luxury condo sellers?',
      a: 'Eligible Aventura listings enter the daily workflow of 93,000 Miami and South Florida REALTORS® members with approved syndication to 200+ global portals in 19 languages and 437+ international agreements to reach domestic and international buyers.',
    },
  ],
  'selling-boca-raton-home-2026': [
    {
      q: 'How do gated and country club memberships affect selling a home in Boca Raton?',
      a: 'Many Boca Raton communities carry mandatory equity contributions, annual dues, transfer fees, or waitlist rules that directly influence buyer qualification and net-cost comparisons, so early disclosure is essential.',
    },
    {
      q: 'Who comprises the primary buyer pool for Boca Raton homes?',
      a: 'Domestic relocation buyers from the Northeast, Midwest, and California make up a major share of demand, and they typically conduct thorough inspection, wind-mitigation, four-point insurance, and pool reviews.',
    },
    {
      q: 'Why does comparable analysis in Boca Raton need to stay hyperlocal?',
      a: 'With prices spanning townhomes around $400,000 to $10M+ coastal estates, lot orientation, school zone, renovation quality, and community amenities prevent citywide averages from pricing a home accurately.',
    },
  ],
  'selling-coral-springs-home-2026': [
    {
      q: 'How do Broward County school boundaries influence Coral Springs home demand?',
      a: 'In Coral Springs, assigned A-rated school zones act as a primary filter for move-up and relocating families, creating measurable demand and pricing differences between adjacent subdivisions.',
    },
    {
      q: 'What community documentation matters most to Coral Springs buyers and lenders?',
      a: 'Clearly presenting HOA rules, monthly fees, reserve status, and rental or architectural restrictions in communities like Heron Bay or Eagle Trace helps buyer agents qualify clients early.',
    },
    {
      q: 'How should a Coral Springs seller price for the initial launch window?',
      a: 'Calibrate asking price against recent closed comparables in the exact school zone and community tier rather than citywide averages so buyer-agent traffic concentrates during the first weeks.',
    },
  ],
  'selling-downtown-miami-condo-2026': [
    {
      q: 'Why does building financial health weigh so heavily on Downtown Miami condo sales?',
      a: 'Florida milestone inspections and structural reserve mandates make HOA budgets, reserve balances, special assessments, and investor-vs-owner ratios decisive for buyer financing and underwriting.',
    },
    {
      q: 'How does transit proximity such as Brightline affect Downtown Miami condo demand?',
      a: 'Walkability to MiamiCentral Brightline, Brickell, and the arts corridor adds distinct utility for urban professionals commuting regionally, separating transit-accessible towers from car-dependent stock.',
    },
    {
      q: 'What closing costs should a Downtown Miami condo seller review before pricing?',
      a: 'Factor in prorated monthly HOA dues, association transfer or estoppel fees, documentary stamp taxes, mortgage payoffs, and negotiated credits before anchoring a target net figure.',
    },
  ],
  'selling-hallandale-beach-condo-2026': [
    {
      q: 'How do oceanfront, Intracoastal, and inland Hallandale Beach condos differ in pricing?',
      a: 'Values step sharply from direct oceanfront towers with beach access, to Intracoastal water-view residences, to inland buildings, requiring building- and view-specific MLS comparables.',
    },
    {
      q: 'What building safety documents do Hallandale Beach condo buyers inspect early?',
      a: 'With older coastal towers, buyers and lenders routinely scrutinize structural integrity studies, milestone inspection reports, reserve funding compliance, and any pending special assessments.',
    },
    {
      q: 'Who are the main buyers for Hallandale Beach condominiums?',
      a: 'Demand comes from seasonal Northeastern and Midwestern residents as well as international buyers reached through the MLS of Miami and South Florida REALTORS® (93,000 members) and global portal syndication.',
    },
  ],
  'selling-kendall-home-2026': [
    {
      q: 'What features matter most to single-family homebuyers in Kendall?',
      a: 'Kendall buyers prioritize school zone assignment, lot size, roof and HVAC age, impact windows, and practical commuting access without hidden deferred maintenance.',
    },
    {
      q: 'Why does pre-listing preparation reduce inspection renegotiations in Kendall?',
      a: 'Mid-market single-family buyers frequently rely on financed offers and detailed inspections, so resolving minor repairs, open permits, and four-point items beforehand protects contract stability.',
    },
    {
      q: 'How critical are the first 30 days on market for a Kendall home?',
      a: 'With buyers comparing multiple suburban choices across western Miami-Dade, launching aligned with recent 90-day closed comparables captures peak buyer-agent tour volume early.',
    },
  ],
  'selling-north-miami-home-2026': [
    {
      q: 'What attracts buyers to North Miami residential neighborhoods?',
      a: 'Relative entry value in Miami-Dade combined with proximity to the Biscayne Boulevard corridor, Midtown, the Design District, and coastal employment centers draws steady first-time and move-up demand.',
    },
    {
      q: 'What due-diligence issues surface most often in older North Miami homes?',
      a: 'Because much of the housing stock dates from the 1950s and 1960s CBS era, buyers focus closely on roof age, cast-iron or updated plumbing, electrical panels, and closed municipal permits.',
    },
    {
      q: 'How can a North Miami seller position a renovated or vintage home effectively?',
      a: 'Verify accurate square footage, document upgrades and permits clearly for buyer agents, and pair professional photography with MLS comps matched by construction era and condition.',
    },
  ],
  'selling-plantation-home-2026': [
    {
      q: 'What property traits command premiums in Plantation single-family neighborhoods?',
      a: 'Generous lot sizes, mature tree-canopied streets, usable yard or pool space, build quality, and documented roof and window updates strongly separate Plantation listings from denser subdivisions.',
    },
    {
      q: 'Who is actively buying homes in Plantation in 2026?',
      a: 'Plantation draws South Florida move-up families and relocating professionals seeking central Broward access between Fort Lauderdale and western corridors.',
    },
    {
      q: 'How does United Realty Group’s headquarters presence benefit Plantation sellers?',
      a: 'With United Realty Group headquartered in Plantation and operating 3,500+ agents across 19 Florida office locations plus the MLS of Miami and South Florida REALTORS® (93,000 members), listings are positioned where active Broward buyer agents search.',
    },
  ],
  'selling-pompano-beach-home-2026': [
    {
      q: 'How does water-access classification drive pricing in Pompano Beach?',
      a: 'Direct oceanfront residences, deep-water canals with no fixed bridges to the inlet, and canals with fixed bridges trade in completely separate tiers that cannot be priced from broad city averages.',
    },
    {
      q: 'How has beachfront redevelopment influenced Pompano Beach residential interest?',
      a: 'Ongoing municipal investment in Pompano Beach’s beachfront district, public walkways, and hospitality venues has broadened appeal among boating and coastal relocation buyers from the Northeast and Midwest.',
    },
    {
      q: 'What should waterfront and condo sellers prepare before listing in Pompano Beach?',
      a: 'Confirm seawall condition, dockage dimensions, bridge clearance if applicable, flood-zone documentation, and HOA or condo reserve details before buyer-agent showings begin.',
    },
  ],
  'selling-sunny-isles-beach-condo-2026': [
    {
      q: 'Why does Sunny Isles Beach behave as a building-by-building condo market?',
      a: 'Each Sunny Isles Beach tower carries distinct reserve levels, monthly assessments, amenity profiles, and exposure lines, meaning one building can turn inventory quickly while an adjacent tower holds higher supply.',
    },
    {
      q: 'How does Florida Senate Bill 4-D affect Sunny Isles Beach condominium sellers?',
      a: 'Condominium buildings of three stories or more must comply with structural integrity reserve studies and milestone inspection rules, making clean association financials central to buyer confidence.',
    },
    {
      q: 'How should luxury oceanfront units above $2M or $5M be marketed in Sunny Isles Beach?',
      a: 'Upper-tier residences require tailored presentation and Miami and South Florida REALTORS® global syndication across 200+ portals in 19 languages and 437+ international bilateral channels alongside domestic buyer-agent outreach.',
    },
  ],
  'selling-sunrise-home-2026': [
    {
      q: 'How does proximity to Weston shape the buyer pool for Sunrise homes?',
      a: 'Many buyers who start searching in Weston expand into adjacent Sunrise communities to balance square footage, commute access, and monthly HOA or purchase budgets.',
    },
    {
      q: 'Which factors separate pricing across Sunrise residential subdivisions?',
      a: 'Gated vs. non-gated entry, HOA amenities, proximity to western Broward corridors, lot configuration, and roof/impact-window age drive wide spreads across comparable Sunrise floor plans.',
    },
    {
      q: 'What should Sunrise sellers highlight in MLS remarks and buyer-agent packets?',
      a: 'Document community amenities, HOA fee coverage, school assignments, and mechanical or wind-mitigation updates alongside cross-market comparisons against neighboring western Broward sales.',
    },
  ],
  'south-florida-april-2026-market-signal-home-sellers': [
    {
      q: 'Does lower inventory mean every South Florida seller can raise their asking price?',
      a: 'No. While April 2026 MIAMI REALTORS® data showed tighter single-family supply and higher closed sales across Miami-Dade, Broward, and Palm Beach, final price still depends on neighborhood comps, condition, and terms.',
    },
    {
      q: 'Why should sellers review strategy before launching onto the MLS?',
      a: 'The opening launch window sets market perception; pricing calibration, condition preparation, photography, and buyer-agent terms should be aligned before the listing becomes public.',
    },
    {
      q: 'How does MLS and brokerage distribution support a stronger listing launch?',
      a: 'Eligible properties enter the MLS of Miami and South Florida REALTORS® (93,000 members), with syndication across 200+ global portals in 19 languages and 260+ U.S. MLSs via RPR, and a referral network of 437+ international agreements — without guaranteeing a specific price or timeline.',
    },
  ],
  'spain-american-investors-2026': [
    {
      q: 'Was Spain’s proposed 100% tax on non-EU property purchases enacted into law?',
      a: 'No. While a draft bill proposing higher taxation on non-resident, non-EU purchases was announced and submitted to parliament, it had not passed into law as reviewed in 2026; purchase taxes remain governed by regional ITP for resales or VAT plus AJD for new builds.',
    },
    {
      q: 'How does Spanish rental income and capital gains tax affect U.S. investors differently?',
      a: 'Non-EU/EEA non-residents generally face a 24% tax on gross rental income without expense deductions, while capital gains on sale are taxed at 19% under article 25.1.f, and U.S. taxpayers still report worldwide income subject to foreign tax credit rules.',
    },
    {
      q: 'Can buying real estate in Spain still qualify for a Spanish Golden Visa in 2026?',
      a: 'No. Spain abolished its real estate Golden Visa under Organic Law 1/2025, ceasing new applications on April 3, 2025, so acquisitions should be underwritten on fundamentals rather than residency-by-investment.',
    },
  ],
  'weston-4-bedroom-single-family-market-june-2026': [
    {
      q: 'What did the June 2026 MLS snapshot show for 4-bedroom single-family homes in Weston?',
      a: 'Bridge / Miami MLS data from May 3 through June 2, 2026 showed newly listed 4-bedroom active inventory spanning $689,999 to $2,749,000, a median closed sale price of $877,500, 32 median days on market, and 10 pending sales.',
    },
    {
      q: 'Why is there a gap between active asking prices and closed medians in Weston 4-bedroom homes?',
      a: 'Weston buyers remain selective across updated versus original-condition homes and subdivision tiers, rewarding properties priced in line with recent closed $392/sq ft benchmarks rather than ambitious asking anchors.',
    },
    {
      q: 'How should a Weston 4-bedroom homeowner use segment data before listing?',
      a: 'Benchmark against active, pending, and closed 4-bedroom homes in the same community tier and launch with Miami and South Florida REALTORS® MLS distribution to capture qualified family and relocation buyers early.',
    },
  ],
  'weston-downsizing-equity-post-occupancy-homestead-portability': [
    {
      q: 'How does a post-closing occupancy agreement help South Florida downsizers buy cash?',
      a: 'It allows a seller to close, receive net sale proceeds, and remain in the residence temporarily under agreed written terms so they can purchase the replacement home in cash without contingency financing risk.',
    },
    {
      q: 'What is Florida Homestead Portability and why does timing matter?',
      a: 'Portability allows eligible homeowners to transfer accumulated Save Our Homes tax-assessment savings to a new Florida primary residence within statutory timelines, making occupancy dates and January 1 residency status critical to verify with a tax advisor or property appraiser.',
    },
    {
      q: 'Why compare total monthly carrying cost even when buying the next home in cash?',
      a: 'Eliminating a mortgage still leaves property taxes, homeowners insurance, association dues, maintenance, and reserves to budget alongside invested net proceeds.',
    },
  ],
  'weston-homebuyer-purchase-assistance-2026': [
    {
      q: 'What housing assistance programs are listed on the City of Weston resource page?',
      a: 'Depending on current county funding and eligibility, Weston’s page outlines up to $120,000 in Broward County purchase assistance, plus historically described homestead repair/hardening loans up to $60,000 and barrier-free upgrades up to $100,000.',
    },
    {
      q: 'Are the June 30, 2026 Weston home repair and barrier-free pre-application windows still open?',
      a: 'Those listed June 30, 2026 pre-application deadlines have passed; homeowners must contact Broward County at 954-357-4900 to confirm whether a new funding cycle is open before relying on assistance.',
    },
    {
      q: 'Why should Weston owners review existing assistance loans or PACE assessments before selling?',
      a: 'Subordinate assistance loans and PACE property assessments carry payoff, subordination, or transfer obligations that should be reviewed with the title company, lender, and program administrator before setting contract terms.',
    },
  ],
};
