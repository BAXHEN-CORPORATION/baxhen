import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { sample, work } from "../lib/work.ts";
import { needsLowData } from "../lib/playback.ts";

test("network hints can request the smaller file on a larger screen", () => {
  for (const hints of [
    { saveData: true },
    { effectiveType: "3g" },
    { effectiveType: "slow-2g" },
    { downlink: 2.4 },
  ]) {
    assert.equal(needsLowData(hints), true);
  }
  for (const hints of [undefined, {}, { effectiveType: "4g", downlink: 12 }]) {
    assert.equal(needsLowData(hints), false);
  }
});

const asset = (path) =>
  new URL("../public" + path.split("?")[0], import.meta.url);

for (const key of Object.keys(work)) {
  test(key + " has a lightweight poster and fast-start mobile MP4", () => {
    const { src, poster, mobileSrc, duration } = sample(key, "pt");
    const [minutes, seconds] = duration.split(":").map(Number);
    const compact = readFileSync(asset(mobileSrc));
    assert.ok(statSync(asset(poster)).size < 64 * 1024);
    assert.ok(compact.length < statSync(asset(src)).size / 2);
    assert.ok((compact.length * 8) / (minutes * 60 + seconds) < 800000);
    const head = compact.indexOf("moov");
    assert.ok(head > 0 && head < compact.indexOf("mdat"));
    assert.equal(mobileSrc.split("?")[1], src.split("?")[1]);
  });
}
