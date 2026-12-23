import { redirect } from "next/navigation";
import { preferences } from "@/lib/preferences";
import { recommendations } from "@/lib/projects";
import LearningShell from "@/components/learning-shell";
import SkillForm from "./skill-form";

export const metadata = { title: "Kemampuan awal | Rintis" };

export default async function SkillPage() {
  const { data } = await preferences();
  if (!data) redirect("/minat");
  const project = recommendations(data.story, data.variant).find(idea => idea.id === data.selected);
  if (!project) redirect("/proyek");

  return (
    <LearningShell step={3} heading="Sesuaikan" accent="langkah belajarmu." description="Kami menyesuaikan roadmap berdasarkan apa yang sudah kamu pahami agar kamu tidak bingung.">
      <h1 className="font-bold">Sejauh mana kemampuan awalmu?</h1>
      <p className="my-5 flex flex-wrap items-center gap-2 text-[15px] text-[#435574] sm:mb-6">
        Proyek terpilih:
        <strong className="rounded-md bg-[var(--glacier-ice)] px-2 py-0.5 font-semibold text-[#1062bd]">{project.title}</strong>
      </p>
      <SkillForm key={data.revision + project.id} project={project} revision={data.revision} saved={data.skill} />
    </LearningShell>
  );
}
