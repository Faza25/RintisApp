import type { Idea } from "./projects";

export const levels = ["beginner", "basics", "interactive"] as const;
export type Skill = typeof levels[number];

const lists: Record<string, string> = {
  craft: "daftar bahan", map: "daftar lokasi", study: "daftar target belajar",
  task: "daftar tugas", menu: "daftar menu harian", songs: "daftar lagu",
  practice: "daftar lagu untuk latihan", artist: "daftar musisi", shelf: "daftar buku",
  watch: "daftar tontonan", team: "daftar pemain", quest: "daftar misi",
  checklist: "daftar persiapan", collection: "daftar tautan", plan: "daftar kegiatan",
  goals: "daftar target",
};

const forms: Record<string, string> = {
  blocks: "ukuran dinding", tools: "jumlah alat", expenses: "pengeluaran harian",
  budget: "anggaran belanja", savings: "setoran tabungan", portion: "jumlah porsi",
  exercise: "durasi latihan", pages: "halaman terakhir", episode: "nomor episode",
  wins: "hasil pertandingan", journal: "kegiatan harian", review: "ulasan film",
};

export function assessment(project: Idea) {
  const list = lists[project.id];
  const field = forms[project.id];
  const button = project.id === "timer" || project.id === "score";
  const kind = list ? "daftar" : field ? "formulir" : button ? "tombol" : "kartu";
  const task = list || (field ? `formulir untuk mencatat ${field}`
    : button ? (project.id === "timer" ? "tombol mulai dan jeda" : "tombol penambah skor")
    : "kartu berisi judul dan deskripsi");
  const tags = list ? "<ul>, <ol>, dan <li>" : field ? "<label> dan <input>"
    : button ? "<button>" : "<article>, <h2>, dan <p>";
  const interaction = project.id === "craft" ? "menambahkan kotak centang"
    : field ? "mengolah isian pengguna" : button ? "membuat tombol merespons klik"
    : "membuat halaman lebih interaktif";
  return {
    question: `Kamu sudah bisa membuat ${task} dengan HTML?`,
    answers: {
      beginner: ["Belum pernah sama sekali", "Saya ingin belajar membuat file HTML dan mengenal tag dasar."],
      basics: [`Tahu dasar HTML, tapi belum pernah membuat ${kind}`, `Saya sudah tahu HTML, tapi belum paham ${tags}.`],
      interactive: ["Sudah paham HTML, ingin fokus ke CSS dan interaksi", `Saya ingin mengatur tampilan ${kind} dan ${interaction}.`],
    },
    task, tags, kind,
  };
}
