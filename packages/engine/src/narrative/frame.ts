import type { Database } from "bun:sqlite";

// Only chapter-authored scene prompts cross the provider boundary.
export function frames(db: Database, endpoint: string, model: string, key?: string) {
  db.run("CREATE TABLE IF NOT EXISTS frames (id TEXT, prompt TEXT, image BLOB, PRIMARY KEY(id,prompt))");
  const pending = new Map<string, Promise<Uint8Array>>();
  async function generate(id: string, prompt: string) {
    const response = await fetch(endpoint, {
      method: "POST",
      signal: AbortSignal.timeout(90000),
      headers: { "Content-Type": "application/json", ...(key && { Authorization: `Bearer ${key}` }) },
      body: JSON.stringify({ model, prompt, n: 1 }),
    });
    if (!response.ok) throw Error("Frame unavailable");
    const body = (await response.json()) as { data?: { b64_json?: string }[] };
    const encoded = body.data?.[0]?.b64_json;
    if (!encoded || encoded.length > 16000000) throw Error("Invalid frame");
    const bytes = Buffer.from(encoded, "base64");
    if (bytes.toString("hex", 0, 8) !== "89504e470d0a1a0a") throw Error("Expected PNG");
    db.run("INSERT OR REPLACE INTO frames VALUES (?,?,?)", [id, prompt, bytes]);
    return bytes;
  }
  return async (id: string, prompt: string) => {
    const cached = db
      .query<{ image: Uint8Array }, [string, string]>("SELECT image FROM frames WHERE id=? AND prompt=?")
      .get(id, prompt);
    if (cached) return cached.image;
    const job = JSON.stringify([id, prompt]);
    const existing = pending.get(job);
    if (existing) return existing;
    const result = generate(id, prompt).finally(() => pending.delete(job));
    pending.set(job, result);
    return result;
  };
}
