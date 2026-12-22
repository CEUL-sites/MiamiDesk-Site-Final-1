import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { formatPrice } from "../lib/format";
import {
  formatShortDay,
  ownershipDisclosure,
  periodLabel,
  pricePerSqft,
  saleFirm,
  salePrice,
  saleSpecs,
  saleType,
  salesSummary,
  sourceNotice,
  usableSales,
  type ClosedSalesResponse,
  type TickerClosedSale,
  type TickerLang,
} from "./closedSalesTickerModel";

const API = "/.netlify/functions/closed-sales-ticker";
const MIN_CITY_SALES = 3;

/** Cities the closed-sales feed accepts (mirrors CLOSED_TICKER_CITIES server-side). */
export const CLOSED_SALES_CITIES = [
  "Aventura", "Bal Harbour", "Bay Harbor Islands", "Coconut Creek", "Cooper City", "Coral Gables",
  "Coral Springs", "Cutler Bay", "Dania Beach", "Davie", "Deerfield Beach", "Doral",
  "Fort Lauderdale", "Golden Beach", "Hallandale Beach", "Hialeah", "Hollywood", "Homestead",
  "Kendall", "Key Biscayne", "Lauderdale-by-the-Sea", "Lighthouse Point", "Margate", "Miami",
  "Miami Beach", "Miami Gardens", "Miami Lakes", "Miami Shores", "Miramar", "North Bay Village",
  "North Miami", "North Miami Beach", "Oakland Park", "Palmetto Bay", "Parkland", "Pembroke Pines",
  "Pinecrest", "Plantation", "Pompano Beach", "South Miami", "Southwest Ranches", "Sunny Isles Beach",
  "Sunrise", "Surfside", "Tamarac", "Weston", "Wilton Manors",
] as const;

type LoadState = "loading" | "ready" | "unavailable";

function useCitySales(city: string) {
  const [state, setState] = useState<LoadState>("loading");
  const [sales, setSales] = useState<TickerClosedSale[]>([]);
  const [window, setWindow] = useState<ClosedSalesResponse["window"]>(undefined);

  useEffect(() => {
    if (typeof navigator !== "undefined" && navigator.webdriver) {
      setState("unavailable"); // react-snap prerender: never bake MLS data into static HTML
      return;
    }
    let cancelled = false;
    setState("loading");
    fetch(`${API}?period=month&city=${encodeURIComponent(city)}`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<ClosedSalesResponse>;
      })
      .then((json) => {
        if (cancelled) return;
        const usable = usableSales(json, MIN_CITY_SALES);
        setSales(usable);
        setWindow(json.window);
        setState(usable.length ? "ready" : "unavailable");
      })
      .catch(() => { if (!cancelled) setState("unavailable"); });
    return () => { cancelled = true; };
  }, [city]);

  return { state, sales, window };
}

const COPY = {
  en: {
    heading: (place: string, period: string) => `What homes sold for in ${place}, ${period}`,
    intro: "Recorded closings in the MLS, newest first. Each sale is shown as the listing brokerage reported it, with no street address.",
    shown: "Sales shown",
    range: "Price range shown",
    mix: "Mix",
    type: "All types",
    closed: "Closed",
    listing: "Listing",
    sqft: "/sf",
    more: (n: number) => `Show all ${n}`,
    less: "Show fewer",
    ctaTitle: "A closed price is a starting point, not your number.",
    ctaBody: "Carlos compares these closings with your home's condition, view, updates and timing, then gives you a price range and an estimate of what you would keep after costs.",
    cta: "Request a private valuation",
    empty: "Not enough closings recorded yet for this view.",
    loading: "Loading MLS closings",
    courtesy: "Each sale courtesy of its listing brokerage. Information deemed reliable but not guaranteed and should be independently verified.",
    choose: "City",
    typeLabel: "Property type",
  },
  es: {
    heading: (place: string, period: string) => `En cuánto se vendieron las casas en ${place}, ${period}`,
    intro: "Cierres registrados en el MLS, del más reciente al más antiguo. Cada venta se muestra como la reportó su correduría de listado, sin dirección.",
    shown: "Ventas mostradas",
    range: "Rango de precios mostrado",
    mix: "Tipos",
    type: "Todos los tipos",
    closed: "Cerrada",
    listing: "Listado",
    sqft: "/pie²",
    more: (n: number) => `Ver las ${n}`,
    less: "Ver menos",
    ctaTitle: "Un precio de cierre es un punto de partida, no su número.",
    ctaBody: "Carlos compara estos cierres con el estado, la vista, las mejoras y el momento de su propiedad, y le entrega un rango de precio y un estimado de lo que le quedaría después de costos.",
    cta: "Solicitar una valoración privada",
    empty: "Aún no hay suficientes cierres registrados para esta vista.",
    loading: "Cargando cierres del MLS",
    courtesy: "Cada venta, cortesía de su correduría de listado. Información considerada confiable pero no garantizada; verifique de forma independiente.",
    choose: "Ciudad",
    typeLabel: "Tipo de propiedad",
  },
} as const;

function SaleRow({ sale, lang }: { sale: TickerClosedSale; lang: TickerLang }) {
  const t = COPY[lang];
  const ppsf = pricePerSqft(sale);
  const specs = saleSpecs(sale, lang);
  return (
    <li>
      <div>
        <strong>{salePrice(sale)}</strong>
        <small>{t.closed} {formatShortDay(sale.closeDate, lang)}</small>
      </div>
      <span>{[saleType(sale, lang), sale.area].filter(Boolean).join(", ")}</span>
      <span>{[specs, ppsf ? `${formatPrice(ppsf)}${t.sqft}` : ""].filter(Boolean).join(" · ")}</span>
      <small>{t.listing}: {saleFirm(sale)}</small>
    </li>
  );
}

export function CityClosedSalesView({
  sales,
  window,
  place,
  lang = "en",
  ctaHref = "#contact",
  controls,
  loading = false,
}: {
  sales: TickerClosedSale[];
  window: ClosedSalesResponse["window"];
  place: string;
  lang?: TickerLang;
  ctaHref?: string;
  controls?: ReactNode;
  loading?: boolean;
}) {
  const t = COPY[lang];
  const [expanded, setExpanded] = useState(false);
  const period = periodLabel(window, lang);
  const summary = salesSummary(sales);
  const visible = expanded ? sales : sales.slice(0, 9);
  const headingId = `closed-sales-${place.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section className="cs" aria-labelledby={headingId}>
      <h2 id={headingId}>{t.heading(place, period)}</h2>
      <p className="cs-intro">{t.intro}</p>
      {controls}

      {summary ? (
        <div>
          <dl className="cs-summary">
            <div><dt>{t.shown}</dt><dd>{summary.count}</dd></div>
            <div><dt>{t.range}</dt><dd>{formatPrice(summary.low)} – {formatPrice(summary.high)}</dd></div>
            <div>
              <dt>{t.mix}</dt>
              <dd>
                {(Object.entries(summary.byType) as [TickerClosedSale["propertyType"], number][])
                  .map(([type, n]) => `${n} ${saleType({ propertyType: type } as TickerClosedSale, lang)}`)
                  .join(", ")}
              </dd>
            </div>
          </dl>
          <ul className={expanded ? "cs-list" : "cs-list cs-list--short"}>
            {visible.map((sale) => <Fragment key={sale.key}><SaleRow sale={sale} lang={lang} /></Fragment>)}
          </ul>
          {sales.length > 5 && (
            <button type="button" className={sales.length > 9 ? "cs-more" : "cs-more cs-more--phone"} onClick={() => setExpanded((v) => !v)}>{expanded ? t.less : t.more(sales.length)}</button>
          )}
        </div>
      ) : (
        <p className="cs-empty" aria-live="polite">{loading ? t.loading : t.empty}</p>
      )}

      <div className="cs-cta">
        <div><p>{t.ctaTitle}</p><p>{t.ctaBody}</p></div>
        <a href={ctaHref}>{t.cta}</a>
      </div>
      <p className="cs-legal">{ownershipDisclosure(lang)} {sourceNotice(window)} {t.courtesy}</p>
    </section>
  );
}

/**
 * "What homes sold for in <City>" — this month's MLS closings for one city, on
 * the /sell-<city> pages. Renders nothing unless live IDX data loads.
 *  - `city`  Bridge City value (e.g. "Miami" for Brickell and Downtown pages)
 *  - `label` heading place name when it differs (e.g. "the City of Miami")
 */
export function CityClosedSales({
  city,
  label,
  lang = "en",
  ctaHref = "#contact",
}: {
  city: string;
  label?: string;
  lang?: TickerLang;
  ctaHref?: string;
}) {
  const { state, sales, window } = useCitySales(city);
  if (state !== "ready") return null;
  return <CityClosedSalesView sales={sales} window={window} place={label ?? city} lang={lang} ctaHref={ctaHref} />;
}

/** Filterable version (city + property type) for /home-value. */
export function ClosedSalesExplorer({
  initialCity = "Weston",
  lang = "en",
  ctaHref = "#valuation-form",
}: {
  initialCity?: string;
  lang?: TickerLang;
  ctaHref?: string;
}) {
  const t = COPY[lang];
  const [city, setCity] = useState(initialCity);
  const [type, setType] = useState<"" | TickerClosedSale["propertyType"]>("");
  const { state, sales, window } = useCitySales(city);
  const filtered = useMemo(() => (type ? sales.filter((sale) => sale.propertyType === type) : sales), [sales, type]);

  if (typeof navigator !== "undefined" && navigator.webdriver) return null;

  const controls = (
    <div className="cs-controls">
      <label>
        {t.choose}
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          {CLOSED_SALES_CITIES.map((name) => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label>
        {t.typeLabel}
        <select value={type} onChange={(e) => setType(e.target.value as typeof type)}>
          <option value="">{t.type}</option>
          {(["Single-family", "Condo", "Townhouse"] as const).map((value) => (
            <option key={value} value={value}>{saleType({ propertyType: value } as TickerClosedSale, lang)}</option>
          ))}
        </select>
      </label>
    </div>
  );

  if (state === "loading") {
    return <CityClosedSalesView sales={[]} window={undefined} place={city} lang={lang} ctaHref={ctaHref} controls={controls} loading />;
  }
  return (
    <CityClosedSalesView
      sales={state === "ready" ? filtered : []}
      window={window}
      place={city}
      lang={lang}
      ctaHref={ctaHref}
      controls={controls}
    />
  );
}
