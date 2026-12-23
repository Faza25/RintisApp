export type Idea = { id: string; title: string; reason: string; result: string };

function idea(id: string, title: string, reason: string, result: string): Idea {
  return { id, title, reason, result };
}

const topics: [RegExp, Idea[]][] = [
  [/minecraft|crafting/i, [
    idea("craft", "Daftar Bahan Pembuatan Item Minecraft", "Saat bermain survival, kamu bisa mengecek bahan yang masih kurang.", "Daftar bahan interaktif yang bisa dicentang"),
    idea("blocks", "Kalkulator Blok Minecraft", "Perkirakan kebutuhan blok sebelum membangun rumah.", "Kalkulator jumlah blok dari ukuran dinding"),
    idea("map", "Catatan Lokasi Minecraft", "Simpan koordinat agar mudah kembali ke desa atau tambang.", "Daftar lokasi yang bisa dicari berdasarkan nama"),
    idea("tools", "Kalkulator Bahan Crafting", "Siapkan bahan untuk membuat beberapa alat sekaligus.", "Total bahan berdasarkan jumlah alat"),
  ]],
  [/pengeluaran|\buang|\bkos\b|belanja|anggaran|tabung|keuangan|hemat/i, [
    idea("expenses", "Kalkulator Pengeluaran Harian Kos", "Lihat berapa banyak uang yang kamu habiskan setiap hari.", "Kalkulator dengan riwayat pengeluaran harian"),
    idea("budget", "Pemantau Anggaran Mingguan", "Cek sisa anggaran sebelum belanja lagi.", "Saldo mingguan yang berubah setiap ada pengeluaran"),
    idea("savings", "Target Tabungan", "Pantau seberapa dekat kamu dengan target pembelianmu.", "Grafik persentase tabungan dari setiap setoran"),
  ]],
  [/belajar|kuliah|tugas|sekolah|jadwal|ujian/i, [
    idea("study", "Pelacak Target Belajar Mingguan", "Atur materi kuliah yang ingin kamu kuasai pekan ini.", "Papan target dengan status penyelesaian"),
    idea("task", "Agenda Tugas Kuliah", "Dahulukan tugas yang tenggatnya paling dekat.", "Daftar tugas yang diurutkan berdasarkan tenggat"),
    idea("quiz", "Kartu Latihan Mandiri", "Uji ingatanmu sebelum ujian dengan pertanyaan singkat.", "Kartu tanya jawab yang bisa dibalik"),
  ]],
  [/masak|resep|makan|kuliner|kue/i, [
    idea("recipe", "Koleksi Resep Favorit", "Cari menu dari bahan yang ada di dapur.", "Kartu resep dengan filter bahan"),
    idea("portion", "Kalkulator Porsi", "Sesuaikan takaran saat memasak untuk lebih banyak orang.", "Takaran bahan otomatis sesuai jumlah porsi"),
    idea("menu", "Perencana Menu Mingguan", "Tentukan menu lebih awal agar belanja lebih mudah.", "Jadwal menu yang bisa disunting per hari"),
  ]],
  [/sepak bola|\bbola\b|olahraga|lari\b|gym|fitness|renang|sepeda|badminton/i, [
    idea("exercise", "Jurnal Latihan", "Bandingkan durasi latihan dari hari ke hari.", "Riwayat latihan dengan total menit mingguan"),
    idea("timer", "Pengatur Waktu Latihan", "Atur jeda di antara sesi latihanmu.", "Penghitung mundur dengan tombol mulai dan jeda"),
    idea("score", "Papan Skor Pertandingan", "Catat poin saat bermain bersama teman.", "Papan skor dua pemain dengan tombol tambah dan reset"),
  ]],
  [/musik|lagu|gitar|piano|nyanyi|band\b/i, [
    idea("songs", "Daftar Putar Sesuai Suasana", "Temukan lagu yang pas dengan suasana hatimu.", "Daftar lagu dengan filter suasana"),
    idea("practice", "Catatan Latihan Musik", "Ingat bagian lagu yang masih perlu dilatih.", "Catatan per lagu dengan penanda sudah lancar"),
    idea("artist", "Katalog Musisi Favorit", "Kumpulkan rekomendasi lagu dari musisi favoritmu.", "Katalog lagu yang bisa dicari berdasarkan musisi"),
  ]],
  [/buku|membaca|novel|komik/i, [
    idea("shelf", "Rak Buku Digital", "Pisahkan buku yang ingin dibaca dari buku yang sudah tamat.", "Katalog buku dengan filter status bacaan"),
    idea("pages", "Pelacak Halaman Bacaan", "Lanjutkan membaca dari halaman terakhir yang kamu catat.", "Penanda halaman dengan persentase bacaan"),
    idea("quotes", "Koleksi Kutipan Buku", "Temukan lagi bagian favoritmu tanpa membuka setiap buku.", "Kumpulan kutipan yang bisa dicari berdasarkan judul"),
  ]],
  [/film|nonton|anime|drama|serial/i, [
    idea("watch", "Daftar Tontonan", "Simpan rekomendasi teman agar mudah ditemukan saat senggang.", "Daftar film dengan penanda sudah ditonton"),
    idea("episode", "Pengingat Episode Terakhir", "Ingat episode yang perlu kamu tonton selanjutnya.", "Daftar serial dengan penghitung episode"),
    idea("review", "Jurnal Ulasan Film", "Bandingkan film favorit dari kesanmu setelah menonton.", "Kartu ulasan yang bisa diurutkan berdasarkan nilai"),
  ]],
  [/game|gim\b|mobile legends|valorant|esport/i, [
    idea("wins", "Kalkulator Persentase Kemenangan", "Lihat perkembangan hasil permainanmu.", "Persentase kemenangan dari riwayat pertandingan"),
    idea("team", "Pengacak Tim Bermain", "Bagi teman bermain ke dalam kelompok secara acak.", "Pembagi tim dari daftar nama"),
    idea("quest", "Daftar Misi Harian", "Pantau misi gim yang belum kamu kerjakan.", "Daftar misi dengan penghitung progres"),
  ]],
];

export function recommendations(story: string, variant: number) {
  const matches = topics.filter(([pattern]) => pattern.test(story)).map(([, ideas]) => ideas);
  const subject = story.replace(/^(aku|saya)\s+(suka|senang|hobi)\s+/i, "").replace(/[.!?]+$/, "");
  const topic = subject.length > 48 ? subject.slice(0, 45).trimEnd() + "…" : subject;
  const extras = [
    idea("journal", "Jurnal Kegiatan", `Simpan pengalamanmu tentang “${topic}” agar mudah diingat.`, "Catatan yang bisa ditelusuri berdasarkan tanggal"),
    idea("checklist", "Daftar Persiapan", `Siapkan keperluan untuk “${topic}” tanpa ada yang terlewat.`, "Daftar persiapan yang bisa dicentang"),
    idea("collection", "Koleksi Referensi", `Kumpulkan bacaan dan video tentang “${topic}” di satu tempat.`, "Katalog tautan dengan pencarian dan kategori"),
    idea("plan", "Kalender Kegiatan", `Luangkan waktu rutin untuk “${topic}”.`, "Agenda mingguan yang bisa disunting"),
    idea("goals", "Papan Target Pribadi", `Pecah rencanamu tentang “${topic}” menjadi langkah kecil.`, "Papan target dengan persentase penyelesaian"),
    idea("notes", "Papan Ide", `Catat ide baru tentang “${topic}” sebelum terlupa.`, "Kartu catatan dengan penanda favorit"),
  ];
  // Tampilkan satu ide per minat sebelum menawarkan ide kedua dari topik yang sama.
  const ranked: Idea[] = [];
  for (let i = 0; matches.some(group => group.length > i); i++) {
    for (const group of matches) if (group[i]) ranked.push(group[i]);
  }
  const pool = [...ranked, ...extras];
  const start = (variant * 3) % pool.length;
  return [...pool, ...pool].slice(start, start + 3);
}
