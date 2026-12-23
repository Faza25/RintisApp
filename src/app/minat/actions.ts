"use server";

import { revalidatePath } from "next/cache";
import { levels, type Skill } from "@/lib/skills";
import { preferences } from "@/lib/preferences";
import { buildPlan, validPlan } from "@/lib/roadmap";
import { recommendations } from "@/lib/projects";

const stale = "Data sudah berubah. Muat ulang halaman untuk melihat pilihan terbaru.";
const failed = "Data belum berhasil disimpan. Periksa koneksi lalu coba lagi.";

export async function saveStory(story: string, revision?: string) {
  const { db, user, data } = await preferences();
  if (typeof story !== "string" || story.length > 1500 || !/\p{L}/u.test(story) || story.trim().split(/\s+/).length < 2)
    return "Ceritakan minatmu dalam minimal dua kata dan maksimal 1.500 karakter.";
  if (revision !== data?.revision) return stale;
  const nextStory = story.trim();
  try {
    const saved = data
      ? await db.query(`UPDATE project_preferences SET story = $1, selected = NULL, skill = NULL,
          variant = $4, revision = gen_random_uuid()
          WHERE user_id = $2 AND revision = $3`, [nextStory, user, revision, nextVariant(data, nextStory)])
      : await db.query("INSERT INTO project_preferences (story, user_id) VALUES ($1,$2) ON CONFLICT DO NOTHING", [nextStory, user]);
    if (!saved.rowCount) return stale;
  } catch {
    return failed;
  }
  revalidatePath("/minat");
  revalidatePath("/proyek");
  revalidatePath("/kemampuan-awal");
  revalidatePath("/roadmap");
  return "";
}

function nextVariant(data: { story: string; variant: number }, story: string) {
  if (data.story === story) return data.variant + 1;
  const previous = recommendations(data.story, data.variant);
  const updated = recommendations(story, 0);
  return updated.every((idea, index) => idea.id === previous[index].id) ? 1 : 0;
}

export async function chooseProject(revision: string, id: string) {
  const { db, user, data } = await preferences();
  if (!data || revision !== data.revision ||
      !recommendations(data.story, data.variant).some(idea => idea.id === id)) return stale;
  try {
    const saved = await db.query(
      "UPDATE project_preferences SET selected = $1, skill = CASE WHEN selected = $1 THEN skill END WHERE user_id = $2 AND revision = $3",
      [id, user, revision],
    );
    if (!saved.rowCount) return stale;
  } catch {
    return failed;
  }
  revalidatePath("/proyek");
  revalidatePath("/kemampuan-awal");
  revalidatePath("/roadmap");
  return "";
}

export async function saveSkill(revision: string, project: string, skill: Skill) {
  const { db, user, data } = await preferences();
  if (!data?.selected || data.selected !== project || data.revision !== revision) return stale;
  const idea = recommendations(data.story, data.variant).find(item => item.id === project);
  if (!idea) return stale;
  if (!levels.includes(skill)) return "Pilih salah satu tingkat kemampuan.";
  try {
    const plan = buildPlan(idea, skill);
    if (!validPlan(plan)) return "Roadmap belum berhasil dibuat. Pilihan proyekmu sudah tersimpan.";
    const saved = await db.query(
      `WITH chosen AS (
         UPDATE project_preferences SET skill = $1 WHERE user_id = $2 AND revision = $3 AND selected = $4
         RETURNING user_id, revision, selected, skill
       )
       INSERT INTO roadmaps (user_id, revision, project, skill, plan)
       SELECT user_id, revision, selected, skill, $5::jsonb FROM chosen
       ON CONFLICT (user_id, revision, project, skill) DO UPDATE SET plan = roadmaps.plan`,
      [skill, user, revision, project, JSON.stringify(plan)],
    );
    if (!saved.rowCount) return stale;
  } catch {
    return failed;
  }
  revalidatePath("/kemampuan-awal");
  revalidatePath("/roadmap");
  return "";
}
