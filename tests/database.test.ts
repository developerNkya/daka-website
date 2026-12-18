import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { PGlite } from '@electric-sql/pglite'

test('Postgres enforces career visibility, administrator roles and enquiry throttling', async () => {
  const database = await PGlite.create()
  try {
    await database.exec(`
      create role anon;
      create role authenticated;
      create role service_role bypassrls;
      create schema auth;
      create table auth.users (id uuid primary key, email text unique);
      create function auth.uid() returns uuid language sql stable as
        'select nullif(current_setting(''request.jwt.claim.sub'', true), '''')::uuid';
      grant usage on schema auth to anon, authenticated;
    `)
    const migration = new URL('../supabase/migrations/20261218000100_daka_world.sql', import.meta.url)
    const tests = new URL('../supabase/tests/policies.sql', import.meta.url)
    await database.exec(await readFile(migration, 'utf8'))
    await database.exec(await readFile(tests, 'utf8'))
  } finally {
    await database.close()
  }
})
