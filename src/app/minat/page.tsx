import InterestForm from "./interest-form";
import { currentSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import SignOut from "./sign-out";
import styles from "./minat.module.css";

export const metadata = { title: "Eksplorasi minat | Rintis" };

export default async function InterestPage() {
  if (!await currentSession()) redirect("/login");
  return (
    <div className={styles.layout}>
      <header className={styles.panel}>
        <div className="flex items-center gap-3 font-bold tracking-tight">
          <span className="logo" aria-hidden="true" />
          Rintis
        </div>
        <div className={styles.intro}>
          <p className="font-bold">Mulai dari<br />minatmu.</p>
          <p>Ceritakan aktivitas atau masalah sehari-hari yang ingin kamu permudah lewat web.</p>
        </div>
      </header>
      <main className="grid place-items-center px-5 py-9 sm:px-10 sm:py-14">
        <div className="w-full max-w-[544px]">
          <div className="mb-4 flex items-center justify-between gap-3 text-sm font-semibold text-[var(--glacier-deep)] sm:text-base">
            <p>Langkah 1 dari 3 · Eksplorasi minat</p>
            <SignOut />
          </div>
          <h1 className="text-balance font-bold">Apa yang kamu suka lakukan atau ingin kamu permudah?</h1>
          <div id="example" className={styles.example}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M9 16c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8H9ZM9 19h6m-5 3h4" />
            </svg>
            <p>Contoh: Aku sering main Minecraft dan suka lupa bahan untuk membuat alat. Aku ingin punya daftar yang bisa dicentang.</p>
          </div>
          <InterestForm />
        </div>
      </main>
    </div>
  );
}
