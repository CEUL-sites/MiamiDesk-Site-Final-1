import './i18n';
import { StrictMode, Suspense, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation, Routes, Route, Navigate, createRoutesFromChildren, matchRoutes } from 'react-router-dom';
import { lazyPage as lazy, type PreloadablePage } from './lib/lazyPage';
import { HelmetProvider } from 'react-helmet-async';
import { ChunkErrorBoundary } from './components/ChunkErrorBoundary';
import { SchemaOrg } from './components/SEO/SchemaOrg';
import { HtmlLang } from './components/SEO/HtmlLang';
import { CookieBanner } from './components/CookieBanner';
import { Analytics } from './components/Analytics';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { AssistantLauncher } from './components/assistant/AssistantLauncher';
import { AssistantDialog } from './components/assistant/AssistantDialog';
import { SeasonalSnow } from './components/SeasonalSnow';
import './index.css';
import './components/page-guide.css';

// Eager — homepage is the entry point, must be in the initial bundle
import HomePage from './pages/HomePage';

// Lazy — all other pages split into separate chunks loaded on demand
const SellSouthFloridaPage           = lazy(() => import('./pages/SellSouthFloridaPage'));
const SellWestonPage                 = lazy(() => import('./pages/SellWestonPage'));
const SellCoralGablesPage            = lazy(() => import('./pages/SellCoralGablesPage'));
const SellAventuraPage               = lazy(() => import('./pages/SellAventuraPage'));
const SellDoralPage                  = lazy(() => import('./pages/SellDoralPage'));
const SellBrickellPage               = lazy(() => import('./pages/SellBrickellPage'));
const SellCoralSpringsPage           = lazy(() => import('./pages/SellCoralSpringsPage'));
const SellPembrokePinesPage          = lazy(() => import('./pages/SellPembrokePinesPage'));
const SellFortLauderdalePage         = lazy(() => import('./pages/SellFortLauderdalePage'));
const SellPlantationPage             = lazy(() => import('./pages/SellPlantationPage'));
const SellSunrisePage                = lazy(() => import('./pages/SellSunrisePage'));
const SellMiamiPage                  = lazy(() => import('./pages/SellMiamiPage'));
const SellKendallPage                = lazy(() => import('./pages/SellKendallPage'));
const SellDowntownMiamiPage          = lazy(() => import('./pages/SellDowntownMiamiPage'));
const SellNorthMiamiPage             = lazy(() => import('./pages/SellNorthMiamiPage'));
const SellPompanoBeachPage           = lazy(() => import('./pages/SellPompanoBeachPage'));
const SellHallandaleBeachPage        = lazy(() => import('./pages/SellHallandaleBeachPage'));
const SellUrgCityPage                = lazy(() => import('./pages/SellUrgCityPage'));
const ServiceAreasPage               = lazy(() => import('./pages/ServiceAreasPage'));
const HomeValuePage                  = lazy(() => import('./pages/HomeValuePage'));
const GlobalDeskPage                 = lazy(() => import('./pages/GlobalDeskPage'));
const GilmarSpainPage                = lazy(() => import('./pages/GilmarPortal'));
const SpainMlsListingPage            = lazy(() => import('./pages/SpainMlsListingPage'));
const CooperationRegisterPage        = lazy(() => import('./pages/CooperationRegisterPage'));
const RanchDeskPage                  = lazy(() => import('./pages/RanchDeskPage'));
const SellSpainMarketPage            = lazy(() => import('./pages/SellSpainMarketPage'));
const BuyersPage         = lazy(() => import('./pages/BuyersPage'));
const AgentsPage         = lazy(() => import('./pages/AgentsPage'));
const NewConstructionPage = lazy(() => import('./pages/NewConstructionPage'));
const ContactPage        = lazy(() => import('./pages/ContactPage'));
const ListingsPage       = lazy(() => import('./pages/ListingsPage'));
const AboutPage          = lazy(() => import('./pages/AboutPage'));
const PrivacyPage        = lazy(() => import('./pages/PrivacyPage'));
const TermsPage          = lazy(() => import('./pages/TermsPage'));
const SellerThanksPage   = lazy(() => import('./pages/thanks/SellerThanksPage'));
const BuyerThanksPage    = lazy(() => import('./pages/thanks/BuyerThanksPage'));
const AgentThanksPage    = lazy(() => import('./pages/thanks/AgentThanksPage'));
const JournalListPage    = lazy(() => import('./pages/JournalListPage'));
// The article text is a second file. Load it with the page, so the prerendered
// article is not replaced by an empty one while it arrives.
const JournalPostPage    = lazy(async () => {
  const page = await import('./pages/JournalPostPage');
  await page.preloadPost(window.location.pathname);
  return page;
});
const EsHomePage         = lazy(() => import('./pages/es/EsHomePage'));
const EsVenderPage       = lazy(() => import('./pages/es/EsVenderPage'));
const EsComprarPage      = lazy(() => import('./pages/es/EsComprarPage'));
const EsPropiedadesPage  = lazy(() => import('./pages/es/EsPropiedadesPage'));
const MarketReportPage   = lazy(() => import('./pages/MarketReportPage'));
const EsInformeMercadoPage = lazy(() => import('./pages/es/EsInformeMercadoPage'));
const EsAgentesPage      = lazy(() => import('./pages/es/EsAgentesPage'));
const EsContactoPage     = lazy(() => import('./pages/es/EsContactoPage'));
const EsGraciasAgentePage = lazy(() => import('./pages/es/EsGraciasAgentePage'));
const EsSpainDeskPage    = lazy(() => import('./pages/es/EsSpainDeskPage'));
const EsVenderCityPage        = lazy(() => import('./pages/es/EsVenderCityPage'));
const EsVenderDoralPage       = lazy(() => import('./pages/es/EsVenderDoralPage'));
const EsVenderBrickellPage    = lazy(() => import('./pages/es/EsVenderBrickellPage'));
const EsVenderCoralGablesPage = lazy(() => import('./pages/es/EsVenderCoralGablesPage'));
const EsVenderWestonPage      = lazy(() => import('./pages/es/EsVenderWestonPage'));
const ReviewsPage              = lazy(() => import('./pages/ReviewsPage'));
const LeaveReviewPage          = lazy(() => import('./pages/LeaveReviewPage'));
const LaComisionSecretaPage    = lazy(() => import('./pages/LaComisionSecretaPage'));
const MarketDataPage           = lazy(() => import('./pages/MarketDataPage'));
const NotFoundPage             = lazy(() => import('./pages/NotFoundPage'));

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const rootElement = document.getElementById('root');

if (rootElement) {
  const routes = (
              <Routes>
                <Route path="/"                              element={<HomePage />} />
                {/* Primary navigation routes */}
                <Route path="/seller-advisory" element={<Navigate to="/home-value" replace />} />
                <Route path="/sell-in-weston" element={<Navigate to="/sell-weston" replace />} />
                <Route path="/sell-in-coral-gables" element={<Navigate to="/sell-coral-gables" replace />} />
                <Route path="/sell-in-aventura" element={<Navigate to="/sell-aventura" replace />} />
                <Route path="/sell-in-doral" element={<Navigate to="/sell-doral" replace />} />
                <Route path="/sell-in-brickell" element={<Navigate to="/sell-brickell" replace />} />
                <Route path="/sell-in-coral-springs" element={<Navigate to="/sell-coral-springs" replace />} />
                <Route path="/sell-in-pembroke-pines" element={<Navigate to="/sell-pembroke-pines" replace />} />
                <Route path="/sell-in-fort-lauderdale" element={<Navigate to="/sell-fort-lauderdale" replace />} />
                <Route path="/sell-in-plantation" element={<Navigate to="/sell-plantation" replace />} />
                <Route path="/sell-in-sunrise" element={<Navigate to="/sell-sunrise" replace />} />
                <Route path="/sell-in-miami" element={<Navigate to="/sell-miami" replace />} />
                <Route path="/sell-in-kendall" element={<Navigate to="/sell-kendall" replace />} />
                <Route path="/sell-in-downtown-miami" element={<Navigate to="/sell-downtown-miami" replace />} />
                <Route path="/sell-in-north-miami" element={<Navigate to="/sell-north-miami" replace />} />
                <Route path="/sell-in-pompano-beach" element={<Navigate to="/sell-pompano-beach" replace />} />
                <Route path="/sell-in-hallandale-beach" element={<Navigate to="/sell-hallandale-beach" replace />} />
                <Route path="/sell"                          element={<SellSouthFloridaPage />} />
                <Route path="/sell-south-florida"            element={<Navigate to="/sell" replace />} />
                <Route path="/sell-weston"                   element={<SellWestonPage />} />
                <Route path="/sell-coral-gables"             element={<SellCoralGablesPage />} />
                <Route path="/sell-aventura"                 element={<SellAventuraPage />} />
                <Route path="/sell-doral"                    element={<SellDoralPage />} />
                <Route path="/sell-brickell"                 element={<SellBrickellPage />} />
                <Route path="/sell-coral-springs"            element={<SellCoralSpringsPage />} />
                <Route path="/sell-pembroke-pines"           element={<SellPembrokePinesPage />} />
                <Route path="/sell-fort-lauderdale"          element={<SellFortLauderdalePage />} />
                <Route path="/sell-plantation"               element={<SellPlantationPage />} />
                <Route path="/sell-sunrise"                  element={<SellSunrisePage />} />
                <Route path="/sell-miami"                    element={<SellMiamiPage />} />
                <Route path="/sell-kendall"                  element={<SellKendallPage />} />
                <Route path="/sell-downtown-miami"           element={<SellDowntownMiamiPage />} />
                <Route path="/sell-north-miami"              element={<SellNorthMiamiPage />} />
                <Route path="/sell-pompano-beach"            element={<SellPompanoBeachPage />} />
                <Route path="/sell-hallandale-beach"         element={<SellHallandaleBeachPage />} />
                <Route path="/sell-boca-raton"              element={<SellUrgCityPage slug="sell-boca-raton" />} />
                <Route path="/sell-boynton-beach"           element={<SellUrgCityPage slug="sell-boynton-beach" />} />
                <Route path="/sell-cooper-city"             element={<SellUrgCityPage slug="sell-cooper-city" />} />
                <Route path="/sell-davie"                   element={<SellUrgCityPage slug="sell-davie" />} />
                <Route path="/sell-delray-beach"            element={<SellUrgCityPage slug="sell-delray-beach" />} />
                <Route path="/sell-hialeah"                 element={<SellUrgCityPage slug="sell-hialeah" />} />
                <Route path="/sell-lighthouse-point"        element={<SellUrgCityPage slug="sell-lighthouse-point" />} />
                <Route path="/sell-miramar"                 element={<SellUrgCityPage slug="sell-miramar" />} />
                <Route path="/sell-palm-beach-gardens"      element={<SellUrgCityPage slug="sell-palm-beach-gardens" />} />
                <Route path="/sell-royal-palm-beach"        element={<SellUrgCityPage slug="sell-royal-palm-beach" />} />
                <Route path="/sell-tamarac"                 element={<SellUrgCityPage slug="sell-tamarac" />} />
                <Route path="/sell-wellington"              element={<SellUrgCityPage slug="sell-wellington" />} />
                <Route path="/service-areas"                 element={<ServiceAreasPage />} />
                <Route path="/global-desk"                   element={<GlobalDeskPage />} />
                <Route path="/gilmar-spain"                  element={<GilmarSpainPage />} />
                <Route path="/gilmar-spain/dominican-republic" element={<GilmarSpainPage dr />} />
                <Route path="/madrid-miami"                  element={<Navigate to="/global-desk" replace />} />
                <Route path="/spain-mls-listing"             element={<SpainMlsListingPage />} />
                <Route path="/global-desk/cooperation-register" element={<CooperationRegisterPage lang="en" />} />
                <Route path="/ranch-and-farmland-sales"      element={<RanchDeskPage lang="en" />} />
                {/* Spain-side counterpart to the /sell-<city> pages */}
                <Route path="/vender-marbella"               element={<SellSpainMarketPage slug="vender-marbella" />} />
                <Route path="/vender-madrid"                 element={<SellSpainMarketPage slug="vender-madrid" />} />
                <Route path="/vender-costa-blanca"           element={<SellSpainMarketPage slug="vender-costa-blanca" />} />
                <Route path="/vender-ibiza"                  element={<SellSpainMarketPage slug="vender-ibiza" />} />
                <Route path="/vender-barcelona"              element={<SellSpainMarketPage slug="vender-barcelona" />} />
                <Route path="/vender-valencia"               element={<SellSpainMarketPage slug="vender-valencia" />} />
                <Route path="/miami-mls-international-desk"  element={<Navigate to="/global-desk" replace />} />
                <Route path="/developers-agencies"           element={<Navigate to="/global-desk" replace />} />
                {/* Legacy routes — redirect to new canonical URLs */}
                <Route path="/madrid"             element={<Navigate to="/global-desk" replace />} />
                {/* Active routes */}
                <Route path="/spain-desk"         element={<Navigate to="/global-desk" replace />} />
                <Route path="/home-value"         element={<HomeValuePage />} />
                <Route path="/agents"             element={<AgentsPage />} />
                {/* Secondary routes preserved */}
                <Route path="/buy"                element={<BuyersPage />} />
                <Route path="/new-construction"   element={<NewConstructionPage />} />
                <Route path="/contact"            element={<ContactPage />} />
                <Route path="/listings"           element={<ListingsPage />} />
                <Route path="/about"              element={<AboutPage />} />
                <Route path="/reviews"                   element={<ReviewsPage />} />
                <Route path="/leave-a-review"            element={<LeaveReviewPage />} />
                <Route path="/la-comision-secreta"       element={<LaComisionSecretaPage />} />
                <Route path="/markets"            element={<Navigate to="/market-data" replace />} />
                <Route path="/market-data"       element={<MarketDataPage />} />
                <Route path="/market"             element={<Navigate to="/market-data" replace />} />
                <Route path="/market/:city"       element={<Navigate to="/market-data" replace />} />
                <Route path="/privacy"            element={<PrivacyPage />} />
                <Route path="/terms"              element={<TermsPage />} />
                <Route path="/thanks/seller"      element={<SellerThanksPage />} />
                <Route path="/thanks/buyer"       element={<BuyerThanksPage />} />
                <Route path="/thanks/agent"       element={<AgentThanksPage />} />
                <Route path="/journal"            element={<JournalListPage />} />
                <Route path="/journal/:slug"      element={<JournalPostPage />} />
                <Route path="/es"                 element={<EsHomePage />} />
                <Route path="/es/vender"          element={<EsVenderPage />} />
                <Route path="/es/registro-cooperacion" element={<CooperationRegisterPage lang="es" />} />
                <Route path="/es/comprar"         element={<EsComprarPage />} />
                <Route path="/es/propiedades"     element={<EsPropiedadesPage />} />
                <Route path="/market-report"      element={<MarketReportPage />} />
                <Route path="/es/informe-de-mercado" element={<EsInformeMercadoPage />} />
                <Route path="/es/agentes"         element={<EsAgentesPage />} />
                <Route path="/es/contacto"        element={<EsContactoPage />} />
                <Route path="/es/gracias/agente"  element={<EsGraciasAgentePage />} />
                <Route path="/es/spain-desk"      element={<EsSpainDeskPage />} />
                <Route path="/es/venta-de-fincas-rusticas" element={<RanchDeskPage lang="es" />} />
                <Route path="/es/vender-miami" element={<EsVenderCityPage slug="es/vender-miami" />} />
                <Route path="/es/vender-hialeah" element={<EsVenderCityPage slug="es/vender-hialeah" />} />
                <Route path="/es/vender-kendall" element={<EsVenderCityPage slug="es/vender-kendall" />} />
                <Route path="/es/vender-pembroke-pines" element={<EsVenderCityPage slug="es/vender-pembroke-pines" />} />
                <Route path="/es/vender-aventura" element={<EsVenderCityPage slug="es/vender-aventura" />} />
                <Route path="/es/vender-fort-lauderdale" element={<EsVenderCityPage slug="es/vender-fort-lauderdale" />} />
                <Route path="/es/vender-doral"        element={<EsVenderDoralPage />} />
                <Route path="/es/vender-brickell"     element={<EsVenderBrickellPage />} />
                <Route path="/es/vender-coral-gables" element={<EsVenderCoralGablesPage />} />
                <Route path="/es/vender-weston"       element={<EsVenderWestonPage />} />
                <Route path="/es/madrid"          element={<Navigate to="/es/spain-desk" replace />} />
<Route path="*"                   element={<NotFoundPage />} />
              </Routes>
  );

  function SiteExtras() {
    const {pathname} = useLocation();
    return pathname.startsWith('/gilmar-spain') ? null : <><SeasonalSnow/><WhatsAppFloat/><AssistantLauncher/></>;
  }
  const app = (
    <StrictMode>
      <HelmetProvider>
        <>
          <BrowserRouter>
            <SchemaOrg />
            <HtmlLang />
            <ChunkErrorBoundary>
              <Suspense fallback={null}>
                {routes}
              </Suspense>
            </ChunkErrorBoundary>
            <Analytics />
            <SiteExtras />
            <AssistantDialog />
            <CookieBanner />
          </BrowserRouter>
        </>
      </HelmetProvider>
    </StrictMode>
  );

  // Always client-render, even over react-snap's prerendered markup.
  // react-snap snapshots a live browser DOM (no SSR/Suspense markers, no
  // pre-animation framer-motion styles after fix-prerender-motion.mjs, no
  // reflected `muted` attributes), so hydrateRoot can never match it — it
  // threw React #418 on every route and fell back to a full client re-render
  // anyway. createRoot gives the same result without the wasted hydration
  // pass or the console errors; the prerendered HTML still serves crawlers,
  // social scrapers, and the pre-JS first paint.
  //
  // Load the landing route's page chunk BEFORE the first render. Rendering
  // first would suspend, commit the null Suspense fallback and blank the
  // prerendered page until the chunk arrived (~400 ms on a mid-range phone).
  // A missing page file reloads the page once (see chunkReload.ts). If it still
  // fails, the prerendered page stays: mounting would replace it with an error.
  const mount = () => createRoot(rootElement).render(app);
  const matches = matchRoutes(createRoutesFromChildren(routes.props.children), window.location.pathname);
  const leaf = matches?.[matches.length - 1]?.route.element as ReactElement | undefined;
  const preload = (leaf?.type as Partial<PreloadablePage<object>> | undefined)?.preload;
  if (preload) preload().then(mount, () => { if (!rootElement.childElementCount) mount(); });
  else mount();
}
