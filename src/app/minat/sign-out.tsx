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
      <button type="button" className="min-h-11 underline underline-offset-4" disabled={status === "pending"} onClick={signOut}>
        {status === "pending" ? "Keluar…" : "Keluar"}
      </button>
      {status === "failed" && <p role="alert">Gagal keluar. Coba lagi.</p>}
    </div>
  );
}
