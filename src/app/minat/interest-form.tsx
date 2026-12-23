"use client";

import { useRef, useState, type FormEvent } from "react";
import { Arrow } from "@/components/learning-icons";
import styles from "./minat.module.css";
import { saveStory } from "./actions";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function InterestForm({ initial = "", revision }: { initial?: string; revision?: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [storyText, setStoryText] = useState(initial);
  const input = useRef<HTMLTextAreaElement>(null);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const story = input.current!.value.trim();
    if (!story || !/\p{L}/u.test(story) || story.split(/\s+/).length < 2) {
      setError(story ? "Apa yang ingin kamu buat lebih mudah saat melakukan kegiatan itu?" : "Ceritakan dulu hobi atau kegiatan yang kamu sukai.");
      input.current?.focus();
      return;
    }
    if (pending) return;
    setPending(true);
    try {
      const failure = await saveStory(story, revision);
      if (!failure) {
        router.push("/proyek");
        return;
      }
      setError(failure);
    } catch {
      setError("Gagal menyimpan cerita. Periksa koneksi lalu coba lagi.");
    }
    setPending(false);
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor="story" className="font-semibold">Ceritakan minatmu</label>
        <span className="text-sm text-[#526581] tabular-nums">{storyText.length} / 1.500</span>
      </div>
      <textarea
        id="story"
        className={styles.story}
        ref={input}
        rows={4}
        required
        placeholder="Tulis hobi, game favorit, atau hal yang sering bikin repot…"
        aria-invalid={!!error}
        aria-describedby={error ? "story-error" : "example"}
        maxLength={1500}
        readOnly={pending}
        value={storyText}
        onChange={event => {
          setError("");
          setStoryText(event.target.value);
        }}
      />
      {error && <p role="alert" id="story-error" className="mt-2 text-sm text-[#b42318]">{error}</p>}
      <button type="submit" disabled={pending} className="mt-6 w-full rounded-[10px] px-4 py-3.5 font-semibold disabled:opacity-70">
        {pending ? "Menyiapkan ide\u2026" : initial && initial === storyText.trim() ? "Minta saran lain" : "Temukan ide proyek"}
        {!pending && <Arrow />}
      </button>
      <p className="mt-4 text-center text-[15px] text-[#435574]">
        {initial ? <Link className="underline underline-offset-4" href="/proyek">Kembali ke pilihan proyek</Link>
          : "Temukan tiga ide proyek web yang cocok untuk pemula."}
      </p>
    </form>
  );
}
