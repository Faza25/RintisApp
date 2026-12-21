import { startTestDatabase } from "./test-db.mjs";
import { createServer } from "node:http";
import next from "next";

const { db } = await startTestDatabase();
await import("./migrate.mjs");
process.env.RESEND_API_KEY = "test";
process.env.EMAIL_FROM = "rintis@example.com";
for (const provider of ["GOOGLE", "GITHUB", "FACEBOOK"]) {
  process.env[provider + "_CLIENT_ID"] = provider.toLowerCase() + "-test";
  process.env[provider + "_CLIENT_SECRET"] = "test-secret";
}
const inbox = new Map();
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, options) => {
  const url = input.url ?? String(input);
  if (url === "https://github.com/login/oauth/access_token") {
    return Response.json({ access_token: "test-access", token_type: "bearer", scope: "user:email" });
  }
  if (url === "https://api.github.com/user") {
    return Response.json({ id: 1234, login: "pelajar", name: "Dina", email: null });
  }
  if (url === "https://api.github.com/user/emails") {
    return Response.json([{ email: "pelajar@example.com", primary: true, verified: true }]);
  }
  if (url !== "https://api.resend.com/emails") return originalFetch(input, options);
  const { to, text } = await new Request(input, options).json();
  const link = text.match(/http:\/\/127\.0\.0\.1:3100\/\S+/)[0];
  const token = new URL(link).pathname.split("/").at(-1);
  const { rows } = await db.query(
    'SELECT extract(epoch FROM ("expiresAt" - now())) AS seconds FROM rintis_auth.verification WHERE identifier = $1',
    ["reset-password:" + token],
  );
  inbox.set(to[0], { link, seconds: Number(rows[0].seconds) });
  return Response.json({ id: "test" });
};
const app = next({ dev: false, hostname: "127.0.0.1", port: 3100 });
await app.prepare();
const handle = app.getRequestHandler();
createServer((req, res) => {
  const url = new URL(req.url, process.env.BETTER_AUTH_URL);
  if (url.pathname === "/__test/inbox") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(inbox.get(url.searchParams.get("email")) ?? null));
    return;
  }
  return handle(req, res);
}).listen(3100, "127.0.0.1");
