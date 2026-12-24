import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Proof } from '../src/components/Proof';

// The seller introduction no longer carries its own review card; the scrolling
// review feed directly below it shows the verified client reviews.
test('the seller introduction keeps the planner and the review feed without the review card', () => {
  const html = renderToStaticMarkup(<Proof />);
  assert.match(html, /Sell your home\./);
  assert.match(html, /Plan what comes next\./);
  assert.match(html, /href="#list-here"/);
  assert.match(html, /id="client-reviews"/);
  assert.match(html, /Client reviews\. Tap one to read it in full\./);
  assert.match(html, /Diego Tolotto/);
  assert(!html.includes('Client experiences'));
  assert(!html.includes('Pause rotating reviews'));
  assert(!html.includes('5.0 Average'));
});

test('the Spanish seller introduction keeps the planner and the review feed without the review card', () => {
  const html = renderToStaticMarkup(<Proof lang="es" />);
  assert.match(html, /Venda su casa\./);
  assert.match(html, /Planifique su próxima etapa\./);
  assert.match(html, /href="#list-here"/);
  assert.match(html, /Opiniones de clientes\. Toque una/);
  assert.match(html, /Diego Tolotto/);
  assert(!html.includes('Experiencias de clientes'));
  assert(!html.includes('Pausar reseñas'));
});
