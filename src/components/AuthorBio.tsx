import { Link } from 'react-router-dom';
import { CONTACT } from '../constants';
import figures from '../data/figures.json';

const COPY = {
  en: {
    label: 'About the author',
    alt: 'Carlos Uzcategui, Florida licensed real estate sales associate',
    body: `Licensed in Florida since 2001, ${figures.yearsLicensed.value} years. Carlos sells homes in Miami-Dade, Broward and Palm Beach with United Realty Group, in English and Spanish, and holds the SRS, CLHMS and SFR designations.`,
    more: 'More about Carlos', talk: 'Talk with Carlos', talkHref: '/contact#listing-request',
  },
  es: {
    label: 'Sobre el autor',
    alt: 'Carlos Uzcategui, agente asociado con licencia de Florida',
    body: `Con licencia en Florida desde 2001, ${figures.yearsLicensed.value} años. Carlos vende viviendas en Miami-Dade, Broward y Palm Beach con United Realty Group, en español e inglés, y tiene las certificaciones SRS, CLHMS y SFR.`,
    more: 'Más sobre Carlos', talk: 'Hable con Carlos', talkHref: '/es/contacto#listing-request',
  },
} as const;

/** Who wrote the article, with his licence history and direct links. Shown under every journal post. */
export function AuthorBio({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const t = COPY[lang];
  return (
    <aside className="ja-author" aria-label={t.label}>
      <img src={CONTACT.headshotSmall} alt={t.alt} width="96" height="96" loading="lazy" decoding="async" />
      <div>
        <h2>Carlos Uzcategui</h2>
        <p>{t.body}</p>
        <p className="sv-links">
          <Link className="sv-link" to="/about">{t.more}</Link>
          <Link className="sv-link" to={t.talkHref}>{t.talk}</Link>
        </p>
      </div>
    </aside>
  );
}
