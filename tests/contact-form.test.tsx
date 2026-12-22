import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { LeadForm } from "../src/components/LeadForm";
import { contactArrival, parseReach, topicFields } from "../src/components/contactFormModel";
import { classifyInquiry } from "../netlify/functions/_shared/hubspotSync.mjs";

test("one field accepts a phone, an email or both", () => {
  assert.deepEqual(parseReach("(954) 865-6622"), { email: "", phone: "(954) 865-6622" });
  assert.deepEqual(parseReach("+34 600 000 000"), { email: "", phone: "+34 600 000 000" });
  assert.deepEqual(parseReach(" owner@example.com "), { email: "owner@example.com", phone: "" });
  assert.deepEqual(parseReach("owner@example.com or 305 555 0100"), { email: "owner@example.com", phone: "305 555 0100" });
  for (const bad of ["", "call me", "555 0100", "owner@example"]) assert.equal(parseReach(bad), null, bad);
});

test("the chosen topic reaches the CRM as what it is", () => {
  const segment = (topic: Parameters<typeof topicFields>[0], desk?: string) =>
    String(classifyInquiry("seller-consultation", topicFields(topic, desk)));
  const south = segment("seller"), buyer = segment("buyer"), referral = segment("referral"), abroad = segment("international");
  assert.match(south, /seller/);
  assert.match(buyer, /buyer/);
  assert.match(referral, /referral/);
  assert.match(abroad, /international/);
  assert.equal(segment("international", "spain-developer") === south, false);
  assert.equal(segment(null), segment("other"), "an unknown purpose is left for review");
  assert.doesNotMatch(segment(null), /seller|buyer/);
});

test("links choose the topic and a plain visit chooses nothing", () => {
  const from = (query: string) => contactArrival(new URLSearchParams(query));
  assert.deepEqual(from("intent=seller&market=latam"), { desk: "", topic: "seller" });
  assert.deepEqual(from("desk=spain-agency"), { desk: "spain-agency", topic: "international" });
  assert.deepEqual(from("desk=constructor&intent=toString"), { desk: "", topic: undefined });
  assert.doesNotMatch(renderToStaticMarkup(<LeadForm />), /checked=""/);
  assert.match(renderToStaticMarkup(<LeadForm lang="es" topic="seller" />), /¿Qué propiedad piensa vender\?/);
});
