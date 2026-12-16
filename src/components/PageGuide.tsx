import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import "./page-guide.css";

/** Keep links to calculators, referral panels and older section IDs usable. */
export function Explore({title, children}: {title:string; children:ReactNode}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const {hash} = useLocation();
  useEffect(() => {
    function reveal() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!ref.current || !target || !ref.current.contains(target)) return;
      ref.current.open = true;
      requestAnimationFrame(() => target.scrollIntoView({block:"start"}));
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [hash]);
  return <details ref={ref} className="hp-explore"><summary>{title}</summary>{children}</details>;
}

const guides = {
  home: {
    photo:"/images/hero/markets.webp", label:"Selling in South Florida", title:"Before you choose a list price",
    intro:"Two similar homes can attract very different offers. We start with the sales a buyer will compare with yours.",
    links:[["See how we position your home","#listing-approach"],["Estimate what you could keep","/home-value#net-calculator"],["Explore homes for your next move","#search"]]
  },
  sellers: {
    photo:"/images/posters/luxury_home_walkthrough-20261012.jpg", label:"Your listing plan", title:"What will buyers compare?",
    intro:"We look at nearby sales, the homes competing with yours and the features worth showing first. Then we plan how to introduce your home to buyers and their agents.",
    links:[["See the marketing plan","#selling-system"],["Compare sale prices and proceeds","#net-calculator"],["Watch how selling before moving works","#post-occupancy-video"]]
  },
  buyers: {
    photo:"/images/hero/buyers.webp", label:"Before you make an offer", title:"What else would you pay each month?",
    intro:"Ask us to compare taxes, insurance and association costs alongside the asking price. Bring the addresses on your shortlist.",
    links:[["Discuss a property","#buyer-mandate"],["Compare local markets","/market-data"],["See properties in Spain","#gilmar-global-desk"]]
  }
} as const;

export function PageGuide({page}: {page:keyof typeof guides}) {
  const item = guides[page];
  return <section className="hp-guide" aria-labelledby={page+"-guide-title"}>
    <div><img alt="" loading="lazy" decoding="async" width="960" height="640" src={item.photo} /></div>
    <div><p>{item.label}</p><h2 id={page+"-guide-title"}>{item.title}</h2>
    <p>{item.intro}</p>
    {item.links.map(([label,url])=><a key={url} href={url}>{label}<span aria-hidden="true">↗</span></a>)}
    </div>
  </section>;
}
