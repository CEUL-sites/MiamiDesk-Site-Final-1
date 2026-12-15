import { Fragment, useEffect, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { IDX_DISCLAIMER } from "../lib/listings";
import {
  saleLabel,
  salePrice,
  saleSpecs,
  formatShortDay,
  sourceNotice,
  tickerDurationSeconds,
  usableSales,
  type ClosedSalesResponse,
  type TickerClosedSale,
} from "./closedSalesTickerModel";

const CLOSED_SALES_API = "/.netlify/functions/closed-sales-ticker";

function SaleItem({ sale, hidden }: { sale: TickerClosedSale; hidden?: boolean }) {
  const specs = saleSpecs(sale);
  return (
    <li
      className="flex shrink-0 items-center gap-3 whitespace-nowrap border-r border-white/10 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/75 sm:text-xs"
      aria-label={hidden ? undefined : saleLabel(sale)}
    >
      <span className="font-semibold text-white">{sale.city}</span>
      <span className="text-white/55">{sale.propertyType}</span>
      {specs && <span>{specs}</span>}
      <span className="font-serif text-sm normal-case tracking-normal text-gold sm:text-base">{salePrice(sale)}</span>
      <span className="text-white/55">Closed {formatShortDay(sale.closeDate)}</span>
      <span className="normal-case tracking-normal text-white/50">Listing: {sale.listOffice}</span>
    </li>
  );
}

export function ClosedSalesTickerView({ sales, period }: {
  sales: TickerClosedSale[];
  period: ClosedSalesResponse["window"];
}) {
  const [paused, setPaused] = useState(false);
  const notice = sourceNotice(period);
  const style = { "--closed-ticker-duration": `${tickerDurationSeconds(sales.length)}s` } as CSSProperties;

  return (
    <section
      className="closed-ticker relative border-y border-white/10 bg-[#0A1628]/85"
      aria-labelledby="closed-sales-ticker-title"
      data-paused={paused ? "true" : "false"}
      style={style}
    >
      <div className="flex items-stretch">
        <div className="flex shrink-0 items-center gap-3 border-r border-gold/30 bg-[#060D18] px-4 sm:px-5">
          <h2 id="closed-sales-ticker-title" className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-gold sm:text-[11px]">
            <span className="hidden sm:inline">Closed This Week · </span>Broward &amp; Miami-Dade
          </h2>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            aria-label={paused ? "Play closed sales ticker" : "Pause closed sales ticker"}
            className="closed-ticker-toggle flex h-8 w-8 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
          </button>
        </div>
        <div className="closed-ticker-viewport marquee-container min-w-0 flex-1">
          <div className="closed-ticker-track">
            <ul className="flex" aria-label="Closed residential sales">
              {sales.map((sale) => <Fragment key={sale.key}><SaleItem sale={sale} /></Fragment>)}
            </ul>
            <ul className="closed-ticker-dup flex" aria-hidden="true">
              {sales.map((sale) => <Fragment key={`dup-${sale.key}`}><SaleItem sale={sale} hidden /></Fragment>)}
            </ul>
          </div>
        </div>
      </div>
      <p className="border-t border-white/5 px-4 py-1.5 font-mono text-[10px] leading-relaxed text-white/50 sm:px-5">
        {notice} Each sale is shown courtesy of its listing brokerage. {IDX_DISCLAIMER}
      </p>
    </section>
  );
}

/** Week's closed sales across Broward and Miami-Dade. Renders nothing unless live MLS data loads. */
export function ClosedSalesTicker() {
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [sales, setSales] = useState<TickerClosedSale[]>([]);
  const [period, setPeriod] = useState<ClosedSalesResponse["window"]>(undefined);

  useEffect(() => {
    if (typeof navigator !== "undefined" && navigator.webdriver) {
      setStatus("unavailable"); // react-snap prerender: never bake MLS data into static HTML
      return;
    }
    let cancelled = false;
    fetch(CLOSED_SALES_API)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<ClosedSalesResponse>;
      })
      .then((json) => {
        if (cancelled) return;
        const usable = usableSales(json);
        if (usable.length === 0) {
          setStatus("unavailable");
          return;
        }
        setSales(usable);
        setPeriod(json.window);
        setStatus("ready");
      })
      .catch(() => { if (!cancelled) setStatus("unavailable"); });
    return () => { cancelled = true; };
  }, []);

  if (status === "unavailable") return null;
  if (status === "loading") {
    return <div className="h-[74px] border-y border-white/10 bg-[#0A1628]/60" aria-hidden="true" />;
  }
  return <ClosedSalesTickerView sales={sales} period={period} />;
}
