// No router hooks here: tests/hero-address-transfer.test.ts renders Hero
// through a minimal hook dispatcher without context support.
//
// Only src/pages/GilmarSpainPage.tsx, which no route uses today, still draws the
// House Bot figure and its speech bubble.
// Any other caller gets the card for Carlos's AI assistant.
//
// It sits in normal document flow below the hero CTAs (never absolutely
// positioned), so it cannot overlap a headline or CTA at any width.

import { useEffect, useState, type KeyboardEvent } from "react";
import { openMiamiDeskChat } from "../../lib/miamiDeskChat";
import { trackMicroConversion } from "../../lib/analytics";
import { AssistantCard } from "../assistant/AssistantCard";
import { HouseBotStage } from "./HouseBotStage";
import { BUBBLE_COPY, COMPLIANCE_FOOTER, DESKTOP_MIN_WIDTH, UI_COPY, type HouseBotLang, type HouseBotVariant } from "./houseBotModel";

export function activateOnKey(e: KeyboardEvent<HTMLElement>, fn: () => void) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
}

interface HouseBotHeroProps {
  variant: HouseBotVariant;
  /** Page language. Spanish pages pass "es"; Global Desk passes its in-page toggle. */
  lang?: HouseBotLang;
  tone?: "dark" | "light";
  className?: string;
}

export function HouseBotHero(props: HouseBotHeroProps) {
  return props.variant === "globalDesk" ? <HouseFigure {...props} /> : <AssistantCard lang={props.lang} location={props.variant} />;
}

function HouseFigure({ variant, lang = "en", tone = "dark", className = "" }: HouseBotHeroProps) {
  const line = BUBBLE_COPY[lang];
  const ui = UI_COPY[lang];
  const [unavailable, setUnavailable] = useState(false);
  const [size, setSize] = useState(112);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`);
    const on = () => setSize(mq.matches ? 112 : 64);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Rendered-image path (phones): wave hello once the page has loaded.
  const [greet, setGreet] = useState(0);
  useEffect(() => {
    if (typeof document === "undefined" || typeof window.addEventListener !== "function") return;
    let t = 0;
    const go = () => (t = window.setTimeout(() => setGreet(1), 600));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      window.clearTimeout(t);
    };
  }, []);

  if (unavailable) return null;

  const open = () => {
    trackMicroConversion("housebot_open", { location: `hero_${variant}`, lang });
    openMiamiDeskChat();
  };

  const bubble =
    tone === "dark"
      ? "border-gold/35 bg-navy-deep/85 text-white/90"
      : "border-gold/40 bg-white/95 text-navy-deep";
  const fine = tone === "dark" ? "text-white/65" : "text-navy-deep/70";

  return (
    <div data-housebot-hero className={`mt-5 flex items-center gap-2.5 md:mt-6 md:gap-4 ${className}`}>
      <div
        role="button"
        tabIndex={0}
        aria-label={ui.openLabel}
        onClick={open}
        onKeyDown={(e) => activateOnKey(e, open)}
        className="shrink-0 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
      >
        <div className="housebot-float">
          <HouseBotStage mode="hero" size={size} greetSignal={greet} onUnavailable={() => setUnavailable(true)} />
        </div>
      </div>
      <div className={`relative max-w-sm rounded-xl border px-3 py-2.5 text-left shadow-xl backdrop-blur-sm md:px-4 md:py-3 ${bubble}`}>
        <span
          aria-hidden="true"
          className={`absolute -left-[7px] top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l ${bubble}`}
        />
        <p className="relative font-sans text-[13px] leading-snug md:text-sm">{line}</p>
        <p className={`relative mt-1.5 font-sans text-xs leading-snug md:mt-2 md:font-mono md:text-xs md:uppercase md:tracking-[0.08em] ${fine}`}>
          {ui.aiDisclosure} {COMPLIANCE_FOOTER}
        </p>
      </div>
    </div>
  );
}
