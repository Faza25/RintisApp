"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function SignOut() {
  const [status, setStatus] = useState<"idle" | "pending" | "failed">("idle");
  async function signOut() {
    setStatus("pending");
    try {
      const { error } = await authClient.signOut();
      if (!error) {
        window.location.replace("/login");
        return;
      }
    } catch {
      // Sesi tetap aktif jika permintaan gagal.
    }
    setStatus("failed");
  }
  return (
    <div className="text-right">
      <button type="button" className="min-h-11" disabled={status === "pending"} onClick={signOut}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m-1-8h12m-5-5 5 5-5 5" />
        </svg>
        {status === "pending" ? "Keluar…" : "Keluar"}
      </button>
      {status === "failed" && <p role="alert">Gagal keluar. Coba lagi.</p>}
    </div>
  );
}
