import { useCallback, useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  ArrowRight,
  Building2,
  Calculator,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Globe,
  House,
  Network,
  Percent,
  Plus,
  Receipt,
  Repeat,
  TrendingUp,
  Waves,
  X,
} from "lucide-react";
import { trackFunnelEvent } from "../lib/analytics";

/**
 * Seller Research Library — compact topic tiles on /sell.
 *
 * Each tile shows only an icon and a short label. Tapping it opens a sheet
 * (bottom sheet on mobile, centred card on desktop) with the full briefing
 * title, the one-line takeaway and a link to the journal article.
 *
 * Tiles are real <a href> links, so crawlers and no-JS visitors still reach
 * every briefing; with JS the click is intercepted and the sheet opens instead.
 */

type Guide = {
  href: string;
  label: string;
  icon: LucideIcon;
  tag: string;
  title: string;
  takeaway: string;
};

export const SELLER_GUIDES: readonly Guide[] = [
  {
    href: "/journal/seller-closing-costs-south-florida-2026",
    label: "Net Proceeds",
    icon: Calculator,
    tag: "Net Proceeds Strategy",
    title: "What Does It Cost to Sell a Home in South Florida — A Guide to Net Proceeds",
    takeaway: "Documentary stamp taxes, title fees, and settlement prorations explained.",
  },
  {
    href: "/journal/hoa-impact-home-sale-south-florida-2026",
    label: "HOA Financials",
    icon: Building2,
    tag: "Condo & HOA Advisory",
    title: "HOA Financials and Your Home's Sale Price — What South Florida Sellers Need to Know",
    takeaway: "How reserve studies, milestone inspections, and estoppels impact buyer lending.",
  },
  {
    href: "/journal/when-to-list-south-florida-home-2026",
    label: "Listing Timing",
    icon: CalendarClock,
    tag: "Market Analysis",
    title: "When to List Your South Florida Home — Timing, Pricing, and the Cost of Waiting",
    takeaway: "Seasonal inventory shifts, winter migration windows, and launch timing.",
  },
  {
    href: "/journal/florida-homestead-portability-benefits-2026",
    label: "Homestead",
    icon: House,
    tag: "Tax Strategy",
    title: "Florida Homestead & Save Our Homes Portability — What Owners Must Understand",
    takeaway: "Transferring accumulated tax assessment savings when upgrading or downsizing.",
  },
  {
    href: "/journal/home-sale-capital-gains-exclusion-500k-2026",
    label: "Capital Gains",
    icon: Percent,
    tag: "Capital Gains",
    title: "The $250,000 / $500,000 Capital Gains Exclusion for Primary Residences",
    takeaway: "IRS Section 121 rules, ownership timelines, and documentation standards.",
  },
  {
    href: "/journal/1031-exchange-south-florida-investment-property-2026",
    label: "1031 Exchange",
    icon: Repeat,
    tag: "Portfolio Exit",
    title: "The 1031 Exchange — Deferring Capital Gains on South Florida Investment Sales",
    takeaway: "45-day identification and 180-day closing rules for replacement assets.",
  },
  {
    href: "/journal/sell-and-buy-house-same-time-florida-2026",
    label: "Sell & Buy",
    icon: ArrowLeftRight,
    tag: "Transition Strategy",
    title: "How to Sell and Buy a House at the Same Time in Florida",
    takeaway: "Sequencing contingencies, post-occupancy terms, and Homestead portability without double-moving.",
  },
  {
    href: "/journal/private-listing-vs-mls-south-florida-sellers-2026",
    label: "MLS vs. Private",
    icon: Network,
    tag: "MLS Distribution",
    title: "Private Listing vs. Full MLS Exposure in South Florida",
    takeaway: "Why cooperating buyer-agent discovery drives competitive offers and verified pricing.",
  },
  {
    href: "/journal/selling-florida-condo-special-assessment-2026",
    label: "Special Assessments",
    icon: Receipt,
    tag: "Condo & HOA Advisory",
    title: "Selling a Florida Condo With a Special Assessment",
    takeaway: "Structuring payoff credits, reserve disclosures, and lender-ready association documents.",
  },
  {
    href: "/journal/firpta-withholding-foreign-seller-south-florida-2026",
    label: "Foreign Sellers",
    icon: Globe,
    tag: "International Sellers",
    title: "FIRPTA Withholding for Foreign Sellers in South Florida",
    takeaway: "15% withholding rules, ITIN preparation, and Form 8288-B certificate timelines.",
  },
  {
    href: "/journal/florida-flood-disclosure-home-sellers-2026",
    label: "Flood Disclosure",
    icon: Waves,
    tag: "Disclosure & Compliance",
    title: "Florida Flood Disclosure Requirements for Home Sellers",
    takeaway: "Statutory flood-history forms, insurance claims verification, and contract risk control.",
  },
  {
    href: "/journal/how-to-price-single-family-home-broward-county-2026",
    label: "Pricing",
    icon: TrendingUp,
    tag: "Pricing Strategy",
    title: "How to Price a Single-Family Home in Broward County",
    takeaway: "Reading closed comparables, active competition bands, and insurability before launch.",
  },
];

function slugOf(href: string): string {
  return href.split("/").pop() ?? href;
}

export function SellerResearchLibrary() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [armed, setArmed] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const lastTileRef = useRef<HTMLElement | null>(null);

  // Staggered entrance when the grid scrolls into view. Skipped during
  // react-snap prerender (navigator.webdriver) so the snapshot keeps every
  // tile visible for crawlers and no-JS visitors.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || navigator.webdriver || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTileRef.current?.focus();
  }, []);

  const step = useCallback((delta: number) => {
    setOpenIndex((i) => (i === null ? i : (i + delta + SELLER_GUIDES.length) % SELLER_GUIDES.length));
  }, []);

  // Escape closes, arrows browse, body scroll is locked while the sheet is open.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // Keep keyboard focus inside the open sheet.
        const sheet = sheetRef.current;
        if (!sheet) return;
        const items = Array.from(
          sheet.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
        ) as HTMLElement[];
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (!sheet.contains(active)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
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
    trackFunnelEvent("seller_guide_preview", { guide: slugOf(SELLER_GUIDES[openIndex].href) });
  }, [openIndex]);

  const guide = openIndex === null ? null : SELLER_GUIDES[openIndex];
  const GuideIcon = guide?.icon;

  return (
    <section
      ref={sectionRef}
      className="bg-ivory py-12 md:py-20 border-t border-hairline"
      aria-labelledby="research-library-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink font-semibold">
            Seller Research &amp; Advisory
          </p>
          <h2 id="research-library-heading" className="mt-2 font-serif text-2xl text-navy-deep sm:text-3xl md:text-4xl">
            Know This Before You List
          </h2>
          <p className="mt-2 font-sans text-sm text-navy/70">Tap a topic for the short version.</p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4" role="list">
          {SELLER_GUIDES.map((g, i) => {
            const Icon = g.icon;
            return (
              <li
                key={g.href}
                className={armed ? (inView ? "guide-tile-in" : "guide-tile-wait") : undefined}
                style={armed ? { animationDelay: `${i * 55}ms` } : undefined}
              >
                <a
                  href={g.href}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    lastTileRef.current = e.currentTarget;
                    setOpenIndex(i);
                  }}
                  className="group relative flex h-full min-h-[104px] flex-col justify-between overflow-hidden rounded-xl border border-bone bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-[0.98]"
                >
                  <span className="guide-tile-sheen" aria-hidden="true" style={{ animationDelay: `${(i % 6) * 1.4}s` }} />
                  <span className="flex items-start justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-deep text-gold transition-colors group-hover:bg-gold group-hover:text-navy-deep">
                      <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <Plus
                      size={16}
                      aria-hidden="true"
                      className="text-gold-ink transition-transform duration-300 group-hover:rotate-90"
                    />
                  </span>
                  <span className="mt-3 font-serif text-base leading-tight text-navy-deep sm:text-lg">{g.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {guide && GuideIcon && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-deep/70 backdrop-blur-sm sm:items-center sm:p-4 guide-backdrop-in"
          onClick={close}
        >
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-sheet-title"
            onClick={(e) => e.stopPropagation()}
            className="guide-sheet-in relative max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-2xl border border-gold/30 bg-white pb-[calc(20px+env(safe-area-inset-bottom))] shadow-2xl shadow-black/50 sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl sm:pb-6"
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

            <div key={guide.href} className="guide-content-in px-6 pt-5 sm:px-8 sm:pt-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-deep text-gold">
                  <GuideIcon size={18} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold-ink font-semibold">{guide.tag}</p>
              </div>
              <h3 id="guide-sheet-title" className="mt-4 font-serif text-xl leading-snug text-navy-deep sm:text-2xl">
                {guide.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-navy/75">{guide.takeaway}</p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={guide.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-deep px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-gold font-semibold transition-colors hover:bg-navy"
                >
                  Read the briefing <ArrowRight size={14} aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpenIndex(null)}
                  className="inline-flex items-center justify-center rounded-lg border border-bone px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-navy font-semibold transition-colors hover:border-gold"
                >
                  Discuss my sale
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
                {SELLER_GUIDES[(openIndex! - 1 + SELLER_GUIDES.length) % SELLER_GUIDES.length].label}
              </button>
              <span className="font-mono text-[11px] text-navy/50" aria-live="polite">
                {openIndex! + 1} / {SELLER_GUIDES.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-navy/70 hover:text-navy-deep"
              >
                {SELLER_GUIDES[(openIndex! + 1) % SELLER_GUIDES.length].label}
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
