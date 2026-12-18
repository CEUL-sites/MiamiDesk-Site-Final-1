import { ArrowLeft, ArrowRight, BadgeCheck, Loader2, MessageCircle, PhoneCall, Send, UserRound } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CONTACT, isSpainMarketRoute } from "../constants";
import { ChatRegistrationPanel } from "./housebot/ChatRegistrationPanel";
import {
  parseAssistantMessage,
  sanitizePersistedChatState,
  type ChatMessage,
  type InlineToken,
  type PersistedGate,
} from "./housebot/chatMessageModel";
import {
  CHAT_COPY,
  START_OPTIONS,
  followUpChips,
  interestForVisitor,
  type ChatLang,
  type FollowUpChip,
  type LeadInterest,
} from "./housebot/miamiDeskChatCopy";
import { HOUSEBOT_ASSETS } from "./housebot/houseBotModel";
import { trackMicroConversion } from "../lib/analytics";
import { turnstileConfigured, useTurnstile } from "../lib/turnstile";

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
    <div className="space-y-2.5 break-words">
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
        if (block.type === "note") {
          return (
            <p key={bIdx} className="border-t border-white/10 pt-2 text-[11px] leading-snug text-white/60">
              {renderInlineTokens(block.tokens)}
            </p>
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
  // Bounded so the wa.me link stays short enough for every phone to open.
  const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
  const summary = clip(
    history
      .slice(-6)
      .map((m) => `${m.role === "user" ? (lang === "es" ? "Cliente" : "You") : "AI"}: ${clip(m.content, m.role === "user" ? 300 : 200)}`)
      .join("\n"),
    1200,
  );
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
      className="rounded-2xl border border-gold/40 bg-gold/[0.07] p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <BadgeCheck size={15} className="text-gold flex-shrink-0" />
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-gold">{t.handoffTitle}</span>
      </div>
      <p className="font-sans text-sm leading-relaxed text-white/80 mb-4">
        {t.handoffBody}
      </p>
      <div className="flex flex-col gap-2.5">
        <a
          href={`https://wa.me/${phone.replace(/\D/g, "")}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 font-sans text-sm font-semibold text-navy-deep transition-opacity hover:opacity-90"
        >
          <MessageCircle size={15} />
          {t.handoffWhatsapp}
        </a>
        <a
          href={phoneLink}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 font-sans text-sm text-white/85 transition-colors hover:border-white/40 hover:text-white"
        >
          <PhoneCall size={15} />
          {t.handoffCall} {phoneDisplay}
        </a>
      </div>
    </motion.div>
  );
}

const SESSION_KEY = "ai-desk-session";
const CHAT_STATE_KEY = "ai-desk-chat-state";
const VISITOR_TYPE_KEY = "ai-desk-visitor-type";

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
    <div role="status" className="rounded-2xl border border-gold/35 bg-gold/[0.06] p-4">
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

function readStoredVisitorType(): string | null {
  try {
    return sessionStorage.getItem(VISITOR_TYPE_KEY);
  } catch {
    return null;
  }
}

function storeVisitorType(v: string) {
  try {
    sessionStorage.setItem(VISITOR_TYPE_KEY, v);
  } catch {
    /* storage blocked: chips fall back to the general set */
  }
}

/** The avatar shown beside the desk's messages: the House Bot, not a generic icon. */
function DeskAvatar() {
  return (
    <img
      src={HOUSEBOT_ASSETS.poster}
      alt=""
      width="28"
      height="28"
      className="mt-0.5 h-7 w-7 flex-shrink-0 rounded-full bg-navy object-contain ring-1 ring-gold/30"
    />
  );
}

/** Context for Carlos on every chat lead: the visitor type and the last turns of both sides. */
export function buildLeadSummary(history: ChatMessage[], visitorType: string | null, max = 1400): string {
  const clip = (s: string, n: number) => {
    const flat = s.replace(/\s+/g, " ").trim();
    return flat.length > n ? `${flat.slice(0, n - 1).trimEnd()}…` : flat;
  };
  const lines = history
    .slice(-10)
    .map((m) => (m.role === "user" ? `Visitor: ${clip(m.content, 300)}` : `Desk: ${clip(m.content, 160)}`));
  const head = visitorType ? `Chat classified as: ${visitorType.replace(/_/g, " ")}` : "";
  let body = lines.join("\n");
  while (body.length + head.length > max && lines.length > 1) {
    lines.shift();
    body = lines.join("\n");
  }
  return [head, body].filter(Boolean).join("\n").slice(0, max);
}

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
  const [visitorType, setVisitorType]     = useState<string | null>(() => readStoredVisitorType());
  // The lead form can be opened at any moment ("Talk to Carlos"), not only at the question limit.
  const [leadFormOpen, setLeadFormOpen]   = useState(false);
  const [leadInterest, setLeadInterest]   = useState<LeadInterest | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastMsgRef = useRef<HTMLDivElement>(null);
  const panelAnchorRef = useRef<HTMLDivElement>(null);
  // Invisible Turnstile check, only while no server session exists yet.
  const turnstile = useTurnstile(turnstileConfigured() && !sessionToken);

  const currentPagePath = pagePath ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  const spainRoute = isSpainMarketRoute(currentPagePath);
  const isGateBlocking = handoffDone || gate !== null;
  const showForm = !handoffDone && (gate === "register" || (leadFormOpen && gate === null));
  const dialog = variant === "dialog";
  const whatsappHref = `https://wa.me/${(spainRoute ? CONTACT.phoneSpain : CONTACT.phoneUS).replace(/\D/g, "")}`;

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
      if (newest) container.scrollTo({ top: Math.max(0, newest.offsetTop - 8), behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [history.length, loading]);

  // Bring a form, handoff or limit panel into view when it appears.
  useEffect(() => {
    if (!showForm && !isGateBlocking) return;
    const raf = window.requestAnimationFrame(() => {
      const container = scrollRef.current;
      const anchor = panelAnchorRef.current;
      if (container && anchor) container.scrollTo({ top: Math.max(0, anchor.offsetTop - 8), behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [showForm, isGateBlocking]);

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
    setLeadFormOpen(false);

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
        if (data.gate === "handoff") setHandoff(true);
        else setGate(data.gate as DeskGate);
        return;
      }

      if (!res.ok || data.error) {
        // Google usage limit reached: offer WhatsApp / contact form instead of "try again".
        if (data.errorCode === "quota") {
          setHistory((h) => h.slice(0, -1));
          setInput(q);
          setGate("global_daily");
          return;
        }
        if (data.verification) turnstile.reset();
        setError(data.verification ? t.verifyError : data.error ?? t.networkError);
        setHistory((h) => h.slice(0, -1));
        setInput(q);
        return;
      }

      const aiResponse = typeof data.response === "string" ? data.response.trim() : "";
      if (!aiResponse) {
        // Never store an empty assistant turn: the server rejects any history
        // that contains one, which would end the conversation.
        setError(t.networkError);
        setHistory((h) => h.slice(0, -1));
        setInput(q);
        return;
      }
      if (typeof data.visitorType === "string" && data.visitorType) {
        setVisitorType(data.visitorType);
        storeVisitorType(data.visitorType);
      }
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

  function openLeadForm(interest: LeadInterest, location: string) {
    trackMicroConversion("ai_desk_lead_open", { location, interest, lang });
    setLeadInterest(interest);
    setLeadFormOpen(true);
  }

  function onChip(chip: FollowUpChip) {
    if (chip.kind === "lead") openLeadForm(chip.interest, "chip");
    else {
      trackMicroConversion("ai_desk_chip", { label: chip.label, lang });
      submit(chip.message);
    }
  }

  const summary = buildLeadSummary(history, visitorType);
  const formInterest: LeadInterest = leadInterest ?? interestForVisitor(visitorType);

  // The question counter only appears when it matters (two or fewer left).
  const progressLabel =
    turnsLeft === null || turnsLeft > 2 ? null : registered ? t.regLeft(turnsLeft) : t.freeLeft(turnsLeft);

  const lastIsAssistant = history.length > 0 && history[history.length - 1].role === "assistant";
  const showChips = lastIsAssistant && !loading && !isGateBlocking && !leadFormOpen;
  const chips = followUpChips(lang, visitorType);

  const chipBase =
    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-sans text-[13px] leading-none transition-colors disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold";

  return (
    <div className={dialog ? "flex min-h-0 flex-1 flex-col" : "flex flex-col gap-3"}>
      <div ref={turnstile.ref} />

      <div
        ref={scrollRef}
        className={`relative space-y-3 overflow-y-auto scroll-smooth ${dialog ? "min-h-0 flex-1 px-4 py-4" : "max-h-[460px] pr-1"}`}
        aria-live="polite"
      >
        {/* Opening: one short greeting and the main paths as buttons */}
        {history.length === 0 && (
          <>
            <div className="flex gap-2">
              <DeskAvatar />
              <div className="max-w-[86%] rounded-2xl rounded-tl-md bg-white/[0.08] px-4 py-2.5 font-sans text-[15px] leading-relaxed text-white/90">
                {t.opening}
              </div>
            </div>
            {!isGateBlocking && (
              <div className="pl-9">
                <p className="mb-2 font-sans text-xs text-white/60">{t.openingHint}</p>
                <div className="flex flex-col gap-2">
                  {START_OPTIONS[lang].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        trackMicroConversion("ai_desk_start_option", { interest: opt.interest, lang });
                        setLeadInterest(opt.interest);
                        submit(opt.message);
                      }}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-gold/30 bg-white/[0.03] px-4 py-2.5 text-left font-sans text-sm text-white/90 transition-colors hover:border-gold/70 hover:bg-gold/10 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                    >
                      {opt.label}
                      <ArrowRight size={15} className="flex-shrink-0 text-gold transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {history.map((msg, i) => {
          const isLast = i === history.length - 1;
          return (
            <div
              key={i}
              ref={isLast ? lastMsgRef : undefined}
              className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && <DeskAvatar />}
              <div
                className={`max-w-[86%] rounded-2xl px-4 py-2.5 font-sans text-[15px] leading-relaxed ${
                  msg.role === "user"
                    ? "rounded-tr-md bg-gold font-medium text-navy-deep whitespace-pre-wrap break-words"
                    : "rounded-tl-md bg-white/[0.08] text-white/90"
                }`}
              >
                {msg.role === "assistant" ? <FormattedAssistantMessage content={msg.content} /> : msg.content}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2">
            <DeskAvatar />
            <div className="flex gap-1 rounded-2xl rounded-tl-md bg-white/[0.08] px-4 py-3" aria-label="…">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold/70 [animation-delay:0ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold/70 [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold/70 [animation-delay:300ms]" />
            </div>
          </div>
        )}

        {/* One obvious next step after every answer */}
        {showChips && (
          <div className="flex flex-wrap gap-2 pl-9">
            {chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => onChip(chip)}
                disabled={loading}
                className={`${chipBase} ${
                  chip.kind === "lead"
                    ? "bg-gold font-semibold text-navy-deep hover:bg-gold-soft"
                    : "border border-gold/35 text-white/85 hover:border-gold/70 hover:text-white"
                }`}
              >
                {chip.kind === "lead" && <UserRound size={13} aria-hidden="true" />}
                {chip.label}
              </button>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMicroConversion("ai_desk_whatsapp", { location: "chip", lang })}
              className={`${chipBase} border border-white/15 text-white/75 hover:border-white/40 hover:text-white`}
            >
              <MessageCircle size={13} aria-hidden="true" />
              {t.whatsapp}
            </a>
          </div>
        )}

        {notice && <p role="status" className="pl-9 font-sans text-xs text-gold">{notice}</p>}

        <div ref={panelAnchorRef} />
        {handoffDone ? (
          <HandoffPanel history={history} lang={lang} spainRoute={spainRoute} />
        ) : showForm ? (
          // Keyed so the form re-mounts with the right interest pre-selected.
          <div key={formInterest} className="space-y-2">
            {gate === "register" && input.trim() && (
              <p className="rounded-lg border border-gold/25 bg-white/[0.04] px-3.5 py-2 font-sans text-xs text-white/80">
                {t.pendingQuestionNote}
              </p>
            )}
            <ChatRegistrationPanel
              lang={lang}
              sessionToken={sessionToken}
              summary={summary}
              initialInterest={formInterest}
              onUnlocked={(left) => {
                setGate(null);
                setLeadFormOpen(false);
                setRegistered(true);
                setTurnsLeft(left);
                setNotice(t.unlocked);
                setTimeout(() => inputRef.current?.focus(), 50);
              }}
              onHandoff={() => {
                setGate(null);
                setLeadFormOpen(false);
                setHandoff(true);
              }}
            />
          </div>
        ) : gate === "ip_daily" || gate === "global_daily" ? (
          <LimitPanel lang={lang} spainRoute={spainRoute} />
        ) : null}
      </div>

      {/* Composer: always visible while the conversation is open */}
      {!isGateBlocking && !showForm && (
        <div className={dialog ? "border-t border-white/10 px-3 pb-2 pt-3" : ""}>
          {progressLabel && (
            <p className="mb-1.5 px-1 font-sans text-xs text-white/65" aria-live="polite">
              {progressLabel}
            </p>
          )}
          {error && <p role="alert" className="mb-1.5 px-1 font-sans text-xs text-red-300">{error}</p>}
          <div className="flex items-center gap-2 rounded-2xl bg-white/[0.06] py-1.5 pl-4 pr-1.5 ring-1 ring-white/15 transition-all focus-within:ring-gold/50">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={history.length === 0 ? t.placeholderFirst : t.placeholderNext}
              maxLength={600}
              className="min-w-0 flex-1 bg-transparent py-1.5 font-sans text-base text-white/90 outline-none placeholder:text-white/55 sm:text-sm"
              aria-label={t.inputLabel}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => submit(input)}
              disabled={loading || !input.trim()}
              aria-label={t.send}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep transition-opacity hover:opacity-90 disabled:opacity-35"
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
            </button>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => openLeadForm(interestForVisitor(visitorType), "composer")}
              className="mt-2 inline-flex items-center gap-1.5 px-1 font-sans text-xs text-gold hover:text-gold-soft"
            >
              <UserRound size={12} aria-hidden="true" />
              {t.talkToCarlos}
            </button>
          )}
        </div>
      )}
      {showForm && gate === null && (
        <div className={dialog ? "border-t border-white/10 px-4 py-2" : ""}>
          <button
            type="button"
            onClick={() => setLeadFormOpen(false)}
            className="inline-flex items-center gap-1.5 font-sans text-xs text-gold hover:text-gold-soft"
          >
            <ArrowLeft size={12} aria-hidden="true" />
            {t.backToChat}
          </button>
        </div>
      )}
    </div>
  );
}
