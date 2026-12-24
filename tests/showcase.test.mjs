import { test } from "node:test";
import assert from "node:assert/strict";
import {
  showcaseOrder,
  sample,
  cardPosition,
  wrapIndex,
  portfolioOrder,
  work,
} from "../lib/work.ts";

for (const language of ["pt", "en"]) {
  const keys = showcaseOrder(language);
  const count = keys.length;
  test(
    language + " keeps its initial cover and shows the full portfolio once",
    () => {
      assert.equal(keys[0], language === "pt" ? "gilmara" : "episoden");
      assert.deepEqual(new Set(keys), new Set(Object.keys(work)));
      assert.deepEqual(new Set(keys), new Set(portfolioOrder[language]));
      assert.equal(new Set(keys).size, count);
      const links = keys
        .map((key) => sample(key, language).instagram)
        .filter(Boolean);
      assert.equal(new Set(links).size, links.length);
      for (const key of [
        "episoden",
        "sorriso",
        "dedinho",
        "chuco",
        "acai",
        "dolphin",
        "pipo",
        "solfermig",
        "olare",
        "drika",
        "mudhut",
        "classic",
        "straydogs",
        "reformer",
        "flowers",
        "pilates",
      ]) {
        assert.equal(sample(key, language).service, "motion");
      }
      for (const key of keys) {
        const film = sample(key, language);
        assert.equal(film.key, key);
        assert.ok(film.captions.endsWith(".vtt"));
        assert.ok(film.poster.includes(".webp"));
        assert.ok(film.mobileSrc.includes(".mobile.mp4"));
      }
    },
  );
  test(
    language + " wraps in both directions and keeps adjacent covers in order",
    () => {
      assert.equal(wrapIndex(-1, count), count - 1);
      assert.equal(wrapIndex(count, count), 0);
      for (let i = 0; i < count; i++) {
        const positions = keys.map((_, n) => cardPosition(n, i, count));
        assert.equal(positions[i], "center");
        assert.equal(positions[wrapIndex(i - 1, count)], "left");
        assert.equal(positions[wrapIndex(i + 1, count)], "right");
        assert.equal(positions[wrapIndex(i + 2, count)], "back");
      }
    },
  );
}
