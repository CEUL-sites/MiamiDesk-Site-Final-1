import { useFormGuard } from "../../lib/useFormGuard";
import { Consultation, TimeRequest, meetingPreference } from "../Consultation";
import { MarketInput, objectives, searchFields, type Criteria } from "./SearchPreferences";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import {
  trackLead,
  trackMicroConversion,
  navigateAfterTracking,
  pushEvent,
} from "../../lib/analytics";
import { getAttribution, getLeadSource } from "../../lib/attribution";
import { submitWithBackup } from "../../lib/leadNotify";
import "./hero-video.css";
import "./buyer-brief.css";

const assets = [
  [
    "House",
    "Bedrooms, pool or waterfront",
    "We’ll compare recent sales and flag differences in condition, lot size and location.",
  ],
  [
    "Condo",
    "View, bedrooms or maximum monthly dues",
    "We’ll check monthly dues, assessments and rental restrictions.",
  ],
  [
    "Multifamily",
    "Unit count or target net income",
    "We’ll ask for rent rolls, vacancy history and operating expenses before comparing income.",
  ],
  [
    "Ranch",
    "Acreage, water or equestrian facilities",
    "We’ll check access, water sources and permitted agricultural uses.",
  ],
  [
    "Land",
    "Lot size or intended use",
    "We’ll check zoning, road access and utility availability for your intended use.",
  ],
];
const cities = [
  "Weston",
  "Pembroke Pines",
  "Davie", "Cooper City", "Miramar", "Plantation",
  "Southwest Ranches",
  "Coral Gables",
  "Brickell",
  "Miami Beach",
  "Fort Lauderdale",
  "Boca Raton",
];
const budgets = [
  "Under 500K",
  "500K–750K",
  "750K–1M",
  "1M–2M",
  "2M–5M",
  "5M–10M",
  "10M+",
  "Flexible",
];
const bounds = [
  "",
  "500000",
  "750000",
  "1000000",
  "2000000",
  "5000000",
  "10000000",
  "",
  "",
];
export function BuyerSearchPanel({es=false}:{es?:boolean}={}) {
  const guard=useFormGuard();
  const t=(en:string,sp:string)=>es?sp:en;
  const [objective,choose]=useState(-1);
  const [criteria,setCriteria]=useState<Criteria>({});
  const [time,requestTime]=useState(false);
  const [expand,showAll]=useState(false);
  const [world, setWorld] = useState(false),
    [area, setArea] = useState(""),
    [asset, setAsset] = useState(0),
    [budget, setBudget] = useState(3),
    [currency, setCurrency] = useState("USD"),
    [goal, setGoal] = useState("Personal use"),
    [detail, setDetail] = useState(""),
    [timeline, setTimeline] = useState("Exploring"),
    [step, setStep] = useState(0),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const storageKey = "hp-buyer-criteria-v1";
  const [stored, setStored] = useState(false);
  const [saveNotice, setSaveNotice] = useState("");
  useEffect(() => {
    try {
      setStored(Boolean(localStorage.getItem(storageKey)));
    } catch {}
  }, []);
  function remember(remove = false) {
    try {
      if (remove) localStorage.removeItem(storageKey);
      else
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            world,
            area,
            asset,
            budget,
            currency,
            goal,
            timeline, objective, criteria:visible, detail,
          }),
        );
      setStored(!remove);
      setSaveNotice(
        remove
          ? t("Saved criteria removed.","Criterios eliminados.")
          : t("Saved here. Return to this page to reopen your criteria.","Criterios guardados en este dispositivo."),
      );
    } catch {
      setSaveNotice(t("Storage is unavailable on this device.","Almacenamiento no disponible."));
    }
  }
  function reopen() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (
        typeof data.area !== "string" ||
        !Number.isInteger(data.asset) ||
        !assets[data.asset] ||
        !Number.isInteger(data.budget) ||
        !budgets[data.budget] ||
        !["Personal use", "Investment", "Both"].includes(data.goal) ||
        !["USD", "EUR"].includes(data.currency) ||
        typeof data.timeline !== "string"
      )
        throw Error();
      setWorld(!!data.world);
      setArea(data.area.slice(0, 70));
      setAsset(data.asset);
      setBudget(data.budget);
      setCurrency(data.currency);
      setGoal(data.goal);
      setTimeline(data.timeline);
      choose(Number.isInteger(data.objective) && objectives[data.objective] ? data.objective : -1);
      setCriteria(Object.fromEntries(Object.entries(data.criteria||{}).filter(([,v])=>typeof v==="string").map(([k,v])=>[k,String(v).slice(0,100)])));
      setDetail(typeof data.detail==="string"?data.detail.slice(0,100):"");
      setSaveNotice("");
      showAll(data.objective>=4);
      go(1);
    } catch {
      setSaveNotice(t("Unable to reopen. Enter your preferences again.","Introduzca sus preferencias de nuevo."));
    }
  }
  const heading = useRef<HTMLHeadingElement>(null),
    started = useRef(Date.now()),
    locked = useRef(false);
  const dates=["Explorando","En 3 meses","3–6 meses","6–12 meses","Más de 12 meses"];
  const price = budget === 7 ? "Flexible" : currency + " " + budgets[budget];
  const invest=goal!=="Personal use" || asset===2;
  const fields=searchFields(asset,invest,world);
  const visible=Object.fromEntries(fields.filter(([k])=>criteria[k]?.trim()).map(([k])=>[k,criteria[k].trim()]));
  const service=world?"international":invest?"investment":"buyer";
  const target = [
    ![3,5,6,11].includes(objective) && objectives[objective]?.[es?1:0],
    world ? t("International","Internacional") : t("South Florida","Sur de Florida"),
    area.trim(),
    es?["Casa","Condominio","Multifamiliar","Finca","Terreno"][asset]:assets[asset][0],
    es?({"Personal use":"Uso personal",Investment:"Inversión",Both:"Ambos"}[goal]):goal,
    detail.trim(),
    ...fields.filter(([k])=>visible[k]).map(f=>f[es?2:1]+" — "+visible[f[0]]),
  ]
    .filter(Boolean)
    .join(" · ");
  const params = new URLSearchParams({
    zone: area.trim(),
    type: asset === 0 ? "Single Family Residence" : "Condominium",
  });
  if (bounds[budget]) params.set("minPrice", bounds[budget]);
  if (bounds[budget + 1]) params.set("maxPrice", bounds[budget + 1]);
  function go(n: number) {
    setStep(n);
    setError("");
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "center" });
    });
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step !== 2) {
      if (!area.trim()) {
        setError(t("Enter your preferred area.","Indique la zona."));
        return;
      }
      if (step === 1 && !navigator.webdriver)
        pushEvent("form_start", {
          form_name: "buyer-mandate",
          page_path: location.pathname,
          funnel_stage: "consideration",
        });
      pushEvent(step===0?"buyer_search_started":"search_brief_completed",{form_name:"buyer-mandate",service});
      go(step + 1);
      return;
    }
    if (locked.current) return;
    const data = new FormData(e.currentTarget),
      name = String(data.get("name") || "").trim(),
      email = String(data.get("email") || "").trim(),
      phone = String(data.get("phone") || "").trim();
    if (!name || !email || data.get("bot-field")) {
      setError(t("Please check your contact details.","Revise sus datos de contacto."));
      return;
    }
    locked.current = true;
    setBusy(true);
    setError("");
    const extra={
      ...meetingPreference(service,time), language:es?"es":"en", propertyType:assets[asset][0],
      purchasePurpose:goal, market:world?"International":"South Florida",
      objective:objectives[objective]?.[0]||"", currency, financing:visible.financing||"",
      country:visible.country||"", searchProfile:JSON.stringify({...visible,priority:detail}),
    };
    const common = {
      name,
      email,
      phone,
      formRenderedAt: String(started.current),
      sourcePage: world ? "buyer-global-brief" : "buyer-florida-brief",
    };
    const controller = new AbortController(),
      timeout = setTimeout(() => controller.abort(), 12000);
    try {
      await submitWithBackup(
        () =>
          fetch("/", {
            method: "POST",
            signal: controller.signal,
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
              ...getAttribution(),
              ...common,
              "form-name": "buyer-mandate",
              "bot-field": "",
              source: "buyer-mandate",
              ...extra,
              targetNeighborhoods: area.trim(),
              priceRange: price,
              timeline,
              preferredContact: "Email",
              message: target,
            }),
          }),
        {
          ...common,
          botField: "",
          formName: "buyer-mandate",
          leadSource: getLeadSource(),
          city: area.trim(),
          timeline,
          message: target + " · " + price,
          crmFields: {
            priceRange: price,
            preferredContact: "Email",
            targetNeighborhoods: area.trim(),
            ...extra,
          },
        },
      );
    } catch {
      locked.current = false;
      setBusy(false);
      setError(
        t("We couldn’t confirm delivery. Please retry or email contact@carlosre.com.","Envío sin confirmar. Inténtelo de nuevo o escriba a contact@carlosre.com."),
      );
      return;
    } finally {
      clearTimeout(timeout);
    }
    go(3);
    trackLead("buyer", { form: "buyer-mandate" });
    pushEvent("registration_completed",{form_name:"buyer-mandate",service});
    if (!world && !es && !invest) navigateAfterTracking("/thanks/buyer");
  }
  return (
    <div ref={guard} id="buyer-brief" className="hero-panel hp-brief" data-sticky-cta-guard>
      <div className="hero-panel-kicker">
        {step < 3 ? t(`Step ${step + 1} of 3`,`Paso ${step + 1} de 3`) : t("Received","Recibido")}
      </div>
      <h2 ref={heading} tabIndex={-1}>
        {
          [
            t("What would you like to find?","¿Qué desea encontrar?"),
            t("Your search brief","Su búsqueda"),
            t("Request a private shortlist","Solicite una selección privada"),
            t("Thank you for registering.","Gracias por registrarse."),
          ][step]
        }
      </h2>
      {step === 3 ? (
        <><p>{t("Carlos and the team will email you to review your criteria and local coverage.","Carlos y el equipo le escribirán para revisar sus criterios y la cobertura local.")}</p><Consultation initial={service} es={es}/></>
      ) : (
        <form onSubmit={submit}>
          <fieldset disabled={busy}>
            {step === 0 ? (
              <>
                {stored && (
                  <button
                    type="button"
                    className="hero-panel-secondary"
                    onClick={reopen}
                  >
                    {t("Reopen saved criteria","Recuperar criterios")}
                  </button>
                )}
                <div className="hp-objectives">
                 {objectives.slice(0,expand?12:4).map(([en,sp,image,index],i)=><button type="button" aria-pressed={i===objective} key={en} onClick={()=>{
                   choose(i);setAsset(index);setGoal([5,6].includes(i)?"Investment":"Personal use");
                   if(i===11 && !world){setWorld(true);setCurrency("EUR");setArea("");setBudget(7);setCriteria({})}
                  }}><img src={"/images/"+image+".webp"} alt="" loading="lazy"/><span>{t(en,sp)}</span></button>)}
                </div>
                <button type="button" className="hero-panel-secondary" aria-expanded={expand} onClick={()=>showAll(!expand)}>{expand?t("Show fewer options","Ver menos"):t("Investment, land and more","Inversión, terrenos y más")}</button>
                <div className="hero-pills">
                  {["South Florida", "International"].map((m, i) => (
                    <button
                      type="button"
                      key={m}
                      aria-pressed={world === !!i}
                      onClick={() => {
                        if (world !== !!i) {
                          setWorld(!!i);setCriteria({});choose(-1);
                          setArea("");
                          setCurrency(i ? "EUR" : "USD");
                          setBudget(7);
                          setDetail("");
                        }
                      }}
                    >
                      {es?(i?"Internacional":"Sur de Florida"):m}
                    </button>
                  ))}
                </div>
                <div key={String(world)}>
                  <MarketInput es={es} world={world} value={area} change={setArea} />
                </div>
                <datalist id="hp-areas">
                  {(world
                    ? [
                        "Madrid, Spain",
                        "Málaga, Spain",
                        "Cap Cana, Dominican Republic",
                      ]
                    : cities
                  ).map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </datalist>
                <div className="hp-pair">
                  <label>
                    {t("Property","Inmueble")}
                    <select
                      value={asset}
                      onChange={(e) => {
                        setAsset(+e.target.value);choose(-1);
                        setDetail("");
                      }}
                    >
                      {assets.map(([x], i) => (
                        <option key={x} value={i}>
                          {es?["Casa","Condominio","Multifamiliar","Finca","Terreno"][i]:x}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t("Purpose","Objetivo")}
                    <select
                      value={goal}
                      onChange={(e) => {setGoal(e.target.value);if(objective===5)choose(-1)}}
                    >
                      {["Personal use", "Investment", "Both"].map((x,i) => (
                        <option key={x} value={x}>{es?["Uso personal","Inversión","Ambos"][i]:x}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="hp-pair">
                  <label>
                    {t("Budget","Presupuesto")} ({currency})
                    <select
                      value={budget}
                      onChange={(e) => setBudget(+e.target.value)}
                    >
                      {budgets.map((x, i) => (
                        <option key={x} value={i}>
                          {es && i===0?"Menos de 500K":x}
                        </option>
                      ))}
                    </select>
                  </label>
                  {world ? (
                    <label>
                      {t("Currency","Moneda")}
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                      >
                        <option>EUR</option>
                        <option>USD</option>
                      </select>
                    </label>
                  ) : null}
                </div>
                <label>
                  {t("Priority (optional)","Prioridad (opcional)")}
                  <input
                    maxLength={100}
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder={es?"Su prioridad principal":assets[asset][1]}
                  />
                </label>
                <details className="mt-4"><summary className="cursor-pointer py-2 text-sm text-gold-soft">{t("Add locations and preferences","Añadir zonas y preferencias")}</summary>
                 {fields.map(([k,en,sp])=><label key={k}>{t(en,sp)}<input maxLength={100} value={criteria[k]||""} onChange={e=>setCriteria({...criteria,[k]:e.target.value})}/></label>)}
                </details>
              </>
            ) : (
              <>
                <p className="hp-recap">
                  {area.trim()}<br />
                  <span className="text-sm">{target.replace(area.trim()+" · ","")}</span>
                  <br />
                  {es&&budget===0?currency+" menos de 500K":price} · {es?dates[["Exploring","Within 3 months","3–6 months","6–12 months","After 12 months"].indexOf(timeline)]:timeline}
                </p>
                {step === 1 ? (
                  <>
                    <p>
                      {es?["Compararemos ventas recientes, estado y ubicación.","Revisaremos cuotas, derramas y restricciones de alquiler.","Solicitaremos ingresos, vacancia y gastos operativos.","Revisaremos acceso, agua y usos permitidos.","Comprobaremos zonificación, acceso y servicios."][asset]:assets[asset][2]}{" "}
                      {goal !== "Personal use" && asset < 2
                        ? t("We’ll also compare rent potential against recurring costs.","Compararemos alquileres y gastos recurrentes.")
                        : ""}{" "}
                      {world
                        ? t("We’ll confirm local representation before arranging a search.","Confirmaremos la representación local.")
                        : ""}
                    </p>
                    <label>
                      {t("When would you buy?","¿Cuándo desea comprar?")}
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                      >
                        {[
                          "Exploring",
                          "Within 3 months",
                          "3–6 months",
                          "6–12 months",
                          "After 12 months",
                        ].map((x,i) => (
                          <option key={x} value={x}>{es?dates[i]:x}</option>
                        ))}
                      </select>
                    </label>
                    <p>
                      {t("Carlos will review your brief by email and help arrange showings or assess investment opportunities.","Carlos revisará su búsqueda por correo y le ayudará a organizar visitas o evaluar inversiones.")}
                    </p>
                  </>
                ) : (
                  <>
                    <input
                      hidden
                      name="bot-field"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    <label>
                      {t("Full name","Nombre completo")}
                      <input
                        required
                        autoComplete="name"
                        name="name"
                        maxLength={90}
                      />
                    </label>
                    <label>
                      {t("Email","Correo electrónico")}
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        name="email"
                        maxLength={180}
                      />
                    </label>
                    <label>
                      {t("Phone or WhatsApp (optional)","Teléfono o WhatsApp (opcional)")}
                      <input type="tel" autoComplete="tel" name="phone" maxLength={40} />
                    </label>
                    <TimeRequest es={es} checked={time} onChange={requestTime} />
                    <p>
                      {t("By registering, you ask Carlos and United Realty Group to email you about this search, or to call or message you if you add a phone number.","Al registrarse, solicita que Carlos y United Realty Group le escriban sobre esta búsqueda, o le llamen o envíen mensajes si indica un teléfono.")}{" "}
                      <a href="/privacy" target="_blank" rel="noreferrer">
                        {t("Privacy","Privacidad")}
                      </a>
                    </p>
                  </>
                )}
              </>
            )}
            {step === 1 && (
              <button
                type="button"
                className="hero-panel-secondary"
                onClick={() => remember()}
              >
                {t("Save filters on this device","Guardar filtros en este dispositivo")}
              </button>
            )}
            {stored && step < 2 && (
              <button
                type="button"
                className="hero-panel-secondary"
                onClick={() => remember(true)}
              >
                {t("Clear saved filters","Eliminar filtros guardados")}
              </button>
            )}
            {saveNotice && step < 2 && <p role="status">{saveNotice}</p>}
            {error && <p role="alert">{error}</p>}
            <button className="hero-panel-primary" type="submit">
              {busy
                ? t("Sending…","Enviando…")
                : [
                    t("Preview my search brief","Ver mi búsqueda"),
                    t("Continue to registration","Continuar al registro"),
                    t("Activate My Private Property Search","Activar mi búsqueda privada"),
                  ][step]}{" "}
              <ArrowRight size={16} />
            </button>
            {step > 0 && (
              <button
                type="button"
                className="hero-panel-secondary"
                onClick={() => go(step - 1)}
              >
                {t("Back","Volver")}
              </button>
            )}
            {step === 1 &&
              !world &&
              asset < 2 &&
              cities
                .slice(0, 1)
                .concat(cities.slice(4))
                .includes(area.trim()) && (
                <a
                  className="hero-panel-secondary"
                  href={"/listings?" + params + "#search"}
                  onClick={() =>
                    trackMicroConversion("hp_cta_click", {
                      type: "search_mls_preset",
                      location: "buyers_hero_panel",
                    })
                  }
                >
                  {t("Browse matching MLS listings","Consultar inmuebles en MLS")}
                </a>
              )}
          </fieldset>
        </form>
      )}
      <small>
        {t("Illustrative imagery may include AI. We may use AI to organize research. Our team verifies availability and pricing before advising you.","Las imágenes son ilustrativas y pueden incluir IA. Podemos usar IA para organizar la investigación. Verificamos disponibilidad y precios antes de asesorarle.")}
      </small>
    </div>
  );
}
