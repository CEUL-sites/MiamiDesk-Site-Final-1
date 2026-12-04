import { useEffect, useRef, useState, type Ref, type VideoHTMLAttributes } from "react";

/**
 * A <video> that fetches nothing until it comes near the viewport.
 *
 * `autoPlay` overrides `preload`, so a plain autoplay video below the fold
 * downloads in full (9 MB for the association films) during first load and
 * competes with the hero image and the page's own JS for bandwidth. The
 * `poster` is deferred as well: a poster attribute is fetched as soon as the
 * element exists, so below-the-fold posters also delayed the hero image. The
 * container's own background shows until the element is within `rootMargin`.
 */
export function InViewVideo({
  src,
  poster,
  ref,
  rootMargin = "300px",
  ...rest
}: VideoHTMLAttributes<HTMLVideoElement> & {
  src: string;
  poster?: string;
  ref?: Ref<HTMLVideoElement>;
  rootMargin?: string;
}) {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = localRef.current;
    if (!el || load) return;
    if (typeof IntersectionObserver === "undefined") {
      setLoad(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load, rootMargin]);

  const setRefs = (el: HTMLVideoElement | null) => {
    localRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as { current: HTMLVideoElement | null }).current = el;
  };

  return <video ref={setRefs} {...rest} src={load ? src : undefined} poster={load ? poster : undefined} preload={load ? rest.preload : "none"} />;
}
