import { useCallback, useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Building2, ChevronLeft, ChevronRight, Globe, Landmark, Plane, Plus, X } from "lucide-react";
import { trackFunnelEvent } from "../lib/analytics";
import "./market-data-extras.css";

/**
 * Where South Florida buyers come from, as four small tiles that each open a
 * short sheet. Moved here from the retired /markets page (Dec 2026) in a
 * compact form so Market Data keeps a clean first view.
 *
 * Same tile-and-sheet pattern as the seller guides library: tap opens a bottom
 * sheet on phones and a centred card on larger screens; Escape closes, the
 * arrow keys browse, and page scroll is locked while it is open.
 *
 * Every corridor's detail also sits in the tile as visually hidden text, so the
 * prerendered HTML, crawlers and in-page search still carry it.
 */

interface Corridor {
  id: string;
  icon: LucideIcon;
  region: string;
  tag: string;
  hubs: string;
  note: string;
  cta: { label: string; href: string };
}

const CORRIDORS: readonly Corridor[] = [
  {
    id: "latam",
    icon: Globe,
    region: "Latin America",
    tag: "Primary cross-border corridor",
    hubs: "Colombia · Venezuela · Argentina · Brazil · Mexico · Chile · Peru · Panama",
    note: "The deepest historical cross-border buyer and seller corridor into Miami-Dade and Broward.",
    cta: { label: "Discuss my sale", href: "/contact?intent=seller&market=latam" },
  },
  {
    id: "spain",
    icon: Landmark,
    region: "Spain & Portugal",
    tag: "Bilateral Spain–Miami desk",
    hubs: "Madrid · Marbella · Costa del Sol · Barcelona · Ibiza · Lisbon",
    note: "Connected through the bilateral Spain–Miami desk, where Carlos serves as the Florida-licensed principal of record alongside local Spanish agencies.",
    cta: { label: "See the Global Desk", href: "/global-desk" },
  },
  {
    id: "europe",
    icon: Plane,
    region: "UK, Europe & Canada",
    tag: "437+ international agreements",
    hubs: "London · Paris · Frankfurt · Zürich · Toronto · Montreal",
    note: "Reached through international bilateral REALTOR® agreements and multilingual portal syndication.",
    cta: { label: "Discuss my sale", href: "/contact?intent=seller&market=international" },
  },
  {
    id: "domestic",
    icon: Building2,
    region: "U.S. wealth corridors",
    tag: "260+ U.S. MLSs via RPR",
    hubs: "New York · New Jersey · Connecticut · Massachusetts · Illinois · California",
    note: "Reached through 260+ U.S. MLSs syndicated via RPR and 11 MLS data exchanges with the largest U.S. and Canadian MLSs.",
    cta: { label: "Discuss my sale", href: "/contact?intent=seller&market=domestic" },
  },
];

export function BuyerCorridorTiles() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTileRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTileRef.current?.focus();
  }, []);

  const step = useCallback((delta: number) => {
    setOpenIndex((i) => (i === null ? i : (i + delta + CORRIDORS.length) % CORRIDORS.length));
  }, []);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        // Keep keyboard focus inside the open sheet.
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const current = document.activeElement;
        if (e.shiftKey && (current === first || !dialogRef.current.contains(current))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (current === last || !dialogRef.current.contains(current))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, step]);

  useEffect(() => {
    if (openIndex === null) return;
    trackFunnelEvent("market_corridor_preview", { corridor: CORRIDORS[openIndex].id });
  }, [openIndex]);

  const corridor = openIndex === null ? null : CORRIDORS[openIndex];
  const CorridorIcon = corridor?.icon;

  return (
    <section className="bg-ivory py-12 md:py-16 px-4 border-t border-hairline" aria-labelledby="buyer-corridors-heading">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink">Where Buyers Come From</p>
          <h2 id="buyer-corridors-heading" className="mt-2 font-serif text-2xl md:text-3xl text-ink-primary">
            Buyer-origin corridors
          </h2>
          <p className="mt-2 text-sm text-gray-500">Tap a region for the short version.</p>
        </div>

        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 sm:gap-4" role="list">
          {CORRIDORS.map((c, i) => {
            const Icon = c.icon;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    lastTileRef.current = e.currentTarget;
                    setOpenIndex(i);
                  }}
                  className="group relative flex h-full min-h-[104px] w-full flex-col justify-between overflow-hidden rounded-xl border border-bone bg-white p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-[0.98]"
                >
                  <span className="flex items-start justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-deep text-gold transition-colors group-hover:bg-gold group-hover:text-navy-deep">
                      <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <Plus size={16} aria-hidden="true" className="text-gold-ink transition-transform duration-300 group-hover:rotate-90" />
                  </span>
                  <span className="mt-3 font-serif text-base leading-tight text-navy-deep sm:text-lg">{c.region}</span>
                </button>
                <p className="sr-only">
                  {c.tag}. {c.hubs}. {c.note}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      {corridor && CorridorIcon && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-deep/70 backdrop-blur-sm sm:items-center sm:p-4 md-backdrop-in"
          onClick={close}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="corridor-sheet-title"
            onClick={(e) => e.stopPropagation()}
            className="md-sheet-in relative w-full max-w-lg rounded-t-2xl border border-gold/30 bg-white pb-[calc(20px+env(safe-area-inset-bottom))] shadow-2xl shadow-black/50 sm:rounded-2xl sm:pb-6"
          >
            <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-bone sm:hidden" aria-hidden="true" />
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 rounded-full p-2 text-navy/70 transition-colors hover:bg-ivory hover:text-navy"
            >
              <X size={18} />
            </button>

            <div key={corridor.id} className="md-content-in px-6 pt-5 sm:px-8 sm:pt-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-deep text-gold">
                  <CorridorIcon size={18} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink font-semibold">{corridor.tag}</p>
              </div>
              <h3 id="corridor-sheet-title" className="mt-4 font-serif text-xl leading-snug text-navy-deep sm:text-2xl">
                {corridor.region}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-navy/60 leading-relaxed">{corridor.hubs}</p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-navy/75">{corridor.note}</p>

              <div className="mt-6">
                <a
                  href={corridor.cta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-deep px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-gold font-semibold transition-colors hover:bg-navy"
                >
                  {corridor.cta.label} <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-bone px-4 pt-3 sm:px-6">
              <button
                type="button"
                onClick={() => step(-1)}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-navy/70 hover:text-navy-deep"
              >
                <ChevronLeft size={14} aria-hidden="true" />
                {CORRIDORS[(openIndex! - 1 + CORRIDORS.length) % CORRIDORS.length].region}
              </button>
              <span className="font-mono text-[11px] text-navy/50" aria-live="polite">
                {openIndex! + 1} / {CORRIDORS.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-navy/70 hover:text-navy-deep"
              >
                {CORRIDORS[(openIndex! + 1) % CORRIDORS.length].region}
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
