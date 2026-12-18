import { describe, expect, test } from "bun:test";
import { unzipSync, strFromU8 } from "fflate";

import { buildCsv, buildWorkbook } from "./export";
import { AREAS, GLOSSARY, PHRASES, REFERENCES, TERMS, findPhrases } from "./vocabulary";

describe("vocabulary", () => {
  test("phrase ids are unique and every area has phrases", () => {
    expect(new Set(PHRASES.map((p) => p.id)).size).toBe(PHRASES.length);
    for (const area of AREAS) expect(findPhrases(area, "").length).toBeGreaterThan(0);
  });

  test("every defined term is used by a phrase", () => {
    expect(GLOSSARY.map((entry) => entry.term).sort()).toEqual(
      (Object.keys(TERMS) as (keyof typeof TERMS)[]).sort()
    );
  });

  test("search needs every word, ignores case and respects the area", () => {
    expect(findPhrases(null, "HIT-STOP").map((p) => p.id)).toEqual(["weak-hits"]);
    expect(findPhrases("Sound", "hit-stop")).toEqual([]);
    expect(findPhrases(null, "boss zebra")).toEqual([]);
    expect(findPhrases(null, "  ")).toHaveLength(PHRASES.length);
  });
});

describe("downloads", () => {
  test("CSV has one line per phrase and quotes commas", () => {
    const lines = buildCsv().trimEnd().split("\r\n");
    expect(lines).toHaveLength(PHRASES.length + 1);
    expect(lines[1]).toContain('"cel shading, value grouping, texture noise"');
  });

  test("workbook holds every phrase, term and reference", async () => {
    const files = unzipSync(new Uint8Array(await buildWorkbook()));
    const xml = Object.entries(files)
      .filter(([name]) => name.endsWith(".xml"))
      .map(([, bytes]) => strFromU8(bytes))
      .join("")
      .replaceAll("&apos;", "'")
      .replaceAll("&#39;", "'");
    for (const sheet of ["Start here", "Phrasebook", "Terms", "References", "Brief"]) {
      expect(xml).toContain(`name="${sheet}"`);
    }
    for (const phrase of PHRASES) expect(xml).toContain(phrase.say);
    for (const entry of GLOSSARY) expect(xml).toContain(entry.meaning);
    for (const { url } of Object.values(REFERENCES)) expect(xml).toContain(url);
  });
});
