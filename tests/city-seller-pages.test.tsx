import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { REVIEWS } from "../src/data/reviews";
import { cityForPage, matchCityFromAddress } from "../src/lib/propertyAddress";

const root = new URL("../src/", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const pages = [
  ...readdirSync(new URL("pages/", root)).filter((name) => /^Sell[A-Z]\w+Page\.tsx$/.test(name) && !["SellSouthFloridaPage.tsx", "SellSpainMarketPage.tsx"].includes(name)).map((name) => `pages/${name}`),
  ...readdirSync(new URL("pages/es/", root)).filter((name) => /^EsVender[A-Z]\w+Page\.tsx$/.test(name) && name !== "EsVenderPage.tsx").map((name) => `pages/es/${name}`),
];

test("every city seller page uses the shared design and adds no form or testimonial of its own", () => {
  assert.equal(pages.length, 22);
  for (const page of pages) {
    const source = read(page);
    assert.match(source, /<CitySellerPage content=/, page);
    assert.doesNotMatch(source, /SellerForm|IntakeForm|<form|blockquote|Testimonial/, page);
  }
});

test("the shared design has one lead form, at #contact, and starts it from the hero address", () => {
  const template = read("components/CitySellerPage.tsx");
  assert.equal(template.match(/<SellerIntakeForm/g)?.length, 1);
  assert.match(template, /id="contact"/);
  assert.match(template, /start=\{address\}/);
  assert.match(template, /pb-28 lg:pb-0/);
});

test("the review on a city page is always a real entry in reviews.ts", () => {
  const source = read("components/CityReview.tsx");
  const names = [...source.matchAll(/: "([^"]+)",$/gm), ...source.matchAll(/_REVIEW = "([^"]+)"/g)].map((match) => match[1]);
  assert.ok(names.length >= 8);
  for (const name of names) assert.ok(REVIEWS.some((review) => review.name === name), name);
});

test("a typed address finds its own city, not a shorter name inside it", () => {
  assert.equal(matchCityFromAddress("100 NE 125th St, North Miami, FL 33161"), "North Miami");
  assert.equal(matchCityFromAddress("1 Ocean Dr, miami beach"), "Miami Beach");
  assert.equal(matchCityFromAddress("1234 Main Street"), "");
  assert.equal(matchCityFromAddress("2500 Weston Rd, Davie, FL 33331"), "Davie");
});

test("the page's city is used only when the address names no place", () => {
  const typed = (propertyAddress: string) => cityForPage({ propertyAddress, city: matchCityFromAddress(propertyAddress), lat: "", lng: "", placeId: "" }, "Coral Springs");
  assert.equal(typed("1234 Main Street"), "Coral Springs");
  assert.equal(typed("1234 Main Street, Apt 4"), "Coral Springs");
  assert.equal(typed("7000 Holmberg Rd, Parkland, FL 33067"), "Parkland");
  assert.equal(typed("10 Ocean Ave, Lantana, FL 33462"), "Other");
  assert.equal(cityForPage({ propertyAddress: "10 Ocean Ave", city: "", lat: "26", lng: "-80", placeId: "abc" }, "Coral Springs"), "Other");
});
