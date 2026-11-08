  # CONTENT-PIPELINE — Produksi, Verifikasi, dan Kesiapan Konten

  | Atribut | Nilai |
  |---|---|
  | Dokumen | `docs/CONTENT-PIPELINE.md` (7 dari 10 dokumen blueprint) |
  | Versi | 1.0 |
  | Tanggal | 7 November 2026 |
  | Status | Draf untuk persetujuan pemilik produk |
  | Bergantung pada | `PRD.md` (§6, R-09, R-11, R-13, M-01…M-10), `ARCHITECTURE.md` (§5, §6), `DATA-SCHEMA.md` (§4, §9), `SPEC-CAT.md` (§3, SC-05) |
  | Skrip | `scripts/{validate-content,verify/*,gen-figural/*,build-content,bank-check,content-status,blind/*}.ts` |

  **Cara membaca.** Dokumen ini adalah prosedur kerja agen untuk menghasilkan seluruh konten. §8 (**Pemeriksa Kesiapan Bank, `bank:check`**) adalah gerbang yang menentukan apakah bank soal cukup dan mutakhir untuk simulasi tryout yang nyata; bila tidak, agen **wajib** menambah soal sampai lolos. Aturan bernomor `CP-xx` dirujuk TEST-PLAN.

  ---

  ## 1. Prinsip dan arti "mutakhir"

  | ID | Prinsip |
  |---|---|
  | CP-P1 | **Tidak mengarang fakta regulasi.** Fakta ujian/regulasi hanya dari Research Pack (`/research`) atau dari sumber resmi yang **diambil dan dicatat** (URL + tanggal akses). Bila tidak dapat dipastikan, tandai `uncertain` atau jangan masukkan. |
  | CP-P2 | **Orisinal.** Semua soal ditulis ulang oleh pipeline; dilarang menyalin soal ujian asli atau soal berhak cipta (R-13). |
  | CP-P3 | **Akurat sebelum banyak.** Soal ber-kunci ambigu dibuang; kunci diverifikasi berlapis (§7). |
  | CP-P4 | **Dapat ditelusuri.** Setiap soal/butir materi menunjuk bagian Research Pack asal (`research_anchor`). |
  | CP-P5 | **Jujur tentang label.** TKP berlabel "skor model latihan"; distribusi berlabel "rancangan latihan"; `null` formasi berlabel baku (PRD §12.6). |
  | CP-P6 | **Kecukupan terukur.** Kecukupan bank dibuktikan oleh `bank:check`, bukan dinyatakan. |

  ### 1.1 Apa arti "mutakhir"

  Aplikasi ini **tidak dapat menjamin** kesesuaian dengan aturan yang belum terbit. Arti "mutakhir" yang dapat ditegakkan:

  1. **Selaras dengan Research Pack** per 6 November 2026 (baseline TA 2024 untuk format dan ambang; status CPNS 2026 belum ada pengumuman resmi yang cukup).
  2. **Segar:** setiap butir yang bergantung regulasi memiliki `regulation_year`, `source_refs` bertanggal akses, dan `last_verified` yang tidak lebih tua dari jendela kesegaran (`FRESHNESS_DAYS`, default 180 hari).
  3. **Dicek ulang ke sumber resmi** pada waktu build menurut prosedur §8.6 (jika agen memiliki akses web); hasilnya dicatat di `content/qa/freshness-recheck.json`.
  4. **Perubahan resmi baru** (format, ambang, bobot, aturan) ditangani dengan profil baru + revisi/penghapusan soal terdampak (§8.6), bukan dengan menimpa baseline.
  5. Bila akses web tidak ada, hasil pengecekan berstatus `tidak_dapat_diperiksa`, dilaporkan terang-terangan, dan pemilik produk memverifikasi sendiri (aplikasi tetap menampilkan label baseline).

  ---

  ## 2. Sumber dan apa yang sudah ada

  | Aset di Research Pack | Dipakai untuk | Tindak lanjut pipeline |
  |---|---|---|
  | 12 bab Markdown, ≈ 494 KB | Materi topik (`content/topics`), modul (`content/modules`) | Normalisasi struktur (§4); tidak mengubah fakta |
  | Blok **"Contoh soal berpembahasan"** per topik (3–5 soal) | Soal `usage = example` (ID 900–909) | Ubah ke skema soal; lengkapi `per_option` bila belum ada |
  | Blok **"SPEC bank soal"** per topik (tipe, distribusi, kesulitan, pola pengecoh, 5 soal contoh) | Panduan penulisan; 5 soal contoh menjadi soal `bank` awal | Dibaca sebagai spesifikasi, tidak ditampilkan (komponen 7) |
  | Blok **"Kuis penguasaan"** (5 butir/topik; sebagian berbentuk tanya-jawab bebas) | Soal `usage = mastery` (ID 910–919) | Ubah menjadi **pilihan ganda** (lihat §4.4) |
  | "Hal yang Belum Pasti" dan "Yang Perlu Diverifikasi Pengguna" | F-19 | Diekstrak otomatis (§9.8) |
  | Contoh dan templat (rencana 7/14/21/30 hari, evaluasi mingguan, checklist) | Template, checklist | Diformalkan menjadi JSON (§9) |
  | Mini-lab (Bab 9 §9.8, 6 butir) dan mini-case (Bab 10 §10.8, 4 butir) | Lab SKB IT | Rubrik dan contoh jawaban **disusun pipeline** (§9.6) |

  **Yang harus ditulis pipeline (tidak ada di Research Pack):** sebagian besar bank soal (target PRD §6.3), flashcard, rubrik lab, rencana 21 hari harian, `position-topic-map.json`, ekspansi glosarium/FAQ bila perlu.

  ---

  ## 3. Struktur `content/` dan tahap kerja

  ```
  content/
  ├─ config/        modules.json  topics.json  position-topic-map.json
  │                 exam-profiles/skd-ta2024.json   skb-profiles/*.json
├─ modules/<module_id>.md                 # halaman modul (DATA-SCHEMA §4.3)
├─ topics/<module_id>/<topic_id>.md       # 9 komponen baku + extras
├─ questions/<topic_id>.json              # larik QuestionSource (bank + example + mastery)
├─ flashcards/<topic_id>.json
├─ figural/       specs/ (generator), svg/ (hasil, di-commit)
├─ meta/          glossary.json faq.json checklists/ plan-templates/ labs/
│                 info-seed.json formations-seed.json retired-ids.json
├─ qa/            verification-log.json  spotcheck-<tanggal>.md
│                 freshness-recheck.json  bank-readiness.json|.md  gaps.json
│                 BLOCKERS.md (bila ada)
├─ CHANGELOG.md   PROGRESS.md (dihasilkan)
```

| Tahap | Perintah | Hasil |
|---|---|---|
| 0 Inisialisasi | `npm run content:init` | Menghasilkan `config/modules.json`, `topics.json` dari PRD §6.2 dan kerangka berkas kosong |
| 1 Normalisasi topik | (kerja agen, §4) | `content/modules/*`, `content/topics/**` |
| 2 Soal awal dari Research Pack | (kerja agen, §4.4) | soal `example`, `mastery`, dan 5 soal SPEC sebagai `bank` |
| 3 Penulisan soal batch | (kerja agen, §5, §6) | `content/questions/*.json` |
| 4 Verifikasi | `npm run content:verify`, `blind:export/import` (§7) | `qa/verification-log.json`, `confidence` |
| 5 Pendukung | (kerja agen, §9) | flashcards, glosarium, FAQ, checklist, rencana, lab, seed |
| 6 Validasi | `npm run content:validate` | V-01…V-34 |
| 7 Kesiapan bank | `npm run bank:check` | `qa/bank-readiness.*`, `qa/gaps.json` |
| 8 Kompilasi | `npm run content:build` | `dist/content/*` + manifest |
| 9 Status | `npm run content:status` | `PROGRESS.md` (hitungan vs target) |

---

## 4. Normalisasi topik dari Research Pack

### 4.1 Prinsip

**CP-01.** Normalisasi bersifat **struktural**: memindahkan teks Research Pack ke struktur sembilan komponen baku (DATA-SCHEMA §4.2). Agen **tidak** menambah, menghapus, atau mengubah makna fakta. Perubahan teks yang diizinkan: perbaikan salah ketik yang jelas, penyesuaian format (tabel, daftar), penggantian rujukan silang antarbab menjadi tautan rute, dan penggantian sapaan ke "kamu" bila perlu. Setiap perubahan substantif harus dicatat di `CHANGELOG.md` dan harus merupakan perbaikan kesalahan faktual yang bersumber.

### 4.2 Pemetaan judul sumber ke komponen baku

Judul pada Research Pack bervariasi. Agen memetakan menurut kesamaan makna (daftar sinonim, tidak tertutup):

| Komponen baku | Sinonim judul pada sumber |
|---|---|
| `## Tujuan belajar` | "Tujuan belajar", "Tujuan belajar topik …" |
| `## Prasyarat` | "Prasyarat", "Prasyarat dan peta", "Persiapan" |
| `## Penjelasan dari nol` | "Penjelasan dari nol", "Pengantar", "Konsep dasar", bagian bernomor yang menjelaskan konsep |
| `## Fakta, rumus, dan aturan kunci` | "Fakta/rumus/aturan kunci", "Aturan kunci", "Ringkasan rumus", "Rumus", "Ringkasan hafalan" |
| `## Contoh soal berpembahasan` | "Contoh soal", "Contoh soal berpembahasan", "Soal latihan berpembahasan" |
| `## Pola soal dan jebakan` | "Pola soal dan jebakan", "Pola jebakan khas", "Jebakan umum" |
| `## SPEC bank soal` | "SPEC bank soal …" |
| `## Kuis penguasaan` | "Kuis penguasaan", "Kuis" |
| `## Sumber dan keyakinan` | "Sumber", "Sumber dan tanggal akses", "Sumber, tanggal akses, dan tingkat keyakinan", "Sumber status dan metadata regulasi" |

Bagian yang tidak cocok mana pun menjadi **`## Tambahan: <judul>`** (mis. "Strategi waktu TIU figural", "Peta Bab", "Panduan studi kasus IT", "Logika skor TKP"). Bagian **tingkat bab** (Peta Bab, Tujuan belajar bab, logika skor TKP §6.8, template evaluasi §11.8, "Hal yang Belum Pasti", "Yang Perlu Diverifikasi Pengguna") menjadi **halaman modul** (`content/modules/<module_id>.md`), bukan milik satu topik.

### 4.3 Pemetaan bab ke modul dan topik

Mengikuti PRD §6.2. Catatan khusus per bab:

| Bab | Catatan normalisasi |
|---|---|
| Bab 0 (`seleksi-01-regulasi-format`) | Satu topik besar; bagian 0.3 (tabel format, skor, passing grade, SKB, nilai akhir) tetap utuh sebagai penjelasan dan fakta kunci. Dipecah di UI menjadi sub-bagian (anchor), bukan topik terpisah. |
| Bab 1 (`admin-01-administrasi-strategi-formasi`) | Satu topik besar dengan banyak bagian (16); jadikan `extras` per bagian besar (dokumen, SSCASN, sanggah, penipuan, hari-H, worksheet). Checklist dokumen/hari-H juga diekspor ke `content/meta/checklists`. |
| Bab 2 (TWK, 10 topik) | Satu topik per subtopik utama (Pancasila, UUD 1945 & amendemen, lembaga negara, NKRI, Bhinneka/simbol/konsensus, bela negara, nasionalisme, sejarah, bahasa Indonesia, integritas). "Ringkasan hafalan" §2.12 menjadi `extras` modul dan sumber flashcard. |
| Bab 3 (TIU verbal, 4 topik) | `Topik 3.1…3.4`; "Bacaan latihan utama" menjadi `extras` topik 3.3. |
| Bab 4 (TIU numerik, 4 topik) | `Topik 4.1…4.4`; "Peta Bab" menjadi halaman modul. |
| Bab 5 (TIU figural, 3 topik) | Kelompokkan jenis pola ke tiga topik (transformasi; serial atribut; analogi/matriks/gambar berbeda); "Strategi waktu" menjadi `extras`. |
| Bab 6 (TKP, 4 topik) | Logika skor TKP §6.8 menjadi halaman modul (dan ditautkan dari tiap topik). |
| Bab 7 (5 topik) | Satu topik per bagian utama. |
| Bab 8–10 (12 topik SKB IT) | Bab 8 = 3 topik; Bab 9 = 5 topik; Bab 10 = 4 topik (A–D). Mini-lab/mini-case menjadi `content/meta/labs`, ditautkan dari topik terkait. |
| Bab 11 (4 topik) | 11A–11D. Template evaluasi mingguan §11.8 = halaman modul; glosarium dan FAQ (11D) juga diekspor ke `meta/glossary.json` dan `meta/faq.json`. |

### 4.4 Konversi soal dari Research Pack ke skema

1. **Contoh soal berpembahasan** → `usage = example`, ID 900–909. Opsi A–D pada sumber dipertahankan; **bila hanya 4 opsi**, tambahkan opsi kelima yang masuk akal (dokumentasikan di `CHANGELOG.md`) agar seragam 5 opsi, kecuali pipeline memutuskan memakai 4 opsi untuk soal tertentu (diizinkan: 4–5, DATA-SCHEMA DS-A1). Lengkapi `explanation.per_option` untuk **setiap** opsi.
2. **Kuis penguasaan** berbentuk tanya-jawab bebas ("Kunci: …") → ubah menjadi **pilihan ganda**: kunci Research Pack menjadi opsi benar; tulis tiga–empat pengecoh masuk akal berdasarkan kesalahan umum yang tercantum pada topik; `usage = mastery`, ID 910–919 (tepat 5 per topik, V-20).
3. **5 soal contoh pada blok SPEC** → `usage = bank`, ID dari 001, bila memenuhi aturan kualitas.
4. Tiap soal hasil konversi mendapat `research_anchor` ke bagian asal; `verification.method` awal = `research_trace` dan `confidence = 'uncertain'` sampai lolos §7.

### 4.5 Frontmatter dan keyakinan topik

- Isi frontmatter sesuai DATA-SCHEMA §4.2.
- `confidence` topik = keyakinan **terendah** di antara klaim bergantung regulasi di topik itu (⚠️ → `uncertain`; ❌ → `not_found`; selainnya `verified`).
- `last_verified` = tanggal terbaru pemeriksaan yang dapat dibuktikan (tanggal akses sumber pada Research Pack atau tanggal verifikasi ulang §8.6).
- `sources`: salin dari bagian sumber Research Pack lengkap dengan URL dan tanggal akses.

---

## 5. Penulisan soal

### 5.1 Alur batch (berlaku untuk semua subtes)

**CP-02.** Untuk setiap topik dan setiap batch (≤ 25 soal):

1. Baca topik normalisasi dan blok SPEC (tipe, distribusi, kesulitan, pola pengecoh).
2. Hitung **kekurangan** terhadap target (`content:status` atau `gaps.json`), per kesulitan dan subtopik.
3. Tulis soal sesuai kekurangan (aturan subtes di bawah).
4. Jalankan `content:validate`; perbaiki sampai hijau.
5. Jalankan verifikasi sesuai jenis (§7): skrip untuk numerik/figural/SQL; ekspor "buta" untuk penyelesaian ulang.
6. Perbarui `confidence`/`verification`; buang atau perbaiki soal yang tidak cocok.
7. Commit dengan pesan `content(<topic_id>): +N soal (m/s/h)`; tambah catatan ke `CHANGELOG.md`.

### 5.2 Aturan umum kualitas soal

| ID | Aturan |
|---|---|
| CP-03 | Satu jawaban benar yang tidak dapat diperdebatkan; bila ada keraguan, buang atau tulis ulang |
| CP-04 | Pengecoh masuk akal dan mencerminkan kesalahan nyata; tidak ada pengecoh yang jelas konyol atau mustahil |
| CP-05 | Opsi tidak saling merujuk dan tidak memuat "semua benar/salah" (V-13) |
| CP-06 | Panjang dan tata bahasa opsi seragam; opsi benar tidak sistematis paling panjang |
| CP-07 | Tidak ada kata penunjuk kunci ("selalu", "tidak pernah") yang mudah ditebak bila tidak relevan |
| CP-08 | Stem mandiri: dapat dipahami tanpa soal lain; bacaan disertakan penuh |
| CP-09 | Bahasa Indonesia baku; istilah resmi sesuai Research Pack |
| CP-10 | Distribusi letak kunci di sumber merata (§8.3 C-06) |
| CP-11 | Setiap soal memiliki `per_option` untuk semua opsi, ringkas dan menjelaskan *mengapa* |
| CP-12 | Tingkat kesulitan sesuai definisi SPEC topik (mudah/sedang/sulit) dan dicek terhadap `target_seconds` yang masuk akal |
| CP-13 | Tidak ada nama orang nyata atau instansi nyata dalam skenario yang menyiratkan fakta; gunakan nama generik |
| CP-14 | Tahun/angka regulasi di stem ditandai `regulation_dependent = true` |

### 5.3 TWK

- Sumber fakta: hanya Research Pack Bab 2 (dan Bab 0/7 bila relevan). Fakta di luar Research Pack **dilarang** kecuali diambil dari sumber resmi yang dicatat (§1).
- Tipe: pengetahuan faktual (pasal/lembaga/tanggal), pemahaman konsep, penerapan nilai pada kasus, identifikasi sikap benar (nasionalisme, integritas, bela negara), bahasa Indonesia (EYD/PUEBI sesuai Bab 2).
- Soal pasal/UU: `regulation_dependent = true` dengan `regulation_year` dan sumber.
- Hindari trik semantik tanpa dasar materi.

### 5.4 TIU verbal

- **Kosakata dan pemaknaan:** sinonim, antonim, kata baku, makna kontekstual; kata dan makna dirujuk pada Bab 3.1.
- **Analogi:** hubungan antarkata sebagaimana tipologi Bab 3.2; satu hubungan dominan.
- **Bacaan dan penalaran kritis:** bacaan orisinal 120–250 kata (ditulis pipeline, bukan salinan); pertanyaan inferensi, gagasan utama, kesimpulan, asumsi.
- **Logika:** silogisme, penalaran analitis, urutan/penempatan; kasus diverifikasi dengan **tabel kebenaran atau pencocokan kendala** dalam skrip bila memungkinkan (§7.1).

### 5.5 TIU numerik (kunci diverifikasi skrip)

**CP-15.** Setiap soal numerik wajib: (a) `verification.method = 'script'`; (b) `solver_id` terdaftar di `scripts/verify/solvers`; (c) `params` yang cukup untuk menghitung ulang jawaban; (d) `value` numerik pada **setiap** opsi; (e) `explanation.steps` tidak kosong.

Penyelesai (`solver`) menerima `params` dan mengembalikan jawaban eksak (bilangan rasional/bulat; tanpa float bila dapat dihindari) sehingga dapat dibandingkan dengan `value` opsi benar. Skrip `content:verify`: hitung ulang, bandingkan dengan `answer_key`, pastikan **tepat satu** opsi memiliki nilai sama dengan hasil, dan bahwa pengecoh **berbeda** satu sama lain.

Katalog penyelesai awal (tambahkan sesuai SPEC topik; setiap penyelesai punya uji unit):

| Topik | Penyelesai (`solver_id`) |
|---|---|
| 4.1 Berhitung dasar | `operasi-campuran`, `bilangan-negatif`, `pecahan`, `desimal`, `persen`, `persen-bertingkat`, `pangkat-akar`, `estimasi` |
| 4.2 Deret angka | `deret-aritmetika`, `deret-geometri`, `selisih-bertingkat`, `deret-bergantian`, `deret-operasi-berulang` |
| 4.3 Perbandingan | `rasio-pembagian`, `senilai`, `berbalik-nilai`, `perbandingan-dua-kuantitas`, `tabel-persentase` |
| 4.4 Soal cerita | `harga-diskon-untung-rugi`, `rata-rata`, `kecepatan-jarak-waktu`, `pekerjaan-produktivitas`, `umur`, `campuran-sederhana` |

**Pembangkitan pengecoh:** dari kesalahan khas (salah urutan operasi, salah basis persen, lupa tanda, salah satuan) sebagaimana pola pengecoh pada SPEC topik; setiap pengecoh dibangkitkan **dengan fungsi** yang dicatat di penjelasan `per_option` ("menganggap …").

**Presisi:** hindari jawaban yang memerlukan pembulatan ambigu; bila pembulatan diperlukan, nyatakan dalam stem.

### 5.6 TIU figural (generator + validator)

**CP-16.** Setiap soal figural dibuat oleh **generator** di `content/figural/specs` dan `scripts/gen-figural`, bukan digambar bebas:

1. **Pustaka bentuk:** primitif SVG (lingkaran, persegi, segitiga, garis, panah, titik) dalam `viewBox="0 0 100 100"`, palet tetap (hitam, abu, satu warna aksen) agar dapat dibaca pada latar putih.
2. **Aturan pola** (selaras Bab 5 §5.7, R-09): rotasi bertahap, pencerminan, penambahan/pengurangan elemen, pergeseran posisi, perubahan ukuran/warna/isi, kombinasi; `rule_count` 1 (mudah), 2 (sedang), 3 (sulit).
3. **Pembangkit opsi:** satu opsi benar dari aturan; pengecoh dari pelanggaran satu aturan (mis. arah putar salah, cermin salah) — **tidak boleh** dua opsi memenuhi aturan.
4. **Validator:** menerapkan aturan secara mandiri pada setiap opsi dan memastikan hanya satu yang sesuai; memeriksa bahwa opsi pengecoh berbeda visual; memeriksa batas ukuran berkas (< 4 KB per SVG).
5. **Metadata** `figural_meta` lengkap (DATA-SCHEMA §4.4.1), `generator_id`, `generator_seed` agar dapat direproduksi.
6. **Aksesibilitas:** `alt` deskriptif tiap gambar (urutan transformasi dalam kata-kata).
7. **Sanitasi** SVG (V-11/V-32); dilarang `<script>`, `on*`, referensi eksternal.
8. **Keragaman:** deteksi duplikat berdasarkan tanda tangan pola (aturan + parameter), bukan hanya teks.

Bila generator tidak mampu menghasilkan jumlah/variasi yang memadai, **perkecil kolam figural** dan nyatakan terus terang di `PROGRESS.md` dan laporan akhir (RK-07); jangan menurunkan kualitas.

### 5.7 TKP

**CP-17.** Setiap soal TKP memiliki **5 opsi** dengan skor **1–5 unik** (rancangan latihan, R-08) dan `tkp_meta` lengkap. Ketentuan:

- **Logika penilaian** mengikuti Bab 6 §6.8 (legalitas, kewenangan, kepentingan publik, kolaborasi, transparansi, proporsionalitas, akuntabilitas); `tkp_meta.best_action` menjelaskan opsi 5; `why_other_options_weaker` menjelaskan gradasi.
- Opsi saling **berbeda kualitas** secara bertahap; tidak ada dua opsi hampir identik.
- Hindari "kunci kata" yang mudah ditebak (mis. selalu memilih opsi terpanjang atau yang memuat "koordinasi"); variasikan.
- Skenario konsisten dengan nilai BerAKHLAK, pelayanan publik, hak/kewajiban, kode etik, konflik kepentingan, sosial-budaya, TIK dan anti-radikalisme (Bab 6).
- Soal berisi rujukan aturan ditandai `regulation_dependent`.
- Setiap tampilan skor TKP berlabel "skor model latihan" (UX §10.1).

### 5.8 SKB IT

- Sumber: Bab 8 (pemrograman, struktur data, basis data/SQL, RPL), Bab 9 (jaringan, keamanan, OS, cloud, data/BI/ML, manajemen proyek), Bab 10 (SPBE, SDI, UU ITE/PDP, tata kelola).
- **Bahasa kode:** gunakan **pseudokode netral** atau **JavaScript**; hindari bahasa lain agar dapat diverifikasi skrip.
- **Soal keluaran kode (JS):** diverifikasi dengan mengeksekusi cuplikan pada sandbox `node:vm` dengan batas waktu; hasil cocok dengan kunci (`method = 'script'`, `solver_id = 'js-eval'`).
- **Soal SQL:** diverifikasi dengan SQLite (dependensi pengembangan `sql.js` saja; **ditambahkan ke daftar dependensi disetujui** ARCHITECTURE §3.4 sebagai dev) pada skema contoh deterministik; hasil kueri dibandingkan dengan kunci (`solver_id = 'sql-run'`).
- **Soal jaringan/keamanan/proyek:** berbasis konsep dan skenario; verifikasi buta (§7.2) dan penelusuran ke Research Pack. Perhitungan (subnetting, notasi CIDR, kapasitas) diverifikasi skrip (`solver_id = 'subnet-calc'` dst.).
- **Soal regulasi TI (SPBE, SDI, ITE, PDP):** `regulation_dependent = true`; fakta hanya dari Bab 10; angka dan nomor aturan ditandai ⚠️ bila Bab 10 menandainya demikian.
- **Keamanan:** skenario bertema keamanan bersifat defensif (deteksi, mitigasi, kebijakan); dilarang memuat instruksi eksploitasi operasional.

### 5.9 Soal panduan (`scope = 'panduan'`)

Untuk Bab 0, 1, 7, 11: soal pemahaman prosedur dan istilah (≈ 9/topik). Fakta hanya dari Research Pack; seluruh angka bergantung regulasi ditandai. Tidak masuk simulasi SKD/SKB.

---

## 6. Distribusi dan kuota

### 6.1 Target (PRD §6.3)

| Area | Topik | Target penuh | Minimum R1 |
|---|---:|---:|---:|
| TWK | 10 | 200 (20/topik) | 120 |
| TIU verbal | 4 | 100 (25/topik) | 60 |
| TIU numerik | 4 | 120 (30/topik) | 72 |
| TIU figural | 3 | 45 (15/topik) | 27 |
| TKP | 4 | 260 (65/topik) | 156 |
| SKB IT | 12 | 252 (21/topik) | 150 |
| Panduan | 11 | 100 (±9/topik) | 60 |

Angka di atas adalah **kolam `bank` eligible** (belum termasuk `example` dan `mastery`). Konfigurasi sebenarnya dibaca dari `topics.json` (`question_targets`).

### 6.2 Distribusi per topik

1. Tipe soal dan distribusi kesulitan **mengikuti blok SPEC topik**; bila tidak ada, default 30% mudah / 50% sedang / 20% sulit (TKP 25/55/20).
2. Toleransi: ±10 poin persentase per kesulitan per topik (V-22).
3. Setiap subtopik pada SPEC memiliki ≥ 1 soal (V-23); subtopik besar memperoleh ≥ proporsinya.
4. Tag konsisten dan huruf kecil; gunakan satu kosakata tag per modul (`content/config/tags.json`, disusun agen dari SPEC).

### 6.3 Kecukupan simulasi (ringkas; rinci §8)

Kolam eligible per sel (topik × kesulitan) harus mendukung jumlah simulasi yang disyaratkan tanpa pengulangan (SC-04). Target R1: ≥ 3 simulasi penuh; target penuh: ≥ 5 simulasi penuh, ≥ 5 mini-test, ≥ 3 diagnostik, ≥ 3 simulasi CAT SKB.

---

## 7. Verifikasi berlapis

| Lapis | Nama | Berlaku untuk | Pelaksana | Bukti |
|---|---|---|---|---|
| **V0** | Skrip | Numerik, figural, SQL/JS-eval, subnetting | `content:verify` | `verification.method='script'` |
| **V1** | Penelusuran sumber | Semua soal berbasis fakta | Agen | `research_anchor`; fakta ada di Research Pack |
| **V2** | Penyelesaian buta | TWK, TIU verbal, TKP, SKB IT, panduan | Sesi/agen terpisah | `independent_resolve='cocok'` di `verification-log.json` |
| **V3** | Pemeriksaan manusia | Sampel 20 soal acak per rilis | Pemilik produk | `spotcheck-<tanggal>.md` (M-09) |

### 7.1 V0 — skrip

`npm run content:verify` menjalankan: penyelesai numerik (CP-15), validator figural (CP-16), SQL/JS (CP-5.8), dan pemeriksaan logika formal (tabel kebenaran) bila disediakan. Kegagalan menggagalkan build.

### 7.2 V2 — penyelesaian buta (prosedur)

1. `npm run blind:export -- --scope <topic|batch>` menghasilkan `content/qa/blind/<id>.json` **tanpa** `answer_key`, `score`, `explanation`, `value`, dan `verification` (hanya stem, opsi, figur, mode skoring).
2. **Sesi terpisah** (konteks bersih, tanpa akses ke kunci) menjawab setiap soal: untuk benar-salah, memilih satu opsi dan memberi alasan singkat; untuk TKP, memberi **peringkat 1–5** untuk kelima opsi.
3. `npm run blind:import -- <hasil>` membandingkan dengan kunci:
   - benar-salah: `cocok` bila jawaban sesi = `answer_key`;
   - TKP: `cocok` bila opsi peringkat 1 (terbaik) = opsi bernilai 5 **dan** korelasi peringkat Spearman dengan skor opsi ≥ 0,7 (rancangan; dapat dikalibrasi).
4. **`tidak_cocok`** → soal dikaji: perbaiki bila kunci salah, tulis ulang bila ambigu, atau buang; bump `revision`/`key_revision`; ulangi V2 untuk soal itu.
5. Hasil dicatat di `qa/verification-log.json`: `{question_id, revision, method, result, resolved_at, note}`.

### 7.3 Penetapan `confidence`

| Kondisi | `confidence` | Eligible simulasi |
|---|---|---|
| V0 lulus (numerik/figural/script) **dan** V1 lulus | `verified` | Ya |
| V1 lulus **dan** V2 `cocok` | `verified` | Ya |
| V1 lulus, V2 belum dijalankan | `uncertain` | Tidak (hanya latihan) |
| V2 `tidak_cocok` belum terselesaikan | `uncertain` | Tidak |
| Fakta tidak dapat ditelusuri ke sumber | dibuang | — |

**CP-18.** Hanya `confidence = 'verified'` yang `eligible_for_exam` (V-29). Kebijakan "dibuang bila kunci ambigu" mengalahkan target jumlah.

### 7.4 V3 — pemeriksaan manusia

Setiap rilis (R1, R3, akhir) menyertakan `qa/spotcheck-<tanggal>.md`: 20 soal acak (dipilih skrip `npm run spotcheck:pick -- --seed <n>`, minimal 6 TWK/TIU-verbal/SKB, 4 TKP, 4 numerik, 2 figural, 4 sisanya acak) dengan kolom "kunci benar? / ambigu? / typo?" untuk diisi pemilik produk. Metrik M-09: ≥ 19 benar. Jika < 19: jalankan ulang V2 pada **seluruh** kolam sebelum rilis. Berkas ini dapat dibuat agen; pengisiannya oleh pemilik produk; rilis dapat diteruskan tanpa menunggu bila agen mencantumkannya sebagai "menunggu verifikasi pemilik" di laporan akhir.

---

## 8. Pemeriksa Kesiapan Bank (`npm run bank:check`)

**Tujuan.** Menjawab dengan bukti: *apakah bank soal dan jawaban cukup, benar, dan mutakhir untuk tryout simulasi yang nyata?* Bila tidak, memberi daftar kekurangan yang tepat dan **memaksa agen menambah soal sampai lolos**.

### 8.1 Antarmuka

```
npm run bank:check -- [--tier r1|full] [--build-date YYYY-MM-DD] [--strict-freshness] [--json]
```

| Kode keluar | Arti |
|---|---|
| 0 | Lolos untuk tingkat yang diminta |
| 1 | Gagal: ada kekurangan (lihat `gaps.json`) |
| 2 | Galat konfigurasi/skema (perbaiki dulu) |

**Keluaran:** `content/qa/bank-readiness.json` (mesin), `content/qa/bank-readiness.md` (ringkas, dibaca manusia), `content/qa/gaps.json` (daftar tambahan yang dibutuhkan). Skrip memakai **`computeBankCapacity`** dari `src/engine/bank-capacity.ts` (SPEC-CAT SC-05) sehingga hasilnya identik dengan lobi simulasi di aplikasi.

### 8.2 Tingkat

| Parameter | `r1` (MVP) | `full` (rilis akhir) |
|---|---:|---:|
| Simulasi **penuh** SKD tanpa soal berulang | ≥ 3 | ≥ 5 |
| **Mini-test** tanpa soal berulang | ≥ 3 | ≥ 5 |
| **Diagnostik** | ≥ 2 | ≥ 3 |
| **CAT SKB** (profil placeholder, 50 soal) | tidak disyaratkan | ≥ 3 |
| Target hitungan soal (PRD §6.3) | minimum R1 | target penuh |
| Jendela kesegaran | 180 hari | 180 hari |
| Rekaman cek ulang resmi (`freshness-recheck.json`) | ≤ 30 hari | ≤ 14 hari |
| Pemeriksaan manusia (V3) | berkas ada | berkas ada, hasil terisi atau ditandai menunggu |

### 8.3 Daftar pemeriksaan

| ID | Pemeriksaan | Syarat lolos | Tingkat keparahan |
|---|---|---|---|
| C-01 | **Jumlah per topik**: soal `bank` eligible ≥ target (R1: minimum; full: penuh) | Semua topik | Gagal |
| C-02 | **Jumlah per subtes/area** terhadap PRD §6.3 | Semua area | Gagal |
| C-03 | **Kapasitas simulasi** (`computeBankCapacity`): `max_distinct_sessions` untuk `ujian_penuh`, `mini_test`, `diagnostik`, `skb_cat` memenuhi §8.2 | Semua mode relevan | Gagal |
| C-04 | **Komposisi sesi simulasi**: pada setiap simulasi penuh yang disimulasikan, jumlah per subtes = profil dan simpangan per kesulitan ≤ 1 (SC-03) | Semua simulasi uji | Gagal |
| C-05 | **Cakupan topik**: setiap topik SKD muncul pada setiap simulasi penuh yang disimulasikan (bila `n_s ≥ |T_s|`); setiap subtopik SPEC ≥ 1 soal (V-23) | Semua | Gagal / Peringatan (subtopik) |
| C-06 | **Distribusi letak kunci** pada sumber: tiap huruf antara 14% dan 26% per subtes pada soal `shuffle` (peringatan); pada soal `fixed` tiap huruf ≤ 35% bila ≥ 20 soal (gagal) | Seperti tertulis | Peringatan / Gagal |
| C-07 | **TKP**: setiap soal 5 opsi dengan skor permutasi 1–5; distribusi `answer_key` mengikuti C-06; jangan ada skor ganda | Semua soal TKP | Gagal |
| C-08 | **Verifikasi**: 100% soal eligible `verified` dengan bukti sesuai §7.3; 100% numerik/figural berlapis V0; `independent_resolve = 'cocok'` untuk semua selain V0 | 100% | Gagal |
| C-09 | **Tidak ada `uncertain` dalam kolam eligible**; jumlah `uncertain` tertunda dilaporkan | 0 eligible `uncertain` | Gagal (eligible) / Info |
| C-10 | **Duplikat dan hampir duplikat** (V-18) | 0 duplikat | Gagal |
| C-11 | **Kuis dan contoh**: tiap topik memiliki 3–5 `example` dan tepat 5 `mastery` (V-20) | Semua topik | Gagal |
| C-12 | **Kesegaran**: (a) setiap butir `regulation_dependent` memiliki `last_verified` ≤ 180 hari dari `--build-date`; (b) `SourceRef.accessed_at` ≤ 180 hari; (c) profil ujian `last_verified` ≤ 180 hari; (d) seed Info Terkini ada | Semua | Peringatan; **Gagal bila `--strict-freshness`** (dipakai pada tag rilis) |
| C-13 | **Rekaman cek ulang resmi** (`freshness-recheck.json`) ada, dalam batas hari §8.2, dan `result ≠ 'ada_perubahan'` yang belum terselesaikan | Sesuai tingkat | Gagal bila `ada_perubahan` belum tertangani; Peringatan bila `tidak_dapat_diperiksa` |
| C-14 | **Kesesuaian skema/validasi**: `content:validate` bersih | Bersih | Gagal |
| C-15 | **Pemeriksaan manusia (V3)**: berkas `spotcheck-*.md` ada untuk rilis; hasil terisi atau ditandai "menunggu pemilik" | Seperti tertulis | Peringatan |
| C-16 | **Aset figural**: setiap `svg_path` ada, valid, dan ≤ 4 KB | Semua | Gagal |
| C-17 | **Konsistensi kunci vs. nilai**: untuk numerik, nilai opsi kunci = hasil penyelesai (ulang) | 100% | Gagal |

### 8.4 Format `gaps.json`

```ts
interface GapsReport {
  generated_at: DateTimeISO;
  tier: 'r1' | 'full';
  pass: boolean;
  summary: { gap_count: number; total_questions_needed: number };
  gaps: Gap[];
}
interface Gap {
  gap_id: string;                       // 'g-<topic_id>-<difficulty>' atau 'g-<kind>-<n>'
  kind: 'jumlah_topik' | 'sel_simulasi' | 'subtopik' | 'verifikasi' | 'duplikat' | 'kesegaran' | 'recheck' | 'letak_kunci' | 'lainnya';
  topic_id?: string;
  subtest?: Subtest;
  difficulty?: Difficulty;
  subtopic?: string;
  have: number;
  need: number;                         // jumlah tambahan yang dibutuhkan
  reason: string;                       // mis. "membatasi simulasi ke-4 (TKP, sulit)"
  priority: 1 | 2 | 3;                  // 1 = membatasi kapasitas simulasi
  how_to_fix: string;                   // petunjuk operasional (bagian dokumen ini yang relevan)
}
```

### 8.5 Prosedur perbaikan wajib (loop agen)

**CP-19.** Bila `bank:check` gagal (kode 1), agen **tidak boleh** mengumumkan bank "siap" dan **wajib** menjalankan loop berikut sampai kode 0:

1. Baca `gaps.json`; urutkan menurut `priority` lalu `need` terbesar.
2. Untuk gap `jumlah_topik`/`sel_simulasi`/`subtopik`: tulis soal baru sesuai §5 (batch ≤ 25) untuk **persis** sel/topik/kesulitan yang kurang; untuk numerik gunakan penyelesai; untuk figural gunakan generator; untuk SKB IT ikuti §5.8.
3. Untuk gap `verifikasi`: jalankan V0/V2 pada soal terkait (§7); selesaikan `tidak_cocok`.
4. Untuk gap `duplikat`: tulis ulang atau hapus (ID dihapus masuk `retired-ids.json`).
5. Untuk gap `letak_kunci`: sesuaikan urutan opsi sumber (tanpa mengubah makna) atau tambahkan soal dengan kunci pada huruf kurang.
6. Untuk gap `kesegaran`/`recheck`: jalankan §8.6.
7. Jalankan `content:validate`, `content:verify`, lalu `bank:check` lagi.
8. **Batas aman:** bila setelah 5 putaran berturut-turut jumlah gap tidak berkurang, tulis `content/qa/BLOCKERS.md` (apa yang gagal, mengapa, usulan) dan lanjutkan ke pekerjaan lain; **jangan** memalsukan hasil, menurunkan ambang, atau menandai soal `verified` tanpa bukti.

**CP-20.** Agen dilarang mengubah ambang `bank:check`, daftar tingkat, atau status `confidence` untuk meloloskan pemeriksaan. Perubahan ambang hanya atas persetujuan pemilik produk (dicatat di ADR/ROADMAP).

### 8.6 Prosedur cek ulang ke sumber resmi (kemutakhiran)

Dijalankan: (i) pada awal fase konten R1, (ii) sebelum tag rilis R1/R3/akhir, (iii) bila `freshness-recheck.json` melewati batas hari §8.2.

1. **Sumber yang diperiksa** (dari Bab 0): `sscasn.bkn.go.id`, kanal/berita BKN, JDIH KemenPAN-RB (PermenPANRB 6/2024 dan peraturan penggantinya; keputusan ambang batas SKD tahun berjalan), pengumuman instansi untuk jabatan IT (opsional), serta peraturan pada Bab 10 (periksa status pada `peraturan.go.id`/JDIH, termasuk kemungkinan perubahan/penggantian).
2. **Yang dicari:** pengumuman seleksi CPNS baru; perubahan format SKD (jumlah soal, durasi, skor); keputusan ambang batas baru; perubahan bobot SKD:SKB dan aturan peringkat; aturan baru terkait jabatan IT; pencabutan/penggantian regulasi yang dirujuk soal.
3. **Mekanisme:** gunakan penelusuran web dan pengambilan halaman bila tersedia. Hanya angka/aturan dari **sumber resmi** yang diambil; **dilarang** mengisi angka dari ingatan.
4. **Bila ada perubahan resmi:**
   a. Buat `ExamProfile` baru (mis. `skd-ta2026`) dengan `valid_year`, sumber, tanggal akses; **jangan** menimpa `skd-ta2024`.
   b. Perbarui entri Info Terkini seed (`status = 'resmi_terverifikasi'` bila bersumber resmi).
   c. Daftar butir `regulation_dependent` terdampak (berdasar `regulation_year`/tag); revisi (naik `revision`, `key_revision` bila kunci berubah) atau hapus (retired); perbarui `last_verified`.
   d. Catat di `CHANGELOG.md`; naikkan `content_version` melalui build.
5. **Rekaman wajib** `content/qa/freshness-recheck.json`:

```json
{
  "checked_at": "2026-11-07",
  "checked_by": "agent",
  "sources_checked": [
    { "name": "SSCASN", "url": "https://sscasn.bkn.go.id/", "accessed_at": "2026-11-07", "finding": "tidak ada pengumuman seleksi baru yang ditemukan" }
  ],
  "result": "tidak_ada_perubahan",
  "changes": [],
  "notes": ""
}
```

`result ∈ {'tidak_ada_perubahan', 'ada_perubahan', 'tidak_dapat_diperiksa'}`. Bila `tidak_dapat_diperiksa` (tanpa akses web atau sumber tidak dapat dibuka), tulis alasannya, biarkan baseline dan Info Terkini apa adanya, dan masukkan butir "Pemilik produk perlu memverifikasi ke sscasn.bkn.go.id" ke laporan akhir.
6. **Larangan:** jangan menyatakan "mutakhir" tanpa rekaman ini; jangan menyimpulkan ketiadaan perubahan hanya dari ketiadaan hasil pencarian tanpa mencatat sumber yang diperiksa.

### 8.7 Integrasi

- **CI:** `bank:check --tier r1` dijalankan pada tag R1; `--tier full --strict-freshness` pada tag rilis akhir. Pada cabang kerja, dijalankan sebagai **peringatan** (tidak menggagalkan) agar pengembangan tidak terblokir.
- **Aplikasi:** lobi simulasi menampilkan kapasitas bank yang sama (UX §6.6).
- **Laporan akhir agen** menyertakan ringkasan `bank-readiness.md`, jumlah soal per area, kapasitas simulasi, dan butir yang perlu verifikasi pemilik.

---

## 9. Konten pendukung

### 9.1 Flashcard

- Sumber: "Fakta, rumus, dan aturan kunci" tiap topik, "Ringkasan hafalan" TWK (Bab 2 §2.12), rumus Bab 4, konsep SKB IT.
- **Satu konsep per kartu**; depan berupa pertanyaan/istilah, belakang jawaban ringkas (≤ 40 kata); target 8–15 kartu per topik (TWK/TIU/SKB), 5–8 (TKP/panduan).
- Kartu regulasi: `regulation_dependent` dan `regulation_year`.
- ID `c-<topic_id>-<nnn>`; V-24.

### 9.2 Glosarium dan FAQ

- Diekspor dari Bab 11 topik 11D dan istilah penting di semua bab; ID `g-…` dan `f-…`.
- Setiap entri ber-sumber dan keyakinan; `related_topic_ids` valid.
- Tautan otomatis istilah glosarium pada materi dibuat build (opsional, ARCHITECTURE §6.2 butir 5).

### 9.3 Checklist

- `cl-dokumen-pendaftaran`, `cl-hari-h-skd`, `cl-verifikasi-pengguna` (dari "Yang Perlu Diverifikasi Pengguna"), `cl-pemberkasan`, dan lainnya sesuai Bab 1 dan Bab 11.
- `warning_text` wajib (R-15, V-26).

### 9.4 Template rencana belajar

- `plan-7-hari`, `plan-14-hari`, `plan-30-hari` diformalkan dari Bab 11 §11B (1:1).
- **`plan-21-hari`**: Research Pack menyajikan rencana mingguan; pipeline **menjabarkan** menjadi 21 hari (`authored: 'expanded'`) tanpa menambah klaim baru; hari libur ringan di hari ke-7, 14, 21.
- Setiap tugas bertaut (`PlanLink`) ke topik/latihan/simulasi/lab yang ada; V-30.

### 9.5 `position-topic-map.json`

Peta relevansi jabatan IT ke topik SKB (nilai `inti`/`pendukung`/`umum`) disusun dari Bab 0 §0.3.9 (kolom kompetensi) dan Bab 8–10; berlabel "rancangan latihan" dan memiliki `research_anchor`. Ditinjau pemilik produk bila ada keraguan.

### 9.6 Lab SKB IT

- 10 lab (6 mini-lab + 4 mini-case) dari Bab 9 §9.8 dan Bab 10 §10.8.
- **Rubrik dan contoh jawaban dibuat pipeline** (`authored_for_app = true`): 3–5 kriteria, skor 0–5, deskriptor minimal untuk 0, 3 dan 5; contoh jawaban ringkas dan benar.
- Lab bertema keamanan: `safety_notice` terisi (R-12, V-31); skenario defensif, pada lingkungan fiktif atau lab lokal.

### 9.7 Seed Info dan formasi

- `info-seed.json`: minimal entri status CPNS 2026 (Bab 0 §0.3.12) dengan teks `notice.status_cpns_2026` dan tautan resmi; entri pembaruan hasil §8.6.
- `formations-seed.json`: contoh historis dari Bab 0 §0.3.10–0.3.11 dengan `verification_status = 'contoh_historis'`, bidang yang tidak ada di sumber bernilai `null` (R-10).

### 9.8 Ekstraksi "Hal yang Belum Pasti"

`build-content` memindai setiap bab/topik untuk bagian **"Hal yang Belum Pasti"** dan **"Yang Perlu Diverifikasi Pengguna"** (judul H2/H3 bervariasi) serta lencana ⚠️/❌ inline, menghasilkan `UncertaintyItem` (DATA-SCHEMA §4.10). Klasifikasi `needs` memakai kata kunci (administrasi/dokumen/SSCASN → `administrasi`; jumlah soal/durasi/passing grade/bobot → `format_ujian`; SKB/praktik/wawancara → `skb`; SPBE/ITE/PDP/SDI/regulasi TI → `regulasi_ti`; lainnya → `lainnya`) dengan berkas override `content/meta/uncertainty-overrides.json`.

---

## 10. Versi, revisi, dan penghapusan

| Aturan | Keterangan |
|---|---|
| CP-21 | Setiap perubahan isi soal menaikkan `revision`; perubahan kunci/opsi/skor menaikkan juga `key_revision` |
| CP-22 | ID tidak pernah dipakai ulang; penghapusan menambahkan ID ke `content/meta/retired-ids.json` |
| CP-23 | `CHANGELOG.md` memuat ringkasan per batch (tanggal, topik, tambah/ubah/hapus, alasan) |
| CP-24 | `content_version` dihasilkan build (hash isi); tidak diedit manual |
| CP-25 | Konten tidak diubah langsung di `dist/`; hanya lewat `content/` |
| CP-26 | Kolam runtime tidak boleh kehilangan soal tanpa pencatatan; `bank:check` dijalankan ulang setelah penghapusan |

---

## 11. Keluaran runtime

Pada artefak build (ARCHITECTURE §6.3): hapus komponen SPEC; hapus `verification.params` dan `figural_meta.generator_seed` dari artefak runtime (hanya pipeline yang memerlukannya) **kecuali** `figural_meta.rule_count`, `pattern_type`, `transformations` yang berguna bagi pembahasan; pertahankan `tkp_meta` karena dipakai pembahasan; pertahankan `source_refs`, `confidence`, `last_verified`, `revision`, `key_revision`.

---

## 12. Alur laporan pengguna

1. Pengguna mengekspor `cpns-reports-<tanggal>.json` (F20-AC2) dan memberikannya kepada agen/pemilik.
2. Agen mengelompokkan per `reason`: `kunci_salah` → prioritas tertinggi: verifikasi ulang soal (V0/V2), perbaiki, naikkan `revision` dan `key_revision`; `ambigu` → tulis ulang atau hapus; `typo` → perbaiki; `fakta_kedaluwarsa` → jalankan §8.6 untuk butir tersebut dan perbarui; `lainnya` → kaji.
3. Setiap laporan yang ditangani dicatat di `CHANGELOG.md` dengan `question_id`.
4. Jalankan `content:validate`, `bank:check`, lalu rilis konten baru.

---

## 13. Rencana batch dan pelacakan

### 13.1 Urutan (selaras ROADMAP R1 lebih dulu)

1. **Normalisasi semua topik SKD + panduan** (Bab 0, 1, 2, 3, 4, 5, 6, 7, 11) dan soal awal dari Research Pack.
2. **TWK** (10 topik) → **TIU numerik** (penyelesai) → **TIU verbal** → **TKP** → **TIU figural** (generator) → soal panduan.
3. Mencapai **tingkat `r1`** pada `bank:check` (rilis R1).
4. **Normalisasi SKB IT** (Bab 8, 9, 10), lab, soal SKB IT, kartu, glosarium/FAQ.
5. Mencapai **tingkat `full`**.

### 13.2 Pelacak

`npm run content:status` menulis `content/PROGRESS.md`: tabel topik × (bank/example/mastery, kesulitan, verified/uncertain), total per area vs target, kapasitas simulasi saat ini, sisa kekurangan, dan status cek ulang resmi. Agen memperbarui dan membaca berkas ini pada setiap putaran.

### 13.3 Daftar periksa mandiri per batch

- [ ] Semua soal lolos `content:validate`
- [ ] Numerik/figural lolos `content:verify`
- [ ] Soal non-skrip melalui V2 (`blind:export/import`) dan `cocok`
- [ ] Tidak ada duplikat atau hampir duplikat
- [ ] Distribusi kesulitan sesuai SPEC (±10)
- [ ] Letak kunci merata (C-06)
- [ ] `per_option` lengkap dan informatif
- [ ] Angka/regulasi bertanda dan bersumber
- [ ] `CHANGELOG.md` diperbarui; `PROGRESS.md` diregenerasi

---

## 14. Asumsi dan pertanyaan terbuka (dokumen ini)

| ID | Asumsi | Dampak |
|---|---|---|
| CP-A1 | Agen dapat menjalankan sesi penyelesaian buta (konteks bersih) untuk V2; bila tidak memungkinkan, V2 dijalankan dalam sesi yang sama dengan prosedur "blind" ketat (kunci disembunyikan dari konteks) dan hasilnya dicatat sebagai `blind_resolve` dengan catatan keterbatasan. | Kekuatan verifikasi |
| CP-A2 | Jendela kesegaran 180 hari dan batas rekaman 14/30 hari adalah parameter rancangan. | `bank:check` |
| CP-A3 | Ambang Spearman ≥ 0,7 untuk TKP adalah rancangan. | V2 TKP |
| CP-A4 | `sql.js` dapat ditambahkan sebagai dependensi pengembangan untuk verifikasi SQL. | Dependensi |
| CP-A5 | Generator figural dapat menghasilkan variasi yang cukup untuk 45 soal; bila tidak, kolam diperkecil dan dilaporkan. | Target figural |

Tidak ada pertanyaan terbuka yang menghalangi pembangunan.

---

## 15. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari CONTENT-PIPELINE |
|---|---|
| `TEST-PLAN.md` | CP-01…CP-26; uji skrip validasi/verifikasi/`bank:check` dengan fixture negatif; uji kapasitas bank |
| `ROADMAP.md` | Urutan batch (§13), gerbang `bank:check` r1/full, siklus cek ulang resmi |
| `CLAUDE.md` | Larangan mengarang regulasi, loop perbaikan wajib (§8.5), larangan menurunkan ambang (CP-20) |
| `START-PROMPT.md` | Kondisi selesai memuat `bank:check` dan rekaman cek ulang resmi |

---

**Akhir CONTENT-PIPELINE.md.** Dokumen berikutnya: `TEST-PLAN.md`.
