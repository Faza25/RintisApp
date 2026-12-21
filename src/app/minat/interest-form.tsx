"use client";

import { useRef, useState, type FormEvent } from "react";
import styles from "./minat.module.css";

function exampleIdeas(story: string) {
  if (/minecraft|crafting/i.test(story)) {
    return ["Daftar bahan Minecraft yang bisa dicentang saat bahan terkumpul.", "Kalkulator jumlah bahan untuk membuat beberapa alat sekaligus."];
  }
  if (/uang|pengeluaran|belanja|anggaran/i.test(story)) {
    return ["Catatan pengeluaran yang menghitung total harian.", "Kalkulator sisa anggaran belanja mingguan."];
  }
  return ["Jurnal kegiatan yang bisa kamu telusuri berdasarkan tanggal.", "Daftar persiapan dengan penanda untuk setiap langkah yang sudah selesai."];
}

export default function InterestForm() {
  const input = useRef<HTMLTextAreaElement>(null);
  const [error, setError] = useState("");
  const [ideas, setIdeas] = useState<string[]>([]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const story = input.current!.value.trim();
    if (!story || !/\p{L}/u.test(story) || story.split(/\s+/).length < 2) {
      setError(story ? "Apa yang ingin kamu buat lebih mudah saat melakukan kegiatan itu?" : "Ceritakan dulu hobi atau kegiatan yang kamu sukai.");
      input.current?.focus();
      return;
    }
    setIdeas(exampleIdeas(story));
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="story" className="font-semibold">Ceritakan minatmu</label>
      <textarea
        id="story"
        ref={input}
        rows={4}
        required
        placeholder="Tulis hobi, game favorit, atau hal yang sering bikin repot…"
        aria-invalid={!!error}
        aria-describedby={error ? "story-error" : "example"}
        onChange={() => {
          setError("");
          setIdeas([]);
        }}
      />
      {error && <p role="alert" id="story-error" className="mt-2 text-sm text-[#b42318]">{error}</p>}
      <button type="submit" className="mt-6 w-full rounded-[10px] px-4 py-3.5 font-semibold">
        Temukan ide proyek
      </button>
      <div role="status" className="mt-4 text-[15px] text-[#435574]">
        {ideas.length ? (
          <div className={styles.results} ref={node => node?.scrollIntoView({ block: "nearest" })}>
            <p className="font-semibold">Contoh proyek web untuk pemula · Pratinjau</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {ideas.map(idea => <li key={idea}>{idea}</li>)}
            </ul>
          </div>
        ) : <p className="text-center text-balance">Lihat contoh proyek web yang cocok untuk pemula.</p>}
      </div>
    </form>
  );
}
