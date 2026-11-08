# Belajar CPNS Mandiri (Jalur IT)

Aplikasi web **statis, offline-first, tanpa backend** yang berfungsi sebagai kursus belajar mandiri CPNS untuk fresh graduate S1 IT: materi dari nol, bank soal orisinal berpembahasan, simulasi CAT SKD (110 soal baseline TA 2024), latihan SKB IT, analitik belajar adaptif, dan panduan seleksi.

Dihosting di **GitHub Pages publik** tanpa layar login; data pengguna hanya disimpan di IndexedDB peramban lokal.

---

## 1. Menjalankan Aplikasi Secara Lokal

### Prasyarat
- Node.js versi 24 (LTS) — dikunci di `.nvmrc`
- npm

### Langkah Instalasi
```bash
# Pasang dependensi
npm ci

# Inisialisasi katalog konten (modul & topik)
npm run content:init

# Jalankan server pengembangan
npm run dev
```

Buka peramban pada `http://localhost:5173/`.

---

## 2. Perintah Kualitas & Pengujian

| Perintah | Deskripsi |
|---|---|
| `npm run lint` | ESLint (penegakan aturan batas lapisan dan larangan innerHTML) |
| `npm run typecheck` | Pemeriksaan tipe TypeScript strict (`tsc --noEmit`) |
| `npm run format` | Pemeriksaan format Prettier |
| `npm run test` | Uji unit & komponen dengan Vitest |
| `npm run test:e2e` | Uji end-to-end dengan Playwright (Chromium & Mobile) |
| `npm run bank:check` | Pemeriksa kesiapan, kapasitas, dan kesegaran bank soal |
| `npm run trace:check` | Pemeriksa keterlacakan 139 Acceptance Criteria PRD ke uji |
| `npm run size` | Pemeriksaan anggaran ukuran aset (ARCH §14) |
| `npm run ci` | Seluruh gerbang CI sekaligus |

---

## 3. Pipeline Konten

| Perintah | Deskripsi |
|---|---|
| `npm run content:init` | Membangun `content/config/modules.json` dan `topics.json` (48 topik) |
| `npm run content:validate` | Validasi skema, duplikat, dan kelengkapan konten |
| `npm run content:verify` | Verifikasi independen kunci numerik & figural |
| `npm run content:build` | Kompilasi konten ke `dist/content/` dengan hash dan manifest |
| `npm run content:status` | Menghitung status kemajuan konten untuk `PROGRESS.md` |

---

## 4. Deployment (GitHub Pages)

Aplikasi dibangun sebagai SPA statis dengan routing berbasis hash (`#/rute`).

1. Repo GitHub diset ke publik.
2. Pengaturan repo > **Pages** > Source: **GitHub Actions**.
3. Setiap push ke cabang `main` akan menjalankan alur CI dan mempublikasikan artefak ke GitHub Pages secara otomatis (`.github/workflows/deploy.yml`).

---

## 5. Sumber Kebenaran

Folder `research/` berisi Research Pack Bab 0–11 sebagai sumber kebenaran konten (**HANYA-BACA**). Seluruh soal berstatus `origin: "original"` dan materi bergantung regulasi disertai label tahun berlaku dan lencana keyakinan.

