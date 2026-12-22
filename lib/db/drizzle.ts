import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Postgres connection for the card-payment route.
 *
 * Connecting lazily matters: `next build` imports every route module to
 * collect page data, so throwing at module scope failed the whole build on
 * any environment without a Postgres URL (the rest of the app runs on
 * MongoDB). The error now surfaces on first query instead, where it is
 * actionable, and the build no longer depends on this optional service.
 */
function resolveDbUrl(): string {
  const dbUrl =
    process.env.NEON_DATABASE_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL;
  if (!dbUrl) {
    throw new Error(
      'No database URL environment variable is set (NEON_DATABASE_URL, POSTGRES_URL or DATABASE_URL)'
    );
  }
  return dbUrl;
}

let clientInstance: ReturnType<typeof postgres> | null = null;
let dbInstance: PostgresJsDatabase<typeof schema> | null = null;

export function getClient(): ReturnType<typeof postgres> {
  if (!clientInstance) {
    clientInstance = postgres(resolveDbUrl(), { ssl: 'require' });
  }
  return clientInstance;
}

export function getDb(): PostgresJsDatabase<typeof schema> {
  if (!dbInstance) {
    dbInstance = drizzle(getClient(), { schema });
  }
  return dbInstance;
}

/**
 * Proxy preserving the original `db.insert(...)` call style, so callers did
 * not need to change, while deferring the connection to first property access.
 */
export const db = new Proxy({} as PostgresJsDatabase<typeof schema>, {
  get(_target, prop, receiver) {
    return Reflect.get(getDb(), prop, receiver);
  },
});
