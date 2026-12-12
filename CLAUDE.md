# CLAUDE.md

Guidance for Claude Code (claude.ai/code) working in this repository. It describes the project that exists — if something is not here, it was not built, and adding it is a decision to raise rather than a gap to fill.

## How to work here

- **Run things yourself.** Use `npm run dev:local`, `npm run lint` and `npm run build` rather than printing a command and waiting. The person asking may not be a developer.
- **Report in plain language.** Say what changed and which file it is in. Keep the internals for when they are asked for, or when they are the answer.
- **Say so before you push to `main`.**
- **Ask before adding a dependency, a service or a new pattern.** This project was deliberately built with only what was asked for.

## Commands

```bash
npm run dev              # start the site (loads .env.local)
npm run lint
npm run build            # what Vercel runs; catches errors before a push
```

## Architecture

### The app root

`app/page.tsx` is the marketing landing page. It is public and must keep rendering without a session.

### Access control

There is no sign-in in this project. Every route under `app/` is public — do not write code that reads a session, and do not add an auth check that has nothing to check.

### UI

shadcn/ui, "new-york" style, neutral base, Tailwind CSS v4, Lucide icons. Add components with `npx shadcn@latest add <component>`; primitives live in `components/ui/`.

## Conventions

- `@/*` maps to the project root.
- One component per file. Keep them small enough to move.
- Style with the CSS variable tokens (`bg-background`, `bg-card`, `border-border`, …) — never a raw hex value.
- Prefer an existing shadcn primitive over a hand-rolled one.
- Commit messages are the changelog. Write one readable sentence saying what changed — `add the CSV export button`, not `wip` — and start it with `add`, `fix` or `remove` so it files itself. `CHANGELOG.md` is generated: never edit it below its AUTO marker.

## Task tracking

This project has **no Linear team**. A Linear connector may still be available through your claude.ai account — do not use it to create or move issues for this project on your own.

If you are asked to file an issue in Linear, ask which team it belongs to first. Never pick one yourself — not the first team listed, and not your default team. Once the developer names it, offer to save it in `.claude/linear.json` as `{ "team": "<name>" }` so the next session doesn't have to ask.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
