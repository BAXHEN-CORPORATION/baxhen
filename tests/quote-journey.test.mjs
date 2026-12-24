import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolveLanguage } from "../lib/home-language.ts";
import { sample, work } from "../lib/work.ts";
import { isEventData } from "../lib/journey.ts";
import {
  newProject,
  validReference,
  validateStep,
  quoteFields,
} from "../lib/quotes.ts";

test("manual choice takes precedence over saved choice and browser", () => {
  assert.equal(resolveLanguage("en", "pt", "pt-PT"), "en");
  assert.equal(resolveLanguage("pt", "en", "en-US"), "pt");
  assert.equal(resolveLanguage(undefined, "en", "pt-BR"), "en");
  assert.equal(resolveLanguage(["en", "pt"], "pt", "en-US"), "pt");
  assert.equal(resolveLanguage(undefined, undefined, "pt-PT,en;q=.8"), "pt");
  assert.equal(resolveLanguage(undefined, undefined, "es,pt;q=.5"), "en");
});

test("episode URL versus brand handles", () => {
  for (const text of [
    "",
    "  ",
    "https://example.org/a?t=3",
    "http://example.org/episódio",
  ]) {
    assert.ok(validReference(text, "clips"));
  }
  for (const text of [
    "isto não é um link",
    "https://",
    "mailto:test@example.org",
    "https://site",
    "https://user:pass@site.org",
    "https://foo..test/x",
    "https://site.com/test me",
    "javascript:alert(1)",
    "@",
  ]) {
    assert.equal(validReference(text, "motion"), false, text);
  }
  assert.equal(validReference("@minha.marca", "clips"), false);
  assert.ok(validReference("@minha.marca", "motion"));
});

test("the active site locale supplies language, independent of the reel and brief", () => {
  for (const language of ["pt", "en"]) {
    const quote = {
      ...newProject("clips", "Creator"),
      name: "",
      email: "bad@email",
      brand: "",
      example: work.gilmara.name,
    };
    assert.ok(validateStep(1, quote, language, false).service);
    assert.deepEqual(Object.keys(validateStep(3, quote, language)), [
      "recording",
      "brief",
      "start",
    ]);
    assert.deepEqual(Object.keys(validateStep(4, quote, language)), [
      "name",
      "email",
    ]);
    Object.assign(quote, {
      start: "next",
      recording: "3 × 30 min",
      brief: "Mensagem do cliente / Original brief",
      email: "demo+film@example.org",
      name: "Example",
    });
    for (let i = 1; i <= 4; i++)
      assert.deepEqual(validateStep(i, quote, language), {});
    const data = quoteFields(quote, language, "");
    assert.equal(data.get("example"), work.gilmara.name);
    assert.equal(
      data.get("start"),
      language === "pt" ? "Próximo mês" : "Next month",
    );
    assert.equal(
      data.get("language"),
      language === "pt" ? "Português" : "English",
    );
    assert.equal(data.get("locale"), language);
    assert.equal(data.get("brief"), quote.brief);
    assert.equal(data.has("bilingual"), false);
    const motion = {
      ...quote,
      service: "motion",
      plan: "Motion",
      example: work.episoden.name,
      link: "@bakery",
      recording: "",
    };
    assert.deepEqual(validateStep(3, motion, language), {});
    assert.equal(
      quoteFields(motion, language, "").get("language"),
      data.get("language"),
    );
    assert.equal(newProject("motion", "Studio").plan, "");
  }
});

test("only fixed categories are accepted in journey measurements", () => {
  const valid = {
    action: "quote_open",
    locale: "pt",
    page: "portfolio",
    screen: "mobile",
    source: "fio",
    service: "undecided",
    startup: "na",
    deadline: "na",
  };
  assert.ok(isEventData(valid));
  for (const source of Object.keys(work)) {
    assert.ok(isEventData({ ...valid, source }));
  }
  for (const bad of [
    null,
    {},
    { ...valid, email: "info@example.org" },
    { ...valid, source: "https://site.invalid" },
    { ...valid, locale: "test" },
    { ...valid, screen: 2 },
  ]) {
    assert.equal(isEventData(bad), false);
  }
});

test("captions match each reel and cover its timeline", () => {
  const duration = {
    gilmara: 28.8,
    episoden: 35,
    sorriso: 30,
    dedinho: 32,
    chuco: 26.9,
    solfermig: 30.6,
    olare: 34,
    drika: 20,
    mudhut: 20,
    classic: 20,
    straydogs: 20,
    reformer: 20,
    flowers: 20,
    pilates: 32,
    pipo: 32,
    dolphin: 29,
    acai: 29,
    red: 59.5,
    fio: 67.458,
  };
  for (const key of Object.keys(work)) {
    const film = sample(key, "pt");
    assert.equal(film.trackLanguage, film.audio.toLowerCase());
    const raw = readFileSync(
      new URL("../public" + film.captions, import.meta.url),
      "utf8",
    );
    const [head, ...cues] = raw.trim().split(/\r?\n\r?\n/);
    assert.equal(head, "WEBVTT");
    let end = 0;
    for (const cue of cues) {
      const [range, ...lines] = cue.split(/\r?\n/);
      assert.match(range, /^\d\d:\d\d:\d\d\.\d{3} --> \d\d:\d\d:\d\d\.\d{3}$/);
      const [start, stop] = range
        .split(" --> ")
        .map((t) => t.split(":").reduce((r, s) => r * 60 + Number(s), 0));
      assert.ok(
        start >= end && stop > start && lines.join("").trim().length > 0,
      );
      assert.ok(!cue.includes("�"));
      end = stop;
    }
    assert.ok(duration[key] >= end && duration[key] - end < 2);
  }
});
