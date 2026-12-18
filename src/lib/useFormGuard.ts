import { useCallback, useRef } from "react";

// Keep floating controls off the form while it occupies the lower screen.
export function useFormGuard() {
  const observer = useRef<IntersectionObserver | null>(null);
  return useCallback((element: HTMLDivElement | null) => {
    observer.current?.disconnect();
    if (!element || typeof IntersectionObserver === "undefined") return;
    observer.current = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-protect-intake", entry.isIntersecting);
    }, { rootMargin: "-45% 0px 0px 0px" });
    observer.current.observe(element);
  }, []);
}
