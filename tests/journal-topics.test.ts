import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import journalIndex from "../src/data/journalIndex.json";
import { cardImages, inTopic, isSpanishPost, JOURNAL_TOPICS, SELLER_QUESTIONS, SPANISH_SLUGS } from "../src/pages/journalTopics";

test("every article has a topic picture that exists", () => {
  for (const image of new Set(cardImages(journalIndex))) assert.ok(existsSync(`public${image}`), image);
});

test("every seller question opens a published article", () => {
  const slugs = new Set(journalIndex.map((post) => post.slug));
  for (const { slug, question } of SELLER_QUESTIONS) assert.ok(slugs.has(slug), `${question} -> ${slug}`);
  for (const slug of SPANISH_SLUGS) assert.ok(slugs.has(slug), slug);
});

test("every article is reachable from a topic, and Spanish articles have their own", () => {
  const topics = JOURNAL_TOPICS.filter(({ key }) => key !== "all");
  for (const post of journalIndex) assert.ok(topics.some(({ key }) => inTopic(post, key)), post.slug);
  assert.equal(journalIndex.filter((post) => isSpanishPost(post.slug)).length, SPANISH_SLUGS.size);
});
