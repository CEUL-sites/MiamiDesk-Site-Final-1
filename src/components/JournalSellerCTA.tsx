import { Link } from 'react-router-dom';
import { CONTACT } from '../constants';
import { pushEvent } from '../lib/analytics';
import { getAttribution } from '../lib/attribution';
import type { PostMeta } from '../lib/markdown';
import { isSpanishPost } from '../pages/journalTopics';

interface Props {
  post: PostMeta;
  variant: 'top' | 'mid' | 'bottom';
  /** The seller form is further down this same article, so the strip jumps to it. */
  formOnPage?: boolean;
}

interface JournalOffer {
  eyebrow: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaType: string;
  topic: string;
  whatsappMessage: string;
  /** false when the reader needs another page's form (buyers, property abroad). */
  sellerForm?: false;
  destination?: string;
  anchor?: string;
  bottomNote?: string;
  appendBrokerageToEyebrow?: boolean;
}

const DEFAULT_OFFER: JournalOffer = {
  eyebrow: 'Private Seller Desk · South Florida',
  heading: 'What could you keep from your sale?',
  body: 'Give the address. Carlos compares recent sales near you, estimates the costs and shows what could be left for you.',
  ctaLabel: 'See what I could keep',
  ctaType: 'seller_strategy_review',
  topic: 'seller-strategy',
  whatsappMessage: 'Hello Carlos, I am considering selling a property in South Florida and would like a private seller strategy review.',
};

const SPANISH_OFFER: JournalOffer = {
  eyebrow: 'Vender en el sur de Florida',
  heading: '¿Cuánto podría quedarle de su venta?',
  body: 'Indique la dirección. Carlos compara las ventas recientes cercanas, estima los gastos y le muestra cuánto podría quedarle.',
  ctaLabel: 'Ver cuánto podría quedarme',
  ctaType: 'seller_strategy_review',
  topic: 'seller-strategy-es',
  whatsappMessage: 'Hola Carlos, estoy pensando en vender una propiedad en el sur de Florida y quisiera una revisión privada.',
  destination: '/es/vender',
  anchor: 'informe',
  bottomNote: 'Sin compromiso de venta.',
};

/** Articles about property outside Florida lead to the Global Desk, not to a Florida seller page. */
const GLOBAL_OFFER: JournalOffer = {
  eyebrow: 'Miami Global Listings Desk',
  heading: 'Do you own or represent property abroad?',
  body: 'Tell Carlos where the property is and who represents it. He reviews whether it fits the desk and explains the next step in writing.',
  ctaLabel: 'Present a property',
  ctaType: 'global_desk_review',
  topic: 'global-desk',
  whatsappMessage: 'Hello Carlos, I read your article about international property and would like to present one for review.',
  sellerForm: false,
  destination: '/global-desk',
  anchor: 'listing-request',
  bottomNote: '',
  appendBrokerageToEyebrow: false,
};

const GLOBAL_OFFER_ES: JournalOffer = {
  ...GLOBAL_OFFER,
  heading: '¿Tiene o representa una propiedad en España?',
  body: 'Cuéntele a Carlos dónde está la propiedad y quién la representa. Revisa si encaja en el desk y le explica el siguiente paso por escrito.',
  ctaLabel: 'Presentar una propiedad',
  topic: 'global-desk-es',
  whatsappMessage: 'Hola Carlos, leí su artículo sobre propiedades internacionales y quisiera presentar una para su revisión.',
  destination: '/es/spain-desk',
};

const BUYER_OFFER: JournalOffer = {
  eyebrow: 'Buying in South Florida',
  heading: 'Planning to buy here?',
  body: 'Tell Carlos your area, budget and date. He sends homes that fit and goes through the full monthly cost with you.',
  ctaLabel: 'Tell Carlos what I need',
  ctaType: 'buyer_consultation',
  topic: 'buyer-plan',
  whatsappMessage: 'Hello Carlos, I read your buyer guide and would like help finding a home in South Florida.',
  sellerForm: false,
  destination: '/buy',
  anchor: 'buyer-mandate',
  bottomNote: '',
};

const OFFERS_BY_SLUG: Record<string, JournalOffer> = {
  'vender-casa-doral-valoracion-cma-gastos-netos-2027': { ...SPANISH_OFFER, destination: '/es/vender-doral', anchor: 'contact' },
  'vender-vivienda-lujo-madrid-compradores-miami-eeuu-2027': GLOBAL_OFFER_ES,
  'vender-propiedad-espana-compradores-miami-eeuu-2027': GLOBAL_OFFER_ES,
  'south-florida-spain-cross-border-real-estate-2027-guide': GLOBAL_OFFER,
  'miami-listing-desk-spanish-prime-real-estate': GLOBAL_OFFER,
  'global-luxury-investment-buyer-agent-network-2026': GLOBAL_OFFER,
  'moving-from-new-york-to-miami-beach-buying-primary-residence-2026': BUYER_OFFER,
  'buyer-agent-agreement-miami-2026': BUYER_OFFER,
  'south-florida-2027-conforming-loan-limits-855400-guide': BUYER_OFFER,
  'international-investor-south-florida-income-property-2026': BUYER_OFFER,
  'latin-american-buyers-miami-property-advisor-2026': BUYER_OFFER,
  'moving-to-south-florida-choosing-county-2027': BUYER_OFFER,
  'post-occupancy-agreement-south-florida-2026': {
    eyebrow: 'Sell first, move later',
    heading: 'Do you need time in the home after closing?',
    body: 'Give the address and tell Carlos when you need to move. He shows what the sale could leave you and how the extra time can be written into the offer.',
    ctaLabel: 'Plan my sale and my move',
    ctaType: 'post_occupancy_plan',
    topic: 'post-occupancy',
    whatsappMessage: 'Hello Carlos, I read your post-occupancy guide. I would like to sell and stay in the home for a while after closing.',
  },
  'miami-dade-county-real-estate-market-2026-2027-guide': {
    eyebrow: 'Your home in Miami-Dade',
    heading: 'What do these Miami-Dade numbers mean for your home?',
    body: 'A county number is an average. Give the address and Carlos compares the recent sales and the homes for sale closest to yours.',
    ctaLabel: 'Compare my home',
    ctaType: 'county_market_comparison',
    topic: 'miami-dade-market',
    whatsappMessage: 'Hello Carlos, I read your Miami-Dade market guide and would like to compare my home with recent sales nearby.',
  },
  'broward-county-real-estate-market-2026-2027-guide': {
    eyebrow: 'Your home in Broward',
    heading: 'What do these Broward numbers mean for your home?',
    body: 'A county number is an average. Give the address and Carlos compares the recent sales and the homes for sale closest to yours.',
    ctaLabel: 'Compare my home',
    ctaType: 'county_market_comparison',
    topic: 'broward-market',
    whatsappMessage: 'Hello Carlos, I read your Broward market guide and would like to compare my home with recent sales nearby.',
  },
  'palm-beach-county-real-estate-market-2026-2027-guide': {
    eyebrow: 'Your home in Palm Beach County',
    heading: 'What do these Palm Beach numbers mean for your home?',
    body: 'A county number is an average. Give the address and Carlos compares the recent sales and the homes for sale closest to yours.',
    ctaLabel: 'Compare my home',
    ctaType: 'county_market_comparison',
    topic: 'palm-beach-market',
    whatsappMessage: 'Hello Carlos, I read your Palm Beach County market guide and would like to compare my home with recent sales nearby.',
  },
  'weston-homebuyer-purchase-assistance-2026': {
    eyebrow: 'Weston Property Consultation',
    heading: 'Discuss your Weston purchase or property plan',
    body: 'Carlos can help you evaluate a purchase, property condition, timing, and contract considerations. Broward County and the relevant providers determine program eligibility and funding.',
    ctaLabel: 'Contact Carlos',
    ctaType: 'weston_property_consultation',
    topic: 'weston-housing-options',
    whatsappMessage: 'Hello Carlos, I read your Weston housing assistance guide and would like to discuss a Weston property decision.',
    sellerForm: false,
    destination: '/contact',
    anchor: 'listing-request',
    bottomNote: '',
  },
  'international-luxury-properties-miami-buyer-agents-global-desk': {
    eyebrow: 'Miami Global Desk · International Property',
    heading: 'Request a private Global Desk property review',
    body: 'Our team will review the property, mandate structure, South Florida buyer-agent fit, and professional cooperation terms before recommending activation.',
    ctaLabel: 'Request a Global Desk Review',
    ctaType: 'global_desk_review',
    topic: 'global-desk',
    whatsappMessage: 'Hello Carlos, I read your Global Desk article and would like to request a private property review.',
    sellerForm: false,
    destination: '/global-desk',
    anchor: 'listing-request',
    bottomNote: '',
    appendBrokerageToEyebrow: false,
  },
  'south-florida-market-by-market-what-buyers-verify-2026': {
    eyebrow: 'Private Position Analysis · South Florida',
    heading: 'Which buyer fits your home?',
    body: 'Give the address. Carlos looks at the likely buyer, the homes competing with yours and a price range you can defend.',
    ctaLabel: 'Review my home',
    ctaType: 'property_position_analysis',
    topic: 'property-positioning',
    whatsappMessage: 'Hello Carlos, I read your South Florida positioning analysis and would like a private property position analysis before I list.',
  },
  'seller-closing-costs-south-florida-2026': {
    eyebrow: 'Seller Net Proceeds · South Florida',
    heading: 'What would be left after costs?',
    body: 'Give the address. Carlos estimates a sale price range, the closing costs and your loan payoff, so you see a net number before you decide.',
    ctaLabel: 'Estimate what I keep',
    ctaType: 'seller_net_proceeds_review',
    topic: 'net-proceeds',
    whatsappMessage: 'Hello Carlos, I read your South Florida seller-cost guide and would like a property-specific net proceeds review.',
  },
  'hoa-impact-home-sale-south-florida-2026': {
    eyebrow: 'Pre-Listing HOA Review · South Florida',
    heading: 'Will your association affect the sale?',
    body: 'Give the address. Carlos goes through the association documents, assessments and financing questions that buyers will raise.',
    ctaLabel: 'Check my association',
    ctaType: 'prelisting_hoa_risk_review',
    topic: 'hoa-risk',
    whatsappMessage: 'Hello Carlos, I read your HOA financials guide and would like a pre-listing HOA risk review for my property.',
  },
  'south-florida-may-2026-market-report-home-sellers': {
    eyebrow: 'Current-Market Review · South Florida',
    heading: 'What does this report mean for your home?',
    body: 'Give the address. Carlos compares the recent sales and the homes for sale closest to yours.',
    ctaLabel: 'Compare my home',
    ctaType: 'current_market_position_review',
    topic: 'current-market-position',
    whatsappMessage: 'Hello Carlos, I read your South Florida market report and would like a current-market position review for my property.',
  },
};

/** Florida seller articles carry the short seller form; buyer and Global Desk articles link to their own page. */
export function hasSellerForm(post: PostMeta): boolean {
  return offerFor(post).sellerForm !== false;
}

const BAR_LABELS: Record<string, string> = {
  '/global-desk': 'Discuss property', '/es/spain-desk': 'Consultar', '/buy': 'Start my search', '/contact': 'Ask Carlos',
};

/** The phone bar's action when the article is not about selling in Florida. */
export function barActionFor(post: PostMeta): { label: string; href: string } | undefined {
  const { sellerForm, destination = '', anchor } = offerFor(post);
  const label = BAR_LABELS[destination];
  return sellerForm === false && label ? { label, href: anchor ? `${destination}#${anchor}` : destination } : undefined;
}

export function offerFor(post: PostMeta): JournalOffer {
  return OFFERS_BY_SLUG[post.slug] ?? (isSpanishPost(post.slug) ? SPANISH_OFFER : DEFAULT_OFFER);
}

// Map a post's market to its dedicated city seller page when one exists, so a
// city-specific article passes topical relevance to the matching money page
// instead of only the generic hub. Markets without a page fall back to the hub.
const SELL_PAGE_BY_MARKET: Record<string, string> = {
  'Miami': '/sell-miami',
  'Brickell': '/sell-brickell',
  'Downtown Miami': '/sell-downtown-miami',
  'Coral Gables': '/sell-coral-gables',
  'Doral': '/sell-doral',
  'Kendall': '/sell-kendall',
  'Aventura': '/sell-aventura',
  'North Miami': '/sell-north-miami',
  'Hallandale Beach': '/sell-hallandale-beach',
  'Weston': '/sell-weston',
  'Fort Lauderdale': '/sell-fort-lauderdale',
  'Pompano Beach': '/sell-pompano-beach',
  'Coral Springs': '/sell-coral-springs',
  'Pembroke Pines': '/sell-pembroke-pines',
  'Plantation': '/sell-plantation',
  'Sunrise': '/sell-sunrise',
  'Boca Raton': '/sell-boca-raton',
};

function sellPageFor(post: PostMeta): string {
  return (post.market && SELL_PAGE_BY_MARKET[post.market]) || '/sell';
}

function track(ctaType: string, location: string, post: PostMeta, offer: JournalOffer) {
  if (navigator.webdriver) return;
  pushEvent('journal_cta_click', {
    cta_type: ctaType,
    cta_location: location,
    journal_slug: post.slug,
    category: post.category,
    market: post.market ?? 'South Florida',
    funnel_stage: post.funnel_stage ?? 'awareness',
    content_goal: post.content_goal ?? 'seller_lead',
    offer_topic: offer.topic,
    offer_name: offer.ctaLabel,
    ...getAttribution(),
  });
}

function offerHref(post: PostMeta, variant: Props['variant'], offer: JournalOffer): string {
  // Never append utm_* parameters to internal links: in GA4 they split the
  // active session and overwrite original organic, AI, or referral attribution.
  const params = new URLSearchParams({
    journal_origin: post.slug,
    journal_offer: offer.topic,
    journal_cta: variant,
  });
  const destination = offer.destination ?? sellPageFor(post);
  const anchor = offer.anchor ?? 'contact';
  return `${destination}?${params.toString()}#${anchor}`;
}

function whatsappHref(offer: JournalOffer): string {
  return `${CONTACT.whatsappUS.split('?')[0]}?text=${encodeURIComponent(offer.whatsappMessage)}`;
}

/** Where the seller form sits in an article, for the strip above the text. */
export const ARTICLE_FORM_ID = 'contact';

export function JournalSellerCTA({ post, variant, formOnPage = false }: Props) {
  // Every variant routes to the page that matches the article's market, so a
  // reader of a Brickell guide lands on the Brickell seller page and its form.
  const offer = offerFor(post);
  const sellHref = formOnPage && variant === 'bottom' ? offerHref(post, variant, offer).split('#')[0] : offerHref(post, variant, offer);
  const whatsapp = whatsappHref(offer);
  const spanish = isSpanishPost(post.slug);
  const note = offer.bottomNote ?? 'No listing commitment is required.';
  const eyebrow = offer.appendBrokerageToEyebrow === false ? offer.eyebrow : `${offer.eyebrow} · United Realty Group`;
  const city = offer === DEFAULT_OFFER && post.market && SELL_PAGE_BY_MARKET[post.market] ? post.market : '';
  const heading = city ? `Selling in ${city}?` : offer.heading;

  if (variant === 'top') {
    return (
      <div className="ja-strip">
        <p>{heading}</p>
        {formOnPage
          ? <a href={`#${ARTICLE_FORM_ID}`} onClick={() => track(offer.ctaType, 'post_top', post, offer)}>{offer.ctaLabel}</a>
          : <Link to={sellHref} onClick={() => track(offer.ctaType, 'post_top', post, offer)}>{offer.ctaLabel}</Link>}
      </div>
    );
  }

  if (variant === 'mid') {
    return (
      <section className="ja-step" aria-label={offer.heading}>
        <h2>{offer.heading}</h2>
        <p>{offer.body}</p>
        <div className="sv-hero-links">
          <Link className="hh-button" to={sellHref} onClick={() => track(offer.ctaType, 'post_mid', post, offer)}>{offer.ctaLabel}</Link>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_us', 'post_mid', post, offer)}>WhatsApp</a>
        </div>
      </section>
    );
  }

  const closing = !formOnPage
    ? { heading: offer.heading, body: offer.body, label: offer.ctaLabel }
    : spanish
      ? { heading: '¿Quiere saber cómo vende Carlos?', body: 'Vea cómo pone precio, presenta y negocia una venta, y lo que los propietarios suelen preguntar.', label: 'Cómo vende Carlos' }
      : {
          heading: city ? `Selling in ${city}?` : 'How would Carlos sell your home?',
          body: 'See how he prices, presents and negotiates a sale, and what owners usually ask first.',
          label: city ? `Sell in ${city}` : 'How Carlos sells',
        };

  return (
    <section className="jn-close">
      <div>
        <p className="ja-kicker">{eyebrow}</p>
        <h2 className="sv-title">{closing.heading}</h2>
        <p>{closing.body}{note ? ` ${note}` : ''}</p>
      </div>
      <div className="sv-hero-links">
        <Link className="hh-button" to={sellHref} onClick={() => track(offer.ctaType, 'post_bottom', post, offer)}>{closing.label}</Link>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_us', 'post_bottom', post, offer)}>WhatsApp</a>
      </div>
    </section>
  );
}
