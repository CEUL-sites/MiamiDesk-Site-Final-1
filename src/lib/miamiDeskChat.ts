// Single open/close handle for Carlos's AI assistant.
//
// Every entry point (launcher, page cards, film button) calls
// openMiamiDeskChat(); the dialog mounted once in main.tsx subscribes. A caller
// may name where to start: a registration topic, or "ask" for a question.

export type AssistantStart = "sell" | "value" | "global" | "buy" | "refer" | "talk" | "ask";
type Listener = (open: boolean) => void;

const STARTS: AssistantStart[] = ["sell", "value", "global", "buy", "refer", "talk", "ask"];

let isOpen = false;
let start: AssistantStart | null = null;
const listeners = new Set<Listener>();

function emit() {
  for (const l of listeners) l(isOpen);
}

/** Safe to pass straight to onClick: a click event is not a start point. */
export function openMiamiDeskChat(from?: unknown): void {
  if (isOpen) return;
  start = STARTS.includes(from as AssistantStart) ? (from as AssistantStart) : null;
  isOpen = true;
  emit();
}

/** Where the caller asked to start, until the dialog closes. */
export function assistantStart(): AssistantStart | null {
  return start;
}

export function closeMiamiDeskChat(): void {
  if (!isOpen) return;
  isOpen = false;
  start = null;
  emit();
}

export function isMiamiDeskChatOpen(): boolean {
  return isOpen;
}

export function subscribeMiamiDeskChat(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
