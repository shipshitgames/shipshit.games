# Ship Shit Games — Agent-first studio architecture

Direction updated 2026-12-17

We build downloadable games and iOS apps in public. Deadrot is our first
franchise and a test of the production tools. Each release gives people a
build to install, a story to watch and a workflow they can reuse.

The planned builder entry point is a hosted Game Studio MCP endpoint at
`https://mcp.shipshit.games/mcp`. Keep it marked **Coming soon** until an
external agent can authenticate, complete a job and retrieve the result.
Connecting requires no npm package, CLI, desktop app or asset dashboard.

## Platform vs. Universe

| Repo | Owns | Does not own |
| --- | --- | --- |
| `shipshitgames` | SaaS/dashboard, CLI, desktop cockpit, assetgen, provider adapters, model/audio/image pipelines, reusable engine/runtime packages, templates, docs, courses, game-testing tools | Deadrot shipped games, Deadrot canon, Deadrot runtime asset history |
| `../deadrotcom` | Deadrot hub, lore/canon, shipped games, runtime packages, `packages/assets`, generated outputs, preserved source/history assets | Reusable generation tooling, provider/keychain integrations, SaaS tooling, Studio Pass/tools commerce |

Do not move Deadrot runtime assets or games into this repo unless explicitly
requested. Do not move reusable asset generation tooling into `deadrotcom`.
Tools live here; shipped outputs live downstream.

## Product Surfaces

- `apps/web` leads with build videos and separates mobile games from iOS apps.
  Show only confirmed titles and verified install links. Existing browser
  projects remain historical material outside the release lineup.
- The planned MCP server translates agent calls to studio API jobs.
  `apps/api` owns execution, storage, billing and entitlement checks.
  Keep provider credentials server-side. Return scoped results and provenance.
- `apps/app` handles account access, usage, billing and optional human review.
  Existing Asset Lab screens are optional.
- `apps/cli` remains available for local work and CI. Maintain existing
  `apps/desktop` integrations where local access is needed. Pause expansion
  of the standalone editor.
- `apps/docs` documents working commands and, at launch, connection and authentication.

## Core Packages

- `packages/assetgen` is the generation product core and CLI. It owns the
  provider adapters, prompt/reference pipeline, sprite/audio/model
  post-processing, manifests, provenance, legal reports, asset indexing, atlas
  generation, and CI gates.
- `packages/engine` is the canonical org-level Three.js runtime package:
  reusable game/context/systems spine, camera/input seams, net seams, asset
  manifest schema, physics helpers, and future reusable runtime primitives.
- `packages/tester` is the browser game QA harness: drive a game, verify the
  canvas, collect screenshots, and produce agent-readable reports.
- `packages/ressources` is the learning and rules layer: source manifests,
  transcripts, distillation, and derivative skill/app/tool candidates.
- `packages/shared` holds cross-surface registries and pure utilities.
- `packages/ui` is the published React UI package for studio and game shells.

## Deadrot Consumption

Deadrot consumes the platform in two ways:

1. **Generated assets.** Studio tools read from and write to
   `../deadrotcom/packages/assets`. Deadrot games import the resulting runtime
   assets through `@shipshitgames/assets` and resolve by manifest/catalog id.
2. **Reusable runtime packages.** Deadrot games consume `@shipshitgames/engine`
   from this repo through published package releases, or through an explicit
   temporary `bun link` bridge while testing unpublished engine work.

Generated outputs may be written into `deadrotcom`; the generator code that
created them stays in `shipshitgames`.

## Build Loop

The studio loop is:

```txt
select IP/game
  -> gather prompt/reference/canon
  -> generate draft asset
  -> preserve source + provenance
  -> optimize/export
  -> register in manifest/catalog
  -> preview in Studio
  -> launch game gym
  -> validate in Deadrot
  -> promote or reject
```

Deadrot is the first registered IP/game universe. The platform must be built so
the second universe is not a rewrite: new IPs should get the same project
registry, asset pipeline, engine contracts, game templates, and validation
workflow.

## Product direction

Prioritize repeatable asset preparation, manifest validation and playtest
evidence. The agent can inspect errors, repair a build and rerun checks.
Keep the existing browser harness for compatible projects. Require separate
device evidence for native installs and touch input.

The following commercial terms describe prior offers. The 2027 distribution
decision does not change existing entitlements or set MCP pricing.

## Pricing Model (locked 2026-07-10)

Two audiences, two motions. Decision record: shipshit.games#330.

- **Games are cheap one-time indie purchases on the franchise property.**
  deadrot.com sells the Deadrot Collection (≤ $5–10 one-time, $4.99 at launch)
  through its own Clerk + Stripe. shipshit.games still lists and links games;
  it never sells or gates them directly.
- **shipshit.games sells ONE subscription** (Studio Pass) to the dev/learner
  audience, bundling:
  1. **SaaS access** — hosted labs and generation with **included monthly
     credits** (atomic ledger, shipshit.games#317).
  2. **Skool community** — fulfilled by invite automation; Skool native
     payments stay off (shipshit.games#292).
  3. **deadrot.com all-games access** — the games are the proof-of-concept, so
     the subscription includes them. This revises the earlier
     "tools/courses-only" scoping of Studio Pass: the one-way, verified-email
     entitlement bridge in `deadrotcom/apps/web/lib/shipshit-entitlement*.ts`
     is KEPT and first-class (revocable grant derived from live Stripe state;
     real purchases stay permanent). Still no identity bridge: two Clerks,
     never synced.
- **Credits beyond the included allowance**: one-time **credit packs**, and
  **BYOK with a platform markup** — user keys run the compute, the pipeline
  still burns a reduced platform fee through the same ledger
  (shipshit.games#331).
- **Launch pricing is $49/mo list with the founder price applied
  automatically.** Stripe Checkout applies the `STUDIOFOUNDER20` coupon
  ($20/mo off, duration forever), so the pricing page shows ~~$49~~ **$29/mo**
  and every launch subscriber pays $29/mo without entering a code. Existing
  $29/mo subscribers require no migration, and founder seats keep that price
  when the list price rises as packaged courses ship. The locked decision is
  recorded in shipshit.games#330; live Stripe provisioning remains tracked in
  shipshit.games#291.

One-time lifetime packs (the pre-D4 "All Access" model) are retired as the
primary motion; a lifetime tier may return later as a bundle experiment
(shipshit.games#298).

## Operating Rules

- Ship Shit Games owns tooling; Deadrot owns runtime outputs.
- Asset generation starts here, even when the output path is in `deadrotcom`.
- Game code consumes assets by manifest/catalog id, not by ad hoc provider output
  paths.
- Provider-specific features are adapters, never the product architecture.
- Open/self-hosted models are welcome when they pass runtime, license, cost, and
  quality gates. Meshy/Tripo-style APIs remain useful external lanes, not the
  center of the product.
- Every generated asset must carry provenance, license state, and enough
  metadata to reproduce, audit, reject, or promote it later.

See also:

- [`docs/ship-games-studio-roadmap.md`](docs/ship-games-studio-roadmap.md)
- [`docs/asset-generation-roadmap.md`](docs/asset-generation-roadmap.md)
- [`docs/deadrot-dogfood-loop.md`](docs/deadrot-dogfood-loop.md)
- [`packages/engine/CANONICAL-ENGINE.md`](packages/engine/CANONICAL-ENGINE.md)
