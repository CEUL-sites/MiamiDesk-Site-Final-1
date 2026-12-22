import { useState } from "react";
import { formatPrice } from "../lib/format";
import figures from "../data/figures.json";
import { HouseBotHero } from "./housebot/HouseBotHero";
import { HomeFlagshipFilm } from "./HomeFlagshipFilm";
import { HOME_COPY, type HomeLang } from "./homeHeroCopy";
import { deedTax, type DeedCounty } from "./saleNumbersModel";
import "./homepage-seller-hero.css";
import "./home-hero.css";

/** "9 of 10": why the sale plan starts with buyers' agents. */
export function HomeWhyAgents({ lang = "en", plan }: { lang?: HomeLang; plan?: string }) {
  const { why } = HOME_COPY[lang];
  return (
    <section className="hh-why" aria-labelledby="home-why-agents">
      <div className="hh-why-main">
        <figure>
          <img src="/images/home-urg-headquarters.webp" alt={why.photo} width={1400} height={788} loading="lazy" decoding="async" />
          <figcaption>{why.photo}</figcaption>
        </figure>
        <div className="hh-why-copy">
          <p className="hh-figure">{why.figure}</p>
          <h2 id="home-why-agents">{why.title}</h2>
          <p>{why.body}</p>
          <p>{plan ?? why.plan}</p>
          <p className="hh-source">{why.source}</p>
        </div>
      </div>
      <div className="hh-standing">
        <h3>{why.standingTitle}</h3>
        <ul>{why.standing.map((item) => <li key={item.value}><strong>{item.value}</strong><span>{item.label}</span></li>)}</ul>
        <p className="hh-source">{why.standingSource}</p>
      </div>
      <div className="hh-why-more">
        <div>
          <h3>{why.credentialsTitle}</h3>
          <ul className="hh-creds">
            {why.credentials.map((item) => (
              <li key={item.short}><strong>{item.about}</strong><span lang="en">{item.name} ({item.short})</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{why.officesTitle}</h3>
          <ul className="hh-offices">
            {why.offices.map((city) => (
              <li key={city}>
                <img src={`/images/home-urg-${city.toLowerCase().replace(" ", "-")}.webp`} alt="" width={640} height={440} loading="lazy" decoding="async" />
                <span>{city}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const REACH_LAYERS = [
  { value: figures.members.value, label: "Association members" },
  { value: figures.usMls.value, label: "U.S. MLSs in the RPR data exchange" },
  { value: figures.globalWebsites.value, label: `Global portals · ${figures.languages.value} languages` },
  { value: figures.internationalAgreements.value, label: "International agreements" },
];

/** The 40-second film beside the sourced network figures (English homepage). */
export function HomeNetwork() {
  return (
    <section className="hh-network" aria-labelledby="hero-reach-heading">
      <div className="hh-two">
        <HomeFlagshipFilm />
        <div className="hp-seller-reach">
          <h2 id="hero-reach-heading" className="hp-seller-reach-title">How listing distribution works</h2>
          <p className="hp-seller-reach-intro">Cooperating agents can discover eligible listings in the MLS of Miami and South Florida REALTORS® and share them with buyers.</p>
          <ul aria-label="Miami and South Florida REALTORS® network figures">
            {REACH_LAYERS.map((layer) => (
              <li key={layer.label}><strong>{layer.value}</strong><span>{layer.label}</span></li>
            ))}
          </ul>
          <p className="hp-seller-reach-note">
            Distribution is subject to property eligibility, MLS rules and partner participation. Not all properties
            appear on all websites and apps, and participating sites may change.
          </p>
          <p className="hp-seller-reach-source">
            Sources: Miami and South Florida REALTORS® (members, post-merger May 11, 2026); Realtors Property Resource
            (RPR) National MLS data exchange; MIAMI REALTORS® International Referral Network and MIAMI REALTORS®
            syndication (global portals, languages); MIAMI REALTORS® Global Council (international agreements).
          </p>
          <details>
            <summary>Ask the Miami Desk AI assistant</summary>
            <HouseBotHero variant="home" />
          </details>
        </div>
      </div>
    </section>
  );
}

const NUMBERS = {
  en: {
    title: "See the numbers before you share your phone.",
    body: "Move the price and change the county. Your own review replaces this example with your address, sales near you and your mortgage payoff.",
    link: "Open the full net proceeds calculator",
    href: "/home-value#net-calculator",
    slider: "Example sale price",
    county: "County",
    price: "Sale price",
    tax: "Florida deed tax",
    total: "Before fees, title and payoff",
    note: "Illustrative estimate for a single-family home. Rates: Florida Department of Revenue, documentary stamp tax. Brokerage fees are negotiable and not set by law.",
  },
  es: {
    title: "Vea los números antes de dar su teléfono.",
    body: "Mueva el precio y cambie el condado. Su revisión reemplaza este ejemplo con su dirección, ventas cercanas y el saldo de su hipoteca.",
    link: "Pedir mi informe de valor",
    href: "/es/vender#informe",
    slider: "Precio de venta de ejemplo",
    county: "Condado",
    price: "Precio de venta",
    tax: "Impuesto de escritura de Florida",
    total: "Antes de honorarios, título e hipoteca",
    note: "Estimación ilustrativa para una casa unifamiliar. Tarifas: Florida Department of Revenue, documentary stamp tax. Los honorarios de corretaje son negociables y no los fija la ley.",
  },
};

/** A small, honest example of seller costs. Nothing is collected. */
export function HomeSaleNumbers({ lang = "en" }: { lang?: HomeLang }) {
  const t = NUMBERS[lang];
  const [price, setPrice] = useState(1_220_000);
  const [county, setCounty] = useState<DeedCounty>("Broward");
  const tax = deedTax(price, county);
  return (
    <section className="hh-band" aria-labelledby="home-numbers">
      <div className="hh-two">
        <div>
          <h2 id="home-numbers">{t.title}</h2>
          <p>{t.body}</p>
          <a className="hh-link" href={t.href}>{t.link}</a>
        </div>
        <div className="hh-sheet">
          <label htmlFor="home-example-price">{t.slider}</label>
          <input
            id="home-example-price" type="range" min="400000" max="4000000" step="20000" value={price}
            aria-valuetext={formatPrice(price)} onChange={(event) => setPrice(Number(event.target.value))}
          />
          <div className="hh-county" role="group" aria-label={t.county}>
            {(["Broward", "Miami-Dade"] as const).map((name) => (
              <button key={name} type="button" aria-pressed={county === name} onClick={() => setCounty(name)}>{name}</button>
            ))}
          </div>
          <dl aria-live="polite">
            <div><dt>{t.price}</dt><dd>{formatPrice(price)}</dd></div>
            <div><dt>{t.tax}, {county}</dt><dd>-{formatPrice(tax)}</dd></div>
            <div><dt>{t.total}</dt><dd>{formatPrice(price - tax)}</dd></div>
          </dl>
          <p className="hh-source">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
