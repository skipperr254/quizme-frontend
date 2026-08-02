# Supabase

This project's Supabase schema is managed live via the Supabase MCP tools
(`apply_migration`, etc.) against the linked project — there is no local
Supabase CLI/docker stack for this repo. This folder is the **source-control
record** of that history, kept in sync by convention:

1. Write and apply the migration via `mcp__supabase__apply_migration` first.
2. Confirm the applied name/timestamp with `mcp__supabase__list_migrations`.
3. Mirror the exact SQL into `supabase/migrations/<timestamp>_<name>.sql`
   here, using the timestamp Supabase recorded.

Filenames follow the standard Supabase CLI convention:
`<YYYYMMDDHHMMSS>_<snake_case_description>.sql`. One migration per schema
change, forward-only (no down-migrations).

After a migration lands, regenerate `src/lib/database.types.ts` via
`mcp__supabase__generate_typescript_types` and commit the result alongside
the migration.

## Status

Both migrations here are applied to the live project and `src/lib/database.types.ts`
reflects the current schema. `restrict_profile_trigger_functions` followed
`create_profiles_table` to close a `get_advisors` finding: Postgres grants
`EXECUTE` on new functions to `PUBLIC` by default, which exposed
`handle_new_user`/`set_updated_at` as callable REST RPC endpoints even
though they're only meant to run from triggers.
