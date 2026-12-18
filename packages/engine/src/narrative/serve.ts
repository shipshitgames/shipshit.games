import { frames } from "./frame";
import { Database } from "bun:sqlite";
import { resolve } from "node:path";
import { type Chapter, classifier, play, project, start } from "./index";

const [, , directory, database] = Bun.argv;
if (!directory || !database) throw new Error("Expected game directory and save database path");
const chapter: Chapter<unknown> = (await import(resolve(directory, "chapter.ts"))).default;
const db = new Database(database, { create: true });
db.run("CREATE TABLE IF NOT EXISTS saves (id TEXT PRIMARY KEY, revision INTEGER, snapshot TEXT)");
const load = db.query<{ snapshot: string }, [string]>("SELECT snapshot FROM saves WHERE id = ?");
const save = db.query("UPDATE saves SET snapshot = ?, revision = revision + 1 WHERE id = ? AND revision = ?");
const { SIGNAL_ENDPOINT, SIGNAL_MODEL, SIGNAL_KEY } = Bun.env;
const classify = SIGNAL_ENDPOINT && SIGNAL_MODEL ? classifier(SIGNAL_ENDPOINT, SIGNAL_MODEL, SIGNAL_KEY) : undefined;
const { SIGNAL_IMAGE_ENDPOINT, SIGNAL_IMAGE_MODEL, SIGNAL_IMAGE_KEY } = Bun.env;
const frame =
  SIGNAL_IMAGE_ENDPOINT && SIGNAL_IMAGE_MODEL
    ? frames(db, SIGNAL_IMAGE_ENDPOINT, SIGNAL_IMAGE_MODEL, SIGNAL_IMAGE_KEY)
    : undefined;
const server = Bun.serve({
  hostname: "127.0.0.1",
  port: Number(Bun.env.PORT ?? 4317),
  idleTimeout: 100,
  maxRequestBodySize: 4096,
  async fetch(req) {
    const url = new URL(req.url);
    const imageRequest = url.pathname === "/frame";
    if (!imageRequest && url.pathname !== "/session") {
      const path = url.pathname === "/" ? "/index.html" : url.pathname;
      if (!/^\/(index\.html|assets\/[\w.-]+)$/.test(path)) return new Response(null, { status: 404 });
      return new Response(Bun.file(resolve(directory, "dist" + path)));
    }
    const error = (status: number) => new Response(null, { status });
    if (req.method !== "POST" || req.headers.get("content-type") !== "application/json") return error(400);
    const input = (await req.json().catch(() => null)) as { id?: string; revision?: number; text?: string } | null;
    if (!input || typeof input !== "object") return error(400);
    if (input.id === undefined) {
      if (imageRequest) return error(400);
      const id = crypto.randomUUID();
      const session = start(chapter);
      db.run("INSERT INTO saves VALUES (?, 1, ?)", [id, JSON.stringify(session)]);
      return Response.json({ id, ...project(chapter, session) });
    }
    if (typeof input.id !== "string") return error(400);
    const row = load.get(input.id);
    if (!row) return error(404);
    let session = JSON.parse(row.snapshot);
    if (imageRequest) {
      const prompt = chapter.framePrompt?.(session.state);
      if (!frame || !prompt) return error(404);
      try {
        return new Response(new Uint8Array(await frame(input.id, prompt)), { headers: { "Content-Type": "image/png" } });
      } catch {
        return error(502);
      }
    }
    if (input.text !== undefined) {
      if (typeof input.text !== "string" || !input.text.trim() || input.text.length > 500) return error(400);
      if (
        typeof input.revision !== "number" ||
        input.revision !== session.turns.length ||
        chapter.view(session.state).ending
      )
        return error(409);
      session = await play(chapter, session, input.text, classify);
      if (!save.run(JSON.stringify(session), input.id, input.revision).changes) return error(409);
    }
    return Response.json({
      id: input.id,
      canRender: !!frame && !!chapter.framePrompt?.(session.state),
      ...project(chapter, session),
    });
  },
});
console.log("Narrative playtest", server.url.href);
