// The window for Carlos's AI assistant. Mounted once in main.tsx; the
// conversation itself (AssistantPanel) loads the first time it opens.
//
// Phones: a full sheet that behaves as a modal. Larger screens: a corner panel
// that leaves the page usable. Escape closes it and focus goes back to where
// the visitor was.

import { X } from "lucide-react";
import { Suspense, lazy, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useLocation } from "react-router-dom";
import { closeMiamiDeskChat, subscribeMiamiDeskChat } from "../../lib/miamiDeskChat";
import { ASSISTANT_PHOTO, COMPLIANCE_FOOTER, IDENTITY } from "./assistantIdentity";
import { LAUNCHER_DISMISS_KEY } from "./launcherModel";
import { LAUNCHER_HIDE_EVENT } from "./AssistantLauncher";
import type { AssistantLang } from "./registrationModel";
import { usePageLang } from "./usePageLang";
import "./assistant.css";

const AssistantPanel = lazy(() => import("./AssistantPanel").then((m) => ({ default: m.AssistantPanel })));

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),textarea:not([disabled]),select:not([disabled]),summary,[tabindex="0"]';

/** Always in view while the window is open: the photograph, the name, and that it is not Carlos in person. */
export function AssistantHeader({ lang, onClose }: { lang: AssistantLang; onClose: () => void }) {
  const t = IDENTITY[lang];
  return (
    <header className="ca-header">
      <img src={ASSISTANT_PHOTO} alt="" width="44" height="44" />
      <div>
        <h2 id="ca-title">{t.title}</h2>
        <p id="ca-subtitle">{t.subtitle}</p>
      </div>
      <button type="button" className="ca-close" onClick={onClose} aria-label={t.close}>
        <X size={20} aria-hidden="true" />
      </button>
    </header>
  );
}

export function AssistantDialog() {
  const { pathname } = useLocation();
  const lang = usePageLang();
  const t = IDENTITY[lang];
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(
    () =>
      subscribeMiamiDeskChat((next) => {
        if (next) returnFocus.current = document.activeElement as HTMLElement | null;
        setOpen(next);
      }),
    [],
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setSheet(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMiamiDeskChat();
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      // The launcher unmounts while the window is open, so it is found again by name.
      window.setTimeout(() => {
        const previous = returnFocus.current;
        const target = previous?.isConnected && previous !== document.body ? previous : document.querySelector<HTMLElement>("[data-assistant-launcher] button");
        target?.focus({ preventScroll: true });
      }, 0);
    };
  }, [open]);

  // A phone sheet covers the page, so the page behind it must not scroll.
  useEffect(() => {
    if (!open || !sheet) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [open, sheet]);

  useEffect(() => closeMiamiDeskChat(), [pathname]);

  if (!open) return null;

  const keepFocusInside = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!sheet || e.key !== "Tab" || !panelRef.current) return;
    const items = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const hideLauncher = () => {
    try {
      sessionStorage.setItem(LAUNCHER_DISMISS_KEY, "1");
    } catch {
      /* storage blocked: hidden for this page only */
    }
    window.dispatchEvent(new Event(LAUNCHER_HIDE_EVENT));
    closeMiamiDeskChat();
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal={sheet}
      aria-labelledby="ca-title"
      aria-describedby="ca-subtitle"
      lang={lang}
      tabIndex={-1}
      className="ca-dialog"
      onKeyDown={keepFocusInside}
    >
      <AssistantHeader lang={lang} onClose={closeMiamiDeskChat} />
      <Suspense fallback={<div className="ca-body" aria-busy="true" />}>
        <AssistantPanel key={lang} lang={lang} pagePath={pathname} />
      </Suspense>
      <footer className="ca-footer">
        <p>
          {t.disclosure} {COMPLIANCE_FOOTER}
        </p>
        <button type="button" onClick={hideLauncher}>
          {t.hide}
        </button>
      </footer>
    </div>
  );
}
