"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Idea } from "@/lib/projects";
import { assessment, levels, type Skill } from "@/lib/skills";
import { saveSkill } from "../minat/actions";
import { Arrow } from "@/components/learning-icons";
import styles from "@/components/choices.module.css";

export default function SkillForm({ project, revision, saved }: {
  project: Idea; revision: string; saved: Skill | null;
}) {
  const [choice, setChoice] = useState<Skill>(saved ?? "beginner");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { question, answers } = assessment(project);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const failure = await saveSkill(revision, project.id, choice);
      if (failure) setError(failure);
      else {
        router.push("/roadmap");
        return;
      }
    } catch {
      setError("Jawaban belum tersimpan. Periksa koneksi lalu coba lagi.");
    }
    setPending(false);
  }

  return (
    <form onSubmit={submit}>
      <fieldset disabled={pending} aria-labelledby="question" aria-describedby="hint" className={styles.box}>
        <h2 id="question" className="text-lg leading-snug font-semibold sm:text-[19px]">{question}</h2>
        <p id="hint" className="mt-1 mb-4 text-[#435574]">Pilih jawaban yang paling sesuai dengan pengalamanmu.</p>
        <div className="grid gap-3">
          {levels.map(level => (
            <label key={level} className={styles.option}>
              <input type="radio" name="skill" value={level} checked={choice === level}
                aria-labelledby={level} aria-describedby={level + "-detail"}
                onChange={() => { setChoice(level); setError(""); }} />
              <span>
                <span className={styles.title}>
                  <span id={level}>{answers[level][0]}</span>
                  {choice === level && <span className={styles.badge}>Dipilih</span>}
                </span>
                <span id={level + "-detail"} className="mt-1 block text-[#344765]">{answers[level][1]}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={styles.actions}>
        <Link href="/proyek"><Arrow back />Kembali</Link>
        <button type="submit" disabled={pending}>
          {pending ? "Menyusun roadmap…" : error ? "Coba lagi" : "Susun roadmap"}
          {!pending && <Arrow />}
        </button>
      </div>
      {error && <p role="alert" className="mt-4 text-sm text-[#b42318]">{error}</p>}
    </form>
  );
}
