"use client";

import { useState, type FormEvent } from "react";
import { authClient, isEmailError } from "@/lib/auth-client";
import { AuthLayout } from "./auth-layout";
import VerificationForm, { sendCode } from "./verification-form";
import Link from "next/link";

export default function AuthForm({ register, children }: { register: boolean; children: React.ReactNode }) {
  const [verification, setVerification] = useState<{ email: string; error: string } | null>(null);
  if (verification) return <VerificationForm {...verification} />;
  return (
    <AuthLayout register={register}
      title={register ? "Daftar" : "Masuk"}
      description={register ? "Mulai langkah pertamamu sekarang." : "Masuk ke akunmu untuk melanjutkan progres proyek."}
    >
      <Credentials register={register} verify={setVerification} />
      {children}
    </AuthLayout>
  );
}

function Credentials({ register, verify }: {
  register: boolean;
  verify: (state: { email: string; error: string }) => void;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState("");

  async function validate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setFailure("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const issues: Record<string, string> = {};
    if (register && !String(data.get("nickname")).trim()) {
      issues.nickname = "Masukkan nama panggilanmu.";
    }
    const email = form.elements.namedItem("email") as HTMLInputElement;
    if (!email.validity.valid || !email.value.split("@")[1]?.includes(".")) {
      issues.email = "Masukkan alamat email yang valid.";
    }
    const password = String(data.get("password"));
    if (!password.trim()) {
      issues.password = "Masukkan kata sandi.";
    } else if (register && password.length < 8) {
      issues.password = "Gunakan minimal 8 karakter.";
    }
    const first = Object.keys(issues)[0];
    setErrors(issues);
    if (first) {
      form.querySelector<HTMLInputElement>(`#${first}`)?.focus();
      return;
    }
    setPending(true);
    const unavailable = "Layanan akun belum tersedia. Coba lagi nanti.";
    try {
      const credentials = { email: email.value.trim(), password };
      const { error } = register
        ? await authClient.signUp.email({ ...credentials, name: String(data.get("nickname")).trim() })
        : await authClient.signIn.email(credentials);
      if ((register && !error) || error?.code === "OTP_DELIVERY_FAILED" || error?.code === "EMAIL_NOT_VERIFIED") {
        const address = credentials.email.toLowerCase();
        const failure = error?.code === "EMAIL_NOT_VERIFIED" ? await sendCode(address)
          : error ? error.message || "Kode gagal dikirim. Coba kirim ulang." : "";
        verify({ email: address, error: failure });
        return;
      }
      if (!error) {
        window.location.replace("/minat");
        return;
      }
      if (error.status === 429) setFailure("Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.");
      else if (error.status >= 500) setFailure(unavailable);
      else if (error.code === "PASSWORD_TOO_LONG") setFailure("Gunakan maksimal 128 karakter untuk kata sandi.");
      else if (error.code === "INVALID_ORIGIN") {
        setFailure("Alamat situs ini tidak diizinkan. Buka Rintis melalui alamat yang dikonfigurasi di server.");
      } else if (error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
        setErrors({ email: "Email ini sudah terdaftar. Pilih Masuk atau gunakan email lain." });
        email.focus();
      } else if (isEmailError(error)) {
        setErrors({ email: "Masukkan alamat email yang valid." });
        email.focus();
      } else if (error.code === "FAILED_TO_CREATE_SESSION") {
        setFailure("Sesi belum bisa dimulai. Coba masuk kembali.");
      } else if (register) {
        setFailure("Pendaftaran gagal. Coba lagi nanti.");
      } else {
        setFailure("Email atau kata sandi belum cocok.");
      }
    } catch {
      setFailure(unavailable);
    }
    setPending(false);
  }

  const fields = [
    ...(register ? [{ id: "nickname", label: "Nama panggilan", placeholder: "Contoh: Faza", type: "text", autoComplete: "nickname" }] : []),
    { id: "email", label: "Email", placeholder: "nama@email.com", type: "email", autoComplete: "email" },
    {
      id: "password", label: "Kata sandi", type: "password",
      placeholder: register ? "Buat kata sandi" : "Masukkan kata sandi",
      autoComplete: register ? "new-password" : "current-password",
    },
  ];

  return (
    <form method="post" noValidate onSubmit={validate} className="grid gap-5">
      {fields.map(({ id, label, ...input }) => (
        <div key={id}>
          <label htmlFor={id} className="block mb-2 font-semibold">{label}</label>
          <input
            {...input}
            required
            readOnly={pending}
            id={id}
            name={id}
            aria-invalid={!!errors[id]}
            aria-describedby={errors[id] ? id + "-error" : register && id === "password" ? "password-hint" : undefined}
            onChange={() => {
              setFailure("");
              if (errors[id]) setErrors({ ...errors, [id]: "" });
            }}
          />
          {register && id === "password" && !errors[id] && (
            <p id="password-hint" className="mt-2 text-sm text-[#435574]">Minimal 8 karakter.</p>
          )}
          {errors[id] && (
            <p id={id + "-error"} role="alert" className="mt-2 text-sm text-[#b42318]">
              {errors[id]}
            </p>
          )}
        </div>
      ))}
      {failure && <p role="alert" className="text-sm text-[#b42318]">{failure}</p>}
      <button disabled={pending} className="mt-1 font-semibold disabled:opacity-70" type="submit">
        {pending ? (register ? "Membuat akun…" : "Sedang masuk…") : (register ? "Buat akun" : "Masuk")}
      </button>
      {!register && (
        <Link href="/forgot-password" className="justify-self-center text-sm">
          Lupa kata sandi?
        </Link>
      )}
    </form>
  );
}
