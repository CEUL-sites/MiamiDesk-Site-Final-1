import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { CONTACT } from "../src/constants";
import { PAGE_FILMS } from "../src/components/pageFilms";

for (const [id, film] of Object.entries(PAGE_FILMS)) {
  test(`page film ${id} ships every file and asks for its own word`, () => {
    for (const path of [film.wide, film.tall, film.poster, film.posterTall, film.captions.en, film.captions.es]) {
      assert.ok(existsSync(`public${path}`), `${path} is missing`);
    }
    for (const path of Object.values(film.captions)) {
      const captions = readFileSync(`public${path}`, "utf8");
      assert.match(captions, /^WEBVTT/);
      const ends = [...captions.matchAll(/--> 00:(\d\d):([\d.]+)/g)].map((m) => Number(m[1]) * 60 + Number(m[2]));
      assert.ok(ends.length > 8 && Math.max(...ends) <= film.seconds + 1, `${path} runs past the film`);
    }
    const link = String(CONTACT[film.contact]);
    assert.ok(link.startsWith(`https://wa.me/19548656622?text=${film.word}`), `${id} opens WhatsApp with ${film.word}`);
    assert.ok(film.transcript.at(-1)?.includes(film.word), `${id} says ${film.word}`);
  });
}
