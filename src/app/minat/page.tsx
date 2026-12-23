import InterestForm from "./interest-form";
import { preferences } from "@/lib/preferences";
import { redirect } from "next/navigation";
import LearningShell from "@/components/learning-shell";
import styles from "./minat.module.css";

export const metadata = { title: "Eksplorasi minat | Rintis" };

export default async function InterestPage({ searchParams }: { searchParams: Promise<{ ubah?: string }> }) {
  const { data } = await preferences();
  if (data && (await searchParams).ubah !== "1") redirect(data.roadmap ? "/roadmap" : data.selected ? "/kemampuan-awal" : "/proyek");
  return (
    <LearningShell step={1} heading="Mulai dari" accent="minatmu." description="Ceritakan aktivitas atau masalah sehari-hari yang ingin kamu permudah lewat web.">
      <h1 className="text-balance font-bold">Apa yang kamu suka lakukan atau ingin kamu permudah?</h1>
      <div id="example" className={styles.example}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M9 16c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8H9ZM9 19h6m-5 3h4" />
        </svg>
        <p><strong>Contoh cerita</strong><br />Aku sering main Minecraft dan suka lupa bahan untuk membuat alat. Aku ingin punya daftar yang bisa dicentang.</p>
      </div>
      {data?.selected && (
        <p className="mb-4 text-sm text-[#435574]">
          Jika kamu meminta saran baru, kamu perlu memilih proyek lagi.
        </p>
      )}
      <InterestForm initial={data?.story} revision={data?.revision} />
    </LearningShell>
  );
}
