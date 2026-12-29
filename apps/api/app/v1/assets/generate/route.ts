import {
  generateReplicateAsset,
  missingReplicateKeyMessage,
  resumeReplicateAsset,
  resolveReplicateKey,
  uploadReplicateFile,
} from "@shipshitgames/assetgen/replicate";
import { DEADROT_GAMES } from "@shipshitgames/shared";
import { requireAuth } from "@/lib/auth";
import { handleAssetGenerate } from "@/lib/asset-generate";
import { assetUrl, readAssetImage, saveAsset } from "@/lib/assets";
import { aspectRatioFor, SHEET_POSES, spritePrompt } from "@/lib/asset-prompt";
import { requireGenerationAccess } from "@/lib/generation-access";
import { generationJobRepository } from "@/lib/generation-job-repository";

export const runtime = "nodejs";
// Generation polls Replicate for minutes per image.
export const maxDuration = 300;

export async function POST(request: Request): Promise<Response> {
  return handleAssetGenerate(request, {
    requireAuth,
    requireGenerationAccess,
    games: DEADROT_GAMES,
    jobs: generationJobRepository,
    resolveReplicateKey,
    missingReplicateKeyMessage,
    readAssetImage,
    uploadReplicateFile,
    sheetPoses: SHEET_POSES,
    aspectRatioFor,
    spritePrompt,
    generateReplicateAsset,
    resumeReplicateAsset,
    saveAsset,
    assetUrl,
  });
}
