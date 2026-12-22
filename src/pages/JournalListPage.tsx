import { useState, useMemo, type FormEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import { JsonLd } from '../components/SEO/JsonLd';
import { Link } from 'react-router-dom';
import '../components/landing-entry.css';
import '../components/home-hero.css';
import '../components/service-pages.css';
import '../components/journal-pages.css';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { MobileStickyCTA } from '../components/MobileStickyCTA';
import { getAllPosts, type PostMeta } from '../lib/markdown';
import { FEATURED_JOURNAL_SLUG, getJournalListPosts } from './journalListModel';
import { cardImages, inTopic, JOURNAL_TOPICS, SELLER_QUESTIONS, topicImage, topicLabel, type TopicKey } from './journalTopics';

const INITIAL_VISIBLE_COUNT = 12;
const SELLER_FEATURE_SLUG = 'post-occupancy-agreement-south-florida-2026';

/** Short, plain titles for the two large pieces; the articles keep their own headlines. */
const FEATURE_COPY: Record<string, { title: string; body: string }> = {
  [SELLER_FEATURE_SLUG]: {
    title: 'Sell first, move later',
    body: 'How a post-occupancy agreement lets you close your sale and stay in the home while you find the next one.',
  },
  [FEATURED_JOURNAL_SLUG]: {
    title: 'Your property abroad, in front of Miami agents',
    body: 'How the Miami Global Listings Desk presents international property to South Florida buyer agents, and what has to be verified first.',
  },
};

function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getSeriesKey(slug: string): string | null {
  if (slug.startsWith('post-occupancy-')) return 'post-occupancy';
  if (slug.startsWith('downsizing-sequence-')) return 'downsizing-sequence';
  if (slug.startsWith('net-proceeds-')) return 'net-proceeds';
  if (slug.startsWith('international-owner-')) return 'international-owner';
  if (slug.startsWith('buyer-discipline-')) return 'buyer-discipline';
  if (slug.startsWith('seller-positioning-')) return 'seller-positioning';
  return null;
}

/**
 * Diversifies the default feed so the initial 12 cards showcase distinct
 * strategic topics rather than 10 consecutive city variants of the same series,
 * while preserving every post in the full list.
 */
function diversifyPostsForFeed(posts: PostMeta[]): PostMeta[] {
  const seenSeries = new Set<string>();
  const primary: PostMeta[] = [];
  const secondary: PostMeta[] = [];

  for (const post of posts) {
    const series = getSeriesKey(post.slug);
    if (!series) {
      primary.push(post);
    } else if (!seenSeries.has(series)) {
      seenSeries.add(series);
      primary.push(post);
    } else {
      secondary.push(post);
    }
  }

  return [...primary, ...secondary];
}

export default function JournalListPage() {
  const posts = useMemo(() => getJournalListPosts(getAllPosts()), []);
  const [activeTopic, setActiveTopic] = useState<TopicKey>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);

  const featuredPost = useMemo(
    () => posts.find((p) => p.slug === FEATURED_JOURNAL_SLUG) ?? posts[0],
    [posts],
  );

  const sellerFeature = useMemo(() => posts.find((p) => p.slug === SELLER_FEATURE_SLUG), [posts]);

  const isDefaultUnfilteredView = activeTopic === 'all' && !searchQuery.trim();

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const matching = posts.filter((post) => {
      const matchesTopic = inTopic(post, activeTopic);
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q);
      return matchesTopic && matchesSearch;
    });

    if (activeTopic === 'all' && !q) {
      const withoutFeatured = matching.filter((p) => p.slug !== featuredPost?.slug && p.slug !== SELLER_FEATURE_SLUG);
      return diversifyPostsForFeed(withoutFeatured);
    }

    return matching;
  }, [posts, activeTopic, searchQuery, featuredPost]);

  const visiblePosts = useMemo(
    () => filteredPosts.slice(0, visibleCount),
    [filteredPosts, visibleCount],
  );

  const images = useMemo(() => cardImages(visiblePosts), [visiblePosts]);

  const handleTopicChange = (topic: TopicKey) => {
    setActiveTopic(topic);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const showResults = (event: FormEvent) => {
    event.preventDefault();
    document.getElementById('articles')?.scrollIntoView();
  };

  const resetFilters = () => {
    setActiveTopic('all');
    setSearchQuery('');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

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
        name: 'Market Journal',
        item: 'https://homesprofessional.com/journal',
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Market Journal — Carlos Uzcategui',
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: post.title,
      url: `https://homesprofessional.com/journal/${post.slug}`,
    })),
  };

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': 'https://homesprofessional.com/journal',
    name: 'South Florida Real Estate Market Journal',
    description:
      'Market analysis and seller insights for South Florida real estate by Carlos Uzcategui, FL SL705771.',
    url: 'https://homesprofessional.com/journal',
    author: { '@type': 'Person', '@id': 'https://homesprofessional.com/#agent' },
    publisher: { '@type': 'Organization', '@id': 'https://homesprofessional.com/#organization' },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: `https://homesprofessional.com/journal/${post.slug}`,
      ...(post.image && { image: `https://homesprofessional.com${post.image}` }),
    })),
  };

  return (
    <>
      <Helmet>
        <title>South Florida Real Estate Journal | Carlos Uzcategui</title>
        <meta
          name="description"
          content="Plain guides for South Florida owners: what you could keep from a sale, closing costs, condo assessments, selling from abroad and local market reports."
        />
        <link rel="canonical" href="https://homesprofessional.com/journal" />
        <meta property="og:title" content="South Florida Market Journal | Carlos Uzcategui" />
        <meta
          property="og:description"
          content="Plain guides for South Florida owners: what you could keep from a sale, closing costs, condo assessments, selling from abroad and local market reports."
        />
        <meta property="og:url" content="https://homesprofessional.com/journal" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://homesprofessional.com/images/og-default.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="South Florida Market Journal | Carlos Uzcategui" />
        <meta
          name="twitter:description"
          content="Plain guides for South Florida owners: what you could keep from a sale, closing costs, condo assessments, selling from abroad and local market reports."
        />
        <meta name="twitter:image" content="https://homesprofessional.com/images/og-default.png" />
      </Helmet>
      <JsonLd id="journal-list-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="journal-list-itemlist" data={itemListSchema} />
      <JsonLd id="journal-list-blog" data={blogSchema} />

      <main id="main-content" className="sv jn min-h-screen pb-28 lg:pb-0">
        <Navbar />

        <section data-hp-entry="JournalHero" className="hh-hero jn-hero" aria-labelledby="journal-title">
          <picture className="jn-hero-photo">
            <source media="(max-width: 820px)" srcSet="/images/brickell-bay-sunset-phone.webp" />
            <img src="/images/brickell-bay-sunset.webp" alt="Sunset over Biscayne Bay and Brickell, Miami" width="1920" height="1080" fetchPriority="high" decoding="async" />
          </picture>
          <div className="hh-copy">
            <h1 id="journal-title">Read this before you sell. <em>South Florida Market Journal</em></h1>
            <p className="hh-summary">Local sales, costs and contract choices in plain words, by Carlos Uzcategui.</p>
            <form className="hh-ask" role="search" onSubmit={showResults}>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search a city or topic"
                aria-label="Search market journal articles"
              />
              <button type="submit">Search</button>
            </form>
          </div>
        </section>

        <section className="jn-questions" aria-labelledby="questions-title">
          <h2 id="questions-title" className="sv-title">Start with your question</h2>
          <ul>
            {SELLER_QUESTIONS.map(({ question, slug }) => (
              <li key={slug}><Link to={`/journal/${slug}`}>{question}</Link></li>
            ))}
          </ul>
        </section>

        {isDefaultUnfilteredView && (
          <section className="jn-features" aria-label="Featured articles">
            {[sellerFeature, featuredPost].map((post) => post && (
              <article key={post.slug}>
                <img src={topicImage(post.slug === SELLER_FEATURE_SLUG ? 'moving' : 'abroad')} alt="" width="1200" height="800" loading="lazy" decoding="async" />
                <div>
                  <h2><Link to={`/journal/${post.slug}`}>{FEATURE_COPY[post.slug]?.title ?? post.title}</Link></h2>
                  <p>{FEATURE_COPY[post.slug]?.body ?? post.excerpt}</p>
                  <span className="sv-link" aria-hidden="true">Read the guide</span>
                </div>
              </article>
            ))}
          </section>
        )}

        <section id="articles" className="jn-list" aria-labelledby="articles-title">
          <div className="jn-list-head">
            <h2 id="articles-title" className="sv-title">
              {isDefaultUnfilteredView ? 'Latest articles' : searchQuery.trim() ? `Results for “${searchQuery.trim()}”` : topicLabel(activeTopic)}
            </h2>
            <p role="status">{isDefaultUnfilteredView ? `${posts.length} articles` : `${filteredPosts.length} ${filteredPosts.length === 1 ? 'article' : 'articles'}`}</p>
          </div>
          <div className="jn-topics" role="group" aria-label="Choose a topic">
            {JOURNAL_TOPICS.map(({ key, label }) => (
              <button key={key} type="button" lang={key === 'spanish' ? 'es' : undefined} aria-pressed={activeTopic === key} onClick={() => handleTopicChange(key)}>{label}</button>
            ))}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="jn-empty">
              <p>No article matches that search yet.</p>
              <p>
                <button type="button" className="sv-link" onClick={resetFilters}>Show all articles</button>{' '}
                <Link className="sv-link" to="/contact#listing-request">Ask Carlos your question</Link>
              </p>
            </div>
          ) : (
            <>
              <div className="jn-grid">
                {visiblePosts.map((post, index) => (
                  <article key={post.slug}>
                    <img src={images[index]} alt="" width="1200" height="800" loading="lazy" decoding="async" />
                    <h3><Link to={`/journal/${post.slug}`}>{post.title}</Link></h3>
                    <p>{formatDate(post.date)}{post.readTime ? ` · ${post.readTime} min read` : ''}</p>
                  </article>
                ))}
              </div>
              <p className="sv-source">Article pictures are for illustration, some made with AI. They do not show listings.</p>
              {visibleCount < filteredPosts.length && (
                <button type="button" className="hh-button jn-load" onClick={() => setVisibleCount((prev) => prev + INITIAL_VISIBLE_COUNT)}>
                  Show {Math.min(INITIAL_VISIBLE_COUNT, filteredPosts.length - visibleCount)} more articles
                </button>
              )}
            </>
          )}

          {/* Every article stays linked in the page, open or closed. */}
          <details className="jn-index">
            <summary>See all {posts.length} articles by title</summary>
            <ul>
              {posts.map((post) => (
                <li key={post.slug}><Link to={`/journal/${post.slug}`}>{post.title}</Link></li>
              ))}
            </ul>
          </details>
        </section>

        <section className="jn-close" aria-labelledby="journal-close-title">
          <div>
            <h2 id="journal-close-title" className="sv-title">What would these numbers mean for your home?</h2>
            <p>Give Carlos your address. He compares recent sales near you and shows what you could keep. No listing commitment.</p>
          </div>
          <div className="sv-hero-links">
            <Link className="hh-button" to="/home-value">Get my home value</Link>
            <Link to="/contact">Talk with Carlos</Link>
          </div>
        </section>

        <Footer />
        <MobileStickyCTA />
      </main>
    </>
  );
}
