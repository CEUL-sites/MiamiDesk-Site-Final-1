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
    kicker: (period: string) => `MLS closed sales · ${period}`,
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
    choose: "City",
    typeLabel: "Property type",
  },
  es: {
    kicker: (period: string) => `Ventas cerradas en el MLS · ${period}`,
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
    choose: "Ciudad",
    typeLabel: "Tipo de propiedad",
  },
} as const;

function SaleRow({ sale, lang }: { sale: TickerClosedSale; lang: TickerLang }) {
  const t = COPY[lang];
  const ppsf = pricePerSqft(sale);
  const specs = saleSpecs(sale, lang);
  return (
    <li className="flex flex-col gap-2 border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-serif text-xl text-gold">{salePrice(sale)}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
          {t.closed} {formatShortDay(sale.closeDate, lang)}
        </span>
      </div>
      <p className="font-sans text-sm text-white">
        {saleType(sale, lang)}
        {sale.area ? <span className="text-white/70"> · {sale.area}</span> : null}
      </p>
      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/65">
        {[specs, ppsf ? `${formatPrice(ppsf)}${t.sqft}` : ""].filter(Boolean).join(" · ")}
      </p>
      <p className="mt-auto border-t border-white/10 pt-2 font-sans text-sm text-white/85">
        {t.listing}: {saleFirm(sale)}
      </p>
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
    <section className="bg-navy-deep py-16 md:py-20" aria-labelledby={headingId}>
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.kicker(period)}</p>
        <h2 id={headingId} className="mt-3 font-serif text-3xl leading-tight text-white md:text-4xl">
          {t.heading(place, period)}
        </h2>
        <p className="mt-3 max-w-3xl font-sans text-sm leading-relaxed text-white/70">{t.intro}</p>

        {controls}

        {summary ? (
          <>
            <dl className="mt-8 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
              <div className="bg-navy-deep p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">{t.shown}</dt>
                <dd className="mt-1 font-serif text-2xl text-white">{summary.count}</dd>
              </div>
              <div className="bg-navy-deep p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">{t.range}</dt>
                <dd className="mt-1 font-serif text-2xl text-white">
                  {formatPrice(summary.low)} – {formatPrice(summary.high)}
                </dd>
              </div>
              <div className="bg-navy-deep p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">{t.mix}</dt>
                <dd className="mt-1 font-sans text-sm text-white/85">
                  {(Object.entries(summary.byType) as [TickerClosedSale["propertyType"], number][])
                    .map(([type, n]) => `${n} ${saleType({ propertyType: type } as TickerClosedSale, lang)}`)
                    .join(" · ")}
                </dd>
              </div>
            </dl>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((sale) => <Fragment key={sale.key}><SaleRow sale={sale} lang={lang} /></Fragment>)}
            </ul>
            {sales.length > 9 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-5 border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-gold hover:text-gold"
              >
                {expanded ? t.less : t.more(sales.length)}
              </button>
            )}
          </>
        ) : (
          <p className="mt-8 border border-white/10 p-6 font-sans text-sm text-white/65" aria-live="polite">
            {loading ? (lang === "es" ? "Cargando cierres del MLS…" : "Loading MLS closings…") : t.empty}
          </p>
        )}

        <div className="mt-10 flex flex-col gap-5 border border-gold/30 bg-white/[0.04] p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-2xl">
            <p className="font-serif text-xl text-white">{t.ctaTitle}</p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-white/70">{t.ctaBody}</p>
          </div>
          <a
            href={ctaHref}
            className="inline-flex shrink-0 items-center justify-center bg-gold px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-navy transition-opacity hover:opacity-90"
          >
            {t.cta}
          </a>
        </div>

        <p className="mt-6 font-sans text-[13px] leading-relaxed text-white/75">
          <span className="text-white/70">{ownershipDisclosure(lang)}</span> {sourceNotice(window)}{" "}
          {lang === "es"
            ? "Cada venta, cortesía de su correduría de listado. Información considerada confiable pero no garantizada; verifique de forma independiente."
            : "Each sale courtesy of its listing brokerage. Information deemed reliable but not guaranteed and should be independently verified."}
        </p>
      </div>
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

  const select = "mt-1 w-full border border-white/20 bg-navy px-3 py-2.5 font-sans text-sm text-white focus:border-gold focus:outline-none";
  const controls = (
    <div className="mt-6 grid max-w-xl gap-4 sm:grid-cols-2">
      <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
        {t.choose}
        <select className={select} value={city} onChange={(e) => setCity(e.target.value)}>
          {CLOSED_SALES_CITIES.map((name) => <option key={name} value={name}>{name}</option>)}
        </select>
      </label>
      <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
        {t.typeLabel}
        <select className={select} value={type} onChange={(e) => setType(e.target.value as typeof type)}>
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
