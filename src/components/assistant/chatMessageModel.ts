// Pure helpers for Miami Desk chat messages and session-scoped history.
// No DOM dependencies so verify:* scripts can import and test it directly.

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export type InlineToken =
  | { type: "text"; text: string }
  | { type: "bold"; text: string }
  | { type: "link"; label: string; href: string };

export type MessageBlock =
  | { type: "paragraph"; tokens: InlineToken[] }
  | { type: "note"; tokens: InlineToken[] }
  | { type: "list"; items: InlineToken[][] };

const ALLOWED_HREF_RE = /^(?:https:\/\/[^\s<>()]+|mailto:[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})$/i;

function isSafeHref(href: string): boolean {
  return ALLOWED_HREF_RE.test(href.trim());
}

/** Trim trailing sentence punctuation accidentally attached to a bare URL. */
function splitUrlTrailing(raw: string): { url: string; trailing: string } {
  let url = raw;
  let trailing = "";
  while (/[.,;:!?)]$/.test(url)) {
    const last = url[url.length - 1];
    if (last === ")" && (url.match(/\(/g)?.length ?? 0) >= (url.match(/\)/g)?.length ?? 0)) break;
    trailing = last + trailing;
    url = url.slice(0, -1);
  }
  return { url, trailing };
}

/** Human-readable display label for a bare URL (strips https:// and trailing slash). */
export function compactUrlLabel(url: string): string {
  return url.replace(/^https?:\/\/(?:www\.)?/i, "").replace(/\/$/, "");
}

/** Parse inline **bold**, [label](https://...) markdown links, bare https:// URLs, and emails. */
export function parseInlineTokens(line: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const pattern =
    /\*\*([^*\n]+?)\*\*|\[([^\]\n]+)\]\((https:\/\/[^)\s]+)\)|(https:\/\/[^\s<>]+)|\b([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})\b/gi;
  let lastIndex = 0;

  for (const match of line.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      tokens.push({ type: "text", text: line.slice(lastIndex, index) });
    }

    if (match[1] !== undefined) {
      tokens.push({ type: "bold", text: match[1] });
    } else if (match[2] !== undefined && match[3] !== undefined) {
      const { url } = splitUrlTrailing(match[3]);
      if (isSafeHref(url)) {
        tokens.push({ type: "link", label: match[2], href: url });
      } else {
        tokens.push({ type: "text", text: match[2] });
      }
    } else if (match[4] !== undefined) {
      const { url, trailing } = splitUrlTrailing(match[4]);
      if (isSafeHref(url)) {
        tokens.push({ type: "link", label: compactUrlLabel(url), href: url });
        if (trailing) tokens.push({ type: "text", text: trailing });
      } else {
        tokens.push({ type: "text", text: match[4] });
      }
    } else if (match[5] !== undefined) {
      const href = `mailto:${match[5]}`;
      if (isSafeHref(href)) {
        tokens.push({ type: "link", label: match[5], href });
      } else {
        tokens.push({ type: "text", text: match[5] });
      }
    }

    lastIndex = index + match[0].length;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: "text", text: line.slice(lastIndex) });
  }

  return tokens.length ? tokens : [{ type: "text", text: line }];
}

/** Disclaimers the model appends (MLS, tax/legal) render as small fine print, not body text. */
const FINE_PRINT_RE =
  /^\*?\s*(?:MLS information is deemed reliable|La información (?:del )?MLS se considera fiable|This is general information only|Esta es información general)/i;

export function isFinePrint(paragraph: string): boolean {
  const t = paragraph.trim();
  return FINE_PRINT_RE.test(t) || /^\*[^*].*[^*]\*$/.test(t);
}

/** Remove single-asterisk italics (*text*) that the chat does not style, keeping **bold**. */
export function stripItalics(text: string): string {
  return text.replace(/(^|[^*])\*(?!\s)([^*\n]+?)\*(?!\*)/g, "$1$2");
}

const BULLET_LINE_RE = /^[ \t]*(?:[-*•]|\d+[.)])[ \t]+(.+)$/;

/** Parse an assistant message into clean paragraphs and bullet lists. */
export function parseAssistantMessage(raw: string): MessageBlock[] {
  const normalized = raw.replace(/\r\n?/g, "\n").trim();
  if (!normalized) return [];

  const blocks: MessageBlock[] = [];
  const lines = normalized.split("\n");
  let paragraphLines: string[] = [];
  let listItems: InlineToken[][] = [];

  const flushParagraph = () => {
    if (!paragraphLines.length) return;
    const text = paragraphLines.join(" ");
    const note = isFinePrint(text);
    blocks.push({ type: note ? "note" : "paragraph", tokens: parseInlineTokens(stripItalics(text)) });
    paragraphLines = [];
  };

  const flushList = () => {
    if (!listItems.length) return;
    blocks.push({ type: "list", items: listItems });
    listItems = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const bullet = line.match(BULLET_LINE_RE);
    if (bullet) {
      flushParagraph();
      listItems.push(parseInlineTokens(stripItalics(bullet[1].trim())));
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();

  return blocks;
}

export type PersistedGate = "register" | "handoff" | "ip_daily" | "global_daily" | null;

export interface PersistedChatState {
  sessionToken: string | null;
  history: ChatMessage[];
  turnsLeft: number | null;
  registered: boolean;
  gate: PersistedGate;
  handoffDone: boolean;
  pendingInput: string;
}

export function sanitizePersistedChatState(raw: unknown, activeToken: string | null): PersistedChatState | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const token = typeof obj.sessionToken === "string" ? obj.sessionToken : null;
  // Only restore history tied to the active session token (or an active tokenless limit state).
  if (activeToken && token && token !== activeToken) return null;
  const rawHistory = Array.isArray(obj.history) ? obj.history : [];
  const history: ChatMessage[] = rawHistory
    .filter(
      (m): m is ChatMessage =>
        Boolean(m) &&
        typeof m === "object" &&
        ((m as ChatMessage).role === "user" || (m as ChatMessage).role === "assistant") &&
        typeof (m as ChatMessage).content === "string" &&
        (m as ChatMessage).content.trim().length > 0,
    )
    .slice(-32);
  const validGates: PersistedGate[] = ["register", "handoff", "ip_daily", "global_daily", null];
  const gate = validGates.includes(obj.gate as PersistedGate) ? (obj.gate as PersistedGate) : null;
  const turnsLeft = typeof obj.turnsLeft === "number" && Number.isFinite(obj.turnsLeft) ? obj.turnsLeft : null;
  const registered = Boolean(obj.registered);
  const handoffDone = Boolean(obj.handoffDone);
  const pendingInput = typeof obj.pendingInput === "string" ? obj.pendingInput.slice(0, 600) : "";

  if (!history.length && !gate && !handoffDone) return null;
  return { sessionToken: token ?? activeToken, history, turnsLeft, registered, gate, handoffDone, pendingInput };
}
