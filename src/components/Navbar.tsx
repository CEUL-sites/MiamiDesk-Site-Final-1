import { Menu, Phone, Snowflake, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { CONTACT, isSpanishLangRoute } from "../constants";
import { trackContact, trackMicroConversion } from "../lib/analytics";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { UrgLogo } from "./UrgLogo";
import {
  SEASONAL_SNOW_ENABLED,
  SEASONAL_TAG_COPY,
  isSeasonalSnowRoute,
  isSeasonalWindowActive,
  seasonalLangForPath,
  shouldShowSeasonalTag,
} from "./seasonalSnowModel";

type NavItem = { name: string; href: string };

const NAV_ITEMS: NavItem[] = [
  { name: "Home",        href: "/" },
  { name: "Sellers",     href: "/sell" },
  { name: "Home Value",  href: "/home-value" },
  { name: "Buyers",      href: "/buy" },
  { name: "Agents",      href: "/agents" },
  { name: "Global Desk", href: "/global-desk" },
  { name: "Journal",     href: "/journal" },
  { name: "Contact",     href: "/contact" },
];

// Spanish chrome for /es routes. Links go to the Spanish page where one exists.
const NAV_ITEMS_ES: NavItem[] = [
  { name: "Inicio",      href: "/es" },
  { name: "Vender",      href: "/es/vender" },
  { name: "Valoración",  href: "/es/vender#informe" },
  { name: "Comprar",     href: "/es/comprar" },
  { name: "Agentes",     href: "/es/agentes" },
  { name: "Global Desk", href: "/global-desk?lang=es" },
  { name: "Journal",     href: "/journal" },
  { name: "Contacto",    href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen]     = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function openMenu() {
    const menu = drawer.current;
    if (!menu || menu.open) return;
    menu.showModal();
    setIsOpen(true);
    closeButton.current?.focus();
  }

  function closeMenu(restoreFocus = false) {
    drawer.current?.close();
    setIsOpen(false);
    if (restoreFocus) menuButton.current?.focus();
  }
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [docLang, setDocLang]   = useState(() =>
    typeof document !== "undefined" ? document.documentElement.lang || "en" : "en",
  );
  const location = useLocation();
  const currentPath = location.pathname.replace(/\/+$/, "") || "/";
  const isGilmarSpain = currentPath === "/gilmar-spain";
  const hasInlineLanguageSelector = currentPath === "/global-desk" || isGilmarSpain || currentPath === "/es/registro-cooperacion" || currentPath === "/global-desk/cooperation-register";
  const hideNavbarLogo = isGilmarSpain && !pastHero;
  const es = isSpanishLangRoute(currentPath) || (currentPath === "/global-desk" && docLang === "es");
  const navItems = es ? NAV_ITEMS_ES : NAV_ITEMS;
  const isLightHeroRoute = currentPath === "/" || currentPath === "/es" || currentPath === "/es/vender";
  const isGlobalDeskRoute =
    currentPath === "/global-desk" ||
    currentPath === "/es/spain-desk" ||
    currentPath === "/global-desk/cooperation-register" ||
    currentPath === "/es/registro-cooperacion";
  const sellLabel = isGlobalDeskRoute
    ? (docLang === "es" || es ? "Solicitar revisión" : "Request Review")
    : (es ? "Vender mi casa" : "Sell My Home");
  const sellHref = isGlobalDeskRoute
    ? (currentPath === "/global-desk" ? "#listing-request" : currentPath === "/es/spain-desk" ? "#enviar-listing" : "/global-desk#listing-request")
    : currentPath === "/sell"
      ? "#contact"
      : currentPath === "/es/vender"
        ? "#informe"
        : es
          ? "/es#list-here"
          : "/#list-here";
  const showSeasonalTag = shouldShowSeasonalTag({
    enabled: SEASONAL_SNOW_ENABLED,
    inWindow: isSeasonalWindowActive(),
    routeActive: isSeasonalSnowRoute(currentPath),
  });
  const seasonalVisible = showSeasonalTag && !scrolled;
  const seasonalCopy = SEASONAL_TAG_COPY[seasonalLangForPath(currentPath, docLang)];

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 80);
      setPastHero(window.scrollY > 420);
    };
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    setDocLang(document.documentElement.lang || "en");
    if (!hasInlineLanguageSelector || typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(() => {
      setDocLang(document.documentElement.lang || "en");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    return () => observer.disconnect();
  }, [currentPath, hasInlineLanguageSelector]);

  useEffect(() => {
    drawer.current?.close();
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches && drawer.current?.open) {
        drawer.current.close();
        setIsOpen(false);
      }
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  const onLight  = isLightHeroRoute || (scrolled && !isGlobalDeskRoute);
  const navText  = onLight ? "text-navy/85 hover:text-gold-ink" : "text-white/80 hover:text-white";
  const navSurfaceClass = isGlobalDeskRoute
    ? scrolled
      ? "bg-[#0A1628]/96 backdrop-blur-xl border-b border-gold/25 shadow-sm py-3"
      : seasonalVisible
        ? "bg-[#0A1628]/88 backdrop-blur-md border-b border-white/10 pt-0 pb-3.5"
        : "bg-[#0A1628]/85 backdrop-blur-md border-b border-white/10 py-4"
    : onLight
      ? seasonalVisible
        ? "bg-[#FAF8F4]/96 backdrop-blur-xl border-b border-[#E2DDD2] shadow-sm pt-0 pb-3"
        : "bg-[#FAF8F4]/96 backdrop-blur-xl border-b border-[#E2DDD2] shadow-sm py-3"
      : seasonalVisible
        ? "bg-gradient-to-b from-navy-deep/75 to-transparent pt-0 pb-3.5"
        : "bg-gradient-to-b from-navy-deep/75 to-transparent py-5";

  return (
    <>
      {/* Skip link — first Tab stop on every page (WCAG 2.4.1 Bypass Blocks).
          Href targets #main-content; the onClick also falls back to the first
          <main> on the page for pages that haven't added the id yet. */}
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.querySelector("main");
          if (main) {
            main.setAttribute("tabindex", "-1");
            (main as HTMLElement).focus();
            main.scrollIntoView();
          }
        }}
        className="skip-link"
      >
        {es ? "Saltar al contenido" : "Skip to content"}
      </a>
      <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${navSurfaceClass}`}
    >
      {seasonalVisible && (
        <p
          role="note"
          aria-label={seasonalCopy.ariaLabel}
          className="seasonal-tag-bar flex items-center justify-center gap-2.5 border-b border-gold/25 bg-gradient-to-r from-navy-deep/88 via-[#0B1E3F]/92 to-navy-deep/88 px-4 py-1.5 backdrop-blur-md"
        >
          <span aria-hidden="true" className="hidden sm:block h-px w-10 md:w-16 bg-gradient-to-r from-transparent to-gold/55" />
          <Snowflake size={11} className="seasonal-flake-icon shrink-0 text-gold-soft" aria-hidden="true" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-gold-soft">
            {seasonalCopy.lead}
          </span>
          <span aria-hidden="true" className="text-gold/60">·</span>
          <span className="font-serif italic text-[12px] sm:text-[13px] tracking-[0.02em] text-ivory/95">
            {seasonalCopy.note}
          </span>
          <span aria-hidden="true" className="hidden sm:block h-px w-10 md:w-16 bg-gradient-to-l from-transparent to-gold/55" />
        </p>
      )}
      <div className={`mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 lg:px-8 ${seasonalVisible ? "pt-2.5" : ""}`}>

        {/* ── Logo ──────────────────────────────────────────── */}
        {/* No aria-label: the accessible name composes from the visible
            content (UrgLogo's own label + the visible spans), so it always
            matches what's on screen at every breakpoint. */}
        <a
          href="/"
          aria-hidden={hideNavbarLogo ? true : undefined}
          tabIndex={hideNavbarLogo ? -1 : undefined}
          className={`flex shrink-0 items-center gap-3 transition-all duration-300 ${
            onLight ? "text-navy" : "text-white"
          } ${hideNavbarLogo ? "pointer-events-none opacity-0" : "opacity-100"}`}
        >
          <UrgLogo className="h-8 w-auto sm:h-9" inverted={!onLight} />
          <span className="hidden flex-col leading-none border-l border-current/20 pl-3 xl:flex">
            <span className="font-serif text-[0.88rem] leading-none tracking-wide">Carlos Uzcategui</span>
            <span className="font-mono uppercase leading-none opacity-80 mt-1" style={{ fontSize: "0.75rem", letterSpacing: "0.08em" }}>
              <span className="min-[1680px]:hidden">FL SL705771</span>
              <span className="hidden min-[1680px]:inline">REALTOR® · FL SL705771 · {es ? "Desde 2001" : "Since 2001"}</span>
            </span>
          </span>
        </a>

        {/* ── Desktop nav ───────────────────────────────────── */}
        <div className="hidden flex-1 items-center justify-center gap-1 xl:flex">
          {navItems.map((item) => {
            const active = currentPath === item.href;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`px-1.5 py-2.5 font-mono text-xs uppercase tracking-[0.06em] 2xl:px-2 2xl:tracking-[0.08em] transition-colors duration-200 whitespace-nowrap ${
                  active ? "text-gold" : navText
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </div>

        {/* ── Desktop right actions ─────────────────────────── */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          {hasInlineLanguageSelector ? null : <LanguageSwitcher onLight={onLight} />}

          <a
            href={CONTACT.phoneUSLink}
            onClick={() => {
              trackContact("phone", "navbar");
              trackMicroConversion("hp_cta_click", { type: "phone_call", location: "navbar" });
            }}
            className={`hidden items-center gap-1.5 font-mono text-xs tracking-[0.12em] transition-colors duration-200 min-[1680px]:flex ${
              onLight ? "text-navy/70 hover:text-gold" : "text-white/65 hover:text-white"
            }`}
          >
            <Phone size={11} className="text-gold" />
            {CONTACT.phoneUSDisplay}
          </a>

          <a
            href={sellHref}
            className={`inline-flex min-h-[44px] items-center whitespace-nowrap px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-all duration-300 ${
              onLight
                ? "bg-navy text-white hover:bg-gold hover:text-navy"
                : "border border-gold/60 text-white hover:bg-gold hover:text-navy"
            }`}
          >
            {sellLabel}
          </a>
        </div>

        {/* ── Hamburger ─────────────────────────────────────── */}
        <button
          type="button"
          aria-label={es ? "Abrir menú de navegación" : "Open navigation menu"}
          ref={menuButton}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={openMenu}
          className={`-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center transition-colors xl:hidden ${onLight ? "text-navy" : "text-white"}`}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* ── Mobile drawer ─────────────────────────────────── */}
      <dialog
        ref={drawer}
        id="mobile-navigation"
        aria-label={es ? "Menú de navegación" : "Navigation menu"}
        onCancel={(event) => { event.preventDefault(); closeMenu(true); }}
        onClose={() => setIsOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-navy-deep p-0 text-white xl:hidden"
      >
            <div className="flex h-full flex-col overflow-y-auto px-6 py-6">

              {/* Drawer header */}
              <div className="flex items-start justify-between">
                <a href="/" onClick={() => closeMenu()} className="flex flex-col gap-2 text-white">
                  <UrgLogo className="h-9 w-auto" inverted />
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/70">
                    Carlos Uzcategui, REALTOR® · FL SL705771 · {es ? "Desde 2001" : "Since 2001"}
                  </span>
                </a>
                <button
                  type="button"
                  ref={closeButton}
                  onClick={() => closeMenu(true)}
                  aria-label={es ? "Cerrar menú de navegación" : "Close navigation menu"}
                  className="-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center text-white/60 transition-colors hover:text-gold"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Primary actions first, so they are visible without scrolling the menu */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={CONTACT.phoneUSLink}
                  onClick={() => {
                    trackContact("phone", "navbar_mobile");
                    trackMicroConversion("hp_cta_click", { type: "phone_call", location: "navbar_mobile" });
                  }}
                  className="flex w-full items-center justify-center gap-2 border border-white/20 px-3 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <Phone size={14} className="text-gold" />
                  {CONTACT.phoneUSDisplay}
                </a>
                <a
                  href={sellHref}
                  onClick={() => closeMenu()}
                  className="flex w-full items-center justify-center bg-gold px-3 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-navy font-semibold"
                >
                  {sellLabel}
                </a>
              </div>

              {/* Nav links */}
              <div className="mt-6 flex flex-col gap-0.5">
                {navItems.map((item) => {
                  const active = currentPath === item.href;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => closeMenu()}
                      className={`border-b border-white/8 py-3 font-serif text-2xl transition-colors hover:text-gold ${
                        active ? "text-gold" : "text-white"
                      }`}
                    >
                      {item.name}
                    </a>
                  );
                })}
              </div>

              {/* Drawer footer */}
              <div className="mt-auto space-y-4 border-t border-gold/20 pt-8">
                <LanguageSwitcher />
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-white/70 leading-loose">
                  United Realty Group · FL SL705771 · {es ? "Igualdad de Acceso a la Vivienda" : "Equal Housing Opportunity"}
                </p>
              </div>
            </div>
      </dialog>
      </nav>
    </>
  );
}
