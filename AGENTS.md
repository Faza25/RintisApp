# AGENTS.md — Rintis

Panduan ini berlaku untuk pekerjaan di repo Rintis. Rintis adalah platform belajar pemrograman web untuk mahasiswa pemula. Pengguna memilih proyek dari minatnya, mendapat roadmap sesuai kemampuan awal, dan mengerjakan misi sampai fungsi utama proyek bekerja.

## Sebelum mengubah kode

- Baca [PRD.md](./PRD.md) untuk memahami cakupan MVP, alur pengguna, dan kriteria penerimaan yang berkaitan dengan tugas.
- Untuk perubahan UI, baca `DESIGN.md` jika sudah tersedia. Gunakan prototipe Figma yang ditautkan di PRD sebagai referensi desain awal. Gunakan nama **Rintis** di antarmuka.
- Periksa struktur repo, konfigurasi, dan kode yang sudah ada. Gunakan konvensi serta perintah yang ditemukan di repo. Tambahkan perintah setup, pengembangan, lint, build, dan tes ke dokumentasi setelah perintahnya tersedia dan terverifikasi.
- Perlakukan keputusan yang ditandai sebagai usulan atau terbuka di PRD sesuai statusnya. Jumlah proyek aktif, pilihan stack, dan penyedia model AI masih memerlukan keputusan produk.

## Aturan produk

- Untuk alur pengguna baru, susun roadmap setelah pengguna memilih proyek dan menjelaskan kemampuan awal. Batasi rekomendasi MVP pada proyek web dasar.
- Setiap misi mencantumkan hasil yang dapat dicoba dan kriteria yang dapat diperiksa sendiri. Pengguna mengonfirmasi penyelesaian setelah mencoba hasil di proyeknya.
- Hitung satu misi selesai satu kali meski permintaan diulang. Perbarui progres yang ditampilkan setelah penyimpanan berhasil. Tombol **Lanjutkan misi** membuka misi pertama yang belum selesai.
- Arahkan pengguna yang masuk ke tahap belajar sesuai data tersimpan. Tampilkan ringkasan setelah seluruh misi selesai.
- Ikuti cakupan yang dicatat di PRD saat menambah fitur. Simpan perubahan perilaku produk yang disepakati di dokumen tersebut.

## Cara mengerjakan perubahan

- Buat perubahan melalui alur yang benar-benar digunakan pengguna. Gunakan kembali komponen dan logika yang sesuai dengan tugas, serta pertahankan perilaku yang diandalkan pemanggil lain.
- Gunakan bahasa Indonesia pada antarmuka. Untuk tampilan baru, ikuti palet Glacier Blue dan tipografi Inter. Gunakan label tindakan yang jelas dan status yang bisa dibaca melalui teks.
- Untuk formulir dan permintaan jaringan, tangani masukan tidak valid, proses yang sedang berlangsung, kegagalan, dan hasil berhasil. Pertahankan data yang sudah tersimpan saat pengguna mencoba lagi.
- Jaga data akun, proyek, dan progres agar hanya dapat diakses oleh pemiliknya. Lakukan pemeriksaan kepemilikan di server pada operasi baca dan tulis.

## Integrasi AI

- Simpan kunci API di konfigurasi server. Kirim ke model hanya konteks belajar yang dibutuhkan, seperti minat, proyek pilihan, kemampuan awal, atau kendala pada misi aktif.
- Validasi keluaran sebelum menampilkan saran atau menyimpan roadmap. Periksa bahwa daftar misi terisi, urut, dan tiap misi memiliki hasil praktik serta kriteria selesai.
- Gunakan petunjuk AI untuk membantu satu langkah berikutnya. Simpan status penyelesaian melalui konfirmasi pengguna.
- Saat layanan AI gagal, tampilkan opsi **Coba lagi** dan pertahankan data yang sudah tersimpan. Roadmap yang tersimpan tetap dapat dibuka dan progres tetap dapat diperbarui.

## Verifikasi sebelum menyelesaikan tugas

- Jalankan lint, build, atau tes yang relevan dan tersedia di repo. Untuk perubahan alur, coba lewat halaman atau API yang digunakan fitur tersebut.
- Untuk akun, cek bahwa pengguna yang masuk kembali diarahkan ke tahap belajar yang sesuai. Untuk progres, tandai misi yang sama dua kali, muat ulang halaman, dan cek jumlah misi selesai serta tujuan tombol **Lanjutkan misi**.
- Untuk perubahan AI, cek keluaran valid, keluaran tidak valid, dan kegagalan layanan. Pastikan pengguna bisa mencoba lagi serta membuka data yang telah disimpan.
- Laporkan perubahan, hasil verifikasi yang benar-benar dijalankan, dan pemeriksaan yang masih tertunda.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
