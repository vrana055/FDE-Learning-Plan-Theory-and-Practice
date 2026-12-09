# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A personal learning workspace for a 12-month Forward Deployed Engineer (FDE) plan, "Theory + Practice". It is not a software project. Content is Markdown notes plus practice builds. Each build may have its own tooling inside its week folder.

## Key files

- `FDE Learning Plan Theory and Practice.md`: the source of truth. Six 2-month phases, each with Theory, Practice and a Gate. Roughly 10 hrs/week: 3 theory, 5 practice, 1 explain, 1 review.
- `PROGRESS.md`: the resume tracker. It has a "Resume here" block (current phase and week, next step, last-updated date), per-phase checklists, and a session log table.
- `Week-NN/` folders (e.g. `Week-01/`): one per week. Each holds a `README.md` (week plan, build, end-of-week check, notes), numbered topic notes (`01-*.md`, `02-*.md`), and the week's build code. Create a folder when the week starts, not before.

## Workflow conventions

- When the user says "Week N" or "resume", read `PROGRESS.md` first, then the matching phase in the plan.
- After finishing a step, update `PROGRESS.md`: tick checklist items, update "Resume here", and append a session log row.
- Save explanations given in chat as notes in the week's folder, following the `Week-01/` layout.
- Each week covers a slice of the phase's Theory and Practice lists. Pick the slice with the user at the start of the week and record it in the week's README.
- Weekly rhythm from the plan: theory notes end with a 5-line summary in the user's own words; the Explain hour is a recorded out-loud explanation for a non-technical customer (note where the recording is); the Review hour logs what broke, what to change, open questions.
- Phase Gates are pass/fail. Do not tick a Gate in `PROGRESS.md` until its condition is actually met.
- Explanations for the user follow a pattern: concept, concrete examples, comparison table, quick self-test with collapsed answers.
- Language: builds are Node.js with TypeScript (Fastify, zod, vitest) unless the user says otherwise. Interview-prep coding in Phase 6 is Python, per the plan.
- Commit code every practice session (the plan's rule). Do not commit unless the user asks.
- The plan's book and doc references were not verified for current editions or links. Check before citing.
