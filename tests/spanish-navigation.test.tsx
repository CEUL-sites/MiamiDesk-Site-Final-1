import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFile } from "node:fs/promises";
import { MemoryRouter } from "react-router-dom";
import { Navbar } from "../src/components/Navbar";

test("Spanish navbar routes Valoración and Global Desk in Spanish without altering English chrome", () => {
  const esHomeHtml = renderToStaticMarkup(
    <MemoryRouter initialEntries={["/es"]}>
      <Navbar />
    </MemoryRouter>,
  );
  assert.match(esHomeHtml, /href="\/es\/vender#informe"[^>]*>Valoración</);
  assert.match(esHomeHtml, /href="\/es\/spain-desk"[^>]*>Global Desk</);
  assert.match(esHomeHtml, /href="\/es#list-here"/);
  assert.doesNotMatch(esHomeHtml, /href="\/home-value"[^>]*>Valoración</);

  const esVenderHtml = renderToStaticMarkup(
    <MemoryRouter initialEntries={["/es/vender"]}>
      <Navbar />
    </MemoryRouter>,
  );
  assert.match(esVenderHtml, /href="#informe"/);

  const enHomeHtml = renderToStaticMarkup(
    <MemoryRouter initialEntries={["/"]}>
      <Navbar />
    </MemoryRouter>,
  );
  assert.match(enHomeHtml, /href="\/home-value"[^>]*>Home Value</);
  assert.match(enHomeHtml, /href="\/global-desk"[^>]*>Global Desk</);
  assert.match(enHomeHtml, /href="\/#list-here"/);

  // Brokerage first, then Carlos, then the licence date. No describing word beside REALTOR®.
  assert.match(enHomeHtml, /United Realty Group<\/span>.*?Carlos Uzcategui, REALTOR®<\/span>.*?Licensed in Florida since 2001<\/span>/);
  assert.match(esHomeHtml, /United Realty Group<\/span>.*?Carlos Uzcategui, REALTOR®<\/span>.*?Con licencia en Florida desde 2001<\/span>/);
});

test("EsVenderPage keeps #informe anchor with scroll clearance for fixed Navbar", async () => {
  const src = await readFile(
    new URL("../src/pages/es/EsVenderPage.tsx", import.meta.url),
    "utf8",
  );
  assert.match(src, /<section id="informe" className="scroll-mt-24 /);
});
