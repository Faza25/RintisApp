import { redirect } from "next/navigation";
import { preferences } from "@/lib/preferences";
import { recommendations } from "@/lib/projects";
import LearningShell from "@/components/learning-shell";
import ProjectChoices from "./project-choices";

export const metadata = { title: "Pilihan proyek | Rintis" };

export default async function ProjectsPage() {
  const { data } = await preferences();
  if (!data) redirect("/minat");
  return (
    <LearningShell step={2} heading="Pilih proyek" accent="pertamamu." description="Setiap proyek disusun berdasarkan minatmu dengan fitur web yang terukur.">
      <h1 className="font-bold">Rekomendasi proyek untukmu</h1>
      <p className="mt-3 mb-6 text-[#435574]">
        Pilih satu dari tiga ide yang sesuai dengan minatmu. Kamu bisa mengubah pilihan sebelum menyusun roadmap.
      </p>
      <ProjectChoices key={data.revision} ideas={recommendations(data.story, data.variant)}
        revision={data.revision} saved={data.selected} />
    </LearningShell>
  );
}
