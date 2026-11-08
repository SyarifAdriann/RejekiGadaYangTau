# ROADMAP — Fase Pembangunan, Milestone, dan Kondisi Selesai

| Atribut | Nilai |
|---|---|
| Dokumen | `docs/ROADMAP.md` (9 dari 10 dokumen blueprint) |
| Versi | 1.0 |
| Tanggal | 7 November 2026 |
| Status | Draf untuk persetujuan pemilik produk |
| Bergantung pada | Seluruh dokumen sebelumnya |
| Pembaca utama | Coding agent yang bekerja berkelanjutan hingga aplikasi selesai (`/goal`) |

**Cara membaca.** §1 menetapkan aturan kerja agen. §2 memberi gambaran fase. §3 adalah rincian tiap fase (tujuan, deliverable, uji yang harus hijau, kriteria keluar, risiko). §4 adalah **Kondisi Selesai** yang dapat diperiksa mesin; ini yang menentukan kapan agen berhenti. §5 adalah daftar hal yang hanya dapat dilakukan pemilik produk (agen tidak boleh berhenti menunggunya). §6 adalah daftar pemangkasan bila waktu mendesak.

Ukuran usaha memakai skala relatif **S/M/L/XL** (bukan janji waktu). Risiko memakai **K** (kemungkinan) dan **D** (dampak): R/S/T = rendah/sedang/tinggi.

---

## 1. Aturan kerja agen

| ID | Aturan |
|---|---|
| RM-1 | **Urutan berlaku.** Kerjakan fase berurutan. Jangan membuka fase berikutnya sebelum kriteria keluar fase berjalan terpenuhi, kecuali pekerjaan konten (Jalur K, §2.2) yang boleh disisipkan. |
| RM-2 | **Tes bersama fitur.** Fitur tanpa uji berID (TEST-PLAN) tidak dianggap selesai. Logika berisiko ditulis uji dulu (TP-P1). |
| RM-3 | **Satu fase = satu rangkaian commit** dengan pesan konvensional (`feat(cat): …`, `content(twk-01-pancasila): +20 soal`, `test: …`, `docs: …`). Jalankan `npm run ci` sebelum menutup fase. |
| RM-4 | **Perbarui `PROGRESS.md`** (dihasilkan `content:status` + bagian fase tulis tangan) pada akhir setiap fase dan setiap putaran konten. |
| RM-5 | **Jangan melemahkan gerbang.** Dilarang menurunkan ambang `bank:check`, melewati uji, atau menandai soal `verified` tanpa bukti (CP-20, TP-P6). |
| RM-6 | **Gunakan default, jangan berhenti.** Pertanyaan terbuka pada dokumen memiliki default; gunakan default dan catat di `PROGRESS.md`. Hanya berhenti bila terblokir hal pada §5 **dan** tidak ada pekerjaan lain yang dapat dikerjakan; tulis `BLOCKERS.md`. |
| RM-7 | **Sinkron dengan dokumen.** Bila implementasi mengharuskan menyimpang dari dokumen, perbarui dokumen terkait (dan tambahkan ADR pada ARCHITECTURE §1) pada commit yang sama; jangan menyimpang diam-diam. |
| RM-8 | **Repo publik.** Tidak ada data pribadi, rahasia, atau berkas cadangan di commit (ARCHITECTURE §15.6). |

---

## 2. Gambaran fase

### 2.1 Jalur aplikasi (Jalur A)

| Fase | Nama | Rilis | Usaha | Bergantung pada |
|---|---|---|---|---|
| F0 | Fondasi | — | M | — |
| F1 | Engine inti | — | L | F0 |
| F2 | Data, pipeline konten, dan konten awal | — | L | F1 |
| F3 | Shell, kurikulum, panduan, latihan | — | L | F2 |
| F4 | Simulasi CAT, hasil, kalkulator, info | — | L | F3 |
| F5 | Offline, cadangan, pengaturan, aksesibilitas | **R1 (aplikasi)** | L | F4 |
| F6 | Konten SKD penuh dan kesiapan bank (r1) | **R1 (rilis)** | XL | F5 (sebagian paralel F3+) |
| F7 | SKB IT, formasi, pencarian, referensi | **R2** | XL | F6 |
| F8 | Analitik dan belajar adaptif | **R3** | L | F7 (analitik inti dapat dimulai setelah F4) |
| F9 | Konten penuh, tambahan, dan hardening akhir | **Akhir** | XL | F8 |

### 2.2 Jalur konten (Jalur K)

Konten besar (bank soal) tidak boleh menahan aplikasi. Setelah F2, agen boleh **menyisipkan sesi konten** di antara fase aplikasi, selalu mengikuti urutan CONTENT-PIPELINE §13.1. Setiap sesi konten diakhiri `content:validate`, `content:verify`, `content:status`.

### 2.3 Milestone manfaat awal

| Milestone | Setelah | Apa yang sudah dapat dipakai pemilik |
|---|---|---|
| **M0** | F2 | Aplikasi membangun konten dari Research Pack; belum ada layar penuh |
| **M1** | F4 | Kurikulum, latihan, simulasi SKD penuh dan kalkulator berjalan dengan **soal awal dari Research Pack** (±350 soal contoh/kuis/SPEC) — sudah dapat dipakai belajar |
| **M2** | F5 | Aplikasi lengkap R1 dapat di-host di GitHub Pages dan dipakai offline di ponsel |
| **M3** | F6 | R1 dengan bank soal cukup (`bank:check --tier r1` lulus) |
| **M4** | F7 | SKB IT, formasi, pencarian |
| **M5** | F8 | Analitik adaptif |
| **M6** | F9 | Selesai |

---

## 3. Rincian fase

### F0 — Fondasi

**Tujuan.** Repo berjalan dengan toolchain, CI, token desain, dan skema; belum ada fitur.

**Deliverable**
1. Inisialisasi proyek sesuai ARCHITECTURE §3, §5: Vite + Preact + TypeScript strict, struktur folder, `.nvmrc`, `package.json` (skrip di §3.1), ESLint (aturan lapisan, larangan `innerHTML`), Prettier, Vitest, Playwright (kerangka).
2. `src/schema`: enum (DATA-SCHEMA §2), tipe bersama, skema Valibot untuk seluruh entitas DATA-SCHEMA §3–§5, `tests/fixtures/schema-examples/` berisi contoh JSON dokumen.
3. `src/styles/tokens.css` dan tema terang/gelap sesuai UX-SPEC §3 (komentar rasio kontras), `src/ui/strings.id.ts` dengan katalog UX §10.
4. `.github/workflows/ci.yml` dan `deploy.yml` (ARCHITECTURE §15.3); `vite.config.ts` dengan `base` dari `VITE_BASE` (default `./`); `public/404.html`, ikon placeholder, `manifest.webmanifest` dasar.
5. `CLAUDE.md` di akar (sudah ada dari paket blueprint), `README.md` ringkas (cara menjalankan, deploy, perbarui konten), `PROGRESS.md` awal.
6. Skrip `content:init` yang membangun `content/config/modules.json`, `topics.json` (48 topik, DATA-SCHEMA §4.1) dari PRD §6.2.
7. Skrip `trace:check` (§4 butir 3).

**Uji hijau:** UT-SCH-01, UT-SCH-02 (kerangka), NF-12 (lint arsitektur), UT-CFG-01, UT-I18N-01, NF-06.

**Kriteria keluar:** `npm run ci` hijau pada aplikasi "halo"; `npm run build` dengan `VITE_BASE=/repo/` berhasil; skema memvalidasi seluruh contoh DATA-SCHEMA.

**Risiko:** konfigurasi PWA dengan basis relatif (K:S, D:S) → fallback `VITE_BASE`; kesalahan skema ganda (K:R, D:T) → skema Valibot sebagai sumber tunggal.

### F1 — Engine inti (uji dulu)

**Tujuan.** Seluruh logika berisiko selesai, teruji, tanpa UI.

**Deliverable** (`src/engine`): `rng`, `exam-profile`, `scoring`, `timer`, `cat-session` (reducer), `selection`, `bank-capacity`, `calculators`; `clock` suntikan; fixture K-01…K-16, S-01…S-07; bank fixture `bank-mini`, `bank-full` (generator sintetis), `bank-gap`.

**Uji hijau:** UT-SC-*, UT-EP-*, UT-CAL-*, UT-CAT-*, UT-TM-*, UT-RNG-01, UT-SEL-*, UT-CAP-*; cakupan engine ≥ 90%/85%.

**Kriteria keluar:** semua uji di atas hijau; `computeBankCapacity` pada `bank-full` ≥ 5 simulasi dan pada `bank-gap` mengidentifikasi sel pembatas.

**Risiko:** kesalahan skoring/ambang (K:S, D:T) → vektor dari dokumen; timer (K:S, D:T) → jam virtual dan properti uji; selection berbenih yang tidak deterministik (K:S, D:S) → PRNG tunggal dan benih turunan.

### F2 — Data, pipeline konten, dan konten awal

**Tujuan.** Penyimpanan pengguna dan pipeline build berjalan; seluruh materi Research Pack tampil sebagai konten ternormalisasi dengan soal awal.

**Deliverable**
1. `src/data`: `db.ts`, repositori seluruh store (DATA-SCHEMA §5), migrasi 001, ekspor/impor (aturan gabung §7), kunci sesi (Web Locks + cadangan).
2. `src/content-loader`: manifest, `ContentSync` (progres, verifikasi sha256, pembaruan atomik, gerbang kompatibilitas).
3. `scripts/`: `validate-content` (V-01…V-34), `build-content` (kompilasi, sanitasi, hash, manifest, indeks, agregasi ketidakpastian), `content-status`, `bank-check` (kerangka memakai `computeBankCapacity`), `verify/` (kerangka + penyelesai dasar), `gen-figural/` (kerangka), `blind/` (export/import), `spotcheck:pick`.
4. **Normalisasi konten** (CONTENT-PIPELINE §4): `content/modules/*` dan `content/topics/**` untuk **seluruh 48 topik** dari Bab 0–11 (struktural saja), soal `example` dan `mastery`, serta 5 soal SPEC/topik sebagai `bank` awal (status `uncertain` sampai diverifikasi); `meta/` awal (glosarium, FAQ, checklist, templat rencana, info seed, seed formasi, profil ujian dan SKB).
5. Penyelesai numerik awal dan generator figural awal sehingga soal seed numerik/figural dapat diverifikasi.

**Uji hijau:** UT-DB-*, UT-EX-*, UT-MG-01, UT-CL-*, CS-01…CS-06, CS-12…CS-14, CS-16…CS-20, CS-23…CS-25.

**Kriteria keluar:** `npm run build` menghasilkan `dist/content` valid; `content:validate` bersih untuk 48 topik; `content:status` menghasilkan `PROGRESS.md`; ekspor→hapus→impor identik pada uji unit.

**Risiko:** normalisasi mengubah makna (K:S, D:T) → CP-01, diff terhadap sumber diperiksa; kualitas penyelesaian seed (K:S, D:S) → V2; ukuran artefak (K:R, D:S) → anggaran.

### F3 — Shell, kurikulum, panduan, latihan

**Tujuan.** Pengguna dapat membaca seluruh materi dan berlatih.

**Deliverable:** `AppShell`, router hash (UX §2), navigasi, komponen UI dasar (UX §5), onboarding (F-01), kurikulum dan halaman topik (F-02) dengan kuis penguasaan dan gerbang lunak, panduan seleksi dan checklist (F-03), mesin latihan (F-04), bookmark ringan bila murah (F-16 ditunda ke F7 untuk pencarian).

**Uji hijau:** CT-01, CT-06, CT-07, CT-08, CT-10, CT-11, CT-13, CT-15, E2E-01, E2E-02, E2E-03, E2E-31, E2E-33.

**Kriteria keluar:** pemilik dapat membaca seluruh 48 topik, mengerjakan kuis, dan berlatih dengan pembahasan; layar 360 px tanpa gulir horizontal badan.

**Risiko:** tabel lebar Bab 0/1 (K:T, D:S) → `ResponsiveTable`; performa daftar topik (K:R, D:R).

### F4 — Simulasi CAT, hasil, kalkulator, info

**Tujuan.** Simulasi SKD penuh berfungsi end-to-end dengan skor dan ambang yang benar.

**Deliverable:** lobi simulasi (kapasitas bank), layar ujian + navigasi + timer + konfirmasi + autosubmit + pemulihan + kunci antar-tab (F-05), hasil dan tinjauan (SPEC-CAT §9), mini-test dan diagnostik, kalkulator seleksi (F-07), Info Terkini + editor Profil Ujian + badge profil (F-18), halaman Hal yang Belum Pasti (F-19), laporan jawaban keliru (F-20), progres dasar (F-09 L1), template rencana L1 (F-13 L1).

**Uji hijau:** CT-02…CT-05, CT-12, CT-14, E2E-04…E2E-09, E2E-14, E2E-15, E2E-22, E2E-23, E2E-29, E2E-32, NF-01.

**Kriteria keluar (Milestone M1):** simulasi penuh 110 soal dapat diselesaikan dengan data seed; pemulihan setelah muat ulang dan penutupan tab lulus; kalkulator memenuhi K-01…K-16 di UI.

**Risiko:** timer di latar belakang (K:S, D:T) → resinkronisasi dan E2E jam virtual; kebocoran kunci di DOM (K:S, D:T) → CT-12/E2E-33; bank seed kecil menyebabkan `BANK_INSUFFICIENT` (K:T, D:R) → lobi menjelaskan; selesai pada F6.

### F5 — Offline, cadangan, pengaturan, aksesibilitas

**Tujuan.** Aplikasi R1 lengkap, dapat dipasang dan dipakai offline di ponsel dan laptop.

**Deliverable:** service worker (vite-plugin-pwa, mode `prompt`), `ContentSync` UI ("Siap offline", progres, pembaruan), alur pembaruan aplikasi/konten dengan penundaan saat ujian, halaman Cadangan (F-22) dengan pengingat dan status penyimpanan, Pengaturan (F-23), Tentang (versi, log, pulihkan aplikasi), CSP meta, `noindex`, `404.html`, penanganan galat dan mode terdegradasi, perbaikan a11y dari audit axe, deploy workflow terverifikasi.

**Uji hijau:** E2E-10…E2E-13, E2E-24…E2E-28, UT-DB-04, NF-02…NF-05, NF-08…NF-11.

**Kriteria keluar (Milestone M2, rilis aplikasi R1):** G1–G6 hijau; uji offline lulus pada build di subpath; axe 0 pelanggaran kritis/serius; MQ-01, MQ-02, MQ-04 dapat dijalankan pemilik. **Tag `v1.0.0-r1-app`.**

**Risiko:** SW/cache (K:S, D:T) → SW minimalis, tombol pulihkan, E2E-11; Safari/iOS (K:S, D:S) → pengingat ekspor, MQ-03; CSP meta memblokir sumber daya sah (K:S, D:S) → uji CSP di E2E.

### F6 — Konten SKD penuh dan kesiapan bank (tingkat r1)

**Tujuan.** Bank soal SKD cukup, benar, dan mutakhir untuk tryout nyata: lolos `bank:check --tier r1`.

**Deliverable**
1. Loop konten CONTENT-PIPELINE §5–§7, §13.1: TWK → TIU numerik (penyelesai) → TIU verbal → TKP → TIU figural (generator) → soal panduan, sampai **minimum R1** per topik (PRD §6.3) terpenuhi; seluruh soal eligible `verified` (V0/V2).
2. Flashcard, glosarium/FAQ final, checklist, templat rencana 7/14/21/30 final.
3. **Gerbang kesiapan bank:** jalankan `npm run bank:check -- --tier r1`; bila gagal, jalankan loop perbaikan §8.5 CONTENT-PIPELINE sampai lolos.
4. **Cek ulang resmi** (CONTENT-PIPELINE §8.6) dan rekaman `freshness-recheck.json`.
5. `spotcheck-<tanggal>.md` dibuat (pemilik mengisi; tidak memblokir).
6. Rilis konten (`content_version`), `CHANGELOG.md` dan `PROGRESS.md` diperbarui.

**Uji hijau:** CS-07…CS-11, CS-21, CS-22; `bank:check --tier r1` kode 0; E2E-04 pada bank nyata; UT-SEL-03 pada bank nyata (≥ 3 simulasi tanpa ulang).

**Kriteria keluar (Milestone M3, rilis R1):** G1–G7 hijau (`--tier r1`); M-01…M-10 terpenuhi untuk cakupan R1; **Tag `v1.0.0-r1`**.

**Risiko:** kualitas kunci (K:S, D:T) → V0/V2/V3, pembuangan soal ambigu; jumlah soal vs verifikasi (K:T, D:S) → utamakan kualitas (CP-P3), laporkan jujur; generator figural terbatas (K:S, D:S) → kolam figural diperkecil dan dilaporkan; perubahan regulasi saat pengerjaan (K:R, D:T) → §8.6.

### F7 — SKB IT, formasi, pencarian, referensi (R2)

**Tujuan.** Modul SKB IT lengkap dan alat bantu formasi.

**Deliverable:** normalisasi final Bab 8–10 (12 topik); soal SKB IT sampai minimum (150) lalu target (252) dengan verifikasi (JS-eval, `sql.js`, subnet-calc, V2); lab 10 butir dengan rubrik dan contoh jawaban; `position-topic-map.json`; simulasi CAT SKB dan profil SKB (F-06); pembanding formasi (F-08); pencarian offline, bookmark, catatan (F-16); glosarium/FAQ UI (F-21).

**Uji hijau:** E2E-16, E2E-17, E2E-21, UT-FM-*, UT-SRCH-*, UT-SEL-10, CS-19; `bank:check` memasukkan SKB.

**Kriteria keluar (M4):** G1–G6 hijau; ≥ 150 soal SKB eligible dengan kapasitas ≥ 3 CAT SKB; lab dapat dikerjakan dengan pernyataan keselamatan. **Tag `v1.1.0-r2`.**

**Risiko:** kebenaran teknis soal SKB (K:S, D:T) → verifikasi skrip dan V2; indeks pencarian besar (K:S, D:S) → pemuatan malas, anggaran.

### F8 — Analitik dan belajar adaptif (R3)

**Tujuan.** Diagnosis, kesiapan, pelatih waktu, SRS, perencana adaptif.

**Deliverable:** SPEC-ANALYTICS lengkap: dasbor L2, penaksir, pelatih waktu, Bank Kesalahan + ulangan berjarak, flashcard dengan SRS, perencana adaptif + susun ulang + crash course, pomodoro dan streak, evaluasi mingguan.

**Uji hijau:** UT-AN-*, UT-ES-*, UT-TC-*, UT-SRS-*, UT-PL-*, UT-ST-*, UT-PM-*, E2E-18…E2E-20, CT-09.

**Kriteria keluar (M5):** vektor E-1…E-6 dan R-1…R-5 lulus; penaksir menolak menampilkan persentase tunggal; **Tag `v1.2.0-r3`.**

**Risiko:** penaksir menyesatkan (K:S, D:S) → batasan tampil, `data belum cukup`; kerumitan perencana (K:S, D:S) → deterministik dan teruji.

### F9 — Konten penuh, tambahan, hardening akhir

**Tujuan.** Bank mencapai target penuh dan mutakhir; tambahan stretch; semua gerbang hijau.

**Deliverable**
1. Loop konten sampai **target penuh** (PRD §6.3); `bank:check --tier full --strict-freshness` kode 0.
2. **Cek ulang resmi terakhir** (≤ 14 hari) dengan rekaman.
3. Stretch (opsional, boleh dikeluarkan secara eksplisit di `PROGRESS.md`): F-17 cetak/PDF, F-25 sandbox SQL/logika.
4. Audit label kejujuran (MQ-09), ejaan/nada (MQ-10), kebocoran kunci (MQ-14), `trace:check` hijau, dokumentasi README final (cara menjalankan, deploy, memperbarui konten, memperbarui profil ujian).
5. Pembersihan: tidak ada `TODO`/`FIXME` tersisa di `src/` dan `scripts/` (selain yang tercatat di `PROGRESS.md`).

**Kriteria keluar (M6):** seluruh **Kondisi Selesai** (§4) terpenuhi. **Tag `v1.3.0` (akhir).**

**Risiko:** target penuh membutuhkan banyak putaran (K:T, D:S) → loop §8.5 dengan batas aman; regulasi berubah (K:S, D:T) → §8.6 dan profil baru; kelelahan konteks agen pada konten panjang (K:S, D:S) → bekerja per batch dengan `PROGRESS.md` sebagai memori kerja.

### 3.1 Skrip npm yang harus ada (nama baku)

| Skrip | Fungsi |
|---|---|
| `dev`, `build`, `preview` | Pengembangan dan produksi |
| `lint`, `typecheck`, `format` | Kualitas kode |
| `test` | Unit dan komponen |
| `test:e2e` | Playwright |
| `content:init`, `content:validate`, `content:verify`, `content:build`, `content:status` | Pipeline |
| `blind:export`, `blind:import`, `spotcheck:pick` | Verifikasi |
| `bank:check` | Kesiapan bank (CONTENT-PIPELINE §8) |
| `trace:check` | Memeriksa setiap AC PRD memiliki uji beranotasi |
| `size` | Anggaran ukuran |
| `ci` | `lint` → `typecheck` → `test` → `content:validate` → `content:verify` → `build` → `size` → `trace:check` → `test:e2e` |

---

## 4. Kondisi Selesai (dapat diperiksa mesin)

Proyek **selesai** bila **semua** butir berikut benar. Agen memeriksa butir ini sebagai dasar berhenti dan melaporkan hasilnya.

1. **`npm run ci` keluar dengan kode 0** (lint, tipe, unit/komponen, validasi dan verifikasi konten, build, anggaran ukuran, keterlacakan, E2E termasuk offline, pemulihan sesi, CSP, aksesibilitas).
2. **`npm run bank:check -- --tier full --strict-freshness` keluar dengan kode 0.** Artinya bank cukup untuk ≥ 5 simulasi penuh SKD, ≥ 5 mini-test, ≥ 3 diagnostik, ≥ 3 CAT SKB tanpa soal berulang; seluruh soal eligible terverifikasi; tidak ada duplikat; distribusi baik; konten segar.
3. **`npm run trace:check` hijau:** setiap kriteria penerimaan PRD (`F01-AC1` … `F25-AC4`) memiliki minimal satu uji beranotasi `@ac <ID>` yang lulus. Fitur stretch (F-17, F-25) boleh dikeluarkan hanya bila `PROGRESS.md` mencantumkan keputusan itu secara eksplisit dan AC-nya ditandai `@ac-excluded` dengan alasan.
4. **`content/qa/freshness-recheck.json` ada, ≤ 14 hari, dan `result ≠ 'ada_perubahan'` yang belum tertangani.** Bila `tidak_dapat_diperiksa`, hal itu dicantumkan pada laporan akhir sebagai tindakan pemilik.
5. **`npm run build` dengan `VITE_BASE=/<nama-repo>/` berhasil** dan E2E pada subpath lulus; `deploy.yml` siap (pengaktifan Pages adalah langkah pemilik, §5).
6. **Label kejujuran terpasang** (UX §10.1) dan lulus MQ-09 versi otomatis (uji E2E yang memeriksa keberadaan label pada layar terkait).
7. **Tidak ada `TODO`/`FIXME` tak tercatat**, tidak ada data pribadi di repo, `README.md` lengkap, `PROGRESS.md` menunjukkan seluruh fase selesai, `BLOCKERS.md` kosong atau hanya berisi tindakan pemilik.
8. **Laporan akhir** ditulis di `PROGRESS.md`: jumlah soal per area, kapasitas simulasi hasil `bank:check`, daftar yang menunggu verifikasi pemilik (V3, kesegaran), keputusan yang diambil dengan default, dan keterbatasan yang diketahui.

---

## 5. Hal yang hanya dapat dilakukan pemilik produk

Agen **tidak boleh berhenti** menunggu butir ini; agen menyiapkan semuanya dan mencantumkannya pada laporan akhir.

| Butir | Keterangan |
|---|---|
| Membuat repo GitHub publik dan mendorong kode | Agen menyiapkan workflow dan README |
| Mengaktifkan GitHub Pages dengan Source: **GitHub Actions** | Pengaturan repo |
| Memeriksa 20 soal sampel (V3, MQ-12) | `spotcheck-<tanggal>.md` disiapkan agen |
| Memverifikasi informasi seleksi terkini di `sscasn.bkn.go.id` (MQ-13), terutama bila cek ulang agen `tidak_dapat_diperiksa` | Aplikasi tetap menampilkan label baseline |
| Menjalankan QA perangkat nyata (MQ-01…08) | Agen menyiapkan daftar periksa |
| Memutuskan hal opsional (domain kustom, F-17/F-25 bila dikeluarkan) | Default di dokumen |

---

## 6. Daftar pemangkasan bila waktu mendesak

Urutan pemotongan dari yang paling pertama dikorbankan. Setiap pemotongan harus dicatat di `PROGRESS.md` dan, bila menyangkut AC, ditandai `@ac-excluded` dengan persetujuan pemilik.

1. **F-25** (sandbox SQL/logika) dan **F-17** (cetak/PDF), R4.
2. **F-14** (pomodoro/streak) dan **F-15** (flashcard).
3. Evaluasi mingguan dan penyusunan ulang adaptif lanjutan (pertahankan template L1 dan pelatih waktu).
4. **F-10** (penaksir) bila belum matang: lebih baik tidak ada daripada menyesatkan.
5. Pembanding formasi (F-08) dikurangi menjadi daftar + pemeriksa prodi.

**Tidak boleh dipangkas:** engine skoring/timer/CAT, pemulihan sesi, offline, ekspor/impor, label kejujuran, verifikasi soal, `bank:check`, kalkulator seleksi, Info Terkini/Profil Ujian, Hal yang Belum Pasti.

**Jalur tercepat menuju manfaat:** F0 → F1 → F2 → F3 → F4 (M1: sudah dapat dipakai belajar dan simulasi dengan soal awal) → F5 (M2: dapat di-host dan dipakai offline) → F6 (M3: bank cukup). R2 dan seterusnya dikerjakan setelah R1 stabil.

---

## 7. Daftar risiko proyek (gabungan)

| ID | Risiko | K | D | Mitigasi |
|---|---|:-:|:-:|---|
| PR-1 | Kunci jawaban salah pada sebagian bank | S | T | V0/V2/V3, `bank:check`, tombol lapor, pembuangan soal ambigu |
| PR-2 | Regulasi berubah selama pengerjaan | S | T | CONTENT-PIPELINE §8.6; profil ujian berversi; Info Terkini |
| PR-3 | Lingkup terlalu besar | T | S | Jalur K terpisah, milestone manfaat awal (M1), daftar pemangkasan |
| PR-4 | Bug SW/cache membuat aplikasi macet | S | T | SW minimalis, tombol pulihkan, E2E-10/11 |
| PR-5 | Kehilangan data pengguna | S | T | Ekspor berkala, penyimpanan persisten, MQ-03/08 |
| PR-6 | Agen menurunkan standar untuk "lulus" | S | T | RM-5, CP-20, TP-P6; gerbang di CI |
| PR-7 | Soal figural sedikit/berkualitas rendah | S | S | Generator + validator; kolam diperkecil dan dilaporkan |
| PR-8 | Konteks agen habis saat konten panjang | S | S | Bekerja per batch; `PROGRESS.md` sebagai memori kerja; dokumen dibaca ulang seperlunya |
| PR-9 | Penyimpangan antar dokumen dan kode | S | S | RM-7; `trace:check`; skema Valibot sumber tunggal |
| PR-10 | Safari/iOS membersihkan data | S | S | Pengingat ekspor, pemasangan ke layar utama, MQ-03 |

---

## 8. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari ROADMAP |
|---|---|
| `CLAUDE.md` | Aturan kerja RM-1…RM-8, urutan fase, kondisi selesai |
| `START-PROMPT.md` | Kondisi Selesai §4 sebagai syarat berhenti; §5 sebagai daftar hal pemilik |
| `TEST-PLAN.md` | Uji hijau per fase; gerbang rilis |

---

**Akhir ROADMAP.md.** Dokumen berikutnya: `CLAUDE.md` dan `START-PROMPT.md`.
