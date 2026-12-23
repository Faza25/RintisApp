import type { Idea } from "./projects";
import { assessment, type Skill } from "./skills";

export type Mission = {
  title: string;
  concept: string;
  task: string;
  result: string;
  example: string;
  check: string;
};

export type Plan = {
  title: string;
  goal: string;
  stack: string;
  missions: Mission[];
};

const checks: Record<string, string> = {
  blocks: "Masukkan lebar 5 dan tinggi 3. Kebutuhan dinding satu lapis harus 15 blok.",
  map: "Simpan dua lokasi, lalu cari salah satunya. Hanya lokasi yang cocok yang muncul.",
  tools: "Untuk alat yang butuh 2 kayu, pilih 3 alat. Total harus 6 kayu.",
  expenses: "Catat Rp5.000 dan Rp3.000. Kedua catatan muncul dengan total Rp8.000.",
  budget: "Masukkan anggaran Rp50.000 dan belanja Rp12.000. Sisa harus Rp38.000.",
  savings: "Tetapkan target Rp100.000 lalu masukkan Rp25.000. Grafik harus menunjukkan 25%.",
  study: "Tandai satu target selesai. Status target kedua harus tetap sama.",
  task: "Masukkan dua tugas dengan urutan tanggal terbalik. Tenggat terdekat tampil di atas.",
  quiz: "Klik kartu dua kali. Jawaban muncul, lalu pertanyaan kembali terlihat.",
  recipe: "Cari telur. Hanya resep yang memakai telur yang tampil.",
  portion: "Ubah 2 porsi menjadi 4. Setiap takaran menjadi dua kali lipat.",
  menu: "Ganti menu Senin. Menu Selasa harus tetap sama.",
  exercise: "Tambahkan latihan 10 dan 15 menit dalam pekan yang sama. Total harus 25 menit.",
  timer: "Mulai hitung mundur lalu tekan jeda. Angka berhenti sampai kamu melanjutkan.",
  score: "Tambah poin untuk satu tim lalu tekan reset. Kedua skor kembali nol.",
  songs: "Pilih satu suasana. Hanya lagu dengan suasana itu yang terlihat.",
  practice: "Tandai satu lagu sudah lancar. Lagu lain tetap perlu dilatih.",
  artist: "Cari satu nama musisi. Hanya lagunya yang tampil.",
  shelf: "Tandai buku sudah dibaca. Buku itu hilang dari filter belum dibaca.",
  pages: "Masukkan halaman 40 dari 100. Persentase harus 40%.",
  quotes: "Cari satu judul buku. Kutipan dari buku lain harus tersembunyi.",
  watch: "Tandai satu film sudah ditonton. Status film lain tetap sama.",
  episode: "Tambah satu episode serial pertama. Nomor episode serial lain tetap sama.",
  review: "Masukkan nilai 3 dan 5 lalu urutkan dari tertinggi. Nilai 5 tampil dahulu.",
  wins: "Catat tiga kemenangan dari empat pertandingan. Hasil harus 75%.",
  team: "Masukkan empat nama lalu bagi dua tim. Setiap nama muncul tepat sekali.",
  quest: "Selesaikan satu dari dua misi. Penghitung menunjukkan 1 dari 2.",
  journal: "Simpan catatan pada dua tanggal. Pilih satu tanggal dan cek hasilnya.",
  checklist: "Centang satu persiapan lalu batalkan. Item lain tetap sama.",
  collection: "Cari satu tautan dan coba filter kategori. Buka tautan hasil pencarian.",
  plan: "Edit kegiatan hari Senin. Jadwal hari lain harus tetap sama.",
  goals: "Selesaikan satu dari empat target. Progres harus menunjukkan 25%.",
  notes: "Tandai satu catatan favorit lalu batalkan tanpa mengubah isinya.",
};

// Contoh kecil untuk diuji di konsol browser sebelum dihubungkan ke halaman.
const examples: Record<string, string> = {
  blocks: "const jumlahBlok = (lebar, tinggi) => lebar * tinggi;\nconsole.log(jumlahBlok(5, 3));",
  tools: "const bahan = (perAlat, jumlah) => perAlat * jumlah;\nconsole.log(bahan(2, 3));",
  expenses: "const biaya = [5000, 3000];\nconsole.log(biaya.reduce((total, nilai) => total + nilai, 0));",
  budget: "const sisa = (anggaran, belanja) => anggaran - belanja;\nconsole.log(sisa(50000, 12000));",
  portion: "const takaran = (gram, awal, baru) => gram * baru / awal;\nconsole.log(takaran(100, 2, 4));",
  exercise: "const menit = [10, 15];\nconsole.log(menit.reduce((total, sesi) => total + sesi, 0));",
  task: 'const tanggal = ["2027-05-02", "2027-05-01"];\nconsole.log(tanggal.sort());',
  review: "const nilai = [3, 5];\nconsole.log(nilai.sort((a, b) => b - a));",
  score: "let skor = [0, 0];\nskor[0] += 1;\nconsole.log(skor);\nskor = [0, 0];",
  episode: "const episode = [2, 4];\nepisode[0] += 1;\nconsole.log(episode);",
  timer: "let detik = 10;\nconst jam = setInterval(() => {\n  console.log(--detik);\n  if (!detik) clearInterval(jam);\n}, 1000);",
  team: 'const nama = ["A", "B", "C", "D"];\nconst tim = [];\nwhile (tim.length < 2) {\n  const i = Math.floor(Math.random() * nama.length);\n  tim.push(...nama.splice(i, 1));\n}\nconsole.log(tim, nama);',
  menu: 'const menu = { senin: "Soto", selasa: "Sup" };\nmenu.senin = "Nasi goreng";\nconsole.log(menu);',
  plan: 'const agenda = { senin: "Lari", selasa: "Baca" };\nagenda.senin = "Renang";\nconsole.log(agenda);',
};

function practiceExample(id: string) {
  if (examples[id]) return examples[id];
  if (["goals", "quest", "wins", "pages", "savings"].includes(id))
    return 'const persen = (jumlah, total) => total > 0 ? jumlah / total * 100 : 0;\nconsole.log(persen(1, 4));';
  if (["map", "recipe", "songs", "artist", "shelf", "quotes", "journal", "collection"].includes(id))
    return 'const kata = "a";\nconst data = ["Apel", "Kiwi"];\nconsole.log(data.filter(item => item.toLowerCase().includes(kata)));';
  return 'const aktif = [false, false];\naktif[0] = !aktif[0];\nconsole.log(aktif);';
}

export function validPlan(plan: Plan) {
  return !!plan?.title && !!plan.goal && !!plan.stack && Array.isArray(plan.missions) &&
    plan.missions.length > 0 && plan.missions.every(m =>
      [m?.title, m?.concept, m?.task, m?.result, m?.example, m?.check]
        .every(value => typeof value === "string" && value.trim()));
}

export function buildPlan(project: Idea, skill: Skill): Plan {
  const { task, tags, kind } = assessment(project);
  const craft = project.id === "craft";
  const html: Mission = {
    title: "Susun Struktur Dasar HTML", concept: "Struktur dokumen HTML",
    task: "Buat file index.html lalu tulis judul proyek di dalam <title> dan <h1>.",
    result: "Judul proyek terlihat di tab browser dan di halaman.",
    example: `<!doctype html>
<html lang="id">
  <head><title>${project.title}</title></head>
  <body><h1>${project.title}</h1></body>
</html>`,
    check: "Buka index.html di browser. Pastikan nama proyek muncul di kedua tempat.",
  };
  const structure: Mission = {
    title: craft ? "Tampilkan Daftar Bahan" : `Buat ${kind[0].toUpperCase() + kind.slice(1)} HTML`,
    concept: `Elemen HTML untuk ${kind}`,
    task: `Susun ${task} di bawah judul dengan ${tags}.`,
    result: craft ? "Kayu dan Batu muncul pada dua baris berbeda." : `Halaman menampilkan ${task}.`,
    example: kind === "daftar" ? craft ? "<ul>\n  <li>Kayu</li>\n  <li>Batu</li>\n</ul>" : "<ul>\n  <li>Item pertama</li>\n  <li>Item kedua</li>\n</ul>"
      : kind === "formulir" ? `<label>${task.replace("formulir untuk mencatat ", "")} <input required></label>`
      : kind === "tombol" ? '<button type="button">Mulai</button>'
      : "<article><h2>Judul</h2><p>Deskripsi</p></article>",
    check: `Buka halaman dan pastikan ${kind} terlihat dengan isi yang sesuai proyekmu.`,
  };
  const checkbox: Mission = {
    title: skill === "beginner" ? "Tampilkan Daftar Bahan & Checkbox" : "Tambahkan Checkbox pada Daftar Bahan",
    concept: "Kotak centang dan label HTML",
    task: "Buat daftar Kayu dan Batu dengan <ul>, <li>, serta kotak centang.",
    result: "Setiap bahan bisa dicentang secara terpisah.",
    example: '<ul>\n  <li><label><input type="checkbox"> Kayu</label></li>\n</ul>',
    check: "Tambahkan Batu. Klik teks Kayu lalu Batu. Hapus centang Kayu dan pastikan Batu tetap dicentang.",
  };
  const css: Mission = {
    title: "Rapikan Tampilan dengan CSS", concept: "Jarak dan tata letak responsif",
    task: `Atur lebar halaman dan jarak antarbagian ${kind} dengan CSS di dalam <style>.`,
    result: "Konten tetap terbaca di ponsel tanpa menggulir ke samping.",
    example: "<style>\n  body { max-width: 40rem; margin: auto; padding: 1rem; }\n  body * { line-height: 1.5; }\n</style>",
    check: "Perkecil jendela browser. Pastikan teks tidak terpotong dan tiap bagian mudah dibedakan.",
  };
  const reset: Mission = {
    title: "Beri Gaya & Tombol Reset", concept: "Formulir HTML dan CSS",
    task: "Beri jarak antarbaris dan pasang tombol reset di dalam <form>.",
    result: "Satu klik mengosongkan semua centang tanpa menghapus bahan.",
    example: '<style>li { margin-block: .75rem; }</style>\n<form>\n  <!-- Taruh daftar bahan di sini -->\n  <button type="reset">Reset</button>\n</form>',
    check: "Centang Kayu dan Batu, lalu tekan Reset. Keduanya kembali kosong dan bisa dicentang lagi.",
  };
  const events: Mission = {
    title: "Uji Respons Halaman", concept: "Peristiwa dan pembaruan tampilan",
    task: "Tambahkan tombol uji untuk menampilkan pesan dengan JavaScript.",
    result: "Pesan muncul setelah tombol ditekan.",
    example: '<button id="uji">Coba</button>\n<output id="hasil"></output>\n<script>\n  document.querySelector("#uji").onclick = () => {\n    document.querySelector("#hasil").textContent = "Berhasil";\n  };\n</script>',
    check: "Klik tombol Coba. Pesan Berhasil muncul tanpa memuat ulang.",
  };
  const interaction: Mission = {
    concept: "Logika JavaScript",
    result: project.result,
    title: "Terapkan Logika Proyek",
    task: "Uji contoh di konsol browser. Sesuaikan dengan data proyek dan tampilkan hasilnya di halaman.",
    example: practiceExample(project.id),
    check: checks[project.id],
  };
  const first = { beginner: html, basics: structure, interactive: css }[skill];
  const missions = craft
    ? [first, checkbox, reset]
    : [first, skill === "beginner" ? structure : events, interaction];
  const stack = craft ? "HTML & CSS" : skill === "interactive" ? "HTML, CSS & JavaScript" : "HTML & JavaScript";
  return { title: project.title, goal: project.result, stack, missions };
}
