import { Star } from "lucide-react";
import { Link } from "react-router-dom";

// Small entry point to the Ranch Desk from the Sell, Markets, Agents and
// Global Desk pages. Deliberately quiet: a pill, not a banner.
const COPY = {
  en: { to: "/ranch-and-farmland-sales", label: "Ranch listings", detail: "Spain · Florida · Venezuela" },
  es: { to: "/es/venta-de-fincas-rusticas", label: "Fincas rústicas", detail: "España · Florida · Venezuela" },
} as const;

export function RanchDeskBadge({ lang = "en", tone = "dark", className = "" }: { lang?: "en" | "es"; tone?: "dark" | "light"; className?: string }) {
  const t = COPY[lang];
  const toneCls =
    tone === "dark"
      ? "border-gold/40 bg-white/[0.06] text-white/90 hover:border-gold hover:bg-white/[0.1]"
      : "border-gold/50 bg-white text-navy-deep hover:border-gold";
  return (
    <Link
      to={t.to}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${toneCls} ${className}`}
    >
      <Star size={12} className="fill-gold text-gold" aria-hidden="true" />
      <span className="font-bold">{t.label}</span>
      <span className="hidden opacity-70 sm:inline">· {t.detail}</span>
    </Link>
  );
}
