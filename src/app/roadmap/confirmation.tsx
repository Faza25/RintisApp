"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { completeMission } from "./actions";

export default function Confirmation({ id, number }: { id: string; number: number }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [tried, setTried] = useState(false);

  async function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tried || pending) return;
    setPending(true);
    setError("");
    try {
      const failure = await completeMission(id, number, tried);
      if (!failure) {
        router.replace("/roadmap");
        return;
      }
      setError(failure);
    } catch {
      setError("Periksa koneksi lalu coba lagi.");
    }
    setPending(false);
  }

  return (
    <form onSubmit={confirm} className="mt-6 grid gap-4">
      <label className="flex items-start gap-3">
        <input type="checkbox" required checked={tried} disabled={pending}
          onChange={e => setTried(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[#0d3e7c]" />
        Saya sudah mencoba di proyek saya dan hasilnya sesuai.
      </label>
      {error && <p role="alert" className="text-[#b42318]">{error}</p>}
      <button disabled={!tried || pending} className="justify-self-start rounded-[10px] px-4 py-3 font-semibold disabled:opacity-50">
        {pending ? "Menyimpan…" : "Tandai misi selesai"}
      </button>
    </form>
  );
}
