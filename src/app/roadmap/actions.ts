"use server";

import { revalidatePath } from "next/cache";
import { preferences } from "@/lib/preferences";

export async function completeMission(id: string, position: number, tried: boolean) {
  const { db, user, data } = await preferences();
  if (!data?.roadmap || id !== data.roadmap || !Number.isInteger(position) || position < 1 || tried !== true)
    return "Periksa kembali misi dan konfirmasi hasil praktikmu.";
  try {
    // Hanya misi berikutnya yang dapat menaikkan progres, termasuk saat dua tab mengirim bersamaan.
    const result = await db.query(
      `UPDATE roadmaps r SET completed = $3
       FROM project_preferences p
       WHERE r.id = $1 AND r.user_id = $2 AND p.user_id = r.user_id
         AND p.revision = r.revision AND p.selected = r.project AND p.skill = r.skill
         AND r.completed = $3 - 1 AND $3 <= jsonb_array_length(r.plan->'missions')`,
      [id, user, position],
    );
    if (!result.rowCount) {
      const current = await db.query("SELECT completed FROM roadmaps WHERE id = $1 AND user_id = $2", [id, user]);
      if (!(current.rows[0]?.completed >= position)) return "Misi sudah berubah. Buka kembali roadmap.";
    }
  } catch {
    return "Progres belum tersimpan. Coba lagi.";
  }
  revalidatePath("/roadmap");
  return "";
}
