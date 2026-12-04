import { useEffect, useRef, useState, type Ref, type VideoHTMLAttributes } from "react";

/**
 * A muted, looping, autoplaying <video> that does not fetch its file until it
 * comes near the viewport. `autoPlay` overrides `preload`, so a plain autoplay
 * video below the fold downloads in full (several MB) during first load and
 * competes with the page's own JS for bandwidth. The poster still renders
 * immediately; only the `src` is deferred.
 */
export function InViewVideo({
  src,
  ref,
  rootMargin = "300px",
  ...rest
}: VideoHTMLAttributes<HTMLVideoElement> & {
  src: string;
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

  return <video ref={setRefs} {...rest} src={load ? src : undefined} preload={load ? rest.preload : "none"} />;
}
