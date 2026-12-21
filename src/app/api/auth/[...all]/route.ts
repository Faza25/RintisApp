import { getAuth } from "@/lib/auth";

function handle(request: Request) {
  const auth = getAuth();
  const needsEmail = new URL(request.url).pathname.replace(/\/+$/, "").endsWith("/request-password-reset");
  if (!auth || (needsEmail && (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM))) {
    return Response.json({ message: "Layanan akun belum dikonfigurasi." }, { status: 503 });
  }
  return auth.handler(request);
}

export { handle as GET, handle as POST };
