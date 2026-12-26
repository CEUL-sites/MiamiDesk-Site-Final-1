import { Fragment, useEffect, useMemo, useState } from "react";
import { formatNumber, formatPrice } from "../lib/format";
import { TAX_LABEL, TAX_NOTE, taxAmount } from "../lib/propertyTax";
import { CLOSED_SALES_CITIES } from "./CityClosedSales";
import { formatLongDay, sourceNotice, type TickerLang } from "./closedSalesTickerModel";
import { TaxLine } from "./listings/TaxLine";
import { pinPrice } from "./listings/propertySearchModel";
import {
  HOME_TYPES, PUBLISHED_COUNTIES, PUBLISHED_TYPES, dotLanes, pricePosition, priceTicks, publishedFigures, reportRows, typeName,
  type MarketReportResponse, type PublishedCounty, type PublishedType, type ReportRow, type ReportStatus,
} from "./marketReportModel";

const TEXT = {
  en: {
    title: "What sold, and what is under contract.",
    lead: "Closed and pending homes across Miami-Dade and Broward. Every record names the brokerage that listed it.",
    published: "Published county figures", county: "County", type: "Home type",
    types: { "Single Family Homes": "Single-family homes", "Condos & Townhouses": "Condos and townhouses" },
    median: "Median sale price", sales: "Closed sales", supply: "Months of supply", source: "Source: Miami and South Florida REALTORS®,",
    records: "Homes in the MLS", status: "Status", closed: "Closed", pending: "Pending", city: "City", all: "Miami-Dade and Broward",
    loading: "Loading MLS records", empty: "There are not enough records to show for this view. Try another city.", error: "MLS records are not available right now.", retry: "Try again",
    shown: (n: number) => `${n} ${n === 1 ? "home" : "homes"} shown`, range: "from", rangeTo: "to",
    chartClosed: "Closed price of each home shown, by home type", chartPending: "Asking price of each home shown, by home type",
    pick: "Point to or tap a dot to see the home. Every home is also in the table.",
    home: "Home", closedPrice: "Closed price", asking: "Asking price", closedOn: "Closed", contractOn: "Under contract", listed: "Listed by", unknown: "Not supplied",
    pendingNote: "Pending homes show the asking price only. The contract price is not public until closing. As of",
    disclosure: "Shown as market information. Inclusion does not mean Carlos Uzcategui or United Realty Group listed or sold the property.",
    reliable: "Information is deemed reliable but not guaranteed.",
    next: "How does your home compare?", nextBody: "Carlos can review the sales closest to yours, your home's condition and your likely costs with you.",
    cta: "Compare my home with these sales", href: "/home-value",
  },
  es: {
    title: "Lo que se vendió y lo que está bajo contrato.",
    lead: "Propiedades cerradas y bajo contrato en Miami-Dade y Broward. Cada registro indica la correduría que la listó.",
    published: "Cifras publicadas por condado", county: "Condado", type: "Tipo de propiedad",
    types: { "Single Family Homes": "Casas unifamiliares", "Condos & Townhouses": "Condominios y townhouses" },
    median: "Precio mediano de venta", sales: "Ventas cerradas", supply: "Meses de inventario", source: "Fuente: Miami and South Florida REALTORS®,",
    records: "Propiedades en el MLS", status: "Estado", closed: "Cerradas", pending: "Bajo contrato", city: "Ciudad", all: "Miami-Dade y Broward",
    loading: "Cargando registros del MLS", empty: "No hay suficientes registros para esta vista. Pruebe otra ciudad.", error: "Los registros del MLS no están disponibles en este momento.", retry: "Intentar de nuevo",
    shown: (n: number) => `${n} ${n === 1 ? "propiedad mostrada" : "propiedades mostradas"}`, range: "desde", rangeTo: "hasta",
    chartClosed: "Precio de cierre de cada propiedad mostrada, por tipo", chartPending: "Precio de lista de cada propiedad mostrada, por tipo",
    pick: "Señale o toque un punto para ver la propiedad. Todas están también en la tabla.",
    home: "Propiedad", closedPrice: "Precio de cierre", asking: "Precio de lista", closedOn: "Cierre", contractOn: "Bajo contrato", listed: "Listada por", unknown: "No indicado",
    pendingNote: "Las propiedades bajo contrato muestran solo el precio de lista. El precio del contrato no es público hasta el cierre. Al",
    disclosure: "Mostradas como información de mercado. Su inclusión no significa que Carlos Uzcategui o United Realty Group hayan listado o vendido la propiedad.",
    reliable: "Información considerada confiable pero no garantizada.",
    next: "¿Cómo se compara su casa?", nextBody: "Carlos puede revisar con usted las ventas más parecidas, el estado de su casa y sus costos probables.",
    cta: "Comparar mi casa con estas ventas", href: "/es/vender#informe",
  },
};

function PublishedFigures({ lang }: { lang: TickerLang }) {
  const t = TEXT[lang];
  const [county, setCounty] = useState<PublishedCounty>("Miami-Dade");
  const [type, setType] = useState<PublishedType>("Single Family Homes");
  const figures = publishedFigures(county, type);
  return (
    <section className="mr-published" aria-labelledby="mr-published">
      <div className="mr-row">
        <h2 id="mr-published">{t.published}</h2>
        <div className="mr-controls">
          <label><span>{t.county}</span>
            <select value={county} onChange={(event) => setCounty(event.target.value as PublishedCounty)}>
              {PUBLISHED_COUNTIES.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label><span>{t.type}</span>
            <select value={type} onChange={(event) => setType(event.target.value as PublishedType)}>
              {PUBLISHED_TYPES.map((name) => <option key={name} value={name}>{t.types[name]}</option>)}
            </select>
          </label>
        </div>
      </div>
      {figures && (
        <>
          <dl className="mr-tiles" aria-live="polite">
            <div><dt>{t.median}</dt><dd>{formatPrice(figures.medianPrice)}</dd></div>
            <div><dt>{t.sales}</dt><dd>{formatNumber(figures.closedSales)}</dd></div>
            <div><dt>{t.supply}</dt><dd>{figures.monthsSupply}</dd></div>
          </dl>
          <p className="mr-small"><a href={figures.source} target="_blank" rel="noopener noreferrer">{t.source} {figures.period}</a></p>
        </>
      )}
    </section>
  );
}

/** Dots on a log price axis, one row per home type. The table below carries the same records for keyboard and screen reader users. */
export function PriceDots({ rows, status, lang }: { rows: ReportRow[]; status: ReportStatus; lang: TickerLang }) {
  const t = TEXT[lang];
  const [picked, setPicked] = useState<string | null>(null);
  const ticks = priceTicks(rows.map((row) => row.price));
  const home = rows.find((row) => row.key === picked);
  return (
    <figure className="mr-chart">
      <figcaption>{status === "closed" ? t.chartClosed : t.chartPending}</figcaption>
      <div aria-hidden="true">
        {HOME_TYPES.map((type) => {
          const group = rows.filter((row) => row.type === type);
          if (group.length === 0) return null;
          const positions = group.map((row) => pricePosition(row.price, ticks));
          const lanes = dotLanes(positions);
          return (
            <div className="mr-lane" key={type}>
              <span>{typeName(type, lang)}</span>
              <div>
                {ticks.map((tick) => <i key={tick} style={{ left: `${pricePosition(tick, ticks)}%` }} />)}
                {group.map((row, index) => {
                  const lane = lanes[index];
                  const offset = Math.ceil(lane / 2) * (lane % 2 ? -11 : 11);
                  return (
                    <b
                      key={row.key}
                      className={row.key === picked ? "is-on" : undefined}
                      style={{ left: `${positions[index]}%`, top: `calc(50% + ${offset}px)` }}
                      onPointerEnter={() => setPicked(row.key)}
                      onClick={() => setPicked(row.key)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
        <div className="mr-axis"><span /><div>{ticks.map((tick) => <em key={tick} style={{ left: `${pricePosition(tick, ticks)}%` }}>{pinPrice(tick)}</em>)}</div></div>
        <p className="mr-picked">
          {home ? <><strong>{formatPrice(home.price)}</strong> {[typeName(home.type, lang), home.area, home.city, home.specs].filter(Boolean).join(", ")}. {home.tax?.annual ? `${TAX_LABEL[lang]}: ${taxAmount(home.tax, lang)}. ` : ""}{t.listed} {home.listedBy}</> : t.pick}
        </p>
      </div>
    </figure>
  );
}

export function ReportTable({ rows, status, lang }: { rows: ReportRow[]; status: ReportStatus; lang: TickerLang }) {
  const t = TEXT[lang];
  const price = status === "closed" ? t.closedPrice : t.asking;
  const date = status === "closed" ? t.closedOn : t.contractOn;
  return (
    <table className="mr-table">
      <thead><tr><th scope="col">{t.home}</th><th scope="col">{price}</th><th scope="col">{date}</th><th scope="col">{t.listed}</th></tr></thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key}>
            <td><strong>{row.area ? `${row.area}, ${row.city}` : row.city}</strong><br />{[typeName(row.type, lang), row.specs].filter(Boolean).join(", ")}</td>
            <td data-label={price}>{formatPrice(row.price)}<TaxLine tax={row.tax} lang={lang} /></td>
            <td data-label={date}>{row.date || t.unknown}</td>
            <td data-label={t.listed}>{row.listedBy}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function MarketReport({ lang = "en" }: { lang?: TickerLang }) {
  const t = TEXT[lang];
  const [status, setStatus] = useState<ReportStatus>("closed");
  const [city, setCity] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [report, setReport] = useState<MarketReportResponse>({});

  useEffect(() => {
    if (navigator.webdriver) return; // react-snap prerender: never bake MLS data into static HTML
    const abort = new AbortController();
    setState("loading");
    const query = new URLSearchParams({ status, ...(city && { city }) });
    fetch(`/.netlify/functions/market-report?${query}`, { signal: abort.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<MarketReportResponse>;
      })
      .then((json) => { setReport(json); setState("ready"); })
      .catch(() => { if (!abort.signal.aborted) setState("error"); });
    return () => abort.abort();
  }, [status, city, attempt]);

  // The payload names its own status, so a switch never relabels the previous records.
  const rows = useMemo(() => (state === "ready" && report.status === status ? reportRows(report, status, lang) : []), [report, state, status, lang]);
  const prices = rows.map((row) => row.price);

  return (
    <div className="mr">
      <header className="mr-head"><div><h1>{t.title}</h1><p>{t.lead}</p></div></header>
      <div className="mr-body">
        <PublishedFigures lang={lang} />
        <section aria-labelledby="mr-records">
          <div className="mr-row">
            <h2 id="mr-records">{t.records}</h2>
            <div className="mr-controls">
              <div className="mr-switch" role="group" aria-label={t.status}>
                {(["closed", "pending"] as const).map((name) => (
                  <button key={name} type="button" aria-pressed={status === name} onClick={() => setStatus(name)}>{t[name]}</button>
                ))}
              </div>
              <label><span>{t.city}</span>
                <select value={city} onChange={(event) => setCity(event.target.value)}>
                  <option value="">{t.all}</option>
                  {CLOSED_SALES_CITIES.map((name) => <option key={name}>{name}</option>)}
                </select>
              </label>
            </div>
          </div>
          <p className="mr-status" aria-live="polite">
            {state === "loading" ? t.loading : state === "error" ? t.error : rows.length === 0 ? t.empty
              : `${t.shown(rows.length)}, ${t.range} ${formatPrice(Math.min(...prices))} ${t.rangeTo} ${formatPrice(Math.max(...prices))}`}
          </p>
          {state === "error" && <button type="button" className="mr-button" onClick={() => setAttempt((n) => n + 1)}>{t.retry}</button>}
          {rows.length > 0 && (
            <>
              <Fragment key={`${status}-${city}`}><PriceDots rows={rows} status={status} lang={lang} /></Fragment>
              <ReportTable rows={rows} status={status} lang={lang} />
              {status === "pending" && <p className="mr-small">{t.pendingNote} {formatLongDay(report.window?.to ?? "")}. {TAX_NOTE[lang]}</p>}
              <p className="mr-small">{t.disclosure} {sourceNotice(report.window)} {t.reliable}</p>
            </>
          )}
        </section>
        <section className="mr-next">
          <div><h2>{t.next}</h2><p>{t.nextBody}</p></div>
          <a className="mr-button" href={t.href}>{t.cta}</a>
        </section>
      </div>
    </div>
  );
}
