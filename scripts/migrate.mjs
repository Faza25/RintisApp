import { readFile, readdir } from "node:fs/promises";
import { createPool } from "../src/lib/database.mjs";

if (!process.env.DATABASE_URL) throw new Error("Isi DATABASE_URL di .env.local.");
const pool = createPool();
try {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("CREATE SCHEMA IF NOT EXISTS rintis_auth");
    await client.query("REVOKE ALL ON SCHEMA rintis_auth FROM PUBLIC");
    await client.query("CREATE TABLE IF NOT EXISTS rintis_auth.migrations (name text PRIMARY KEY)");
    await client.query("LOCK TABLE rintis_auth.migrations IN EXCLUSIVE MODE");
    const dir = new URL("../db/migrations/", import.meta.url);
    for (const name of (await readdir(dir)).sort()) {
      if (!name.endsWith(".sql")) continue;
      const applied = await client.query("SELECT 1 FROM rintis_auth.migrations WHERE name = $1", [name]);
      if (applied.rowCount) continue;
      await client.query(await readFile(new URL(name, dir), "utf8"));
      await client.query("INSERT INTO rintis_auth.migrations VALUES ($1)", [name]);
    }
    await client.query("COMMIT");
    console.log("Skema rintis_auth siap.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
} finally {
  await pool.end();
}
