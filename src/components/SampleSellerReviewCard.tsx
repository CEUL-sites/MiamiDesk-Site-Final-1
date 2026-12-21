import { ArrowRight } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import "./sample-seller-review.css";

type Lang = "en" | "es";
type TabId = "price" | "net" | "timing";
type CountyId = "broward" | "dade";

const COPY = {
  en: {
    eyebrow: "What you receive before any listing agreement",
    badge: "Illustrative Sample",
    title: "Private Seller Review · Weston 33327",
    subtitle: "Prepared personally by Carlos Uzcategui · Delivered in English or Spanish",
    tablistLabel: "Sample seller review sections",
    tabs: [
      { id: "price" as const, label: "01 · Price Band" },
      { id: "net" as const, label: "02 · Net Proceeds" },
      { id: "timing" as const, label: "03 · Move Timing" },
    ],
    price: {
      rangeLabel: "Comparable Sale Range",
      rangeValue: "$1.18M–$1.26M",
      rangeSub: "Based on 4 closed sales · 90 days",
      compLabel: "Active Competition",
      compValue: "3 Homes",
      compSub: "Median 41 days on market",
      rows: [
        {
          title: "Savanna · 4 Bed / 3 Bath · Pool",
          meta: "Closed 18 days ago · Updated roof (2022)",
          price: "$1,245,000",
          accent: false,
        },
        {
          title: "Savanna · 4 Bed / 3 Bath · Lake",
          meta: "Closed 44 days ago · Original kitchen",
          price: "$1,185,000",
          accent: false,
        },
        {
          title: "Your Adjustment Factors",
          meta: "Roof age, flood disclosure, HOA reserves",
          price: "Reviewed live",
          accent: true,
        },
      ],
    },
    net: {
      countyLabel: "County doc stamps:",
      counties: {
        broward: {
          label: "Broward ($0.70)",
          docLine: "FL Doc Stamps (Broward $0.70/$100)",
          docVal: "-$8,540",
          netVal: "$684,200",
        },
        dade: {
          label: "Miami-Dade ($0.60)",
          docLine: "FL Doc Stamps (Miami-Dade $0.60/$100)",
          docVal: "-$7,320",
          netVal: "$685,420",
        },
      },
      saleLabel: "Illustrative Sale Price",
      saleVal: "$1,220,000",
      titleLabel: "Title, Settlement & HOA Estoppel (Est.)",
      titleVal: "-$7,260",
      payoffLabel: "Sample Mortgage Payoff",
      payoffVal: "-$460,000",
      feeLabel: "Negotiable Brokerage Fee (Sample Input)",
      feeVal: "-$60,000",
      netTotalLabel: "Estimated Seller Net at Closing",
    },
    timing: [
      {
        title: "Option A · Sell First with Post-Closing Occupancy",
        body: "Close on your sale and remain in the home for an agreed written period (subject to buyer consent) so you buy your next residence as a non-contingent buyer and move once.",
      },
      {
        title: "Option B · Save Our Homes Portability Window",
        body: "Coordinate closing dates and Homestead assessment portability across Broward, Miami-Dade, or Palm Beach before locking in your listing launch date.",
      },
    ],
    cta: "Request This Review for My Address",
    disclaimer:
      "Illustrative sample only. Real estate commissions are fully negotiable and not set by law. No sale price, timeline, or occupancy agreement is guaranteed.",
  },
  es: {
    eyebrow: "Lo que recibe antes de cualquier encargo de venta",
    badge: "Ejemplo ilustrativo",
    title: "Revisión Privada de Venta · Weston 33327",
    subtitle: "Preparada por Carlos Uzcategui · Entrega en español o inglés",
    tablistLabel: "Secciones del ejemplo de revisión",
    tabs: [
      { id: "price" as const, label: "01 · Precio" },
      { id: "net" as const, label: "02 · Neto" },
      { id: "timing" as const, label: "03 · Mudanza" },
    ],
    price: {
      rangeLabel: "Rango de Ventas Comparables",
      rangeValue: "$1.18M–$1.26M",
      rangeSub: "Basado en 4 cierres · últimos 90 días",
      compLabel: "Competencia Activa",
      compValue: "3 Casas",
      compSub: "Mediana de 41 días en mercado",
      rows: [
        {
          title: "Savanna · 4 Hab / 3 Baños · Piscina",
          meta: "Cerrada hace 18 días · Techo actualizado (2022)",
          price: "$1,245,000",
          accent: false,
        },
        {
          title: "Savanna · 4 Hab / 3 Baños · Lago",
          meta: "Cerrada hace 44 días · Cocina original",
          price: "$1,185,000",
          accent: false,
        },
        {
          title: "Factores de Ajuste de su Casa",
          meta: "Edad del techo, divulgación de inundación, reservas HOA",
          price: "En revisión",
          accent: true,
        },
      ],
    },
    net: {
      countyLabel: "Timbre del condado:",
      counties: {
        broward: {
          label: "Broward ($0.70)",
          docLine: "Timbre FL (Broward $0.70/$100)",
          docVal: "-$8,540",
          netVal: "$684,200",
        },
        dade: {
          label: "Miami-Dade ($0.60)",
          docLine: "Timbre FL (Miami-Dade $0.60/$100)",
          docVal: "-$7,320",
          netVal: "$685,420",
        },
      },
      saleLabel: "Precio Ilustrativo de Venta",
      saleVal: "$1,220,000",
      titleLabel: "Título, Cierre y Estoppel HOA (Est.)",
      titleVal: "-$7,260",
      payoffLabel: "Saldo Hipotecario de Ejemplo",
      payoffVal: "-$460,000",
      feeLabel: "Honorarios Negociables (Entrada de Ejemplo)",
      feeVal: "-$60,000",
      netTotalLabel: "Neto Estimado para el Vendedor al Cierre",
    },
    timing: [
      {
        title: "Opción A · Vender Primero con Ocupación Post-Cierre",
        body: "Cierre la venta y permanezca en la vivienda por un plazo acordado por escrito (sujeto a aprobación del comprador) para comprar sin contingencia y mudarse una sola vez.",
      },
      {
        title: "Opción B · Ventana de Portabilidad Save Our Homes",
        body: "Coordine fechas de cierre y portabilidad fiscal de Homestead en Broward, Miami-Dade o Palm Beach antes de fijar la fecha de salida al mercado.",
      },
    ],
    cta: "Solicitar esta revisión para mi propiedad",
    disclaimer:
      "Ejemplo ilustrativo únicamente. Los honorarios inmobiliarios son totalmente negociables y no están fijados por ley. No se garantiza precio de venta, plazo ni acuerdo de ocupación.",
  },
} as const;

export function SampleSellerReviewCard({
  lang = "en",
  ctaHref = "#list-here",
  onRequestReview,
}: {
  lang?: Lang;
  ctaHref?: string;
  onRequestReview?: () => void;
}) {
  const [activeTab, setActiveTab] = useState<TabId>("price");
  const [county, setCounty] = useState<CountyId>("broward");
  const t = COPY[lang];
  const countyMath = t.net.counties[county];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex = (index + (event.key === "ArrowRight" ? 1 : t.tabs.length - 1)) % t.tabs.length;
    const nextTab = t.tabs[nextIndex];
    setActiveTab(nextTab.id);
    document.getElementById(`ssr-tab-${lang}-${nextTab.id}`)?.focus();
  }

  return (
    <aside
      className="ssr-card"
      data-sticky-cta-guard
      aria-label={t.title}
    >
      <div className="ssr-head">
        <div className="ssr-head-top">
          <span className="ssr-eyebrow">{t.eyebrow}</span>
          <span className="ssr-badge">{t.badge}</span>
        </div>
        <h2 className="ssr-title">{t.title}</h2>
        <p className="ssr-subtitle">{t.subtitle}</p>
      </div>

      <div className="ssr-tabs" role="tablist" aria-label={t.tablistLabel}>
        {t.tabs.map((tab, idx) => (
          <button
            key={tab.id}
            id={`ssr-tab-${lang}-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`ssr-panel-${lang}-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            className="ssr-tab"
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(e) => handleTabKeyDown(e, idx)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ssr-body">
        <div
          id={`ssr-panel-${lang}-price`}
          role="tabpanel"
          aria-labelledby={`ssr-tab-${lang}-price`}
          hidden={activeTab !== "price"}
        >
          <div className="ssr-kpis">
            <div className="ssr-kpi">
              <div className="ssr-kpi-k">{t.price.rangeLabel}</div>
              <div className="ssr-kpi-v">{t.price.rangeValue}</div>
              <div className="ssr-kpi-s">{t.price.rangeSub}</div>
            </div>
            <div className="ssr-kpi">
              <div className="ssr-kpi-k">{t.price.compLabel}</div>
              <div className="ssr-kpi-v">{t.price.compValue}</div>
              <div className="ssr-kpi-s">{t.price.compSub}</div>
            </div>
          </div>
          <div className="ssr-list">
            {t.price.rows.map((row) => (
              <div key={row.title} className="ssr-list-row">
                <div>
                  <strong>{row.title}</strong>
                  <span>{row.meta}</span>
                </div>
                <span className={`ssr-price${row.accent ? " ssr-price-accent" : ""}`}>{row.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          id={`ssr-panel-${lang}-net`}
          role="tabpanel"
          aria-labelledby={`ssr-tab-${lang}-net`}
          hidden={activeTab !== "net"}
        >
          <div className="ssr-county-bar">
            <span className="ssr-county-label">{t.net.countyLabel}</span>
            {(["broward", "dade"] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={county === c}
                className="ssr-chip"
                onClick={() => setCounty(c)}
              >
                {t.net.counties[c].label}
              </button>
            ))}
          </div>
          <div className="ssr-ledger">
            <div className="ssr-ledger-row">
              <span>{t.net.saleLabel}</span>
              <span>{t.net.saleVal}</span>
            </div>
            <div className="ssr-ledger-row">
              <span>{countyMath.docLine}</span>
              <span>{countyMath.docVal}</span>
            </div>
            <div className="ssr-ledger-row">
              <span>{t.net.titleLabel}</span>
              <span>{t.net.titleVal}</span>
            </div>
            <div className="ssr-ledger-row">
              <span>{t.net.payoffLabel}</span>
              <span>{t.net.payoffVal}</span>
            </div>
            <div className="ssr-ledger-row">
              <span>{t.net.feeLabel}</span>
              <span>{t.net.feeVal}</span>
            </div>
            <div className="ssr-ledger-row">
              <span>{t.net.netTotalLabel}</span>
              <span>{countyMath.netVal}</span>
            </div>
          </div>
        </div>

        <div
          id={`ssr-panel-${lang}-timing`}
          role="tabpanel"
          aria-labelledby={`ssr-tab-${lang}-timing`}
          hidden={activeTab !== "timing"}
        >
          {t.timing.map((item) => (
            <div key={item.title} className="ssr-timing-box">
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="ssr-foot">
        <a
          href={ctaHref}
          className="ssr-cta"
          onClick={() => {
            onRequestReview?.();
          }}
        >
          {t.cta} <ArrowRight size={16} aria-hidden="true" />
        </a>
        <p className="ssr-disclaimer">{t.disclaimer}</p>
      </div>
    </aside>
  );
}
