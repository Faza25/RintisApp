# Tech Stack — Rintis

**Versi 0.1 · Rancangan implementasi MVP**

Rintis dikembangkan sebagai satu aplikasi Next.js yang dijalankan di komputer pengembang. Next.js menangani antarmuka dan logika server. PostgreSQL di Supabase menyimpan data, Better Auth mengelola akun dan sesi, dan layanan AI dipanggil dari server saat dibutuhkan.

## 1. Keputusan teknologi

| Area | Pilihan | Tanggung jawab |
|---|---|---|
| Aplikasi web | Next.js App Router dan React | Halaman daftar, masuk, eksplorasi minat, roadmap, misi, dan progres. |
| Logika server | Next.js pada runtime Node.js | Pemeriksaan sesi dan akses data, logika progres, serta permintaan ke AI. |
| Database | PostgreSQL yang dihosting di Supabase | Akun dan sesi Better Auth, penyiapan pengguna, proyek, roadmap, misi, dan progres. |
| Autentikasi | Better Auth dengan email dan kata sandi | Daftar, masuk, keluar, dan pengelolaan sesi. |
| AI | Gemini API dengan `gemini-3.1-flash-lite` sebagai model awal | Rekomendasi proyek, penyusunan roadmap dan materi, serta petunjuk misi. |
| Pengembangan | Lokal di `http://localhost:3000` | Aplikasi berjalan di PC. Koneksi internet diperlukan untuk mengakses Supabase dan Gemini. |

**Pilihan implementasi yang diusulkan:** TypeScript, npm, Tailwind CSS, driver PostgreSQL `pg`, migrasi SQL yang disimpan di Git, dan Zod untuk memvalidasi input serta respons AI. Versi Node.js dan dependensi dikunci setelah inisialisasi repo sesuai kompatibilitasnya.

## 2. Alur aplikasi dan akses data

1. Browser membuka antarmuka Next.js. Halaman yang perlu interaksi seperti formulir dapat menggunakan Client Components. Server Components dapat membaca data awal dari modul server.
2. Better Auth dipasang melalui Route Handler `/api/auth/[...all]`. Modul server memeriksa sesi saat membaca atau memperbarui data akun.
3. Modul proyek dan progres menggunakan `pg` dari server untuk mengakses PostgreSQL. Setiap operasi pada proyek atau misi memeriksa kepemilikan berdasarkan pengguna pada sesi.
4. Modul AI menerima konteks yang relevan, memanggil Gemini, memvalidasi hasil, lalu meneruskan hasil yang siap ditampilkan atau disimpan.

Supabase menyediakan PostgreSQL. Better Auth menjadi sumber identitas dan sesi aplikasi. Gunakan ID pengguna dari sesi Better Auth sebagai acuan kepemilikan proyek. Kredensial database dan kunci Gemini tersedia di server. Untuk akses data ini, aplikasi menggunakan driver PostgreSQL melalui server. Pastikan tabel internal tidak terekspos bagi peran API publik Supabase, misalnya dengan menempatkan tabelnya di luar skema yang diekspos atau membatasi akses API.

Untuk Next.js lokal, ambil connection string dari panel **Connect** Supabase. Gunakan koneksi **direct** jika jaringan mendukung endpoint tersebut. Gunakan **Shared pooler dalam session mode** jika jaringan hanya menyediakan IPv4 dan endpoint direct memakai IPv6. Gunakan konfigurasi TLS dari Supabase dan gunakan kembali pool koneksi selama proses Next.js berjalan. [Panduan koneksi Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres)

## 3. Struktur repo yang diusulkan

```text
rintis/
├── src/
│   ├── app/                         # Halaman, layout, dan Route Handlers
│   │   └── api/auth/[...all]/route.ts
│   ├── components/                  # Komponen antarmuka
│   └── lib/
│       ├── auth.ts                  # Konfigurasi Better Auth di server
│       ├── auth-client.ts           # Client untuk formulir autentikasi
│       └── server/                  # Koneksi DB, logika produk, dan integrasi AI
├── db/migrations/                   # Riwayat SQL untuk skema autentikasi dan produk
├── .env.example
├── AGENTS.md
├── PRD.md
└── TECH_STACK.md
```

Simpan modul berdasarkan kebutuhan saat implementasi. Dokumentasikan cara menghasilkan migrasi sesuai konfigurasi Better Auth, lalu simpan SQL autentikasi dan produk dalam riwayat migrasi supaya basis data pengembangan dapat dibangun ulang. [Better Auth untuk Next.js](https://better-auth.com/docs/integrations/next) · [Better Auth untuk PostgreSQL](https://better-auth.com/docs/adapters/postgresql)

### Data inti

| Data | Rancangan awal |
|---|---|
| Identitas dan sesi | Skema dihasilkan dari konfigurasi Better Auth. |
| Penyiapan belajar | Minat, pilihan proyek, dan kemampuan awal dikaitkan dengan akun agar proses bisa dilanjutkan. |
| Proyek dan roadmap | Simpan tujuan proyek, pemilik, dan urutan misi yang sudah lolos validasi. |
| Misi | Simpan konsep, contoh singkat, tantangan, dan kriteria selesai. |
| Progres | Terapkan batas unik per misi dalam roadmap milik pengguna agar konfirmasi ulang tetap dihitung sekali. Hitung angka progres dari status yang tersimpan. |

## 4. Rekomendasi AI dan biaya

Mulai dengan **Gemini 3.1 Flash-Lite**. Model ini mendukung output terstruktur, sehingga rekomendasi proyek dan roadmap dapat dikembalikan dalam JSON yang mengikuti skema. Google mencantumkan kuota gratis dan tarif standar berbayar sebesar **US$0,25 per 1 juta token input teks** dan **US$1,50 per 1 juta token output**, termasuk token berpikir. Ketersediaan kuota mengikuti akun dan proyek API. [Spesifikasi model](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite) · [Harga Gemini API](https://ai.google.dev/gemini-api/docs/pricing#gemini-3.1-flash-lite)

Sebagai ilustrasi tier berbayar, **100 permintaan** dengan rata-rata **2.000 token input** dan **1.000 token output yang ditagihkan** per permintaan berjumlah sekitar **US$0,20**. Hitung kembali setelah jumlah token aktual diketahui. Gunakan data fiktif untuk uji kuota gratis, karena Google mencantumkan penggunaan data tier gratis untuk peningkatan produknya. [Harga dan ketentuan data Gemini API](https://ai.google.dev/gemini-api/docs/pricing#gemini-3.1-flash-lite)

| Fitur | Cara membatasi penggunaan |
|---|---|
| Rekomendasi proyek | Kirim ringkasan minat dan batasi jumlah ide dalam skema hasil. |
| Roadmap dan materi | Hasilkan ketika proyek serta kemampuan awal sudah dipilih. Simpan hasil yang valid dan baca ulang dari database saat pengguna kembali. |
| Petunjuk | Panggil saat diminta. Kirim tujuan, konteks misi aktif, dan kendala yang disampaikan pengguna. |
| Diagnosis | Catat durasi, token yang dilaporkan penyedia, dan kategori kegagalan. Gunakan hasil uji untuk menentukan batas permintaan dan anggaran. |

Validasi bentuk dan isi minimum respons sebelum menyimpan. Saat permintaan gagal, tampilkan opsi mencoba lagi. Roadmap yang sudah tersimpan dan pencatatan progres tetap dapat digunakan. Uji alur inti dengan data contoh sebelum mengaktifkan panggilan Gemini agar iterasi UI tidak menghabiskan kuota.

## 5. Konfigurasi lokal

Simpan nilai asli di `.env.local` dan contoh berikut di `.env.example`.

```dotenv
DATABASE_URL=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.1-flash-lite
```

`DATABASE_URL`, `BETTER_AUTH_SECRET`, dan `GEMINI_API_KEY` adalah konfigurasi server. Pastikan konfigurasi migrasi memuat lingkungan yang sama saat dijalankan dari CLI. [Konfigurasi Better Auth](https://better-auth.com/docs/installation)

Setelah proyek diinisialisasi dan database pengembangan dikonfigurasi, gunakan `npm run dev` untuk menjalankan Next.js. Gunakan `npm run build` untuk mengecek hasil build, lalu jalankan lint dan tes sesuai skrip yang tersedia di `package.json`. [Instalasi Next.js](https://nextjs.org/docs/app/getting-started/installation)

## 6. Urutan implementasi dan verifikasi

| Tahap | Hasil yang perlu dibuktikan |
|---|---|
| Inisialisasi Next.js | Aplikasi lokal bisa dibuka dan build berhasil. |
| Supabase dan Better Auth | Migrasi dapat diterapkan di database pengembangan. Akun dapat dibuat, masuk, keluar, dan kembali masuk. |
| Alur proyek dengan data contoh | Pengguna dapat memilih proyek checklist, membuka misi, menandainya selesai, lalu menemukan misi berikutnya setelah masuk kembali. |
| Integrasi Gemini | Rekomendasi, roadmap, dan petunjuk valid dapat ditampilkan. Ketika AI gagal, pengguna bisa mencoba lagi tanpa kehilangan data tersimpan. |
| Uji kepemilikan dan progres | Dua akun hanya dapat mengakses proyek masing-masing. Penyelesaian misi berulang tetap dihitung satu kali. |

`PRD.md` menjadi acuan kebutuhan produk dan `AGENTS.md` menjadi panduan kerja di repo. Dokumen ini mencatat rancangan stack. Struktur folder dan perintah spesifik repo dapat dikonfirmasi setelah inisialisasi, sedangkan biaya dan akses AI dapat dikonfirmasi melalui pengujian dengan akun pengembang.
