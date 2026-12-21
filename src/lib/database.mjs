import { Pool } from "pg";

export function databaseConfigured() {
  const value = process.env.DATABASE_URL;
  if (!value || !URL.canParse(value)) return false;
  const url = new URL(value);
  return ["postgres:", "postgresql:"].includes(url.protocol) && !!url.hostname;
}

export function createPool() {
  if (!databaseConfigured()) {
    throw new Error("DATABASE_URL harus berupa URI PostgreSQL dari menu Connect Supabase.");
  }
  const url = new URL(process.env.DATABASE_URL);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (!local) url.searchParams.set("sslmode", "verify-full");
  if (/\.supabase\.(com|co)$/.test(url.hostname) && !url.searchParams.has("sslrootcert")) {
    url.searchParams.set("sslrootcert", "db/supabase-ca.crt");
  }
  const pool = new Pool({
    connectionString: url.href,
    max: local ? 1 : 5,
    connectionTimeoutMillis: 10000,
    onConnect: async client => {
      await client.query("SET search_path TO rintis_auth");
    },
  });
  pool.on("error", error => console.error("Koneksi database terputus", error.code));
  return pool;
}
