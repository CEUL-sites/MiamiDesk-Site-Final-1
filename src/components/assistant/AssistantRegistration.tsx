// The registration, one question at a time.

import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackMicroConversion } from "../../lib/analytics";
import { COPY, COUNTRY_CHOICES, ERRORS, OPTION_LABEL, TOPIC_LABEL, questionFor } from "./assistantCopy";
import type { ChatMessage } from "./chatMessageModel";
import { describePlace } from "./placeModel";
import {
  CLIENT_NEEDS,
  REGIONS,
  ROLES,
  TIMINGS,
  buildRegistration,
  isOptional,
  placeFor,
  stepsFor,
  validateStep,
  type Answers,
  type AssistantLang,
  type ContactMethod,
  type SavedFlow,
  type StepError,
  type StepId,
} from "./registrationModel";
import { saveRegistration, type SaveResult } from "./saveRegistration";
import { ContactLinks } from "./ContactLinks";

const CHOICES: Partial<Record<StepId, { field: keyof Answers; values: readonly string[] }>> = {
  role: { field: "role", values: ROLES },
  clientNeed: { field: "clientNeed", values: CLIENT_NEEDS },
  region: { field: "region", values: REGIONS },
  timing: { field: "timing", values: TIMINGS },
};
const METHODS: ContactMethod[] = ["WhatsApp", "Phone", "Email"];

interface Props {
  lang: AssistantLang;
  start: SavedFlow;
  pagePath: string;
  history: ChatMessage[];
  visitorType: string | null;
  sessionToken: string | null;
  turnstileToken: string | null;
  onProgress: (flow: SavedFlow) => void;
  onAsk: () => void;
  onExit: () => void;
  onSaved: (flow: SavedFlow, record: Record<string, string>, result: SaveResult) => void;
  /** The build server has no React types, so a keyed component names its key. */
  key?: string;
}

export function AssistantRegistration({ lang, start, pagePath, history, visitorType, sessionToken, turnstileToken, onProgress, onAsk, onExit, onSaved }: Props) {
  const t = COPY[lang];
  const topic = start.topic;
  const [answers, setAnswers] = useState<Answers>(start.answers);
  const [step, setStep] = useState<StepId>(start.step);
  const [error, setError] = useState<StepError | "save">("");
  const [saving, setSaving] = useState(false);
  const [botField, setBotField] = useState("");
  const renderedAt = useRef(Date.now());
  const readLocation = useRef(start.answers.location);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const steps = stepsFor(topic, answers);
  const index = Math.max(0, steps.indexOf(step));
  const question = questionFor(lang, topic, step);
  const place = placeFor(answers);
  const help = step === "region" || step === "country" ? `“${answers.location.trim()}”` : question.help;
  const field = <K extends keyof Answers>(key: K) => (value: Answers[K]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setError("");
  };

  // A new question is announced and ready to answer. On phones the heading
  // takes focus instead of the field, so the keyboard does not cover it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 640px)").matches;
    const input = wide ? formRef.current?.querySelector<HTMLElement>("[data-first-field]") : null;
    (input ?? titleRef.current)?.focus({ preventScroll: true });
    formRef.current?.closest(".ca-body")?.scrollTo({ top: 0 });
  }, [step]);

  const go = (to: StepId, next: Answers) => {
    setStep(to);
    onProgress({ topic, step: to, answers: next });
  };

  function advance(next: Answers) {
    const problem = isOptional(step) ? "" : validateStep(step, next);
    if (problem) {
      setError(problem);
      formRef.current?.querySelector<HTMLElement>("[data-first-field]")?.focus();
      // The message is above the answer; after scrolling down to the button it may be out of view.
      requestAnimationFrame(() => formRef.current?.querySelector("#ca-error")?.scrollIntoView({ block: "nearest" }));
      return;
    }
    // A new location makes earlier answers about it meaningless.
    if (step === "location" && next.location !== readLocation.current) {
      readLocation.current = next.location;
      next = { ...next, region: "", country: "" };
    }
    if (step === "region") next = { ...next, country: "" };
    setAnswers(next);
    const path = stepsFor(topic, next);
    const to = path[path.indexOf(step) + 1];
    trackMicroConversion("assistant_step", { topic, step, lang });
    if (to) go(to, next);
    else void save(next);
  }

  function back() {
    setError("");
    if (index === 0) onExit();
    else go(steps[index - 1], answers);
  }

  async function save(final: Answers) {
    if (saving) return;
    setSaving(true);
    setError("");
    const record = buildRegistration(topic, final, { lang, pagePath, history, visitorType });
    const result = await saveRegistration(record, { sessionToken, turnstileToken, renderedAt: renderedAt.current, botField });
    setSaving(false);
    if (result.status === "saved") {
      trackMicroConversion("ai_desk_registration", { interest: record.interest, topic, lang });
      onSaved({ topic, step, answers: final }, record, result);
    } else setError("save");
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    advance(answers);
  };

  const choice = CHOICES[step];
  const invalid = error !== "" && error !== "save";
  const described = [help ? "ca-help" : "", invalid ? "ca-error" : ""].filter(Boolean).join(" ") || undefined;
  const common = { "aria-describedby": described, "aria-invalid": invalid || undefined };

  return (
    <div className="ca-body ca-register">
      <div className="ca-progress">
        <button type="button" onClick={back} className="ca-textlink">
          <ArrowLeft size={16} aria-hidden="true" /> {t.back}
        </button>
        <p>{t.stepOf(index + 1, steps.length)}</p>
      </div>
      <div className="ca-progress-bar" aria-hidden="true">
        <span style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
      </div>
      <p className="ca-topic">
        {TOPIC_LABEL[lang][topic]}
        {index > 0 && step !== "region" && step !== "country" && answers.location.trim() ? ` · ${describePlace(place, lang) || answers.location.trim()}` : ""}
      </p>

      <form ref={formRef} onSubmit={submit} noValidate aria-labelledby="ca-question">
        <h3 id="ca-question" ref={titleRef} tabIndex={-1}>
          {question.title}
        </h3>
        {help && (
          <p id="ca-help" className="ca-help">
            {help}
          </p>
        )}

        {/* Above the answer, so it is read before the field it is about and stays in view. */}
        <div role="alert">
          {invalid && (
            <p id="ca-error" className="ca-error">
              {ERRORS[lang][error as Exclude<StepError, "">]}
            </p>
          )}
        </div>

        {choice && (
          <div role="group" aria-labelledby="ca-question" className="ca-options">
            {choice.values.map((value) => (
              <button
                key={value}
                type="button"
                className="ca-option"
                aria-pressed={answers[choice.field] === value}
                onClick={() => advance({ ...answers, [choice.field]: value })}
              >
                <span>{OPTION_LABEL[lang][value]}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        {(step === "location" || step === "name" || step === "country") && (
          <>
            {step === "country" && (
              <div className="ca-chips">
                {COUNTRY_CHOICES[lang].map((c) => (
                  <button key={c} type="button" className="ca-chip" onClick={() => advance({ ...answers, country: c })}>
                    {c}
                  </button>
                ))}
              </div>
            )}
            <label className="ca-field">
              <span>{step === "name" ? t.name : step === "country" ? t.country : topic === "buy" || topic === "refer" ? t.area : t.location}</span>
              <input
                data-first-field
                type="text"
                value={answers[step]}
                onChange={(e) => field(step as "location" | "name" | "country")(e.target.value)}
                autoComplete={step === "name" ? "name" : step === "country" ? "country-name" : topic === "sell" || topic === "value" ? "street-address" : "off"}
                autoCapitalize="words"
                enterKeyHint="next"
                maxLength={step === "location" ? 200 : 120}
                required
                {...common}
              />
            </label>
          </>
        )}

        {step === "contact" && (
          <>
            <fieldset className="ca-methods">
              <legend className="sr-only">{t.method}</legend>
              {METHODS.map((m) => (
                <label key={m}>
                  <input type="radio" name="ca-method" value={m} checked={answers.method === m} onChange={() => field("method")(m)} />
                  <span>{t.methods[m]}</span>
                </label>
              ))}
            </fieldset>
            {answers.method === "Email" ? (
              <EmailField label={t.email} first answers={answers} set={field("email")} common={common} />
            ) : (
              <PhoneField label={t.phone} hint={t.phoneHint} first answers={answers} set={field("phone")} common={common} />
            )}

            <details className="ca-more">
              <summary>{t.more}</summary>
              {answers.method === "Email" ? (
                <PhoneField label={t.otherPhone} hint={t.phoneHint} answers={answers} set={field("phone")} />
              ) : (
                <EmailField label={t.otherEmail} answers={answers} set={field("email")} />
              )}
              {(topic === "sell" || topic === "value" || topic === "global") && (
                <label className="ca-field">
                  <span>{t.listingUrl}</span>
                  <input type="url" inputMode="url" value={answers.listingUrl} maxLength={500} autoComplete="off" onChange={(e) => field("listingUrl")(e.target.value)} />
                </label>
              )}
              <label className="ca-field">
                <span>{t.note}</span>
                <textarea rows={3} value={answers.note} maxLength={600} onChange={(e) => field("note")(e.target.value)} />
              </label>
            </details>

            {(answers.method !== "Email" || answers.phone.trim()) && (
              <label className="ca-consent">
                <input type="checkbox" checked={answers.consent} onChange={(e) => field("consent")(e.target.checked)} />
                <span>{t.consent}</span>
              </label>
            )}
            {/* Honeypot: hidden from sight and from assistive technology. */}
            <div aria-hidden="true" className="ca-honeypot">
              <input tabIndex={-1} autoComplete="off" name="website-url" value={botField} onChange={(e) => setBotField(e.target.value)} />
            </div>
          </>
        )}

        <div role="alert">
          {error === "save" && (
            <div className="ca-error">
              <p>{t.saveFailed}</p>
              <ContactLinks lang={lang} location="save_failed" />
            </div>
          )}
        </div>

        {!choice && (
          <button type="submit" className="ca-primary" disabled={saving}>
            {saving && <Loader2 size={16} className="ca-spin" aria-hidden="true" />}
            {step === "contact" ? (saving ? t.saving : t.save) : t.continue}
          </button>
        )}
        {isOptional(step) && (
          <button type="button" className="ca-textlink ca-skip" onClick={() => advance({ ...answers, timing: "" })}>
            {t.skip}
          </button>
        )}
        {step === "contact" && (
          <p className="ca-privacy">
            {t.privacy}{" "}
            <a href="/privacy" target="_blank" rel="noopener">
              {t.privacyLink}
            </a>
          </p>
        )}
      </form>

      <button type="button" className="ca-textlink ca-ask-instead" onClick={onAsk}>
        {t.askInstead}
      </button>
    </div>
  );
}

interface FieldProps {
  label: string;
  hint?: string;
  first?: boolean;
  answers: Answers;
  set: (value: string) => void;
  common?: Record<string, unknown>;
}

function PhoneField({ label, hint, first, answers, set, common }: FieldProps) {
  return (
    <label className="ca-field">
      <span>{label}</span>
      <input
        data-first-field={first || undefined}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        maxLength={40}
        value={answers.phone}
        required={first}
        onChange={(e) => set(e.target.value)}
        {...common}
      />
      {hint && <small>{hint}</small>}
    </label>
  );
}

function EmailField({ label, first, answers, set, common }: FieldProps) {
  return (
    <label className="ca-field">
      <span>{label}</span>
      <input
        data-first-field={first || undefined}
        type="email"
        inputMode="email"
        autoComplete="email"
        maxLength={254}
        value={answers.email}
        required={first}
        onChange={(e) => set(e.target.value)}
        {...common}
      />
    </label>
  );
}
