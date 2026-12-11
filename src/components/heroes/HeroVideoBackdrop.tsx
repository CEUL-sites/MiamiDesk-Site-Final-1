import { useEffect, useState } from "react";
import { LazyVideo } from "../LazyVideo";
import "./hero-video.css";

/**
 * Full-bleed responsive photographic & video backdrop for page heroes.
 *
 * Performance contract (the LCP budget depends on it):
 * - The responsive <picture> poster <img> is the first paint and the LCP element.
 *   It carries fetchPriority="high" and explicit width/height for zero CLS.
 * - Video-backed heroes mount LazyVideo in `idle` mode only in real browsers
 *   outside prerendering, and skip video entirely on prefers-reduced-motion,
 *   data-saver, or 2g connections so those visitors keep the crisp .webp photo.
 * - Poster-led heroes ("new-construction", "contact", or `posterOnly`) never
 *   request an .mp4 and instead apply a subtle Ken Burns settle honoring
 *   prefers-reduced-motion.
 */
export type HeroVideoName =
  | "home"
  | "sellers"
  | "buyers"
  | "markets"
  | "global"
  | "new-construction"
  | "contact";

export type HeroPoster = { src: string; width: number; height: number };

export type HeroBackdropScrim = "side" | "center" | "bottom" | "none";

export interface HeroVideoBackdropProps {
  name: HeroVideoName;
  position?: string;
  /** Use the vertical phone cut below 768px. Set false to center-crop the landscape clip instead. */
  mobileCut?: boolean;
  /** "side" for left-aligned copy (default); "center" for centered copy (New Construction, Spanish pages);
   *  "bottom" for horizon-anchored copy; "none" when the page layers its own scrim. */
  scrim?: HeroBackdropScrim;
  /** Optional desktop poster override with explicit intrinsic dimensions. */
  desktopPoster?: HeroPoster;
  /** Phone-only (<768px) poster override, e.g. a centre crop matching the page's mobile art box. */
  mobilePoster?: HeroPoster;
  /** Force poster-only mode without mounting video. Defaults to true for poster-led backdrops. */
  posterOnly?: boolean;
  /** Apply subtle Ken Burns settle on poster-led backdrops (honors prefers-reduced-motion). Defaults to true when poster-only. */
  kenBurns?: boolean;
}

type BackdropMeta = {
  hasVideo: boolean;
  hasMobileVideo: boolean;
  desktop: { width: number; height: number };
  mobile: HeroPoster;
};

const BACKDROP_META: Record<HeroVideoName, BackdropMeta> = {
  home: {
    hasVideo: true,
    hasMobileVideo: true,
    desktop: { width: 1600, height: 900 },
    mobile: { src: "/images/hero/home-mobile.webp", width: 720, height: 1180 },
  },
  sellers: {
    hasVideo: true,
    hasMobileVideo: false,
    desktop: { width: 1600, height: 900 },
    mobile: { src: "/images/hero/sellers-mobile-crop.webp", width: 768, height: 720 },
  },
  buyers: {
    hasVideo: true,
    hasMobileVideo: true,
    desktop: { width: 1600, height: 900 },
    mobile: { src: "/images/hero/buyers-mobile.webp", width: 720, height: 1180 },
  },
  markets: {
    hasVideo: true,
    hasMobileVideo: true,
    desktop: { width: 1600, height: 900 },
    mobile: { src: "/images/hero/markets-mobile.webp", width: 720, height: 1180 },
  },
  global: {
    hasVideo: true,
    hasMobileVideo: true,
    desktop: { width: 1600, height: 900 },
    mobile: { src: "/images/hero/global-mobile.webp", width: 720, height: 1180 },
  },
  "new-construction": {
    hasVideo: false,
    hasMobileVideo: false,
    desktop: { width: 1600, height: 900 },
    mobile: { src: "/images/hero/new-construction-mobile.webp", width: 720, height: 1180 },
  },
  contact: {
    hasVideo: false,
    hasMobileVideo: false,
    desktop: { width: 1600, height: 900 },
    mobile: { src: "/images/hero/contact-mobile.webp", width: 720, height: 1180 },
  },
};

const MOBILE_QUERY = "(max-width: 767px)";

function shouldSkipBackdropVideo(): boolean {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  }
  if (typeof navigator !== "undefined") {
    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn && (Boolean(conn.saveData) || /(^|-)2g$/.test(conn.effectiveType ?? ""))) {
      return true;
    }
  }
  return false;
}

export function HeroVideoBackdrop({
  name,
  position = "center",
  mobileCut = true,
  scrim = "side",
  desktopPoster,
  mobilePoster,
  posterOnly,
  kenBurns,
}: HeroVideoBackdropProps) {
  const meta = BACKDROP_META[name];
  const isPosterOnly = posterOnly ?? !meta.hasVideo;
  const useKenBurns = kenBurns ?? isPosterOnly;

  const [isMobile, setIsMobile] = useState(false);
  // The clip mounts only in a real browser document when motion & bandwidth permit.
  const [canMountVideo, setCanMountVideo] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    // react-snap (puppeteer) sets navigator.webdriver during prerender. Keep the clip out of the
    // snapshot so the static HTML carries only the responsive poster, never a <video src preload>.
    if (typeof navigator !== "undefined" && navigator.webdriver) return;
    if (!isPosterOnly && !shouldSkipBackdropVideo()) {
      setCanMountVideo(true);
    }
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia(MOBILE_QUERY);
    setIsMobile(query.matches);
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, [isPosterOnly]);

  const resolvedDesktop: HeroPoster = desktopPoster ?? {
    src: `/images/hero/${name}.webp`,
    width: meta.desktop.width,
    height: meta.desktop.height,
  };
  const phonePoster: HeroPoster | null = mobilePoster ?? (mobileCut ? meta.mobile : null);
  const poster = isMobile && phonePoster ? phonePoster.src : resolvedDesktop.src;
  const useMobileVideo = isMobile && mobileCut && meta.hasMobileVideo;
  const videoSrc = useMobileVideo ? `/videos/hero/${name}-mobile.mp4` : `/videos/hero/${name}.mp4`;

  const backdropClass = [
    "hero-video-backdrop",
    scrim === "center" ? "hero-video-backdrop--center" : "",
    scrim === "bottom" ? "hero-video-backdrop--bottom" : "",
    isPosterOnly ? "hero-video-backdrop--poster-led" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const imgClass = useKenBurns ? "hero-video-media hero-video-media--kenburns" : "hero-video-media";

  return (
    <div className={backdropClass} aria-hidden="true">
      <picture>
        {phonePoster && (
          <source media={MOBILE_QUERY} srcSet={phonePoster.src} width={phonePoster.width} height={phonePoster.height} />
        )}
        <img
          className={imgClass}
          src={resolvedDesktop.src}
          width={resolvedDesktop.width}
          height={resolvedDesktop.height}
          alt=""
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition: position }}
        />
      </picture>
      {!isPosterOnly && canMountVideo && (
        <LazyVideo
          src={videoSrc}
          poster={poster}
          idle
          className="hero-video-media hero-video-clip"
          style={{ objectPosition: position }}
        />
      )}
      {scrim !== "none" && <div className="hero-video-scrim" />}
    </div>
  );
}
