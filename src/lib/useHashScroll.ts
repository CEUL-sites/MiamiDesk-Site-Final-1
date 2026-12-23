import { useEffect } from "react";

/**
 * Lands on the section named in the address (for example /sell#contact). These pages mount after the
 * browser has already looked for the anchor, and live MLS data can still move it, so this tries twice
 * and stops as soon as the visitor scrolls, taps or types.
 */
export function useHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    const timers = [150, 900].map((delay) => window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }), delay));
    const stop = () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      events.forEach((name) => window.removeEventListener(name, stop));
    };
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    return stop;
  }, []);
}
