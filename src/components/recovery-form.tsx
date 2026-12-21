"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { authClient, isEmailError } from "@/lib/auth-client";

export default function RecoveryForm({ token }: { token?: string }) {
  const reset = token !== undefined;
  const [invalid, setInvalid] = useState(token === "");
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState("");
  const [field, setField] = useState("");
  const unavailable = "Layanan pemulihan belum tersedia. Coba lagi nanti.";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const input = form.elements.namedItem(reset ? "password" : "email") as HTMLInputElement;
    const confirm = form.elements.namedItem("confirm") as HTMLInputElement;
    setSuccess(false);
    setFailure("");
    setField("");

    function reject(element: HTMLInputElement, message: string) {
      setField(element.name);
      setFailure(message);
      element.focus();
    }

    if (!reset && (!input.validity.valid || !input.value.split("@")[1]?.includes("."))) {
      return reject(input, "Masukkan alamat email yang valid.");
    }
    if (reset && (!input.value.trim() || input.value.length < 8 || input.value.length > 128)) {
      return reject(input, "Gunakan 8 sampai 128 karakter untuk kata sandi.");
    }
    if (reset && confirm.value !== input.value) {
      return reject(confirm, "Kedua kata sandi belum sama.");
    }

    setPending(true);
    try {
      const { error } = reset
        ? await authClient.resetPassword({ token, newPassword: input.value })
        : await authClient.requestPasswordReset({ email: input.value.trim(), redirectTo: "/reset-password" });
      if (!error) {
        setSuccess(true);
        if (reset) window.history.replaceState(null, "", "/reset-password");
      } else if (error.status === 429) {
        setFailure("Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.");
      } else if (error.code === "INVALID_TOKEN") {
        setInvalid(true);
      } else if (!reset && isEmailError(error)) {
        reject(input, "Masukkan alamat email yang valid.");
      } else {
        setFailure(unavailable);
      }
    } catch {
      setFailure(unavailable);
    } finally {
      setPending(false);
    }
  }

  const fields = reset
    ? [["password", "Kata sandi baru"], ["confirm", "Konfirmasi kata sandi baru"]]
    : [["email", "Email"]];

  return (
    <div className="grid gap-5">
      {invalid ? (
        <p role="alert" className="text-center">
          Tautan tidak valid atau sudah kedaluwarsa.{" "}
          <Link href="/forgot-password">Minta tautan baru</Link>
        </p>
      ) : reset && success ? (
        <p role="status" className="text-center">Kata sandi berhasil diubah. Masuk dengan kata sandi baru.</p>
      ) : (
        <form method="post" noValidate onSubmit={submit} className="grid gap-5">
          {fields.map(([name, label]) => (
            <div key={name}>
              <label htmlFor={name} className="block mb-2 font-semibold">{label}</label>
              <input id={name} name={name} required readOnly={pending}
                type={reset ? "password" : "email"}
                autoComplete={reset ? "new-password" : "email"}
                placeholder={reset ? undefined : "nama@email.com"}
                aria-invalid={field === name}
                aria-describedby={field === name ? "field-error" : undefined}
                onChange={() => { setSuccess(false); setFailure(""); setField(""); }}
              />
              {field === name && <p role="alert" id="field-error" className="mt-2 text-sm text-[#b42318]">{failure}</p>}
            </div>
          ))}
          {failure && !field && <p role="alert" className="text-sm text-[#b42318]">{failure}</p>}
          {success && (
            <p role="status" className="rounded-lg bg-[#eaf6ff] p-4 text-sm">
              Jika email terdaftar, kamu akan menerima tautan yang berlaku selama 30 menit. Periksa juga folder spam.
            </p>
          )}
          <button type="submit" disabled={pending} className="font-semibold disabled:opacity-70">
            {pending ? "Memproses…" : reset ? "Simpan kata sandi" : success ? "Kirim ulang tautan" : "Kirim tautan pemulihan"}
          </button>
        </form>
      )}
      <Link href="/login" className="justify-self-center text-[15px]">Kembali ke halaman masuk</Link>
    </div>
  );
}
