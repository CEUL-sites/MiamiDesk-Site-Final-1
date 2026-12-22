// Everything inside the assistant window: the opening choices, the guided
// registration, the receipt, and the question-and-answer chat.
//
// One chat system: /.netlify/functions/ai-desk answers questions, with the
// server enforcing how many. Registrations go through saveRegistration.ts.

import { ArrowRight, Check, ClipboardCheck, Loader2, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { trackMicroConversion } from "../../lib/analytics";
import { assistantStart } from "../../lib/miamiDeskChat";
import { turnstileConfigured, useTurnstile } from "../../lib/turnstile";
import { AssistantRegistration } from "./AssistantRegistration";
import { ContactLinks } from "./ContactLinks";
import { ASSISTANT_PHOTO } from "./assistantIdentity";
import { COPY, MENU, OPTION_LABEL, REGION_NOTE, ROLE_LABEL, TOPIC_LABEL, followUps } from "./assistantCopy";
import {
  parseAssistantMessage,
  sanitizePersistedChatState,
  type ChatMessage,
  type InlineToken,
  type PersistedChatState,
  type PersistedGate,
} from "./chatMessageModel";
import { describePlace, placeInConversation } from "./placeModel";
import {
  EMPTY_ANSWERS,
  displayPhone,
  placeFor,
  restoreFlow,
  stepsFor,
  toSavedFlow,
  type AssistantLang,
  type SavedFlow,
  type Topic,
} from "./registrationModel";
import type { SaveResult } from "./saveRegistration";

// ── Session storage ───────────────────────────────────────────────────────

const SESSION_KEY = "ai-desk-session";
const CHAT_STATE_KEY = "ai-desk-chat-state";
const VISITOR_TYPE_KEY = "ai-desk-visitor-type";
const FLOW_KEY = "assistant-registration";

function read(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string | null) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {
    /* storage blocked or full: the assistant still works for this page view */
  }
}
function readJson(key: string): unknown {
  try {
    return JSON.parse(read(key) ?? "null");
  } catch {
    return null;
  }
}

/** The server accepts a bounded conversation that starts with the visitor. */
export function messagesToSend(history: ChatMessage[], max = 30): ChatMessage[] {
  const recent = history.slice(-max);
  const first = recent.findIndex((m) => m.role === "user");
  return first > 0 ? recent.slice(first) : recent;
}

// ── Messages ──────────────────────────────────────────────────────────────

function Inline({ tokens }: { tokens: InlineToken[] }) {
  return tokens.map((tok, i) => {
    if (tok.type === "bold") return <strong key={i}>{tok.text}</strong>;
    if (tok.type === "link") {
      const external = tok.href.startsWith("https://");
      return (
        <a key={i} href={tok.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
          {tok.label}
        </a>
      );
    }
    return <span key={i}>{tok.text}</span>;
  });
}

function AssistantText({ content }: { content: string }) {
  return parseAssistantMessage(content).map((block, i) =>
    block.type === "list" ? (
      <ul key={i}>
        {block.items.map((item, j) => (
          <li key={j}>
            <Inline tokens={item} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={i} className={block.type === "note" ? "ca-note" : undefined}>
        <Inline tokens={block.tokens} />
      </p>
    ),
  );
}

const Avatar = () => <img className="ca-avatar" src={ASSISTANT_PHOTO} alt="" width="32" height="32" />;

// ── Panel ─────────────────────────────────────────────────────────────────

type View = "menu" | "chat" | "register" | "saved";
type Gate = Exclude<PersistedGate, null>;
interface Saved {
  flow: SavedFlow;
  record: Record<string, string>;
}

export function AssistantPanel({ lang, pagePath }: { lang: AssistantLang; pagePath: string }) {
  const t = COPY[lang];
  const [token, setToken] = useState<string | null>(() => read(SESSION_KEY));
  const [restored] = useState<PersistedChatState | null>(() => sanitizePersistedChatState(readJson(CHAT_STATE_KEY), read(SESSION_KEY)));
  const [history, setHistory] = useState<ChatMessage[]>(() => restored?.history ?? []);
  const [input, setInput] = useState(() => restored?.pendingInput ?? "");
  const [gate, setGate] = useState<Gate | null>(() => restored?.gate ?? null);
  const [handoff, setHandoff] = useState(() => restored?.handoffDone ?? false);
  const [turnsLeft, setTurnsLeft] = useState<number | null>(() => restored?.turnsLeft ?? null);
  const [registered, setRegistered] = useState(() => restored?.registered ?? false);
  const [visitorType, setVisitorType] = useState<string | null>(() => read(VISITOR_TYPE_KEY));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<Saved | null>(null);

  const newFlow = (topic: Topic): SavedFlow => {
    const kept = restoreFlow(readJson(FLOW_KEY));
    if (kept?.topic === topic) return kept;
    // Do not ask again for a place the visitor already named in the chat. After a
    // registration, the next one is about something else and starts blank.
    const mentioned = topic === "talk" || registered ? "" : placeInConversation(history.filter((m) => m.role === "user").map((m) => m.content), lang);
    const answers = { ...EMPTY_ANSWERS, location: mentioned };
    return { topic, step: stepsFor(topic, answers)[0], answers };
  };
  const [flow, setFlow] = useState<SavedFlow | null>(() => {
    const start = assistantStart();
    return start && start !== "ask" ? newFlow(start) : null;
  });
  const [view, setView] = useState<View>(() => (flow ? "register" : assistantStart() === "ask" || history.length || gate || handoff ? "chat" : "menu"));
  const [resumable, setResumable] = useState(() => restoreFlow(readJson(FLOW_KEY)));

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const newestRef = useRef<HTMLDivElement>(null);
  const savedRef = useRef<HTMLHeadingElement>(null);
  const turnstile = useTurnstile(turnstileConfigured() && !token);
  const blocked = handoff || gate !== null;

  useEffect(() => {
    write(
      CHAT_STATE_KEY,
      JSON.stringify({ sessionToken: token, history, turnsLeft, registered, gate, handoffDone: handoff, pendingInput: gate === "register" ? input : "" }),
    );
  }, [token, history, turnsLeft, registered, gate, handoff, input]);

  // Show the start of the newest answer, so it is read from its first line.
  useEffect(() => {
    if (view !== "chat") return;
    const id = requestAnimationFrame(() => {
      const body = bodyRef.current;
      if (!body) return;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = loading ? body.scrollHeight : newestRef.current ? newestRef.current.offsetTop - 12 : 0;
      body.scrollTo({ top: Math.max(0, top), behavior: calm ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [view, history.length, loading, blocked]);

  // Where the keyboard starts on each view. Not on phones, where focusing a
  // field would open the keyboard over the choices.
  const wide = () => window.matchMedia("(min-width: 640px)").matches;
  useEffect(() => {
    if (view === "saved") savedRef.current?.focus();
    else if (view === "chat" && wide()) inputRef.current?.focus();
  }, [view]);

  function adoptToken(value: unknown) {
    if (typeof value !== "string" || !value) return;
    setToken(value);
    write(SESSION_KEY, value);
  }

  function register(topic: Topic, location: string) {
    trackMicroConversion("ai_desk_lead_open", { location, interest: topic, lang });
    setFlow(newFlow(topic));
    setView("register");
  }

  function choose(topic: Topic | "ask") {
    trackMicroConversion("ai_desk_start_option", { interest: topic, lang });
    if (topic === "ask") {
      setView("chat");
      // On a phone this runs inside the tap, so the keyboard may open: they chose to type.
      window.setTimeout(() => inputRef.current?.focus(), 0);
    } else register(topic, "menu");
  }

  async function ask(text: string) {
    const question = text.trim();
    if (!question || loading || blocked) return;
    if (question.length > 600) return setError(t.tooLong);
    setView("chat");
    setInput("");
    setError("");
    setLoading(true);
    const next: ChatMessage[] = [...history, { role: "user", content: question }];
    setHistory(next);

    // Not answered: take the question back out so it can be sent again.
    const undo = () => {
      setHistory((h) => h.slice(0, -1));
      setInput(question);
    };
    try {
      const res = await fetch("/.netlify/functions/ai-desk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messagesToSend(next),
          sessionToken: token,
          turnstileToken: token ? undefined : turnstile.token ?? undefined,
          pagePath,
        }),
      });
      const data = await res.json().catch(() => ({}));
      adoptToken(data.sessionToken);
      if (typeof data.turnsLeft === "number") setTurnsLeft(data.turnsLeft);
      if (typeof data.registered === "boolean") setRegistered((r) => r || data.registered);

      if (data.gate) {
        undo();
        if (data.gate === "handoff") setHandoff(true);
        else setGate(data.gate as Gate);
        return;
      }
      const answer = typeof data.response === "string" ? data.response.trim() : "";
      // An empty assistant turn must never be stored: the server rejects any
      // conversation that contains one.
      if (!res.ok || data.error || !answer) {
        undo();
        if (data.errorCode === "quota") return setGate("global_daily");
        if (data.verification) turnstile.reset();
        return setError(data.verification ? t.verifyError : t.networkError);
      }
      if (typeof data.visitorType === "string" && data.visitorType) {
        setVisitorType(data.visitorType);
        write(VISITOR_TYPE_KEY, data.visitorType);
      }
      setHistory((h) => [...h, { role: "assistant", content: answer }]);
      if (data.leadSaved === true) setRegistered(true);
      if (data.handoffReady) setHandoff(true);
    } catch {
      undo();
      setError(t.networkError);
    } finally {
      setLoading(false);
      if (wide()) inputRef.current?.focus();
    }
  }

  function onSaved(done: SavedFlow, record: Record<string, string>, result: SaveResult) {
    write(FLOW_KEY, null);
    setResumable(null);
    setFlow(null);
    adoptToken(result.sessionToken);
    setRegistered(true);
    if (result.unlocked && result.turnsLeft !== null) {
      setTurnsLeft(result.turnsLeft);
      if (gate === "register") setGate(null);
    } else if (gate === "register") {
      setGate(null);
      setHandoff(true);
    }
    // So the next answer knows what was registered. No contact details.
    const where = done.topic === "talk" ? "" : describePlace(placeFor(done.answers), lang);
    const subject = [TOPIC_LABEL[lang][done.topic], where].filter(Boolean).join(", ");
    setHistory((h) => [...h, { role: "user", content: subject.slice(0, 300) }, { role: "assistant", content: `${t.saved}: ${subject}.` }]);
    setSaved({ flow: done, record });
    setView("saved");
  }

  if (view === "register" && flow) {
    return (
      <>
        <div ref={turnstile.ref} />
        <AssistantRegistration
          key={flow.topic}
          lang={lang}
          start={flow}
          pagePath={pagePath}
          history={history}
          visitorType={visitorType}
          sessionToken={token}
          turnstileToken={turnstile.token}
          onProgress={(f) => {
            write(FLOW_KEY, JSON.stringify(toSavedFlow(f)));
            setResumable(f);
          }}
          onAsk={() => {
            setView("chat");
          }}
          onExit={() => setView(history.length ? "chat" : "menu")}
          onSaved={onSaved}
        />
      </>
    );
  }

  if (view === "saved" && saved) {
    return <Receipt lang={lang} saved={saved} headingRef={savedRef} onAsk={() => setView("chat")} onAnother={() => setView("menu")} />;
  }

  const suggestions = followUps(lang, visitorType, history.filter((m) => m.role === "user").map((m) => m.content));
  const answered = history.length > 0 && history[history.length - 1].role === "assistant" && !loading;
  const counter = turnsLeft === null || turnsLeft > 2 || blocked ? "" : registered ? t.regLeft(turnsLeft) : t.freeLeft(turnsLeft);

  return (
    <>
      <div ref={turnstile.ref} />
      <div ref={bodyRef} className="ca-body">
        {(view === "menu" || history.length === 0) && (
          <div className="ca-message">
            <Avatar />
            <div>
              <p>{t.opening}</p>
            </div>
          </div>
        )}

        {view === "menu" ? (
          <div className="ca-menu">
            <h3>{t.openingAsk}</h3>
            {resumable && stepsFor(resumable.topic, resumable.answers)[0] !== resumable.step && (
              <button type="button" className="ca-option ca-resume" onClick={() => register(resumable.topic, "resume")}>
                <span>
                  {t.resume}
                  <small>{TOPIC_LABEL[lang][resumable.topic]}</small>
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
            <div className="ca-options">
              {MENU[lang].map((o) => (
                <button key={o.topic} type="button" className="ca-option" onClick={() => choose(o.topic)}>
                  <span>
                    {o.label}
                    {o.hint && <small>{o.hint}</small>}
                  </span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div role="log" aria-live="polite" aria-relevant="additions" className="ca-log">
              {history.map((m, i) => (
                <div key={i} ref={i === history.length - 1 ? newestRef : undefined} className={m.role === "user" ? "ca-message ca-mine" : "ca-message"}>
                  {m.role === "assistant" && <Avatar />}
                  <div>
                    <span className="sr-only">{m.role === "user" ? t.you : t.assistant}: </span>
                    {m.role === "assistant" ? <AssistantText content={m.content} /> : <p>{m.content}</p>}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="ca-message">
                  <Avatar />
                  <div className="ca-thinking">
                    <Loader2 size={16} className="ca-spin" aria-hidden="true" /> {t.thinking}
                  </div>
                </div>
              )}
            </div>

            {answered && !blocked && (
              <div className="ca-next">
                {!registered && (
                  <button type="button" className="ca-primary" onClick={() => register(suggestions.topic, "after_answer")}>
                    <ClipboardCheck size={17} aria-hidden="true" /> {suggestions.register}
                  </button>
                )}
                <div className="ca-chips">
                  {suggestions.ask.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      className="ca-chip"
                      onClick={() => {
                        trackMicroConversion("ai_desk_chip", { label: s.label, lang });
                        void ask(s.message);
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {blocked && (
              <section className="ca-panel" aria-live="polite">
                {gate === "register" ? (
                  <p>{t.gate}</p>
                ) : (
                  <>
                    <h3>{handoff ? t.handoffTitle : t.limitTitle}</h3>
                    <p>{handoff ? (registered ? t.handoffDone : t.handoffBody) : t.limitBody}</p>
                  </>
                )}
                {(gate === "register" || !registered) && (
                  <button type="button" className="ca-primary" onClick={() => register(suggestions.topic, gate ?? "handoff")}>
                    <ClipboardCheck size={17} aria-hidden="true" /> {suggestions.register}
                  </button>
                )}
                <ContactLinks lang={lang} location={gate ?? "handoff"} />
              </section>
            )}
          </>
        )}
      </div>

      <div className="ca-composer">
        <div role="alert">
          {error && (
            <div className="ca-error">
              <p>{error}</p>
              <ContactLinks lang={lang} location="chat_error" />
            </div>
          )}
        </div>
        {!blocked && (
          <Composer
            lang={lang}
            label={view === "menu" ? t.orAsk : counter}
            placeholder={history.length ? t.placeholderNext : t.placeholderFirst}
            input={input}
            setInput={setInput}
            loading={loading}
            inputRef={inputRef}
            onSend={() => void ask(input)}
          />
        )}
        {view === "chat" && (
          <button type="button" className="ca-textlink" onClick={() => setView("menu")}>
            {t.menu}
          </button>
        )}
      </div>
    </>
  );
}

function Composer(p: {
  lang: AssistantLang;
  label: string;
  placeholder: string;
  input: string;
  setInput: (v: string) => void;
  loading: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onSend: () => void;
}) {
  const t = COPY[p.lang];
  return (
    <form
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        p.onSend();
      }}
    >
      {p.label && (
        <p className="ca-hint" aria-live="polite">
          {p.label}
        </p>
      )}
      <div className="ca-inputrow">
        <input
          ref={p.inputRef}
          type="text"
          value={p.input}
          onChange={(e) => p.setInput(e.target.value)}
          placeholder={p.placeholder}
          aria-label={t.inputLabel}
          maxLength={600}
          enterKeyHint="send"
          autoComplete="off"
        />
        <button type="submit" aria-label={t.send} disabled={p.loading || !p.input.trim()}>
          <Send size={17} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

function Receipt({ lang, saved, headingRef, onAsk, onAnother }: {
  lang: AssistantLang;
  saved: Saved;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onAsk: () => void;
  onAnother: () => void;
}) {
  const t = COPY[lang];
  const { flow, record } = saved;
  const { topic, answers } = flow;
  const place = placeFor(answers);
  const where = topic === "talk" ? "" : topic === "buy" || topic === "refer" ? answers.location.trim() : describePlace(place, lang);
  const method = t.methods[answers.method];
  const contact = [answers.method === "Email" ? "" : displayPhone(record.phone), record.email, answers.method === "Email" ? displayPhone(record.phone) : ""].filter(Boolean).join(" · ");
  const label = (value: string) => OPTION_LABEL[lang][value] ?? value;
  const rows: [string, string][] = (
    [
      [t.rowRequest, TOPIC_LABEL[lang][topic]],
      [t.rowRole, answers.role && (ROLE_LABEL[lang][answers.role] ?? answers.role)],
      [t.rowClient, answers.clientNeed && label(answers.clientNeed)],
      [topic === "buy" || topic === "refer" ? t.rowArea : t.rowProperty, where],
      [t.rowTiming, answers.timing && label(answers.timing)],
      [t.rowName, record.name],
      [t.rowContact, `${contact} (${method})`],
      [t.rowNote, answers.note.trim()],
    ] as [string, string][]
  ).filter(([, value]) => value);
  const note = topic === "sell" || topic === "value" || topic === "global" ? (place.region === "other_us" || place.region === "international" ? REGION_NOTE[lang][place.region] : "") : "";
  const [pageLabel, pageHref] = t.pageLinks[topic];
  const text =
    lang === "es"
      ? `Hola Carlos. Me registré con su asistente de IA: ${[TOPIC_LABEL.es[topic], where].filter(Boolean).join(", ")}. Soy ${record.name}.`
      : `Hello Carlos. I registered with your AI assistant: ${[TOPIC_LABEL.en[topic], where].filter(Boolean).join(", ")}. My name is ${record.name}.`;

  return (
    <div className="ca-body ca-receipt">
      <h3 ref={headingRef} tabIndex={-1}>
        <Check size={20} aria-hidden="true" /> {t.saved}
      </h3>
      <p>{t.savedBody}</p>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="ca-region-note">{note}</p>}
      <p className="ca-saved-note">{t.savedNote}</p>
      <h4>{t.savedNext}</h4>
      <ContactLinks lang={lang} location="receipt" text={text} />
      <a className="ca-page-link" href={pageHref}>
        <span>{pageLabel}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </a>
      <div className="ca-receipt-more">
        <button type="button" className="ca-textlink" onClick={onAsk}>
          {t.askMore}
        </button>
        <button type="button" className="ca-textlink" onClick={onAnother}>
          {t.another}
        </button>
      </div>
    </div>
  );
}
