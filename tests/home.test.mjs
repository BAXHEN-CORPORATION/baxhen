import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { browserLanguage, isLanguage } from "../lib/home-language.ts";
import { plans, quoteFields } from "../lib/quotes.ts";

test("only a primary Portuguese preference selects Portuguese", () => {
  for (const header of [
    "pt",
    "pt-BR,pt;q=0.9,en;q=0.8",
    "PT-pt",
    "pt-AO",
    "fr;q=0.2, pt-PT;q=0.9",
  ]) {
    assert.equal(browserLanguage(header), "pt", header);
  }
  for (const header of [
    null,
    "",
    "*",
    "pt;q=0",
    "en-GB,pt;q=0.9",
    "fr,pt-BR;q=0.7",
    "de,pt",
    "es-MX",
    "x-pt",
    "pt_BR",
    "pt;q=0.2,fr;q=0.9",
  ]) {
    assert.equal(browserLanguage(header), "en", String(header));
  }
  assert.ok(isLanguage("en") && isLanguage("pt"));
  assert.equal(isLanguage(["pt", "en"]), false);
});

test("visible plans and payloads stay in sync in both languages", () => {
  const definition = readFileSync(
    new URL("../public/__forms.html", import.meta.url),
    "utf8",
  );
  const registered = [
    ...definition.matchAll(/<(?:input|textarea)\b[^>]* name="([^"]+)"/g),
  ]
    .map((m) => m[1])
    .sort();
  assert.deepEqual(
    plans.map((p) => [p.service, p.en]),
    [
      ["clips", "20 clips a month"],
      ["clips", "40 clips a month"],
      ["motion", "1 video a week"],
      ["motion", "3 videos a week"],
    ],
  );
  for (const plan of plans)
    for (const language of ["pt", "en"]) {
      const sample = {
        name: " Teste ",
        email: "test+example@example.org",
        brand: "A & B",
        service: plan.service,
        plan: plan.name,
        example: "",
        start: "next",
        brief: "Animação & óculos",
        link: "",
        recording: "30 min",
      };
      const fields = new URLSearchParams(
        quoteFields(sample, language, "").toString(),
      );
      assert.deepEqual([...fields.keys()].sort(), registered);
      assert.ok(
        definition.includes('<form name="' + fields.get("form-name") + '"'),
      );
      assert.equal(fields.get("plan"), plan.name + " · " + plan[language]);
      assert.equal(fields.get("name"), "Teste");
      assert.equal(fields.get("email"), sample.email);
      assert.equal(fields.get("brief"), sample.brief);
      assert.equal(
        fields.get("recording"),
        plan.service === "clips" ? "30 min" : "",
      );
      assert.equal(fields.get("bot-field"), "");
    }
});
