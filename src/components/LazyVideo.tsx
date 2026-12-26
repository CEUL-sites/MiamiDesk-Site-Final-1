import { useEffect, useRef, useState, type CSSProperties } from "react";

interface LazyVideoProps {
  /** Path to the .mp4 source. */
  src: string;
  className?: string;
  style?: CSSProperties;
  /** Optional poster image shown before the video loads. */
  poster?: string;
  /**
   * Eagerly load + play as soon as mounted (use for above-the-fold hero videos).
   * Default false: the video only fetches + plays once it scrolls into view.
   */
  eager?: boolean;
  /**
   * Defer until the window `load` event plus an idle callback. Use for
   * decorative above-the-fold backdrops (low-opacity hero washes): they are in
   * view from first paint, so the IntersectionObserver path would fetch them
   * immediately and compete with LCP and the lead form. `idle` lets the page
   * finish first; the backdrop fades in a moment later. Takes precedence over
   * the in-view observer; ignored if `eager` is set.
   */
  idle?: boolean;
  /** Margin around the viewport that counts as "in view" — preloads just before. */
  rootMargin?: string;
  /** Visible media can be played manually when autoplay is unavailable. */
  controls?: boolean;
  label?: string;
}

/**
 * Bandwidth-friendly background video.
 *
 * The site ships ~13MB of decorative video. Loading it all on first paint tanks
 * mobile load time — and most of it lives below the fold. LazyVideo defers each
 * clip: `preload="none"` means the browser fetches nothing until the element is
 * near the viewport, at which point we attach the source and autoplay it. When
 * it scrolls away we pause to free the decoder. Hero clips can opt into `eager`.
 *
 * Behaviour matches the previous inline tags: muted, looped, inline, decorative
 * (aria-hidden), object-cover via className.
 */
/**
 * Skip heavy decorative video on data-saver or slow (2g) connections —
 * these clips are purely decorative, so on constrained mobile links we
 * leave the navy background in place rather than spend the user's data and
 * delay first paint. Safe during SSR/prerender (navigator.connection is
 * absent in Node → returns false, so the prerendered markup is unchanged).
 */
function prefersLightMedia(): boolean {
  if (typeof navigator === "undefined") return false;
  const c = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!c) return false;
  return Boolean(c.saveData) || /(^|-)2g$/.test(c.effectiveType ?? "");
}

/**
 * Honor the OS "reduce motion" setting: decorative autoplay video is motion the
 * user has asked to avoid, so we leave the poster frame in place instead. Safe
 * during SSR/prerender (matchMedia absent in Node → false).
 */
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Don't load/animate decorative video on data-saver, slow links, or reduce-motion.
 * Nor while prerendering: a source written into the static HTML downloads on
 * arrival, and again when React replaces the page.
 */
export function shouldSkipVideo(): boolean {
  if (typeof navigator !== "undefined" && navigator.userAgent === "ReactSnap") return true;
  return prefersLightMedia() || prefersReducedMotion();
}

/**
 * Every clip in public/videos has a matching still in public/images/posters
 * (same basename, .jpg — regenerate with a frame grab if clips change). The
 * poster guarantees the slot is never an empty box: it shows on data-saver and
 * reduce-motion visitors, before the clip buffers, and when autoplay is blocked
 * (e.g. iOS Low Power Mode).
 */
function posterFor(src: string): string | undefined {
  const m = src.match(/^\/videos\/(.+)\.mp4$/);
  return m ? `/images/posters/${m[1]}.jpg` : undefined;
}

export function LazyVideo({
  src,
  className,
  style,
  poster,
  eager = false,
  idle = false,
  rootMargin = "300px",
  controls = false,
  label,
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(eager && !shouldSkipVideo());
  const [inView, setInView] = useState(false);
  const resolvedPoster = poster ?? posterFor(src);

  // idle mode — wait for window load, then an idle slot, then activate.
  useEffect(() => {
    if (!idle || eager || shouldSkipVideo()) return;
    let cancelled = false;
    const activate = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
      if (typeof w.requestIdleCallback === "function") {
        w.requestIdleCallback(() => { if (!cancelled) setActive(true); }, { timeout: 3000 });
      } else {
        window.setTimeout(() => { if (!cancelled) setActive(true); }, 1200);
      }
    };
    if (document.readyState === "complete") activate();
    else window.addEventListener("load", activate, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", activate);
    };
  }, [idle, eager]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No IntersectionObserver (old browsers) → just load it.
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      if (!shouldSkipVideo()) setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!idle && !shouldSkipVideo()) setActive(true);
          }
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    const visibility = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (!entry.isIntersecting) el.pause();
    });
    visibility.observe(el);
    return () => { observer.disconnect(); visibility.disconnect(); };
  }, [idle, rootMargin]);

  // Once active, make sure playback (re)starts when it re-enters view.
  useEffect(() => {
    if (active && inView && !shouldSkipVideo() && ref.current) {
      ref.current.muted = true;
      const p = ref.current.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }, [active, inView, src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      aria-hidden={controls ? undefined : true}
      aria-label={controls ? label : undefined}
      controls={controls}
      src={active || controls ? src : undefined}
      preload={active ? "auto" : "none"}
      poster={resolvedPoster}
      className={className}
      style={style}
    />
  );
}
