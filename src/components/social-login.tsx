"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const names = { google: "Google", github: "GitHub", facebook: "Facebook" };
type Provider = keyof typeof names;
const providers = Object.keys(names) as Provider[];

function ProviderIcon({ provider }: { provider: Provider }) {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24">
      {provider === "google" ? (
        <>
          <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.4a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.6-5.1 3.6-8.8Z"/>
          <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3a7.2 7.2 0 0 1-10.8-3.8h-4v3.1A12 12 0 0 0 12 24Z"/>
          <path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8Z"/>
          <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8L20 3.2A11.6 11.6 0 0 0 12 0 12 12 0 0 0 1.2 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z"/>
        </>
      ) : provider === "github" ? (
        <path fill="#181717" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.3-3.2c-.2-.3-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.9.1 3.2a4.7 4.7 0 0 1 1.3 3.2c0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/>
      ) : (
        <>
          <circle cx="12" cy="12" r="12" fill="#0866ff"/>
          <path fill="white" d="M14 24V15h3l.5-3.5H14V9c0-1 .5-1.7 1.9-1.7h1.8V4.2L15 4c-3.1 0-5 1.8-5 5v2.5H7V15h3v9Z"/>
        </>
      )}
    </svg>
  );
}

function callbackMessage(error: string | null) {
  if (!error) return "";
  if (error === "access_denied") return "Proses masuk dibatalkan. Kamu bisa mencoba lagi.";
  if (error === "account_not_linked") return "Email ini sudah terdaftar. Gunakan cara masuk yang kamu pakai sebelumnya.";
  if (error === "email_not_found") return "Izinkan akses ke alamat email atau gunakan cara masuk lain.";
  return "Proses masuk gagal. Coba lagi atau gunakan email dan kata sandi.";
}

export default function SocialLogin({ register, enabled }: {
  register: boolean;
  enabled: Record<Provider, boolean>;
}) {
  const params = useSearchParams();
  const [failure, setFailure] = useState<string | null>(null);
  const [pending, setPending] = useState<Provider | null>(null);
  const message = failure ?? callbackMessage(params.get("error"));

  useEffect(() => {
    function restore() { setPending(null); }
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  async function start(provider: Provider) {
    if (pending || !enabled[provider]) return;
    setPending(provider);
    setFailure("");
    try {
      const { data, error } = await authClient.signIn.social({
        provider,
        callbackURL: "/minat",
        errorCallbackURL: register ? "/register" : "/login",
      });
      if (data?.url && data.redirect) return;
      setFailure(error?.status === 429
        ? "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi."
        : "Gagal membuka " + names[provider] + ". Coba lagi atau gunakan email.");
    } catch {
      setFailure("Periksa koneksi internetmu lalu coba lagi.");
    }
    setPending(null);
  }

  return (
    <div className="mt-5">
      <div className="mb-4 flex items-center gap-3 text-sm text-[#435574]">
        <span className="h-px flex-1 bg-[#cad8e8]" />
        atau lanjutkan dengan
        <span className="h-px flex-1 bg-[#cad8e8]" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {providers.map(provider => (
          <button type="button" key={provider} className="social-button"
            disabled={!enabled[provider] || !!pending}
            aria-label={"Lanjutkan dengan " + names[provider] + (enabled[provider] ? "" : " (belum tersedia)")}
            onClick={() => start(provider)}>
            <ProviderIcon provider={provider} />
            {names[provider]}
          </button>
        ))}
      </div>
      {pending && <p role="status" className="mt-3 text-center text-sm">Membuka {names[pending]}…</p>}
      {message && <p role="alert" className="mt-3 text-sm text-[#b42318]">{message}</p>}
      {!providers.some(provider => enabled[provider]) && (
        <p className="mt-3 text-center text-sm text-[#435574]">Login sosial belum tersedia. Gunakan email dan kata sandi.</p>
      )}
    </div>
  );
}
