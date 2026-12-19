import { useState } from "react";
import { pushEvent } from "../../lib/analytics";
import type { ChannelFocus } from "../../lib/sellerPlanContext";

type Answers = Record<string, string>;

const FIELDS = [
  ["bedrooms", "Bedrooms", "Dormitorios"],
  ["bathrooms", "Bathrooms", "Baños"],
  ["livingArea", "Living area (sq ft)", "Superficie interior (pies²)"],
  ["condition", "Condition", "Estado"],
  ["improvements", "Recent improvements", "Reformas recientes"],
  ["land", "Lot size or acreage", "Superficie del terreno"],
  ["features", "Other features", "Otros detalles"],
  ["move", "Next move or post-closing stay", "Mudanza o permanencia tras la venta"],
] as const;

const PROPERTY_TYPES = [
  ["House", "Casa"],
  ["Condo", "Condominio"],
  ["Townhome", "Casa adosada"],
  ["Land", "Terreno"],
  ["Other", "Otro"],
] as const;

interface ChannelSpec {
  id: ChannelFocus;
  tab: [string, string];
  available: [string, string];
  approval: [string, string];
  personalRole: [string, string];
}

const CHANNELS: ChannelSpec[] = [
  {
    id: "local",
    tab: ["South Florida", "Sur de Florida"],
    available: [
      "Eligible listings enter the Miami and South Florida REALTORS® MLS (93,000 association members) alongside United Realty Group's 3,500+ agents across its Florida office network.",
      "Los inmuebles elegibles entran en el MLS de Miami and South Florida REALTORS® (93.000 miembros) y en la red de más de 3.500 agentes de United Realty Group en su red de oficinas en Florida.",
    ],
    approval: [
      "MLS placement, showing rules, and cooperating terms depend on listing eligibility and brokerage approval. Exposure and sale price are not guaranteed.",
      "La publicación en el MLS y las condiciones de cooperación dependen de la elegibilidad del inmueble y de la aprobación del corretaje. No se garantizan difusión ni precio final.",
    ],
    personalRole: [
      "Carlos (licensed in Florida since 2001, CLHMS) reviews comparable sales, coordinates photography guidance, and reaches out directly to active South Florida buyer agents.",
      "Carlos (con licencia en Florida desde 2001, CLHMS) analiza ventas comparables, orienta la preparación visual y contacta directamente a agentes de compradores activos en el sur de Florida.",
    ],
  },
  {
    id: "national",
    tab: ["National", "Estados Unidos"],
    available: [
      "Eligible listings can appear on participating U.S. consumer portals, supported by RPR market research access across 260+ U.S. MLSs (research access is distinct from listing syndication).",
      "Los inmuebles elegibles pueden mostrarse en portales participantes de EE. UU., con respaldo de análisis en RPR sobre más de 260 MLS estadounidenses (acceso de investigación, distinto de la sindicación).",
    ],
    approval: [
      "The 11 MLS data exchanges and cross-market agent referrals require listing eligibility, MLS rules, and written referral terms. Participating sites may change.",
      "Los 11 intercambios de datos de MLS y las referencias entre agentes requieren elegibilidad, normas del MLS y acuerdo escrito. Los portales participantes pueden variar.",
    ],
    personalRole: [
      "Carlos structures pricing positioning against competing active inventory, coordinates relocating buyer-agent inquiries, and reviews contract and financing terms.",
      "Carlos estructura el posicionamiento de precio frente a la oferta activa, coordina consultas de agentes con compradores que se trasladan y revisa las condiciones de contrato.",
    ],
  },
  {
    id: "international",
    tab: ["International", "Internacional"],
    available: [
      "For eligible properties, syndication infrastructure covers 200+ global portals in 19 languages where participating, paired with bilingual English and Spanish presentation.",
      "Para inmuebles elegibles, la infraestructura de difusión alcanza más de 200 portales globales en 19 idiomas según participación, junto con presentación bilingüe en inglés y español.",
    ],
    approval: [
      "437+ international association agreements and Spain or LATAM partner cooperation require brokerage approval and written partner terms. Local agencies handle on-the-ground showings and local negotiations where applicable.",
      "Los más de 437 acuerdos internacionales y la colaboración con agencias en España o Latinoamérica requieren aprobación del corretaje y condiciones por escrito. Las agencias locales gestionan visitas y negociaciones locales cuando procede.",
    ],
    personalRole: [
      "Carlos handles bilingual English/Spanish outreach, coordinates Miami ET and Madrid CET time-zone calls, and manages Florida-side buyer qualification and offer review.",
      "Carlos gestiona el contacto bilingüe en inglés y español, coordina horarios entre Miami (ET) y Madrid (CET), y dirige la cualificación del comprador y revisión de ofertas en Florida.",
    ],
  },
];

// explicit minimumFractionDigits avoids RangeError on older ICU during react-snap prerender
const formatUsd = (amount: number, es: boolean) =>
  amount.toLocaleString(es ? "es-US" : "en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

function propertyTailoredNote(propertyType: string | undefined, es: boolean): string {
  if (propertyType === "Land") {
    return es
      ? "Revisaremos acceso, uso permitido y ventas de terrenos comparables antes de fijar el precio de salida."
      : "We'll review access, permitted use, and comparable land sales before recommending an asking range.";
  }
  if (propertyType === "Condo") {
    return es
      ? "Compararemos ventas del edificio, cuotas mensuales, reservas y derramas conocidas."
      : "We'll compare recent building sales, association fees, reserves, and known assessments.";
  }
  if (propertyType === "Townhome") {
    return es
      ? "Contrastaremos ventas recientes de la comunidad, reglas de HOA y condiciones de seguro."
      : "We'll compare recent community sales, HOA rules, and insurance factors alongside condition.";
  }
  return es
    ? "Contrastaremos estado, mejoras recientes y competencia activa frente a ventas cercanas cerradas."
    : "We'll weigh condition, upgrades, and active competition against nearby closed sales.";
}

export function SellerReview({
  es,
  city = "",
  answers,
  update,
  focusChannel = "local",
  onChannelChange,
  onNetScenarioChange,
  confirmed,
  confirm,
}: {
  es: boolean;
  city?: string;
  answers: Answers;
  update: (a: Answers) => void;
  focusChannel?: ChannelFocus;
  onChannelChange?: (channel: ChannelFocus) => void;
  onNetScenarioChange?: (hasScenario: boolean) => void;
  confirmed: boolean;
  confirm: () => void;
}) {
  const [localChannel, setLocalChannel] = useState<ChannelFocus>(focusChannel);
  const [figures, setFigures] = useState(["", "", ""]);
  const activeChannelId = onChannelChange ? focusChannel : localChannel;
  const activeChannel = CHANNELS.find((c) => c.id === activeChannelId) ?? CHANNELS[0];
  const lang = es ? 1 : 0;

  const setField = (key: string, value: string) => update({ ...answers, [key]: value });
  const isLand = answers.propertyType === "Land";
  const selectedType = PROPERTY_TYPES.find((t) => t[0] === answers.propertyType);

  const salePrice = Number(figures[0]);
  const payoff = figures[1].trim() === "" ? 0 : Number(figures[1]);
  const sellingCosts = figures[2].trim() === "" ? 0 : Number(figures[2]);
  const validScenario =
    figures[0].trim() !== "" &&
    Number.isFinite(salePrice) &&
    salePrice > 0 &&
    Number.isFinite(payoff) &&
    payoff >= 0 &&
    Number.isFinite(sellingCosts) &&
    sellingCosts >= 0;

  const baseNet = salePrice - payoff - sellingCosts;
  const scenarioRows = validScenario
    ? [
        { label: "-5%", price: Math.round(salePrice * 0.95), net: Math.round(salePrice * 0.95 - payoff - sellingCosts) },
        { label: es ? "Base" : "Base", price: Math.round(salePrice), net: Math.round(baseNet) },
        { label: "+5%", price: Math.round(salePrice * 1.05), net: Math.round(salePrice * 1.05 - payoff - sellingCosts) },
      ]
    : [];

  const zone =
    typeof Intl !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone || "America/New_York"
      : "America/New_York";

  const handleChannelSelect = (id: ChannelFocus) => {
    setLocalChannel(id);
    onChannelChange?.(id);
  };

  const handleNetInputChange = (index: number, value: string) => {
    const next = figures.map((v, j) => (index === j ? value : v));
    setFigures(next);
    const p = Number(next[0]);
    const m = next[1].trim() === "" ? 0 : Number(next[1]);
    const c = next[2].trim() === "" ? 0 : Number(next[2]);
    const isValid =
      next[0].trim() !== "" &&
      Number.isFinite(p) &&
      p > 0 &&
      Number.isFinite(m) &&
      m >= 0 &&
      Number.isFinite(c) &&
      c >= 0;
    onNetScenarioChange?.(isValid);
  };

  const summaryParts = [
    selectedType?.[lang],
    city && city !== "Other" ? city : "",
    ...FIELDS.filter(([k]) => answers[k]).map((f) => `${f[1 + lang]}: ${answers[f[0]]}`),
    answers.pool ? (es ? "Piscina" : "Pool") : "",
    answers.waterfront ? (es ? "Frente al agua" : "Waterfront") : "",
  ].filter(Boolean);

  return (
    <div className="space-y-5 text-sm leading-relaxed text-navy">
      {/* Header Proposition */}
      <div className="border-b border-bone pb-4">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
          {es ? "Vista previa del plan de venta · Sus datos" : "Selling Plan Preview · Your Inputs"}
        </p>
        <h4 className="mt-1.5 font-serif text-2xl text-navy-deep">
          {es ? "¿A qué compradores podría llegar su propiedad?" : "Which buyers could your property reach?"}
        </h4>
        <p className="mt-2 font-sans text-sm leading-relaxed text-navy/80">
          {es
            ? "Le mostraré qué canales locales e internacionales son adecuados para su inmueble, cómo influyen las ventas recientes en el precio de salida y cuánto podría recibir en distintos escenarios."
            : "I'll show you which local and international channels fit your property, how recent sales inform your asking price, and what you could net at different prices."}
        </p>
      </div>

      {/* Property Type Selector (44px touch targets) */}
      <div>
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-navy/70">
          {es ? "Tipo de inmueble" : "Property type"}
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label={es ? "Tipo de inmueble" : "Property type"}>
          {PROPERTY_TYPES.map((t) => {
            const active = selectedType?.[0] === t[0];
            return (
              <button
                type="button"
                key={t[0]}
                aria-pressed={active}
                className="min-h-11 rounded border border-navy/30 px-3.5 py-2 text-sm font-medium transition-colors aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
                onClick={() => {
                  const next: Answers = { ...answers, propertyType: t[0] };
                  if (t[0] === "Land") {
                    for (const k of ["bedrooms", "bathrooms", "livingArea"]) delete next[k];
                  }
                  update(next);
                }}
              >
                {t[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Property Details */}
      <details className="rounded border border-bone p-4">
        <summary className="cursor-pointer font-semibold text-navy-deep">
          {es ? "Detalles y objetivos opcionales" : "Add features and moving plans (optional)"}
        </summary>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {FIELDS.slice(isLand ? 3 : 0).map(([key, enLabel, esLabel]) => (
            <label key={key} className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-navy/70">
                {es ? esLabel : enLabel}
              </span>
              <input
                className="form-input w-full text-base"
                maxLength={120}
                value={answers[key] || ""}
                onChange={(e) => setField(key, e.target.value)}
              />
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-4">
          {(
            [
              ["pool", "Pool", "Piscina"],
              ["waterfront", "Waterfront", "Frente al agua"],
            ] as const
          ).map(([key, enLabel, esLabel]) => (
            <label key={key} className="inline-flex min-h-11 cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#B08D57]"
                checked={answers[key] === "yes"}
                onChange={(e) => setField(key, e.target.checked ? "yes" : "")}
              />
              <span>{es ? esLabel : enLabel}</span>
            </label>
          ))}
        </div>
      </details>

      {/* Owner-entered Summary Card */}
      <div className="rounded bg-navy-deep p-5 text-white">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
          {es ? "Escenario del propietario · Sus datos" : "Owner scenario · Your inputs"}
        </p>
        <p className="my-2.5 break-words font-serif text-xl text-white">
          {summaryParts.length > 0
            ? summaryParts.join(" · ")
            : es
              ? "Revisión de la ubicación"
              : "Location review"}
        </p>
        <p className="text-sm leading-relaxed text-white/85">
          {propertyTailoredNote(answers.propertyType, es)}
        </p>
        <p className="mt-2 text-xs text-white/70">
          {es
            ? "Nota: este resumen refleja sus datos iniciales y es distinto del análisis de ventas comparables que prepara Carlos."
            : "Note: This reflects your inputs and is separate from Carlos's comparable-sales analysis."}
        </p>
      </div>

      {/* Distribution Channels & Personal Role (3-tier distinction) */}
      <div className="rounded border border-bone bg-white p-4 sm:p-5">
        <h5 className="font-serif text-xl text-navy-deep">
          {es ? "Canales de compradores y rol de Carlos" : "Buyer channels and Carlos's personal role"}
        </h5>
        <div
          className="mt-3 flex flex-wrap gap-2 border-b border-bone pb-2"
          role="group"
          aria-label={es ? "Canales de compradores" : "Buyer channels"}
        >
          {CHANNELS.map((c) => {
            const selected = activeChannelId === c.id;
            return (
              <button
                type="button"
                key={c.id}
                aria-pressed={selected}
                className={`min-h-11 rounded px-3 py-2 text-left text-sm transition-colors ${
                  selected
                    ? "bg-navy font-semibold text-white"
                    : "border border-bone bg-ivory text-navy hover:border-gold/60"
                }`}
                onClick={() => handleChannelSelect(c.id)}
              >
                {c.tab[lang]}
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="mt-4 space-y-3 text-sm leading-relaxed">
          <div className="rounded border border-bone bg-ivory p-3.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-gold-ink">
              {es ? "Disponible para propiedades elegibles" : "Available for eligible listings"}
            </p>
            <p className="mt-1 text-navy">{activeChannel.available[lang]}</p>
          </div>
          <div className="rounded border border-bone bg-white p-3.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-navy/70">
              {es ? "Sujeto a aprobación o acuerdo" : "Needs approval or written agreement"}
            </p>
            <p className="mt-1 text-navy/85">{activeChannel.approval[lang]}</p>
          </div>
          <div className="rounded border border-gold/30 bg-ivory p-3.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-gold-ink">
              {es ? "Qué coordina Carlos personalmente (desde 2001 · CLHMS)" : "What Carlos personally coordinates (since 2001 · CLHMS)"}
            </p>
            <p className="mt-1 text-navy">{activeChannel.personalRole[lang]}</p>
          </div>
        </div>
      </div>

      {/* Interactive Net Proceeds Scenario Card */}
      <div className="rounded border border-bone bg-ivory p-4 sm:p-5">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">
          {es ? "Escenario del propietario · Importe neto estimado" : "Owner-entered scenario · Estimated net proceeds"}
        </p>
        <h5 className="mt-1 font-serif text-xl text-navy-deep">
          {es ? "Compare cuánto podría recibir en distintos precios" : "Compare what you could net at different prices"}
        </h5>
        <p className="mt-1.5 text-xs leading-relaxed text-navy/75">
          {es
            ? "Los importes en USD permanecen solo en esta página y no se envían con su solicitud. Son independientes del análisis de ventas comparables de Carlos. No es una tasación ni garantía."
            : "Amounts in USD stay on this page only and are not sent with your request. Separate from Carlos's comparable-sales analysis. Not an appraisal or guarantee."}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {(
            es
              ? ["Precio hipotético (USD)", "Saldo hipotecario (USD)", "Gastos totales de venta (USD)"]
              : ["Hypothetical sale price (USD)", "Mortgage payoff (USD)", "Estimated selling costs (USD)"]
          ).map((label, i) => (
            <label key={label} className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-navy/75">{label}</span>
              <input
                type="number"
                step="any"
                min="0"
                inputMode="decimal"
                placeholder={i === 0 ? "900000" : "0"}
                className="form-input w-full text-base"
                value={figures[i]}
                onChange={(e) => handleNetInputChange(i, e.target.value)}
              />
            </label>
          ))}
        </div>

        <output aria-live="polite" className="mt-4 block">
          {validScenario ? (
            <div className="grid gap-2 sm:grid-cols-3">
              {scenarioRows.map((row, idx) => (
                <div
                  key={row.label}
                  className={`rounded border p-3 ${
                    idx === 1 ? "border-gold bg-white" : "border-bone bg-white/75"
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-gold-ink">
                    {row.label} · {formatUsd(row.price, es)}
                  </p>
                  <p className="mt-1 font-serif text-lg text-navy-deep">
                    {es ? "Neto " : "Net "}
                    {formatUsd(row.net, es)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-navy/75">
              {es
                ? "Introduzca un precio hipotético para ver la comparación en -5%, base y +5%."
                : "Enter a hypothetical sale price to view -5%, base, and +5% net comparisons."}
            </p>
          )}
        </output>
      </div>

      {/* Time-zone clarity + Single Primary CTA before Contact Gate */}
      <p className="text-xs text-navy/75">
        {es
          ? `Su zona horaria detectada: ${zone}. Coordinamos conversaciones en horario de Miami (ET) y Madrid (CET) en español o inglés.`
          : `Detected time zone: ${zone}. Private reviews are coordinated across Miami (ET) and Madrid (CET) in English or Spanish.`}
      </p>

      {!confirmed && (
        <button
          type="button"
          className="min-h-11 w-full bg-navy px-4 py-4 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-gold"
          onClick={() => {
            confirm();
            pushEvent("property_location_confirmed", { form_name: "seller-intake" });
            pushEvent("seller_report_started", { form_name: "seller-intake" });
          }}
        >
          {es ? "Solicitar una revisión privada del precio" : "Request a private pricing review"}
        </button>
      )}
    </div>
  );
}
