// Asset-gen style is GENERATED from DESIGN.md (the `assetgen:` block) + the
// art bible. Run `bun assetgen tokens` to regenerate ./style.generated.ts.
// Edit the bible, not these constants. This module just re-exports the generated
// canon (+ a couple of CLI-only human labels) so existing imports keep working.
export {
  ART_BIBLE,
  STYLE_SUFFIX,
  PALETTE_LINE,
  NEGATIVE_PROMPTS,
  GAME_FRAMING,
  GAME_CAMERA,
  FRAMED_KINDS,
  CAMERA_KINDS,
  ASSET_TYPE_DIRECTION,
  KIND_MAP,
  REFERENCE_SLOTS,
  SCOURGE_RULE,
  GRADE_PARAMS,
  STYLE_REF,
  PROVIDER_SETTINGS,
  buildPrompt,
} from "./style.generated.ts";

// Short human label per game view — CLI help + the studio matrix view only.
// Not canon, not generated (no asset-gen meaning); lives here by hand.
export const GAME_VIEW: Record<string, string> = {
  "scourge-survivors": "FPS billboard",
  deadlane: "TD top-down",
  pactfall: "MOBA iso",
  starblight: "arcade",
  redline: "runner side-on",
  rothulk: "platformer side-on",
  brawl: "arena side-on",
  warline: "strategy map",
};
