import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { AuthLayout } from "./auth-layout";

const limit = "Terlalu banyak percobaan. Tunggu satu menit lalu coba lagi.";

export async function sendCode(email: string) {
  try {
    const { error } = await authClient.emailOtp.sendVerificationOtp({ email, type: "email-verification" });
    if (!error) return "";
    if (error.code === "OTP_DELIVERY_FAILED" && error.message) return error.message;
    if (error.status === 429) return limit;
  } catch {
    return "Periksa koneksi internetmu lalu kirim ulang kode.";
  }
  return "Kode gagal dikirim. Coba kirim ulang.";
}

export default function VerificationForm({ email, error }: { email: string; error: string }) {
  const [pending, setPending] = useState<"verify" | "send" | null>(null);
  const [failure, setFailure] = useState(error);
  const [notice, setNotice] = useState("");
  const [otp, setOtp] = useState("");

  async function resend() {
    if (pending) return;
    setPending("send");
    setNotice("");
    setFailure("");
    const problem = await sendCode(email);
    if (problem) setFailure(problem);
    else {
      setOtp("");
      setNotice("Kode baru sudah dikirim. Gunakan kode terbaru.");
    }
    setPending(null);
  }

  async function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setNotice("");
    if (!/^\d{6}$/.test(otp)) {
      setFailure("Masukkan enam angka dari emailmu.");
      return;
    }
    setPending("verify");
    setFailure("");
    try {
      const { error } = await authClient.emailOtp.verifyEmail({ email, otp });
      if (!error) {
        window.location.replace("/minat");
        return;
      }
      if (error.status === 429) setFailure(limit);
      else if (error.code === "TOO_MANY_ATTEMPTS") setFailure("Batas percobaan tercapai. Minta kode baru.");
      else if (error.status >= 500) setFailure("Verifikasi gagal. Coba lagi nanti.");
      else setFailure("Kode salah atau sudah kedaluwarsa. Periksa kode terbaru atau kirim ulang.");
    } catch {
      setFailure("Periksa koneksi internetmu lalu coba lagi.");
    }
    setPending(null);
  }

  return (
    <AuthLayout register title="Verifikasi email" description="Satu langkah lagi untuk mengaktifkan akun Rintis.">
      <form onSubmit={verify} method="post" className="grid gap-5">
        <p className="text-center text-[#435574]">
          Periksa kotak masuk atau folder spam di <strong className="break-all">{email}</strong>.
        </p>
        <div>
          <label htmlFor="otp" className="block mb-2 font-semibold">Kode verifikasi</label>
          <input id="otp" autoFocus inputMode="numeric" autoComplete="one-time-code"
            className="text-center text-xl tracking-[0.4em] font-semibold tabular-nums"
            aria-describedby="otp-hint" readOnly={!!pending} value={otp}
            onChange={(event) => {
              setOtp(event.target.value.replace(/\s/g, ""));
              setFailure("");
            }} />
          <p id="otp-hint" className="mt-2 text-sm text-[#435574]">Kode 6 angka berlaku selama 10 menit.</p>
        </div>
        {failure && <p role="alert" className="text-sm text-[#b42318]">{failure}</p>}
        {notice && <p role="status" className="text-sm">{notice}</p>}
        <button type="submit" disabled={!!pending} className="font-semibold disabled:opacity-70">
          {pending === "verify" ? "Memeriksa kode…" : "Verifikasi dan masuk"}
        </button>
        <button type="button" onClick={resend} disabled={!!pending} className="social-button font-semibold">
          {pending === "send" ? "Mengirim…" : "Kirim ulang kode"}
        </button>
        <a href="/login" className="text-center text-sm">Kembali ke halaman masuk</a>
      </form>
    </AuthLayout>
  );
}
