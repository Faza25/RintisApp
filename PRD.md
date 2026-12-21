# Product Requirements Document — Rintis

**Versi 0.1 · Draf MVP · 15 Desember 2026**

Rintis membantu mahasiswa pemula belajar pemrograman web dengan menyelesaikan proyek kecil yang berangkat dari minat mereka.

| Bagian | Isi |
|---|---|
| 1–5 | Ringkasan produk, masalah, tujuan, target pengguna, dan persona |
| 6–9 | Cakupan MVP, fitur inti, user stories, dan user flow |
| 10–15 | Kebutuhan fungsional dan nonfungsional, aturan produk, AI, gamifikasi, serta desain |
| 16–19 | Kriteria penerimaan, metrik keberhasilan, risiko, serta tahapan pengembangan |

Draf ini menggunakan keputusan dari diskusi Rintis sebagai dasar. Ketentuan yang belum diputuskan, seperti jumlah proyek aktif, target uji coba, dan pilihan penyedia AI, ditandai sebagai usulan atau keputusan terbuka.

## 1. Product Overview

**Rintis** adalah platform web untuk belajar pemrograman melalui proyek. Pengguna yang masih bingung menentukan tujuan belajar dapat berangkat dari hobi, kegiatan, atau masalah kecil yang ingin ia selesaikan. AI menyarankan beberapa proyek dan menjelaskan alasan tiap ide cocok dengan minat tersebut.

Setelah pengguna memilih proyek dan menjelaskan kemampuan awalnya, Rintis menyusun roadmap berisi misi yang saling menyambung. Tiap misi punya contoh singkat, tantangan, dan cara mengecek hasil. Pengguna dapat meminta petunjuk AI saat buntu, menyimpan progres di akun, dan melanjutkan hingga fungsi utama proyeknya bisa digunakan.

## 2. Background & Problem Statement

### 2.1 Background

Ide Rintis berangkat dari pengalaman ingin belajar pemrograman tanpa tahu apa yang ingin dibuat. Topiknya terbuka lebar. Tanpa tujuan yang konkret, memilih materi pertama terasa sulit dan belajar mudah tertunda.

Kebingungan bisa muncul lagi setelah pengguna berhasil mengikuti tutorial. Misalnya, pengguna sudah bisa membuat daftar HTML, tetapi belum tahu konsep mana yang diperlukan untuk mengubah daftar itu menjadi checklist yang bisa dipakai.

### 2.2 Problem Statement

Mahasiswa pemula yang belajar pemrograman secara mandiri membutuhkan cara untuk menentukan tujuan proyek, memilih langkah sesuai kemampuan awal, dan mengetahui apa yang perlu dilakukan saat kembali belajar. Ruang masalah ini berasal dari pengalaman yang dibahas selama perancangan. Kesesuaiannya dengan target pengguna akan diperiksa melalui uji coba MVP.

## 3. Goals & Objectives

**Tujuan produk** adalah membantu pemula memilih proyek yang ingin dibuat, mulai dari satu langkah yang bisa dilakukan, dan menyelesaikan fungsi utama proyek tersebut melalui misi kecil.

| Objective | Hasil yang dapat diamati |
|---|---|
| Menentukan tujuan konkret | Pengguna memilih proyek dan dapat menyebutkan fungsi utama yang ingin dibuat. |
| Memulai sesuai kemampuan | Pengguna mendapatkan misi pertama yang bisa dikerjakan dengan pengetahuan awal atau materi yang disediakan. |
| Menghasilkan kemajuan yang terlihat | Pengguna dapat mencoba perubahan yang dibuat pada akhir setiap misi. |
| Melanjutkan antar sesi | Pengguna menemukan kembali roadmap, progres, dan misi berikutnya setelah masuk. |
| Menyelesaikan proyek | Pengguna mencoba fungsi utama proyek sesuai kriteria yang ditetapkan di roadmap. |

## 4. Target Audience

Target utama adalah **mahasiswa pemula yang belajar pemrograman web secara mandiri**. Mereka mencakup pengguna yang baru ingin mencoba dan pengguna yang sudah mempelajari dasar seperti HTML, tetapi masih kesulitan menerapkan materi pada proyek sendiri.

Situasi penggunaan yang diprioritaskan adalah memulai dari minat yang sudah dikenal, mengerjakan proyek dalam sesi pendek, dan melanjutkan kembali di sela kegiatan kuliah. Cakupan awal proyek menggunakan HTML, CSS, dan JavaScript dasar sesuai kebutuhan proyek.

## 5. User Persona

**Raka** adalah persona ilustratif, seorang mahasiswa Informatika yang suka Minecraft dan ingin mengerjakan proyek web pertamanya.

| Aspek | Gambaran |
|---|---|
| Kemampuan awal | Bisa menampilkan judul dan daftar dengan HTML. |
| Tujuan | Membuat checklist bahan bangunan Minecraft dan menandai bahan yang sudah tersedia. |
| Kendala | Bisa mengikuti tutorial, tetapi sering bingung menerapkan materi ke proyek sendiri dan lupa harus lanjut dari bagian mana. |
| Kebutuhan | Contoh singkat, tantangan sesuai kemampuan, petunjuk saat buntu, dan progres tersimpan. |
| Tanda berhasil | Pada sesi pertama, Kayu dan Batu bisa dicentang secara terpisah. Pada sesi berikutnya, Raka langsung menemukan misi menambahkan penghitung bahan. |

## 6. Product Scope

### 6.1 Dalam cakupan MVP

- Daftar dan masuk menggunakan email dan kata sandi.
- Pengguna juga bisa mendaftar atau masuk dengan Google, GitHub, atau Facebook. Setelah berhasil, pengguna melanjutkan ke tahap belajar yang sama seperti saat masuk dengan email.
- Dari halaman Masuk, pengguna bisa meminta tautan sekali pakai melalui email untuk membuat kata sandi baru. Setelah berhasil, sesi lama berakhir dan pengguna masuk kembali.
- Eksplorasi minat dan rekomendasi proyek web sederhana dengan AI.
- Pemilihan proyek dan cek kemampuan awal.
- Roadmap personal berisi urutan misi, hasil, dan kriteria selesai.
- Materi singkat, contoh, tantangan, dan petunjuk AI.
- Pengecekan mandiri, penyimpanan progres, kelanjutan belajar, dan ringkasan proyek selesai.

### 6.2 Di luar cakupan MVP

- Jalur pengembangan aplikasi mobile, data science, atau topik di luar web dasar.
- Editor kode bawaan dan penilaian kode otomatis. Pengguna memakai editor pilihannya dan menguji hasil sesuai instruksi.
- XP, level, streak, badge, dan leaderboard.

**Usulan batas MVP:** satu proyek aktif per akun agar proses menyimpan roadmap dan melanjutkan sesi tetap sederhana. Cakupan beberapa proyek aktif masih terbuka untuk versi berikutnya.

## 7. Core Features

| Fitur | Pengalaman pengguna |
|---|---|
| Eksplorasi minat | Menulis hobi atau masalah yang ingin dipermudah dan menjawab pertanyaan klarifikasi bila perlu. |
| Rekomendasi dan pemilihan proyek | Melihat beberapa ide beserta alasannya, memilih satu, atau menjelaskan kenapa perlu saran lain. |
| Cek kemampuan awal | Menjelaskan bagian proyek yang sudah bisa dikerjakan sendiri. |
| Roadmap personal | Melihat misi berurutan, fitur proyek yang dibangun di tiap misi, dan kriteria keberhasilan. |
| Misi belajar dan petunjuk AI | Membaca materi pendek, melihat contoh, mengerjakan tantangan, dan meminta bantuan kontekstual. |
| Pengecekan dan penyelesaian | Menguji hasil di proyek lalu menekan **Tandai selesai** jika kriteria terpenuhi. |
| Progres dan kelanjutan belajar | Melihat jumlah misi selesai, membuka misi berikutnya, dan melihat ringkasan hasil ketika proyek selesai. |

Pendaftaran dan login mendukung ketujuh fitur tersebut dengan menghubungkan proyek dan progres ke akun pengguna.

## 8. User Stories

| ID | Sebagai pengguna, saya ingin… | Agar saya bisa… |
|---|---|---|
| US-01 | Mendaftar dan masuk kembali dengan email | Membuka proyek dan progres yang tersimpan. |
| US-02 | Menceritakan minat dan meminta saran proyek lain bila perlu | Menemukan proyek yang ingin saya kerjakan. |
| US-03 | Memilih proyek dan menjelaskan kemampuan awal saya | Mendapat roadmap dengan titik mulai yang sesuai. |
| US-04 | Melihat urutan dan hasil tiap misi | Mengetahui langkah pertama serta kaitannya dengan tujuan proyek. |
| US-05 | Mencoba tantangan dan meminta petunjuk | Lanjut bekerja saat saya menemui kesulitan. |
| US-06 | Menguji hasil lalu menandai misi selesai | Mencatat pekerjaan yang sudah berfungsi. |
| US-07 | Melihat progres dan membuka misi berikutnya setelah kembali | Melanjutkan dari posisi terakhir. |
| US-08 | Melihat ringkasan setelah misi terakhir | Mengetahui fungsi yang sudah saya buat dan kemampuan yang saya praktikkan. |

## 9. User Flow

### 9.1 Pengguna baru

1. Pilih **Daftar**, isi nama panggilan, email, dan kata sandi.
2. Ceritakan minat, baca rekomendasi AI, lalu pilih proyek. Jika ide kurang cocok, tambahkan konteks dan minta ide lain.
3. Jawab pertanyaan kemampuan awal terkait proyek pilihan.
4. Buka roadmap yang dihasilkan dan pilih **Mulai misi pertama**.
5. Pelajari contoh dan kerjakan tantangan di editor sendiri. Gunakan **Minta petunjuk** saat diperlukan.
6. Coba hasilnya. Jika kriteria belum terpenuhi, lanjutkan latihan atau buka petunjuk. Jika sudah, pilih **Tandai selesai**.
7. Ulangi hingga semua misi selesai, lalu buka ringkasan proyek.

### 9.2 Pengguna yang kembali

Setelah **Masuk**, pengguna tanpa roadmap melanjutkan tahap penyiapan yang sudah tersimpan. Pengguna dengan proyek aktif melihat progres dan tombol **Lanjutkan misi**. Pengguna yang telah menyelesaikan proyek melihat ringkasan hasilnya.

### 9.3 Saat AI gagal memberi hasil

Rintis menampilkan pesan yang menyatakan proses belum berhasil serta aksi **Coba lagi**. Data yang sudah diterima, seperti minat, proyek pilihan, atau kemampuan awal, tetap tersedia. Pengguna yang sudah memiliki roadmap dapat membuka materi dan menyimpan progres meskipun layanan petunjuk AI sedang terganggu.

## 10. Functional Requirements

| ID | Kebutuhan | Perilaku yang diwajibkan |
|---|---|---|
| FR-01 | Daftar dan masuk | Rintis menerima nama panggilan, email, dan kata sandi saat daftar. Login dengan kredensial valid membuka akun dan mengarahkan pengguna sesuai status belajarnya. Input tidak valid mendapat pesan yang dapat ditindaklanjuti. |
| FR-02 | Eksplorasi minat | Pengguna dapat mengirim dan memperbarui deskripsi minat. Data penyiapan yang diterima dapat dibuka kembali dari akun. |
| FR-03 | Rekomendasi proyek | Rintis menampilkan ide, alasan relevansi, dan hasil utama tiap proyek. Pengguna dapat memilih satu atau meminta saran ulang dengan konteks tambahan. |
| FR-04 | Kemampuan awal | Rintis menyimpan jawaban tentang kemampuan pengguna terkait proyek yang sudah dipilih. |
| FR-05 | Pembuatan roadmap | Roadmap yang lolos validasi disimpan bersama proyek. Tiap misi punya judul, posisi, konsep, target praktik, dan kriteria selesai. |
| FR-06 | Detail misi | Rintis menyediakan materi pendek, contoh, tantangan, dan langkah pengecekan pada halaman misi. |
| FR-07 | Petunjuk AI | Pengguna dapat meminta petunjuk berdasarkan misi aktif dan kesulitan yang ia jelaskan. |
| FR-08 | Penyelesaian misi | Rintis menyimpan penyelesaian setelah pengguna mengonfirmasi hasilnya. Pengiriman ulang untuk misi yang sama tetap menghasilkan satu status selesai. |
| FR-09 | Progres dan lanjut belajar | Progres dihitung dari misi selesai pada roadmap pengguna. Tombol lanjut membuka misi pertama yang belum selesai. |
| FR-10 | Ringkasan proyek | Setelah seluruh misi selesai, Rintis menampilkan tujuan awal, hasil utama, dan kemampuan yang dipraktikkan. |
| FR-11 | Penanganan kegagalan AI | Kegagalan atau keluaran yang tidak valid memunculkan pilihan mencoba lagi dan mempertahankan data yang telah disimpan. |

## 11. Non-Functional Requirements

| Aspek | Kebutuhan MVP |
|---|---|
| Kemudahan penggunaan | Gunakan bahasa Indonesia yang mudah dipahami. Jelaskan istilah teknis saat pertama dipakai dalam misi. |
| Aksesibilitas | Form memiliki label, fokus keyboard terlihat, pesan kesalahan berada dekat input, dan status misi memiliki teks yang terbaca. |
| Perangkat | Desain desktop menjadi referensi awal. Sebagai usulan implementasi, formulir dan navigasi misi juga perlu tetap terbaca pada layar ponsel. |
| Waktu respons | Tampilkan status proses selama rekomendasi, roadmap, atau petunjuk sedang dibuat. Tolok ukur waktu respons ditetapkan setelah model diuji. |
| Keandalan | Roadmap dan progres yang sudah tersimpan dapat dibuka saat AI tidak tersedia. Tampilkan status berhasil setelah penyimpanan dikonfirmasi. |
| Keamanan dan privasi | Data proyek dan progres hanya bisa dibuka pemilik akun. Kata sandi disimpan dalam bentuk hash dan kunci API tersedia di server. Data yang dikirim ke model dibatasi pada konteks belajar yang relevan. |
| Pemantauan | Catat durasi serta kategori kegagalan permintaan AI untuk evaluasi, dengan membatasi pencatatan data pribadi. |

## 12. Business Rules

1. Pengguna memilih sendiri proyek yang ingin dibuat. Pembuatan roadmap dimulai setelah proyek dan kemampuan awal ditetapkan.
2. Roadmap mengurutkan misi berdasarkan kebutuhan proyek dan bekal awal pengguna. Setiap misi menghasilkan perubahan yang dapat dicoba.
3. Misi selesai setelah pengguna menjalankan pemeriksaan dan mengonfirmasi hasilnya. Pengecekan tersebut bersifat mandiri.
4. Penyelesaian misi yang sama dihitung satu kali. Progres ditampilkan sebagai jumlah misi selesai dibanding jumlah seluruh misi.
5. Proyek berstatus selesai ketika seluruh misi pada roadmap telah ditandai selesai.
6. Saran ulang sebelum pemilihan proyek dapat menggunakan minat yang sudah diisi. Roadmap yang telah tersimpan tetap menjadi acuan progres aktif.

## 13. AI Integration

| Penggunaan | Input | Output |
|---|---|---|
| Klarifikasi minat | Minat dan jawaban sebelumnya | Pertanyaan singkat yang membantu memperjelas ide. |
| Rekomendasi proyek | Minat, konteks tambahan, dan batas web dasar | Beberapa ide, alasan relevansi, dan fungsi utama yang bisa diwujudkan. |
| Roadmap dan materi | Proyek pilihan serta kemampuan awal | Misi berurutan, konsep, materi singkat, contoh, tantangan, dan kriteria selesai. |
| Petunjuk misi | Tujuan misi, instruksi, dan kesulitan pengguna | Petunjuk untuk satu langkah yang bisa segera dicoba. |

Rintis memeriksa struktur keluaran sebelum menampilkannya atau menyimpan roadmap. Roadmap yang tidak lengkap, kosong, atau memiliki misi tanpa kriteria selesai diperlakukan sebagai hasil gagal dan dapat diminta ulang. Relevansi isi, urutan konsep, dan kebenaran contoh diperiksa melalui sampel saat uji coba. Status penyelesaian diputuskan melalui konfirmasi pengguna.

**Keputusan terbuka:** penyedia model, batas permintaan, anggaran per pengguna, dan target waktu respons. Evaluasi kandidat menggunakan sampel minat dan tingkat kemampuan yang berbeda.

## 14. Gamification System

| Elemen | Perilaku |
|---|---|
| Misi | Satu tantangan membangun satu bagian proyek dengan hasil yang dapat dicoba. |
| Status | Roadmap menunjukkan misi yang akan dikerjakan dan misi yang telah selesai. |
| Indikator progres | Setelah penyelesaian tersimpan, Rintis menampilkan angka dan hasil konkret, misalnya **“1 dari 3 misi selesai. Daftar bahanmu bisa dicentang.”** |
| Pencapaian akhir | Rintis menampilkan ringkasan fungsi proyek yang telah dibuat dan konsep yang sudah dipraktikkan. |

## 15. UI/UX Requirements

| Area | Persyaratan desain |
|---|---|
| Daftar dan masuk | Tampilkan formulir ringkas serta tautan antarhalaman. Daftar membawa pengguna baru ke eksplorasi minat. Masuk membawa pengguna ke tahap sesuai progres. |
| Penyiapan | Satu tindakan utama per layar. Rekomendasi menampilkan alasan dan hasil proyek supaya pengguna bisa memilih dengan sadar. |
| Roadmap | Tampilkan urutan misi, hasil tiap misi, dan tindakan untuk memulai atau melanjutkan. |
| Halaman misi | Pisahkan materi, contoh, tantangan, petunjuk, dan langkah pengecekan secara visual. |
| Progres | Tampilkan jumlah misi selesai, hasil yang dicapai, dan tindakan berikutnya. |
| Kondisi antarmuka | Sediakan tampilan saat data kosong, proses AI berjalan, permintaan gagal, dan proyek selesai. |

Identitas visual menggunakan **Glacier Blue** dengan warna `#0A1F44`, `#0D3E7C`, `#1579E6`, `#5BAFF9`, `#B9DEFF`, dan `#EAF6FF`. Gunakan **Inter** sesuai prototipe awal. Teks utama memakai navy dan tombol utama memakai biru tua dengan label terang. Nama yang tampil pada implementasi adalah **Rintis**. Sebagian frame prototipe masih memakai nama kerja sebelumnya. [Prototipe desain awal](https://www.figma.com/design/bIHyw6jBoQo7HmzC8pIk7z?node-id=3-28)

## 16. Acceptance Criteria

| ID | Skenario uji | Hasil yang diharapkan |
|---|---|---|
| AC-01 | Pengguna mendaftar dengan data valid, lalu masuk kembali pada sesi lain. | Akun dapat dibuka kembali dan pengguna diarahkan sesuai tahap belajar terakhir. |
| AC-02 | Pengguna menceritakan minat Minecraft dan meminta alternatif karena ide awal kurang cocok. | Pengguna mendapat beberapa ide proyek web dengan alasan relevansi dan dapat memilih salah satunya. |
| AC-03 | Pengguna memilih checklist dan menyatakan sudah bisa membuat daftar HTML. | Roadmap memiliki misi pertama yang bisa diterapkan pada daftar tersebut, serta kriteria yang dapat dicoba pada setiap misi. |
| AC-04 | Pengguna membuka misi dan meminta bantuan karena kotak centang belum muncul. | Contoh dan tantangan terlihat. Petunjuk mengacu pada tugas yang sedang dikerjakan. |
| AC-05 | Pengguna menguji Kayu dan Batu, lalu menandai misi pertama selesai dua kali. | Progres tersimpan sebagai satu misi selesai, termasuk setelah halaman dimuat ulang. |
| AC-06 | Pengguna kembali setelah menyelesaikan misi pertama. | Progres sebelumnya terlihat dan tombol lanjut membuka misi kedua. |
| AC-07 | Pengguna menyelesaikan misi terakhir. | Proyek berstatus selesai dan ringkasan menyertakan hasil yang berkaitan dengan tujuan awal. |
| AC-08 | Permintaan roadmap gagal atau hasil AI tidak memiliki kriteria selesai. | Pesan dan opsi coba lagi tampil. Proyek pilihan serta kemampuan awal tetap tersimpan. |
| AC-09 | Dua akun memiliki proyek berbeda. | Masing-masing akun hanya dapat membuka dan memperbarui proyek miliknya. |
| AC-10 | Pengguna menjalankan formulir Daftar dan Masuk hanya dengan keyboard. | Semua kontrol penting bisa dijangkau, fokus terlihat, dan pesan validasi terbaca. |

## 17. Success Metrics

| Metrik | Cara menghitung | Yang dievaluasi |
|---|---|---|
| Pemilihan proyek | Pengguna yang memilih proyek ÷ pengguna yang mulai mengisi minat. | Apakah ide yang tersedia membantu pengguna menentukan tujuan. |
| Aktivasi misi pertama | Pengguna yang menyelesaikan misi pertama ÷ pengguna yang menerima roadmap. | Apakah pengguna bisa menghasilkan kemajuan awal. |
| Kelanjutan antar sesi | Pengguna yang membuka misi berikutnya pada sesi berbeda ÷ pengguna yang menyelesaikan misi pertama dan masih punya misi berikutnya. | Apakah pengguna kembali dan melanjutkan belajarnya. |
| Penyelesaian proyek | Pengguna yang menyelesaikan seluruh misi ÷ pengguna yang memulai misi pertama. | Apakah roadmap dapat diikuti sampai tujuan. |
| Keandalan keluaran AI | Permintaan AI yang menghasilkan keluaran valid ÷ seluruh permintaan AI, dihitung per jenis penggunaan. | Seberapa sering pengguna dapat menerima hasil yang bisa ditampilkan. |

Gunakan percobaan pertama tiap peserta untuk metrik pengguna dan catat jumlah peserta di samping persentase. **Usulan evaluasi awal:** amati peserta saat memilih proyek dan mulai misi, lalu minta mereka menunjukkan hasilnya. Tetapkan periode pengamatan dan target angka setelah mendapat data awal dari uji coba.

## 18. Risks & Constraints

| Risiko atau batasan | Dampak | Respons |
|---|---|---|
| AI menyarankan proyek terlalu rumit | Pengguna kesulitan memulai. | Batasi rekomendasi pada proyek web dasar, tampilkan hasil utama, dan sediakan saran ulang. |
| Materi atau urutan dari AI keliru | Pengguna mengikuti instruksi yang gagal atau melewatkan prasyarat. | Validasi struktur dan uji sampel isi. Sertakan langkah pengecekan yang dapat dicoba langsung. |
| Layanan AI lambat, gagal, atau mahal | Penyiapan tertunda dan biaya pengembangan meningkat. | Tampilkan status proses, simpan hasil yang valid, serta ukur waktu, biaya, dan tingkat gagal saat uji model. |
| Pengecekan mandiri memberi sinyal terbatas | Status selesai belum menggambarkan kualitas atau pemahaman secara menyeluruh. | Buat kriteria yang konkret dan minta peserta mendemonstrasikan hasil saat uji coba. |
| Waktu pengembangan mandiri terbatas | Pengerjaan tertunda ketika terlalu banyak alur dibangun bersamaan. | Kerjakan satu perjalanan utuh dengan data contoh sebelum menambahkan personalisasi AI. |
| Pengguna perlu editor terpisah | Pemula dapat kebingungan saat berpindah dari misi ke praktik. | Sertakan instruksi singkat tentang file yang dibuka dan cara mencoba hasilnya di browser. |

## 19. Development Roadmap

| Tahap | Fokus | Selesai ketika… |
|---|---|---|
| 1. Validasi alur desain | Tinjau prototipe daftar, masuk, pilih proyek, roadmap, dan misi. | Pengguna uji bisa menemukan tindakan berikutnya tanpa diarahkan selama alur utama. |
| 2. Akun dan penyimpanan | Implementasikan pendaftaran, login, serta penyimpanan penyiapan dan progres. | Akun dapat kembali ke tahap sebelumnya pada sesi berbeda. |
| 3. Alur belajar dengan data contoh | Implementasikan roadmap checklist Minecraft, halaman misi, pengecekan, dan ringkasan proyek. | Satu akun bisa menyelesaikan tiga misi dan melihat hasil akhir. |
| 4. Personalisasi AI | Integrasikan rekomendasi, pembuatan roadmap dan materi, serta petunjuk. | Keluaran valid tersimpan dan pengguna bisa mencoba lagi saat permintaan gagal. |
| 5. Pengujian MVP | Uji kriteria penerimaan, amati sesi pemula, dan catat metrik awal. | Alur utama lulus, masalah yang menghambat pengguna diperbaiki, dan hasil uji terdokumentasi. |

Urutan tahap merupakan usulan. Jadwal rilis, pilihan stack, dan penyedia AI akan ditetapkan setelah alur inti serta hasil pengujian awal diketahui.
