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
  "Davie",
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
export function BuyerSearchPanel() {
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
            timeline,
          }),
        );
      setStored(!remove);
      setSaveNotice(
        remove
          ? "Saved criteria removed."
          : "Saved here. Return to this page to reopen your criteria.",
      );
    } catch {
      setSaveNotice("Storage is unavailable on this device.");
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
      setDetail("");
      setSaveNotice("");
      go(1);
    } catch {
      setSaveNotice("Unable to reopen. Enter your preferences again.");
    }
  }
  const heading = useRef<HTMLHeadingElement>(null),
    started = useRef(Date.now()),
    locked = useRef(false);
  const price = budget === 7 ? "Flexible" : currency + " " + budgets[budget];
  const target = [
    world ? "International" : "South Florida",
    area.trim(),
    assets[asset][0],
    goal,
    detail.trim(),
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
        setError("Enter your preferred area.");
        return;
      }
      if (step === 1 && !navigator.webdriver)
        pushEvent("form_start", {
          form_name: "buyer-mandate",
          page_path: location.pathname,
          funnel_stage: "consideration",
        });
      go(step + 1);
      return;
    }
    if (locked.current) return;
    const data = new FormData(e.currentTarget),
      name = String(data.get("name") || "").trim(),
      email = String(data.get("email") || "").trim();
    if (!name || !email || data.get("bot-field")) {
      setError("Please check your contact details.");
      return;
    }
    locked.current = true;
    setBusy(true);
    setError("");
    const common = {
      name,
      email,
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
              language: "en",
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
          propertyAddress: area.trim(),
          timeline,
          message: target + " · " + price,
          crmFields: {
            priceRange: price,
            preferredContact: "Email",
            targetNeighborhoods: area.trim(),
            propertyType: assets[asset][0],
            purchasePurpose: goal,
            market: world ? "International" : "South Florida",
          },
        },
      );
    } catch {
      locked.current = false;
      setBusy(false);
      setError(
        "We couldn’t confirm delivery. Please retry or email contact@carlosre.com.",
      );
      return;
    } finally {
      clearTimeout(timeout);
    }
    go(3);
    trackLead("buyer", { form: "buyer-mandate" });
    if (!world) navigateAfterTracking("/thanks/buyer");
  }
  return (
    <div id="buyer-brief" className="hero-panel hp-brief" data-sticky-cta-guard>
      <div className="hero-panel-kicker">
        Private buyer desk ·{" "}
        {step < 3 ? "0" + (step + 1) + " / 03" : "Received"}
      </div>
      <h2 ref={heading} tabIndex={-1}>
        {
          [
            "Build your search brief",
            "Your search brief",
            "Request a private shortlist",
            "Thank you for registering.",
          ][step]
        }
      </h2>
      {step === 3 ? (
        <p>
          Carlos and the team will email you to discuss your criteria and
          confirm local coverage.
        </p>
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
                    Reopen saved criteria
                  </button>
                )}
                <div className="hero-pills">
                  {["South Florida", "International"].map((m, i) => (
                    <button
                      type="button"
                      key={m}
                      aria-pressed={world === !!i}
                      onClick={() => {
                        if (world !== !!i) {
                          setWorld(!!i);
                          setArea("");
                          setCurrency(i ? "EUR" : "USD");
                          setBudget(7);
                          setDetail("");
                        }
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <label>
                  {world
                    ? "City or region and country"
                    : "City or neighborhood"}
                  <input
                    required
                    maxLength={70}
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    list="hp-areas"
                    placeholder={
                      world ? "Madrid, Spain" : "Weston, Miami Beach…"
                    }
                  />
                </label>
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
                    Property
                    <select
                      value={asset}
                      onChange={(e) => {
                        setAsset(+e.target.value);
                        setDetail("");
                      }}
                    >
                      {assets.map(([x], i) => (
                        <option key={x} value={i}>
                          {x}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Purpose
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                    >
                      {["Personal use", "Investment", "Both"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="hp-pair">
                  <label>
                    Budget ({currency})
                    <select
                      value={budget}
                      onChange={(e) => setBudget(+e.target.value)}
                    >
                      {budgets.map((x, i) => (
                        <option key={x} value={i}>
                          {x}
                        </option>
                      ))}
                    </select>
                  </label>
                  {world ? (
                    <label>
                      Currency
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
                  Priority (optional)
                  <input
                    maxLength={100}
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder={assets[asset][1]}
                  />
                </label>
              </>
            ) : (
              <>
                <p className="hp-recap">
                  {target}
                  <br />
                  {price}
                </p>
                {step === 1 ? (
                  <>
                    <p>
                      {assets[asset][2]}{" "}
                      {goal !== "Personal use" && asset < 2
                        ? "We’ll also compare rent potential against recurring costs."
                        : ""}{" "}
                      {world
                        ? "We’ll confirm local representation before arranging a search."
                        : ""}
                    </p>
                    <label>
                      When would you buy?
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
                        ].map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </label>
                    <p>
                      Register next to have Carlos review this brief with you by
                      email.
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
                      Full name
                      <input
                        required
                        autoComplete="name"
                        name="name"
                        maxLength={90}
                      />
                    </label>
                    <label>
                      Email
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        name="email"
                        maxLength={180}
                      />
                    </label>
                    <p>
                      By registering, you ask Carlos and United Realty Group to
                      email you about this search.{" "}
                      <a href="/privacy" target="_blank" rel="noreferrer">
                        Privacy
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
                Save filters on this device
              </button>
            )}
            {stored && step < 2 && (
              <button
                type="button"
                className="hero-panel-secondary"
                onClick={() => remember(true)}
              >
                Clear saved filters
              </button>
            )}
            {saveNotice && step < 2 && <p role="status">{saveNotice}</p>}
            {error && <p role="alert">{error}</p>}
            <button className="hero-panel-primary" type="submit">
              {busy
                ? "Sending…"
                : [
                    "Preview my search brief",
                    "Continue to registration",
                    "Register and request review",
                  ][step]}{" "}
              <ArrowRight size={16} />
            </button>
            {step > 0 && (
              <button
                type="button"
                className="hero-panel-secondary"
                onClick={() => go(step - 1)}
              >
                Back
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
                  Browse matching MLS listings
                </a>
              )}
          </fieldset>
        </form>
      )}
      <small>
        AI-generated imagery. Your selections build this preview. We may use AI
        to organize research. Our team verifies availability and pricing before
        advising you.
      </small>
    </div>
  );
}
