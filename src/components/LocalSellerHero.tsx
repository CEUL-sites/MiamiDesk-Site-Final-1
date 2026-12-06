import type { ReactNode } from "react";
import { ArrowDown, Clock3, House } from "lucide-react";
import { CONTACT } from "../constants";
import { CITY_MARKET_STATS, segmentPeriod } from "../data/cityMarketStats";

const reportLinks = {
  Doral: "https://www.miamirealtors.com/bskpdf/city-miami-dade-county-single-family-homes-2026-q3-local-residential-market-metrics#page=1",
  "Pembroke Pines": "https://www.miamirealtors.com/bskpdf/city-broward-county-single-family-homes-2026-q3-local-residential-market-metrics/#page=1",
} as const;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });

export function LocalSellerHero({ city, report, children }: {
  city: keyof typeof reportLinks;
  report?: { href: string; label: string };
  children: ReactNode;
}) {
  const market = CITY_MARKET_STATS[city];
  const stats = market.singleFamily;
  const period = segmentPeriod(market.county, "singleFamily");
  return (
    <section aria-labelledby="local-seller-title" className="bg-navy-deep px-5 pb-10 pt-[120px] text-white sm:px-8 lg:pb-16 lg:pt-[136px]">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-16">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold">For {city} homeowners</p>
          <h1 id="local-seller-title" className="mt-3 max-w-[16ch] text-balance font-serif text-[clamp(2.35rem,6vw,4.7rem)] leading-[1.03]">
            What could your {city} home <em className="text-gold">sell for?</em>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
            Get a local price range, an estimate of what you’d keep, and a plan for when to sell.
          </p>
          <div className="mt-5 max-w-xl rounded-lg border border-white/15 bg-[#132839] p-4 sm:p-5">{children}</div>
          <div className="mt-5 flex items-center gap-3">
            <img src={CONTACT.headshotSmall} width="52" height="52" alt="" className="h-[52px] w-[52px] shrink-0 rounded-full object-cover" />
            <p className="text-sm leading-snug text-white/80">
              <strong className="block text-white">Carlos Uzcategui</strong>
              Affiliated with United Realty Group · FL SL705771
            </p>
          </div>
        </div>
        {stats && (
          <aside className="min-w-0 rounded-xl border border-gold/35 bg-ivory p-5 text-navy-deep sm:p-7" aria-label={city + " single-family market snapshot"}>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.13em] text-gold-ink">{period} · Single-family homes</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight">{city} at a glance</h2>
            <dl className="mt-5 grid gap-2 min-[350px]:grid-cols-2">
              <div className="min-w-0 rounded-lg bg-white p-3 sm:p-4">
                <dt className="flex items-center gap-1.5 text-xs font-semibold"><House size={16} className="shrink-0 text-gold-ink" aria-hidden="true" /> Median sale price</dt>
                <dd className="mt-2 break-words font-serif text-[clamp(1.45rem,4vw,2.1rem)] leading-none">{usd.format(stats.medianSalePrice)}</dd>
              </div>
              <div className="min-w-0 rounded-lg bg-white p-3 sm:p-4">
                <dt className="flex items-center gap-1.5 text-xs font-semibold"><Clock3 size={16} className="shrink-0 text-gold-ink" aria-hidden="true" /> Median time to contract</dt>
                <dd className="mt-2 font-serif text-[clamp(1.45rem,4vw,2.1rem)] leading-none">{stats.medianDaysToContract} days</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-snug text-navy/85">City benchmarks, not a valuation or a promise of how quickly your home will sell.</p>
            <a href={reportLinks[city]} className="mt-2 inline-flex min-h-11 items-center text-xs font-semibold text-navy-deep underline underline-offset-4">Source: MIAMI REALTORS® city report</a>
            {report && (
              <a href={report.href} className="flex min-h-11 w-fit items-center gap-2 font-semibold text-navy-deep underline underline-offset-4">
                {report.label} <ArrowDown size={16} aria-hidden="true" />
              </a>
            )}
          </aside>
        )}
      </div>
    </section>
  );
}
