# START-PROMPT — Prompt awal untuk coding agent

## Sebelum menjalankan (sekali saja)

1. Buat folder proyek. Salin ke dalamnya: `CLAUDE.md` (akar), folder `docs/` (10 berkas blueprint), dan folder `research/` (12 berkas Bab 0–11).
2. Buka folder itu di Claude Code, lalu tempel **salah satu** prompt di bawah setelah `/goal`.

## Versi lengkap (disarankan)

```
Bangun aplikasi belajar CPNS (jalur IT) sampai SELESAI sesuai blueprint di folder ini.

Mulai dengan membaca CLAUDE.md, lalu docs/ROADMAP.md, docs/PRD.md, docs/ARCHITECTURE.md, docs/DATA-SCHEMA.md. Baca SPEC-CAT, SPEC-ANALYTICS, UX-SPEC, CONTENT-PIPELINE, TEST-PLAN saat fase membutuhkannya. Folder research/ adalah sumber kebenaran konten dan HANYA-BACA.

Kerjakan fase F0 sampai F9 berurutan (ROADMAP §2–3). Tulis uji dulu untuk logika berisiko, commit per langkah, jalankan `npm run ci` sebelum menutup tiap fase, dan perbarui PROGRESS.md. Bila ada pertanyaan terbuka, pakai default di dokumen dan catat; jangan berhenti menunggu saya. Jika terblokir hal yang hanya bisa dilakukan saya (ROADMAP §5), siapkan semuanya, tulis BLOCKERS.md, dan lanjutkan pekerjaan lain.

WAJIB, pemeriksa kesiapan bank: setelah konten SKD (F6) dan lagi di F9, jalankan `npm run bank:check` (tier r1, lalu full dengan --strict-freshness). Jika gagal, baca content/qa/gaps.json lalu TAMBAHKAN soal orisinal yang terverifikasi untuk sel/topik/kesulitan yang kurang (CONTENT-PIPELINE §5–§8) sampai lolos, supaya bank cukup untuk tryout simulasi nyata. Lakukan juga cek ulang ke sumber resmi (CONTENT-PIPELINE §8.6) agar soal dan profil ujian mutakhir, dan catat hasilnya di content/qa/freshness-recheck.json. Jangan mengarang fakta regulasi, jangan menurunkan ambang, jangan menandai soal "verified" tanpa bukti.

Berhenti HANYA bila seluruh Kondisi Selesai di docs/ROADMAP.md §4 terpenuhi: `npm run ci` kode 0, `npm run bank:check -- --tier full --strict-freshness` kode 0, `npm run trace:check` hijau, freshness-recheck.json maksimal 14 hari, build subpath berhasil, tanpa TODO tak tercatat. Akhiri dengan laporan akhir di PROGRESS.md (jumlah soal per area, kapasitas simulasi, hal yang perlu saya verifikasi).
```

## Versi satu baris (bila `/goal` hanya menerima kondisi singkat)

```
Selesai bila `npm run ci` dan `npm run bank:check -- --tier full --strict-freshness` keduanya kode 0, `npm run trace:check` hijau, dan semua butir docs/ROADMAP.md §4 terpenuhi; ikuti CLAUDE.md dan docs/ROADMAP.md; bila bank:check gagal, tambah soal orisinal terverifikasi sesuai content/qa/gaps.json sampai lolos.
```

## Catatan untuk pemilik

- Tindakan yang hanya bisa Anda lakukan (agen menyiapkan semuanya): membuat repo GitHub publik, mengaktifkan GitHub Pages dengan Source **GitHub Actions**, mengisi pemeriksaan sampel 20 soal, memverifikasi info seleksi terkini di `sscasn.bkn.go.id`, dan QA di ponsel/laptop nyata. Daftar lengkap: ROADMAP §5.
- Jika sesi terputus, jalankan ulang prompt yang sama; agen melanjutkan dari `PROGRESS.md`.
- Repo bersifat publik: jangan menaruh berkas cadangan progres, NIM, atau data pribadi di dalamnya.
