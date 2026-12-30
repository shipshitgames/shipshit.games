#!/usr/bin/env bun
/**
 * Builds every size of the game art the site serves, from one folder of masters.
 *
 *   bun scripts/game-media.ts <masters-dir>
 *
 * Expected layout, all files optional:
 *
 *   <masters-dir>/<game-slug>/title.png     drawn title, transparent
 *   <masters-dir>/<game-slug>/hero.webp     wide art, 16:9
 *   <masters-dir>/<game-slug>/cover.webp    portrait cover, 3:4
 *   <masters-dir>/<game-slug>/footage.mp4   gameplay clip
 *   <masters-dir>/<game-slug>/fighters/<name>.webp   fighter portrait, 2:3
 *   <masters-dir>/<game-slug>/fighters/<name>.mp4    fighter clip, 5:4
 *
 * To replace one file, run this again with a folder that holds only that file.
 * The poster is cut from the clip, so the two never disagree.
 *
 * Needs `cwebp` and `ffmpeg` on the PATH.
 */
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import path from "node:path";

import { GAMES } from "@shipshitgames/shared";

import { ART_WIDTHS, GAME_ART_ROOT, type ArtKind } from "../lib/games/art";
import { WEB_ROOT } from "./sync/paths";

type GameArtKind = Exclude<ArtKind, "fighter">;

const MASTERS: Record<GameArtKind, string> = {
  title: "title.png",
  hero: "hero.webp",
  cover: "cover.webp",
};

const WEBP_QUALITY: Record<ArtKind, string> = {
  title: "86",
  hero: "80",
  cover: "80",
  fighter: "80",
};

async function run(command: string[]): Promise<void> {
  const child = Bun.spawn(command, { stdout: "ignore", stderr: "pipe" });
  const [code, stderr] = await Promise.all([child.exited, new Response(child.stderr).text()]);
  if (code !== 0) throw new Error(`${command.join(" ")}\n${stderr}`);
}

async function buildImages(source: string, output: string, kind: ArtKind, name: string = kind): Promise<void> {
  await Promise.all(
    ART_WIDTHS[kind].map((width) => {
      const args = ["-quiet", "-m", "6", "-q", WEBP_QUALITY[kind], "-resize", String(width), "0"];
      return run(["cwebp", ...args, source, "-o", path.join(output, `${name}-${width}.webp`)]);
    }),
  );
}

/** The poster is the frame a little past the middle, when the action is on. */
async function posterTime(source: string): Promise<string> {
  const probe = Bun.spawn([
    "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", source,
  ]);
  const duration = Number(await new Response(probe.stdout).text());
  if (!Number.isFinite(duration) || duration <= 0) throw new Error(`no duration in ${source}`);
  return (duration * 0.57).toFixed(2);
}

/** The big clip is up to 1280 px wide, a fighter clip sits in a small card. */
const CLIPS = {
  footage: { width: 1280, maxrate: "1600k", bufsize: "3200k" },
  fighter: { width: 480, maxrate: "700k", bufsize: "1400k" },
};

async function buildClip(
  source: string,
  output: string,
  name: string,
  { width, maxrate, bufsize }: (typeof CLIPS)[keyof typeof CLIPS],
): Promise<void> {
  const ffmpeg = ["ffmpeg", "-y", "-v", "error"];
  const scale = `scale='min(${width},iw)':-2`;
  await Promise.all([
    run([
      ...ffmpeg, "-i", source, "-an", "-vf", `fps=30,${scale}`,
      "-c:v", "libx264", "-preset", "medium", "-crf", "30", "-maxrate", maxrate, "-bufsize", bufsize,
      "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(output, `${name}.mp4`),
    ]),
    run([
      ...ffmpeg, "-ss", await posterTime(source), "-i", source, "-frames:v", "1", "-vf", scale,
      "-c:v", "libwebp", "-quality", "78", path.join(output, `${name}-poster.webp`),
    ]),
  ]);
}

const mastersDir = process.argv[2];
if (!mastersDir) throw new Error("usage: bun scripts/game-media.ts <masters-dir>");

const known = new Set(GAMES.map((game) => game.slug));
const slugs = readdirSync(mastersDir).filter((name) => known.has(name));
if (slugs.length === 0) throw new Error(`no game folders in ${mastersDir}`);

await Promise.all(
  slugs.map(async (slug) => {
    const input = path.join(mastersDir, slug);
    const output = path.join(WEB_ROOT, "public", GAME_ART_ROOT, slug);
    mkdirSync(output, { recursive: true });

    const jobs = (Object.keys(MASTERS) as GameArtKind[])
      .filter((kind) => existsSync(path.join(input, MASTERS[kind])))
      .map((kind) => buildImages(path.join(input, MASTERS[kind]), output, kind));
    const footage = path.join(input, "footage.mp4");
    if (existsSync(footage)) jobs.push(buildClip(footage, output, "footage", CLIPS.footage));

    const fighters = path.join(input, "fighters");
    if (existsSync(fighters)) {
      const fighterOutput = path.join(output, "fighters");
      mkdirSync(fighterOutput, { recursive: true });
      for (const file of readdirSync(fighters)) {
        const { name, ext } = path.parse(file);
        const source = path.join(fighters, file);
        if (ext === ".webp") jobs.push(buildImages(source, fighterOutput, "fighter", name));
        if (ext === ".mp4") jobs.push(buildClip(source, fighterOutput, name, CLIPS.fighter));
      }
    }

    await Promise.all(jobs);
    console.log(`${slug}: ${jobs.length} masters`);
  }),
);
