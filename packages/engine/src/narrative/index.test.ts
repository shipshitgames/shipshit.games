import { expect, test } from "bun:test";
import { type Chapter, play, project, start, classifier } from "./index";

const story: Chapter<{ secret: number }> = {
  start: () => ({ state: { secret: 1 }, lines: ["hello"] }),
  choices: (s): Record<string, string> => (s.secret === 1 ? { go: "Go", stop: "Stop" } : {}),
  requiresConfirmation: (_, action) => action === "stop",
  interpret: (text) => (text === "move" ? "go" : undefined),
  resolve(s) {
    s.secret++;
    return { state: s, lines: ["bye"] };
  },
  view: (s) => (s.secret === 2 ? { ending: "done" } : {}),
};

test("state stays private and prior saves remain unchanged", async () => {
  const before = start(story);
  const next = await play(story, before, "move", async () => {
    throw Error();
  });
  expect(before.state.secret).toBe(1);
  expect(project(story, next).ending).toBe("done");
  expect(JSON.stringify(project(story, next))).not.toContain("secret");
  await expect(play(story, next, "move")).rejects.toThrow();
});
test("model output can only select public actions and cannot confirm", async () => {
  const before = start(story);
  for (const choice of ["Stop", "invented", "__proto__"]) {
    expect((await play(story, before, "?", async () => choice)).state).toEqual(before.state);
  }
  expect((await play(story, before, "?", async () => "Go")).state.secret).toBe(2);
  expect((await play(story, before, "Stop")).state.secret).toBe(2);
});
test("chat endpoint maps numeric response to public option", async () => {
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch: () => Response.json({ choices: [{ message: { content: "1" } }] }),
  });
  try {
    expect(await classifier(server.url.href, "test")("halt", ["Go", "Stop"])).toBe("Stop");
  } finally {
    server.stop(true);
  }
});

test("parallel frame requests share generation and cache only successful frames", async () => {
  const { Database } = await import("bun:sqlite");
  const { frames } = await import("./frame");
  const db = new Database(":memory:");
  let calls = 0;
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch: () =>
      ++calls === 1
        ? new Response(null, { status: 500 })
        : Response.json({
            data: [
              {
                b64_json:
                  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
              },
            ],
          }),
  });
  try {
    const get = frames(db, server.url.href, "test");
    await expect(get("one", "scene")).rejects.toThrow();
    await Promise.all([get("one", "scene"), get("one", "scene")]);
    await get("one", "scene");
    expect(calls).toBe(2);
  } finally {
    server.stop(true);
    db.close();
  }
});
