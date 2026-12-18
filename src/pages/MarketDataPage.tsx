import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight, BadgeCheck, ChevronDown, ChevronUp, ExternalLink, MessageSquare } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SellerCtaBand } from "../components/SellerCtaBand";
import { MobileStickyCTA } from "../components/MobileStickyCTA";
import { JsonLd } from "../components/SEO/JsonLd";
import { FaqAccordion } from "../components/FaqAccordion";
import { BuyerCorridorTiles } from "../components/BuyerCorridorTiles";
import { ASSOCIATION_STATS, URG_CITIES } from "../constants";
import stats from "../data/marketStats.json";
import "../components/market-data-extras.css";

// ── Types ──────────────────────────────────────────────────────────────────
interface MarketRecord {
  area: string;
  county: string;
  reportType: string;
  period: string;
  medianPrice: number | null;
  avgPrice: number | null;
  closedSales: number | null;
  pendingSales: number | null;
  newListings: number | null;
  activeInventory: number | null;
  monthsSupply: number | null;
  medianDaysOnMarket: number | null;
  listToSaleRatio: number | null;
  yoyMedianPriceChange: number | null;
  yoyClosedSalesChange: number | null;
  flagged: boolean;
  flagNote: string | null;
}

// ── Helpers ────────────────────────────────────────────────────────────────
const WHATSAPP_URL =
  "https://wa.me/19548656622?text=I%20would%20like%20to%20schedule%20a%20property%20valuation%20based%20on%20my%20city%27s%20current%20market.";

function formatPrice(val: number | null): string {
  if (val === null) return "—";
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(val % 1_000_000 === 0 ? 0 : 2)}M`;
  return `$${(val / 1000).toFixed(0)}K`;
}

function formatPct(val: number | null): string {
  if (val === null) return "—";
  const sign = val >= 0 ? "+" : "";
  return `${sign}${(val * 100).toFixed(1)}%`;
}

function marketCondition(supply: number | null): {
  label: string;
  color: string;
  bg: string;
} {
  if (supply === null) return { label: "—", color: "text-gray-500", bg: "bg-gray-100" };
  // MIAMI REALTORS® classification used in its monthly releases: under 6 months
  // of supply is a seller's market, 6 to 9 months balanced, over 9 a buyer's market.
  if (supply < 6) return { label: "Seller's Market", color: "text-emerald-700", bg: "bg-emerald-50" };
  if (supply <= 9) return { label: "Balanced", color: "text-amber-700", bg: "bg-amber-50" };
  return { label: "Buyer's Market", color: "text-blue-700", bg: "bg-blue-50" };
}

function yoyBadge(val: number | null) {
  if (val === null) return null;
  const positive = val >= 0;
  return {
    text: formatPct(val),
    cls: positive
      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
      : "bg-red-50 text-red-700 border border-red-200",
  };
}

function countyNarrative(county: string, sfh: MarketRecord | undefined, condo: MarketRecord | undefined): string {
  const parts: string[] = [];

  if (sfh && sfh.monthsSupply !== null) {
    const cond = sfh.monthsSupply < 6 ? "a seller's market" : sfh.monthsSupply <= 9 ? "a balanced market" : "a buyer's market";
    const price = sfh.medianPrice !== null ? ` at a median of ${formatPrice(sfh.medianPrice)}` : "";
    parts.push(
      `Single-family homes in ${county} County are in ${cond}${price}, with ${sfh.monthsSupply} months of supply and a median ${sfh.medianDaysOnMarket}-day time to contract.`
    );
  }

  if (condo && condo.monthsSupply !== null) {
    const cond = condo.monthsSupply < 6 ? "a seller's market" : condo.monthsSupply <= 9 ? "a balanced market" : "a buyer's market";
    const price = condo.medianPrice !== null ? ` at a median of ${formatPrice(condo.medianPrice)}` : "";
    parts.push(
      `The condo and townhouse segment shows ${condo.monthsSupply} months of supply — ${cond} conditions${price}.`
    );
  }

  return parts.join(" ");
}

// ── County Summary Card ────────────────────────────────────────────────────
function CountyCard({ county }: { county: string }) {
  const countyRecords = (stats.countyRecords as MarketRecord[]).filter((r) => r.county === county);
  const sfh = countyRecords.find((r) => r.reportType === "Single Family Homes");
  const condo = countyRecords.find((r) => r.reportType === "Condos & Townhouses");
  const narrative = countyNarrative(county, sfh, condo);
  const sfhCond = marketCondition(sfh?.monthsSupply ?? null);
  const condoCond = marketCondition(condo?.monthsSupply ?? null);
  const sfhBadge = yoyBadge(sfh?.yoyMedianPriceChange ?? null);
  const condoBadge = yoyBadge(condo?.yoyMedianPriceChange ?? null);

  return (
    <div className="bg-white border border-hairline rounded-xl p-6 flex flex-col gap-5">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink mb-1">{county} County</p>
        <h3 className="font-serif text-xl text-ink-primary">{county} County — {sfh?.period ?? condo?.period ?? stats.metadata.period}</h3>
      </div>

      {/* SFH row */}
      <div className="space-y-1">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gray-600">Single Family</p>
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-2xl font-semibold text-ink-primary">{formatPrice(sfh?.medianPrice ?? null)}</span>
          {sfhBadge && (
            <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${sfhBadge.cls}`}>{sfhBadge.text} YoY</span>
          )}
          <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${sfhCond.bg} ${sfhCond.color}`}>
            {sfhCond.label}
          </span>
        </div>
        <p className="text-sm text-gray-500">
          {sfh?.monthsSupply ?? "—"} mo. supply · {sfh?.closedSales?.toLocaleString() ?? "—"} closed sales ·{" "}
          {sfh?.medianDaysOnMarket ?? "—"} days to contract
        </p>
      </div>

      {/* Condo row */}
      <div className="space-y-1">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gray-600">Condo &amp; Townhouse</p>
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-2xl font-semibold text-ink-primary">{formatPrice(condo?.medianPrice ?? null)}</span>
          {condoBadge && (
            <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${condoBadge.cls}`}>{condoBadge.text} YoY</span>
          )}
          <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${condoCond.bg} ${condoCond.color}`}>
            {condoCond.label}
          </span>
        </div>
        <p className="text-sm text-gray-500">
          {condo?.monthsSupply ?? "—"} mo. supply · {condo?.closedSales?.toLocaleString() ?? "—"} closed sales ·{" "}
          {condo?.medianDaysOnMarket ?? "—"} days to contract
        </p>
      </div>

      {/* Narrative */}
      {narrative && <p className="text-sm text-gray-600 leading-relaxed border-t border-hairline pt-4">{narrative}</p>}
    </div>
  );
}


// ── County Tabs ────────────────────────────────────────────────────────────
// One county at a time: its figures, what sets it apart, and its seller guides.
// The county character, highlights and guide links moved here from the retired
// /markets page (Dec 2026). Inactive panels stay in the DOM with `hidden`, so
// the prerendered HTML and crawlers still carry all three counties.
const COUNTY_PROFILES = [
  {
    county: "Miami-Dade",
    tagline: "Urban core, international gateway, waterfront condominiums and single-family estates.",
    highlights: [
      "Condominium underwriting: reserve studies, milestone inspections and floor height",
      "Single-family corridors (Coral Gables, Pinecrest, Doral): school districts and lot scale",
      "High cooperation velocity across 93,000 association members",
    ],
    links: [
      { label: "Coral Gables", href: "/sell-coral-gables" },
      { label: "Brickell", href: "/sell-brickell" },
      { label: "Doral", href: "/sell-doral" },
      { label: "Aventura", href: "/sell-aventura" },
      { label: "Miami", href: "/sell-miami" },
      { label: "Kendall", href: "/sell-kendall" },
    ],
    region: "Miami-Dade County",
  },
  {
    county: "Broward",
    tagline: "Gated family communities, homestead portability and deepwater yachting estates.",
    highlights: [
      "Master-planned communities (Weston, Plantation) for relocating families and executives",
      "Homestead portability and post-occupancy options for move-up sellers",
      "Deepwater dockage, ocean access and roof and seawall insurability in Fort Lauderdale",
    ],
    links: [
      { label: "Weston", href: "/sell-weston" },
      { label: "Fort Lauderdale", href: "/sell-fort-lauderdale" },
      { label: "Plantation", href: "/sell-plantation" },
      { label: "Coral Springs", href: "/sell-coral-springs" },
      { label: "Pembroke Pines", href: "/sell-pembroke-pines" },
      { label: "Hallandale Beach", href: "/sell-hallandale-beach" },
    ],
    region: "Broward County",
  },
  {
    county: "Palm Beach",
    tagline: "Northeast wealth migration, private golf-club communities and coastal luxury.",
    highlights: [
      "Northeast and West Coast tax-migration demand across Boca Raton and Delray Beach",
      "Club equity rules, HOA capital contributions and impact-glass underwriting",
      "Tri-county MLS exposure connecting Broward and Miami-Dade buyer agents",
    ],
    links: [
      { label: "Boca Raton guide", href: "/journal/selling-boca-raton-home-2026" },
      { label: "Net proceeds guide", href: "/journal/seller-closing-costs-south-florida-2026" },
      { label: "Palm Beach valuation", href: "/home-value" },
    ],
    region: "Palm Beach County",
  },
] as const;

function CountyTabs() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label="South Florida counties" className="grid grid-cols-3 gap-2 sm:gap-3">
        {COUNTY_PROFILES.map((p, i) => {
          const selected = active === i;
          return (
            <button
              key={p.county}
              id={`county-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`county-panel-${i}`}
              onClick={() => setActive(i)}
              className={`rounded-xl border px-3 py-3 text-center font-serif text-sm transition-all sm:text-lg ${
                selected
                  ? "border-gold bg-navy-deep text-white shadow-md"
                  : "border-hairline bg-white text-ink-primary hover:border-gold/60"
              }`}
            >
              {p.county}
            </button>
          );
        })}
      </div>

      {COUNTY_PROFILES.map((p, i) => {
        const cities = URG_CITIES.filter((c) => c.region === p.region).map((c) => c.city);
        return (
          <div
            key={p.county}
            id={`county-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`county-tab-${i}`}
            hidden={active !== i}
            className="md-content-in mt-4 grid gap-4 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <CountyCard county={p.county} />
            </div>
            <div className="rounded-xl border border-hairline bg-white p-6 lg:col-span-5">
              <p className="text-sm leading-relaxed text-ink-primary">{p.tagline}</p>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Seller guides</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-ivory px-3 py-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-primary transition-colors hover:border-gold hover:text-gold-ink"
                  >
                    {l.label}
                    <ArrowRight className="h-3 w-3 text-gold" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <details className="mt-4 border-t border-hairline pt-3">
                <summary className="cursor-pointer font-mono text-xs uppercase tracking-[0.12em] text-gray-600 hover:text-gold-ink">
                  What buyers here look at
                </summary>
                <ul className="mt-3 space-y-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </details>
              {cities.length > 0 && (
                <details className="mt-3 border-t border-hairline pt-3">
                  <summary className="cursor-pointer font-mono text-xs uppercase tracking-[0.12em] text-gray-600 hover:text-gold-ink">
                    Cities served ({cities.length})
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">{cities.join(" · ")}</p>
                </details>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── FAQ ────────────────────────────────────────────────────────────────────
// Moved from the retired /markets page (Dec 2026). Questions only on first
// paint; each answer opens on tap. The same array feeds the FAQPage schema.
const MARKET_FAQS = [
  {
    q: "Which counties does Carlos Uzcategui serve in South Florida?",
    a: `Miami-Dade, Broward and Palm Beach, under Florida License SL705771 with United Realty Group and the ${ASSOCIATION_STATS.associationName} listing-distribution network.`,
  },
  {
    q: "Does Carlos sell real estate in Spain?",
    a: "Carlos is licensed only in Florida (SL705771). For Spanish owners he acts as the Florida-licensed principal of record for Miami MLS exposure, while affiliated local Spanish agencies handle buyer qualification, showings and local negotiation.",
  },
  {
    q: "Which South Florida cities does United Realty Group cover?",
    a: `${URG_CITIES.length} cities across three counties, including Miami, Coral Gables, Aventura, Miami Beach and Doral in Miami-Dade; Weston, Plantation, Fort Lauderdale, Coral Springs and Pembroke Pines in Broward; and Boca Raton, Delray Beach and West Palm Beach in Palm Beach.`,
  },
  {
    q: "What is United Realty Group's South Florida footprint?",
    a: `United Realty Group has ${ASSOCIATION_STATS.urgAgents} agents and a ${ASSOCIATION_STATS.urgOfficeNetwork}. Carlos works from the Weston office.`,
  },
  {
    q: "How does the Miami MLS reach international buyers?",
    a: `${ASSOCIATION_STATS.associationName} has ${ASSOCIATION_STATS.memberCount.toLocaleString("en-US")} members. Eligible listings can reach ${ASSOCIATION_STATS.globalWebsites}+ global portals in ${ASSOCIATION_STATS.languages} languages, ${ASSOCIATION_STATS.usMls}+ U.S. MLSs via RPR, ${ASSOCIATION_STATS.internationalAgreements}+ international agreements and ${ASSOCIATION_STATS.mlsDataExchanges} MLS data exchanges. Any activation is subject to brokerage, platform, MLS and compliance requirements.`,
  },
] as const;

// ── City Table ─────────────────────────────────────────────────────────────
type SortKey = "area" | "medianPrice" | "monthsSupply" | "medianDaysOnMarket" | "yoyMedianPriceChange";

function CityTable() {
  const [countyFilter, setCountyFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<SortKey>("medianPrice");
  const [sortAsc, setSortAsc] = useState(false);
  const [showFlagged, setShowFlagged] = useState(false);

  const rows = useMemo(() => {
    let data = (stats.cityRecords as MarketRecord[]).filter((r) => !r.flagged || showFlagged);
    if (countyFilter !== "All") data = data.filter((r) => r.county === countyFilter);
    if (typeFilter !== "All") data = data.filter((r) => r.reportType === typeFilter);
    data = [...data].sort((a, b) => {
      const av = a[sortKey] ?? (sortAsc ? Infinity : -Infinity);
      const bv = b[sortKey] ?? (sortAsc ? Infinity : -Infinity);
      if (typeof av === "string" && typeof bv === "string") {
        return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortAsc ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
    return data;
  }, [countyFilter, typeFilter, sortKey, sortAsc, showFlagged]);

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(key === "area"); }
  }

  function SortIcon({ k }: { k: SortKey }) {
    if (sortKey !== k) return <span className="text-gray-300">↕</span>;
    return sortAsc ? <ChevronUp className="inline w-3 h-3" /> : <ChevronDown className="inline w-3 h-3" />;
  }

  const thCls = "text-left text-xs font-mono uppercase tracking-[0.12em] text-gray-600 py-2 pr-4 cursor-pointer select-none whitespace-nowrap hover:text-gold transition-colors";

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <select
          value={countyFilter}
          onChange={(e) => setCountyFilter(e.target.value)}
          className="text-sm border border-hairline rounded-lg px-3 py-2 bg-white text-ink-primary focus:outline-none focus:border-gold"
        >
          <option value="All">All Counties</option>
          <option value="Miami-Dade">Miami-Dade</option>
          <option value="Broward">Broward</option>
          <option value="Palm Beach">Palm Beach</option>
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="text-sm border border-hairline rounded-lg px-3 py-2 bg-white text-ink-primary focus:outline-none focus:border-gold"
        >
          <option value="All">All Property Types</option>
          <option value="Single Family Homes">Single Family Homes</option>
          <option value="Condos & Townhouses">Condos &amp; Townhouses</option>
        </select>

        <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
          <input
            type="checkbox"
            checked={showFlagged}
            onChange={(e) => setShowFlagged(e.target.checked)}
            className="rounded border-gray-300 text-gold focus:ring-gold"
          />
          Include thin-market areas
        </label>

        <span className="ml-auto text-xs font-mono text-gray-600">{rows.length} areas</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-hairline">
        <table className="min-w-full text-sm">
          <thead className="bg-ivory border-b border-hairline">
            <tr>
              <th className={thCls} onClick={() => handleSort("area")}>
                Area <SortIcon k="area" />
              </th>
              <th className={`${thCls} text-right`} onClick={() => handleSort("medianPrice")}>
                Median Price <SortIcon k="medianPrice" />
              </th>
              <th className={`${thCls} text-right`} onClick={() => handleSort("monthsSupply")}>
                Mo. Supply <SortIcon k="monthsSupply" />
              </th>
              <th className={`${thCls} text-right`} onClick={() => handleSort("yoyMedianPriceChange")}>
                YoY Price <SortIcon k="yoyMedianPriceChange" />
              </th>
              <th className={thCls}>Conditions</th>
              <th className={`${thCls} hidden md:table-cell`}>Type</th>
              <th className={`${thCls} hidden lg:table-cell`}>County</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline bg-white">
            {rows.map((r, i) => {
              const cond = marketCondition(r.monthsSupply);
              const badge = yoyBadge(r.yoyMedianPriceChange);
              return (
                <tr key={i} className="hover:bg-ivory/60 transition-colors">
                  <td className="py-3 pr-4 font-medium text-ink-primary whitespace-nowrap">
                    {r.area}
                    <span className="mt-1 block font-mono text-xs font-normal text-gray-500">{r.period}</span>
                    {r.flagged && (
                      <span className="ml-1 text-xs font-mono text-amber-500 align-super">*</span>
                    )}
                  </td>
                  <td className="py-3 pr-4 text-right font-mono tabular-nums text-ink-primary">
                    {formatPrice(r.medianPrice)}
                  </td>
                  <td className="py-3 pr-4 text-right font-mono tabular-nums text-ink-primary">
                    {r.monthsSupply ?? "—"}
                  </td>
                  <td className="py-3 pr-4 text-right">
                    {badge ? (
                      <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${badge.cls}`}>{badge.text}</span>
                    ) : (
                      <span className="text-gray-300 font-mono text-xs">—</span>
                    )}
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${cond.bg} ${cond.color}`}>
                      {cond.label}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-xs text-gray-600 hidden md:table-cell whitespace-nowrap">
                    {r.reportType === "Single Family Homes" ? "SFH" : "Condo/TH"}
                  </td>
                  <td className="py-3 pr-4 text-xs text-gray-600 hidden lg:table-cell">{r.county}</td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-gray-400 text-sm">
                  No records match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showFlagged && (
        <p className="text-xs text-amber-600 leading-relaxed">
          * Areas marked with an asterisk have thin transaction volume. Medians in these markets can shift
          significantly from period to period based on a small number of sales and should be interpreted as
          directional only.
        </p>
      )}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────
export default function MarketDataPage() {
  const sfhMedianMD = (stats.countyRecords as MarketRecord[]).find(
    (r) => r.county === "Miami-Dade" && r.reportType === "Single Family Homes"
  )?.medianPrice ?? null;
  const sfhMedianBroward = (stats.countyRecords as MarketRecord[]).find(
    (r) => r.county === "Broward" && r.reportType === "Single Family Homes"
  )?.medianPrice ?? null;
  const sfhMedianPB = (stats.countyRecords as MarketRecord[]).find(
    (r) => r.county === "Palm Beach" && r.reportType === "Single Family Homes"
  )?.medianPrice ?? null;

  // Kept under ~160 characters so it is not truncated in search results, while
  // still carrying the source attribution the compliance checklist requires.
  const metaDesc = `South Florida market data, November 2026. Miami-Dade single-family median ${formatPrice(sfhMedianMD)}, Broward ${formatPrice(sfhMedianBroward)}, Palm Beach ${formatPrice(sfhMedianPB)}. Source: Miami Realtors Association.`;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "South Florida Real Estate Market Statistics — November 2026 counties and Q3 2026 cities",
    description: metaDesc,
    url: "https://homesprofessional.com/market-data",
    creator: {
      "@type": "Organization",
      name: "Miami and South Florida REALTORS®",
      url: "https://www.miamirealtors.com",
    },
    temporalCoverage: "2026-04-01/2026-10-31",
    spatialCoverage: {
      "@type": "Place",
      name: "South Florida (Miami-Dade, Broward, Palm Beach Counties)",
    },
    license: "https://www.miamirealtors.com",
    variableMeasured: [
      "Median Sale Price",
      "Months Supply of Inventory",
      "Median Days on Market",
      "Year-Over-Year Price Change",
      "Closed Sales",
    ],
  };

  return (
    <>
      <Helmet>
        <title>South Florida Real Estate Market Data | November 2026</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href="https://homesprofessional.com/market-data" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://homesprofessional.com/market-data" />
        <meta property="og:title" content="South Florida Real Estate Market Data | November 2026" />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>
      <JsonLd id="market-data-dataset" data={schemaData} />
      <JsonLd
        id="market-data-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: MARKET_FAQS.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />

      <Navbar />

      <main id="main-content">
      {/* Hero */}
      <section className="bg-navy-deep pt-28 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
            MIAMI REALTORS® · November 2026 counties · Q3 2026 cities
          </p>
          <h1 className="font-serif text-3xl md:text-5xl text-white leading-tight">
            What the South Florida Market<br className="hidden md:block" /> Is Doing Right Now
          </h1>
          <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Official closed-sale and inventory data for Miami-Dade, Broward and Palm Beach.
            County figures cover November 2026; city figures cover Q3 2026. Each city row shows its report period.
          </p>
          <div className="pt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-navy-deep font-semibold text-sm px-6 py-3 rounded-full hover:bg-gold/90 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Schedule a property valuation based on your city's current market
            </a>
          </div>
        </div>
      </section>

      {/* County Summary Cards */}
      <section className="bg-ivory py-14 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">County Overview</p>
            <h2 className="font-serif text-2xl md:text-3xl text-ink-primary">Three-County Snapshot — November 2026</h2>
            <p className="text-sm text-gray-500 max-w-xl mx-auto">
              Pick a county. Monthly figures from Miami Realtors Association. Months supply below 6 = seller's market, 6–9 = balanced, above 9 = buyer's market, as MIAMI REALTORS® classifies it.
            </p>
          </div>
          <CountyTabs />
        </div>
      </section>

      {/* City / Area Table */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">City-Level Data</p>
            <h2 className="font-serif text-2xl md:text-3xl text-ink-primary">Market Conditions by City</h2>
            <p className="text-sm text-gray-500 max-w-2xl">
              Municipal and city-level breakdowns from Miami Realtors Association and Florida Realtors reports. Thin-volume
              markets are hidden by default.
            </p>
          </div>
          <CityTable />
        </div>
      </section>

      <BuyerCorridorTiles />

      {/* FAQ: questions only, each answer opens on tap */}
      <section className="bg-white py-12 md:py-16 px-4" aria-labelledby="market-faq-heading">
        <div className="max-w-3xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Questions</p>
          <h2 id="market-faq-heading" className="mt-2 mb-6 font-serif text-2xl md:text-3xl text-ink-primary">
            Markets and coverage
          </h2>
          <FaqAccordion faqs={MARKET_FAQS} tone="light" defaultOpen={-1} />
        </div>
      </section>

      {/* CTA block */}
      <section className="bg-navy-deep py-16 px-4">
        <div className="max-w-2xl mx-auto text-center space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Talk to Carlos</p>
          <h2 className="font-serif text-2xl md:text-3xl text-white">
            What do these numbers mean for your property?
          </h2>
          <p className="text-white/70 text-base leading-relaxed">
            Market data shows the range — a pricing analysis calibrated to your specific address, condition, and
            competition is what moves homes. Carlos Uzcategui, REALTOR® and Florida real estate licensee SL705771, has been
            serving South Florida sellers since 2001.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-navy-deep font-semibold text-sm px-8 py-3 rounded-full hover:bg-gold/90 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Schedule a property valuation based on your city's current market
          </a>
        </div>
      </section>

      {/* Source Attribution */}
      <section className="bg-ivory py-8 px-4 border-t border-hairline">
        <div className="max-w-6xl mx-auto space-y-3">
          <p className="text-xs text-gray-500 leading-relaxed">
            <span className="font-semibold">Data source:</span> Miami and South Florida REALTORS® Monthly Market
            Statistics Reports, November 2026, and Florida REALTORS® Local Residential Market Metrics city reports.
            County-level figures reflect November 2026 monthly data; city-level figures reflect Q3 2026 closed sales and each row shows its actual report period.
            Days on market at the county level reflects median time from listing to contract. Months supply
            and median price data are provided directly as published; no estimates or interpolations have been made.{" "}
            <a
              href="https://www.miamirealtors.com/2026/12/16/south-florida-housing-market-outpaces-nation-as-luxury-sales-soar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-ink hover:underline inline-flex items-center gap-0.5"
            >
              View source reports
              <ExternalLink className="w-3 h-3 inline ml-0.5" />
            </a>
          </p>
          <p className="text-xs text-gray-600">
            Carlos Uzcategui, REALTOR® · Florida License SL705771 · United Realty Group · Equal Housing Opportunity
          </p>
        </div>
      </section>
      </main>

      <SellerCtaBand />
        <Footer />
      <MobileStickyCTA />
    </>
  );
}
