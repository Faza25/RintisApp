# Rintis

Platform belajar melalui proyek dan misi kecil.

Better Auth mengelola akun email dan kata sandi serta sesi di PostgreSQL Supabase. Akun baru membuka [Eksplorasi minat](http://localhost:3000/minat). Setelah cerita tersimpan, Rintis membuka [Pilihan proyek](http://localhost:3000/proyek) dengan tiga rekomendasi web dasar dari katalog lokal. Setiap kartu menjelaskan alasan dan hasil akhir. **Pilih proyek** menyimpan satu pilihan untuk akun yang masuk. Setelah memilih proyek, pengguna masuk ke [Kemampuan awal](http://localhost:3000/kemampuan-awal). Saat masuk kembali, Rintis membuka roadmap jika tersedia. Jika belum ada, pengguna kembali ke tahap penyiapan sesuai data yang sudah tersimpan.

**Tambah konteks / saran lain** membuka kembali cerita. Ubah cerita untuk memperbarui rekomendasi atau pilih **Minta saran lain** untuk melihat alternatif. Mengirim ulang cerita mengganti daftar dan mengosongkan pilihan lama. Mengganti proyek juga mengosongkan jawaban kemampuan awal.

Pada langkah ketiga, pilih satu dari tiga jawaban sesuai pengalamanmu. **Susun roadmap** menyimpan jawaban dan membuka [Roadmap](http://localhost:3000/roadmap). Tiga misi disusun dari templat lokal berdasarkan proyek dan kemampuan. Jalankan `npm run db:migrate` untuk menerapkan migrasi 004 pada lingkungan yang belum diperbarui.

**Mulai misi pertama** membuka tantangan, contoh kode, dan cara memeriksa hasil. Setelah mencobanya di proyek sendiri, centang konfirmasi dan pilih **Tandai misi selesai**. **Lanjutkan misi** membuka misi pertama yang belum selesai. Setelah tiga misi selesai, halaman menampilkan ringkasan. Menyusun ulang proyek dan tingkat kemampuan yang sama pada daftar rekomendasi yang sama mempertahankan progres. Meminta rekomendasi baru memulai pilihan baru. Belum ada halaman riwayat roadmap.

## Pengembangan lokal

1. Gunakan Node.js 22.20.0 dan jalankan `npm install`.
2. Jika belum ada, salin `.env.example` ke `.env.local`. Isi `BETTER_AUTH_SECRET` dengan nilai acak dari `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Gunakan nilai tetap dan simpan hanya di server.
3. Di [Connect Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres), salin URI **Session pooler** atau **Direct connection** ke `DATABASE_URL`. Ganti placeholder kata sandi dengan kata sandi database yang sudah di-URL-encode. Hindari transaction pooler karena aplikasi mengatur search_path per koneksi. Koneksi jarak jauh menggunakan TLS dengan verifikasi nama host. Untuk host Supabase, aplikasi memakai [sertifikat publik Supabase Root 2021](https://supabase-downloads.s3-ap-southeast-1.amazonaws.com/prod/ssl/prod-ca-2021.crt) di `db/supabase-ca.crt`. Jika proyek memakai CA lain, tambahkan `?sslrootcert=C:/lokasi/prod-ca.pem` pada URI.
4. Jalankan `npm run db:migrate` untuk menerapkan SQL di `db/migrations` ke skema privat `rintis_auth`. Biarkan skema ini di luar daftar skema Data API Supabase. Perintah mencatat migrasi dalam transaksi dan melewati file yang sudah diterapkan. SQL awal dihasilkan oleh `node scripts/generate-auth.mjs` pada PostgreSQL sementara. Skrip menolak menimpa SQL yang ada. Simpan perubahan berikutnya sebagai file bernomor baru.
5. Jalankan `npm run dev` dan buka [Daftar](http://localhost:3000/register) atau [Masuk](http://localhost:3000/login). Gunakan alamat yang sama dengan `BETTER_AUTH_URL`. Tanpa konfigurasi, endpoint akun mengembalikan 503.

## Masuk dengan Google, GitHub, dan Facebook

Buat aplikasi OAuth untuk setiap penyedia yang ingin diaktifkan. Daftarkan URL callback berikut di pengaturan aplikasi penyedia. Untuk produksi, ganti `http://localhost:3000` dengan alamat HTTPS aplikasi yang sama dengan `BETTER_AUTH_URL`.

| Penyedia | URL callback lokal | Variabel server |
|---|---|---|
| [Google](https://better-auth.com/docs/authentication/google) | `http://localhost:3000/api/auth/callback/google` | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| [GitHub](https://better-auth.com/docs/authentication/github) | `http://localhost:3000/api/auth/callback/github` | `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` |
| [Facebook](https://better-auth.com/docs/authentication/facebook) | `http://localhost:3000/api/auth/callback/facebook` | `FACEBOOK_CLIENT_ID` (App ID), `FACEBOOK_CLIENT_SECRET` (App Secret) |

Salin pasangan variabel dari `.env.example` ke `.env.local`, isi nilainya dan mulai ulang server. Simpan rahasia hanya di server. Tiap tombol aktif setelah kedua variabel penyedianya terisi. Jika penyedia tidak memberikan alamat email atau akun lama tidak dapat ditautkan, gunakan cara masuk sebelumnya.

Playwright memeriksa URL otorisasi serta pembatalan untuk ketiga penyedia dan menyimulasikan pendaftaran serta masuk ulang melalui GitHub. Untuk memeriksa kredensial asli, coba masuk dengan akun uji di setiap penyedia yang diaktifkan.

## Verifikasi email dan pemulihan kata sandi

Untuk mengaktifkan pendaftaran email dan **Lupa kata sandi?**, isi `RESEND_API_KEY` dan `EMAIL_FROM` di konfigurasi server, lalu mulai ulang aplikasi. Gunakan alamat pengirim dari domain yang sudah diverifikasi di [Resend](https://resend.com/docs/api-reference/emails/send-email), misalnya `Rintis <akun@domainmu.id>`. Pastikan `BETTER_AUTH_URL` mengarah ke alamat aplikasi yang dapat dibuka penerima. Tanpa konfigurasi email, pendaftaran dengan kata sandi, pengiriman ulang kode, dan permintaan pemulihan mengembalikan 503.

Jika pengirim masih memakai `onboarding@resend.dev`, hanya alamat pemilik akun Resend yang bisa menerima email uji. Untuk penerima lain, [verifikasi domain di Resend](https://resend.com/domains), ganti `EMAIL_FROM` di `.env.local` dengan alamat pada domain tersebut, lalu mulai ulang server. Pastikan kunci API diizinkan mengirim dari domain itu. Gunakan **Masuk** untuk melanjutkan verifikasi akun yang sudah dibuat. Pengiriman ulang tidak mengatasi pembatasan domain.

Setelah daftar, masukkan kode 6 angka dari email dalam 10 menit untuk membuka **Eksplorasi minat**. Setiap kode hanya bisa dipakai sekali dan dibatasi tiga percobaan. **Kirim ulang kode** mengganti kode sebelumnya. Jika halaman tertutup, gunakan **Masuk** dengan email dan kata sandi yang sudah didaftarkan. Akun lama yang emailnya belum terverifikasi juga akan diminta memasukkan kode saat masuk dengan kata sandi. Skema yang ada sudah mendukung verifikasi.

Tautan berlaku 30 menit dan hanya bisa digunakan sekali. Setelah perubahan berhasil, pengguna harus masuk kembali. Pengiriman berlangsung di latar belakang. Periksa log server jika email gagal terkirim. Playwright menggunakan kotak masuk simulasi lokal.

## Pemeriksaan

- `npm run lint` menjalankan ESLint.
- `npm run build` memeriksa TypeScript dan membuat build produksi.
- `npm test` membuat build produksi dan menjalankan Playwright dengan Microsoft Edge pada port 3100. Tes memakai database PGlite sementara dan rahasia sesi terpisah. Tangkapan layar tersimpan di `test-results/`.
