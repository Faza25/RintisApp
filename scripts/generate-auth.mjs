import { getMigrations } from "better-auth/db/migration";
import { startTestDatabase } from "./test-db.mjs";
import { createPool } from "../src/lib/database.mjs";
import { writeFile } from "node:fs/promises";

const { stop } = await startTestDatabase();
const pool = createPool();
try {
  await pool.query("CREATE SCHEMA rintis_auth");
  const plan = await getMigrations({ database: pool, emailAndPassword: { enabled: true } });
  const sql = await plan.compileMigrations();
  await writeFile("db/migrations/001-auth.sql", sql + "\n", { flag: "wx" });
} finally {
  await pool.end();
  await stop();
}
