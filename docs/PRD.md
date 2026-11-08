# PRD — Aplikasi Belajar CPNS Mandiri (Jalur IT)

| Atribut | Nilai |
|---|---|
| Dokumen | `docs/PRD.md` (1 dari 10 dokumen blueprint) |
| Versi | 1.0 |
| Tanggal | 6 November 2026 (direvisi 7 November 2026: keputusan hosting Q-05) |
| Status | Draf untuk persetujuan pemilik produk |
| Pembaca utama | Coding agent (Claude Code) dan pemilik produk |
| Sumber kebenaran konten | Research Pack Bab 0–11 (folder `/research`) |
| Dokumen turunan | ARCHITECTURE, DATA-SCHEMA, SPEC-CAT, SPEC-ANALYTICS, UX-SPEC, CONTENT-PIPELINE, TEST-PLAN, ROADMAP, CLAUDE.md |

**Cara membaca dokumen ini.** Bagian 2 berisi fakta riset yang *mengikat* desain; setiap fakta diberi ID `R-xx` dan dirujuk oleh fitur. Bagian 8 berisi 25 fitur (`F-01`…`F-25`) lengkap dengan kriteria penerimaan (`Fxx-ACn`) yang dapat diuji. Bagian 12 mendefinisikan istilah, ID, dan enum yang **wajib dipakai konsisten** di semua dokumen dan kode. Bagian 13–14 memuat asumsi dan pertanyaan terbuka secara terpisah; tidak ada asumsi diam-diam.

---

## 1. Ringkasan produk

### 1.1 Pernyataan produk

Aplikasi web statis, offline-capable, tanpa backend, yang berfungsi sebagai **kursus belajar CPNS mandiri** bagi fresh graduate S1 bidang IT yang belum pernah mengikuti seleksi CPNS. Aplikasi mengajarkan dari nol (bukan sekadar menguji), menyediakan bank soal orisinal berpembahasan, mensimulasikan CAT SKD dan latihan SKB bidang IT, melacak progres, dan memandu pengguna melewati seluruh proses seleksi, sehingga pengguna **tidak perlu mencari materi belajar di tempat lain**. Satu-satunya hal yang tetap harus dicari pengguna di luar aplikasi adalah *informasi rekrutmen terkini* (jadwal, formasi, keputusan passing grade tahun berjalan).

### 1.2 Masalah yang diselesaikan

1. Pemula tidak tahu urutan seleksi, istilah (SSCASN, SKD, SKB, passing grade), dan apa yang harus disiapkan.
2. Materi belajar tersebar, sebagian kedaluwarsa, dan sulit dibedakan antara aturan resmi dan opini.
3. Pemula IT cenderung meremehkan SKD (TWK/TIU/TKP) dan tidak tahu bahwa SKB untuk jabatan IT dapat berupa CAT *dan* praktik.
4. Simulasi tes yang ada sering tidak meniru format resmi, tidak menjelaskan skor, dan tidak melacak kelemahan.
5. Pengguna rentan terhadap informasi palsu dan penipuan "jalur calo".

### 1.3 Hasil yang diharapkan bagi pengguna

- Memahami alur seleksi end-to-end dan dapat menyiapkan administrasi tanpa kesalahan yang dapat dicegah.
- Menguasai kerangka materi SKD (TWK, TIU, TKP) dan materi SKB IT dasar.
- Terbiasa dengan antarmuka dan manajemen waktu CAT melalui simulasi.
- Memiliki rencana belajar yang disesuaikan dengan sisa waktu dan hasil diagnostik.

---

## 2. Fakta riset yang mengikat desain

Fakta berikut diambil dari Research Pack. Setiap fitur yang menyentuhnya wajib memperlakukannya sebagai **konfigurasi berlabel tahun**, bukan konstanta kode.

| ID | Fakta (sumber) | Implikasi desain |
|---|---|---|
| R-01 | **Format SKD baseline TA 2024:** 110 soal, 100 menit; TWK 30, TIU 35, TKP 45; skor maksimum 550 (Bab 0 §0.3.4) ✅ untuk TA 2024, ⚠️ untuk tahun berikutnya | Jumlah soal, durasi, dan komposisi disimpan sebagai **Profil Ujian** yang dapat diubah, bukan hard-coded |
| R-02 | **Penilaian:** TWK/TIU benar = 5, salah = 0, kosong = 0; TKP opsi bernilai 1–5, kosong = 0; **tidak ada penalti negatif** (Bab 0 §0.3.5) ✅ TA 2024 | Mesin skoring memiliki dua model: `benar_salah` dan `tkp_bobot`; tidak ada skor negatif |
| R-03 | **Passing grade per kategori formasi TA 2024:** Umum dan Putra/Putri Kalimantan (TWK 65, TIU 80, TKP 166, semua subtes wajib terpenuhi); Cumlaude dan Diaspora (TIU 85, kumulatif 311); Disabilitas, Putra/Putri Papua, Putra/Putri Daerah Tertinggal (TIU 60, kumulatif 286). Tanda "—" berarti tidak dicantumkan sebagai ambang terpisah, **bukan** izin mengabaikan ketentuan lain (Bab 0 §0.3.6) ✅ TA 2024 | Skema ambang batas harus mendukung nilai `null` per subtes dan ambang kumulatif opsional; UI wajib menampilkan peringatan untuk kategori khusus |
| R-04 | **Peserta SKB:** paling banyak 3 × kebutuhan jabatan, berdasarkan peringkat SKD di antara yang memenuhi ambang batas; urutan pembanding saat nilai sama: TKP, lalu TIU, lalu TWK (Bab 0 §0.3.7) ✅ | Kalkulator seleksi mengimplementasikan batas 3× dan tie-break ini; memenuhi passing grade ≠ otomatis ikut SKB |
| R-05 | **Nilai akhir PNS:** SKD 40% + SKB 60%. Tie-break nilai akhir: kumulatif SKD, TKP, TIU, TWK, IPK, usia tertinggi (Bab 0 §0.3.8) ✅ | Bobot disimpan sebagai konfigurasi; contoh angka Bab 0 menjadi fixture uji |
| R-06 | **SKB heterogen:** CAT BKN dan/atau tes tambahan (praktik, wawancara, psikotes, dll.). Instansi pusat dapat menambah paling banyak 3 jenis tes; instansi daerah menggunakan CAT BKN dan dapat menambah paling banyak 1 jenis untuk jabatan sangat teknis. Contoh historis: Kemenko Perekonomian (SKD 40%, SKB CAT 30%, assessment 15%, praktik 15%) dan Kemenkes (CAT 50%, praktik 50% dari SKB) (Bab 0 §0.3.11) ✅ untuk contoh historis | Simulasi SKB bersifat **latihan berprofil yang dapat dikonfigurasi**, bukan replika resmi; tidak ada formula SKB universal |
| R-07 | **Status CPNS 2026:** per 6 November 2026 riset belum menemukan pengumuman resmi yang cukup untuk menetapkan jadwal, kuota, passing grade, atau formasi umum 2026; BKN pernah membantah informasi/poster palsu (Januari dan Juni 2026) (Bab 0 §0.3.12) ⚠️ | Aplikasi **tidak boleh mengasumsikan tanggal tes**; tanggal diisi pengguna; badge permanen "Baseline TA 2024, bukan jaminan berlaku 2026/2027" |
| R-08 | **Nilai opsi TKP tidak dipublikasikan sebagai tabel jawaban universal;** model penalaran TKP adalah alat belajar, bukan rumus resmi (Bab 6 §6.8, §6.10) ⚠️ | Skor opsi TKP di aplikasi berlabel **"skor model latihan"**; jangan diklaim resmi |
| R-09 | **Figural:** soal berupa SVG statis; satu aturan utama (mudah), dua aturan (sedang), tiga aturan/transformasi gabungan (sulit); tidak boleh ada lebih dari satu jawaban benar; setiap soal lolos validasi aturan otomatis; metadata `pattern_type`, `transformations`, `shape_count`, `rotation_degrees`, `reflection_axis`, `difficulty`, `answer_key`, `explanation` (Bab 5 §5.7) | Pipeline konten memerlukan generator + validator figural; renderer soal mendukung SVG |
| R-10 | **Formasi:** kecocokan ditentukan daftar program studi pada pengumuman resmi; nilai `null` harus ditampilkan sebagai "tidak disebutkan dalam sumber yang diinput", bukan "tidak ada syarat" (Bab 1 §1.7.E, §1.3.9) | Model data formasi memakai field Bab 1; UI tidak boleh menerjemahkan `null` menjadi "tidak ada syarat" |
| R-11 | **Setiap klaim bergantung regulasi memiliki sumber, tanggal akses, dan penanda keyakinan** ✅ / ⚠️ / ❌ (seluruh bab) | Setiap konten dan angka regulasi membawa `source`, `accessed_at`, `confidence`; UI menampilkannya |
| R-12 | **Keamanan latihan:** mini-lab keamanan tidak boleh dijalankan sebagai pemindaian, eksploitasi, atau uji penetrasi terhadap sistem instansi tanpa izin tertulis dan ruang lingkup resmi (Bab 9 §9.8) | Latihan praktik menampilkan pernyataan keselamatan; tidak ada fitur aplikasi yang melakukan pemindaian jaringan |
| R-13 | **Semua soal orisinal**, tidak menyalin soal ujian asli (Bab 0–11, bagian SPEC bank soal) | Setiap soal memiliki `origin = "original"`; pipeline menolak soal tanpa penanda ini |
| R-14 | **Distribusi tipe/kesulitan/komposisi kompetensi dalam SPEC bank soal adalah rancangan aplikasi, bukan blueprint resmi BKN** (Bab 0 §0.7, Bab 6 §6.9, Bab 11 §11.6) | Label "rancangan latihan" pada fitur yang memakai distribusi tersebut; jangan dijual sebagai komposisi resmi |
| R-15 | **Ketentuan administrasi tidak universal:** format dokumen, ukuran file, meterai, tata letak SSCASN, daftar berkas pemberkasan, dan aturan hari-H mengikuti pengumuman tiap periode/instansi (Bab 1 "Hal yang Belum Pasti") ⚠️ | Panduan administrasi menampilkan contoh + peringatan "ikuti pengumuman instansi"; checklist dapat diedit pengguna |

---

## 3. Persona dan skenario

### 3.1 Persona utama: "Fresh graduate IT yang awam CPNS"

| Atribut | Deskripsi |
|---|---|
| Latar belakang | Lulusan/mahasiswa tingkat akhir S1 Informatika/Ilmu Komputer/Sistem Informasi/Teknik Informatika |
| Pengetahuan CPNS | Nol: belum tahu SSCASN, SKD, SKB, passing grade, cara kerja CAT |
| Target | Jabatan fungsional bidang IT (contoh dari Bab 0: Pranata Komputer, Penata Kelola Sistem dan Teknologi Informasi, Statistisi, Sandiman, Manggala Informatika) di kementerian/lembaga atau pemda |
| Kekuatan | Teknis IT kuat |
| Kelemahan potensial | TWK (hafalan kenegaraan, sejarah), TKP (penalaran etika-pelayanan publik), manajemen waktu CAT, pemahaman regulasi TI pemerintah (SPBE, SDI, UU ITE, PDP) |
| Kendala | Waktu persiapan mungkin singkat; belajar di HP dan laptop; koneksi tidak selalu stabil |
| Kebutuhan inti | Panduan dari nol, materi mandiri, simulasi realistis, diagnosis kelemahan, rencana belajar sesuai sisa waktu |

### 3.2 Skenario penggunaan

| ID | Skenario | Fitur utama |
|---|---|---|
| S-01 | **Crash course 7 hari:** tes dekat, pengguna butuh prioritas materi dan simulasi | F-01, F-13, F-05, F-12 |
| S-02 | **Persiapan 30 hari dari nol:** belajar bertahap dengan kuis penguasaan | F-02, F-04, F-13 |
| S-03 | **Belajar di HP 10–15 menit** saat commuting: latihan singkat, flashcard | F-04, F-15, F-14 |
| S-04 | **Pengumuman formasi muncul:** membandingkan beberapa formasi dan memeriksa kecocokan prodi | F-08, F-03 |
| S-05 | **Setelah lolos SKD:** menyiapkan SKB IT (CAT, praktik, wawancara) | F-06, F-02 |
| S-06 | **Hari-H:** memeriksa checklist, menenangkan diri, mengulang strategi waktu | F-03, F-11 |
| S-07 | **Pindah perangkat:** ekspor progres dari satu perangkat, impor ke perangkat lain | F-22 |
| S-08 | **Regulasi berubah:** pengguna memperbarui profil ujian dan info terkini tanpa mengubah kode | F-18, F-19 |

---

## 4. Tujuan dan non-tujuan

### 4.1 Tujuan produk

| ID | Tujuan | Ukuran (lihat §10) |
|---|---|---|
| G-1 | Materi ajar mandiri yang lengkap untuk SKD dan SKB IT dasar | Cakupan kurikulum = 100% topik dalam Research Pack |
| G-2 | Simulasi CAT SKD yang setia pada format yang dirujuk (R-01 s.d. R-03) | Lulus seluruh uji skoring/timer (TEST-PLAN) |
| G-3 | Bank soal orisinal yang akurat dan berpembahasan | 0 soal tanpa pembahasan; 100% kunci TIU numerik terverifikasi skrip |
| G-4 | Transparansi kepercayaan: pengguna tahu mana fakta terverifikasi dan mana yang perlu dicek | 100% angka regulasi berlabel tahun, sumber, keyakinan |
| G-5 | Belajar adaptif: diagnosis kelemahan dan rencana belajar | Rencana belajar dihasilkan dari data pengguna |
| G-6 | Tetap berguna saat regulasi berubah | Profil ujian dan info terkini dapat diubah pengguna tanpa kode |
| G-7 | Berjalan offline, privat, tanpa akun | Seluruh fitur inti berfungsi offline; tidak ada telemetri |

### 4.2 Non-tujuan (eksplisit)

1. **Bukan pengganti sumber resmi.** Aplikasi tidak mengambil data langsung dari SSCASN/BKN dan tidak mengklaim jadwal, kuota, atau passing grade 2026/2027.
2. **Tidak menjamin kelulusan** dan tidak menampilkan prediksi sebagai kepastian.
3. **Tidak menyalin soal ujian asli** dan tidak mengklaim soal aplikasi sebagai soal resmi.
4. **Tidak ada backend, akun, layar login/gerbang akses, sinkronisasi cloud, atau pembayaran.** (Keputusan pemilik produk, 7 Nov 2026: situs di GitHub Pages publik tanpa login.)
5. **Tidak melakukan penilaian otomatis praktik/wawancara SKB;** aplikasi hanya menyediakan rubrik dan self-assessment.
6. **Tidak mencakup jabatan non-IT** (kedokteran, hukum, pendidikan, dll.) dan tidak mencakup seleksi PPPK sebagai fitur utama.
7. **Tidak mereplikasi sistem proctoring/pengamanan CAT BKN** (biometrik, PIN, penguncian perangkat).
8. **Tidak melakukan pemindaian jaringan atau aktivitas ofensif apa pun** (lihat R-12).
9. **Tidak ada fitur sosial** (leaderboard, komentar publik).

---

## 5. Prinsip produk

| ID | Prinsip | Konsekuensi |
|---|---|---|
| P-1 | **Jangan mengarang fakta regulasi** | Fakta hanya dari Research Pack; yang tidak pasti ditandai ⚠️ atau ❌; agen dilarang menambah angka/pasal dari ingatan sendiri |
| P-2 | **Konfigurasi, bukan konstanta** | Semua parameter ujian dan bobot berada di berkas konfigurasi bertahun |
| P-3 | **Transparansi keyakinan** | Penanda ✅/⚠️/❌, sumber, tanggal akses terlihat di UI |
| P-4 | **Mengajar, bukan hanya menguji** | Setiap topik: penjelasan dari nol, contoh berpembahasan, latihan, kuis penguasaan |
| P-5 | **Mudah diperbarui oleh non-programmer** | Panel Info Terkini dan editor profil ujian berbasis form dengan validasi |
| P-6 | **Offline-first dan privat** | Semua data pengguna di perangkat; ekspor/impor manual |
| P-7 | **Jujur tentang keterbatasan model** | Skor TKP, penaksir kelulusan, dan worksheet formasi berlabel "alat bantu/latihan" |
| P-8 | **Tidak mengorbankan akurasi demi kecepatan** | Soal ambigu dibuang; kunci diverifikasi ulang; pipeline validasi wajib |

---

## 6. Inventaris konten dan struktur kurikulum

### 6.1 Hierarki konten

```
Kursus (1)
 └─ Modul (mis. TWK, TIU Numerik, SKB IT 1)
     └─ Topik (mis. Pancasila, Deret Angka)
         └─ Komponen (9 per topik, urutan tetap)
```

**9 komponen standar topik** (mengikuti format Research Pack): (1) Tujuan belajar, (2) Prasyarat, (3) Penjelasan dari nol, (4) Fakta/rumus/aturan kunci, (5) Contoh soal berpembahasan, (6) Pola soal dan jebakan khas, (7) SPEC bank soal (metadata internal untuk pipeline, tidak ditampilkan ke pengguna), (8) Kuis penguasaan (5 soal), (9) Sumber, tanggal akses, dan keyakinan.

Beberapa bab memiliki komponen tambahan yang **harus ditampilkan**: Bab 3 *Bacaan latihan utama*, Bab 4 *Peta Bab*, Bab 5 *Strategi waktu TIU figural*, Bab 6 *Logika skor TKP*, Bab 7 *Strategi karier awal ASN IT*, Bab 8 *Panduan studi kasus IT*, Bab 9 *Mini-lab persiapan SKB IT*, Bab 10 *Latihan praktik*, Bab 11 *Template evaluasi mingguan*, serta bagian penutup tiap bab: *Hal yang Belum Pasti* dan *Yang Perlu Diverifikasi Pengguna*.

### 6.2 Katalog modul dan topik

`scope` menentukan kolam soal tempat topik berkontribusi: `skd` (simulasi SKD), `skb_it` (simulasi/latihan SKB), `panduan` (latihan pemahaman panduan; **tidak** masuk simulasi SKD maupun SKB).

| Modul (`module_id`) | Bab sumber | Berkas di `/research` | Topik (`topic_id` usulan) | Scope soal |
|---|---|---|---|---|
| `seleksi-regulasi` | Bab 0 | `Bab_0_Regulasi_Format_Resmi_CPNS.md` | `seleksi-01-regulasi-format` | panduan |
| `administrasi-formasi` | Bab 1 | `Bab_1_Panduan_Administrasi_Strategi_Memilih_Formasi_CPNS.md` | `admin-01-administrasi-strategi-formasi` | panduan |
| `twk` | Bab 2 | `Bab_2_TWK_Pancasila_UUD_Sejarah_Integritas_CPNS.md` | `twk-01-pancasila`, `twk-02-uud-1945-amendemen`, `twk-03-lembaga-negara`, `twk-04-nkri`, `twk-05-bhinneka-simbol-konsensus`, `twk-06-bela-negara`, `twk-07-nasionalisme-patriotisme`, `twk-08-sejarah-perjuangan`, `twk-09-bahasa-indonesia`, `twk-10-integritas-antikorupsi` | skd |
| `tiu-verbal` | Bab 3 | `Bab_3_TIU_Verbal_Analitis_CPNS.md` | `tiu-verbal-01-kosakata`, `tiu-verbal-02-analogi`, `tiu-verbal-03-bacaan-penalaran-kritis`, `tiu-verbal-04-logika-silogisme-analitis` | skd |
| `tiu-numerik` | Bab 4 | `Bab_4_TIU_Numerik_CPNS.md` | `tiu-numerik-01-berhitung-dasar`, `tiu-numerik-02-deret-angka`, `tiu-numerik-03-perbandingan-kuantitatif`, `tiu-numerik-04-soal-cerita` | skd |
| `tiu-figural` | Bab 5 | `Bab_5_TIU_Figural_CPNS.md` | `tiu-figural-01-transformasi`, `tiu-figural-02-serial-atribut`, `tiu-figural-03-analogi-matriks-berbeda` | skd |
| `tkp` | Bab 6 | `Bab_6_TKP_BerAKHLAK_ASN_Pelayanan_Publik_CPNS.md` | `tkp-01-berakhlak`, `tkp-02-hak-kewajiban-etik-disiplin`, `tkp-03-pelayanan-sosbud-jejaring-profesionalisme`, `tkp-04-tik-adaptasi-antiradikalisme` | skd |
| `asn-pasca-lulus` | Bab 7 | `Bab_7_Kehidupan_ASN_Pasca_Lulus_CPNS.md` | `asn-01-cpns-menjadi-pns`, `asn-02-latsar-aktualisasi`, `asn-03-gaji-tunjangan`, `asn-04-mutasi-penempatan-karier`, `asn-05-jabatan-fungsional-angka-kredit` | panduan |
| `skb-it-1` | Bab 8 | `Bab_8_SKB_IT_Pemrograman_Struktur_Data_Basis_Data_RPL.md` | `skb-it-01-pemrograman-algoritma-struktur-data`, `skb-it-02-basis-data-sql`, `skb-it-03-rpl-analisis-desain` | skb_it |
| `skb-it-2` | Bab 9 | `Bab_9_SKB_IT_Jaringan_Keamanan_OS_Cloud_Data_Manajemen_Proyek.md` | `skb-it-04-jaringan-os`, `skb-it-05-keamanan-siber`, `skb-it-06-cloud-virtualisasi`, `skb-it-07-data-bi-ml`, `skb-it-08-manajemen-proyek-ti` | skb_it |
| `skb-it-regulasi` | Bab 10 | `Bab_10_Regulasi_Tata_Kelola_TI_Pemerintah_SPBE_SDI_PDP_CPNS.md` | `skb-it-09-spbe`, `skb-it-10-satu-data-indonesia`, `skb-it-11-uu-ite-pdp`, `skb-it-12-tata-kelola-wawancara-praktik` | skb_it |
| `strategi-belajar` | Bab 11 | `Bab_11_Strategi_Ujian_Rencana_Belajar_Manajemen_Stres_Glosarium_CPNS.md` | `strategi-01-belajar-berbasis-diagnosis`, `strategi-02-rencana-7-14-21-30-hari`, `strategi-03-waktu-stres-hari-h`, `strategi-04-glosarium-faq` | panduan |

**Total:** 12 modul, 48 topik = 25 scope `skd` (TWK 10, TIU 11, TKP 4) + 11 scope `panduan` + 12 scope `skb_it`. Topik `strategi-02` dan `strategi-04` adalah konten referensi yang juga menjadi sumber F-13 dan F-21.

Catatan: ID topik di atas adalah **usulan baku**; DATA-SCHEMA dan CONTENT-PIPELINE wajib memakainya persis. Judul tampilan diambil dari judul topik pada Research Pack.

### 6.3 Target kolam soal (asumsi A-05, dapat disesuaikan)

Total target mengikuti angka yang Anda tetapkan sebelumnya (TWK ≥ 200, TIU ≥ 250, TKP ≥ 250, SKB IT ≥ 250). Distribusi tipe dan kesulitan **per topik mengikuti blok "SPEC bank soal" pada Research Pack topik tersebut**; bila tidak ada, default 30% mudah / 50% sedang / 20% sulit.

| Subtes/area | Topik | Target penuh (v1) | Minimum MVP (60%) | Catatan |
|---|---:|---:|---:|---|
| TWK | 10 | 200 (20/topik) | 120 | |
| TIU verbal | 4 | 100 (25/topik) | 60 | |
| TIU numerik | 4 | 120 (30/topik) | 72 | Kunci diverifikasi skrip |
| TIU figural | 3 | 45 (15/topik) | 27 | Wajib SVG valid |
| **TIU total** | 11 | **265** | **159** | |
| TKP | 4 | 260 (65/topik) | 156 | Skor 1–5 per opsi (berlabel model latihan) |
| SKB IT | 12 | 252 (21/topik) | 150 | Hanya scope `skb_it` |
| Panduan (non-ujian) | 11 | 100 (±9/topik) | 60 | Tidak masuk simulasi; topik referensi seperti glosarium boleh tanpa soal |

**Aturan kecukupan kolam:** MVP harus mendukung **minimal 3 simulasi SKD penuh tanpa soal berulang** (butuh ≥ 90 TWK, ≥ 105 TIU, ≥ 135 TKP; terpenuhi oleh minimum MVP di atas). Target penuh mendukung ≥ 5 simulasi penuh.

---

## 7. Cakupan rilis

Rilis selaras dengan urutan prioritas yang ditetapkan (ROADMAP akan memerinci fase build).

| Rilis | Nama | Tujuan | Fitur |
|---|---|---|---|
| **R1 (MVP)** | SKD Siap Tes | Pengguna dapat belajar SKD dari nol, berlatih, dan mensimulasikan CAT SKD penuh dengan skor yang benar | F-01, F-02, F-03, F-04, F-05, F-07, F-09 (L1), F-13 (L1), F-18, F-19, F-20, F-22, F-23, F-24 |
| **R2** | SKB IT dan Referensi | Modul SKB IT lengkap, pembanding formasi, pencarian, glosarium | F-06, F-08, F-16, F-21 |
| **R3** | Analitik dan Adaptif | Diagnosis, penaksir, pelatih waktu, rencana adaptif, pengulangan berjarak | F-09 (L2), F-10, F-11, F-12, F-13 (L2), F-14, F-15 |
| **R4 (Stretch)** | Tambahan | Cetak/PDF dan praktik SQL di browser | F-17, F-25 |

`L1`/`L2` = tingkat fitur: L1 versi dasar (R1), L2 versi lengkap (R3). Fitur dasar yang dimajukan ke R1 karena nilai tinggi untuk persiapan singkat: progres dasar (F-09 L1) dan template rencana belajar statis 7/14/21/30 hari (F-13 L1).

### 7.1 Definisi selesai per rilis

**R1 selesai bila:** (a) seluruh 25 topik scope `skd` (TWK 10, TIU 11, TKP 4) dan 11 topik scope `panduan` dapat dibaca penuh; (b) kolam soal ≥ minimum MVP (§6.3) lolos validasi pipeline; (c) simulasi CAT SKD penuh dapat diselesaikan end-to-end dengan hasil skor per subtes dan status passing grade yang benar pada seluruh fixture uji (F-07, F05-AC*); (d) aplikasi dapat dipasang/dibuka offline setelah pemuatan pertama; (e) halaman "Hal yang Belum Pasti" dan Info Terkini berfungsi; (f) ekspor/impor progres teruji.

**R2 selesai bila:** semua topik SKB IT + kolam SKB ≥ minimum; simulasi/latihan SKB berprofil; pembanding formasi; pencarian offline; glosarium/FAQ.

**R3 selesai bila:** dashboard lengkap, penaksir dengan batasan tertulis, pelatih waktu, bank kesalahan + pengulangan berjarak, rencana adaptif, pomodoro/streak, flashcard.

**R4 selesai bila:** cetak/PDF dan sandbox SQL offline berfungsi atau secara eksplisit dikeluarkan dari ruang lingkup.

---

## 8. Spesifikasi fitur

Format: deskripsi → cerita pengguna (US) → kriteria penerimaan (AC) dalam format *Given/When/Then* ringkas. Referensi fakta riset ditulis `R-xx`.

### F-01 Onboarding dan profil belajar — R1

Pengalaman pertama yang menjelaskan apa aplikasi ini, apa yang *tidak* dijanjikannya, dan mengumpulkan data minimal untuk personalisasi.

**US-01.** Sebagai pemula, saya ingin dipandu singkat saat pertama membuka aplikasi agar tahu harus mulai dari mana.

- **F01-AC1** *Given* pembukaan pertama, *when* aplikasi dimuat, *then* alur onboarding tampil dengan maksimal 5 layar dan tombol "Lewati" di setiap layar.
- **F01-AC2** Onboarding menampilkan disclaimer: materi latihan, bukan soal asli, angka baseline TA 2024 belum tentu berlaku 2026/2027, verifikasi di sscasn.bkn.go.id (R-07, R-11).
- **F01-AC3** Pengguna dapat memilih jabatan target secara opsional (multi-pilih) dari daftar Bab 0 §0.3.9 ditambah "Belum tahu"; pilihan dipakai untuk memprioritaskan topik SKB IT.
- **F01-AC4** Pengguna dapat mengisi tanggal tes (opsional). *Given* tanggal kosong, *then* aplikasi memakai mode "tanpa tenggat" dan **tidak** mengasumsikan tanggal apa pun (R-07).
- **F01-AC5** Pengguna dapat mengisi waktu belajar per hari (default 60 menit) dan memilih kategori formasi untuk simulasi (default `umum`).
- **F01-AC6** Layar akhir menawarkan "Mulai Tes Diagnostik" dan "Langsung ke Kurikulum"; kedua jalur valid.
- **F01-AC7** Seluruh isian dapat diubah kemudian di Pengaturan tanpa kehilangan progres.

### F-02 Kurikulum terstruktur dan pembaca materi — R1

Katalog modul/topik (§6.2) dengan halaman topik, progres, dan kuis penguasaan.

**US-02.** Sebagai pemula, saya ingin belajar topik demi topik dengan penjelasan dari nol agar tidak perlu sumber lain.

- **F02-AC1** Halaman topik menampilkan komponen 1–6, 8, 9 (§6.1) dalam urutan tetap; komponen 7 (SPEC bank soal) **tidak** ditampilkan.
- **F02-AC2** Setiap konten bergantung regulasi menampilkan lencana keyakinan (✅/⚠️/❌), sumber (tautan buka di tab baru), dan tanggal akses (R-11).
- **F02-AC3** Status topik: `belum_mulai`, `sedang_dipelajari`, `dikuasai`, `dilewati`. Posisi baca terakhir tersimpan dan dipulihkan.
- **F02-AC4** **Kuis penguasaan:** mengambil 5 soal dari komponen 8 topik tersebut. *Given* skor ≥ ambang (default 4/5, dapat dikonfigurasi, asumsi A-03), *then* topik berstatus `dikuasai`. *Given* di bawah ambang, *then* ditampilkan pembahasan dan opsi ulang.
- **F02-AC5** **Gerbang lunak:** topik berikutnya dalam modul tampil terkunci hingga topik sebelumnya `dikuasai` atau `dilewati`, tetapi tombol "Lewati prasyarat" selalu tersedia; topik yang dilewati diberi status berbeda dari `dikuasai`.
- **F02-AC6** Tabel, rumus, dan daftar bernomor dari Markdown sumber ter-render dengan benar, terbaca di layar 360 px (tabel lebar bisa digulir horizontal di dalam kontainernya).
- **F02-AC7** Soal contoh berpembahasan menampilkan kunci, langkah, dan alasan setiap opsi salah; tersembunyi sampai pengguna menekan "Lihat pembahasan".
- **F02-AC8** Setiap halaman modul menampilkan bagian "Hal yang Belum Pasti" dan "Yang Perlu Diverifikasi Pengguna" milik bab terkait (R-11, F-19).
- **F02-AC9** Komponen khusus bab (§6.1, paragraf ketiga) tampil di halaman modul/topik yang sesuai.

### F-03 Panduan seleksi dan administrasi — R1

Modul non-ujian dari Bab 0, 1, 7, dan 11: alur seleksi, SSCASN, dokumen, sanggah, anti-penipuan, hari-H, kehidupan ASN pasca-lulus, manajemen waktu dan stres.

**US-03.** Sebagai pemula, saya ingin tahu seluruh tahapan CPNS dan apa yang harus saya siapkan di setiap tahap.

- **F03-AC1** Tersedia linimasa interaktif: administrasi → SKD → SKB → penetapan → pemberkasan → CPNS → masa percobaan/Latsar → PNS (R-01 s.d. R-05, Bab 7); setiap tahap membuka penjelasan dan tautan ke topik terkait.
- **F03-AC2** **Checklist dokumen** dan **checklist hari-H** dapat dicentang dan disimpan; item dapat ditambah/diubah pengguna; tiap checklist menampilkan peringatan "ikuti pengumuman instansi Anda" (R-15).
- **F03-AC3** Halaman **Anti-penipuan/calo** merangkum ciri penipuan dan kanal resmi dari Bab 1 §1.3.12 dan Bab 0 §0.3.12.
- **F03-AC4** Kalkulator dan simulator seleksi (F-07) dapat dibuka dari halaman tahapan SKD/SKB.
- **F03-AC5** Toolkit hari-H dari Bab 11 §11.3C (manajemen waktu, stres, logistik) dapat diakses offline dan dicetak (R4 untuk cetak).
- **F03-AC6** Halaman "Setelah Lulus" menyajikan topik Bab 7 dengan penanda ⚠️ pada angka gaji/tunjangan yang berubah-ubah.

### F-04 Bank soal dan mesin latihan — R1

Latihan di luar simulasi: per topik, per subtes, campuran; pembahasan instan.

**US-04.** Sebagai pelajar, saya ingin berlatih per topik dengan pembahasan langsung agar memahami kesalahan.

- **F04-AC1** Mode latihan: per topik, per subtes, campuran (semua topik `skd`), dan "hanya soal yang pernah salah/ragu/belum dikerjakan".
- **F04-AC2** Filter: kesulitan, tipe soal, jumlah soal (10/20/30/kustom). *Given* kolam tidak cukup, *then* aplikasi memberitahu jumlah tersedia, tidak menggandakan soal.
- **F04-AC3** Pembahasan instan (dapat dimatikan): kunci, langkah, dan alasan opsi lain salah; untuk TKP menampilkan skor 1–5 setiap opsi beserta alasan dan label "skor model latihan" (R-08).
- **F04-AC4** Soal tidak berulang dalam satu sesi; urutan soal dan urutan opsi diacak, kecuali soal yang meminta urutan tetap (mis. "semua jawaban di atas" tidak boleh dipakai; validasi di pipeline).
- **F04-AC5** Waktu per soal dicatat; sesi menghasilkan ringkasan (benar/salah, waktu, topik terlemah).
- **F04-AC6** Soal figural menampilkan SVG yang tajam di layar 360 px dan dapat diperbesar (R-09).
- **F04-AC7** Setiap soal memiliki tombol Bookmark dan "Laporkan jawaban keliru" (F-20).
- **F04-AC8** Jawaban dan statistik tiap soal tersimpan dan dipakai F-09/F-12.

### F-05 Simulasi CAT SKD — R1

Simulator yang meniru pengalaman CAT BKN: navigasi nomor berstatus, timer, tombol ragu-ragu, konfirmasi selesai, hasil terperinci. Spesifikasi presisi ada di SPEC-CAT.

**US-05.** Sebagai peserta, saya ingin mengerjakan simulasi 110 soal dengan format dan waktu yang meniru aslinya agar siap secara mental.

- **F05-AC1** **Profil Ujian** menentukan jumlah soal per subtes, durasi, skor, dan ambang; profil default `skd-ta2024` (110 soal: 30/35/45, 100 menit) (R-01, R-02, R-03).
- **F05-AC2** Mode: `ujian_penuh`, `mini_test`, `diagnostik`, serta `latihan` (F-04). Komposisi mini-test dan diagnostik mengikuti asumsi A-06 dan dapat dikonfigurasi.
- **F05-AC3** Layar ujian menampilkan: nomor/total, timer sisa waktu, soal, opsi, tombol Sebelumnya/Berikutnya, tombol Ragu-ragu, tombol Selesai, panel navigasi nomor. Status nomor: `terjawab`, `ragu`, `kosong`, plus penanda soal aktif; status **tidak** hanya dibedakan warna (ada ikon/pola/teks).
- **F05-AC4** Pada mode `ujian_penuh`, pembahasan **tidak** ditampilkan selama ujian dan tidak ada indikator benar/salah.
- **F05-AC5** *Given* pengguna menekan Selesai, *then* tampil konfirmasi berisi jumlah terjawab/ragu/kosong; hanya setelah konfirmasi sesi dinilai.
- **F05-AC6** *Given* waktu habis, *then* sesi otomatis dinilai (autosubmit) tanpa menunggu interaksi.
- **F05-AC7** **Ketahanan:** *Given* halaman dimuat ulang, tab ditutup, atau perangkat tidur saat sesi berjalan, *when* pengguna kembali sebelum waktu habis, *then* sesi dipulihkan dengan jawaban utuh dan sisa waktu dihitung dari jam dinding (bukan hitung mundur yang terhenti). Bila waktu sudah lewat, sesi dinilai otomatis pada saat dibuka kembali.
- **F05-AC8** **Skoring:** TWK/TIU = jumlah benar × 5; TKP = jumlah skor opsi terpilih; kosong = 0; tidak ada nilai negatif; total = TWK + TIU + TKP (R-02).
- **F05-AC9** **Hasil:** skor per subtes dan total, status terhadap ambang kategori formasi terpilih (lulus/tidak per subtes dan kumulatif bila berlaku), waktu per soal, daftar soal salah/ragu/kosong, dan tautan pembahasan (R-03).
- **F05-AC10** Hasil tidak menyatakan "lolos SKB"; menampilkan catatan bahwa lolos ambang batas ≠ otomatis ikut SKB (R-04).
- **F05-AC11** Sesi tersimpan di riwayat dengan versi Profil Ujian yang dipakai, sehingga hasil lama tidak berubah saat profil diedit.
- **F05-AC12** Pintasan keyboard: angka/huruf memilih opsi, panah kiri/kanan berpindah soal, tombol khusus untuk ragu-ragu; semuanya dapat dioperasikan tanpa mouse.
- **F05-AC13** Kolam soal simulasi hanya berasal dari scope `skd` dan tidak memuat soal yang dilaporkan pengguna bila pengaturan "kecualikan soal dilaporkan" aktif (F-20).
- **F05-AC14** Dua simulasi penuh berturutan tidak memuat soal berulang selama kolam cukup (§6.3).

### F-06 Simulasi dan latihan SKB IT — R2

Latihan SKB bidang IT berprofil: CAT SKB, latihan praktik, mini-case, dan persiapan wawancara.

**US-06.** Sebagai peserta yang akan SKB, saya ingin berlatih materi teknis, praktik, dan wawancara sesuai jabatan IT yang saya tuju.

- **F06-AC1** **Profil SKB** dapat dibuat/diedit (komponen, bobot, jumlah soal, durasi). Disediakan profil contoh historis (Kemenko Perekonomian dan Kemenkes, R-06) dan satu profil latihan dengan angka **placeholder** berlabel "bukan format resmi" (asumsi A-07).
- **F06-AC2** Simulasi CAT SKB memakai mesin yang sama dengan F-05 dengan kolam `skb_it`, dapat difilter per topik/jabatan target (F01-AC3).
- **F06-AC3** Skoring SKB: soal benar-salah sesuai model `benar_salah`; bobot komponen dan nilai akhir dihitung dari profil (R-05, R-06); UI menyatakan bahwa format asli ditentukan instansi.
- **F06-AC4** **Latihan praktik:** mini-lab Bab 9 §9.8 dan mini-case Bab 10 §10.8 tampil sebagai tugas bertahap dengan rubrik dan contoh jawaban; pengguna menilai diri sendiri; hasil tersimpan.
- **F06-AC5** Setiap latihan keamanan menampilkan pernyataan keselamatan R-12 dan aplikasi tidak menyediakan alat pemindaian/eksploitasi.
- **F06-AC6** Paket persiapan **wawancara/praktik** dari Bab 10 §10.3D tersedia: contoh pertanyaan teknis dan perilaku, cara menjelaskan proyek dalam konteks pelayanan publik.
- **F06-AC7** Hasil SKB tidak digabung dengan skor SKD kecuali pengguna membuka Kalkulator Nilai Akhir (F-07).

### F-07 Kalkulator seleksi — R1

Tiga alat hitung berbasis konfigurasi untuk memahami skor dan peringkat.

**US-07.** Sebagai pemula, saya ingin memasukkan skor saya dan melihat apakah memenuhi ambang batas dan bagaimana nilai akhir dihitung.

- **F07-AC1** **Kalkulator SKD:** input jumlah benar TWK/TIU dan total skor TKP (atau skor langsung); output skor per subtes, total, dan status per kategori formasi terhadap Profil Ujian (R-02, R-03).
- **F07-AC2** Kategori dengan ambang `null` per subtes menampilkan peringatan: baca definisi kategori di keputusan tahunan; `null` bukan izin mengabaikan ketentuan lain (R-03).
- **F07-AC3** **Simulasi kuota SKB:** input kebutuhan jabatan; output batas maksimal peserta SKB = 3 × kebutuhan dan penjelasan bahwa penentuannya melalui peringkat dengan tie-break TKP → TIU → TWK (R-04).
- **F07-AC4** **Kalkulator Nilai Akhir:** `(SKD × w_skd) + Σ(komponen_SKB × w)` dengan bobot dari konfigurasi (default SKD 0,40 dan SKB 0,60); menampilkan tie-break nilai akhir (kumulatif SKD, TKP, TIU, TWK, IPK, usia) (R-05).
- **F07-AC5** Fixture uji dari Bab 0 wajib lulus: (a) 23 benar TIU → 115; (b) TWK 70, TIU 80, TKP 165, formasi umum → **tidak** memenuhi (TKP < 166); (c) kebutuhan 4 → batas 12, kebutuhan 5 → 15, kebutuhan 10 → 30; (d) SKD 380 dan SKB 420 → 404; (e) SKD 350 dan SKB 400 → 380; (f) A(SKD 400, SKB 410) = 406 vs B(SKD 380, SKB 430) = 410 → B lebih tinggi; (g) TWK 80, TIU 90, TKP 160 → tidak memenuhi (TKP).
- **F07-AC6** Setiap hasil menampilkan label tahun berlaku profil yang dipakai dan lencana keyakinan (R-11).

### F-08 Pembanding formasi — R2

Alat bantu pribadi untuk mencatat dan membandingkan formasi dari pengumuman resmi.

**US-08.** Sebagai pelamar, saya ingin membandingkan beberapa formasi IT agar memilih yang paling sesuai dan realistis.

- **F08-AC1** Pengguna dapat menambah, mengubah, menghapus catatan formasi dengan field Bab 1 §1.7.E: `recruitment_year`, `agency_name`, `position_name`, `position_level`, `education_level`, `accepted_program_studies[]`, `minimum_gpa`, `age_rule`, `special_requirements[]`, `work_unit`, `placement_location`, `vacancy_count`, `job_description`, `selection_stages[]`, `skb_components[]`, `skb_component_weights[]`, `service_commitment`, `official_announcement_url`, `announcement_date`, `verified_at`, `verification_status`.
- **F08-AC2** Field bernilai `null` tampil sebagai "tidak disebutkan dalam sumber yang diinput" (R-10).
- **F08-AC3** Worksheet pembanding (Bab 1 §1.3.15) menghitung skor pribadi dari bobot yang dapat diatur pengguna dan berlabel "alat bantu pribadi, bukan peluang atau penilaian pemerintah".
- **F08-AC4** Pemeriksaan kecocokan prodi: pengguna memasukkan nama prodi ijazah; aplikasi mencocokkan teks terhadap `accepted_program_studies[]` dan menampilkan "cocok persis / perlu cek manual / tidak ditemukan"; selalu disertai pesan untuk memverifikasi pada pengumuman resmi.
- **F08-AC5** Disediakan contoh historis berlabel "contoh TA 2024, bukan formasi berjalan" yang dapat dihapus (asumsi A-10).
- **F08-AC6** Tampilan perbandingan 2–4 formasi berdampingan; bisa digulir horizontal di HP.

### F-09 Progres dan analitik — R1 (L1), R3 (L2)

- **L1 (R1):** persentase penyelesaian kurikulum, status topik, riwayat sesi simulasi (skor per subtes dan total), akurasi per subtes.
- **L2 (R3):** grafik tren skor antar simulasi, akurasi per subtopik, topik terlemah, waktu rata-rata per soal vs target, dan Template Evaluasi Mingguan (Bab 11 §11.8).

**US-09.** Sebagai pelajar, saya ingin melihat perkembangan dan kelemahan saya.

- **F09-AC1 (L1)** Dasbor menampilkan persentase topik `dikuasai`/`dilewati`/`sedang_dipelajari` per modul dan total kurikulum.
- **F09-AC2 (L1)** Riwayat simulasi: tanggal, mode, profil ujian (versi), skor per subtes, total, status ambang, durasi.
- **F09-AC3 (L2)** Grafik tren skor per subtes antar simulasi penuh; grafik dapat dibaca tanpa warna saja.
- **F09-AC4 (L2)** Peringkat topik terlemah berdasarkan akurasi tertimbang oleh jumlah soal terjawab; topik dengan data < N soal diberi label "data belum cukup" (N dikonfigurasi di SPEC-ANALYTICS).
- **F09-AC5 (L2)** Template evaluasi mingguan (Bab 11 §11.8) terisi otomatis untuk indikator terukur (akurasi per area, waktu rata-rata, soal ditinggalkan) dan manual untuk lainnya (latihan coding selesai, query SQL berhasil, mini-case IT selesai, jam tidur, fokus pekan depan).
- **F09-AC6** Semua angka dapat ditelusuri ke sesi sumbernya.

### F-10 Penaksir kelulusan — R3

Perkiraan peluang memenuhi ambang SKD berdasarkan riwayat simulasi. Metode dan batasan dirinci di SPEC-ANALYTICS.

**US-10.** Sebagai peserta, saya ingin perkiraan kesiapan saya terhadap ambang batas.

- **F10-AC1** Penaksir hanya aktif setelah minimal M simulasi penuh (M dikonfigurasi, usulan 3); sebelum itu menampilkan "data belum cukup".
- **F10-AC2** Output berupa **rentang/kategori kesiapan** (mis. "belum siap / mendekati / berpeluang") per subtes dan keseluruhan, bukan persentase tunggal yang tampak pasti.
- **F10-AC3** Selalu menampilkan batasan: berdasarkan profil ujian terpilih, bank soal latihan bukan soal asli, tidak memperhitungkan kompetisi/peringkat SKB (R-04, R-14).
- **F10-AC4** Pengguna dapat menyembunyikan penaksir di Pengaturan.

### F-11 Pelatih waktu per soal — R3

**US-11.** Sebagai peserta, saya ingin tahu apakah waktu saya per soal sudah sesuai target.

- **F11-AC1** Target waktu rata-rata dihitung dari Profil Ujian (baseline: 100 menit / 110 soal ≈ 54,5 detik per soal) dan dapat diatur per subtes.
- **F11-AC2** Setelah tiap simulasi, tampil waktu rata-rata per subtes dan topik dibanding target, serta soal yang memakan waktu terbanyak.
- **F11-AC3** Menampilkan strategi spesifik: kapan melewati dan menandai ragu-ragu pada TIU numerik/figural (Bab 4, Bab 5 §5.6, Bab 11).
- **F11-AC4** Pada mode latihan, pelatih opsional menampilkan penunjuk waktu halus (tidak mengganggu).

### F-12 Bank Kesalahan dan pengulangan berjarak — R3

**US-12.** Sebagai pelajar, saya ingin soal yang pernah salah muncul lagi pada waktu yang tepat.

- **F12-AC1** Setiap soal yang salah, ragu-ragu, atau dijawab terlalu lambat masuk Bank Kesalahan.
- **F12-AC2** Penjadwalan ulang memakai algoritma pengulangan berjarak yang ditetapkan di SPEC-ANALYTICS; sesi "Ulangan Hari Ini" menampilkan kartu/soal jatuh tempo.
- **F12-AC3** Soal keluar dari Bank Kesalahan setelah memenuhi kriteria penguasaan (SPEC-ANALYTICS).
- **F12-AC4** Pengguna dapat meninjau alasan kesalahan dan menulis catatan per soal.
- **F12-AC5** Jadwal ulang tetap benar setelah impor progres dan setelah perubahan zona waktu perangkat.

### F-13 Rencana belajar — R1 (L1), R3 (L2)

- **L1 (R1):** pengguna memilih template 7/14/21/30 hari (Bab 11 §11.3B) dan mendapat checklist harian yang dapat dicentang.
- **L2 (R3):** rencana adaptif berdasarkan sisa hari ke tanggal tes, hasil diagnostik, jabatan target, dan kemajuan; mode crash course.

**US-13.** Sebagai pemula, saya ingin rencana harian yang realistis.

- **F13-AC1 (L1)** Template 7/14/21/30 hari berisi tugas harian yang merujuk topik/latihan/simulasi di aplikasi (tautan langsung).
- **F13-AC2 (L1)** Tugas harian dapat dicentang; hari terlewat ditandai tanpa menghapus progres.
- **F13-AC3 (L1)** *Given* tanggal tes terisi, *then* aplikasi menyarankan template yang cocok dengan sisa hari; *given* tanggal kosong, *then* pengguna memilih sendiri tanpa saran berbasis tanggal.
- **F13-AC4 (L2)** Rencana adaptif memprioritaskan topik terlemah dan bobot ujian (TKP 45 soal, TIU 35, TWK 30 pada baseline) serta menyesuaikan waktu belajar harian pengguna.
- **F13-AC5 (L2)** *Given* beberapa hari terlewat, *then* rencana disusun ulang otomatis dengan tombol "Susun ulang" dan menjelaskan perubahan.
- **F13-AC6 (L2)** Rencana memuat blok SKB IT hanya bila pengguna memilih jalur SKB (F01-AC3).

### F-14 Pomodoro dan streak — R3

- **F14-AC1** Pengatur waktu fokus/istirahat dapat dikonfigurasi (default 25/5), notifikasi berupa suara/getar/visual tanpa meminta izin notifikasi sistem.
- **F14-AC2** Streak harian dihitung dari hari yang memiliki aktivitas belajar bermakna (kriteria di SPEC-ANALYTICS); streak tidak menghukum: ada "hari libur" yang tidak memutus streak.
- **F14-AC3** Waktu belajar harian tercatat dan masuk ke F-09.

### F-15 Flashcard dan contekan — R3

- **F15-AC1** Kartu dibuat dari "Fakta/rumus/aturan kunci" topik, Ringkasan Hafalan TWK (Bab 2 §2.12), rumus TIU numerik (Bab 4), dan konsep SKB IT; setiap kartu merujuk topik asalnya.
- **F15-AC2** Kartu berbagi mesin penjadwalan dengan F-12.
- **F15-AC3** "Contekan" adalah halaman ringkas per subtes yang dapat dicetak (F-17) dan dilihat offline.

### F-16 Pencarian, bookmark, dan catatan — R2

- **F16-AC1** Pencarian global bekerja offline atas materi, glosarium, FAQ, dan (opsional) teks soal; hasil dikelompokkan menurut modul dan menyoroti kecocokan.
- **F16-AC2** Pencarian toleran terhadap huruf besar/kecil dan diakritik; hasil < 300 ms untuk korpus penuh pada perangkat menengah.
- **F16-AC3** Bookmark pada topik, soal, dan kartu; halaman "Tersimpan".
- **F16-AC4** Catatan pribadi per topik (teks biasa, mendukung Markdown dasar) tersimpan lokal dan ikut ekspor.

### F-17 Ringkasan cetak/PDF — R4 (Stretch)

- **F17-AC1** Gaya cetak untuk contekan rumus, ringkasan hafalan TWK, checklist dokumen, dan checklist hari-H; bila tidak diselesaikan, fitur dikeluarkan secara eksplisit dari rilis.
- **F17-AC2** Hasil cetak muat pada A4, tanpa elemen navigasi, dengan tautan sumber tertulis lengkap.

### F-18 Panel Info Terkini dan editor Profil Ujian — R1

Alat agar pengguna dapat memperbarui informasi tanpa mengubah kode (R-07, P-5).

**US-14.** Sebagai pengguna, saya ingin memasukkan pengumuman resmi terbaru ke dalam aplikasi.

- **F18-AC1** Panel Info Terkini memuat entri bebas dengan field: judul, ringkasan, tanggal berlaku, tautan sumber resmi, tanggal diperbarui, status (`resmi_terverifikasi` / `belum_terverifikasi`).
- **F18-AC2** Entri bawaan menampilkan status CPNS 2026 apa adanya dari Bab 0 §0.3.12 (belum ada dasar resmi yang cukup per 6 November 2026) dan tautan SSCASN/BKN.
- **F18-AC3** **Editor Profil Ujian:** form untuk jumlah soal per subtes, durasi, skor per soal, ambang per kategori (termasuk `null`), ambang kumulatif, bobot SKD/SKB; validasi (mis. jumlah soal total = jumlah subtes; durasi > 0; bobot berjumlah 1,00).
- **F18-AC4** Profil baru dapat diberi nama dan **tahun berlaku**; profil baseline TA 2024 tidak dapat dihapus, hanya diduplikasi, dan ada tombol "Kembalikan ke baseline".
- **F18-AC5** *Given* profil diubah, *then* sesi lama tetap terikat pada versi profil yang dulu dipakai (F05-AC11).
- **F18-AC6** Badge permanen di header/layar ujian menampilkan profil aktif dan tahun berlakunya; untuk baseline: "Baseline TA 2024, bukan jaminan berlaku 2026/2027".

### F-19 Hal yang Belum Pasti dan verifikasi — R1

Mengangkat transparansi ke fitur kelas satu (G-4).

**US-15.** Sebagai pengguna, saya ingin satu tempat yang memperlihatkan semua hal yang belum pasti dan apa yang harus saya cek sendiri.

- **F19-AC1** Halaman agregat menggabungkan seluruh bagian "Hal yang Belum Pasti" dan "Yang Perlu Diverifikasi Pengguna" dari semua bab, dikelompokkan per modul, dengan tautan balik ke topik.
- **F19-AC2** Bagian "Yang Perlu Diverifikasi Pengguna" berbentuk checklist interaktif yang tersimpan.
- **F19-AC3** Item dapat difilter menurut lencana ⚠️/❌ dan menurut kebutuhan (administrasi, format ujian, SKB, regulasi TI).
- **F19-AC4** Setiap lencana ⚠️/❌ pada konten membuka item terkait di halaman ini.
- **F19-AC5** Daftar ini dihasilkan dari konten sumber oleh pipeline (CONTENT-PIPELINE), bukan disalin manual, sehingga tetap sinkron.

### F-20 Lapor jawaban keliru — R1

**US-16.** Sebagai pengguna, saya ingin menandai soal atau materi yang menurut saya salah.

- **F20-AC1** Tombol "Laporkan" pada setiap soal, pembahasan, dan paragraf materi; pengguna memilih alasan (kunci salah, ambigu, typo, fakta kedaluwarsa, lainnya) dan menulis catatan.
- **F20-AC2** Laporan tersimpan lokal, terlihat pada halaman "Laporan Saya", dan ikut ekspor dalam berkas terpisah yang dapat dikirim ke pembuat konten.
- **F20-AC3** Soal yang dilaporkan diberi penanda; pengaturan "kecualikan soal dilaporkan dari simulasi" tersedia (default: nonaktif, agar kolam tidak menyusut diam-diam).
- **F20-AC4** Format ekspor laporan memuat `question_id`, `content_version`, alasan, catatan, dan waktu, agar dapat diproses oleh pipeline.

### F-21 Glosarium dan FAQ — R2

- **F21-AC1** Glosarium dan FAQ diambil dari Bab 11 §11.3D dan dapat dicari (F-16).
- **F21-AC2** Istilah dalam materi yang ada di glosarium ditautkan atau diberi tooltip.
- **F21-AC3** Setiap entri berlabel keyakinan dan sumber bila bergantung regulasi.

### F-22 Ekspor/impor progres — R1

Mitigasi risiko kehilangan data karena tidak ada backend.

**US-17.** Sebagai pengguna, saya ingin mencadangkan dan memindahkan progres.

- **F22-AC1** Ekspor menghasilkan satu berkas JSON berversi berisi seluruh data pengguna: profil, status topik, sesi, jawaban, bank kesalahan, penjadwalan ulang, rencana, catatan, bookmark, checklist, pengaturan, profil ujian kustom, catatan formasi, laporan.
- **F22-AC2** Impor memvalidasi skema dan versi; berkas tidak valid ditolak dengan pesan jelas tanpa mengubah data yang ada.
- **F22-AC3** Impor menawarkan "Gabungkan" atau "Ganti semua"; "Ganti semua" meminta konfirmasi dan menawarkan ekspor cadangan terlebih dulu.
- **F22-AC4** Aplikasi mengingatkan ekspor berkala (default 7 hari sejak ekspor terakhir) dan meminta penyimpanan persisten perangkat bila tersedia.
- **F22-AC5** Berkas ekspor tidak memuat konten kursus (hanya data pengguna), dan memuat `content_version`.
- **F22-AC6** Uji bolak-balik: ekspor → hapus data → impor menghasilkan keadaan identik.

### F-23 Pengaturan dan aksesibilitas — R1

- **F23-AC1** Tema: terang, gelap, ikuti sistem. Seluruh layar teruji pada kedua tema dengan kontras memadai (NFR-A11Y).
- **F23-AC2** Ukuran huruf dapat diatur (minimal 3 tingkat); tata letak tidak rusak pada 200%.
- **F23-AC3** Opsi kurangi animasi; mengikuti preferensi sistem secara default.
- **F23-AC4** Reset data dengan konfirmasi ganda dan opsi ekspor sebelum menghapus.
- **F23-AC5** Pengaturan penaksir (F-10), pengecualian soal dilaporkan (F-20), ambang kuis penguasaan (F02-AC4), dan kategori formasi default tersedia.

### F-24 PWA dan mode offline — R1

- **F24-AC1** Setelah pemuatan pertama, seluruh fitur inti (materi, latihan, simulasi, kalkulator, panduan) berfungsi tanpa jaringan.
- **F24-AC2** Aplikasi dapat dipasang ke layar utama pada peramban yang mendukung.
- **F24-AC3** Saat versi konten baru tersedia, aplikasi menawarkan "Perbarui" tanpa memutus sesi ujian yang sedang berjalan dan tanpa kehilangan data pengguna.
- **F24-AC4** Tautan sumber resmi (eksternal) diberi ikon dan, saat offline, memberi pesan yang jelas.
- **F24-AC5** Indikator status offline/online tidak mengganggu simulasi.
- **F24-AC6** Versi konten dan versi skema data tampil di halaman Tentang.

### F-25 Latihan SQL dan logika di browser — R4 (Stretch)

- **F25-AC1** Sandbox SQL offline dengan skema contoh (mis. transaksi layanan publik); latihan memeriksa hasil kueri pengguna terhadap hasil yang diharapkan.
- **F25-AC2** Latihan logika/algoritma berbentuk penelusuran kode (trace) dan soal pseudocode dengan jawaban terstruktur; **tidak** menjalankan kode arbitrer dari sumber tak tepercaya.
- **F25-AC3** Semua dependensi tersedia offline; bila tidak dapat dipenuhi tanpa kompromi keamanan/ukuran, fitur dikeluarkan secara eksplisit.
- **F25-AC4** Hasil latihan masuk ke indikator "Query SQL berhasil" dan "Latihan coding selesai" pada evaluasi mingguan (F09-AC5).

---

## 9. Persyaratan non-fungsional

| ID | Kategori | Persyaratan |
|---|---|---|
| NFR-01 | Offline | Fitur inti berfungsi offline setelah pemuatan pertama (F-24) |
| NFR-02 | Privasi | Tidak ada telemetri, pelacakan, atau permintaan jaringan ke pihak ketiga saat runtime; satu-satunya permintaan keluar adalah tautan eksternal yang diklik pengguna |
| NFR-03 | Keandalan data | Penulisan progres bersifat atomik; sesi ujian disimpan setiap jawaban berubah; tidak ada kehilangan data saat tab ditutup mendadak |
| NFR-04 | Akurasi waktu | Timer bergantung jam dinding; simpangan terhadap waktu nyata ≤ 1 detik selama 100 menit, termasuk setelah tab di latar belakang dan pemuatan ulang |
| NFR-05 | Performa interaksi | Pemilihan jawaban dan pindah soal terasa instan (≤ 100 ms pada perangkat menengah); pencarian ≤ 300 ms (F16-AC2) |
| NFR-06 | Performa muat | Pemuatan awal berfungsi pada koneksi seluler lambat; materi dan kolam soal dimuat per modul (lazy) agar kerangka aplikasi cepat tampil; target ukuran dan anggaran dirinci di ARCHITECTURE |
| NFR-07 | Perangkat | Layar 360 px ke atas; peramban evergreen versi terkini (Chrome/Edge/Firefox/Safari) di Android, iOS, Windows, macOS, Linux |
| NFR-08 | Aksesibilitas | Target WCAG 2.1 AA: kontras, navigasi keyboard penuh, fokus terlihat, label untuk pembaca layar, status tidak hanya lewat warna, ukuran target sentuh memadai |
| NFR-09 | Bahasa | Antarmuka dan konten dalam Bahasa Indonesia baku |
| NFR-10 | Keamanan | Konten tidak dirender sebagai HTML mentah tanpa sanitasi; berkas impor divalidasi; tidak ada eksekusi kode dari konten atau berkas impor |
| NFR-11 | Pemeliharaan | Konten terpisah dari kode; menambah soal/topik cukup menambah berkas data sesuai skema dan lolos validasi |
| NFR-12 | Dependensi | Seminimal mungkin; setiap dependensi harus stabil, berlisensi jelas, dan tersedia offline (dibundel, bukan dimuat dari CDN saat runtime) |
| NFR-13 | Keterlacakan | Setiap soal dan materi dapat ditelusuri ke bab/topik Research Pack asal dan versi konten (`content_version`) |
| NFR-14 | Kompatibilitas data | Skema data pengguna berversi; migrasi antarversi tidak merusak ekspor lama |

---

## 10. Metrik keberhasilan

Karena tidak ada telemetri (NFR-02), metrik adalah **kriteria kualitas build** yang dapat diperiksa dan **indikator hasil belajar** yang dihitung lokal.

### 10.1 Kualitas konten dan build (diperiksa saat rilis)

| ID | Metrik | Target |
|---|---|---|
| M-01 | Topik yang memiliki seluruh komponen wajib (§6.1) | 100% |
| M-02 | Soal lolos validasi skema | 100% |
| M-03 | Soal dengan pembahasan lengkap dan alasan opsi salah (TKP: skor + alasan tiap opsi) | 100% |
| M-04 | Kunci TIU numerik terverifikasi independen oleh skrip | 100% |
| M-05 | Soal figural lolos validator aturan (satu jawaban benar) | 100% |
| M-06 | Soal duplikat/hampir duplikat dalam kolam | 0 |
| M-07 | Angka/klaim regulasi dengan tahun berlaku, sumber, tanggal akses, keyakinan | 100% |
| M-08 | Kolam soal terhadap target (§6.3) | ≥ minimum MVP pada R1; target penuh pada R3 |
| M-09 | Sampel acak 20 soal diverifikasi manual oleh pemilik produk | ≥ 19 benar; bila lebih rendah, jalankan verifikasi ulang seluruh kolam |
| M-10 | Fixture uji F07-AC5 dan skenario skoring SPEC-CAT lulus | 100% |

### 10.2 Kualitas produk

| ID | Metrik | Target |
|---|---|---|
| M-11 | Simulasi SKD penuh dapat diselesaikan dari mulai hingga hasil tanpa galat | 100% pada matriks perangkat uji |
| M-12 | Pemulihan sesi setelah muat ulang/penutupan tab | 100% pada skenario uji |
| M-13 | Simpangan timer | ≤ 1 detik / 100 menit |
| M-14 | Ekspor → hapus → impor menghasilkan keadaan identik | 100% |
| M-15 | Audit aksesibilitas otomatis tanpa pelanggaran kritis pada layar utama | 0 pelanggaran kritis |
| M-16 | Seluruh fitur inti berfungsi mode pesawat setelah pemuatan pertama | Lulus |
| M-17 | **Kesiapan bank soal:** `npm run bank:check` lulus untuk tingkat rilis (r1: ≥ 3 simulasi penuh tanpa soal berulang; full: ≥ 5 simulasi penuh, ≥ 5 mini-test, ≥ 3 diagnostik, ≥ 3 CAT SKB), seluruh soal eligible terverifikasi, konten segar dan ada rekaman cek ulang sumber resmi (CONTENT-PIPELINE §8) | Kode keluar 0 |

### 10.3 Indikator hasil belajar (untuk pengguna, dihitung lokal)

| ID | Indikator | Penggunaan |
|---|---|---|
| L-01 | Persentase kurikulum `dikuasai` | Dasbor (F-09) |
| L-02 | Tren skor simulasi penuh per subtes | Dasbor, penaksir |
| L-03 | Akurasi per topik dan waktu per soal terhadap target | Pelatih waktu |
| L-04 | Jumlah soal di Bank Kesalahan dan laju penyelesaiannya | F-12 |
| L-05 | Kepatuhan terhadap rencana belajar | F-13 |

---

## 11. Risiko produk

| ID | Risiko | Dampak | Mitigasi |
|---|---|---|---|
| RK-01 | Kunci jawaban salah atau pembahasan keliru | Pengguna belajar hal yang salah | Pipeline validasi; skrip untuk numerik; verifikasi ulang oleh sesi terpisah; sampel manual (M-09); tombol lapor (F-20) |
| RK-02 | Regulasi berubah/kedaluwarsa (passing grade, format, bobot) | Simulasi menyesatkan | Profil Ujian berbasis konfigurasi; badge tahun berlaku; Info Terkini; halaman Hal yang Belum Pasti (R-07, R-11) |
| RK-03 | Pengguna mengira baseline 2024 pasti berlaku di seleksi mendatang | Salah ekspektasi | Badge permanen dan disclaimer onboarding; hasil simulasi menyertakan label (F18-AC6) |
| RK-04 | Skor TKP model dianggap resmi | Strategi salah | Label "skor model latihan" (R-08) |
| RK-05 | Format SKB asli sangat beragam | Simulasi SKB tidak mewakili | Profil SKB dapat dikonfigurasi; pernyataan eksplisit (R-06) |
| RK-06 | Cakupan terlalu besar untuk waktu persiapan | Tidak selesai tepat waktu | Rilis bertahap; R1 sudah bernilai penuh untuk SKD; urutan prioritas ROADMAP |
| RK-07 | Soal figural SVG sulit dibuat benar dan beragam | Kolam figural kecil/cacat | Generator + validator otomatis; target figural moderat (§6.3); bila tidak tercapai, kecilkan kolam dan nyatakan terus terang |
| RK-08 | Kehilangan data pengguna (tanpa backend) | Hilang progres | Penyimpanan persisten, ekspor berkala, pengingat (F22-AC4) |
| RK-09 | Timer tidak akurat saat tab di latar belakang atau perangkat tidur | Hasil simulasi tak adil | Timer berbasis jam dinding; skenario uji khusus (NFR-04) |
| RK-10 | Pelanggaran hak cipta (menyalin soal asli) | Masalah hukum, kredibilitas | Seluruh soal `origin = "original"`; pipeline menolak soal yang tidak berpenanda (R-13) |
| RK-11 | Latihan keamanan disalahgunakan | Risiko etis/hukum | Pernyataan keselamatan; tidak ada alat ofensif (R-12) |
| RK-12 | Penaksir kelulusan menimbulkan rasa aman/cemas palsu | Keputusan belajar salah | Rentang kategori, ambang data minimum, batasan tertulis, opsi sembunyikan (F-10) |
| RK-13 | Kolam soal menyusut karena pengecualian soal dilaporkan | Simulasi berulang | Default pengecualian nonaktif; peringatan bila kolam di bawah kecukupan |
| RK-14 | Service worker dan penyimpanan tidak berfungsi bila dibuka dari berkas lokal (`file://`) atau dari alamat jaringan lokal non-HTTPS | Offline/PWA gagal | Hosting GitHub Pages (HTTPS) ditetapkan; pengembangan memakai `localhost` (ARCHITECTURE §15) |
| RK-15 | Ukuran kolam materi + soal membebani perangkat murah | Lambat/gagal muat | Pemuatan per modul; anggaran ukuran di ARCHITECTURE |

---

## 12. Konvensi lintas-dokumen (wajib dipatuhi)

### 12.1 Istilah

| Istilah | Definisi |
|---|---|
| **Kursus** | Seluruh isi aplikasi |
| **Modul** | Kelompok topik sebidang (§6.2) |
| **Topik** | Unit belajar dengan 9 komponen |
| **Komponen** | Bagian baku dalam topik (§6.1) |
| **Soal** | Satu butir pertanyaan pilihan ganda |
| **Kolam soal** | Kumpulan soal yang memenuhi syarat untuk sebuah sesi |
| **Sesi** | Satu kali pengerjaan soal (latihan, kuis, atau simulasi) |
| **Simulasi** | Sesi dengan Profil Ujian (mode `ujian_penuh`, `mini_test`, `diagnostik`) |
| **Profil Ujian** | Konfigurasi bertahun: komposisi soal, durasi, skor, ambang, bobot |
| **Profil SKB** | Konfigurasi komponen dan bobot SKB |
| **Kategori formasi** | Kelompok ambang batas (umum, cumlaude, disabilitas, dll.) |
| **Keyakinan** | Tingkat verifikasi klaim: ✅ / ⚠️ / ❌ |
| **Baseline TA 2024** | Angka dan aturan terverifikasi dari pelaksanaan seleksi TA 2024 |

### 12.2 Konvensi penamaan

- **Bahasa:** UI dan konten Bahasa Indonesia; identifier kode dan nama field berbahasa Inggris atau istilah baku domain yang tercantum di bawah.
- **Field JSON:** `snake_case` (selaras dengan metadata Research Pack seperti `recruitment_year`, `pattern_type`, `answer_key`).
- **ID:** huruf kecil, `kebab-case`, tanpa spasi; tidak mengandung `/`, `\`, tanda kutip.

### 12.3 Format ID

| Entitas | Pola | Contoh |
|---|---|---|
| Modul | `module_id` = slug modul §6.2 | `tiu-numerik` |
| Topik | `topic_id` = slug §6.2 | `twk-03-lembaga-negara` |
| Soal | `question_id` = `q-{topic_id}-{nnn}` | `q-twk-01-pancasila-007` |
| Kuis penguasaan | `question_id` sama; penanda `usage` = `mastery` | |
| Flashcard | `card_id` = `c-{topic_id}-{nnn}` | `c-tiu-numerik-02-deret-angka-004` |
| Profil Ujian | `exam_profile_id` = `{jenis}-ta{tahun}` (kategori formasi dipilih terpisah, DATA-SCHEMA DS-A4) | `skd-ta2024` |
| Profil SKB | `skb_profile_id` | `skb-it-latihan-placeholder` |
| Rencana belajar | `plan_template_id` | `plan-14-hari` |
| Sesi | `session_id` = UUID | |

### 12.4 Enum baku

| Enum | Nilai |
|---|---|
| `subtest` | `twk`, `tiu`, `tkp`, `skb_it` |
| `tiu_area` | `verbal`, `numerik`, `figural` |
| `question_scope` | `skd`, `skb_it`, `panduan` |
| `difficulty` | `mudah`, `sedang`, `sulit` |
| `scoring_model` | `benar_salah`, `tkp_bobot` |
| `confidence` | `verified` (✅), `uncertain` (⚠️), `not_found` (❌) |
| `session_mode` | `latihan`, `ujian_penuh`, `mini_test`, `diagnostik`, `kuis_penguasaan`, `ulangan` |
| `nav_status` (CAT) | `terjawab`, `ragu`, `kosong` (+ penanda aktif) |
| `topic_status` | `belum_mulai`, `sedang_dipelajari`, `dikuasai`, `dilewati` |
| `question_origin` | `original` (satu-satunya nilai valid) |
| `question_usage` | `bank`, `mastery`, `example` |
| `formation_category` | `umum`, `kalimantan`, `cumlaude`, `diaspora`, `disabilitas`, `papua`, `daerah_tertinggal` |
| `report_reason` | `kunci_salah`, `ambigu`, `typo`, `fakta_kedaluwarsa`, `lainnya` |

### 12.5 Struktur folder yang dijanjikan di tingkat repositori

Hanya tingkat atas yang ditetapkan di sini; struktur terperinci ditetapkan di ARCHITECTURE.

```
/docs        dokumen blueprint (10 berkas)
/research    Research Pack Bab 0–11 (sumber kebenaran konten, hanya-baca)
CLAUDE.md    konteks agen (akar repo)
```

### 12.6 Aturan label yang selalu berlaku

1. Angka regulasi selalu bersama **tahun berlaku**.
2. Skor TKP selalu berlabel **"skor model latihan"**.
3. Distribusi soal/komposisi kompetensi dari SPEC selalu berlabel **"rancangan latihan"**.
4. Nilai `null` formasi selalu ditampilkan **"tidak disebutkan dalam sumber yang diinput"**.
5. Penaksir dan worksheet selalu berlabel **"alat bantu, bukan jaminan"**.

---

## 13. Asumsi

Asumsi berikut dibuat secara sadar. Pemilik produk dapat menolak atau mengubah salah satunya; dokumen turunan akan mengikuti.

| ID | Asumsi | Alasan |
|---|---|---|
| A-01 | Satu pengguna per perangkat, tanpa akun atau sinkronisasi | Non-tujuan 4 (§4.2); privasi |
| A-02 | Tanggal tes tidak diasumsikan; diisi pengguna | R-07 |
| A-03 | Ambang kuis penguasaan default 4 dari 5 (80%), bersifat gerbang lunak dan selalu dapat dilewati | Tidak ditetapkan riset; pengguna bisa memiliki waktu singkat |
| A-04 | Profil Ujian default `skd-ta2024` (memuat semua kategori); kategori formasi dipilih pengguna | R-01, R-03 |
| A-05 | Target jumlah soal di §6.3 (selaras angka Anda: TWK ≥ 200, TIU ≥ 250, TKP ≥ 250, SKB IT ≥ 250) | Riset menetapkan distribusi per topik, bukan total |
| A-06 | Mini-test = 22 soal (6 TWK, 7 TIU, 9 TKP) dalam 20 menit (proporsional terhadap 110 soal/100 menit); Diagnostik ≈ 50 soal (2 soal per topik SKD) dalam 45 menit, tanpa autosubmit ketat | Tidak ada format resmi untuk keduanya; ini desain latihan |
| A-07 | Profil SKB latihan memakai angka **placeholder** (usulan 50 soal / 60 menit) berlabel "bukan format resmi" | R-06: tidak ada format SKB universal |
| A-08 | Hanya Bahasa Indonesia | NFR-09 |
| A-09 | Tanpa telemetri atau analitik pihak ketiga | NFR-02 |
| A-10 | Pembanding formasi dikirim dengan beberapa contoh historis TA 2024 berlabel dan dapat dihapus | Bab 0 §0.3.10–0.3.11 (contoh historis ✅) |
| A-11 | Research Pack adalah sumber kebenaran konten; perubahan konten melalui pipeline, bukan edit langsung hasil build | P-1 |
| A-12 | Target perangkat: ponsel Android/iOS menengah dan peramban desktop modern | NFR-07 |
| A-13 | Simulasi mengikuti hanya satu kategori formasi per sesi, dipilih sebelum mulai | R-03 |
| A-14 | Semua soal pilihan ganda dengan satu jawaban terpilih (tidak ada pilihan ganda kompleks) | Format SKD yang dirujuk; menyederhanakan skema |
| A-15 | Kolom "pembahasan tiap opsi" wajib untuk semua soal, termasuk soal kuis | Selaras format Research Pack |

---

## 14. Pertanyaan terbuka

Setiap pertanyaan memiliki **default** yang akan dipakai dokumen turunan jika Anda tidak mengubahnya.

| ID | Pertanyaan | Default | Dampak |
|---|---|---|---|
| Q-01 | Jabatan dan instansi target sudah spesifik (mis. Pranata Komputer di instansi tertentu)? | Belum spesifik; semua jalur IT | Prioritas topik SKB, rencana belajar, profil SKB |
| Q-02 | Apakah perlu kategori formasi non-umum (cumlaude, disabilitas, dll.) untuk simulasi? | Semua kategori tersedia, default `umum` | Antarmuka pemilih kategori |
| Q-03 | Apakah target jumlah soal §6.3 dapat diterima, atau ingin diturunkan agar lebih cepat selesai dan diverifikasi? | Gunakan §6.3 dengan minimum MVP sebagai batas rilis R1 | Waktu produksi konten, M-08 |
| Q-04 | Apakah mini-test dan diagnostik (A-06) sesuai selera? | Gunakan A-06 | SPEC-CAT |
| Q-05 | ~~Aplikasi dibuka dari berkas lokal atau di-host?~~ **DIPUTUSKAN (7 Nov 2026):** di-host di **GitHub Pages publik tanpa layar login**; pengembangan di `localhost`; dipakai dari ponsel dan laptop | — (lihat ARCHITECTURE §2.2 dan §15) | ARCHITECTURE, F-24 |
| Q-06 | Perlu penaksir kelulusan (F-10) tampil secara default? | Tampil setelah ≥ 3 simulasi penuh, dapat disembunyikan | UX, kecemasan pengguna |
| Q-07 | Apakah rencana belajar perlu terhubung ke kalender perangkat (ekspor .ics)? | Tidak (di luar cakupan) | Ruang lingkup F-13 |
| Q-08 | Apakah bank soal figural dengan SVG cukup di angka §6.3 atau ingin lebih kecil lebih dulu? | 45 (minimum MVP 27) | Beban generator/validator |
| Q-09 | Apakah seed contoh formasi historis (A-10) diinginkan? | Ya, berlabel dan dapat dihapus | Konten F-08 |
| Q-10 | Apakah konten Bab 7 (gaji/tunjangan) perlu angka nominal, atau cukup struktur dan tautan sumber? | Struktur + angka yang ada di Bab 7 dengan ⚠️ | F-03, risiko kedaluwarsa |

---

## 15. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari PRD |
|---|---|
| `ARCHITECTURE.md` | NFR-01…14, rilis (§7), keputusan hosting (Q-05), anggaran ukuran, strategi penyimpanan dan pencarian untuk F-16/F-22 |
| `DATA-SCHEMA.md` | Enum (§12.4), format ID (§12.3), field formasi (F08-AC1), field soal figural (R-09), skema Profil Ujian dengan `null` (R-03) |
| `SPEC-CAT.md` | F-05, F-07, R-01 s.d. R-05, A-06, NFR-04 |
| `SPEC-ANALYTICS.md` | F-09 L2, F-10, F-11, F-12, F-13 L2, F-14 |
| `UX-SPEC.md` | Semua fitur, NFR-08, aturan label (§12.6) |
| `CONTENT-PIPELINE.md` | §6 (inventaris dan target), R-09, R-11, R-13, M-01…M-10, F-19 (agregasi otomatis) |
| `TEST-PLAN.md` | Seluruh AC, fixture F07-AC5, metrik §10 |
| `ROADMAP.md` | Rilis R1–R4 dan definisi selesai (§7) |
| `CLAUDE.md` | Prinsip P-1…P-8, konvensi §12, daftar dokumen wajib dibaca |

---

**Akhir PRD.md.** Dokumen berikutnya: `ARCHITECTURE.md` (menunggu perintah "lanjut").
