"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Idea } from "@/lib/projects";
import { chooseProject } from "../minat/actions";
import { Arrow } from "@/components/learning-icons";
import styles from "@/components/choices.module.css";

export default function ProjectChoices({ ideas, revision, saved }: {
  ideas: Idea[]; revision: string; saved: string | null;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState(saved ?? ideas[0].id);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const failure = await chooseProject(revision, selected);
      if (failure) setError(failure);
      else {
        router.push("/kemampuan-awal");
        return;
      }
    } catch {
      setError("Pilihan belum tersimpan. Periksa koneksi lalu coba lagi.");
    }
    setPending(false);
  }

  return (
    <form onSubmit={submit}>
      <fieldset disabled={pending} className="grid min-w-0 gap-3">
        <legend className="sr-only">Pilih satu proyek</legend>
        {ideas.map(({ id, title, reason, result }) => (
          <label key={id} className={styles.option}>
            <input type="radio" name="project" value={id}
              checked={selected === id} aria-labelledby={id + "-title"} aria-describedby={id + "-body"}
              onChange={() => { setSelected(id); setError(""); }} />
            <span className={styles.title}>
              <span id={id + "-title"} className="sm:text-[18px]">{title}</span>
              {selected === id && <span className={styles.badge}>Dipilih</span>}
            </span>
            <span id={id + "-body"}>
              <span className="mt-1 block text-[#435574]">{reason}</span>
              <span className="mt-1.5 block font-medium text-[var(--glacier-deep)]">
                Hasil akhir: {result}
              </span>
            </span>
          </label>
        ))}
      </fieldset>
      <div className={styles.actions}>
        <Link href="/minat?ubah=1"><Arrow back />Tambah konteks / saran lain</Link>
        <button type="submit" disabled={pending}>
          {pending ? "Menyimpan…" : saved === selected ? "Lanjutkan" : "Pilih proyek"}
          {!pending && <Arrow />}
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-[#b42318]">{error}</p>}
      {saved === selected && (
        <p role="status" className="mt-3 text-sm text-[var(--glacier-deep)]">
          Pilihanmu sudah tersimpan. Kamu bisa memilih kartu lain untuk menggantinya.
        </p>
      )}
    </form>
  );
}
