import "server-only";
import type { Skill } from "./skills";
import { redirect } from "next/navigation";
import { currentSession, getAuth } from "./auth";

type Preferences = { roadmap: string | null; story: string; variant: number; revision: string; selected: string | null; skill: Skill | null };

export async function preferences() {
  const session = await currentSession();
  const db = getAuth()?.options.database;
  if (!session || !db) redirect("/login");
  const user = session.user.id;
  const { rows } = await db.query<Preferences>(
    `SELECT p.story, p.variant, p.revision, p.selected, p.skill, r.id AS roadmap
     FROM project_preferences p LEFT JOIN roadmaps r ON r.user_id = p.user_id
       AND r.revision = p.revision AND r.project = p.selected AND r.skill = p.skill
     WHERE p.user_id = $1`, [user],
  );
  return { db, user, data: rows[0] as Preferences | undefined };
}
