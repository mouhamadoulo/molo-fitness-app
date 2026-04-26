import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

export type DbSchema = typeof schema;
export type Database = ReturnType<typeof drizzle<DbSchema>>;

let cached: { db: Database; sql: postgres.Sql } | undefined;

/**
 * Returns a cached singleton drizzle client. Reads `DATABASE_URL` lazily so
 * Next.js build steps don't crash when the env var is absent at compile time.
 */
export function getDb(): Database {
  if (cached) return cached.db;

  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      '[@molo/database] DATABASE_URL is not set — provision Neon Postgres and add it to your env.',
    );
  }

  const sql = postgres(url, {
    max: 10,
    idle_timeout: 20,
    prepare: false,
  });
  const db = drizzle(sql, { schema });

  cached = { db, sql };
  return db;
}

/** Closes the underlying postgres connection. Mostly useful in scripts/tests. */
export async function closeDb(): Promise<void> {
  if (!cached) return;
  await cached.sql.end({ timeout: 5 });
  cached = undefined;
}
