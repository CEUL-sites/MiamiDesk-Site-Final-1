import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { MobileStickyCTA } from '../components/MobileStickyCTA';
import { DesktopStickyCTA } from '../components/DesktopStickyCTA';
import { ExitIntentModal } from '../components/ExitIntentModal';
import { HeroSellerForm } from '../components/HeroSellerForm';
import { ARTICLE_FORM_ID, barActionFor, hasSellerForm, JournalSellerCTA, offerFor } from '../components/JournalSellerCTA';
import { AuthorBio } from '../components/AuthorBio';
import { getPostBySlug, getAllPosts, loadPostHtml, getCachedPostHtml } from '../lib/markdown';
import { JOURNAL_FAQS } from '../content/journal-faqs';
import journalSchemas from '../data/journalSchemas.json';
import { pushEvent } from '../lib/analytics';
import { getAttribution } from '../lib/attribution';
import { CONTACT } from '../constants';
import { JsonLd } from '../components/SEO/JsonLd';
import { isSpanishPost, topicFor, topicImage } from './journalTopics';
import '../components/landing-entry.css';
import '../components/home-hero.css';
import '../components/service-pages.css';
import '../components/journal-pages.css';

const COPY = {
  en: {
    by: 'By', role: 'Florida licensed real estate sales associate SL705771, United Realty Group', read: 'min read',
    faq: 'Questions owners ask', related: 'Read next', all: 'All articles', picture: 'Picture for illustration. Not a listing.',
    links: [['What is my home worth?', '/home-value'], ['How Carlos sells homes', '/sell'], ['Property outside Florida', '/global-desk']],
  },
  es: {
    by: 'Por', role: 'Agente asociado con licencia de Florida SL705771, United Realty Group', read: 'min de lectura',
    faq: 'Preguntas de propietarios', related: 'Siga leyendo', all: 'Todos los artículos', picture: 'Imagen ilustrativa. No es una propiedad en venta.',
    links: [['¿Cuánto vale mi casa?', '/es/vender#informe'], ['Cómo vende Carlos', '/es/vender'], ['Propiedades fuera de Florida', '/es/spain-desk']],
  },
} as const;

function formatDate(iso: string, locale = 'en-US'): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function JournalPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const [bodyHtml, setBodyHtml] = useState<string>(() => (slug ? getCachedPostHtml(slug) : '') || '');

  useEffect(() => {
    if (!slug) return;
    let active = true;
    loadPostHtml(slug).then((html) => {
      if (active) setBodyHtml(html);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  // journal_view — fires once per slug, suppressed during react-snap prerender
  useEffect(() => {
    if (!post || navigator.webdriver) return;
    pushEvent("journal_view", {
      journal_slug: post.slug,
      page_title: post.title,
      category: post.category,
      market: post.market ?? "South Florida",
      funnel_stage: post.funnel_stage ?? "awareness",
      created_by: post.created_by ?? "unknown",
      content_goal: post.content_goal ?? "seller_lead",
      ...getAttribution(),
    });
  }, [post?.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  // Same-category posts first (already newest-first), padded with recent ones.
  const relatedPosts = post
    ? (() => {
        const others = getAllPosts().filter((p) => p.slug !== post.slug);
        // Same language first, then the same subject, then the same category.
        const spanish = isSpanishPost(post.slug);
        const closeness = (p: typeof post) =>
          (isSpanishPost(p.slug) === spanish ? 4 : 0) + (topicFor(p) === topicFor(post) ? 2 : 0) + (p.category === post.category ? 1 : 0);
        return [...others].sort((a, b) => closeness(b) - closeness(a)).slice(0, 3);
      })()
    : [];

  if (!post) {
    return <NotFoundPage />;
  }

  const ogImage = post.image
    ? `https://homesprofessional.com${post.image}`
    : 'https://homesprofessional.com/images/og-default.png';
  const ogImageType = ogImage.endsWith('.png') ? 'image/png' : 'image/jpeg';

  const dateModified = post.updated || post.date;
  const faqs = JOURNAL_FAQS[post.slug] ?? [];
  const showSellerForm = hasSellerForm(post);
  const offer = offerFor(post);
  const lang = isSpanishPost(post.slug) ? 'es' : 'en';
  const t = COPY[lang];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified,
    image: ogImage,
    author: {
      '@type': 'Person',
      '@id': 'https://homesprofessional.com/#person',
      name: 'Carlos Uzcategui',
      url: 'https://homesprofessional.com/about',
      jobTitle: 'REALTOR® · Florida License SL705771',
      knowsLanguage: ['en', 'es'],
      knowsAbout: [
        'South Florida real estate',
        'Miami MLS',
        'seller representation',
        'international buyers',
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Florida Real Estate License',
          identifier: 'SL705771',
          credentialCategory: 'license',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Florida Department of Business and Professional Regulation',
          },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Certified Luxury Home Marketing Specialist (CLHMS)',
          credentialCategory: 'designation',
        },
      ],
      worksFor: {
        '@type': 'Organization',
        '@id': 'https://homesprofessional.com/#organization',
        name: 'United Realty Group',
      },
      sameAs: [
        'https://www.realtor.com/realestateagents/56b2bc997e54f7010020ea51',
        CONTACT.linkedin,
        CONTACT.youtube,
      ],
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://homesprofessional.com/#organization',
      name: 'United Realty Group',
      url: 'https://www.urgfl.com/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://homesprofessional.com/images/urg-logo-original.webp',
      },
    },
    url: `https://homesprofessional.com/journal/${post.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://homesprofessional.com/journal/${post.slug}`,
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': 'https://homesprofessional.com/journal',
      name: 'South Florida Real Estate Journal',
    },
  };

  const faqSchema = faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://homesprofessional.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Journal',
        item: 'https://homesprofessional.com/journal',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://homesprofessional.com/journal/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <Helmet>
        {/* react-helmet-async needs a single string child in <title>;
            mixed JSX children render an empty tag. */}
        <title>{post.seoTitle || post.title}</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://homesprofessional.com/journal/${post.slug}`} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://homesprofessional.com/journal/${post.slug}`} />
        <meta property="og:title" content={post.seoTitle || post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:alt" content={post.title} />
        <meta property="og:image:type" content={ogImageType} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:modified_time" content={dateModified} />
        <meta property="article:author" content="Carlos Uzcategui" />
        <meta property="article:section" content={post.category} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.seoTitle || post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:image:alt" content={post.title} />
      </Helmet>
      <JsonLd id={`journal-${post.slug}-article`} data={(journalSchemas as Record<string, unknown>)[post.slug] ?? articleSchema} />
      <JsonLd id={`journal-${post.slug}-breadcrumb`} data={breadcrumbSchema} />
      {faqSchema && <JsonLd id={`journal-${post.slug}-faq`} data={faqSchema} />}

      <main id="main-content" className="sv jn min-h-screen pb-20 lg:pb-0" lang={lang === 'es' ? 'es' : undefined}>
        <Navbar />

        <header className="ja-head">
          <div>
            <nav aria-label="Breadcrumb"><Link to="/journal">Journal</Link></nav>
            <h1>{post.title}</h1>
            <p className="ja-dek">{post.excerpt}</p>
            <div className="ja-by">
              <img src={CONTACT.headshotSmall} alt="" width="56" height="56" decoding="async" />
              <p>
                <strong>{t.by} <Link to="/about">Carlos Uzcategui</Link></strong>
                <span>{t.role}</span>
                <span>{formatDate(post.date, lang === 'es' ? 'es-US' : 'en-US')}{post.readTime > 0 && ` · ${post.readTime} ${t.read}`}</span>
              </p>
            </div>
          </div>
          <figure>
            <img src={topicImage(topicFor(post))} alt="" width="1200" height="800" loading="lazy" decoding="async" />
            <figcaption>{t.picture}</figcaption>
          </figure>
        </header>

        <JournalSellerCTA variant="top" post={post} formOnPage={showSellerForm} />

        <article className="ja-body">
          <div className="prose-journal" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        </article>

        {/* The next step comes straight after the last paragraph. */}
        {showSellerForm ? (
          <section id={ARTICLE_FORM_ID} className="ja-form" aria-labelledby="article-form-title">
            <div>
              <h2 id="article-form-title" className="sv-title">{offer.heading}</h2>
              <p>{offer.body}</p>
            </div>
            <div className="seller-form-on-dark">
              <HeroSellerForm compact lang={lang} sourcePage={`journal-${post.slug}`} />
            </div>
          </section>
        ) : (
          <JournalSellerCTA variant="mid" post={post} />
        )}

        {faqs.length > 0 && (
          <section className="ja-faq" aria-labelledby="article-faq-title">
            <h2 id="article-faq-title" className="sv-title">{t.faq}</h2>
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </section>
        )}

        <AuthorBio lang={lang} />

        <section className="ja-next" aria-labelledby="article-next-title">
          <h2 id="article-next-title" className="sv-title">{t.related}</h2>
          <div className="jn-grid">
            {relatedPosts.map((rp) => (
              <article key={rp.slug}>
                <img src={topicImage(topicFor(rp))} alt="" width="1200" height="800" loading="lazy" decoding="async" />
                <h3><Link to={`/journal/${rp.slug}`}>{rp.title}</Link></h3>
              </article>
            ))}
          </div>
          <p className="sv-links">
            {t.links.map(([label, href]) => <Link key={href} className="sv-link" to={href}>{label}</Link>)}
            <Link className="sv-link" to="/journal">{t.all}</Link>
          </p>
        </section>

        <JournalSellerCTA variant="bottom" post={post} formOnPage={showSellerForm} />

        <Footer />
        <MobileStickyCTA lang={lang} action={barActionFor(post)} />
        <DesktopStickyCTA lang={lang} />
        <ExitIntentModal />
      </main>
    </>
  );
}
