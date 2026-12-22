import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import {
  ownershipDisclosure,
  saleFirm,
  saleLabel,
  saleType,
  tickerTitle,
  salePrice,
  saleSpecs,
  formatShortDay,
  sourceNotice,
  tickerDurationSeconds,
  usableSales,
  type ClosedSalesResponse,
  type TickerClosedSale,
  type TickerLang,
  type TickerPeriod,
} from "./closedSalesTickerModel";

const CLOSED_SALES_API = "/.netlify/functions/closed-sales-ticker";

/** Keeps "(305) 555-0100" on one line. */
const keepPhone = (text: string) => text.replace(/\) (?=\d)/g, ")\u00a0").replace(/(\d)-(?=\d)/g, "$1\u2011");

function SaleItem({ sale, hidden, lang }: { sale: TickerClosedSale; hidden?: boolean; lang: TickerLang }) {
  const specs = saleSpecs(sale, lang);
  const es = lang === "es";
  return (
    <li className="closed-sale" aria-label={hidden ? undefined : saleLabel(sale, lang)}>
      <p className="closed-sale-top">
        <strong>{salePrice(sale)}</strong>
        <span>{es ? "Cerrada" : "Closed"} {formatShortDay(sale.closeDate, lang)}</span>
      </p>
      <p><b>{sale.city}</b> · {saleType(sale, lang)}</p>
      {specs && <p>{specs}</p>}
      <p>{es ? "Listado:" : "Listing:"} {keepPhone(saleFirm(sale))}</p>
    </li>
  );
}

export function ClosedSalesTickerView({ sales, period, mode = "week", lang = "en" }: {
  sales: TickerClosedSale[];
  period: ClosedSalesResponse["window"];
  mode?: TickerPeriod;
  lang?: TickerLang;
}) {
  const [paused, setPaused] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const toggle = () => {
    if (paused && viewport.current) viewport.current.scrollLeft = 0; // back to the moving loop after a manual swipe
    setPaused(!paused);
  };
  const es = lang === "es";
  const notice = sourceNotice(period);
  const title = tickerTitle(period, mode, lang);
  const titleId = `closed-sales-ticker-title-${mode}`;
  const style = { "--closed-ticker-duration": `${tickerDurationSeconds(sales.length)}s` } as CSSProperties;

  return (
    <section
      className="closed-ticker relative border-y border-white/10 bg-[#0A1628]"
      aria-labelledby={titleId}
      data-paused={paused ? "true" : "false"}
      style={style}
    >
      <div className="closed-ticker-head">
        <div>
          <h2 id={titleId}>{title}</h2>
          <p>{es ? "Broward y Miami-Dade" : "Broward and Miami-Dade"}</p>
        </div>
        <a href={es ? "/es/informe-de-mercado" : "/market-report"}>
          {es ? "Ver el informe completo" : "See the full report"}
        </a>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          aria-label={es
            ? (paused ? "Reanudar la cinta de ventas cerradas" : "Pausar la cinta de ventas cerradas")
            : (paused ? "Play closed sales ticker" : "Pause closed sales ticker")}
          className="closed-ticker-toggle"
        >
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      </div>
      <div
        ref={viewport}
        className="closed-ticker-viewport"
        role="group"
        aria-label={es ? "Ventas cerradas, desplazable" : "Closed sales, scrollable"}
        tabIndex={0}
      >
        <div className="closed-ticker-track">
          <ul className="flex" aria-label={es ? "Ventas residenciales cerradas" : "Closed residential sales"}>
            {sales.map((sale) => <Fragment key={sale.key}><SaleItem sale={sale} lang={lang} /></Fragment>)}
          </ul>
          <ul className="closed-ticker-dup flex" aria-hidden="true">
            {sales.map((sale) => <Fragment key={`dup-${sale.key}`}><SaleItem sale={sale} lang={lang} hidden /></Fragment>)}
          </ul>
        </div>
      </div>
      <p className="closed-ticker-note">
        {ownershipDisclosure(lang)}{" "}
        {notice} {es
          ? "Cada venta, cortesía de su correduría de listado. Información considerada confiable pero no garantizada."
          : "Each sale courtesy of its listing brokerage. Information deemed reliable but not guaranteed."}
      </p>
    </section>
  );
}

/**
 * Closed sales across Broward and Miami-Dade, live from the MLS IDX feed.
 * `period="week"` is the /home-value band; `period="month"` is "Sold · <Month YYYY>".
 * Renders nothing unless live MLS data loads.
 */
export function ClosedSalesTicker({ period: mode = "week", lang = "en" }: { period?: TickerPeriod; lang?: TickerLang } = {}) {
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [sales, setSales] = useState<TickerClosedSale[]>([]);
  const [period, setPeriod] = useState<ClosedSalesResponse["window"]>(undefined);

  useEffect(() => {
    if (typeof navigator !== "undefined" && navigator.webdriver) {
      setStatus("unavailable"); // react-snap prerender: never bake MLS data into static HTML
      return;
    }
    let cancelled = false;
    fetch(mode === "month" ? `${CLOSED_SALES_API}?period=month` : CLOSED_SALES_API)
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
  }, [mode]);

  if (status === "unavailable") return null;
  if (status === "loading") {
    return <div className="h-[506px] sm:h-[350px] border-y border-white/10 bg-[#0A1628]/60" aria-hidden="true" />;
  }
  return <ClosedSalesTickerView sales={sales} period={period} mode={mode} lang={lang} />;
}
