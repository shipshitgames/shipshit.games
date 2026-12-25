import { readFile, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, extname, join } from "node:path";
import sharp from "sharp";
import { isAudioKind } from "./audio.ts";
import { runCodexCli } from "./codex.ts";
import { generateFalAsset } from "./fal.ts";
import type { FalModel } from "./fal.ts";
import { getKey, missingKeyMessage } from "./keys.ts";
import { downloadGeneratedAsset, outputUrl, trustedOriginsFor } from "./media.ts";
import type { GeneratedAsset, GeneratedAssetMeta } from "./media.ts";
import {
  DEFAULT_PROVIDER_BY_KIND,
  MODEL_KINDS,
  PROVIDER_CATALOG,
  defaultProviderForKind,
  providerSupportsKind,
} from "./provider-catalog.ts";
import type { AssetKind, ProviderDescriptor, ProviderId, ProviderKeyConfig } from "./provider-catalog.ts";
import { HUNYUAN_3D_MODEL, generateHunyuan3dAsset, generateReplicateAsset } from "./replicate.ts";

export type { GeneratedAsset } from "./media.ts";
export { extensionForMediaType } from "./media.ts";

// The provider catalog (ids, labels, supported kinds, key configs, default
// models, kind→provider routing) lives in the dependency-free provider-catalog.ts
// so the Electron main process and renderer can use it without this module's
// sharp/codex import chain. Re-exported here so every existing `./providers.ts`
// import site keeps resolving these symbols unchanged.
export { DEFAULT_PROVIDER_BY_KIND, PROVIDER_CATALOG, defaultProviderForKind, providerSupportsKind };
export type { AssetKind, ProviderDescriptor, ProviderId, ProviderKeyConfig };

/** Kinds that fill the whole frame. Every other image kind is delivered as a cutout. */
const OPAQUE_KINDS: readonly string[] = ["texture", "cover", "map"];

/** Background to request from providers that can return real transparency. */
export function imageBackground(kind?: string): "transparent" | "opaque" {
  return kind !== undefined && OPAQUE_KINDS.includes(kind) ? "opaque" : "transparent";
}

export interface ProviderOptions {
  size: string;
  /** Asset kind, so image providers can choose the background and content rules. */
  kind?: AssetKind;
  model?: string;
  log?: (chunk: string) => void;
  timeoutMs?: number;
  pollIntervalMs?: number;
  /** Local image references used for style/source-guided generations. */
  referenceImages?: readonly string[];
  /**
   * Reproducibility seed; forwarded to the seedable providers (fal/openai).
   * Reproducible provenance is only claimed when the provider CONFIRMS the seed:
   * fal echoes it back, OpenAI's image API does not (so it records the requested
   * seed but stays non-reproducible).
   */
  seed?: number;
  /**
   * Per-HTTP-request timeout for polled task providers (Meshy/Tripo). The
   * `timeoutMs` deadline only bounds the *whole* task and is checked between
   * polls, so without this a single hung connection blocks indefinitely.
   */
  requestTimeoutMs?: number;
  /** Hunyuan 3D output face target (40,000–1,500,000). */
  modelFaceCount?: number;
  /** Generate physically based materials for supported model providers. */
  modelPbr?: boolean;
  /** Textured normal output or geometry-only output. */
  modelGenerateType?: "Normal" | "Geometry";
}

export interface AssetProvider {
  id: ProviderId;
  label: string;
  supports: readonly string[];
  defaultModel?: string;
  defaultModels?: Readonly<Record<string, string>>;
  models?: readonly FalModel[];
  key?: ProviderKeyConfig;
  referenceImages?: boolean;
  generate(kind: AssetKind, prompt: string, opts: ProviderOptions): Promise<GeneratedAsset>;
}

function imageAsset(data: Buffer, model?: string, meta?: GeneratedAssetMeta): GeneratedAsset {
  return { data, mediaType: "image/png", extension: "png", model, meta };
}

function providerKey(provider: AssetProvider): string | undefined {
  if (!provider.key) return undefined;
  return getKey(provider.key.envName, provider.key.service);
}

/**
 * Pure builder for the OpenAI Images request body (no IO; unit-testable).
 *
 * `seed` is accepted but deliberately NOT attached to the body: the OpenAI Images
 * API does not support a seed parameter and may reject the request with a 400.
 * Provenance never relied on it either — {@link openAiAssetMeta} only marks a
 * generation reproducible from a response-echoed seed, which the Images API never
 * sends. The param is kept as a documented no-op so callers and the recorded
 * provenance (requested seed) stay unchanged.
 */
export function openAiImageBody(
  prompt: string,
  model: string,
  size: string,
  _seed?: number,
  background: "transparent" | "opaque" = "transparent",
): Record<string, unknown> {
  return { model, prompt, size, background, n: 1 };
}

export function openAiImageEditFields(
  prompt: string,
  model: string,
  size: string,
  background: "transparent" | "opaque" = "transparent",
): Record<string, string> {
  return { model, prompt, size, background, n: "1" };
}

/**
 * Reproducibility meta for an OpenAI image generation. The Images API neither
 * echoes a seed nor exposes a determinism signal, so — like fal's falAssetMeta —
 * a request is only marked reproducible when the response actually CONFIRMS the
 * seed it used. The requested seed is still recorded for provenance/audit, but we
 * never claim a reproducibility the provider hasn't confirmed.
 */
export function openAiAssetMeta(model: string, requestedSeed?: number, json?: any): GeneratedAssetMeta {
  const confirmedSeed = typeof json?.seed === "number" ? json.seed : undefined;
  const meta: GeneratedAssetMeta = { model, reproducible: confirmedSeed !== undefined };
  const seed = confirmedSeed ?? requestedSeed;
  if (seed !== undefined) meta.seed = seed;
  return meta;
}

/** OpenAI Images (gpt-image-2 by default) — transparent PNG. Key via env or keychain. */
export async function generateOpenAi(
  prompt: string,
  opts: ProviderOptions,
  deps: { fetchImpl?: typeof fetch; getKeyImpl?: typeof getKey } = {},
): Promise<GeneratedAsset> {
  const provider = assetProviders.openai;
  const keyCfg = provider.key!;
  const key = (deps.getKeyImpl ?? getKey)(keyCfg.envName, keyCfg.service);
  if (!key) throw missingKeyMessage(keyCfg);
  const model = opts.model ?? provider.defaultModel ?? "gpt-image-2";
  const fetchImpl = deps.fetchImpl ?? fetch;
  const referenceImages = opts.referenceImages ?? [];
  const res =
    referenceImages.length > 0
      ? await fetchImpl("https://api.openai.com/v1/images/edits", {
          method: "POST",
          headers: { authorization: `Bearer ${key}` },
          body: await openAiImageEditFormData(prompt, model, opts.size, referenceImages, imageBackground(opts.kind)),
        })
      : await fetchImpl("https://api.openai.com/v1/images/generations", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
          body: JSON.stringify(openAiImageBody(prompt, model, opts.size, opts.seed, imageBackground(opts.kind))),
        });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  const json: any = await res.json();
  return imageAsset(Buffer.from(json.data[0].b64_json, "base64"), model, openAiAssetMeta(model, opts.seed, json));
}

/** Local Codex CLI — drives the authed `codex` agent on YOUR subscription (no API key). */
export async function generateCodex(
  prompt: string,
  opts: ProviderOptions,
  deps: { runCodexCliImpl?: typeof runCodexCli } = {},
): Promise<GeneratedAsset> {
  const dir = await mkdtemp(join(tmpdir(), "assetgen-"));
  const out = join(dir, "out.png");
  const referenceImages = await prepareCodexReferenceImages(opts.referenceImages ?? [], dir);
  await (deps.runCodexCliImpl ?? runCodexCli)({
    prompt,
    outPath: out,
    cwd: dir,
    referenceImages,
    kind: opts.kind,
    background: imageBackground(opts.kind),
    log: opts.log,
  });
  // The local Codex agent isn't seed-driven, so a render is never reproducible.
  return imageAsset(await readFile(out), "codex-cli", { model: "codex-cli", reproducible: false });
}

async function openAiImageEditFormData(
  prompt: string,
  model: string,
  size: string,
  referenceImages: readonly string[],
  background: "transparent" | "opaque",
): Promise<FormData> {
  if (referenceImages.length > 16) throw new Error("OpenAI image edits accept at most 16 reference images");
  const form = new FormData();
  for (const [field, value] of Object.entries(openAiImageEditFields(prompt, model, size, background))) {
    form.append(field, value);
  }
  for (const path of referenceImages) {
    form.append("image", await imageFile(path));
  }
  return form;
}

async function imageFile(path: string): Promise<File> {
  const mime = imageMimeType(path);
  if (!mime) throw new Error(`OpenAI reference image must be png, jpg, jpeg, or webp: ${path}`);
  const data = await readFile(path);
  return new File([new Uint8Array(data)], basename(path), { type: mime });
}

async function prepareCodexReferenceImages(referenceImages: readonly string[], dir: string): Promise<string[]> {
  const prepared: string[] = [];
  for (let i = 0; i < referenceImages.length; i++) {
    const ref = referenceImages[i]!;
    if (extname(ref).toLowerCase() !== ".webp") {
      prepared.push(ref);
      continue;
    }
    const out = join(dir, `reference-${i + 1}.png`);
    await sharp(ref).png().toFile(out);
    prepared.push(out);
  }
  return prepared;
}

function imageMimeType(path: string): string | null {
  switch (extname(path).toLowerCase()) {
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".webp":
      return "image/webp";
    default:
      return null;
  }
}

async function generateReplicate(kind: AssetKind, prompt: string, opts: ProviderOptions): Promise<GeneratedAsset> {
  const provider = assetProviders.replicate;
  const model = opts.model ?? provider.defaultModels?.[kind] ?? provider.defaultModel;
  if (!model) throw new Error("Replicate model assets require --model <owner/model> or a configured model id");
  if (MODEL_KINDS.includes(kind as any) && model === HUNYUAN_3D_MODEL) {
    const referenceImages = opts.referenceImages ?? [];
    if (referenceImages.length > 1) {
      throw new Error("Hunyuan 3D accepts at most one reference image");
    }
    const key = providerKey(provider);
    if (!key) throw missingKeyMessage(provider.key!);
    return generateHunyuan3dAsset(
      prompt,
      {
        model,
        referenceImage: referenceImages[0],
        enablePbr: opts.modelPbr,
        faceCount: opts.modelFaceCount,
        generateType: opts.modelGenerateType,
        timeoutMs: opts.timeoutMs,
        pollIntervalMs: opts.pollIntervalMs,
        requestTimeoutMs: opts.requestTimeoutMs,
        log: opts.log,
      },
      { resolveKey: () => key },
    );
  }
  if (opts.referenceImages?.length) {
    throw new Error(`Replicate model ${model} does not declare a reference-image input contract`);
  }
  const key = providerKey(provider);
  if (!key) throw missingKeyMessage(provider.key!);
  return generateReplicateAsset(
    prompt,
    {
      model,
      timeoutMs: opts.timeoutMs,
      pollIntervalMs: opts.pollIntervalMs,
      requestTimeoutMs: opts.requestTimeoutMs,
      log: opts.log,
    },
    { resolveKey: () => key },
  );
}

// ── Meshy / Tripo: text/image → raw GLB via an async task (issue #20) ────────
//
// Both vendors share the same shape: POST to create a generation task, then
// poll a task endpoint until it carries a downloadable GLB. The request/parse
// pieces are pure (unit-testable without network); `runModelTask` is the one
// generic poll loop that drives any client.

export interface ModelTaskRequest {
  url: string;
  headers: Record<string, string>;
  body: string;
}

export interface ModelPollRequest {
  url: string;
  headers: Record<string, string>;
}

export interface ModelTaskStatus {
  /** Raw provider status string, surfaced in logs. */
  state: string;
  /** Whether the task has reached a terminal state (succeeded or failed). */
  done: boolean;
  /** Whether the task finished successfully. */
  succeeded: boolean;
  /** Downloadable GLB url, present once `succeeded`. */
  glbUrl?: string;
}

/** Pure, per-vendor description of how to start, poll, and read a model task. */
export interface ModelProviderClient {
  id: ProviderId;
  createTask(prompt: string, key: string, opts: ProviderOptions): ModelTaskRequest;
  parseTaskId(json: unknown): string;
  pollTask(taskId: string, key: string, opts: ProviderOptions): ModelPollRequest;
  parseStatus(json: unknown): ModelTaskStatus;
  /**
   * Expected CDN domains the finished GLB is served from (suffix-matched). The
   * `glbUrl` is provider-supplied, so we pin the download host as defense-in-depth
   * against SSRF. Extendable at runtime via `<PROVIDER>_DOWNLOAD_HOSTS` env.
   */
  downloadHosts?: readonly string[];
}

function trimBaseUrl(value: string | undefined, fallback: string): string {
  return (value ?? fallback).replace(/\/+$/, "");
}

/**
 * Meshy text-to-3D (https://docs.meshy.ai). Returns a raw GLB url on success.
 *
 * NOTE: this drives Meshy's `preview` mode, which yields a base (geometry-only,
 * untextured) mesh. Textured PBR output needs a second `refine` task that
 * references the preview id — a follow-up beyond this issue's scope — so in
 * practice the optimize's texture-compression path is exercised by Tripo's
 * `pbr_model`, not by Meshy preview output. The optimize still records the truth
 * (textureFormat "none" when no textures are present).
 */
export const meshyClient: ModelProviderClient = {
  id: "meshy",
  // Meshy serves task output from assets.meshy.ai / cdn.meshy.ai (signed, expiring URLs).
  downloadHosts: ["meshy.ai"],
  createTask(prompt, key, opts) {
    const base = trimBaseUrl(process.env.MESHY_API_BASE_URL, "https://api.meshy.ai");
    return {
      url: `${base}/openapi/v2/text-to-3d`,
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({
        mode: "preview",
        prompt,
        art_style: "realistic",
        should_remesh: true,
        ...(opts.model ? { ai_model: opts.model } : {}),
      }),
    };
  },
  parseTaskId(json) {
    const obj = json as Record<string, unknown> | null;
    const id = obj?.result ?? obj?.id;
    if (typeof id !== "string" || !id) throw new Error("meshy: create response missing task id");
    return id;
  },
  pollTask(taskId, key) {
    const base = trimBaseUrl(process.env.MESHY_API_BASE_URL, "https://api.meshy.ai");
    return { url: `${base}/openapi/v2/text-to-3d/${taskId}`, headers: { authorization: `Bearer ${key}` } };
  },
  parseStatus(json) {
    const obj = (json ?? {}) as Record<string, unknown>;
    const state = String(obj.status ?? "PENDING");
    const succeeded = state === "SUCCEEDED";
    const done = succeeded || ["FAILED", "CANCELED", "EXPIRED"].includes(state);
    const urls = obj.model_urls as Record<string, unknown> | undefined;
    const glbUrl = typeof urls?.glb === "string" ? urls.glb : undefined;
    return { state, done, succeeded, glbUrl };
  },
};

/** Tripo text-to-model (https://platform.tripo3d.ai). Returns a raw GLB url on success. */
export const tripoClient: ModelProviderClient = {
  id: "tripo",
  // Tripo serves finished models from its own tripo3d.ai CDN (signed, expiring URLs).
  downloadHosts: ["tripo3d.ai"],
  createTask(prompt, key, opts) {
    const base = trimBaseUrl(process.env.TRIPO_API_BASE_URL, "https://api.tripo3d.ai");
    return {
      url: `${base}/v2/openapi/task`,
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({
        type: "text_to_model",
        prompt,
        ...(opts.model ? { model_version: opts.model } : {}),
      }),
    };
  },
  parseTaskId(json) {
    const data = (json as Record<string, unknown> | null)?.data as Record<string, unknown> | undefined;
    const id = data?.task_id ?? (json as Record<string, unknown> | null)?.task_id;
    if (typeof id !== "string" || !id) throw new Error("tripo: create response missing task id");
    return id;
  },
  pollTask(taskId, key) {
    const base = trimBaseUrl(process.env.TRIPO_API_BASE_URL, "https://api.tripo3d.ai");
    return { url: `${base}/v2/openapi/task/${taskId}`, headers: { authorization: `Bearer ${key}` } };
  },
  parseStatus(json) {
    const data = ((json as Record<string, unknown> | null)?.data ?? {}) as Record<string, unknown>;
    const state = String(data.status ?? "queued");
    const succeeded = state === "success";
    const done = succeeded || ["failed", "cancelled", "banned", "expired", "unknown"].includes(state);
    const output = (data.output ?? {}) as Record<string, unknown>;
    const candidate = output.pbr_model ?? output.model;
    const glbUrl = typeof candidate === "string" ? candidate : undefined;
    return { state, done, succeeded, glbUrl };
  },
};

const GLB_MAGIC = 0x46546c67; // "glTF" little-endian uint32 at byte 0.

/**
 * Reject a provider download that returned 200 but is not a GLB (an HTML error
 * page, a JSON body, a truncated file). Without this the bad bytes fail later
 * with an opaque gltf-transform parse error far from the cause.
 */
function assertGlbBody(data: Buffer, providerId: string): void {
  if (data.length < 12 || data.readUInt32LE(0) !== GLB_MAGIC) {
    throw new Error(`${providerId}: downloaded model is not a valid GLB (bad magic, ${data.length} bytes)`);
  }
}

/**
 * Resolve the download-host allowlist for a model client: the client's known CDN
 * domains plus any added via `<PROVIDER>_DOWNLOAD_HOSTS` (comma-separated), so a
 * vendor rotating CDNs is a config change, not a code change. `undefined` means
 * "no allowlist" (the https + private-host guards still apply).
 */
function resolveDownloadHosts(client: ModelProviderClient): readonly string[] | undefined {
  const fromEnv = process.env[`${client.id.toUpperCase()}_DOWNLOAD_HOSTS`];
  const extra = fromEnv
    ? fromEnv
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const hosts = [...(client.downloadHosts ?? []), ...extra];
  return hosts.length ? hosts : undefined;
}

/**
 * When the operator points a client at a custom endpoint via `<PROVIDER>_API_BASE_URL`
 * (self-hosted, proxy, or the e2e mock server), trust downloads served from that
 * same origin — the create/poll calls already do. Unset → production defaults,
 * where the download must satisfy {@link resolveDownloadHosts} instead.
 */
function resolveTrustedOrigins(client: ModelProviderClient): readonly string[] | undefined {
  return trustedOriginsFor(process.env[`${client.id.toUpperCase()}_API_BASE_URL`]);
}

/** Drive any {@link ModelProviderClient} create→poll→download cycle to a raw GLB. */
export async function runModelTask(
  client: ModelProviderClient,
  prompt: string,
  opts: ProviderOptions,
  deps: { fetchImpl?: typeof fetch; getKeyImpl?: typeof getKey } = {},
): Promise<GeneratedAsset> {
  const provider = assetProviders[client.id];
  const key = (deps.getKeyImpl ?? getKey)(provider.key!.envName, provider.key!.service);
  if (!key) throw missingKeyMessage(provider.key!);
  const fetchImpl = deps.fetchImpl ?? fetch;
  // Bound each HTTP request so a single hung connection can't stall the task —
  // the overall `timeoutMs` is only checked between polls.
  const requestTimeoutMs = opts.requestTimeoutMs ?? 120_000;

  const create = client.createTask(prompt, key, opts);
  const createRes = await fetchImpl(create.url, {
    method: "POST",
    headers: create.headers,
    body: create.body,
    signal: AbortSignal.timeout(requestTimeoutMs),
  });
  if (!createRes.ok) throw new Error(`${client.id} ${createRes.status}: ${await createRes.text()}`);
  const taskId = client.parseTaskId(await createRes.json());
  opts.log?.(`[${client.id}] task ${taskId} created\n`);

  const started = Date.now();
  const timeoutMs = opts.timeoutMs ?? 300_000;
  const intervalMs = opts.pollIntervalMs ?? 2_000;
  for (;;) {
    const poll = client.pollTask(taskId, key, opts);
    const pollRes = await fetchImpl(poll.url, { headers: poll.headers, signal: AbortSignal.timeout(requestTimeoutMs) });
    if (!pollRes.ok) throw new Error(`${client.id} poll ${pollRes.status}: ${await pollRes.text()}`);
    const statusRecord = await pollRes.json();
    const status = client.parseStatus(statusRecord);
    opts.log?.(`[${client.id}] ${status.state}\n`);
    if (status.done) {
      if (!status.succeeded) throw new Error(`${client.id}: task ${status.state}`);
      if (!status.glbUrl) throw new Error(`${client.id}: task succeeded without a GLB url`);
      // Bound the final download like the create/poll requests, and constrain it
      // to https + the vendor's CDN — the glbUrl is provider-supplied (SSRF).
      const model = opts.model ?? provider.defaultModel;
      const asset = await downloadGeneratedAsset(status.glbUrl, model, deps.fetchImpl, {
        timeoutMs: requestTimeoutMs,
        allowedHosts: resolveDownloadHosts(client),
        trustedOrigins: resolveTrustedOrigins(client),
      });
      assertGlbBody(asset.data, client.id);
      return {
        ...asset,
        meta: {
          model,
          requestId: taskId,
          reproducible: false,
        },
        providerRecord: statusRecord,
      };
    }
    if (Date.now() - started > timeoutMs) {
      throw new Error(`${client.id}: timed out after ${Math.round(timeoutMs / 1000)}s`);
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
}

async function generateSuno(kind: AssetKind, prompt: string, opts: ProviderOptions): Promise<GeneratedAsset> {
  const provider = assetProviders.suno;
  const key = providerKey(provider);
  if (!key) throw missingKeyMessage(provider.key!);
  const endpoint = process.env.SUNO_API_BASE_URL;
  if (!endpoint) {
    throw new Error(
      "Suno provider needs SUNO_API_BASE_URL pointing at a licensed Suno-compatible API endpoint. " +
        "assetgen stores SUNO_API_KEY securely but does not hardcode an unofficial endpoint.",
    );
  }
  const model = opts.model ?? provider.defaultModel;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      prompt,
      model,
      make_instrumental: kind === "sfx",
      wait_audio: true,
    }),
  });
  if (!res.ok) throw new Error(`suno ${res.status}: ${await res.text()}`);
  const json: any = await res.json();
  const url = outputUrl(json);
  if (!url) throw new Error("suno: response did not include an audio URL");
  return downloadGeneratedAsset(url, model, undefined, { trustedOrigins: trustedOriginsFor(endpoint) });
}

/** Pure builder for the ElevenLabs text-to-sound request (no IO; unit-testable). */
export function elevenLabsSfxRequest(
  prompt: string,
  key: string,
  _opts: ProviderOptions,
): { url: string; headers: Record<string, string>; body: string } {
  return {
    url: "https://api.elevenlabs.io/v1/sound-generation",
    headers: { "xi-api-key": key, "content-type": "application/json", accept: "audio/mpeg" },
    body: JSON.stringify({ text: prompt }),
  };
}

/** ElevenLabs SFX (perpetual commercial on a paid plan). Returns audio/mpeg. */
export async function generateElevenLabs(
  _kind: AssetKind,
  prompt: string,
  opts: ProviderOptions,
  deps: { fetchImpl?: typeof fetch; getKeyImpl?: typeof getKey } = {},
): Promise<GeneratedAsset> {
  const key = (deps.getKeyImpl ?? getKey)("ELEVENLABS_API_KEY", "shipshit-elevenlabs");
  if (!key) throw missingKeyMessage(assetProviders.elevenlabs.key!);
  const req = elevenLabsSfxRequest(prompt, key, opts);
  const res = await (deps.fetchImpl ?? fetch)(req.url, { method: "POST", headers: req.headers, body: req.body });
  if (!res.ok) throw new Error(`elevenlabs ${res.status}: ${await res.text()}`);
  return {
    data: Buffer.from(await res.arrayBuffer()),
    mediaType: "audio/mpeg",
    extension: "mp3",
    model: opts.model ?? assetProviders.elevenlabs.defaultModel,
  };
}

/** Beatoven (perpetual-commercial music). Mirrors generateSuno's endpoint guard. */
export async function generateBeatoven(
  _kind: AssetKind,
  prompt: string,
  opts: ProviderOptions,
  deps: { fetchImpl?: typeof fetch; getKeyImpl?: typeof getKey } = {},
): Promise<GeneratedAsset> {
  const key = (deps.getKeyImpl ?? getKey)("BEATOVEN_API_KEY", "shipshit-beatoven");
  if (!key) throw missingKeyMessage(assetProviders.beatoven.key!);
  const endpoint = process.env.BEATOVEN_API_BASE_URL;
  if (!endpoint) {
    throw new Error(
      "Beatoven provider needs BEATOVEN_API_BASE_URL pointing at a licensed perpetual-commercial Beatoven API endpoint. " +
        "assetgen stores BEATOVEN_API_KEY securely but does not hardcode an unofficial endpoint.",
    );
  }
  const model = opts.model ?? assetProviders.beatoven.defaultModel;
  const res = await (deps.fetchImpl ?? fetch)(endpoint, {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ prompt, model }),
  });
  if (!res.ok) throw new Error(`beatoven ${res.status}: ${await res.text()}`);
  const json: any = await res.json();
  const url = outputUrl(json);
  if (!url) throw new Error("beatoven: response did not include an audio URL");
  return downloadGeneratedAsset(url, model, deps.fetchImpl, { trustedOrigins: trustedOriginsFor(endpoint) });
}

/** Deterministic silent 16-bit mono PCM WAV (RIFF/WAVE) — no randomness, no Date. */
function makeSilentWav(seconds = 1, sampleRate = 8000): Buffer {
  const dataSize = sampleRate * 2 * seconds; // 16-bit mono => 2 bytes/sample
  const buf = Buffer.alloc(44 + dataSize); // header + silent (zero) PCM data
  buf.write("RIFF", 0, "ascii");
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8, "ascii");
  buf.write("fmt ", 12, "ascii");
  buf.writeUInt32LE(16, 16); // fmt chunk size
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28); // byteRate
  buf.writeUInt16LE(2, 32); // blockAlign
  buf.writeUInt16LE(16, 34); // bits per sample
  buf.write("data", 36, "ascii");
  buf.writeUInt32LE(dataSize, 40);
  return buf;
}

/** Offline placeholder for dry-runs / pipeline tests. Audio- and model-aware (issues #20, #21). */
async function generateMock(kind: AssetKind, _prompt: string, opts: ProviderOptions): Promise<GeneratedAsset> {
  // The offline placeholder is never a real render, so it is never reproducible
  // — but it echoes any requested seed so tests can assert the seed threaded through.
  const meta: GeneratedAssetMeta = { model: "mock", reproducible: false };
  if (opts.seed !== undefined) meta.seed = opts.seed;
  if (isAudioKind(kind)) {
    return { data: makeSilentWav(), mediaType: "audio/wav", extension: "wav", model: "mock", meta };
  }
  if (MODEL_KINDS.includes(kind as (typeof MODEL_KINDS)[number])) {
    // Lazy import keeps the dependency-free GLB builder out of the mock's hot path.
    const { buildMinimalGlb } = await import("./glb-fixture.ts");
    return { data: buildMinimalGlb(), mediaType: "model/gltf-binary", extension: "glb", model: "mock" };
  }
  const n = parseInt(opts.size, 10) || 256;
  const data = await sharp({
    create: { width: n, height: n, channels: 4, background: { r: 26, g: 20, b: 20, alpha: 1 } },
  })
    .png()
    .toBuffer();
  return imageAsset(data, "mock", meta);
}

/** The runnable half of a provider — the function the pure catalog can't carry. */
type GenerateFn = (kind: AssetKind, prompt: string, opts: ProviderOptions) => Promise<GeneratedAsset>;

const GENERATORS: Record<ProviderId, GenerateFn> = {
  codex: (kind, prompt, opts) => generateCodex(prompt, { ...opts, kind }),
  openai: (kind, prompt, opts) => generateOpenAi(prompt, { ...opts, kind }),
  fal: (kind, prompt, opts) => generateFalAsset(kind, prompt, opts),
  replicate: (kind, prompt, opts) => generateReplicate(kind, prompt, opts),
  meshy: (_kind, prompt, opts) => runModelTask(meshyClient, prompt, opts),
  tripo: (_kind, prompt, opts) => runModelTask(tripoClient, prompt, opts),
  suno: (kind, prompt, opts) => generateSuno(kind, prompt, opts),
  elevenlabs: (kind, prompt, opts) => generateElevenLabs(kind, prompt, opts),
  beatoven: (kind, prompt, opts) => generateBeatoven(kind, prompt, opts),
  mock: generateMock,
};

/**
 * The runnable provider registry: the pure {@link PROVIDER_CATALOG} descriptor for
 * each provider zipped with its generate function. Single source of truth — the
 * descriptor half is shared verbatim with the Electron main process and renderer
 * (which can't bundle the generators), so the two can no longer drift apart.
 */
export const assetProviders: Record<ProviderId, AssetProvider> = Object.fromEntries(
  (Object.keys(PROVIDER_CATALOG) as ProviderId[]).map((id) => {
    const descriptor: ProviderDescriptor = PROVIDER_CATALOG[id];
    return [id, { ...descriptor, generate: GENERATORS[id] }];
  }),
) as Record<ProviderId, AssetProvider>;

export function resolveProvider(kind: AssetKind, providerId?: string): AssetProvider {
  const id = (providerId || defaultProviderForKind(kind)) as ProviderId;
  const provider = assetProviders[id];
  if (!provider) throw new Error(`unknown provider: ${providerId}`);
  if (!providerSupportsKind(provider, kind)) {
    throw new Error(`${id} does not support ${kind} assets (supported: ${provider.supports.join(", ")})`);
  }
  return provider;
}

export async function generateAsset(
  kind: AssetKind,
  prompt: string,
  opts: ProviderOptions & { provider?: string },
): Promise<GeneratedAsset & { provider: ProviderId; meta: GeneratedAssetMeta }> {
  const provider = resolveProvider(kind, opts.provider);
  if (opts.referenceImages?.length && !provider.referenceImages) {
    throw new Error(`${provider.id} does not support reference images`);
  }
  const asset = await provider.generate(kind, prompt, opts);
  const model = asset.model ?? opts.model ?? provider.defaultModel;
  // Every asset carries a meta: providers that opt out still record reproducible:false.
  const meta: GeneratedAssetMeta = {
    reproducible: false,
    ...asset.meta,
    model: asset.meta?.model ?? model,
  };
  return { ...asset, provider: provider.id, model, meta };
}
