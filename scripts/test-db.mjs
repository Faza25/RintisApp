import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { randomBytes } from "node:crypto";

export async function startTestDatabase() {
  const db = await PGlite.create();
  const socket = new PGLiteSocketServer({ db, host: "127.0.0.1", port: 0 });
  await socket.start();
  process.env.DATABASE_URL = `postgresql://postgres@127.0.0.1:${socket.getServerConn().split(":").at(-1)}/postgres`;
  process.env.BETTER_AUTH_SECRET = randomBytes(32).toString("hex");
  process.env.BETTER_AUTH_URL = "http://127.0.0.1:3100";
  async function stop() {
    await socket.stop();
    await db.close();
  }
  return { db, stop };
}
