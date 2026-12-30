import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));

/** apps/web root. */
export const WEB_ROOT = path.resolve(HERE, "../..");

/** Committed JSON snapshots. */
export const CONTENT_DIR = path.join(WEB_ROOT, "content");
