import "./service-pages.css";
import "./trust-pages.css";
import { useMemo, useState, type KeyboardEvent } from "react";
import {
  CARE_NOTE, CITY_GUIDES, CITY_MONTHS, CITY_PERIOD, CITY_RECORDS, COUNTIES, COUNTY_PERIOD, PROPERTY_TYPES,
  cityName, countyRecord, dollars, marketCondition, needsCare, supplyMeaning, typeLabel, yearChange,
  type MarketRecord, type PropertyType,
} from "./marketDataModel";

function Figures({ record }: { record: MarketRecord | undefined }) {
  return (
    <>
      <strong className="mk-price">{dollars(record?.medianPrice)}</strong>
      <span className="mk-label">Median sale price</span>
      <dl>
        <div><dt>Price against a year ago</dt><dd>{yearChange(record?.yoyMedianPriceChange)}</dd></div>
        <div><dt>Months of homes for sale</dt><dd>{record?.monthsSupply ?? "Not published"}</dd></div>
        <div><dt>Median days to a contract</dt><dd>{record?.medianDaysOnMarket ?? "Not published"}</dd></div>
        <div><dt>Market</dt><dd>{marketCondition(record?.monthsSupply)}</dd></div>
      </dl>
      <p className="mk-meaning">{supplyMeaning(record?.monthsSupply)}</p>
    </>
  );
}

/** Three counties side by side, one property type at a time. Both types stay in the page for search engines. */
export function CountyFigures() {
  const [type, setType] = useState<PropertyType>("Single Family Homes");
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = PROPERTY_TYPES.findIndex((item) => item.value !== type);
    setType(PROPERTY_TYPES[next].value);
    document.getElementById(`type-tab-${next}`)?.focus();
  };
  return (
    <section id="counties" className="mk" aria-labelledby="counties-title">
      <h2 id="counties-title" className="sv-title">The three counties, {COUNTY_PERIOD}</h2>
      <div className="mk-tabs" role="tablist" aria-label="Property type" onKeyDown={onKeyDown}>
        {PROPERTY_TYPES.map((item, index) => (
          <button
            key={item.value} id={`type-tab-${index}`} type="button" role="tab" aria-selected={type === item.value}
            aria-controls={`type-panel-${index}`} tabIndex={type === item.value ? 0 : -1} onClick={() => setType(item.value)}
          >{item.label}</button>
        ))}
      </div>
      {PROPERTY_TYPES.map((item, index) => (
        <div key={item.value} id={`type-panel-${index}`} role="tabpanel" aria-labelledby={`type-tab-${index}`} hidden={type !== item.value}>
          <div className="mk-counties">
            {COUNTIES.map((county) => (
              <div key={county}><h3>{county} County</h3><Figures record={countyRecord(county, item.value)} /></div>
            ))}
          </div>
        </div>
      ))}
      <p className="sv-source">
        Source: Miami and South Florida REALTORS®, county reports for {COUNTY_PERIOD}. It calls under 6 months of homes
        for sale a seller’s market, 6 to 9 months balanced, and over 9 a buyer’s market.
      </p>
    </section>
  );
}

const CITY_OPTIONS = COUNTIES.map((county) => ({
  county,
  areas: [...new Set(CITY_RECORDS.filter((r) => r.county === county).map((r) => r.area))].sort((a, b) => a.localeCompare(b)),
}));

/** Pick a city: its homes and its condos, then the step to a price for one address. */
export function CityFinder() {
  const [choice, setChoice] = useState("Broward|Weston");
  const [county, area] = choice.split("|");
  const records = PROPERTY_TYPES.flatMap(({ value }) => CITY_RECORDS.filter((r) => r.county === county && r.area === area && r.reportType === value));
  const guide = CITY_GUIDES[area];
  return (
    <section id="find-city" className="mk mk--ivory" aria-labelledby="find-city-title">
      <div className="mk-find">
        <div>
          <h2 id="find-city-title" className="sv-title">How is your city doing?</h2>
          <p className="sv-lead">Choose your city to see what homes sold for between {CITY_MONTHS}.</p>
          <div style={{ marginTop: 22 }}>
            <label htmlFor="city-choice">City or area</label>
            <select id="city-choice" value={choice} onChange={(event) => setChoice(event.target.value)}>
              {CITY_OPTIONS.map((group) => (
                <optgroup key={group.county} label={`${group.county} County`}>
                  {group.areas.map((name) => <option key={name} value={`${group.county}|${name}`}>{cityName(name)}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          <a className="hh-button" href="#contact" data-sticky-cta-guard>Get a price range for my home</a>
          {guide && <p className="mk-guides"><a className="sv-link" href={guide}>Selling in {cityName(area)}</a></p>}
        </div>
        <div className="mk-result" aria-live="polite">
          {records.map((record) => (
            <div key={record.reportType}>
              <h3>{cityName(area)}, {typeLabel(record.reportType).toLowerCase()}</h3>
              <Figures record={record} />
              {needsCare(record) && <p className="sv-source">{CARE_NOTE}</p>}
            </div>
          ))}
        </div>
      </div>
      <CityTable />
      <p className="sv-source">
        Source: Florida REALTORS® and Miami and South Florida REALTORS®, Local Residential Market Metrics, city reports for {CITY_PERIOD}.
      </p>
    </section>
  );
}

type SortKey = "area" | "medianPrice" | "yoyMedianPriceChange" | "monthsSupply" | "medianDaysOnMarket";
const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "medianPrice", label: "Median price" },
  { key: "yoyMedianPriceChange", label: "Against a year ago" },
  { key: "monthsSupply", label: "Months of homes for sale" },
  { key: "medianDaysOnMarket", label: "Days to contract" },
];

function CityTable() {
  const [county, setCounty] = useState("All");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState<{ key: SortKey; ascending: boolean }>({ key: "area", ascending: true });

  const rows = useMemo(() => CITY_RECORDS
    .filter((r) => (county === "All" || r.county === county) && (type === "All" || r.reportType === type))
    .sort((a, b) => {
      const order = sort.key === "area"
        ? cityName(a.area).localeCompare(cityName(b.area)) || b.reportType.localeCompare(a.reportType)
        : (a[sort.key] ?? 0) - (b[sort.key] ?? 0);
      return sort.ascending ? order : -order;
    }), [county, type, sort]);

  const header = (key: SortKey, label: string) => {
    const active = sort.key === key;
    return (
      <th key={key} scope="col" aria-sort={active ? (sort.ascending ? "ascending" : "descending") : undefined}>
        <button type="button" onClick={() => setSort({ key, ascending: active ? !sort.ascending : key === "area" })}>
          {label}<span aria-hidden="true">{active ? (sort.ascending ? "↑" : "↓") : "↕"}</span>
        </button>
      </th>
    );
  };

  return (
    <details className="mk-table">
      <summary>Compare all cities</summary>
      <div className="mk-filters">
        <div>
          <label htmlFor="table-county">County</label>
          <select id="table-county" value={county} onChange={(event) => setCounty(event.target.value)}>
            <option value="All">All three counties</option>
            {COUNTIES.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="table-type">Property type</label>
          <select id="table-type" value={type} onChange={(event) => setType(event.target.value)}>
            <option value="All">All types</option>
            {PROPERTY_TYPES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </div>
        <p role="status">{rows.length} results</p>
      </div>
      <div className="mk-scroll" tabIndex={0} role="region" aria-label="Figures by city">
        <table>
          <thead><tr>{header("area", "City")}<th scope="col">Type</th>{COLUMNS.map((column) => header(column.key, column.label))}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.county}-${r.area}-${r.reportType}`}>
                <th scope="row">{CITY_GUIDES[r.area] ? <a href={CITY_GUIDES[r.area]}>{cityName(r.area)}</a> : cityName(r.area)}{needsCare(r) && " *"}<span className="mk-row-type">{typeLabel(r.reportType)}</span></th>
                <td>{typeLabel(r.reportType)}</td>
                <td>{dollars(r.medianPrice)}</td>
                <td>{yearChange(r.yoyMedianPriceChange)}</td>
                <td>{r.monthsSupply ?? "Not published"}</td>
                <td>{r.medianDaysOnMarket ?? "Not published"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sv-source">* {CARE_NOTE}</p>
    </details>
  );
}
