import { test } from "node:test";
import assert from "node:assert/strict";
import {
  showcaseOrder,
  sample,
  cardPosition,
  wrapIndex,
  portfolioOrder,
} from "../lib/work.ts";

for (const language of ["pt", "en"]) {
  const keys = showcaseOrder(language);
  const count = keys.length;
  test(
    language + " keeps its initial cover and shows the full portfolio once",
    () => {
      assert.equal(keys[0], language === "pt" ? "gilmara" : "episoden");
      assert.equal(count, 4);
      assert.deepEqual(new Set(keys), new Set(portfolioOrder[language]));
      assert.equal(new Set(keys).size, count);
      assert.equal(
        new Set(keys.map((key) => sample(key, language).instagram)).size,
        count,
      );
      for (const key of keys) {
        const film = sample(key, language);
        assert.equal(film.key, key);
        assert.ok(film.captions.endsWith(".vtt"));
        assert.ok(film.poster.includes(".jpg"));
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
