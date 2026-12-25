---
version: "0.2.0"
name: "Ship Shit Games"
description: >-
  Studio-side visual identity for shipshit.games: a brutal public game-studio
  cockpit, built from black metal, ember light, bone text, blood-red actions,
  and clean comic-book / cel-shaded ink game art.
colors:
  primary: "#c1121f"
  onPrimary: "#f4efe6"
  secondary: "#ff6a00"
  onSecondary: "#0a0a0a"
  tertiary: "#8bdc1f"
  neutral: "#0a0a0a"
  void: "#0a0a0a"
  coal: "#121214"
  iron: "#1e1e22"
  gunmetal: "#34343c"
  blood: "#c1121f"
  bloodHot: "#ff2a18"
  hellfire: "#ff6a00"
  rust: "#a35a33"
  bone: "#e9e3d6"
  ash: "#9b958a"
  toxic: "#8bdc1f"
typography:
  display:
    fontFamily: "Oswald, 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Oswald, 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0em"
rounded:
  none: "0px"
  sm: "2px"
  md: "4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
elevation:
  flat: "none"
  ember: "0 0 0 1px rgba(255,106,0,0.35), 0 0 26px -6px rgba(193,18,31,0.65)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.onPrimary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.onSecondary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  status-scourge:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  card:
    backgroundColor: "{colors.coal}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "24px"
  panel-raised:
    backgroundColor: "{colors.iron}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "16px"
  panel-metal:
    backgroundColor: "{colors.gunmetal}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "16px"
  terminal:
    backgroundColor: "{colors.void}"
    textColor: "{colors.ash}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "16px"
  badge-blood:
    backgroundColor: "{colors.blood}"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  badge-hot:
    backgroundColor: "{colors.bloodHot}"
    textColor: "{colors.neutral}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  badge-hellfire:
    backgroundColor: "{colors.hellfire}"
    textColor: "{colors.onSecondary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  badge-rust:
    backgroundColor: "{colors.rust}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  badge-toxic:
    backgroundColor: "{colors.toxic}"
    textColor: "{colors.neutral}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
houseStyle:
  medium: "clean comic-book / cel-shaded ink"
  rendering: "bold black contours, flat readable value blocks, hard graphic shadows"
  exclusions: "pixel art, halftone, stipple, speckle, smooth 3D, photorealism"
  palette: "void, coal, gunmetal, blood, rust, bone, hellfire; toxic only for Scourge assets"
  canon: "deadrotcom/apps/lore/content/Universe/Style-Bible.md"
gameArtDirection:
  shared:
    medium: "clean comic-book / cel-shaded ink for generated game assets"
    renderRules: "bold ink contours, flat readable value blocks, controlled grime, cutout-ready edges"
    paletteRules: "void/coal/gunmetal bodies, blood/rust grime, bone highlights, hellfire rim light"
  scourge-survivors:
    camera: "first-person billboard sprites, front-facing full-body enemies and pickups"
    read: "readable at FPS combat distance, parasite silhouettes, hot breach targets"
  deadlane:
    camera: "top-down / high-angle lane-defense sprites"
    read: "units and towers readable from above with strong lane silhouettes"
  pactfall:
    camera: "isometric 3/4-view champion sprites"
    read: "MOBA-scale heroes, ability silhouettes, faction identity at small size"
  starblight:
    camera: "side-on / top-down arcade space-shooter sprites"
    read: "ships, projectiles, and orbital threats readable at speed against void"
  redline:
    camera: "side-on runner sprites"
    read: "profile silhouettes readable at courier-lane speed"
  rothulk:
    camera: "side-on platformer sprites"
    read: "bold poses, traversal hazards, and Scourge bio-ship silhouettes"
artBible:
  materialGrammar:
    - "blackened iron, gunmetal plating, burnt bone, ash, rust, clotted blood, cracked stone, torn cloth, parasite-chitin, ruptured flesh, and old machine grafts"
    - "materials should feel heavy, abraded, and production-ready; avoid glossy plastic, clean chrome, jewel tones, or smooth fantasy armor"
    - "Scourge material always shows takeover: invasive seams, tendrils, breach cores, chitin over stolen host matter, and growths consuming flesh, bone, metal, or mycelium"
  lightingGrammar:
    - "one readable low hellfire key or rim light, not cinematic void-only spotlighting"
    - "sprites need flatter fuller light than hero plates so cutouts keep clean flat value shapes"
    - "UI and texture work should use practical ember highlights and hard contrast, not soft neon bloom"
  silhouetteGrammar:
    - "silhouette first: one readable primary mass, one to three distinctive protrusions, and clear negative space around limbs, barrels, wings, or tendrils"
    - "prefer squat, brutal, industrial proportions over elegant, pretty, superhero, or chibi anatomy"
    - "small-game assets must still read by role before detail: enemy, pickup, projectile, weapon, tile, HUD state, or cover subject"
  assetTypeDirection:
    sprite: "Isolate the complete subject in each requested view, with a bold outer contour, clear limb gaps, consistent scale, aligned anchors and generous cutout margins on a plain field; run one hard low hellfire rim down one side; Pyre units read as a forward wedge, Warden units as a planted square"
    texture: "Fill the tile edge to edge with a seamless material repeat, broad wear and local seams, even exposure across joins, no perimeter stroke, figure, horizon or baked directional light"
    ui: "Build inked panels with hard offset shadows, clear bone-white or near-black text areas, blood selection marks and distinct state shapes, leaving type areas empty unless lettering itself is requested"
    icon: "Centre a single compact emblem with generous clear space, a distinctive outer shape and open counters, legible at thumbnail size without lettering"
    fx: "Shape the requested effect as a compact burst, arc or smoke mass with a clear origin, readable direction and clean negative space around the active edge"
    projectile: "Show a distinct leading tip and tapered wake along the travel axis, or a tight directional flare at the muzzle for a flash, isolated against a plain field"
    pickup: "Isolate a collectible with a recognisable function, a strong silhouette and a bone-white edge accent visible at play distance, with clear space for extraction"
    cover: "Stage the requested hero or faction group as a single dominant mass against near-black with a hard low rim and quiet space for separately set title art"
    map: "Draw connected regions, lanes, entrances and choke points first, separate terrain by value, distinguish control with faction marks and preserve room for live labels"
    weapon: "Centre one complete weapon with a readable grip, working end and one signature detail, isolated on a plain field with no hands or figure"
    viewmodel: "Show one weapon held in first person, off-centre, with armoured hands and forearms gripping correctly and the muzzle pointing away from the viewer into the scene, clear space around it for extraction"
    prop: "Isolate one arena object with a grounded base, a strong outer contour and a clear read of whether it blocks, breaks or decorates"
  referenceSlots:
    style: "reviewed comic-ink master from assetgen.referenceImages - ink, value blocks, palette, and lighting only"
    silhouette: "approved role shape when a specific enemy, weapon, pickup, or unit must stay consistent"
    palette: "lore/Art/grade/doom.gpl - fixed DOOM ramp for palette checks and legacy pixel tools"
    source: "validated input image for edits or expansions; do not invent a replacement reference when a reviewed source exists"
assetgen:
  styleSuffix: >-
    Clean comic-book ink with cel-shaded value blocks, decisive black strokes
    at structural edges, crisp shapes, solid flat fills and hard flat shadows.
    Make the intended read clear at game scale. Colours: near-black
    {colors.void} and gunmetal grey {colors.gunmetal} for dark masses, bone-white
    {colors.bone} for strong light, blood red {colors.blood} and rust brown
    #8a4b2a for wear, orange {colors.hellfire} for heat. Group grime into
    broad deliberate marks. Reserve toxic green {colors.toxic} exclusively for
    Scourge breach organs
  negativePrompts:
    - "pixel art"
    - "square pixel grid"
    - "pixel fonts"
    - "dithering"
    - "halftone dots"
    - "stipple"
    - "speckle noise"
    - "dotted light artifacts"
    - "particle glitter"
    - "photorealism"
    - "smooth 3D render"
    - "airbrushed modelling"
    - "painterly blur"
    - "lens bokeh"
    - "soft diffuse lighting"
    - "glossy plastic"
    - "clean minimalist sci-fi"
    - "ornate fantasy armour"
    - "anime"
    - "chibi"
    - "pastels"
    - "rainbow saturation"
    - "cool blue or teal grade"
    - "magenta or cyan glow"
    - "neon bloom"
    - "watermarks"
    - "unsolicited lettering or logos"
  perGameFraming:
    scourge-survivors: "first-person game billboard sprite, full body, readable at FPS combat distance, front/side/back views when requested"
    deadlane: "top-down or high-angle lane-defense sprite, silhouette readable from above"
    pactfall: "isometric 3/4-view champion sprite, MOBA-scale ability silhouette"
    starblight: "side-on or top-down arcade space-shooter sprite, crisp readable silhouette against void"
    redline: "side-on runner sprite, profile silhouette readable at courier-lane speed"
    rothulk: "side-on platformer sprite, profile silhouette, clear traversal pose"
    brawl: "side-on or three-quarter trench-fighter sprite, full body, stance and weapon readable at arena distance"
    warline: "compact faction unit marker, silhouette readable at strategy-map scale"
    shared: "game asset"
  perGameCamera:
    scourge-survivors: "seen from first-person height"
    deadlane: "seen from a high angle above the lane"
    pactfall: "seen from an isometric three-quarter angle"
    starblight: "seen side-on or from directly above"
    redline: "seen side-on"
    rothulk: "seen side-on"
    brawl: "seen side-on or from a three-quarter angle"
    warline: "seen from directly above"
  framedKinds: ["sprite", "sprite-anim", "pose-reference"]
  cameraKinds: ["projectile", "pickup", "prop"]
  kindMap:
    texture: "seamless tileable texture"
    sprite: "game sprite"
    ui: "HUD or interface element"
    icon: "inventory or tool icon"
    fx: "effect sprite"
    projectile: "projectile or muzzle-flash sprite"
    pickup: "pickup sprite"
    cover: "website or game cover plate"
    map: "map tile or encounter layout"
    weapon: "weapon asset"
    viewmodel: "first-person weapon viewmodel"
    prop: "arena prop"
  # Paths are relative to the Deadrot repo. Redline, Rothulk, and Warline have no
  # suitable reviewed master yet, so they stay unbound instead of borrowing a wrong one.
  referenceImages:
    scourge-survivors: "packages/assets/masters/art/style-tests/comic-v01/scourge-foe-master-lineup-comic-v01.png"
    deadlane: "packages/assets/masters/art/style-tests/comic-v01/warden-defense-comic-illustration-v01.png"
    pactfall: "packages/assets/masters/art/style-tests/comic-v01/human-character-master-lineup-comic-v01.png"
    brawl: "packages/assets/masters/art/style-tests/comic-v01/pyre-assault-comic-illustration-v01.png"
    starblight: "packages/assets/masters/sprites/starblight/hull-language-v01/hull-silhouette-sheet-v01.png"
    shared: "packages/assets/masters/art/style-tests/comic-v01/cartoon-combat-splash-v01.png"
  scourgeRule:
    trigger: "(?<!\\b(?:non|anti|no|not|without|against|against the|kill|killing|killing the)[\\s-]+)\\bscourge\\b(?![\\s-]+survivors\\b)"
    hostKinds: ["sprite", "sprite-anim", "pose-reference", "cover"]
    materialKinds: ["texture", "fx", "projectile", "pickup", "weapon", "viewmodel", "prop"]
    materialClause: >-
      Scourge matter reads as infection: invasive tendrils and black chitin
      over stolen bone or metal, toxic green ({colors.toxic}) only at small
      breach cores; keep the requested asset itself as the subject
    flags: "i"
    clause: >-
      Scourge subjects must read as one parasite army wearing conquered host
      races: ruptured host flesh, invasive tendrils, embedded toxic-green
      ({colors.toxic}) breach cores, black chitin over stolen bone/metal, fused
      wreckage or machinery; use one host family per subject: flesh, chitin, mycelial,
      machine-graft, bone-titan, or voidship; never a standalone generic demon
      or alien; if it lacks this grammar it is only a monster, not the Scourge
  gradeParams:
    targetPalette: "doom"
    palettePath: "lore/Art/grade/doom.gpl"
    preserveEmissive: true
    blackPoint: "{colors.void}"
    encode: "webp-lossless"
    softGrade:
      strength: 0.18
      valueRange: [0.04, 0.9]
      temperatureRange: [0.0, 0.45]
      alphaThreshold: 8
      materialPixelRatio: 0.05
      exampleLimit: 8
    cutout:
      tool: "rembg"
      order: "after-generate-before-resize"
  providers:
    default: "openai"
    size: "1024x1536"
    candidates: 4
    openai:
      model: "gpt-image-2"
      quality: "high"
      output_format: "png"
      background: "opaque"
      seed: null
      negativeMode: "fold"
      styleRef: "image_refs"
      styleRefNote: "match rendering style, ink contours, flat value blocks, lighting, and palette from the reference image; ignore its subject, layout and lettering; generate the new subject described in the prompt"
    fal:
      model: "fal-ai/flux/dev"
      image_size: "square_hd"
      guidance_scale: 3.5
      num_inference_steps: 28
      seed: 42
      negativeMode: "fold"
      styleRef: "redux"
      image_prompt_strength: 0.18
      styleRefNote: "reference controls style, palette, and lighting only; prompt controls the new subject"
    codex:
      model: "gpt-image-2"
      negativeMode: "fold"
      seed: null
      background: "opaque"
      note: "conversational/no-seed path; good for the noob loop, not batch determinism"
---

## Overview

Ship Shit Games is the studio interface for building games with AI in public. It
should feel like a grim production cockpit: practical, hot, metal, and a little
dangerous, but still readable enough for docs, tooling, pricing, CLI pages, and
desktop workflows.

The visual language is shared with DEADROT, but the emphasis is different:
shipshit.games is the maker surface. Use the same brutal palette, but bias UI
toward work surfaces, terminals, agent logs, tool panels, sprite previews, and
public build-in-progress proof.

### Comic Ink Style

Use clean comic-book / cel-shaded ink for generated game assets, DEADROT proof,
sprites, icons, and pipeline output: bold black contours, flat readable value
blocks, hard graphic shadows, controlled grime, and a low hellfire rim light.
Avoid pixel art, halftone, stipple, speckle, smooth 3D renders, photorealism,
anime, cute/chibi proportions, and neon cyan/magenta glow.

The Deadrot Style Bible owns this direction, including the rules for panels,
insets, sound words, and captions. This file carries only what the generator
needs. Existing pixel sprites are temporary scaffolding until they are replaced;
the `pixelize` tools remain available to maintain them.

### DOOM Art Bible

Materials should come from black iron, gunmetal, burnt bone, ash, rust, blood,
cracked stone, torn cloth, parasite-chitin, ruptured flesh, and old machine
grafts. Surfaces should feel abraded and heavy rather than glossy, clean, or
decorative.

Lighting should use one practical hellfire key or rim light with hard contrast.
Hero plates can be moodier, but gameplay sprites need fuller and flatter light
so the cutout stays readable after palette grading and alpha cleanup.

Silhouettes come before detail. Every asset should keep one readable primary
mass, a few distinctive protrusions, and clear negative space around limbs,
barrels, wings, blades, or tendrils. At small size, the player should read the
role before the surface detail.

Asset-type direction lives in the `artBible.assetTypeDirection` front matter. Sprites prioritize transparent
cutouts and gameplay readability; textures prioritize repeat-safe material;
UI prioritizes industrial HUD chrome; FX prioritizes short-lived impact shapes;
cover plates can be more dramatic while staying palette-locked.

Reference slots are explicit. Use style references for ink, value
blocks, lighting, and palette; silhouette references only when a role shape has
already been approved; the DOOM palette file for palette checks; and the
validated source image when editing or expanding existing art.

### Game Art Direction

Define art direction per game in the `gameArtDirection` front matter. The shared
medium sets the house look; each game then defines its camera, sprite framing,
and gameplay readability rule. Agents should use the game slug as the override
key and fall back to `shared` when a new prototype has not declared its own
direction yet.

## Colors

| Token | Hex | Use |
|-------|-----|-----|
| `primary` / `blood` | `#c1121f` | primary actions, danger, kill-state emphasis |
| `secondary` / `hellfire` | `#ff6a00` | active highlights, ember accents, focus rings |
| `tertiary` / `toxic` | `#8bdc1f` | Scourge-only bio-glow, never a general studio accent |
| `void` | `#0a0a0a` | page background, terminal background |
| `coal` | `#121214` | panels, cards, muted surfaces |
| `iron` | `#1e1e22` | raised surfaces and secondary controls |
| `gunmetal` | `#34343c` | borders, dividers, industrial chrome |
| `rust` | `#a35a33` | grime, worn metal, muted warmth |
| `bone` | `#e9e3d6` | headings and strong foreground text |
| `ash` | `#9b958a` | body text, captions, secondary metadata |

Rule: red, fire, metal, bone. Toxic-green is reserved for Scourge proof and
asset previews. Avoid neon, pastel, glossy SaaS blue, and clean sci-fi cyan.

## Typography

- **Display:** Oswald 700, uppercase. Use for brand marks, page headings, panel
  titles, HUD labels, and game-title treatments.
- **Body:** Inter 400/500/600. Use for readable marketing copy, docs, forms, and
  product UI.
- **Mono:** system monospace. Use for CLI snippets, terminal panes, logs,
  counters, IDs, build status, and asset-generation metadata.

## Layout

- Studio pages should be dense but readable: constrained content, clear gutters,
  strong section rhythm, and tool-like panels instead of soft marketing cards.
- Product and docs surfaces can use grids, but keep them industrial and direct.
  Prefer hard dividers, compact rows, and scannable labels.
- Asset previews use smooth scaling for comic-ink art and nearest-neighbor scaling
  only for legacy pixel sprites, in stable square/portrait frames.

## Elevation & Depth

Depth comes from contrast, 1px borders, inset shadows, grain, vignette, and
sparingly used ember glow. The `ember` shadow is for hot actions, active build
states, warnings, and selected sprite or game artifacts.

## Shapes

Use hard geometry. `rounded.sm` is the default; `rounded.none` is correct for
HUD chrome, terminal panes, and art frames. Avoid pills, bubbly corners,
large soft cards, and clean futuristic glass.

## Components

- **button-primary:** blood background, bone text, Oswald label, hard 2px radius.
- **button-secondary:** coal background, hellfire text, hard 2px radius.
- **card:** coal surface, bone title/text, gunmetal border, compact spacing.
- **terminal:** void background, ash mono text, hard border, no decorative glow.
- **asset-preview:** dark matte background, stable frame, no blurred drop shadow;
  pixelated rendering only for legacy pixel sprites.

## Do's and Don'ts

**Do:** use Oswald + Inter; lead with void, blood, hellfire, gunmetal, bone; keep
comic contours crisp and value shapes flat; keep studio UI utilitarian; use ember glow only
when something is active, dangerous, selected, or hot.

**Don't:** use magenta/cyan neon, pastel gradients, soft pill controls, glossy
startup styling, smooth 3D asset renders, photorealism, or cute/chibi sprites.
