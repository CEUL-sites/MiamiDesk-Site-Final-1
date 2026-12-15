import { useEffect, useState } from "react";
import { ListingsBrowser } from "./ListingsBrowser";
import { PortalBrowser } from "../portal/PortalBrowser";
import { pushEvent } from "../../lib/analytics";

type Source = "mls" | "portal";

function sourceFromUrl(): Source {
  if (typeof window === "undefined") return "mls";
  return new URLSearchParams(window.location.search).get("source") === "portal" ? "portal" : "mls";
}

/**
 * One search place, two separate sources. The MLS tab is the Bridge IDX
 * search; the portal tab is the International Property Portal. Results are
 * never merged: MLS rules may require IDX listings to be searched separately
 * from listings obtained from other sources, and every display must name its
 * source.
 */
export function PropertySearchTabs() {
  const [source, setSource] = useState<Source>(sourceFromUrl);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const p = new URLSearchParams(window.location.search);
    if (source === "portal") p.set("source", "portal");
    else p.delete("source");
    const qs = p.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [source]);

  const choose = (next: Source) => {
    if (next === source) return;
    setSource(next);
    pushEvent("search_source_switch", { search_source: next });
  };

  const tabClass = (active: boolean) =>
    `flex-1 border px-4 py-3 text-left transition-colors sm:flex-none sm:px-6 ${
      active
        ? "border-gold bg-gold text-navy-deep"
        : "border-white/15 bg-navy/60 text-white/80 hover:border-gold/50 hover:text-white"
    }`;

  return (
    <>
      <div className="bg-navy-deep px-6 pt-10">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.12em] text-gold">Choose what to search</p>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Property search source">
            <button type="button" role="tab" aria-selected={source === "mls"} aria-controls="search" onClick={() => choose("mls")} className={tabClass(source === "mls")}>
              <span className="block font-mono text-xs font-bold uppercase tracking-[0.12em]">South Florida MLS</span>
              <span className={`mt-0.5 block font-sans text-xs ${source === "mls" ? "text-navy-deep/75" : "text-white/60"}`}>Live IDX listings · Miami-Dade, Broward, Palm Beach</span>
            </button>
            <button type="button" role="tab" aria-selected={source === "portal"} aria-controls="search" onClick={() => choose("portal")} className={tabClass(source === "portal")}>
              <span className="block font-mono text-xs font-bold uppercase tracking-[0.12em]">International Portal</span>
              <span className={`mt-0.5 block font-sans text-xs ${source === "portal" ? "text-navy-deep/75" : "text-white/60"}`}>Properties outside Florida · Agent cooperation</span>
            </button>
          </div>
        </div>
      </div>
      {source === "mls" ? <ListingsBrowser /> : <PortalBrowser sectionId="search" />}
    </>
  );
}
