import { db, dbKind } from "@/db";
import { ensureSeeded } from "@/db/seed";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeeded();
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, database: dbKind === "postgres" ? "postgresql" : "in-memory (demo)" });
  } catch (error) {
    console.error("[medjobs] healthcheck failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
