import { ArrowLeft, BadgeCheck, Bot, ChevronRight, FileText, Globe2, History, Loader2, MapPin, MessageCircle, PhoneCall, Send, UserCheck } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CONTACT, PUBLIC_COMPLIANCE, isSpainMarketRoute } from "../constants";
import { AiRobotMascot } from "./AiRobotMascot";
import { ChatRegistrationPanel } from "./housebot/ChatRegistrationPanel";
import {
  parseAssistantMessage,
  sanitizePersistedChatState,
  type ChatMessage,
  type InlineToken,
  type PersistedGate,
} from "./housebot/chatMessageModel";
import { CHAT_COPY, type ChatLang } from "./housebot/miamiDeskChatCopy";
import { turnstileConfigured, useTurnstile } from "../lib/turnstile";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CAPABILITIES = [
  { icon: MapPin,    text: "South Florida market conditions and pricing by neighborhood" },
  { icon: Globe2,    text: "Bilingual intake in English and Spanish" },
  { icon: UserCheck, text: "Identifies seller, buyer, investor, or agency profile" },
  { icon: FileText,  text: "Prepares structured context before our licensed team responds" },
];

const PROMPTS_EN = [
  "What is the median home price in Coral Gables?",
  "¿Cómo funciona el Global Desk para propiedades en España?",
  "What does the seller strategy review include?",
  "How long does it take to sell in Weston?",
];

const PROMPTS_ES = [
  "¿Cuál es el precio medio en Coral Gables?",
  "¿Cómo funciona el Global Desk para propiedades en España?",
  "¿Qué incluye la revisión privada de estrategia de venta?",
  "¿Cómo se comercializa una vivienda en Weston?",
];

const LANGUAGES = ["English", "Español"];

function renderInlineTokens(tokens: InlineToken[]) {
  return tokens.map((tok, idx) => {
    if (tok.type === "bold") {
      return (
        <strong key={idx} className="font-semibold text-white">
          {tok.text}
        </strong>
      );
    }
    if (tok.type === "link") {
      const isExternal = tok.href.startsWith("https://");
      return (
        <a
          key={idx}
          href={tok.href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-gold underline decoration-gold/50 underline-offset-2 hover:decoration-gold break-words"
        >
          {tok.label}
        </a>
      );
    }
    return <span key={idx}>{tok.text}</span>;
  });
}

function FormattedAssistantMessage({ content }: { content: string }) {
  const blocks = parseAssistantMessage(content);
  return (
    <div className="space-y-2 break-words">
      {blocks.map((block, bIdx) => {
        if (block.type === "list") {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-1">
              {block.items.map((item, iIdx) => (
                <li key={iIdx} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold/80" aria-hidden="true" />
                  <span className="flex-1">{renderInlineTokens(item)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={bIdx}>{renderInlineTokens(block.tokens)}</p>;
      })}
    </div>
  );
}

function HandoffPanel({ history, lang, spainRoute }: { history: ChatMessage[]; lang: ChatLang; spainRoute: boolean }) {
  const t = CHAT_COPY[lang];
  const phone = spainRoute ? CONTACT.phoneSpain : CONTACT.phoneUS;
  const phoneDisplay = spainRoute ? CONTACT.phoneSpainDisplay : CONTACT.phoneUSDisplay;
  const phoneLink = spainRoute ? CONTACT.phoneSpainLink : CONTACT.phoneUSLink;
  const summary = history
    .slice(-6)
    .map((m) => `${m.role === "user" ? (lang === "es" ? "Cliente" : "You") : "AI"}: ${m.content}`)
    .join("\n");
  const waIntro =
    lang === "es"
      ? `Hola Carlos, estuve hablando con su AI Desk. Aquí tiene el resumen de mi consulta:\n\n${summary}\n\nPor favor, revíselo y contácteme.`
      : `Hello Carlos, I was speaking with your AI Desk. Here is a summary of my inquiry:\n\n${summary}\n\nPlease review and contact me.`;
  const waText = encodeURIComponent(waIntro);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="border border-gold/40 bg-gold/[0.06] p-5 backdrop-blur-sm"
    >
      <div className="flex items-center gap-2 mb-3">
        <BadgeCheck size={15} className="text-gold flex-shrink-0" />
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.handoffTitle}</span>
      </div>
      <p className="font-sans text-sm leading-relaxed text-white/80 mb-5">
        {t.handoffBody}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={`https://wa.me/${phone.replace(/\D/g, "")}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
        >
          <MessageCircle size={13} />
          {t.handoffWhatsapp}
        </a>
        <a
          href={phoneLink}
          className="inline-flex items-center justify-center gap-2 border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-white/40 hover:text-white"
        >
          <PhoneCall size={13} />
          {t.handoffCall} {phoneDisplay}
        </a>
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-white/65">
        {PUBLIC_COMPLIANCE}
      </p>
    </motion.div>
  );
}

const SESSION_KEY = "ai-desk-session";
const CHAT_STATE_KEY = "ai-desk-chat-state";

function readStoredSession(): string | null {
  try {
    return sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

function storeSession(token: string | null) {
  try {
    if (token) sessionStorage.setItem(SESSION_KEY, token);
  } catch {
    /* storage blocked: the conversation still works for this page view */
  }
}

function readStoredChatState(activeToken: string | null) {
  try {
    const raw = sessionStorage.getItem(CHAT_STATE_KEY);
    if (!raw) return null;
    return sanitizePersistedChatState(JSON.parse(raw), activeToken);
  } catch {
    return null;
  }
}

function saveStoredChatState(state: {
  sessionToken: string | null;
  history: ChatMessage[];
  turnsLeft: number | null;
  registered: boolean;
  gate: PersistedGate;
  handoffDone: boolean;
  pendingInput: string;
}) {
  try {
    sessionStorage.setItem(CHAT_STATE_KEY, JSON.stringify(state));
  } catch {
    /* ignore storage quota / private mode failures */
  }
}

/** Shown when the per-visitor or site-wide daily question ceiling is reached. */
function LimitPanel({ lang, spainRoute }: { lang: ChatLang; spainRoute: boolean }) {
  const t = CHAT_COPY[lang];
  const phone = spainRoute ? CONTACT.phoneSpain : CONTACT.phoneUS;
  return (
    <div role="status" className="border border-gold/35 bg-gold/[0.06] p-5">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.dailyTitle}</p>
      <p className="mt-2 font-sans text-sm leading-relaxed text-white/80">{t.dailyBody}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a
          href={`https://wa.me/${phone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep hover:opacity-90"
        >
          <MessageCircle size={13} aria-hidden="true" /> WhatsApp
        </a>
        <a
          href="/contact"
          className="inline-flex items-center justify-center gap-2 border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:border-white/40 hover:text-white"
        >
          {t.contactForm}
        </a>
      </div>
    </div>
  );
}

type DeskGate = "register" | "handoff" | "ip_daily" | "global_daily";

export function AiPanel({
  lang = "en",
  pagePath,
  variant = "inline",
}: {
  lang?: ChatLang;
  pagePath?: string;
  variant?: "inline" | "dialog";
}) {
  const t = CHAT_COPY[lang];
  const initialTokenRef = useRef<string | null | undefined>(undefined);
  if (initialTokenRef.current === undefined) initialTokenRef.current = readStoredSession();
  const restoredRef = useRef<ReturnType<typeof readStoredChatState> | undefined>(undefined);
  if (restoredRef.current === undefined) restoredRef.current = readStoredChatState(initialTokenRef.current);
  const restored = restoredRef.current;

  const [input, setInput]                 = useState(() => restored?.pendingInput ?? "");
  const [loading, setLoading]             = useState(false);
  const [history, setHistory]             = useState<ChatMessage[]>(() => restored?.history ?? []);
  const [error, setError]                 = useState("");
  const [handoffDone, setHandoff]         = useState(() => restored?.handoffDone ?? false);
  const [gate, setGate]                   = useState<DeskGate | null>(() => restored?.gate ?? null);
  const [notice, setNotice]               = useState("");
  const [sessionToken, setSessionToken]   = useState<string | null>(() => initialTokenRef.current ?? null);
  const [turnsLeft, setTurnsLeft]         = useState<number | null>(() => restored?.turnsLeft ?? null);
  const [registered, setRegistered]       = useState(() => restored?.registered ?? false);
  const [reviewingHistory, setReviewingHistory] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastMsgRef = useRef<HTMLDivElement>(null);
  // Invisible Turnstile check, only while no server session exists yet.
  const turnstile = useTurnstile(turnstileConfigured() && !sessionToken);

  const currentPagePath = pagePath ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  const spainRoute = isSpainMarketRoute(currentPagePath);
  const isGateBlocking = handoffDone || gate !== null;
  const historyHeightClass = variant === "dialog" ? "max-h-[48vh]" : "max-h-[380px]";

  // Persist conversation state per session so reopening the chat drawer or
  // crossing pages never wipes the visitor's chat history.
  useEffect(() => {
    saveStoredChatState({
      sessionToken,
      history,
      turnsLeft,
      registered,
      gate,
      handoffDone,
      pendingInput: gate === "register" ? input : "",
    });
  }, [sessionToken, history, turnsLeft, registered, gate, handoffDone, input]);

  // Reset history-review mode whenever a gate clears.
  useEffect(() => {
    if (!isGateBlocking) setReviewingHistory(false);
  }, [isGateBlocking]);

  // Scroll cleanly to the START of the newest message so the visitor reads from line 1.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || (!history.length && !loading)) return;
    const raf = window.requestAnimationFrame(() => {
      if (loading) {
        container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
        return;
      }
      const newest = lastMsgRef.current;
      if (newest) {
        const targetTop = Math.max(0, newest.offsetTop - container.offsetTop - 8);
        container.scrollTo({ top: targetTop, behavior: "smooth" });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [history.length, loading]);

  function adoptToken(token: unknown) {
    if (typeof token === "string" && token) {
      setSessionToken(token);
      storeSession(token);
    }
  }

  async function submit(query: string) {
    const q = query.trim();
    if (!q || loading || handoffDone || gate) return;
    if (q.length > 600) {
      setError(t.tooLong);
      return;
    }

    setInput("");
    setLoading(true);
    setError("");
    setNotice("");

    const newHistory: ChatMessage[] = [...history, { role: "user", content: q }];
    setHistory(newHistory);

    try {
      const res = await fetch("/.netlify/functions/ai-desk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newHistory,
          sessionToken,
          turnstileToken: sessionToken ? undefined : turnstile.token ?? undefined,
          pagePath: currentPagePath,
        }),
      });

      const data = await res.json().catch(() => ({}));
      adoptToken(data.sessionToken);
      if (typeof data.turnsLeft === "number") setTurnsLeft(data.turnsLeft);
      if (typeof data.registered === "boolean") setRegistered(data.registered);

      if (data.gate) {
        // Not answered: keep the question so it can be sent after registering.
        setHistory((h) => h.slice(0, -1));
        setInput(q);
        setReviewingHistory(false);
        if (data.gate === "handoff") setHandoff(true);
        else setGate(data.gate as DeskGate);
        return;
      }

      if (!res.ok || data.error) {
        // Google usage limit reached: offer WhatsApp / contact form instead of "try again".
        if (data.errorCode === "quota") {
          setHistory((h) => h.slice(0, -1));
          setInput(q);
          setReviewingHistory(false);
          setGate("global_daily");
          return;
        }
        if (data.verification) turnstile.reset();
        setError(data.verification ? t.verifyError : data.error ?? t.networkError);
        setHistory((h) => h.slice(0, -1));
        setInput(q);
        return;
      }

      const aiResponse: string = data.response;
      setHistory((h) => [...h, { role: "assistant", content: aiResponse }]);

      if (data.handoffReady) {
        setTimeout(() => setHandoff(true), 1200);
      }
    } catch {
      setError(t.networkError);
      setHistory((h) => h.slice(0, -1));
      setInput(q);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") submit(input);
  }

  const summary = history
    .filter((m) => m.role === "user")
    .slice(-5)
    .map((m) => `Q: ${m.content}`)
    .join("\n");

  const progressLabel =
    turnsLeft === null ? null : registered ? t.regLeft(turnsLeft) : t.freeLeft(turnsLeft);

  const returnLabel =
    gate === "register"
      ? t.returnToForm
      : handoffDone
        ? t.returnToSummary
        : t.returnToOptions;

  const prompts = lang === "es" ? PROMPTS_ES : PROMPTS_EN;

  const renderMessageList = (maxHeightClass: string) => (
    <div ref={scrollRef} className={`space-y-3 ${maxHeightClass} overflow-y-auto pr-1 scroll-smooth`} aria-live="polite">
      {history.map((msg, i) => {
        const isLast = i === history.length - 1;
        return (
          <div
            key={i}
            ref={isLast ? lastMsgRef : undefined}
            className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gold/20 ring-1 ring-gold/30 mt-0.5">
                <Bot size={12} className="text-gold" />
              </div>
            )}
            <div
              className={`max-w-[86%] rounded-2xl px-4 py-2.5 font-sans text-sm leading-relaxed ${
                msg.role === "user"
                  ? "rounded-br-none bg-gold text-navy font-medium whitespace-pre-wrap break-words"
                  : "rounded-bl-none bg-white/[0.08] text-white/90"
              }`}
            >
              {msg.role === "assistant" ? (
                <FormattedAssistantMessage content={msg.content} />
              ) : (
                msg.content
              )}
            </div>
          </div>
        );
      })}
      {loading && (
        <div className="flex gap-2 items-center">
          <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gold/20 ring-1 ring-gold/30">
            <Bot size={12} className="text-gold" />
          </div>
          <div className="flex gap-1 rounded-2xl rounded-bl-none bg-white/[0.08] px-4 py-3">
            <span className="h-1.5 w-1.5 rounded-full bg-gold/70 animate-bounce [animation-delay:0ms]" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold/70 animate-bounce [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold/70 animate-bounce [animation-delay:300ms]" />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-4">
      <div ref={turnstile.ref} />

      {/* Questions remaining — the server's count, not the browser's */}
      {progressLabel && !isGateBlocking && (
        <p className="text-right font-mono text-xs uppercase tracking-[0.12em] text-white/70" aria-live="polite">
          {progressLabel}
        </p>
      )}

      {/* History toggle bar whenever a registration form, limit notice, or handoff replaces the input */}
      {isGateBlocking && history.length > 0 && (
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
          {reviewingHistory ? (
            <button
              type="button"
              onClick={() => setReviewingHistory(false)}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-gold hover:text-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              {returnLabel}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setReviewingHistory(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-gold transition-colors hover:border-gold/60 hover:bg-gold/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <History size={13} aria-hidden="true" />
              {t.reviewHistory(history.length)}
            </button>
          )}
        </div>
      )}

      {/* Opening message — shown before first user message */}
      {history.length === 0 && !isGateBlocking && (
        <div className="flex gap-2 justify-start">
          <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gold/20 ring-1 ring-gold/30 mt-0.5">
            <Bot size={12} className="text-gold" />
          </div>
          <div className="max-w-[90%] rounded-2xl rounded-bl-none bg-white/[0.08] px-4 py-2.5 font-sans text-sm leading-relaxed text-white/85">
            {t.opening}
          </div>
        </div>
      )}

      {/* Active chat history — shown during live chat OR when reviewing history behind a gate */}
      {history.length > 0 && (!isGateBlocking || reviewingHistory) && (
        <>
          {renderMessageList(reviewingHistory ? (variant === "dialog" ? "max-h-[52vh]" : "max-h-[420px]") : historyHeightClass)}
          {reviewingHistory && (
            <button
              type="button"
              onClick={() => setReviewingHistory(false)}
              className="inline-flex w-full items-center justify-center gap-2 border border-gold/40 bg-gold/10 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold/20"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              {returnLabel}
            </button>
          )}
        </>
      )}

      {notice && !reviewingHistory && <p role="status" className="font-sans text-xs text-gold">{notice}</p>}

      {/* Gate / Handoff panels — kept mounted via `hidden` during history review so partial form input is preserved */}
      {handoffDone ? (
        <div className={reviewingHistory ? "hidden" : undefined}>
          <HandoffPanel history={history} lang={lang} spainRoute={spainRoute} />
        </div>
      ) : gate === "register" ? (
        <div className={reviewingHistory ? "hidden" : "space-y-3"}>
          {input.trim() && (
            <p className="rounded-lg border border-gold/25 bg-white/[0.04] px-3.5 py-2 font-sans text-xs text-white/80">
              {t.pendingQuestionNote}
            </p>
          )}
          <ChatRegistrationPanel
            lang={lang}
            sessionToken={sessionToken}
            summary={summary}
            onUnlocked={(left) => {
              setGate(null);
              setReviewingHistory(false);
              setRegistered(true);
              setTurnsLeft(left);
              setNotice(t.unlocked);
              setTimeout(() => inputRef.current?.focus(), 50);
            }}
            onHandoff={() => {
              setGate(null);
              setReviewingHistory(false);
              setHandoff(true);
            }}
          />
        </div>
      ) : gate === "ip_daily" || gate === "global_daily" ? (
        <div className={reviewingHistory ? "hidden" : undefined}>
          <LimitPanel lang={lang} spainRoute={spainRoute} />
        </div>
      ) : (
        <>
          {/* Error state */}
          {error && (
            <p role="alert" className="font-mono text-xs text-red-300">{error}</p>
          )}

          {/* Input bar */}
          <div className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10 focus-within:ring-gold/40 transition-all">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={history.length === 0 ? t.placeholderFirst : t.placeholderNext}
              maxLength={600}
              className="flex-1 bg-transparent font-sans text-base sm:text-sm text-white/85 placeholder:text-white/65 outline-none"
              aria-label={t.inputLabel}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => submit(input)}
              disabled={loading || !input.trim()}
              aria-label={t.send}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/20 hover:bg-gold/40 transition-colors disabled:opacity-40"
            >
              {loading
                ? <Loader2 size={12} className="text-gold animate-spin" />
                : <Send size={12} className="text-gold" />
              }
            </button>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.12em] text-white/70 text-center">
            {t.footer}
          </p>

          {/* Suggestion chips — before first message */}
          {history.length === 0 && (
            <div className="flex flex-wrap gap-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submit(prompt)}
                  disabled={loading}
                  className="rounded-full border border-gold/20 bg-navy-deep px-4 py-2 font-sans text-xs text-white/75 transition-colors hover:border-gold/50 hover:text-gold disabled:opacity-40"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export const IntelligenceDesk = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  return (
    <section id="intelligence" ref={sectionRef} className="border-t border-gold/20 bg-navy py-10 md:py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-7 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="inline-flex items-center gap-2 border border-gold/25 bg-gold/8 px-3 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
                AI Intelligence Desk · Powered by Gemini
              </span>
            </div>

            <h2 className="mt-5 font-serif text-3xl leading-tight text-white lg:mt-7 lg:text-5xl">
              Your inquiry, qualified<br />
              <span className="italic text-gold">before our team calls you.</span>
            </h2>

            <p className="mt-3 max-w-lg font-sans text-base leading-relaxed text-white/65 md:mt-6 md:text-lg">
              The Miami Desk reads your situation — property, timeline, location, goals — and routes the full picture to our licensed professionals so their first response is already a strategy, not a questionnaire.
            </p>

            <div className="mt-5 space-y-3 md:mt-10 md:space-y-5">
              {CAPABILITIES.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center border border-gold/20 bg-gold/8">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <p className="font-sans text-sm leading-relaxed text-white/70 pt-2">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3 md:mt-10">
              {LANGUAGES.map((lang) => (
                <span key={lang} className="border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                  {lang}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row md:mt-10">
              <a
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-gold px-7 py-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-all hover:bg-gold-soft"
              >
                Schedule a 30-minute listing strategy call
                <ChevronRight size={15} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            className="relative"
          >
            {/* Robot mascot — sits bottom-left of the panel */}
            <div className="absolute -bottom-10 -left-8 z-20 hidden lg:block">
              <AiRobotMascot />
            </div>

            <div className="overflow-hidden border border-gold/20 bg-navy-deep shadow-2xl shadow-black/40">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-white/8 bg-navy/60 px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                    miamidesk.ai · intelligence desk
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold">Gemini · Live</span>
                  </span>
                  {/* Robot badge — mobile only (desktop robot floats outside) */}
                  <span className="lg:hidden">
                    <AiRobotMascot />
                  </span>
                </div>
              </div>

              <div className="p-5 lg:p-6">
                <AiPanel />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
