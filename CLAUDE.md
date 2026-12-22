# Claude Instructions

Read `AGENTS.md` first. This file exists so Claude Code uses the same project
rules as Codex, Cursor, and other agents.

At the start of every session, inspect `.agents/` and read the active project
memory and rules before doing task work:

- `.agents/memory/MEMORY.md`
- `.agents/memory/captured-rules.md`
- `.agents/memory/repo-boundary.md`

Read the relevant `.agents/skills/*/SKILL.md` file before using a local skill.
Read the latest relevant `.agents/SESSIONS/*.md` entry when resuming or
debugging prior work.

Durable project memory lives in `.agents/memory/`. Keep repo-boundary facts
there, especially `.agents/memory/repo-boundary.md`.

Update this file only when Claude-specific bootstrapping changes.

Model routing follows the agent's global configuration.
