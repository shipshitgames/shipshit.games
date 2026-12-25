import assert from "node:assert/strict";
import { test } from "node:test";

import gameCatalog from "../../shared/src/games.json";
import {
  ASSET_TYPE_DIRECTION,
  GAME_CAMERA,
  GAME_FRAMING,
  GAME_VIEW,
  KIND_MAP,
  NEGATIVE_PROMPTS,
  STYLE_REF,
  buildPrompt,
} from "./style";

test("style framing covers every canonical game slug", () => {
  assert.equal(gameCatalog.gameSlugs.length, 6);

  for (const slug of gameCatalog.gameSlugs) {
    assert.equal(typeof GAME_FRAMING[slug], "string", `${slug} is missing generation framing`);
    assert.notEqual(GAME_FRAMING[slug]?.trim(), "", `${slug} has empty generation framing`);
    assert.equal(typeof GAME_VIEW[slug], "string", `${slug} is missing CLI view label`);
    assert.notEqual(GAME_VIEW[slug]?.trim(), "", `${slug} has empty CLI view label`);
  }
});

const LEGACY_STYLE = /pixel|dither|halftone|stipple/i;

/** The instructions a provider should follow, without the trailing exclusions. */
function positivePart(prompt: string): string {
  const [positive, ...rest] = prompt.split(". Avoid: ");
  assert.equal(rest.length, 1, "exclusions must appear exactly once");
  return positive ?? "";
}

test("every image kind asks for the locked comic-ink style, never the retired pixel look", () => {
  for (const game of Object.keys(GAME_FRAMING)) {
    for (const kind of Object.keys(KIND_MAP)) {
      const prompt = buildPrompt({ prompt: "test subject", game, kind });
      const positive = positivePart(prompt);
      assert.match(positive, /comic-book ink/i, `${game}/${kind}`);
      assert.match(positive, /cel-shaded/i, `${game}/${kind}`);
      assert.doesNotMatch(positive, LEGACY_STYLE, `${game}/${kind}`);
      assert.match(prompt, /Avoid: .*pixel art/, `${game}/${kind}`);
    }
  }
});

test("exclusions never ban the house style", () => {
  for (const negative of NEGATIVE_PROMPTS) assert.doesNotMatch(negative, /comic|cel[- ]shad|ink/i);
});

test("every image kind has its own direction", () => {
  for (const kind of Object.keys(KIND_MAP)) assert.ok(ASSET_TYPE_DIRECTION[kind], `${kind} has no direction`);
});

test("sprite framing stays off kinds that do not show a figure", () => {
  for (const kind of ["texture", "ui", "icon", "map", "cover"]) {
    const prompt = buildPrompt({ prompt: "test subject", game: "scourge-survivors", kind });
    assert.doesNotMatch(prompt, /full body|billboard|first-person/i, kind);
    if (kind !== "cover") assert.doesNotMatch(prompt, /Pyre units|lit figures|host race/i, kind);
  }
  for (const kind of ["projectile", "pickup", "prop"]) {
    const prompt = buildPrompt({ prompt: "test subject", game: "scourge-survivors", kind });
    assert.match(prompt, /seen from first-person height/, kind);
    assert.doesNotMatch(prompt, /full body|billboard/i, kind);
  }
});

test("animated and pose-reference sprites keep the game framing", () => {
  for (const kind of ["sprite", "sprite-anim", "pose-reference"]) {
    assert.match(buildPrompt({ prompt: "Pyre hero", game: "deadlane", kind }), /silhouette readable from above/, kind);
  }
});

test("only a viewmodel shows hands", () => {
  const build = (kind: string) => buildPrompt({ prompt: "Pyre shotgun", game: "scourge-survivors", kind });
  assert.match(build("viewmodel"), /hands and forearms/);
  assert.match(build("weapon"), /no hands or figure/);
});

test("the takeover clause follows Scourge subjects, not the game title or UI", () => {
  const clause = /one parasite army/;
  const build = (prompt: string, kind = "sprite") => buildPrompt({ prompt, game: "scourge-survivors", kind });
  assert.match(build("Scourge Ripper"), clause);
  assert.match(build("Scourge Survivors hero facing a Scourge Ripper"), clause);
  assert.doesNotMatch(build("Pyre soldier for Scourge Survivors"), clause);
  assert.doesNotMatch(build("ammo for scourge-survivors"), clause);
  for (const prompt of ["non-Scourge engineer", "Pyre soldier with no Scourge infection", "barricade against the Scourge"]) {
    assert.doesNotMatch(build(prompt), clause, prompt);
  }
  for (const kind of ["texture", "fx", "projectile", "pickup", "weapon", "viewmodel", "prop"]) {
    assert.doesNotMatch(build("Scourge breach node", kind), clause, kind);
    assert.match(build("Scourge breach node", kind), /reads as infection/, kind);
  }
  for (const kind of ["ui", "icon", "map"]) {
    assert.doesNotMatch(build("Scourge breach node", kind), /one parasite army|reads as infection/, kind);
  }
});

test("style references point at comic masters, not the retired pixel references", () => {
  assert.ok(STYLE_REF.shared, "the shared reference must exist");
  for (const [game, path] of Object.entries(STYLE_REF)) {
    assert.match(path, /\/(style-tests\/comic-v01|starblight\/hull-language-v01)\/[\w-]+\.png$/, game);
  }
});

test("every framed game has a camera, or is the shared fallback", () => {
  for (const game of Object.keys(GAME_FRAMING)) {
    if (game !== "shared") assert.ok(GAME_CAMERA[game], `${game} has no camera`);
  }
});
