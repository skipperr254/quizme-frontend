# QuizMe Frontend

React SPA for QuizMe. Independent repo — see [../CLAUDE.md](../CLAUDE.md) for
the cross-repo ground rules that also apply here.

## Stack

- React 19 + Vite + TypeScript, react-router-dom v7 (data router)
- Tailwind CSS v4 — CSS-first config in `src/index.css` via `@theme inline`,
  no `tailwind.config.js`
- shadcn/ui — registry-based v4 CLI (`components.json` uses
  `"style": "base-nova"`, not the old `new-york`/`default` styles). Generate
  components via the CLI, don't hand-roll primitives shadcn already provides.
- react-hook-form + zod for forms/validation
- Supabase (`@supabase/supabase-js`) for auth + Postgres + RLS

**Check before assuming**: this stack ships breaking changes often, and
several conventions here (Tailwind v4's CSS-first setup, shadcn's registry
model, Supabase's key naming, React 19 patterns) are newer than a lot of
trained knowledge. If something about how one of these normally works seems
off from what you'd expect, verify against current docs or the Supabase MCP
tools before "fixing" it back to the familiar way.

## Architecture

Feature-based structure under `src/features/<feature>/`:

- `api/` — Supabase calls + data shaping. No JSX, no React imports beyond
  types. Throws on Supabase errors; callers decide how to surface them.
- `components/` — presentational + feature-specific UI.
- `context/` + hooks — state that needs to live above a single component.
- `guards/` — route-level auth gates (`ProtectedRoute`, `PublicOnlyRoute`).
- `pages/` — route entry components, composed from the above.
- `types.ts` — feature-local types.

Shared code:

- `src/components/ui/` — shadcn-generated primitives (regenerate via CLI;
  don't manually extend with business logic — wrap them in `components/` or
  a feature folder instead).
- `src/components/layout/` — app chrome shared across routes.
- `src/lib/` — `supabase.ts` (client), `database.types.ts` (generated, never
  hand-edit — regenerate via MCP), `utils.ts`.

Keep files and components small; one responsibility each. Don't add
abstractions (generic hooks, wrapper factories, config layers) before a
second real use case demands them.

**File naming**: files are kebab-case (`sign-in-form.tsx`), matching
shadcn's own generated filenames — not a Next.js holdover. Exports stay
normal PascalCase/camelCase (`SignInForm`, `useAuth`).

**Env vars**: a new `VITE_*` var goes in both `.env.example` and the
`ImportMetaEnv` interface in `src/vite-env.d.ts` together — one without the
other silently breaks type-checking or local setup.

**Data fetching**: server state beyond auth goes through TanStack Query —
write query/mutation hooks in a feature's `api/` (e.g.
`features/quizzes/api/use-quizzes.ts`), don't fetch inline in components.
Auth session state stays in Context (`AuthProvider`) since it's a
subscription (`onAuthStateChange`), not a fetch — that's the one exception.

**Testing**: Vitest + React Testing Library. Co-locate as `*.test.ts(x)`
next to the file under test. Run via `npm run test`.

## Code style

Formatting (semicolons, quotes, spacing) is owned by Prettier
(`npm run format` / `npm run format:check`), not documented here — if it's
enforced by the tool, it doesn't need a sentence in this file.

- No comments explaining _what_ code does — names should do that. Comments
  are for non-obvious _why_ (see the recovery-link routing comment in
  `router.tsx`, or the RLS rationale in `supabase/README.md`, for the bar).

## Supabase

- Schema changes go through Supabase MCP tools first (`apply_migration`),
  then get mirrored into `supabase/migrations/` for source control — full
  protocol is in [supabase/README.md](supabase/README.md); don't duplicate
  it here, just follow it.
- New tables need RLS enabled with explicit policies — don't rely on
  default-deny alone as documentation of intent.
- `security definer` functions must set `search_path = ''` and have
  `EXECUTE` revoked from `public`/`anon`/`authenticated` unless they're
  meant to be called directly as RPC — see the
  `restrict_profile_trigger_functions` migration for why this matters.
- Supabase is deprecating the old `anon`/`service_role` key names in favor
  of `publishable`/`secret` keys. This project already uses
  `VITE_SUPABASE_PUBLISHABLE_KEY` — don't reintroduce `anon`-key naming or
  patterns out of habit.
- `.mcp.json` holds a live MCP bearer token — it's gitignored, keep it that
  way; never commit it or paste it into application code.

## Commands

- `npm run dev` — dev server
- `npm run build` — typecheck (`tsc -b`) + production build
- `npm run lint` — ESLint
- `npm run format` / `npm run format:check` — Prettier, write or verify-only
- `npm run test` / `npm run test:watch` — Vitest, single run or watch mode
- `npm run preview` — preview a production build

After code changes: run lint, format:check, test, and build — same checks
CI runs — before calling the work done.

## Keeping this file useful

Update this doc as conventions solidify or change — it should reflect how
the project actually works, not how it was scaffolded. Keep it under ~200
lines; if it outgrows that, move detail into `.claude/` rule files scoped to
specific areas (e.g. forms, Supabase) rather than letting this one bloat.
