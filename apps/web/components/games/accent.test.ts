import { describe, expect, test } from "bun:test";

import { accentStyle, accentVar } from "./accent";

describe("accentVar", () => {
  test("maps a token to its theme.css CSS var", () => {
    expect(accentVar("hellfire")).toBe("var(--color-hellfire)");
  });

  test("lightens the tokens that are too dark for text", () => {
    expect(accentVar("blood")).toBe("var(--color-blood-hot)");
    expect(accentVar("rust")).toContain("color-mix");
  });
});

describe("accentStyle", () => {
  test("sets the accent for borders and for eyebrows", () => {
    expect(accentStyle("blood") as Record<string, string>).toEqual({
      "--accent": "var(--color-blood-hot)",
      "--page-accent": "var(--color-blood-hot)",
    });
  });
});
