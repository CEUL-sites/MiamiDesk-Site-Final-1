import { useEffect, useRef, useState } from "react";

const SRC = "/videos/portal-hero-globe.mp4";
const POSTER = "/images/portal-hero-poster.webp";

/**
 * Portal hero backdrop: opens on a luxury home at dusk, then light travels out
 * from Miami across the map and resolves into a globe. Plays once and holds on
 * the globe. Reduced-motion and data-saver visitors keep the still poster.
 */
export function PortalHeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const c = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const light = Boolean(c?.saveData) || /(^|-)2g$/.test(c?.effectiveType ?? "");
    if (!reduce && !light) setPlay(true);
  }, []);

  useEffect(() => {
    if (play) ref.current?.play().catch(() => {});
  }, [play]);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-20">
      <img src={POSTER} alt="" className="h-full w-full object-cover" fetchPriority="high" />
      {play && (
        <video
          ref={ref}
          src={SRC}
          poster={POSTER}
          muted
          playsInline
          autoPlay
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
