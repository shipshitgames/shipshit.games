/* GENERATED FROM lore/DESIGN.md v0.2.0 hash:7436c94c - DO NOT EDIT. Run: bun assetgen tokens */
// Asset-generation style, compiled from DESIGN.md frontmatter.
// style.ts re-exports these; edit the design source, not this file.

export const STYLE_SUFFIX = "Clean comic-book ink with cel-shaded value blocks, decisive black strokes at structural edges, crisp shapes, solid flat fills and hard flat shadows. Make the intended read clear at game scale. Colours: near-black #0a0a0a and gunmetal grey #34343c for dark masses, bone-white #e9e3d6 for strong light, blood red #c1121f and rust brown #8a4b2a for wear, orange #ff6a00 for heat. Group grime into broad deliberate marks. Reserve toxic green #8bdc1f exclusively for Scourge breach organs";

export const PALETTE_LINE = "void, coal, gunmetal, blood, rust, bone, hellfire; toxic only for Scourge assets";

export const ART_BIBLE = {
  "materialGrammar": [
    "blackened iron, gunmetal plating, burnt bone, ash, rust, clotted blood, cracked stone, torn cloth, parasite-chitin, ruptured flesh, and old machine grafts",
    "materials should feel heavy, abraded, and production-ready; avoid glossy plastic, clean chrome, jewel tones, or smooth fantasy armor",
    "Scourge material always shows takeover: invasive seams, tendrils, breach cores, chitin over stolen host matter, and growths consuming flesh, bone, metal, or mycelium"
  ],
  "lightingGrammar": [
    "one readable low hellfire key or rim light, not cinematic void-only spotlighting",
    "sprites need flatter fuller light than hero plates so cutouts keep clean flat value shapes",
    "UI and texture work should use practical ember highlights and hard contrast, not soft neon bloom"
  ],
  "silhouetteGrammar": [
    "silhouette first: one readable primary mass, one to three distinctive protrusions, and clear negative space around limbs, barrels, wings, or tendrils",
    "prefer squat, brutal, industrial proportions over elegant, pretty, superhero, or chibi anatomy",
    "small-game assets must still read by role before detail: enemy, pickup, projectile, weapon, tile, HUD state, or cover subject"
  ]
} as const;

export const ASSET_TYPE_DIRECTION: Record<string, string> = {
  "sprite": "Isolate the complete subject in each requested view, with a bold outer contour, clear limb gaps, consistent scale, aligned anchors and generous cutout margins on a plain field; run one hard low hellfire rim down one side; Pyre units read as a forward wedge, Warden units as a planted square",
  "texture": "Fill the tile edge to edge with a seamless material repeat, broad wear and local seams, even exposure across joins, no perimeter stroke, figure, horizon or baked directional light",
  "ui": "Build inked panels with hard offset shadows, clear bone-white or near-black text areas, blood selection marks and distinct state shapes, leaving type areas empty unless lettering itself is requested",
  "icon": "Centre a single compact emblem with generous clear space, a distinctive outer shape and open counters, legible at thumbnail size without lettering",
  "fx": "Shape the requested effect as a compact burst, arc or smoke mass with a clear origin, readable direction and clean negative space around the active edge",
  "projectile": "Show a distinct leading tip and tapered wake along the travel axis, or a tight directional flare at the muzzle for a flash, isolated against a plain field",
  "pickup": "Isolate a collectible with a recognisable function, a strong silhouette and a bone-white edge accent visible at play distance, with clear space for extraction",
  "cover": "Stage the requested hero or faction group as a single dominant mass against near-black with a hard low rim and quiet space for separately set title art",
  "map": "Draw connected regions, lanes, entrances and choke points first, separate terrain by value, distinguish control with faction marks and preserve room for live labels",
  "weapon": "Centre one complete weapon with a readable grip, working end and one signature detail, isolated on a plain field with no hands or figure",
  "viewmodel": "Show one weapon held in first person, off-centre, with armoured hands and forearms gripping correctly and the muzzle pointing away from the viewer into the scene, clear space around it for extraction",
  "prop": "Isolate one arena object with a grounded base, a strong outer contour and a clear read of whether it blocks, breaks or decorates"
};

export const REFERENCE_SLOTS: Record<string, string> = {
  "style": "reviewed comic-ink master from assetgen.referenceImages - ink, value blocks, palette, and lighting only",
  "silhouette": "approved role shape when a specific enemy, weapon, pickup, or unit must stay consistent",
  "palette": "lore/Art/grade/doom.gpl - fixed DOOM ramp for palette checks and legacy pixel tools",
  "source": "validated input image for edits or expansions; do not invent a replacement reference when a reviewed source exists"
};

export const NEGATIVE_PROMPTS: string[] = [
  "pixel art",
  "square pixel grid",
  "pixel fonts",
  "dithering",
  "halftone dots",
  "stipple",
  "speckle noise",
  "dotted light artifacts",
  "particle glitter",
  "photorealism",
  "smooth 3D render",
  "airbrushed modelling",
  "painterly blur",
  "lens bokeh",
  "soft diffuse lighting",
  "glossy plastic",
  "clean minimalist sci-fi",
  "ornate fantasy armour",
  "anime",
  "chibi",
  "pastels",
  "rainbow saturation",
  "cool blue or teal grade",
  "magenta or cyan glow",
  "neon bloom",
  "watermarks",
  "unsolicited lettering or logos"
];

export const GAME_FRAMING: Record<string, string> = {
  "scourge-survivors": "first-person game billboard sprite, full body, readable at FPS combat distance, front/side/back views when requested",
  "deadlane": "top-down or high-angle lane-defense sprite, silhouette readable from above",
  "pactfall": "isometric 3/4-view champion sprite, MOBA-scale ability silhouette",
  "starblight": "side-on or top-down arcade space-shooter sprite, crisp readable silhouette against void",
  "redline": "side-on runner sprite, profile silhouette readable at courier-lane speed",
  "rothulk": "side-on platformer sprite, profile silhouette, clear traversal pose",
  "brawl": "side-on or three-quarter trench-fighter sprite, full body, stance and weapon readable at arena distance",
  "warline": "compact faction unit marker, silhouette readable at strategy-map scale",
  "shared": "game asset"
};

export const GAME_CAMERA: Record<string, string> = {
  "scourge-survivors": "seen from first-person height",
  "deadlane": "seen from a high angle above the lane",
  "pactfall": "seen from an isometric three-quarter angle",
  "starblight": "seen side-on or from directly above",
  "redline": "seen side-on",
  "rothulk": "seen side-on",
  "brawl": "seen side-on or from a three-quarter angle",
  "warline": "seen from directly above"
};

/** Kinds that show a whole figure and take the full game framing. */
export const FRAMED_KINDS: string[] = ["sprite","sprite-anim","pose-reference"];

/** Kinds that only need the game's viewing angle. Every other kind gets no framing. */
export const CAMERA_KINDS: string[] = ["projectile","pickup","prop"];

export const KIND_MAP: Record<string, string> = {
  "texture": "seamless tileable texture",
  "sprite": "game sprite",
  "ui": "HUD or interface element",
  "icon": "inventory or tool icon",
  "fx": "effect sprite",
  "projectile": "projectile or muzzle-flash sprite",
  "pickup": "pickup sprite",
  "cover": "website or game cover plate",
  "map": "map tile or encounter layout",
  "weapon": "weapon asset",
  "viewmodel": "first-person weapon viewmodel",
  "prop": "arena prop"
};

export const SCOURGE_RULE = { pattern: /(?<!\b(?:non|anti|no|not|without|against|against the|kill|killing|killing the)[\s-]+)\bscourge\b(?![\s-]+survivors\b)/i, clause: "Scourge subjects must read as one parasite army wearing conquered host races: ruptured host flesh, invasive tendrils, embedded toxic-green (#8bdc1f) breach cores, black chitin over stolen bone/metal, fused wreckage or machinery; use one host family per subject: flesh, chitin, mycelial, machine-graft, bone-titan, or voidship; never a standalone generic demon or alien; if it lacks this grammar it is only a monster, not the Scourge", hostKinds: ["sprite","sprite-anim","pose-reference","cover"], materialClause: "Scourge matter reads as infection: invasive tendrils and black chitin over stolen bone or metal, toxic green (#8bdc1f) only at small breach cores; keep the requested asset itself as the subject", materialKinds: ["texture","fx","projectile","pickup","weapon","viewmodel","prop"] };

export const GRADE_PARAMS = {
  "targetPalette": "doom",
  "palettePath": "lore/Art/grade/doom.gpl",
  "preserveEmissive": true,
  "blackPoint": "#0a0a0a",
  "encode": "webp-lossless",
  "softGrade": {
    "strength": 0.18,
    "valueRange": [
      0.04,
      0.9
    ],
    "temperatureRange": [
      0,
      0.45
    ],
    "alphaThreshold": 8,
    "materialPixelRatio": 0.05,
    "exampleLimit": 8
  },
  "cutout": {
    "tool": "rembg",
    "order": "after-generate-before-resize"
  }
} as const;

export const STYLE_REF: Record<string, string> = {
  "scourge-survivors": "packages/assets/masters/art/style-tests/comic-v01/scourge-foe-master-lineup-comic-v01.png",
  "deadlane": "packages/assets/masters/art/style-tests/comic-v01/warden-defense-comic-illustration-v01.png",
  "pactfall": "packages/assets/masters/art/style-tests/comic-v01/human-character-master-lineup-comic-v01.png",
  "brawl": "packages/assets/masters/art/style-tests/comic-v01/pyre-assault-comic-illustration-v01.png",
  "starblight": "packages/assets/masters/sprites/starblight/hull-language-v01/hull-silhouette-sheet-v01.png",
  "shared": "packages/assets/masters/art/style-tests/comic-v01/cartoon-combat-splash-v01.png"
};

export const PROVIDER_SETTINGS = {
  "default": "openai",
  "size": "1024x1536",
  "candidates": 4,
  "openai": {
    "model": "gpt-image-2",
    "quality": "high",
    "output_format": "png",
    "background": "opaque",
    "seed": null,
    "negativeMode": "fold",
    "styleRef": "image_refs",
    "styleRefNote": "match rendering style, ink contours, flat value blocks, lighting, and palette from the reference image; ignore its subject, layout and lettering; generate the new subject described in the prompt"
  },
  "fal": {
    "model": "fal-ai/flux/dev",
    "image_size": "square_hd",
    "guidance_scale": 3.5,
    "num_inference_steps": 28,
    "seed": 42,
    "negativeMode": "fold",
    "styleRef": "redux",
    "image_prompt_strength": 0.18,
    "styleRefNote": "reference controls style, palette, and lighting only; prompt controls the new subject"
  },
  "codex": {
    "model": "gpt-image-2",
    "negativeMode": "fold",
    "seed": null,
    "background": "opaque",
    "note": "conversational/no-seed path; good for the noob loop, not batch determinism"
  }
} as const;

function gameFraming(game: string, kind: string): string {
  if (FRAMED_KINDS.includes(kind)) return GAME_FRAMING[game] ?? GAME_FRAMING.shared ?? "";
  if (CAMERA_KINDS.includes(kind)) return GAME_CAMERA[game] ?? "";
  return "";
}

/** Host anatomy for depicted hosts, surface infection for objects, nothing for UI, icons, and maps. */
function scourgeDirection(prompt: string, kind: string): string {
  if (!SCOURGE_RULE.pattern.test(prompt)) return "";
  if (SCOURGE_RULE.hostKinds.includes(kind)) return SCOURGE_RULE.clause;
  return SCOURGE_RULE.materialKinds.includes(kind) ? SCOURGE_RULE.materialClause : "";
}

/** Compose a generation prompt: subject, kind, framing, direction, house style, then exclusions once. */
export function buildPrompt(opts: { prompt: string; game: string; kind: string }): string {
  const kind = KIND_MAP[opts.kind] ?? opts.kind;
  const assetDirection = ASSET_TYPE_DIRECTION[opts.kind] ?? "";
  const parts = [opts.prompt, kind, gameFraming(opts.game, opts.kind), assetDirection, STYLE_SUFFIX, scourgeDirection(opts.prompt, opts.kind)].filter(Boolean);
  parts.push("Avoid: " + NEGATIVE_PROMPTS.join(", "));
  return parts.join(". ") + ".";
}
