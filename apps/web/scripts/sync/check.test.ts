import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { validateContent } from "./check";
import type { ActivitySnapshot, SiteMeta } from "../../lib/content/types";

const roots: string[] = [];

function tempRoot() {
  const root = path.join(tmpdir(), `shipshit-content-${crypto.randomUUID()}`);
  roots.push(root);
  mkdirSync(path.join(root, "content"), { recursive: true });
  return root;
}

function writeJson(root: string, file: string, value: unknown) {
  writeFileSync(path.join(root, "content", file), `${JSON.stringify(value, null, 2)}\n`);
}

function writeBaseline(root: string, events = 1) {
  const activity: ActivitySnapshot = {
    generatedAt: "2026-06-24T00:00:00.000Z",
    events: Array.from({ length: events }, () => ({
      type: "commit",
      repo: "shipshitgames/shipshit.games",
      sha: "abc123",
      message: "test",
      url: "https://example.test",
      date: "2026-06-24",
    })),
    stats: { mergedPrsTotal: 1, commitsLast30d: 1 },
  };
  const siteMeta: SiteMeta = { youtubeChannelId: null, youtubeFeatured: [{ videoId: "x", title: "test", published: "today", summary: "test" }] };
  writeJson(root, "activity-snapshot.json", activity);
  writeJson(root, "site-meta.json", siteMeta);
}

afterEach(() => {
  while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true });
});

describe("validateContent", () => {
  test("accepts a complete snapshot", () => {
    const root = tempRoot();
    writeBaseline(root);
    expect(validateContent(path.join(root, "content"))).toEqual([]);
  });

  test("rejects an empty activity feed", () => {
    const root = tempRoot();
    writeBaseline(root, 0);
    expect(validateContent(path.join(root, "content"))).toEqual([
      "activity-snapshot.json has no events",
    ]);
  });

  test("names a missing file", () => {
    const root = tempRoot();
    writeBaseline(root);
    rmSync(path.join(root, "content", "site-meta.json"));
    expect(validateContent(path.join(root, "content"))[0]).toContain("content/site-meta.json");
  });
});
