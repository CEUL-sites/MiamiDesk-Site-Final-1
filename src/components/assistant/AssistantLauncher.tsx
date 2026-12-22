// The site-wide button that opens Carlos's AI assistant.
//
// Small and still: Carlos's photograph and two short lines that say it is an
// AI assistant. No character, no tips, no travelling, no notification dots.
// It rests in the lower right corner, above the WhatsApp button and the phone
// action bar, and only where the page leaves free space (launcherModel.ts).

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { trackMicroConversion } from "../../lib/analytics";
import { openMiamiDeskChat, subscribeMiamiDeskChat } from "../../lib/miamiDeskChat";
import { ASSISTANT_PHOTO, IDENTITY } from "./assistantIdentity";
import { LAUNCHER_DISMISS_KEY, bottomReserve, freeTop, isLauncherSuppressedRoute, type Box } from "./launcherModel";
import type { AssistantLang } from "./registrationModel";
import { usePageLang } from "./usePageLang";
import "./assistant.css";

/** Fired by "Hide the assistant button" inside the dialog. */
export const LAUNCHER_HIDE_EVENT = "assistant-launcher-hide";

const INTERACTIVE = "a[href],button,input:not([type=hidden]),select,textarea,summary,label,iframe,video,[role=button],[contenteditable=true]";
const SETTLE_MS = 180;
const FADE_MS = 180;
/** Sections slide in and images arrive just after a stop, so the spot is checked again. */
const RECHECK_MS = [500, 1000];

function isHiddenByVisitor(): boolean {
  try {
    return sessionStorage.getItem(LAUNCHER_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

const EVERYWHERE: Box = { top: -Infinity, bottom: Infinity, left: -Infinity, right: Infinity };
const meet = (a: Box, b: Box): Box => ({
  top: Math.max(a.top, b.top), bottom: Math.min(a.bottom, b.bottom), left: Math.max(a.left, b.left), right: Math.min(a.right, b.right),
});

/**
 * The part of the screen where this element's content can be seen, or null when
 * it is not shown at all: a closed answer, a hidden slide, text for screen
 * readers only. Something still fading in counts: it will be there in a moment.
 */
function seenThrough(el: Element): Box | null {
  if (typeof el.checkVisibility === "function" && !el.checkVisibility()) return null;
  let area = EVERYWHERE;
  for (let node: Element | null = el; node && node !== document.body; node = node.parentElement) {
    const s = getComputedStyle(node);
    if (s.visibility === "hidden" || s.display === "none" || (s.opacity === "0" && s.pointerEvents === "none")) return null;
    if (s.overflowX !== "visible" || s.overflowY !== "visible") area = meet(area, node.getBoundingClientRect());
    if (s.position === "fixed") break;
  }
  return area;
}

/** Everything readable or clickable in the column the launcher could use. */
function obstaclesIn(column: Box, self: HTMLElement): Box[] {
  const boxes: Box[] = [];
  // More than two pixels, so text kept for screen readers does not count.
  const touches = (r: Box) =>
    r.right - r.left > 2 && r.bottom - r.top > 2 &&
    r.right > column.left - 8 && r.left < column.right + 8 && r.bottom > column.top - 80 && r.top < column.bottom + 80;
  const add = (r: DOMRect, view: Box) => {
    const seen = meet(r, view);
    if (touches(seen)) boxes.push(seen);
  };

  for (const el of document.querySelectorAll(INTERACTIVE)) {
    if (self.contains(el)) continue;
    const r = el.getBoundingClientRect();
    const view = touches(r) ? seenThrough(el) : null;
    if (view) add(r, view);
  }

  // Text is measured line by line, so the empty end of a short line is free space.
  // Whole sections far off screen are passed over: on a long page that is most of the work.
  const farAway = (r: DOMRect) => r.height > 0 && (r.bottom < column.top - 400 || r.top > column.bottom + 400);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, (node) => {
    if (node.nodeType === Node.TEXT_NODE) return NodeFilter.FILTER_ACCEPT;
    const skip = /^(SECTION|ARTICLE|FOOTER)$/.test((node as Element).tagName) && farAway((node as Element).getBoundingClientRect());
    return skip ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
  });
  const range = document.createRange();
  let parent: Element | null = null;
  let view: Box | null = null;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement || !node.textContent?.trim()) continue;
    if (node.parentElement !== parent) {
      parent = node.parentElement;
      view = touches(parent.getBoundingClientRect()) && !self.contains(parent) ? seenThrough(parent) : null;
    }
    if (!view) continue;
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) add(r, view);
  }
  return boxes;
}

/** The photograph and, in plain sight beside it, the words that say it is an AI assistant. */
export function AssistantLauncherButton({ lang, onOpen }: { lang: AssistantLang; onOpen: () => void }) {
  const t = IDENTITY[lang];
  return (
    <button type="button" className="ca-launcher-button" aria-label={t.launcherLabel} aria-haspopup="dialog" onClick={onOpen}>
      <img src={ASSISTANT_PHOTO} alt="" width="40" height="40" />
      <span>
        {t.launcherTop}
        <br />
        {t.launcherBottom}
      </span>
    </button>
  );
}

export function AssistantLauncher() {
  const { pathname } = useLocation();
  const lang = usePageLang();
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [spot, setSpot] = useState<{ top: number; shown: boolean } | null>(null);
  const spotRef = useRef(spot);
  spotRef.current = spot;
  const suppressed = isLauncherSuppressedRoute(pathname);

  useEffect(() => {
    // Not part of the prerendered HTML: it needs the real page to find its place.
    setHidden(isHiddenByVisitor() || Boolean(navigator.webdriver));
    const dismiss = () => setHidden(true);
    window.addEventListener(LAUNCHER_HIDE_EVENT, dismiss);
    return () => window.removeEventListener(LAUNCHER_HIDE_EVENT, dismiss);
  }, []);
  useEffect(() => subscribeMiamiDeskChat(setChatOpen), []);

  const moving = useRef(0);
  const hide = useCallback(() => {
    window.clearTimeout(moving.current);
    setSpot((s) => (s?.shown ? { ...s, shown: false } : s));
  }, []);

  /** The lowest free position now, or null. With `only`, whether that one position is still free. */
  const findTop = useCallback((only?: number): number | null => {
    const el = ref.current;
    const r = el?.getBoundingClientRect();
    if (!el || !r?.width) return null;
    const active = document.activeElement;
    if (active?.matches("input,textarea,select") && !el.contains(active)) return null;
    const vh = window.innerHeight;
    // Never above the middle of the screen: it is a corner button, not a banner.
    const minTop = only ?? Math.round(vh * 0.42);
    const maxTop = only ?? vh - r.height - bottomReserve(window.innerWidth);
    const column: Box = { left: r.left, right: r.right, top: minTop, bottom: Math.min(vh - 2, maxTop + r.height) };
    return freeTop({ left: r.left, right: r.right, height: r.height }, obstaclesIn(column, el), minTop, maxTop);
  }, []);

  /** Shows the launcher at its spot. It never slides: it fades out, then in at the new place. */
  const place = useCallback(() => {
    const top = findTop();
    if (top === null) return hide();
    const now = spotRef.current;
    if (!now?.shown) return setSpot({ top, shown: true });
    if (now.top !== top) {
      hide();
      moving.current = window.setTimeout(() => setSpot({ top, shown: true }), FADE_MS);
    }
  }, [findTop, hide]);

  useEffect(() => {
    if (hidden || chatOpen || suppressed) return;
    let timers: number[] = [];
    let lastCheck = 0;
    const clear = () => timers.forEach((t) => window.clearTimeout(t));
    const settle = (delay = SETTLE_MS) => {
      clear();
      timers = [delay, ...RECHECK_MS.map((ms) => delay + ms)].map((ms) => window.setTimeout(place, ms));
    };
    const onScroll = () => {
      // Text runs under it on a phone, so it steps aside while the page moves.
      // Large screens have margins: it stays unless something reaches it.
      const now = spotRef.current;
      if (window.innerWidth < 1024) hide();
      else if (now?.shown && performance.now() - lastCheck > 100) {
        lastCheck = performance.now();
        if (findTop(now.top) === null) hide();
      }
      settle();
    };
    const onChange = () => settle();
    settle(700);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("focusin", onChange);
    document.addEventListener("focusout", onChange);
    // Opened accordions, rotating reviews and bars that slide in all change the free space.
    const recheck = window.setInterval(() => !document.hidden && place(), 1500);
    return () => {
      clear();
      window.clearTimeout(moving.current);
      window.clearInterval(recheck);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("focusin", onChange);
      document.removeEventListener("focusout", onChange);
    };
  }, [hidden, chatOpen, suppressed, pathname, lang, place, findTop, hide]);

  if (hidden || suppressed || chatOpen) return null;

  return (
    <div
      ref={ref}
      data-floating-consultation
      data-housebot-dock
      data-assistant-launcher
      className="ca-launcher"
      data-resting={spot?.shown || undefined}
      style={spot ? { top: spot.top, bottom: "auto" } : undefined}
    >
      <AssistantLauncherButton
        lang={lang}
        onOpen={() => {
          trackMicroConversion("assistant_open", { location: "launcher", lang });
          openMiamiDeskChat();
        }}
      />
    </div>
  );
}
