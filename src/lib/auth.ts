import { APIError, createAuthMiddleware } from "better-auth/api";
import { emailOTP } from "better-auth/plugins";
import { betterAuth } from "better-auth";
import { getSessionCookie } from "better-auth/cookies";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { after } from "next/server";
import { createPool, databaseConfigured } from "./database.mjs";

async function sendEmail(email: string, subject: string, text: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, to: [email], subject, text }),
    signal: AbortSignal.timeout(10000),
  });
  if (response.ok) return;

  // Pesan mentah Resend bisa memuat alamat pribadi pemilik akun.
  const body = await response.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message : "";
  const reason = response.status === 403 && /only send testing emails to your own email/i.test(message)
    ? "test-recipient"
    : response.status === 401 || response.status === 403 || response.status === 422
      ? "configuration"
      : response.status === 429 ? "rate-limit" : "unavailable";
  console.error("Resend menolak pengiriman email", { status: response.status, reason });
  return reason;
}

function credentials(provider: string) {
  const clientId = process.env[`${provider}_CLIENT_ID`]?.trim();
  const clientSecret = process.env[`${provider}_CLIENT_SECRET`]?.trim();
  return clientId && clientSecret ? { clientId, clientSecret } : undefined;
}

function socialProviders() {
  return {
    google: credentials("GOOGLE"),
    github: credentials("GITHUB"),
    facebook: credentials("FACEBOOK"),
  };
}

function createAuth(database: ReturnType<typeof createPool>, providers: ReturnType<typeof socialProviders>) {
  return betterAuth({
    appName: "Rintis",
    database,
    socialProviders: providers,
    onAPIError: { errorURL: new URL("/login", process.env.BETTER_AUTH_URL).href },
    emailVerification: { autoSignInAfterVerification: true },
    disabledPaths: [
      "/sign-in/email-otp", "/forget-password/email-otp", "/email-otp/check-verification-otp",
      "/email-otp/request-password-reset", "/email-otp/reset-password",
      "/email-otp/request-email-change", "/email-otp/change-email",
    ],
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        const signup = ctx.path === "/sign-up/email";
        const resend = ctx.path === "/email-otp/send-verification-otp";
        if (!signup && !resend) return;
        if (typeof ctx.body?.email !== "string") return;
        const account = await ctx.context.internalAdapter.findUserByEmail(ctx.body.email.trim().toLowerCase());
        if (signup && account) {
          throw new APIError("UNPROCESSABLE_ENTITY", {
            code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL", message: "Email sudah terdaftar.",
          });
        }
        if (resend && (ctx.body.type !== "email-verification" || !account || account.user.emailVerified)) {
          throw new APIError("BAD_REQUEST", { message: "Permintaan kode tidak valid." });
        }
      }),
    },
    plugins: [emailOTP({
      disableSignUp: true,
      sendVerificationOnSignUp: true,
      expiresIn: 600,
      allowedAttempts: 3,
      storeOTP: "hashed",
      async sendVerificationOTP({ email, otp }, ctx) {
        try {
          const failure = await sendEmail(email, "Kode verifikasi email Rintis",
            `Kode verifikasi Rintis kamu adalah ${otp}. Kode berlaku 10 menit. Jangan bagikan kode ini kepada siapa pun. Jika kamu tidak mendaftar, abaikan email ini.`);
          // Better Auth menangkap kegagalan pengiriman dan tetap mengembalikan sukses.
          if (failure) ctx?.setHeader("x-rintis-otp-failed", failure);
        } catch {
          console.error("Layanan email verifikasi tidak dapat dihubungi.");
          ctx?.setHeader("x-rintis-otp-failed", "unavailable");
        }
      },
    })],
    emailAndPassword: {
      requireEmailVerification: true,
      enabled: true,
      minPasswordLength: 8,
      revokeSessionsOnPasswordReset: true,
      resetPasswordTokenExpiresIn: 1800,
      async sendResetPassword({ user, token }) {
        const link = new URL(`/api/auth/reset-password/${token}`, process.env.BETTER_AUTH_URL);
        link.searchParams.set("callbackURL", "/reset-password");
        // Jangan ungkap keberadaan akun lewat waktu respons atau kegagalan pengiriman.
        after(async () => {
          try {
            await sendEmail(user.email,
              "Atur ulang kata sandi Rintis",
              `Buka tautan ini dalam 30 menit untuk membuat kata sandi baru di Rintis:\n\n${link}\n\nJika kamu tidak meminta perubahan ini, abaikan email ini.`,
            );
          } catch {
            console.error("Layanan email pemulihan tidak dapat dihubungi.");
          }
        });
      },
    },
  });
}

// Bagikan pool antar modul, tetapi muat ulang konfigurasi Better Auth saat kode berubah.
const state = globalThis as typeof globalThis & {
  rintisPool?: { key: string; pool: ReturnType<typeof createPool> };
};
let session: { key: string; auth: ReturnType<typeof createAuth> } | undefined;

export function getAuth() {
  if (!databaseConfigured() || !process.env.BETTER_AUTH_SECRET || !process.env.BETTER_AUTH_URL) {
    return null;
  }
  const poolKey = createHash("sha256").update(process.env.DATABASE_URL!).digest("hex");
  if (state.rintisPool?.key !== poolKey) {
    state.rintisPool = { key: poolKey, pool: createPool() };
  }
  const providers = socialProviders();
  const key = createHash("sha256")
    .update(JSON.stringify([poolKey, process.env.BETTER_AUTH_URL, process.env.BETTER_AUTH_SECRET, providers]))
    .digest("hex");
  if (session?.key !== key) {
    session = { key, auth: createAuth(state.rintisPool.pool, providers) };
  }
  return session.auth;
}

export async function currentSession() {
  const requestHeaders = await headers();
  if (!getSessionCookie(requestHeaders)) return null;
  return getAuth()?.api.getSession({ headers: requestHeaders });
}
