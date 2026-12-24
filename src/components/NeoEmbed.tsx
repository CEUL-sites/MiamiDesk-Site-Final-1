import { useEffect, useRef, useState } from "react";
import { NEO } from "../constants";
import { removeExistingNeoLoader, shouldLoadNeoEmbed } from "../lib/neoEmbed";

export function NeoEmbed({ lang = "en" }: { lang?: "en" | "es" }) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loaderRan = useRef(false);

  useEffect(() => {
    // Keep the third-party loader out of react-snap output. It must execute only
    // after the live iframe exists, otherwise its #NEOiframe lookup can be null
    // during hydration and the inventory never initializes.
    if (!shouldLoadNeoEmbed(window.navigator.userAgent)) return;
    if (!document.getElementById("NEOiframe")) {
      setStatus("error");
      return;
    }

    removeExistingNeoLoader(NEO.key);

    const script = document.createElement("script");
    script.async = true;
    script.src = NEO.loader;
    script.setAttribute("data-neokey", NEO.key);
    script.setAttribute("data-neolang", lang);

    script.onload = () => {
      // The iframe's own load event usually clears the note first; this is the fallback.
      loaderRan.current = true;
      timerRef.current = setTimeout(() => setStatus("ready"), 4000);
    };
    script.onerror = () => setStatus("error");

    document.body.appendChild(script);

    // Hard fallback: if neither onload nor onerror fires within 12 s, show fallback
    const hardTimeout = setTimeout(() => setStatus((s) => (s === "loading" ? "error" : s)), 12000);

    return () => {
      script.remove();
      if (timerRef.current) clearTimeout(timerRef.current);
      clearTimeout(hardTimeout);
    };
  }, [lang]);

  if (status === "error") {
    return (
      <div className="rounded border border-navy/20 bg-navy-deep/95 px-8 py-14 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold">
          New Pre-Construction Developments
        </p>
        <p className="mx-auto mt-4 max-w-md font-sans text-base leading-relaxed text-white/70">
          Inventory feed temporarily unavailable. Request a private property review and Carlos
          will send you current pre-construction options directly.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="https://wa.me/19548656622?text=I%20would%20like%20information%20on%20pre-construction%20developments%20in%20South%20Florida."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold px-8 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-navy-deep transition-opacity hover:opacity-90"
          >
            WhatsApp · Request Inventory List
          </a>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 border border-white/25 px-8 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/50 hover:text-white"
          >
            Contact Form
          </a>
        </div>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-white/70">
          FL SL705771 · United Realty Group
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {status === "loading" && (
        <div className="absolute inset-x-0 top-0 flex min-h-[40vh] items-center justify-center">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-primary/70">
            Loading inventory…
          </span>
        </div>
      )}
      <iframe
        id="NEOiframe"
        title="MIAMI NEO — New Estate Only pre-construction inventory"
        loading="lazy"
        onLoad={() => { if (loaderRan.current) setStatus((s) => (s === "loading" ? "ready" : s)); }}
        // Full height from the start, so the page does not jump when homes appear.
        style={{
          width: "100%",
          height: "200vh",
          border: "none",
          display: "block",
        }}
      />
    </div>
  );
}
