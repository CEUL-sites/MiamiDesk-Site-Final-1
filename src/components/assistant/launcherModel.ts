// Where the launcher may rest. Pure geometry; AssistantLauncher.tsx measures the
// page and tests/assistant-registration.test.ts checks these rules.
//
// The launcher never sits on a form field, a button, a link or a line of text.
// When the page has no free space it stays hidden until the visitor scrolls to
// a place that has some.

export interface Box {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export const LAUNCHER_DISMISS_KEY = "assistant-launcher-hidden";
/** Always kept free at the bottom: the phone action bar, or the WhatsApp button on large screens. */
export const bottomReserve = (viewportWidth: number) => (viewportWidth >= 1024 ? 104 : 88);
/** Clear space kept between the launcher and anything readable or clickable. */
export const LAUNCHER_GAP = 8;

/** Post-conversion pages never show it. */
export function isLauncherSuppressedRoute(path: string): boolean {
  const p = path.replace(/\/+$/, "") || "/";
  return p.startsWith("/thanks/") || p.startsWith("/es/gracias/");
}

const overlaps = (a: Box, b: Box, gap: number) =>
  a.left < b.right + gap && a.right > b.left - gap && a.top < b.bottom + gap && a.bottom > b.top - gap;

/**
 * The lowest free top position for a launcher of this size, or null when every
 * position between minTop and maxTop would cover something.
 */
export function freeTop(
  size: { left: number; right: number; height: number },
  obstacles: Box[],
  minTop: number,
  maxTop: number,
  gap = LAUNCHER_GAP,
): number | null {
  let top = maxTop;
  while (top >= minTop) {
    const box: Box = { top, bottom: top + size.height, left: size.left, right: size.right };
    const hits = obstacles.filter((o) => overlaps(box, o, gap));
    if (!hits.length) return Math.round(top);
    // Jump just above the highest thing in the way.
    top = Math.min(...hits.map((o) => o.top)) - gap - size.height - 0.5;
  }
  return null;
}
