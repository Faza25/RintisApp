import Link from "next/link";
import { redirect } from "next/navigation";
import { preferences } from "@/lib/preferences";
import { validPlan, type Plan } from "@/lib/roadmap";
import LearningShell from "@/components/learning-shell";
import { Arrow, Check } from "@/components/learning-icons";
import styles from "./roadmap.module.css";
import Confirmation from "./confirmation";

export const metadata = { title: "Roadmap belajar | Rintis" };

export default async function RoadmapPage({ searchParams }: { searchParams: Promise<{ misi?: string }> }) {
  const { db, user, data } = await preferences();
  if (!data) redirect("/minat");
  if (!data.selected) redirect("/proyek");
  if (!data.roadmap) redirect("/kemampuan-awal");

  const { rows } = await db.query<{ plan: Plan; completed: number }>(
    "SELECT plan, completed FROM roadmaps WHERE id = $1 AND user_id = $2", [data.roadmap, user],
  );
  if (!rows.length || !validPlan(rows[0].plan)) redirect("/kemampuan-awal");
  const { plan, completed } = rows[0];
  const total = plan.missions.length;
  const done = completed === total;
  const number = Number((await searchParams).misi);
  const mission = number === completed + 1 ? plan.missions[completed] : undefined;

  return (
    <LearningShell heading={done ? "Proyekmu" : "Roadmap"} accent={done ? "selesai." : "proyekmu siap."} description={done ? plan.goal : `${total} misi terarah untuk mewujudkan web pertamamu. Mulai dari yang paling kecil.`}>
      {mission ? (
        <article className={styles.detail}>
          <p className="font-medium text-[#435574]">{plan.title} ({plan.stack})</p>
          <p className="mt-3 font-semibold">Misi {number} · {mission.concept}</p>
          <h1 className="mt-2 font-bold">{mission.title}</h1>
          <p className="mt-4">{mission.task}</p>
          <h2>Contoh kode</h2>
          <pre><code>{mission.example}</code></pre>
          <h2>Cek hasilmu</h2>
          <p>{mission.check}</p>
          <Confirmation id={data.roadmap} number={number} />
          <Link className={styles.link} href="/roadmap">Kembali ke roadmap</Link>
        </article>
      ) : (
        <>
          <h1>{done ? "Ringkasan proyek" : "Roadmap Belajar Kamu"}</h1>
          <p className="mt-2 text-[15px] font-medium text-[#435574]">{plan.title} ({plan.stack})</p>
          <section className={styles.progress} aria-label="Progres proyek">
            <div className="flex items-center justify-between gap-3 font-semibold tabular-nums">
              <p>{completed} dari {total} misi selesai</p>
              <span className="text-[#105cb0]">{Math.round(100 * completed / total)}%</span>
            </div>
            <progress aria-label="Misi selesai" value={completed} max={total} />
            <p className="text-sm text-[#435574]">{done ? `Hasil akhir: ${plan.goal}` : completed ? `Selanjutnya: ${plan.missions[completed].title}` : "Mulai langkah pertama di bawah"}</p>
            {done && <p className="mt-2 text-sm">Kemampuan yang kamu latih: {plan.missions.map(m => m.concept).join(", ")}.</p>}
          </section>
          <div className={styles.overview}>
            <ol className={styles.timeline}>
              {plan.missions.map((item, index) => (
                <li key={index} aria-current={index === completed ? "step" : undefined}
                  className={index < completed ? styles.finished : undefined}>
                  <span className={styles.number} aria-hidden="true">{index < completed ? <Check /> : index + 1}</span>
                  <article>
                    <p className={styles.status}>Misi {index + 1} · {index < completed ? "Selesai" : index === completed ? "Sedang dikerjakan" : "Belum mulai"}</p>
                    <h2>{item.title}</h2>
                    <p>{item.task}</p>
                    <p><strong>Hasil:</strong> {item.result}</p>
                  </article>
                </li>
              ))}
            </ol>
            <div className={styles.actions}>
              {!done && <Link className={styles.primary} href={`/roadmap?misi=${completed + 1}`}>
                {completed ? "Lanjutkan misi" : "Mulai misi pertama"}
                <Arrow />
              </Link>}
              <Link className={styles.link} href="/proyek">Lihat kembali pilihan proyek</Link>
            </div>
          </div>
        </>
      )}
    </LearningShell>
  );
}
