// Dialog shell for the existing Miami Desk chat. The conversation UI is the
// AiPanel from IntelligenceDesk.tsx (same ai-desk function, same handoff
// flow), lazy-loaded the first time the dialog opens.

import { MessageCircle, X } from "lucide-react";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { closeMiamiDeskChat, subscribeMiamiDeskChat } from "../../lib/miamiDeskChat";
import { CONTACT, isSpainMarketRoute } from "../../constants";
import { trackMicroConversion } from "../../lib/analytics";
import { CHAT_COPY } from "./miamiDeskChatCopy";
import { COMPLIANCE_FOOTER, HOUSEBOT_ASSETS, UI_COPY, langForPath } from "./houseBotModel";

const AiPanel = lazy(() => import("../IntelligenceDesk").then((m) => ({ default: m.AiPanel })));

export function MiamiDeskChatDialog() {
  const { pathname } = useLocation();
  const lang = langForPath(pathname);
  const ui = UI_COPY[lang];
  const [open, setOpen] = useState(false);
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
    if (!open) {
      returnFocus.current?.focus?.();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMiamiDeskChat();
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => {
      // On phones, focusing the input would open the keyboard over the start buttons.
      const wide = window.matchMedia("(min-width: 640px)").matches;
      const input = wide ? panelRef.current?.querySelector<HTMLElement>("input") : null;
      (input ?? panelRef.current)?.focus();
    }, 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  // Close when the route changes.
  useEffect(() => closeMiamiDeskChat(), [pathname]);

  if (!open) return null;

  const copy = CHAT_COPY[lang];
  const phone = isSpainMarketRoute(pathname) ? CONTACT.phoneSpain : CONTACT.phoneUS;

  // Phones: a near-full-height sheet so the composer is never hidden.
  // Desktop: a 400px panel in the corner.
  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby="miami-desk-dialog-title"
      tabIndex={-1}
      className="fixed inset-x-2 bottom-[calc(8px+env(safe-area-inset-bottom)+var(--cookie-banner-h,0px))] top-[calc(8px+env(safe-area-inset-top))] z-[60] flex flex-col overflow-hidden rounded-2xl border border-gold/25 bg-navy-deep text-white shadow-2xl shadow-black/60 sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-[calc(24px+var(--cookie-banner-h,0px))] sm:h-[min(660px,calc(100vh-48px-var(--cookie-banner-h,0px)))] sm:w-[400px]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-navy px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative shrink-0">
            <img src={HOUSEBOT_ASSETS.poster} alt="" width="40" height="40" className="h-10 w-10 rounded-full bg-navy-deep object-contain ring-1 ring-gold/40" />
            <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-navy" />
          </span>
          <div className="min-w-0">
            <p id="miami-desk-dialog-title" className="truncate font-sans text-[15px] font-semibold text-white">
              {ui.chatTitle}
            </p>
            <p className="truncate font-sans text-xs text-white/65">{copy.online}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <a
            href={`https://wa.me/${phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.handoffWhatsapp}
            onClick={() => trackMicroConversion("ai_desk_whatsapp", { location: "header", lang })}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <MessageCircle size={17} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={closeMiamiDeskChat}
            aria-label={ui.closeChatLabel}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
      <Suspense fallback={<div className="flex-1" aria-busy="true" />}>
        <AiPanel lang={lang} pagePath={pathname} variant="dialog" />
      </Suspense>
      <p className="border-t border-white/5 px-4 pb-2.5 pt-2 font-sans text-[10.5px] leading-snug text-white/60">
        {ui.aiDisclosure} {COMPLIANCE_FOOTER}
      </p>
    </div>
  );
}
