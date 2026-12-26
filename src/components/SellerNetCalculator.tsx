import { useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, Lock } from "lucide-react";
import { LEAD_MAGNETS } from "../constants";
import { trackLead } from "../lib/analytics";
import { getAttribution, getLeadSource } from "../lib/attribution";
import { submitWithBackup } from "../lib/leadNotify";
import { deedTax, type DeedCounty } from "./saleNumbersModel";
import "./service-pages.css";

// Interactive seller net-proceeds estimator — the highest-intent artifact a
// "considering selling" homeowner can engage with. Sliders update live; the
// written breakdown + 2026 net sheet PDF is delivered by email, which is the
// lead capture. Submissions post to the existing `seller-consultation`
// Netlify form so they flow through submission-created → Sheets/WhatsApp.
//
// Compliance: every figure is labeled an estimate; commissions stated as
// fully negotiable; no outcome, price, or timeline guarantees.

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });

// No preset commission: rates are negotiated per listing and are never
// suggested in public copy. The seller types the rate they want to model.
const COMMISSION_MAX = 10;

// Owner's title policy (FL promulgated rates ≈ 0.5–0.55%) + settlement,
// lien search, estoppel and recording — rolled into one labeled estimate.
const TITLE_CLOSING_RATE = 0.0075;

const encodeForm = (data: Record<string, string>) => new URLSearchParams(data).toString();

type Lang = "en" | "es";

const COPY = {
  en: {
    headline: "Estimate what you could keep",
    intro:
      "Move the sliders to match your home. The costs update as you go, so you can weigh the decision with the numbers in front of you.",
    priceLabel: "Estimated sale price",
    priceMin: "$200K",
    priceMax: "$5M",
    payoffLabel: "Remaining mortgage payoff",
    payoffMin: "$0",
    payoffMax: "$3M",
    commissionLabel: "Total commission — fully negotiable, set at listing",
    breakdownHeading: "Estimated breakdown",
    rowSalePrice: "Sale price",
    rowCommission: (commission: number | null) => (commission === null ? "Commission (enter your rate)" : `Commission (${commission}%)`),
    commissionPlaceholder: "Your rate %",
    commissionMissing: "Before commission. Enter a rate above to include it.",
    countyLabel: "County", counties: [["Broward", "Broward or Palm Beach"], ["Miami-Dade", "Miami-Dade"]],
    rowDocStamps: "Florida deed tax (est.)",
    rowTitleClosing: "Title & closing costs (est.)",
    rowPayoff: "Mortgage payoff",
    netLabel: "Estimated net proceeds",
    successOnItsWay: "On its way",
    successBody: "Our team will follow up with your written breakdown. Meanwhile, the full 2026 net sheet is ready now:",
    downloadLabel: "Download the Net Sheet",
    formIntro:
      "Get this breakdown in writing — plus the line items this quick model can't show (prorations, HOA estoppel, your county's exact rates):",
    namePlaceholder: "Your name",
    nameAriaLabel: "Your name",
    emailPlaceholder: "Email address",
    emailAriaLabel: "Email address",
    phonePlaceholder: "WhatsApp / phone (optional)",
    phoneAriaLabel: "WhatsApp or phone (optional)",
    errorMessage: "Could not send — please try again.",
    submitLabel: "Email me my net sheet",
    submittingLabel: "Sending…",
    confidentialLine: "Confidential · No listing commitment · No spam",
    disclaimer:
      "Estimates for planning purposes only — not a guarantee of sale price, costs, or proceeds. " +
      "Commissions are fully negotiable and not set by law. Documentary stamp, title, and closing " +
      "figures use typical Florida rates; actual amounts vary by county, contract terms, and " +
      "property. Your written net sheet is prepared against your specific situation.",
  },
  es: {
    // TODO: native Madrid editor review
    headline: "Calcule cuánto podría quedarle",
    // TODO: native Madrid editor review
    intro:
      "Mueva los controles según su propiedad. Los costos se actualizan al momento, para que decida con los números delante.",
    // TODO: native Madrid editor review
    priceLabel: "Precio de venta estimado",
    priceMin: "$200K",
    priceMax: "$5M",
    // TODO: native Madrid editor review
    payoffLabel: "Saldo restante de la hipoteca",
    payoffMin: "$0",
    payoffMax: "$3M",
    // TODO: native Madrid editor review
    commissionLabel: "Comisión total — totalmente negociable, se define al momento de listar",
    // TODO: native Madrid editor review
    breakdownHeading: "Desglose estimado",
    // TODO: native Madrid editor review
    rowSalePrice: "Precio de venta",
    // TODO: native Madrid editor review
    rowCommission: (commission: number | null) => (commission === null ? "Comisión (indique su tasa)" : `Comisión (${commission}%)`),
    commissionPlaceholder: "Su tasa %",
    commissionMissing: "Antes de comisión. Indique una tasa arriba para incluirla.",
    // TODO: native Madrid editor review
    countyLabel: "Condado", counties: [["Broward", "Broward o Palm Beach"], ["Miami-Dade", "Miami-Dade"]],
    rowDocStamps: "Impuesto de la escritura en Florida (est.)",
    // TODO: native Madrid editor review
    rowTitleClosing: "Título y costos de cierre (est.)",
    // TODO: native Madrid editor review
    rowPayoff: "Saldo de la hipoteca",
    // TODO: native Madrid editor review
    netLabel: "Ganancia neta estimada",
    // TODO: native Madrid editor review
    successOnItsWay: "En camino",
    // TODO: native Madrid editor review
    successBody: "Nuestro equipo se pondrá en contacto con su desglose por escrito. Mientras tanto, la hoja de ganancias completa de 2026 ya está disponible:",
    // TODO: native Madrid editor review
    downloadLabel: "Descargar la Hoja de Ganancias",
    // TODO: native Madrid editor review
    formIntro:
      "Reciba este desglose por escrito — además de las partidas que este modelo rápido no puede mostrar (prorrateos, estoppel de HOA, las tarifas exactas de su condado):",
    // TODO: native Madrid editor review
    namePlaceholder: "Su nombre",
    // TODO: native Madrid editor review
    nameAriaLabel: "Su nombre",
    // TODO: native Madrid editor review
    emailPlaceholder: "Correo electrónico",
    // TODO: native Madrid editor review
    emailAriaLabel: "Correo electrónico",
    // TODO: native Madrid editor review
    phonePlaceholder: "WhatsApp / teléfono (opcional)",
    // TODO: native Madrid editor review
    phoneAriaLabel: "WhatsApp o teléfono (opcional)",
    // TODO: native Madrid editor review
    errorMessage: "No se pudo enviar — inténtelo de nuevo.",
    // TODO: native Madrid editor review
    submitLabel: "Enviarme mi desglose",
    // TODO: native Madrid editor review
    submittingLabel: "Enviando…",
    // TODO: native Madrid editor review
    confidentialLine: "Confidencial · Sin compromiso de listado · Sin spam",
    // TODO: native Madrid editor review
    disclaimer:
      "Estimaciones solo para fines de planificación — no constituyen una garantía del precio de " +
      "venta, los costos o las ganancias. Las comisiones son totalmente negociables y no están " +
      "fijadas por ley. Las cifras de timbres documentales, título y cierre utilizan tasas típicas " +
      "de Florida; los montos reales varían según el condado, los términos del contrato y la " +
      "propiedad. Su hoja de ganancias por escrito se prepara según su situación específica.",
  },
} as const;

export function SellerNetCalculator({ sourcePage, lang = "en" }: { sourcePage: string; lang?: Lang }) {
  const t = COPY[lang];
  const [price, setPrice] = useState(750_000);
  const [payoff, setPayoff] = useState(0);
  const [county, setCounty] = useState<DeedCounty>("Broward");
  const [commissionInput, setCommissionInput] = useState("");
  const parsedCommission = Number.parseFloat(commissionInput.replace(",", "."));
  const commission: number | null =
    Number.isFinite(parsedCommission) && parsedCommission >= 0 && parsedCommission <= COMMISSION_MAX ? parsedCommission : null;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const renderedAt = useRef(Date.now());

  const rows = useMemo(() => {
    const commissionAmt = price * ((commission ?? 0) / 100);
    const docStamps = deedTax(price, county);
    const titleClosing = price * TITLE_CLOSING_RATE;
    const net = price - commissionAmt - docStamps - titleClosing - payoff;
    return { commissionAmt, docStamps, titleClosing, net };
  }, [price, payoff, commission, county]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    const summary =
      `Net sheet request — ${county === "Broward" ? "Broward or Palm Beach" : county}, est. value ${usd.format(price)}, payoff ${usd.format(payoff)}, ` +
      `commission ${commission === null ? "not entered" : `${commission}%`}, est. net ${usd.format(rows.net)}`;
    try {
      await submitWithBackup(
        () => fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm({
          "form-name": "seller-consultation",
          "bot-field": "",
          formRenderedAt: String(renderedAt.current),
          name, email, phone, propertyAddress: "", city: "",
          // The calculator never asks for a timeline, so it must not send an answer.
          timeline: "",
          message: summary,
          source: "net-proceeds-calculator",
          sourcePage,
          ...getAttribution(),
        }),
      }),
        {
        name, email, phone, message: summary, sourcePage, formName: "seller-consultation", leadSource: getLeadSource(),
        botField: "", formRenderedAt: String(renderedAt.current),
        crmFields: { source: "net-proceeds-calculator" },
      },
      );
      trackLead("seller", { form: "net-proceeds-calculator", page: sourcePage, lang });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full border border-hairline bg-ivory px-4 py-3 font-sans text-base text-navy outline-none transition-colors placeholder:text-navy/70 focus:border-gold/50";

  return (
    <section className="bg-white py-11 md:py-20 scroll-mt-16" id="net-calculator">
      <div className="mx-auto max-w-[1536px] px-[clamp(20px,2.25vw,32px)]">
        <h2 className="max-w-3xl font-serif text-[28px] leading-tight text-navy-deep md:text-[42px]">
          {t.headline}
        </h2>
        <p className="mt-3 max-w-2xl font-sans text-[17px] leading-relaxed text-navy">
          {t.intro}
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-10 md:mt-10">
          {/* Controls */}
          <div className="space-y-5 md:space-y-7">
            <label className="block font-sans text-[15px] font-semibold text-navy">
              {t.countyLabel}
              <select value={county} onChange={(e) => setCounty(e.target.value as DeedCounty)} className="mt-2 block min-h-12 w-full max-w-xs rounded border border-[#aab3c4] bg-white px-3 text-base">
                {t.counties.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="calc-price" className="font-sans text-[15px] font-semibold text-navy">
                  {t.priceLabel}
                </label>
                <span className="font-serif text-2xl text-navy-deep">{usd.format(price)}</span>
              </div>
              <input
                id="calc-price" type="range" min={200_000} max={5_000_000} step={25_000}
                value={price} onChange={(e) => setPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#B08D57]"
              />
              <div className="mt-1 flex justify-between font-sans text-[15px] font-semibold text-navy">
                <span>{t.priceMin}</span><span>{t.priceMax}</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="calc-payoff" className="font-sans text-[15px] font-semibold text-navy">
                  {t.payoffLabel}
                </label>
                <span className="font-serif text-2xl text-navy-deep">{usd.format(payoff)}</span>
              </div>
              <input
                id="calc-payoff" type="range" min={0} max={3_000_000} step={25_000}
                value={payoff} onChange={(e) => setPayoff(Number(e.target.value))}
                className="mt-3 w-full accent-[#B08D57]"
              />
              <div className="mt-1 flex justify-between font-sans text-[15px] font-semibold text-navy">
                <span>{t.payoffMin}</span><span>{t.payoffMax}</span>
              </div>
            </div>

            <div>
              <label htmlFor="net-commission-rate" className="font-sans text-[15px] font-semibold text-navy">
                {t.commissionLabel}
              </label>
              <div className="mt-3 flex max-w-[12rem] items-center border border-hairline bg-white focus-within:border-gold">
                <input
                  id="net-commission-rate"
                  type="text"
                  inputMode="decimal"
                  value={commissionInput}
                  onChange={(e) => setCommissionInput(e.target.value)}
                  placeholder={t.commissionPlaceholder}
                  aria-label={t.commissionLabel}
                  className="min-h-[44px] w-full bg-transparent px-3 font-sans text-base text-navy-deep outline-none placeholder:text-navy/70"
                />
                <span className="pr-3 font-sans text-base text-navy/70" aria-hidden="true">%</span>
              </div>
            </div>
          </div>

          {/* Live breakdown */}
          <div className="border border-hairline bg-ivory p-5 md:p-8">
            <p className="font-sans text-[15px] font-semibold text-gold-ink">{t.breakdownHeading}</p>
            <dl className="mt-4 space-y-2 font-sans text-base md:mt-5 md:space-y-3">
              {[
                [t.rowSalePrice, usd.format(price), false],
                [t.rowCommission(commission), `− ${usd.format(rows.commissionAmt)}`, false],
                [t.rowDocStamps, `− ${usd.format(rows.docStamps)}`, false],
                [t.rowTitleClosing, `− ${usd.format(rows.titleClosing)}`, false],
                [t.rowPayoff, `− ${usd.format(payoff)}`, false],
              ].map(([label, value]) => (
                <div key={label as string} className="flex items-baseline justify-between gap-4">
                  <dt className="text-navy/85">{label}</dt>
                  <dd className="font-sans text-base font-semibold lining-nums text-navy-deep whitespace-nowrap">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 border-t border-gold/30 pt-3 flex items-baseline justify-between gap-4 md:mt-5 md:pt-4">
              <p className="font-sans text-[15px] font-semibold text-navy">{t.netLabel}</p>
              <p className="font-serif text-3xl text-navy-deep">{usd.format(Math.max(0, rows.net))}</p>
            </div>
            {commission === null && (
              <p className="mt-2 font-sans text-sm text-gold-ink">{t.commissionMissing}</p>
            )}

            {/* Email gate */}
            {status === "success" ? (
              <div className="mt-4 border border-gold/30 bg-white p-4 md:mt-6 md:p-5">
                <p className="inline-flex items-center gap-1.5 font-sans text-[15px] font-semibold text-gold-ink">
                  <CheckCircle2 size={13} /> {t.successOnItsWay}
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-navy/80">
                  {t.successBody}
                </p>
                <a
                  href={LEAD_MAGNETS.sellerNetSheet.url}
                  download
                  className="mt-3 inline-flex items-center gap-2 bg-navy-deep px-5 py-3 font-sans text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {t.downloadLabel} <ArrowRight size={13} />
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 md:mt-6">
                <p className="font-sans text-[15px] leading-relaxed text-navy/80">
                  {t.formIntro}
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  <input
                    required type="text" value={name} onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder} autoComplete="name" aria-label={t.nameAriaLabel}
                    className={inputCls}
                  />
                  <input
                    required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder} autoComplete="email" inputMode="email" aria-label={t.emailAriaLabel}
                    className={inputCls}
                  />
                </div>
                <input
                  type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder} autoComplete="tel" inputMode="tel" aria-label={t.phoneAriaLabel}
                  className={`${inputCls} mt-2.5`}
                />
                {status === "error" && (
                  <p className="mt-2 font-sans text-xs text-red-600/80">{t.errorMessage}</p>
                )}
                <button
                  type="submit" disabled={status === "submitting"}
                  className="mt-3 flex w-full items-center justify-center gap-2 min-h-[52px] bg-gold px-6 py-3.5 font-sans text-base font-bold text-navy-deep transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {status === "submitting"
                    ? <><Loader2 size={14} className="animate-spin" /> {t.submittingLabel}</>
                    : <>{t.submitLabel} <ArrowRight size={14} /></>}
                </button>
                <p className="mt-2.5 inline-flex items-center gap-1.5 font-sans text-[15px] font-semibold text-navy">
                  <Lock size={9} className="text-gold-ink" /> {t.confidentialLine}
                </p>
              </form>
            )}
          </div>
        </div>

        <p className="mt-4 max-w-3xl font-sans text-xs leading-relaxed text-ink-primary/70 md:mt-6">
          {t.disclaimer}
        </p>
      </div>
    </section>
  );
}
