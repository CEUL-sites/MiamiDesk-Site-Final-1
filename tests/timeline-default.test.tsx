import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { renderToStaticMarkup } from 'react-dom/server';
import { HeroSellerForm } from '../src/components/HeroSellerForm';
import { RanchListingForm } from '../src/components/forms/RanchListingForm';
import { SpainSellerForm } from '../src/components/forms/SpainSellerForm';

// A preselected "Exploring options" was scored as the owner's own answer and
// marked reachable homepage sellers "P3 · Review" instead of "P2 · Call today".
const forms: Record<string, (lang: 'en' | 'es') => React.ReactElement> = {
  homepage: (lang) => <HeroSellerForm lang={lang} sourcePage="test" />,
  ranch: (lang) => <RanchListingForm lang={lang} sourcePage="test" />,
  spain: (lang) => <SpainSellerForm lang={lang} sourcePage="test" />,
};
for (const [name, form] of Object.entries(forms)) for (const lang of ['en', 'es'] as const) {
  test(`${name} form (${lang}) starts with no timeline selected`, () => {
    const html = renderToStaticMarkup(<MemoryRouter>{form(lang)}</MemoryRouter>);
    const select = html.match(/<select name="timeline"[\s\S]*?<\/select>/)?.[0];
    assert.ok(select, 'the timeline question is present');
    assert.match(select, lang === 'es' ? /<option value="" selected="">[^<]*\(opcional\)/ : /<option value="" selected="">[^<]*\(optional\)/);
    assert.equal(select.match(/selected=""/g)?.length, 1);
  });
}
