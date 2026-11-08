# PROGRESS — Status Proyek Belajar CPNS Mandiri (Jalur IT)

## Ringkasan Eksekutif
- **Tanggal Mulai:** 8 November 2026
- **Status Terkini:** F8 Analitik & Belajar Adaptif Selesai (Milestone M5 R3 Tercapai, Memulai F9 Konten Penuh, Audit, & Hardening Akhir)
- **Kondisi Selesai:** 0/8 terpenuhi

---

## 1. Status Fase Pembangunan (Jalur A)

| Fase | Nama | Status | Target Uji | Catatan / Keputusan |
|---|---|---|---|---|
| **F0** | **Fondasi** | **SELESAI** | UT-SCH-01, UT-SCH-02, NF-12, UT-CFG-01, UT-I18N-01, NF-06 | Toolchain, CI, skema Valibot, token desain WCAG AA, 48 topik katalog diinisialisasi. |
| **F1** | **Engine inti** | **SELESAI** | UT-SC-*, UT-EP-*, UT-CAL-*, UT-CAT-*, UT-TM-*, UT-RNG-01, UT-SEL-*, UT-CAP-* | Logika murni: rng, exam-profile, scoring, timer, reducer cat-session, selection, bank-capacity, calculators. Cakupan: 96.74% baris, 87.62% cabang. |
| **F2** | **Data & pipeline konten** | **SELESAI** | UT-DB-*, UT-EX-*, UT-MG-01, UT-CL-*, CS-01…CS-06, CS-12…CS-25 | Repositori IndexedDB 22 store, kunci sesi, impor-ekspor (merge/replace), content-sync SHA-256, normalisasi 12 modul & 48 topik (624 soal awal), solver verifikasi 52 soal, generator figural SVG, kompilasi 114 chunk & MiniSearch offline pre-built, V-01..V-34 lolos, CI kode 0. |
| **F3** | **Shell, UI, kurikulum, panduan, & latihan** | **SELESAI** | CT-01, 06-08, 10-11, 13, E2E-01…03, 31, 33 | AppShell responsif, dark/light theme, router hash subpath, alur onboarding 5 langkah, kurikulum 12 modul & 48 topik, pembaca materi 8 komponen publik, kuis penguasaan 5 butir dengan proteksi DOM, panduan & checklist interaktif persisten, mesin latihan mandiri pembahasan instan, 10 unit test UI + 12 test Playwright E2E lolos, CI kode 0. |
| **F4** | **Simulasi CAT SKD & kalkulator** | **SELESAI** | CT-02…05, 12, 14, E2E-04…09, 14, 15, 22, 23, 29, 32, NF-01 | Simulasi CAT SKD (Lobi kapasitas dinamis, Ujian autosubmit timer 250ms, Web Lock multi-tab, NavGrid 110 butir, proteksi DOM kunci/pembahasan, pintasan keyboard 1-5/a-e/panah/r/g/t/?, Layar Hasil & Tinjauan, Riwayat simulasi), Kalkulator Seleksi (Passing grade SKD, Kuota & Peringkat SKB 3x formasi dengan tie-breaking, Integrasi 40:60), Profil Ujian & Regulasi, Hal yang Belum Pasti, Laporan Kekeliruan Soal. 6 unit tests CAT UI + 16 Playwright E2E tests lolos (total 109 unit tests, 28 E2E tests). CI kode 0. |
| **F5** | **Offline, cadangan & a11y** | **SELESAI** | E2E-10…13, 24…28, UT-DB-04, NF-02…05, 08…11 | PWA Service Worker (offline precache, prompt pembaruan ditunda saat ujian), ErrorBoundary dengan pemulihan ramah pengguna & ekspor darurat, Layar Cadangan (status kuota penyimpanan, persistensi, banner pengingat ekspor >7 hari, ekspor/impor JSON merge & replace), Layar Pengaturan (tema, skala font, pengurangan gerak, opsi timer latihan, privasi tanpa telemetri), Layar Tentang (versi v1.0.0-r1-app, skema v1.0.0, pemulihan cache, reset data), Audit aksesibilitas axe-core WCAG 2.1 AA di seluruh layar utama tanpa pelanggaran kritis/serius. 8 unit tests + 12 E2E tests baru (total 117 unit tests, 40 E2E tests). CI kode 0. |
| **F6** | **Konten SKD penuh & kesiapan bank** | **SELESAI** | CS-07…11, 21, 22, `bank:check --tier r1` | Bank soal SKD penuh diperluas menjadi 934 butir (550 bank ujian). Kapasitas simulasi CAT SKD: 3 sesi penuh (target 3), mini test 17 sesi, diagnostik 20 sesi. Lolos bank:check tier r1 (kode 0). 104 soal numerik solver deterministik terverifikasi (104 lolos). 12 SVG figural orisinal ditambahkan. Lembar spotcheck content/qa/spotcheck-20261108.md siap untuk verifikasi pemilik. CI kode 0. |
| **F7** | **SKB IT & formasi** | **SELESAI** | E2E-16, 17, 21, UT-FM-*, UT-SRCH-*, UT-SEL-10, CS-19 | Modul SKB IT dengan 156 butir soal bank ujian terverifikasi lintas 12 topik teknis/regulasi (kapasitas 4 sesi CAT SKB). 10 Lab Praktik IT & Studi Kasus dengan rubrik asesmen mandiri berbobot (0, 3, 5 pt) dan safety notice (CS-19, V-31). Pembanding Formasi CPNS dengan normalisasi/pencocokan prodi otomatis, worksheet multi-kriteria, muat & hapus seed historis 2024. Pencarian Offline MiniSearch, tab Bookmark & Catatan, Glosarium Istilah & FAQ CPNS. 11 unit tests baru + 6 Playwright E2E tests baru (total 128 unit tests, 46 E2E tests). CI kode 0. |
| **F8** | **Analitik & belajar adaptif** | **SELESAI** | UT-AN-*, UT-ES-*, UT-TC-*, UT-SRS-*, UT-PL-*, UT-ST-*, UT-PM-*, E2E-18…20 | Dasbor Analitik (F-09), Penaksir Kesiapan berbasis Abramowitz-Stegun erf 7.1.26 dengan label kejujuran wajib tanpa skor tunggal (F-10, AN-07, MQ-09), Pelatih Waktu & pacing milestone (F-11), Ulangan Harian SRS SM-2 kalender-aman (F-12), Rencana Belajar Adaptif deterministik AN-11 (F-13), Pelacak Streak & crash-course D-7 (F-14), Bank Kesalahan personal dengan catatan (F-15). 31 unit tests baru + 6 Playwright E2E tests (total 159 unit tests, 52 E2E tests). CI kode 0. |
| **F9** | Konten penuh & hardening akhir | Berjalan | `bank:check --tier full --strict-freshness`, seluruh 8 gerbang | Target penuh bank soal, audit kejujuran, rilis final. |

---

## 2. Status Konten (Dihasilkan Otomatis)
- **Modul:** 12
- **Topik:** 48 (25 scope `skd`, 11 scope `panduan`, 12 scope `skb_it`)
- **Bank Soal:** 1.090 butir total (550 butir bank soal ujian SKD, 156 butir bank soal ujian SKB IT, 144 contoh pembahasan materi, 240 kuis penguasaan; 109 soal numerik/teknis dengan solver deterministik terverifikasi, 27 soal figural SVG lengkap)
- **Kapasitas Simulasi CAT:** 3 sesi penuh CAT SKD, 4 sesi penuh CAT SKB IT tanpa soal berulang
- **Flashcard:** 0 (dijadwalkan F8)
- **Lab Praktik:** 10 lab praktik lengkap dengan rubrik asesmen mandiri berbobot

---

## 3. Catatan Keputusan Default (RM-6)
- Font menggunakan system font stack tanpa CDN runtime (NFR-02, ARCH §3.3).
- Router menggunakan `wouter-preact` dengan hash routing untuk kompatibilitas GitHub Pages subpath (ADR-01).
- Skema Valibot di `src/schema` adalah sumber kebenaran tunggal untuk data runtime dan pipeline build.
