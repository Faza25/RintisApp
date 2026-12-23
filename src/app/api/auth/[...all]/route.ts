import { getAuth } from "@/lib/auth";

async function handle(request: Request) {
  const auth = getAuth();
  const path = new URL(request.url).pathname.replace(/\/+$/, "");
  const needsEmail = ["/request-password-reset", "/sign-up/email", "/email-otp/send-verification-otp"]
    .some((suffix) => path.endsWith(suffix));
  if (!auth || (needsEmail && (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM))) {
    return Response.json({ message: "Layanan akun belum dikonfigurasi." }, { status: 503 });
  }
  const response = await auth.handler(request);
  const reason = response.headers.get("x-rintis-otp-failed");
  if (reason) {
    const message = reason === "test-recipient"
      ? "Pengiriman masih dalam mode uji. Hanya email pemilik akun Resend yang bisa menerima kode. Hubungi pengelola Rintis untuk mengaktifkan pengiriman ke alamat lain."
      : reason === "configuration"
        ? "Layanan email belum siap. Hubungi pengelola Rintis untuk memeriksa konfigurasi pengirim."
        : reason === "rate-limit"
          ? "Batas pengiriman email tercapai. Coba lagi nanti."
          : "Kode gagal dikirim. Coba kirim ulang.";
    return Response.json({ code: "OTP_DELIVERY_FAILED", message }, { status: 502 });
  }
  return response;
}

export { handle as GET, handle as POST };
