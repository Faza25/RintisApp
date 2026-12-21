# Design System & UI Guidelines — Rintis

**Versi 0.1 · Panduan implementasi antarmuka MVP**

Rintis membantu mahasiswa pemula mengubah minat menjadi proyek web, lalu menyelesaikannya melalui misi kecil. Antarmuka harus membuat pengguna bisa menjawab tiga pertanyaan di setiap tahap. Apa yang sedang kubuat? Apa yang perlu kulakukan berikutnya? Bagaimana aku tahu hasilnya sudah berhasil?

| Acuan | Fungsi |
|---|---|
| [PRD.md](./PRD.md) | Cakupan produk, alur pengguna, dan kriteria penerimaan. |
| [TECH_STACK.md](./TECH_STACK.md) | Rancangan implementasi aplikasi pada Next.js. |
| [AGENTS.md](./AGENTS.md) | Panduan kerja saat mengubah repo. |
| [Desain Figma](https://www.figma.com/design/bIHyw6jBoQo7HmzC8pIk7z?node-id=3-28) | Referensi visual desktop. Gunakan nama **Rintis** di antarmuka. Sebagian frame Figma masih menampilkan nama kerja sebelumnya. |

## 1. Arah desain

- Gunakan panel navy, permukaan putih, dan aksen Glacier Blue dari prototipe. Motif anak tangga dapat menemani pengenalan produk atau menandai perjalanan belajar.
- Beri satu tindakan utama pada setiap layar. Tempatkan tindakan mendukung seperti **Minta petunjuk** atau **Lihat roadmap** dekat dengan konten yang relevan.
- Tampilkan kemajuan bersama hasil yang dicapai. Contohnya, **1 dari 3 misi selesai** diikuti **Daftar bahanmu sekarang bisa dicentang**.
- Pertahankan urutan dan posisi tindakan yang konsisten dari satu misi ke misi berikutnya.

## 2. Warna Glacier Blue

| Variabel | Nilai | Penggunaan |
|---|---|---|
| `--glacier-midnight` | `#0A1F44` | Teks utama dan panel merek gelap. |
| `--glacier-deep` | `#0D3E7C` | Latar tombol utama dengan teks putih, tautan pada permukaan terang, dan batas kontrol saat perlu lebih tegas. |
| `--glacier-blue` | `#1579E6` | Isi indikator progres dan garis fokus pada permukaan terang. |
| `--glacier-sky` | `#5BAFF9` | Sorotan tahap aktif dan garis fokus pada panel navy. |
| `--glacier-frost` | `#B9DEFF` | Latar pilihan aktif dengan teks navy dan label **Dipilih**. |
| `--glacier-ice` | `#EAF6FF` | Latar kartu materi, petunjuk, dan kolom formulir. |
| `--surface` | `#FFFFFF` | Latar konten utama dan label tombol utama. |
| `--feedback-error` | `#B42318` | Teks kesalahan pada permukaan putih atau Ice, disertai pesan yang menjelaskan tindakan berikutnya. |

Gunakan Midnight untuk teks di permukaan putih, Ice, atau Frost. Pakai Deep dan garis bawah untuk tautan di dalam teks. Pada panel navy, gunakan putih untuk isi utama dan Sky untuk aksen atau status yang disertai label. Saat kontrol berbatas perlu terlihat jelas, gunakan batas Deep. Pada permukaan terang, gunakan garis fokus Blue dengan jarak dari tepi kontrol agar tetap terlihat di sekitar tombol gelap.

## 3. Tipografi dan jarak

Gunakan **Inter** dengan fallback `system-ui, sans-serif`. Untuk contoh kode, gunakan `ui-monospace, monospace`. Ukuran di bawah adalah usulan implementasi awal, dalam piksel CSS.

| Elemen | Desktop | Layar sempit | Bobot |
|---|---|---|---|
| Judul panel merek | 44 / 52 | 32 / 40 jika ditampilkan | 700 |
| Judul halaman | 36 / 44 | 28 / 36 | 700 |
| Judul bagian | 24 / 32 | 22 / 28 | 600–700 |
| Isi | 16 / 24 | 16 / 24 | 400 |
| Label formulir dan teks pendukung | 14 / 20 | 14 / 20 | 400–600 |

Angka pertama adalah ukuran font dan angka kedua adalah tinggi baris. Gunakan skala jarak **4, 8, 12, 16, 24, 32, 48, 64**. Patokan awalnya 16 px antar kolom formulir, 24 px antarbagian, dan radius 10 px untuk kontrol serta 12–16 px untuk kartu.

## 4. Layout dan responsivitas

| Ukuran layar | Aturan tampilan |
|---|---|
| Di bawah 768 px | Gunakan satu kolom dengan margin 16 px. Tampilkan identitas Rintis secara ringkas di atas konten. Formulir dan misi muncul lebih dulu daripada panel merek. Tombol utama dapat memenuhi lebar kolom. |
| 768–1023 px | Pertahankan satu kolom, pusatkan konten, dan gunakan margin minimal 24 px. Beri ruang lebih untuk contoh kode dan pilihan proyek. |
| Mulai 1024 px | Gunakan layout dua panel seperti Figma. Panel kiri sekitar sepertiga lebar tampilan. Pusatkan form di panel kanan dengan lebar sekitar 424 px. Batasi kolom materi atau roadmap sekitar 640 px agar mudah dibaca. |

Biarkan tinggi halaman mengikuti isi. Pada layar sempit, satu blok kode boleh digulir secara horizontal di dalam kontainernya. Judul, label, pesan kesalahan, dan tombol tetap harus muat di lebar halaman.

## 5. Komponen bersama

| Komponen | Isi dan perilaku |
|---|---|
| Tombol utama | Gunakan Deep dengan teks putih, label kata kerja, dan tinggi minimal 44 px. Saat mengirim, ganti label sesuai proses dan tahan pengiriman ulang hingga status diketahui. |
| Tindakan sekunder | Gunakan tombol sekunder untuk aksi seperti **Minta petunjuk** dan tautan untuk perpindahan seperti **Sudah punya akun? Masuk**. |
| Input dan textarea | Label tetap terlihat di atas bidang. Gunakan placeholder sebagai contoh. Tempatkan bantuan dan pesan validasi di dekat input terkait. |
| Kartu pilihan | Tampilkan judul proyek, alasan rekomendasi, dan hasil akhir. Gunakan kontrol pilihan tunggal dengan status visual dan teks **Dipilih**. |
| Kartu misi | Tampilkan nama misi, hasil yang akan dibuat, dan status. Gunakan urutan angka hanya untuk membantu membaca roadmap. |
| Indikator progres | Tampilkan jumlah misi selesai beserta teks yang menjelaskan hasil terakhir. Berikan nama yang dapat dibaca pembaca layar. |
| Panel petunjuk | Tampilkan bantuan di halaman misi. Sebutkan langkah kecil yang bisa segera dicoba dan pertahankan akses ke instruksi misi. |
| Contoh kode | Gunakan blok berkode dengan label bahasa, teks monospaced, dan area gulir bila perlu. |
| Pesan proses dan kesalahan | Jelaskan apa yang sedang diproses atau gagal serta tindakan selanjutnya. Pertahankan posisi pengguna dan input yang sudah diterima. |

## 6. Panduan per layar

Label tindakan pada tabel ini merupakan usulan microcopy untuk implementasi.

| Layar | Informasi dan interaksi utama | Aksi utama |
|---|---|---|
| **Daftar** | Nama panggilan, email, kata sandi, dan tautan **Masuk**. Setelah berhasil, buka eksplorasi minat. | **Buat akun** |
| **Masuk** | Email, kata sandi, dan tautan **Daftar**. Setelah berhasil, buka tahap yang sesuai dengan progres akun. | **Masuk** |
| **Eksplorasi minat** | Pertanyaan **“Apa yang kamu suka lakukan atau ingin kamu permudah?”**, contoh singkat, dan area cerita. Tampilkan klarifikasi jika konteks masih kurang. | **Temukan ide proyek** |
| **Pilihan proyek** | Daftar ide, alasan relevansi, dan fungsi yang akan dibuat. Sediakan cara menambah konteks dan meminta saran lain. | **Pilih proyek** |
| **Kemampuan awal** | Pertanyaan yang mengacu pada proyek terpilih. Contohnya, **“Kamu sudah bisa menampilkan daftar bahan dengan HTML?”** | **Susun roadmap** |
| **Roadmap** | Judul dan tujuan proyek, urutan misi, serta hasil yang diharapkan dari masing-masing misi. | **Mulai misi pertama** atau **Lanjutkan misi** |
| **Misi dan petunjuk** | Susun konsep, contoh, dan tantangan secara berurutan. Tampilkan **Minta petunjuk** dekat tantangan. | **Cek hasil misiku** |
| **Pengecekan hasil** | Jelaskan langkah uji. Contohnya, centang Kayu dan Batu, lalu lepas centang Kayu dan pastikan Batu masih tercentang. Pengguna dapat kembali ke misi bila uji belum berhasil. | **Tandai selesai** |
| **Progres** | Jumlah misi selesai, fungsi yang terakhir dibuat, dan nama misi berikutnya. | **Lanjutkan misi** |
| **Proyek selesai** | Tampilkan tujuan awal, fungsi yang berhasil dibuat, dan kemampuan yang dipraktikkan. | **Lihat ulang roadmap** |

## 7. Keadaan antarmuka dan microcopy

| Keadaan | Tampilan dan contoh |
|---|---|
| Memuat rekomendasi atau roadmap | Tampilkan status seperti **Sedang menyusun roadmap…** dekat area hasil. Pertahankan pilihan proyek serta kemampuan awal. |
| Permintaan AI gagal | Gunakan pesan seperti **Roadmap belum berhasil dibuat. Pilihan proyekmu sudah tersimpan.** Tampilkan **Coba lagi** pada area yang sama. |
| Belum ada proyek atau roadmap | Jelaskan tahap awal yang tersedia, misalnya **Mulai dengan menceritakan minatmu**, lalu buka langkah yang sesuai. |
| Validasi form | Pada email yang tidak sesuai format, tampilkan **Masukkan alamat email yang valid** di bawah input. |
| Login gagal | Tampilkan pesan umum seperti **Email atau kata sandi belum cocok**. Pengguna dapat mengecek isian dan mencoba lagi. |
| Progres sedang disimpan | Tampilkan **Menyimpan progres…** dan pertahankan posisi di langkah pengecekan. |
| Penyimpanan gagal | Gunakan **Progres belum tersimpan. Coba lagi.** Tampilkan tombol untuk mengulangi penyimpanan. |
| Misi tersimpan | Tampilkan **Misi selesai** bersama hasil yang baru dicapai dan aksi untuk melanjutkan. |
| Semua misi selesai | Tampilkan **Proyekmu selesai** serta ringkasan fungsi yang bisa dicoba. |

## 8. Aksesibilitas dan pemeriksaan desain

- Gunakan label yang terhubung ke input dan sediakan urutan fokus sesuai urutan baca. Tampilkan fokus yang terlihat pada field, tautan, kartu pilihan, dan tombol.
- Hubungkan pesan kesalahan ke input terkait. Umumkan perubahan status penting seperti roadmap siap atau progres tersimpan melalui area status yang dapat dibaca pembaca layar.
- Sertakan teks untuk status seperti **Dipilih**, **Sedang dikerjakan**, dan **Selesai**. Pastikan pilihan dapat diubah menggunakan keyboard.
- Gunakan pasangan warna berkontras jelas dan cek ulang dalam implementasi, termasuk ketika kontrol mendapat fokus atau menampilkan pesan.
- Tinjau Daftar dan Masuk terlebih dahulu pada lebar uji 360, 768, dan 1440 px. Coba formulir menggunakan keyboard. Periksa tampilan pesan saat gagal dan saat masuk ke alur belajar.
- Uji alur checklist Minecraft dari rekomendasi hingga progres. Pastikan hasil misi dan tombol berikutnya mudah ditemukan, termasuk setelah halaman dimuat ulang.

Ukuran, breakpoint, microcopy, dan warna kesalahan di atas merupakan titik awal implementasi. Referensi Figma saat ini adalah desain desktop. Tampilan responsif perlu diperiksa setelah dibangun.
