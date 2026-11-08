# CLAUDE.md — Konteks Agen untuk Proyek "Belajar CPNS Mandiri (Jalur IT)"

> File ini dibaca pertama. Ringkas dan mengikat. Rincian ada di `docs/`. Bila ada pertentangan, urutan otoritas: **CLAUDE.md > DATA-SCHEMA > ARCHITECTURE > SPEC-* > PRD > ROADMAP**, kecuali pemilik produk memutuskan lain. Menyimpang dari dokumen? Perbarui dokumennya pada commit yang sama (ROADMAP RM-7).

## 1. Proyek

Aplikasi web **statis, offline-first, tanpa backend** yang berfungsi sebagai **kursus belajar CPNS mandiri** untuk fresh graduate S1 IT yang awam: materi dari nol, bank soal orisinal berpembahasan, simulasi CAT SKD (110 soal pada baseline) dan latihan SKB IT, analitik belajar, panduan seleksi. Dihosting di **GitHub Pages publik** (tanpa login); data pengguna hanya di IndexedDB peramban. Dipakai di ponsel dan laptop. UI dan konten **Bahasa Indonesia** (sapaan "kamu").

## 2. Baca dulu (urutan)

1. `docs/ROADMAP.md` (fase, aturan kerja, **Kondisi Selesai §4**)
2. `docs/PRD.md` (fitur F-01…F-25, 139 kriteria penerimaan, konvensi §12)
3. `docs/ARCHITECTURE.md` (stack, lapisan, struktur folder, offline, anggaran)
4. `docs/DATA-SCHEMA.md` (kontrak data; skema Valibot di `src/schema` mengimplementasikannya)
5. Sesuai fase: `docs/SPEC-CAT.md`, `docs/SPEC-ANALYTICS.md`, `docs/UX-SPEC.md`, `docs/CONTENT-PIPELINE.md`, `docs/TEST-PLAN.md`

`research/` = Research Pack Bab 0–11, **sumber kebenaran konten, HANYA-BACA**. Jangan mengubahnya.

## 3. Aturan emas (tidak boleh dilanggar)

1. **Jangan mengarang fakta regulasi.** Angka/aturan/pasal hanya dari `research/` atau dari sumber resmi yang benar-benar diambil dan dicatat (URL + tanggal akses). Tidak pasti ⇒ tandai `uncertain` atau jangan masukkan. Jangan mengisi passing grade, jadwal, atau format dari ingatan.
2. **Tidak ada angka ujian tertulis keras di kode.** Jumlah soal, durasi, skor, ambang, bobot dibaca dari `ExamProfile`/`SkbProfile` (konfigurasi). Contoh yang dilarang di `src/`: `110`, `100`, `166`, `311`, `286` sebagai konstanta ujian (UT-CFG-01).
3. **Label kejujuran selalu terlihat** (UX §10.1): "Baseline TA 2024 · bukan jaminan berlaku 2026/2027", "Skor model latihan" (TKP), "Rancangan latihan" (mini-test, diagnostik, distribusi), "tidak disebutkan dalam sumber yang diinput" (`null` formasi).
4. **Soal orisinal.** Dilarang menyalin soal ujian asli atau soal berhak cipta. `origin = 'original'`.
5. **Tidak ada klaim kelulusan.** Penaksir menampilkan kategori + selisih + rentang + batasan, **tidak pernah** persentase tunggal (AN-07).
6. **Engine murni.** `src/engine` tanpa DOM/IO; jam dan RNG disuntikkan; **tidak** memanggil `Date.now()` langsung. Reducer CAT murni.
7. **Timer berbasis `deadline_at`** (epoch ms), dihitung ulang dari jam dinding; bukan hitung mundur akumulatif.
8. **Skema tunggal.** Skema Valibot di `src/schema` dipakai runtime dan skrip build. Jangan membuat skema ganda.
9. **Privasi dan jaringan.** Tanpa telemetri; tanpa permintaan lintas-origin saat runtime; semua dependensi dibundel; tanpa CDN. `innerHTML` hanya di komponen `ContentHtml` (HTML tersanitasi build).
10. **Repo publik.** Tidak ada data pribadi (NIM, nama, berkas cadangan `cpns-backup-*.json`), rahasia, atau tangkapan layar berdata pribadi di repo, commit, fixture, atau pesan commit.
11. **Jangan melemahkan gerbang.** Dilarang melewati/menghapus/melonggarkan uji, menurunkan ambang `bank:check`, atau menandai soal `verified` tanpa bukti (CP-20, TP-P6). Uji gagal ⇒ perbaiki penyebabnya.
12. **ID tidak dipakai ulang.** ID soal/kartu/lab yang dihapus masuk `content/meta/retired-ids.json`.

## 4. Stack dan perintah

TypeScript strict · Vite · Preact + `@preact/signals` + `wouter-preact` (hash routing) · IndexedDB via `idb` · Valibot · MiniSearch · vite-plugin-pwa (mode `prompt`) · CSS Modules + token CSS · Vitest · Playwright + axe · npm + lockfile. Dependensi baru hanya dengan alasan tertulis dan memperbarui ARCHITECTURE §3.4 (lisensi MIT/Apache/BSD/ISC; rilis ≥ 14 hari).

| Perintah | Fungsi |
|---|---|
| `npm run dev` / `build` / `preview` | Pengembangan/produksi (basis `VITE_BASE`, default `./`) |
| `npm run lint` · `typecheck` · `test` · `test:e2e` | Kualitas |
| `npm run content:init` · `content:validate` · `content:verify` · `content:build` · `content:status` | Pipeline konten |
| `npm run blind:export` · `blind:import` · `spotcheck:pick` | Verifikasi soal |
| **`npm run bank:check -- --tier r1\|full [--strict-freshness]`** | **Pemeriksa kesiapan bank** (lihat §6) |
| `npm run trace:check` | Setiap AC PRD punya uji beranotasi `@ac <ID>` |
| `npm run size` · **`npm run ci`** | Anggaran ukuran · seluruh gerbang |

## 5. Lapisan dan folder

`schema ← engine, data, content-loader ← features ← app`; `ui` berdiri sendiri. Engine tidak mengimpor `data`. Fitur tidak mengakses IndexedDB langsung (lewat repositori). Fitur tidak mengimpor fitur lain. ESLint menegakkan. Struktur: ARCHITECTURE §5 (`src/{app,schema,engine,data,content-loader,features,ui,styles,shared}`, `content/`, `scripts/`, `tests/`, `docs/`, `research/`).

## 6. Pemeriksa Kesiapan Bank (WAJIB)

Tujuan: memastikan bank soal **cukup, benar, dan mutakhir** untuk tryout simulasi yang nyata. Detail: `docs/CONTENT-PIPELINE.md` §8.

- Jalankan `bank:check --tier r1` pada akhir F6 dan `--tier full --strict-freshness` pada F9 (dan setiap kali menambah/menghapus soal banyak).
- **Bila gagal (kode 1):** baca `content/qa/gaps.json`, lalu **tambah soal orisinal terverifikasi** pada sel/topik/kesulitan yang kurang (CONTENT-PIPELINE §5–§7), jalankan `content:validate` + `content:verify` + V2 (`blind:*`), ulangi `bank:check` sampai kode 0. Batas aman: 5 putaran tanpa kemajuan ⇒ tulis `content/qa/BLOCKERS.md`, lanjutkan pekerjaan lain, jangan memalsukan hasil.
- **Mutakhir:** jalankan prosedur cek ulang ke sumber resmi (CONTENT-PIPELINE §8.6) dan tulis `content/qa/freshness-recheck.json`. Perubahan resmi ⇒ profil ujian baru (jangan menimpa `skd-ta2024`), perbarui Info Terkini, revisi/hapus soal terdampak. Tanpa akses web ⇒ `tidak_dapat_diperiksa` dan laporkan sebagai tindakan pemilik.
- Kapasitas bank dihitung oleh `computeBankCapacity` (`src/engine/bank-capacity.ts`) — fungsi **yang sama** dipakai skrip dan lobi simulasi.

## 7. Konvensi

- **Penamaan:** properti data serialisasi `snake_case` (termasuk tipe TS yang mencerminkannya); variabel/fungsi `camelCase`; komponen/tipe `PascalCase`; berkas `kebab-case.ts` (komponen `PascalCase.tsx`).
- **ID:** huruf kecil `kebab-case` (PRD §12.3): `q-<topic_id>-<nnn>` (bank 001–899, example 900–909, mastery 910–919), `c-<topic_id>-<nnn>`, `skd-ta2024`, dst.
- **Enum:** `src/schema/enums.ts` (PRD §12.4 + DATA-SCHEMA §2). Jangan menambah nilai tanpa memperbarui dokumen.
- **Teks UI:** hanya di `src/ui/strings.id.ts` (kunci stabil UX §10). Tidak ada teks UI tertulis keras di komponen.
- **Status bukan hanya warna;** target sentuh ≥ 44 px; fokus terlihat; kontras mengikuti token UX §3.
- **Tanggal/waktu:** `*_at` = epoch ms; `DateISO` = `YYYY-MM-DD` (tanggal kalender lokal); aritmetika tanggal tanpa milidetik; skor/bobot dihitung dengan bilangan bulat berskala (SC-21).

## 8. Pengujian

- Uji dulu untuk logika berisiko (skoring, timer, CAT, kalkulator, SRS, penaksir, ekspor/impor).
- Setiap uji diberi anotasi `@ac F05-AC7` (satu atau lebih) pada judulnya agar `trace:check` dapat memetakan AC → uji.
- Vektor uji dari dokumen disalin persis ke fixture (K-01…K-16, S-01…S-07, E-1…E-6, R-1…R-5).
- Fixture hanya data sintetis. E2E pada build produksi di subpath dengan CSP aktif; konsol bersih.

## 9. Alur kerja

1. Kerjakan fase F0→F9 berurutan (ROADMAP); sisipkan sesi konten (Jalur K) bila perlu.
2. Commit konvensional per langkah bermakna; jalankan `npm run ci` sebelum menutup fase.
3. Perbarui `PROGRESS.md` (hasil `content:status` + catatan fase) dan `content/CHANGELOG.md`.
4. Pertanyaan terbuka ⇒ pakai default di dokumen dan catat di `PROGRESS.md`. **Jangan berhenti menunggu pemilik** kecuali tidak ada pekerjaan lain yang dapat dikerjakan; tulis `BLOCKERS.md`.
5. Hal yang hanya dapat dilakukan pemilik (membuat repo, mengaktifkan Pages, V3, QA perangkat) ⇒ siapkan dan cantumkan di laporan akhir (ROADMAP §5).

## 10. Kesalahan yang sering terjadi (hindari)

- Memakai `localStorage` untuk data penting (pakai IndexedDB). Memakai `file://` untuk uji PWA (pakai `preview`).
- Hitung mundur timer dengan penghitung (pakai `deadline_at − now`). Mengumumkan timer per detik ke pembaca layar (SC-10).
- Menampilkan kunci/pembahasan di DOM pada mode ujian sebelum waktunya (CT-12).
- Mengubah `research/` atau menimpa profil baseline `skd-ta2024`.
- Menganggap `null` formasi sebagai "tanpa syarat" (R-10) atau `null` ambang sebagai "tidak ada ketentuan" (R-03).
- Mengacak soal tanpa benih; menghasilkan simulasi yang berbagi soal padahal kolam cukup (SC-04).
- Menandai soal `verified` tanpa V0/V2 (CP-18). Menurunkan ambang `bank:check` (CP-20).
- Memuat font/skrip dari CDN; menambah dependensi tanpa memperbarui daftar disetujui.
- Menaruh data pribadi di repo publik.

## 11. Kondisi Selesai (ringkas; lengkap di ROADMAP §4)

`npm run ci` kode 0 · `bank:check -- --tier full --strict-freshness` kode 0 · `trace:check` hijau · `freshness-recheck.json` ≤ 14 hari · build subpath berhasil · label kejujuran terpasang · tidak ada TODO tak tercatat · laporan akhir di `PROGRESS.md`.
