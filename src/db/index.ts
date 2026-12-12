import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { PGlite } from "@electric-sql/pglite";
import { Pool } from "pg";
import { sql } from "drizzle-orm";
import { DDL } from "@/db/ddl";

/**
 * The app runs in two modes:
 *  - DATABASE_URL present  → persistent PostgreSQL (local dev / production DB)
 *  - DATABASE_URL missing  → in-process PGlite (WASM Postgres, in-memory).
 *    The schema is provisioned and seeded automatically, so the demo deploys
 *    with zero infrastructure. Data lives for the lifetime of the instance.
 */
type AppDb = ReturnType<typeof drizzlePg>;
type DbBundle = { db: AppDb; kind: "postgres" | "pglite"; ready: Promise<void> };

const connectionString = process.env.DATABASE_URL?.trim();

const globalForDb = globalThis as typeof globalThis & {
  __medjobsDb?: DbBundle;
  __medjobsPool?: Pool;
  __medjobsPglite?: PGlite;
};

async function provision(bundle: Pick<DbBundle, "db" | "kind">): Promise<void> {
  if (bundle.kind === "pglite") {
    for (const statement of DDL) {
      await bundle.db.execute(sql.raw(statement));
    }
  }
}

function createBundle(): DbBundle {
  if (connectionString) {
    const pool = globalForDb.__medjobsPool ?? new Pool({ connectionString, max: 5 });
    if (process.env.NODE_ENV !== "production") globalForDb.__medjobsPool = pool;
    return { db: drizzlePg(pool) as unknown as AppDb, kind: "postgres", ready: Promise.resolve() };
  }

  const client = globalForDb.__medjobsPglite ?? new PGlite();
  globalForDb.__medjobsPglite = client;
  const db = drizzlePglite(client) as unknown as AppDb;
  const bundle: DbBundle = { db, kind: "pglite", ready: Promise.resolve() };
  bundle.ready = provision(bundle).catch((error) => {
    console.error("[medjobs] failed to provision in-memory database", error);
  });
  return bundle;
}

const bundle = globalForDb.__medjobsDb ?? createBundle();
if (process.env.NODE_ENV !== "production") globalForDb.__medjobsDb = bundle;

export const db = bundle.db;
export const dbKind = bundle.kind;
export const isUsingInMemoryDatabase = bundle.kind === "pglite";

/** Await schema provisioning before the first query (no-op for real PostgreSQL). */
export async function ensureDatabase(): Promise<void> {
  await bundle.ready;
}
