# ARCHITECTURE — Aplikasi Belajar CPNS Mandiri (Jalur IT)

| Atribut | Nilai |
|---|---|
| Dokumen | `docs/ARCHITECTURE.md` (2 dari 10 dokumen blueprint) |
| Versi | 1.0 |
| Tanggal | 7 November 2026 |
| Status | Draf untuk persetujuan pemilik produk |
| Bergantung pada | `docs/PRD.md` v1.0 (R-xx, F-xx, NFR-xx, §12 konvensi) |
| Dokumen turunan | DATA-SCHEMA, SPEC-CAT, SPEC-ANALYTICS, UX-SPEC, CONTENT-PIPELINE, TEST-PLAN, ROADMAP, CLAUDE.md |

**Keputusan pemilik produk yang menutup PRD Q-05:** aplikasi di-host di **GitHub Pages sebagai situs publik tanpa layar login**; pengembangan lokal di `localhost`; dipakai dari ponsel dan laptop. Arsitektur tetap **netral terhadap host** (build statis biasa) sehingga dapat dipindah ke host lain tanpa mengubah kode.

**Cara membaca.** §1 merangkum keputusan (ADR). §3 memuat stack dan kebijakan dependensi. §5 dan §6 adalah kontrak struktur repo dan pipeline build. §8 dan §10 adalah bagian paling berisiko (penyimpanan data dan offline). §17 memetakan setiap fitur PRD ke modul kode. Hal yang belum diputuskan ada di §20 secara terpisah.

---

## 1. Ringkasan keputusan arsitektur (ADR)

| ID | Keputusan | Alasan singkat |
|---|---|---|
| ADR-01 | **SPA statis**, routing berbasis **hash** (`#/rute`) | GitHub Pages tidak mendukung penulisan ulang URL sisi server; hash routing aman di subpath repo dan saat dibuka dari host mana pun |
| ADR-02 | **TypeScript (strict) + Vite + Preact** | Bundel sangat kecil, ekosistem matang, mudah diuji dan dikerjakan agen |
| ADR-03 | **Logika bisnis sebagai modul murni** di `src/engine` (tanpa DOM, tanpa IO, jam dan RNG disuntikkan) | Skoring, timer, SRS, dan penaksir wajib teruji deterministik (M-10, M-13) |
| ADR-04 | **Data pengguna di IndexedDB** (pembungkus `idb`), localStorage tidak dipakai untuk data penting | Kapasitas, transaksi atomik, indeks; NFR-03 |
| ADR-05 | **Konten dikompilasi saat build** dari `/research` dan `/content` menjadi artefak JSON ber-hash (HTML sudah disanitasi) | Tidak ada parser Markdown di runtime; validasi M-01…M-07 terjadi di CI |
| ADR-06 | **Service worker minimalis**: pra-cache kerangka aplikasi; konten disinkronkan oleh halaman (`ContentSync`) dengan indikator "siap offline" | Progres terlihat, pembaruan konten atomik, risiko SW rendah |
| ADR-07 | **Timer berbasis jam dinding** (`deadline_at` epoch ms), selalu dihitung ulang dari `Date.now()` | NFR-04; tahan muat ulang, tab latar belakang, perangkat tidur |
| ADR-08 | **Tanpa dependensi runtime pihak ketiga dari jaringan** (semua dibundel), **tanpa telemetri** | NFR-02, NFR-12 |
| ADR-09 | **Soal figural sebagai berkas SVG yang dirender lewat `<img>`** dengan latar putih bawaan | Aman (skrip di SVG tidak dieksekusi dalam `<img>`), konsisten di tema gelap |
| ADR-10 | **Satu sumber kebenaran skema** (skema Valibot di `src/schema`) dipakai runtime dan skrip build | Tidak ada skema ganda yang bisa menyimpang |
| ADR-11 | **Gerbang kompatibilitas** antara versi aplikasi, versi skema konten, dan versi konten | Mencegah kondisi setengah-diperbarui saat offline |
| ADR-12 | **Hosting GitHub Pages publik; repo publik** | Keputusan pemilik; konsekuensi di §15 (tidak ada data pribadi di repo) |
| ADR-13 | **Gerbang kesiapan bank** (`bank:check`) dengan fungsi `computeBankCapacity` bersama antara skrip dan UI; **gerbang keterlacakan** (`trace:check`) antara AC PRD dan uji | Kecukupan dan kemutakhiran bank dibuktikan oleh mesin (CONTENT-PIPELINE §8); tidak ada fitur tanpa uji |

---

## 2. Konteks dan batasan yang mengikat

### 2.1 Fakta pengukuran Research Pack (diukur 7 November 2026)

| Ukuran | Nilai | Dampak |
|---|---|---|
| Ukuran total 12 bab | ≈ 494 KB mentah, ≈ 68.000 kata | Teks materi kecil; seluruhnya dapat disimpan offline |
| Bab terbesar | Bab 2 TWK ≈ 123 KB, Bab 3 ≈ 70 KB, Bab 4 ≈ 56 KB, Bab 1 ≈ 50 KB | Pecah per topik, dimuat per modul |
| Baris tabel Markdown | ≈ 1.058 | Renderer tabel wajib responsif (F02-AC6) |
| Rumus bergaya LaTeX (`$…$`) | 0 | **Tidak perlu mesin matematika**; rumus ditulis sebagai teks/kode |
| Blok kode | 6 (Bab 8 dan 10) | Perlu gaya `<pre><code>` yang dapat digulir; tanpa penyorotan sintaks runtime |
| Gambar/SVG di dalam materi | 0 | Aset visual hanya dari soal figural (dibuat generator) |
| Penanda keyakinan | ✅ 264, ⚠️ 46, ❌ 4 | Perlu komponen lencana dan agregasi otomatis (F-19) |

### 2.2 Konsekuensi memilih GitHub Pages publik

1. **Situs dan repo bersifat publik.** Siapa pun yang mengetahui tautan dapat membaca konten kursus (materi dan bank soal). Data pribadi pengguna **tidak** ikut terbuka karena disimpan di peramban masing-masing perangkat (ADR-04). Aplikasi menambahkan `<meta name="robots" content="noindex, nofollow">` agar tidak diindeks mesin pencari, tetapi ini bukan kontrol akses.
2. **Tidak ada header HTTP kustom.** CSP dipasang lewat `<meta http-equiv="Content-Security-Policy">` (§12.3).
3. **Situs proyek hidup di subpath** `https://<pengguna>.github.io/<nama-repo>/`. Semua URL aset harus relatif atau mengikuti `base` yang dapat dikonfigurasi (§15.2).
4. **HTTPS tersedia** sehingga service worker dan pemasangan PWA berfungsi (R-14 PRD teratasi).
5. **Tanpa SPA rewrite** sehingga digunakan hash routing (ADR-01).
6. **Cache HTTP bawaan GitHub Pages berumur pendek (sekitar 10 menit, verifikasi saat implementasi)**; berkas aset memakai nama ber-hash dan `manifest.json` konten selalu diambil dengan `cache: 'no-cache'`.
7. **Batas layanan:** GitHub mendokumentasikan batas ukuran situs dan bandwidth lunak; anggaran kita (§14) jauh di bawahnya. Agen memverifikasi angka batas terbaru di dokumentasi GitHub saat menyiapkan deployment.
8. **Jalur keluar:** karena build statis dan basis relatif, pemindahan ke Cloudflare Pages (dengan Cloudflare Access bila suatu hari butuh privat) tidak memerlukan perubahan kode.

### 2.3 Pendorong arsitektur (dari PRD)

NFR-01 offline, NFR-02 tanpa telemetri, NFR-03 keandalan data, NFR-04 akurasi timer, NFR-05/06 performa, NFR-07 perangkat 360 px, NFR-08 aksesibilitas, NFR-10 keamanan konten, NFR-11 konten terpisah dari kode, NFR-12 dependensi minim, NFR-13 keterlacakan, NFR-14 kompatibilitas data.

---

## 3. Stack teknologi

### 3.1 Pilihan

| Peran | Pilihan | Alasan | Alternatif yang ditolak |
|---|---|---|---|
| Bahasa | **TypeScript**, mode `strict` | Kontrak tipe untuk skema, engine, dan repositori; agen lebih jarang salah tipe | JS polos (rawan galat diam-diam) |
| Build | **Vite** | Cepat, dukungan chunking dan `base` relatif, ekosistem PWA matang | Webpack (lebih berat), tanpa bundler (tidak ada chunking/TS) |
| UI | **Preact** (+ hooks) | ≈ 4 KB gzip, API React, cocok untuk ponsel menengah | React (lebih besar), Svelte/Solid (kurang umum bagi agen dan reviewer) |
| State bersama | **@preact/signals** | Pembaruan granular (timer tidak merender ulang daftar soal) | Redux/Zustand (lebih besar atau lebih bertele-tele) |
| Routing | **wouter-preact** dengan lokasi hash | Sangat kecil; mendukung hash | Router buatan sendiri (boleh jika agen memilihnya, selama memenuhi tabel rute §7.2) |
| Gaya | **CSS Modules + token CSS (custom properties)** | Tema terang/gelap, kontrol kontras, tanpa runtime | Tailwind (langkah build dan dependensi tambahan), CSS-in-JS (runtime) |
| Penyimpanan | **IndexedDB** via **`idb`** | Pembungkus tipis (≈ 1 KB), transaksi dan indeks | Dexie (lebih besar dari yang dibutuhkan), localStorage (tidak atomik, kecil) |
| Validasi skema | **Valibot** | Sangat kecil, tree-shakable, tipe diturunkan dari skema | Zod (lebih besar), Ajv (butuh codegen/`eval` untuk CSP ketat) |
| Pencarian | **MiniSearch** | Kecil, indeks dapat diserialisasi saat build, mendukung awalan dan fuzzy ringan | Lunr (kurang dirawat), FlexSearch (lebih rumit) |
| PWA | **vite-plugin-pwa** (Workbox, mode `prompt`) | Mengurangi risiko service worker buatan tangan; kontrol kapan pembaruan diterapkan | SW tulis tangan (rawan galat), `autoUpdate` (dapat memutus sesi ujian) |
| Grafik | **Komponen SVG buatan sendiri** (garis dan batang) | Ringan, mudah dibuat aksesibel (F09-AC3) | Chart.js/D3 (berat) |
| Ikon | **SVG sebaris dari repo** | Tanpa pustaka ikon | Pustaka ikon |
| Markdown (build) | **markdown-it** (`html: false`) + **gray-matter** + **sanitize-html** | Hanya di Node saat build; HTML mentah dimatikan, hasil disanitasi | Parser di runtime |
| Skrip alat | **Node + `tsx`** (TypeScript) | Satu toolchain untuk build, validasi, verifikasi kunci numerik, generator figural | Python (menambah toolchain) |
| Uji unit | **Vitest** (+ `@testing-library/preact` untuk komponen) | Cepat, satu konfigurasi dengan Vite | Jest |
| Uji E2E dan a11y | **Playwright** + **@axe-core/playwright** | Mendukung skenario offline, jam virtual, dan audit a11y (M-15, M-16) | Cypress |
| Lint/format | **ESLint** (dengan aturan batas impor) + **Prettier** | Menegakkan arsitektur berlapis (§4.3) | — |
| Paket | **npm** dengan `package-lock.json` | Paling sederhana; `npm ci` di CI | pnpm/yarn (tidak perlu) |
| Runtime Node | **LTS aktif** yang dikunci di `.nvmrc` dan `engines` | Reproduksibilitas; agen memeriksa LTS terkini saat inisialisasi | — |

### 3.2 Konvensi penamaan kode (menyempurnakan PRD §12.2)

- **Data yang disimpan atau diserialisasi** (JSON konten, isi IndexedDB, berkas ekspor) dan **tipe TypeScript yang mencerminkannya** memakai `snake_case` pada nama properti.
- **Variabel dan fungsi:** `camelCase`. **Komponen dan tipe:** `PascalCase`. **Berkas:** `kebab-case.ts` (komponen: `PascalCase.tsx`).
- **Teks antarmuka** Bahasa Indonesia disimpan di `src/ui/strings.id.ts` (satu tempat), bukan tersebar di komponen.

### 3.3 Kebijakan dependensi (NFR-12)

1. Hanya dependensi pada daftar disetujui (§3.4). Menambah dependensi baru memerlukan: alasan tertulis, ukuran gzip, lisensi (MIT/Apache-2.0/BSD/ISC), dan pembaruan tabel §3.4 pada commit yang sama.
2. Semua dependensi runtime **dibundel** oleh Vite. **Dilarang** memuat skrip, font, atau gaya dari CDN atau domain lain saat runtime.
3. Versi dikunci oleh lockfile; pasang dengan `npm ci`. Pilih rilis stabil yang sudah berumur setidaknya 14 hari saat dipasang (mengurangi risiko paket berbahaya yang baru terbit). Jalankan `npm audit` di CI sebagai peringatan.
4. Dependensi pengembangan (Playwright, Vitest, markdown-it, dsb.) tidak masuk bundel produksi.
5. Font: pakai tumpukan font sistem (`system-ui`, dst.) agar tanpa unduhan; bila kelak memakai font sendiri, harus dibundel dan di-subset.

### 3.4 Daftar dependensi disetujui

| Paket | Jenis | Dipakai di |
|---|---|---|
| `preact`, `@preact/signals`, `wouter-preact` | runtime | UI, state, routing |
| `idb` | runtime | Lapisan data |
| `valibot` | runtime + build | Skema dan validasi (impor, konten) |
| `minisearch` | runtime + build | Pencarian |
| `workbox-window` | runtime | Pendaftaran SW dan alur pembaruan (via vite-plugin-pwa) |
| `vite`, `@preact/preset-vite`, `vite-plugin-pwa`, `typescript` | dev | Build |
| `markdown-it`, `gray-matter`, `sanitize-html`, `tsx` | dev | Pipeline konten |
| `vitest`, `@testing-library/preact`, `jsdom` atau `happy-dom` | dev | Uji unit/komponen |
| `@playwright/test`, `@axe-core/playwright` | dev | E2E dan a11y |
| `eslint` (+ plugin TypeScript/a11y/Preact), `prettier` | dev | Kualitas kode |
| `size-limit` (atau skrip setara) | dev | Anggaran ukuran |
| `sql.js` | dev | Verifikasi soal SQL SKB IT (CONTENT-PIPELINE §5.8); tidak masuk bundel |
| `fake-indexeddb` | dev | Uji repositori IndexedDB |

---

## 4. Arsitektur tingkat tinggi

### 4.1 Dua dunia: waktu-build dan waktu-jalan

```
WAKTU-BUILD (Node, CI)                                  WAKTU-JALAN (peramban)
─────────────────────────                               ─────────────────────────────────────────────
/research/*.md  (hanya-baca)                            ┌──────────────────────────────────────────┐
/content/topics/**.md  ──┐                              │  UI (Preact)  features/*   ui/*          │
/content/questions/*.json ├─► build-content ─► dist/    └───────┬───────────────────────┬──────────┘
/content/flashcards/*.json│   (validasi M-01..07,               │ memanggil             │ membaca
/content/meta/*.json     ─┤    sanitasi, hash,                  ▼                       ▼
/content/config/*.json   ─┘    indeks pencarian,         ┌─────────────┐        ┌────────────────┐
/content/figural/ (SVG)        agregasi F-19)              │ engine/*    │        │ content-loader │
                                                           │ (fungsi     │        │ + ContentSync  │
scripts/verify (kunci TIU numerik)                         │  murni)     │        │ (manifest,     │
scripts/gen-figural (generator + validator)                └─────┬───────┘        │  Cache Storage)│
                                                                 │ memakai        └───────┬────────┘
                                                                 ▼                        │ mengambil
                                                           ┌─────────────┐                ▼
                                                           │ data/*      │         dist/content/*  (statis)
                                                           │ repositori  │
                                                           │ IndexedDB   │         Service worker: pra-cache
                                                           └─────────────┘         kerangka aplikasi saja
```

### 4.2 Lapisan dan tanggung jawab

| Lapisan | Folder | Tanggung jawab | Tidak boleh |
|---|---|---|---|
| Skema | `src/schema` | Skema Valibot, tipe, konstanta enum PRD §12.4 | Mengimpor lapisan lain |
| Engine | `src/engine` | Logika murni: skoring, mesin keadaan CAT, kalkulator, SRS, penaksir, perencana, pemilihan soal, RNG | Mengakses DOM, IndexedDB, jaringan, `Date.now()` langsung |
| Data | `src/data` | Repositori IndexedDB, migrasi, ekspor/impor | Mengimpor UI atau fitur |
| Konten | `src/content-loader` | Memuat manifest dan potongan konten, `ContentSync`, gerbang kompatibilitas | Mengimpor UI |
| Fitur | `src/features/*` | Orkestrasi per fitur: komponen halaman, hook, pemanggilan engine dan repositori | Mengimpor fitur lain secara langsung (lewat `src/app` atau `src/shared`) |
| UI umum | `src/ui` | Komponen presentasi tanpa logika bisnis (tombol, lencana, tabel responsif, grafik) | Mengimpor engine/data |
| Shell | `src/app` | Router, penyedia konteks, layout, tema, penanganan galat | — |

### 4.3 Aturan arah dependensi (ditegakkan ESLint `no-restricted-imports`)

`schema` ← `engine`, `data`, `content-loader` ← `features` ← `app`; `ui` berdiri sendiri (hanya `schema` untuk tipe). Engine **tidak** mengimpor `data`. Fitur menjembatani keduanya.

### 4.4 Prinsip injeksi untuk keterujian

Semua engine menerima `clock: { now(): number }` dan `rng: () => number` sebagai parameter. Produksi memakai `Date.now` dan PRNG berbenih (mis. mulberry32) yang benihnya disimpan pada sesi agar urutan soal dapat direproduksi saat pemulihan (SPEC-CAT).

---

## 5. Struktur folder (kontrak)

```
/
├─ CLAUDE.md                         # konteks agen (akar repo)
├─ README.md                         # cara menjalankan, deploy, pembaruan konten
├─ package.json  package-lock.json  .nvmrc  tsconfig.json  vite.config.ts
├─ eslint.config.js  .prettierrc  .gitignore
├─ .github/workflows/                # ci.yml, deploy.yml
├─ docs/                             # 10 dokumen blueprint (hanya diubah dengan persetujuan)
├─ research/                         # Research Pack Bab 0–11 (HANYA-BACA, sumber kebenaran)
├─ content/                          # konten ternormalisasi (sumber build)
│  ├─ modules/<module_id>.md                    # halaman modul (peta bab, logika skor, template, belum pasti)
│  ├─ topics/<module_id>/<topic_id>.md          # pelajaran per topik (frontmatter + 9 komponen)
│  ├─ questions/<topic_id>.json                 # kolam soal per topik (ditambah per batch)
│  ├─ flashcards/<topic_id>.json
│  ├─ figural/                                  # spesifikasi generator; SVG hasil di figural/svg/
│  ├─ meta/                                     # glossary.json, faq.json, checklists/*.json,
│  │                                            # plan-templates/*.json, info-seed.json,
│  │                                            # formations-seed.json, retired-ids.json, labs/, glossary/faq
│                                            # position-topic-map.json ada di config/
│  ├─ qa/                                       # verification-log, spotcheck, freshness-recheck, bank-readiness, gaps, BLOCKERS
│  └─ config/                                   # modules.json, topics.json (katalog PRD §6.2),
│                                               # exam-profiles/*.json, skb-profiles/*.json
├─ scripts/                          # alat Node/TypeScript (§6): validate-content, build-content, verify/, gen-figural/,
│                                    # blind/, bank-check, content-status, spotcheck, trace-check, check-size
│  ├─ build-content.ts  validate-content.ts  verify/  gen-figural/  check-size.ts
├─ src/
│  ├─ app/                           # main.tsx, router, layout, providers, error-boundary, theme
│  ├─ schema/                        # skema Valibot + tipe + enum
│  ├─ engine/                        # modul murni (§7.3)
│  ├─ data/                          # db.ts, repositories/, migrations/, export-import/
│  ├─ content-loader/                # manifest.ts, content-sync.ts, compat.ts, loaders/
│  ├─ features/                      # onboarding, curriculum, practice, cat, calculators,
│  │                                 # formations, analytics, planner, flashcards, search,
│  │                                 # notes, settings, info, uncertainties, reports,
│  │                                 # backup, guide, skb
│  ├─ ui/                            # komponen presentasi, strings.id.ts, ikon
│  ├─ styles/                        # tokens.css, themes.css, global.css
│  └─ shared/                        # utilitas lintas fitur (format tanggal, a11y helpers)
├─ public/                           # ikon PWA, 404.html, robots.txt (informasional)
├─ tests/
│  ├─ unit/  component/  e2e/  fixtures/   # fixtures/ memuat fixture PRD (mis. F07-AC5)
└─ dist/                             # keluaran build (tidak di-commit)
```

**Kepemilikan dan hak ubah**

| Folder | Siapa yang boleh mengubah | Catatan |
|---|---|---|
| `research/` | Tidak seorang pun lewat agen | Perubahan hanya oleh pemilik produk (sumber kebenaran, A-11) |
| `content/` | Pipeline konten (agen) | Dengan validasi wajib (§6) |
| `docs/` | Pemilik produk; agen hanya atas permintaan | Perubahan arsitektur penting dicatat di §1 sebagai ADR baru |
| `src/`, `scripts/`, `tests/` | Agen | Mengikuti §4.3 dan ROADMAP |
| `dist/` | Tidak di-commit | `.gitignore` |

---

## 6. Pipeline build konten

Rinci aturan kualitas dan alur batch ada di **CONTENT-PIPELINE.md**; bagian ini hanya menetapkan antarmuka arsitektural.

### 6.1 Tahap

| Tahap | Perintah | Masukan | Keluaran / tindakan |
|---|---|---|---|
| 1. Normalisasi (sekali, dibantu agen) | (proses CONTENT-PIPELINE) | `research/*.md` | `content/topics/**.md` berfrontmatter dengan 9 komponen berjudul baku; `research/` tetap tidak diubah |
| 2. Validasi | `npm run content:validate` | seluruh `content/` | Gagal bila melanggar: skema (M-02), kelengkapan komponen (M-01), pembahasan (M-03), duplikat (M-06), sumber/tahun/keyakinan (M-07), `origin = "original"` (R-13), ID bertabrakan dengan `retired-ids.json` |
| 3. Verifikasi kunci | `npm run content:verify` | soal numerik dengan penyelesai, soal figural | Penyelesai independen menghitung ulang kunci TIU numerik (M-04); validator figural memastikan satu jawaban benar (M-05, R-09) |
| 4. Kompilasi | `npm run content:build` | `content/` | Artefak ber-hash di `dist/content/` + `manifest.json` (§6.3) |
| 5. Agregasi F-19 | bagian dari tahap 4 | bagian "Hal yang Belum Pasti" dan "Yang Perlu Diverifikasi Pengguna" | `meta-uncertainties.json` (dihasilkan, tidak disalin manual; F19-AC5) |
| 6. Indeks pencarian | bagian dari tahap 4 | materi, glosarium, FAQ (+ opsional teks soal) | indeks MiniSearch terserialisasi (§11) |
| 7. Anggaran | `npm run size` | `dist/` | Gagal bila melewati §14 |

`npm run build` = `content:validate` → `content:verify` → `content:build` → build Vite → `size`.

### 6.2 Aturan kompilasi konten

1. **Markdown → HTML** dengan `markdown-it` (`html: false`), lalu **sanitasi** dengan daftar tag/atribut yang diizinkan (tabel, daftar, `code`, `pre`, `span` berkelas lencana, tautan). Hasil HTML boleh disisipkan lewat `innerHTML` di runtime karena sudah disanitasi saat build.
2. **Tabel** dibungkus `div.table-scroll` agar dapat digulir horizontal pada 360 px (F02-AC6).
3. **Lencana keyakinan:** ✅/⚠️/❌ diganti elemen `<span class="badge" data-confidence="verified|uncertain|not_found" role="img" aria-label="…">` (teks alternatif Bahasa Indonesia), dan pada ⚠️/❌ diberi `data-uncertainty-id` yang menautkan ke F-19 (F19-AC4).
4. **Tautan eksternal** diberi `target="_blank" rel="noopener noreferrer"` dan kelas ikon eksternal (F24-AC4).
5. **Tautan glosarium:** istilah glosarium pada materi dapat ditautkan ke halaman glosarium saat build (F21-AC2); tooltip bukan syarat.
6. **Komponen 7 (SPEC bank soal)** dipakai pipeline dan **tidak** diemisikan ke artefak runtime (F02-AC1).
7. **SVG figural** disanitasi (hapus `<script>`, `on*`, `<foreignObject>`, referensi eksternal), diberi latar putih bawaan, dan dikeluarkan sebagai berkas `.svg` ber-hash (ADR-09).
8. **ID tidak boleh dipakai ulang.** ID soal yang dihapus dimasukkan ke `content/meta/retired-ids.json` dan dimuat ke manifest sebagai `retired_ids` (§8.6).
9. **Soal membawa `revision`** (bilangan bulat naik) setiap kunci/pembahasan/opsi berubah.

### 6.3 Artefak keluaran dan manifest

```
dist/
├─ index.html
├─ assets/                         # JS/CSS ber-hash (pemisahan per rute)
├─ sw.js  workbox-*.js  manifest.webmanifest  icons/
└─ content/
   ├─ manifest.json                # TIDAK di-hash; selalu diambil no-cache
   └─ c/
      ├─ <hash>.topics.<module_id>.json
      ├─ <hash>.questions.<topic_id>.json          # badan soal per topik
      ├─ <hash>.qindex.json                         # indeks ringan semua soal (id, topic_id, subtest,
      │                                             #  tiu_area, difficulty, scope, scoring_model,
      │                                             #  revision, usage) untuk pengambilan sampel
      ├─ <hash>.modules.json                        # halaman modul (ModuleContent)
      ├─ <hash>.flashcards.<module_id>.json
      ├─ <hash>.meta.<nama>.json                    # glossary, faq, checklists, plan-templates,
      │                                             #  info-seed, formations-seed, uncertainties
      ├─ <hash>.config.exam-profiles.json  <hash>.config.skb-profiles.json
      ├─ <hash>.search.<n>.json                     # indeks pencarian
      └─ <hash>.figural.<question_id>.svg
```

**Isi `manifest.json` (ringkas, rinci di DATA-SCHEMA):**

| Field | Makna |
|---|---|
| `content_version` | `YYYY.MM.DD+<hash8>` dari isi manifest |
| `content_schema_version` | Versi skema artefak konten |
| `min_app_version` | Versi aplikasi minimum yang dapat membaca konten ini |
| `built_at` | Waktu build (ISO 8601) |
| `files[]` | `{path, bytes, sha256, kind, module_id?, topic_id?}` |
| `counts` | Jumlah topik, soal per scope/subtes, kartu |
| `retired_ids[]` | ID soal/kartu yang sudah dihapus |

---

## 7. Arsitektur aplikasi (runtime)

### 7.1 Shell aplikasi

- **`src/app/main.tsx`**: inisialisasi (cek dukungan IndexedDB dan penyimpanan, buka DB, jalankan migrasi, muat konfigurasi, daftarkan SW, mulai `ContentSync`).
- **Penyedia konteks:** pengaturan, tema, profil ujian aktif, status konten (`ContentStatus`), sesi aktif.
- **Layout:** header (lencana profil ujian aktif F18-AC6, indikator offline/siap), navigasi bawah pada ponsel dan sisi pada desktop, area konten, wilayah `aria-live` global.
- **Penanganan galat:** batas galat per rute; galat pada layar ujian tidak boleh menghapus sesi (sesi sudah tersimpan, §9).

### 7.2 Tabel rute awal (hash)

UX-SPEC menetapkan final; bila UX-SPEC mengubah rute, UX-SPEC memperbarui tabel ini.

| Rute | Layar | Fitur |
|---|---|---|
| `#/` | Beranda: lanjutkan belajar, ringkasan, rencana hari ini | F-09, F-13 |
| `#/mulai` | Onboarding | F-01 |
| `#/belajar` · `#/belajar/:module_id` · `#/belajar/:module_id/:topic_id` | Kurikulum, modul, halaman topik | F-02 |
| `#/belajar/:module_id/:topic_id/kuis` | Kuis penguasaan | F-02 |
| `#/latihan` · `#/latihan/:session_id` | Pengaturan dan sesi latihan | F-04 |
| `#/simulasi` · `#/simulasi/ujian/:session_id` · `#/simulasi/hasil/:session_id` · `#/simulasi/riwayat` | Simulasi SKD | F-05 |
| `#/skb` · `#/skb/ujian/:session_id` · `#/skb/praktik/:lab_id` · `#/skb/wawancara` | Latihan SKB IT | F-06 |
| `#/panduan` · `#/panduan/:guide_id` · `#/panduan/checklist/:checklist_id` | Panduan seleksi dan checklist | F-03 |
| `#/hitung` · `#/hitung/skd` · `#/hitung/kuota` · `#/hitung/nilai-akhir` | Kalkulator seleksi | F-07 |
| `#/formasi` · `#/formasi/:formation_id` · `#/formasi/banding` | Pembanding formasi | F-08 |
| `#/analitik` · `#/analitik/mingguan` | Dasbor dan evaluasi mingguan | F-09, F-10, F-11 |
| `#/rencana` | Rencana belajar | F-13 |
| `#/ulangan` · `#/kartu` | Ulangan berjarak dan flashcard | F-12, F-15 |
| `#/cari` · `#/tersimpan` · `#/catatan` | Pencarian, bookmark, catatan | F-16 |
| `#/info` · `#/belum-pasti` | Info Terkini dan Hal yang Belum Pasti | F-18, F-19 |
| `#/glosarium` · `#/faq` | Referensi | F-21 |
| `#/laporan` | Laporan Saya | F-20 |
| `#/pengaturan` · `#/cadangan` · `#/tentang` | Pengaturan, ekspor/impor, tentang | F-22, F-23, F-24 |

**Aturan routing:** navigasi tidak boleh meninggalkan layar ujian tanpa konfirmasi saat sesi berjalan; tombol kembali pada layar ujian ditangani (tidak keluar tanpa sengaja); fokus dipindah ke judul halaman pada tiap perubahan rute (a11y).

### 7.3 Modul engine (murni)

Kontrak rinci ada di SPEC-CAT dan SPEC-ANALYTICS. Berikut batas tanggung jawab agar tidak tumpang tindih.

| Modul `src/engine/…` | Tanggung jawab | Spesifikasi rinci |
|---|---|---|
| `exam-profile.ts` | Validasi, penyelesaian, dan evaluasi profil ujian (ambang per subtes dengan `null`, kumulatif, kategori) | SPEC-CAT |
| `scoring.ts` | Skor sesi menurut `scoring_model` (`benar_salah`, `tkp_bobot`); tanpa nilai negatif | SPEC-CAT |
| `cat-session.ts` | Mesin keadaan sesi (mulai, jawab, ragu, navigasi, selesai, kedaluwarsa, pulih) sebagai reducer murni | SPEC-CAT |
| `timer.ts` | Sisa waktu dari `deadline_at` dan `clock.now()`; deteksi kedaluwarsa | SPEC-CAT |
| `selection.ts` | Pengambilan sampel soal terstratifikasi (topik/kesulitan), tanpa ulang, berbenih | SPEC-CAT |
| `bank-capacity.ts` | `computeBankCapacity`: kapasitas simulasi tanpa soal berulang, sel pembatas; **dipakai bersama** oleh `bank:check` dan lobi simulasi | SPEC-CAT SC-05 |
| `calculators.ts` | Kalkulator SKD, kuota 3×, nilai akhir, tie-break (F-07) | SPEC-CAT |
| `analytics.ts` | Agregasi akurasi, tren, peringkat topik terlemah | SPEC-ANALYTICS |
| `estimator.ts` | Penaksir kesiapan | SPEC-ANALYTICS |
| `time-coach.ts` | Target dan analisis waktu per soal | SPEC-ANALYTICS |
| `srs.ts` | Penjadwalan pengulangan berjarak | SPEC-ANALYTICS |
| `planner.ts` | Template dan penyusunan rencana adaptif | SPEC-ANALYTICS |
| `streak.ts` | Perhitungan streak dan hari libur | SPEC-ANALYTICS |
| `formation.ts` | Pencocokan prodi dan skor worksheet | PRD F-08 |
| `rng.ts` | PRNG berbenih | — |

### 7.4 Pola fitur

Setiap folder `src/features/<nama>` berisi: `routes.tsx`, halaman dan komponen khusus, `use-*.ts` (hook yang menggabungkan engine, repositori, dan konten), serta pengujian komponen. Fitur tidak mengakses IndexedDB langsung; selalu lewat repositori `src/data/repositories`.

---

## 8. Penyimpanan data pengguna

Nama field persisnya ditetapkan di **DATA-SCHEMA.md**; bagian ini menetapkan arsitektur penyimpanan.

### 8.1 Basis data

- Nama DB: `cpns-app`; versi bilangan bulat; migrasi pada `upgrade` (§8.5).
- Akses hanya lewat **repositori** (`src/data/repositories/*`) yang memvalidasi data dengan skema Valibot pada batas baca/tulis penting dan menyembunyikan detail IndexedDB.

### 8.2 Object store

| Store | Kunci | Indeks | Isi / catatan |
|---|---|---|---|
| `meta` | `key` | — | `data_schema_version`, `active_content_version`, `active_manifest` (salinan), `device_id`, `first_run_at`, `last_export_at` |
| `settings` | `'app'` | — | Tema, ukuran huruf, kurangi animasi, ambang kuis penguasaan, kategori formasi default, sembunyikan penaksir, kecualikan soal dilaporkan |
| `profile` | `'me'` | — | Jalur/jabatan target, tanggal tes (opsional), menit belajar per hari |
| `topic_progress` | `topic_id` | `module_id`, `status` | Status topik, posisi baca, hasil kuis penguasaan |
| `sessions` | `session_id` | `mode`, `status`, `started_at` | Sesi aktif dan riwayat: soal, urutan, jawaban, status navigasi, benih RNG, `exam_profile_id` + salinan versi profil, `deadline_at`, hasil |
| `attempts` | `[session_id, question_id, n]` | `question_id`, `topic_id`, `answered_at` | Satu catatan per jawaban akhir (benar/salah, skor, waktu, ragu) untuk analitik |
| `srs_items` | `item_id` | `due_date`, `kind`, `topic_id` | Penjadwalan ulang soal/kartu (`due_date` = tanggal kalender lokal; DATA-SCHEMA §5.7) |
| `error_bank` | `question_id` | `last_wrong_at` | Bank Kesalahan |
| `notes` | `note_id` | `topic_id` | Catatan pribadi |
| `bookmarks` | `[type, id]` | `type` | Soal, topik, kartu |
| `checklists` | `checklist_id` | — | Status centang dan item tambahan pengguna |
| `plans` | `plan_id` | — | Rencana aktif dan riwayat |
| `custom_exam_profiles` | `exam_profile_id` | — | Profil ujian buatan pengguna |
| `custom_skb_profiles` | `skb_profile_id` | — | Profil SKB buatan pengguna |
| `formations` | `formation_id` | `recruitment_year` | Catatan formasi dan bobot worksheet |
| `reports` | `report_id` | `question_id` | Laporan jawaban keliru |
| `info_entries` | `entry_id` | — | Entri Info Terkini buatan pengguna |
| `verification_checks` | `item_id` | — | Status checklist "Yang Perlu Diverifikasi Pengguna" |
| `study_log` | `date` (`YYYY-MM-DD`) | — | Menit belajar, aktivitas, sesi pomodoro |
| `weekly_reviews` | `week_start` (`YYYY-MM-DD`, Senin lokal) | — | Evaluasi mingguan (DATA-SCHEMA §5.10) |
| `lab_progress` | `lab_id` | — | Swa-nilai dan riwayat lab SKB IT (DATA-SCHEMA §5.10) |
| `logs` | auto | `at` | Log diagnostik lokal (cincin, maks. 200 entri; §18) |

### 8.3 Atomisitas dan penyimpanan sesi (NFR-03)

1. **Setiap perubahan jawaban/status pada sesi berjalan langsung ditulis** ke `sessions` dalam satu transaksi kecil (tanpa debounce yang menunda lebih dari ±200 ms). Sesi menyimpan seluruh keadaan yang diperlukan untuk pulih (urutan soal, jawaban, penanda ragu, indeks aktif, `deadline_at`).
2. **Penyelesaian sesi** menulis `sessions`, `attempts`, `srs_items`, `error_bank`, dan `topic_progress` dalam **satu transaksi multi-store**; bila gagal, seluruhnya dibatalkan dan sesi tetap berstatus `berjalan` (dinilai ulang saat dibuka).
3. **Penilaian idempoten:** menilai sesi yang sudah berstatus `selesai` tidak membuat catatan ganda.
4. Penulisan terjadi juga pada `visibilitychange` ke `hidden` dan `pagehide` sebagai pengaman tambahan.

### 8.4 Persistensi, kuota, dan penghapusan data oleh peramban

- Saat awal, aplikasi meminta penyimpanan persisten (`navigator.storage.persist()`) bila tersedia dan menampilkan status di halaman Cadangan. Peramban dapat menolak; ini **tidak dijamin**.
- Safari dan peramban lain dapat menghapus data situs yang lama tidak dipakai (kebijakan pencegahan pelacakan); aplikasi yang dipasang ke layar utama umumnya dikecualikan. Karena itu **ekspor berkala (F22-AC4) adalah mitigasi utama**, dan halaman Cadangan menjelaskan risikonya dengan bahasa awam.
- Pantau `navigator.storage.estimate()`; tampilkan peringatan bila pemakaian > 80% kuota.
- **Data tidak tersinkron antar perangkat.** Ponsel dan laptop memiliki data masing-masing; perpindahan dilakukan lewat ekspor/impor (S-07).

### 8.5 Migrasi

- `data_schema_version` pada `meta`; migrasi berurutan di `src/data/migrations/NNN-deskripsi.ts` dijalankan di `upgrade` IndexedDB; setiap migrasi memiliki uji dengan fixture keadaan lama.
- **Ekspor memiliki `export_version` sendiri**; `export-import/` memiliki pengurai untuk setiap `export_version` yang pernah dirilis (NFR-14).
- Migrasi bersifat **maju saja**; sebelum migrasi yang mengubah data, aplikasi menawarkan ekspor otomatis (unduhan) bila ada data bermakna.

### 8.6 Hubungan data pengguna dengan versi konten

- Data pengguna menyimpan **ID** (soal, topik, kartu), bukan salinan konten.
- Sesi menyimpan `content_version` dan `revision` per soal saat sesi dibuat.
- **Tinjau sesi lama:** bila `revision` soal saat ini berbeda, tampilkan penanda "soal direvisi sejak sesi ini"; bila ID ada di `retired_ids`, tampilkan penanda "soal telah dihapus" dengan skor sesi tetap utuh. **Skor sesi bersifat final dan tidak dihitung ulang** dari konten baru.
- ID tidak pernah dipakai ulang (§6.2 butir 8).

### 8.7 Multi-tab dan konkurensi

- **Satu sesi simulasi berjalan pada satu waktu.** Saat sesi dimulai, aplikasi memegang kunci **Web Locks API** (`session:<session_id>`) selama tab aktif; tab kedua yang membuka sesi yang sama menampilkan "Sesi sedang terbuka di tab lain" dan tidak dapat menjawab.
- Bila Web Locks tidak tersedia, gunakan catatan kunci di IndexedDB dengan detak (heartbeat) dan kedaluwarsa.
- Perubahan pengaturan dan data lain disiarkan lewat `BroadcastChannel` agar tab terbuka tetap sinkron.
- Penutupan versi DB (`versionchange`) oleh tab lain ditangani dengan menutup koneksi dan meminta muat ulang.

### 8.8 Ekspor dan impor (F-22)

- **Ekspor:** modul `export-import` membaca seluruh store data pengguna (kecuali `logs` kecuali pengguna memilih), memvalidasi, dan membuat satu berkas JSON berversi (`export_version`, `content_version`, `exported_at`, data) melalui `Blob` dan unduhan. Berkas **tidak** memuat konten kursus (F22-AC5).
- **Impor:** baca berkas → validasi skema dan versi → pratinjau ringkasan (jumlah sesi, topik, dst.) → pilih **Gabungkan** atau **Ganti semua** → eksekusi dalam **satu transaksi**. Berkas tidak valid ditolak tanpa mengubah data (F22-AC2).
- **Aturan gabung:** kunci sama → pertahankan catatan dengan penanda waktu perubahan terbaru; sesi dipertahankan dua-duanya (ID unik); rincian di DATA-SCHEMA.
- **Kebersihan repo publik:** berkas ekspor tidak boleh di-commit; `.gitignore` memuat pola `cpns-backup-*.json`.

---

## 9. Sesi ujian dan timer (tingkat arsitektur)

Aturan presisi ada di **SPEC-CAT.md**. Batas arsitektural berikut mengikat.

1. **`deadline_at` (epoch ms) disimpan pada sesi** saat dimulai: `started_at + durasi profil`. Sisa waktu **selalu** `deadline_at − clock.now()`, dihitung ulang setiap tik (±250 ms) dan pada `visibilitychange`, `focus`, dan `pageshow`. Tidak ada hitung mundur akumulatif (ADR-07).
2. Perubahan zona waktu perangkat tidak memengaruhi timer (epoch). Perubahan jam sistem secara manual **di luar cakupan** (bukan model ancaman; dicatat di SPEC-CAT).
3. **Autosubmit:** bila tab terbuka saat `sisa ≤ 0`, sesi dinilai segera; bila tab tertutup, sesi dinilai saat dibuka kembali, memakai hanya jawaban yang tersimpan (F05-AC7).
4. **Pembaruan aplikasi dan konten ditunda** selama sesi berjalan (§10.5); muat ulang paksa oleh pembaruan tidak boleh terjadi.
5. **Pengumuman a11y:** timer **tidak** memakai `aria-live` per detik; pengumuman sopan hanya pada ambang waktu (mis. sisa 30, 10, 5, 1 menit; SPEC-CAT menetapkan nilainya) dan pengguna dapat menyembunyikan tampilan timer pada mode latihan.
6. **Suara/getar** untuk pomodoro (F-14) tidak boleh bergantung pada izin notifikasi; kebijakan autoplay peramban membuat bunyi hanya setelah ada interaksi pengguna (SPEC-ANALYTICS).

---

## 10. Offline, PWA, dan pembaruan

### 10.1 Pembagian tugas

| Komponen | Tugas |
|---|---|
| **Service worker** (vite-plugin-pwa, Workbox) | Pra-cache **kerangka aplikasi** (HTML, JS, CSS, ikon, manifest). Menyajikan berkas ber-hash di `assets/` dan `content/c/` dengan strategi **CacheFirst** dari Cache Storage. `navigateFallback` ke `index.html`. Mode pembaruan `prompt` (tanpa `skipWaiting` otomatis). |
| **`ContentSync`** (halaman) | Mengambil `manifest.json` konten (no-cache), mengunduh seluruh berkas yang belum ada ke Cache Storage dengan progres, memverifikasi `sha256`/ukuran, lalu menandai versi konten **siap**. |
| **`content-loader`** | Memuat potongan konten dari Cache Storage (atau jaringan sebagai cadangan) dan menolak berkas yang `sha256`-nya tidak cocok manifest. |

SW sengaja "bodoh" (tidak membaca IndexedDB, tidak tahu versi konten) agar bug SW sulit terjadi; keputusan versi berada di halaman.

### 10.2 Strategi cache

| Sumber daya | Strategi | Catatan |
|---|---|---|
| `index.html`, `sw.js`, `manifest.webmanifest` | Pra-cache (Workbox) / pembaruan oleh SW | `index.html` direvisi per build |
| `assets/*` (ber-hash) | CacheFirst | Tidak pernah berubah per URL |
| `content/manifest.json` | **Network, `cache: 'no-cache'`**, simpan salinan terakhir | Offline memakai salinan terakhir yang aktif |
| `content/c/*` (ber-hash) | CacheFirst | Dikelola oleh `ContentSync` |
| Permintaan lintas-origin | **Tidak ada**, kecuali tautan eksternal yang diklik pengguna | NFR-02 |

### 10.3 Status konten dan "siap offline" (F-24)

`ContentSync` mengekspos status: `idle`, `checking`, `downloading(n/m, bytes)`, `ready`, `update_available`, `update_downloading`, `incompatible`, `error`. Lencana di header menampilkan **"Siap offline"** hanya bila versi konten aktif telah **seluruhnya** tersimpan. Pada pemuatan pertama, `ContentSync` berjalan segera setelah layar utama tampil dan mengunduh seluruh modul di latar belakang dengan prioritas rendah; modul yang dibuka sebelum selesai diambil lebih dulu.

### 10.4 Alur pembaruan konten (atomik)

1. Saat aplikasi dibuka, saat fokus kembali, dan setiap beberapa jam, ambil `manifest.json` dengan `no-cache`.
2. Bila `content_version` baru **dan** kompatibel (§10.6): unduh semua berkas baru ke Cache Storage (konten lama tetap aktif dan dipakai).
3. Setelah **seluruh** berkas baru lengkap dan terverifikasi: status `update_available`; tampilkan "Pembaruan konten siap. Terapkan?"
4. Pengguna menerima (dan tidak ada sesi berjalan): pointer `active_content_version`/`active_manifest` pada `meta` diganti dalam satu transaksi, aplikasi memuat ulang data konten, lalu berkas lama yang tak lagi dirujuk dihapus dari cache.
5. Bila unduhan gagal di tengah jalan, versi lama tetap aktif dan tidak ada keadaan setengah-diperbarui.

### 10.5 Alur pembaruan aplikasi (kerangka)

Mode `prompt`: SW baru menunggu; UI menawarkan "Perbarui aplikasi". **Tidak** ditawarkan dan **tidak** diterapkan selama sesi simulasi berjalan; ditawarkan setelah sesi selesai. Setelah diterima, `skipWaiting` + muat ulang terkontrol. Pembaruan aplikasi dan konten dapat digabung dalam satu dialog "Pembaruan tersedia" bila keduanya tersedia.

### 10.6 Gerbang kompatibilitas (ADR-11)

- Aplikasi mendeklarasikan `SUPPORTED_CONTENT_SCHEMA` (rentang) dan `APP_VERSION`.
- Manifest konten mendeklarasikan `content_schema_version` dan `min_app_version`.
- Bila konten baru memerlukan aplikasi lebih baru: status `incompatible`, konten lama tetap aktif, tampil pesan "Perbarui aplikasi untuk mendapatkan konten terbaru." Bila aplikasi baru membutuhkan konten lebih baru dari yang tersimpan, aplikasi baru mengunduh konten dulu sebelum menjadi aktif atau tetap berjalan dengan konten lama selama kompatibel.

### 10.7 Pemasangan PWA

`manifest.webmanifest`: nama, nama pendek, `display: standalone`, `start_url` dan `scope` relatif, ikon maskable dan biasa, `theme_color` mengikuti token tema. Layar Pengaturan menjelaskan cara memasang. **Tidak** ada notifikasi push.

---

## 11. Pencarian (F-16)

- **Pengindeksan saat build** (MiniSearch), diserialisasi ke berkas `search.<n>.json`; dimuat **malas** saat layar pencarian dibuka pertama kali, lalu dicache.
- **Korpus bawaan:** judul topik, judul komponen, teks materi lengkap, glosarium, FAQ. Teks soal **opsional** dan **tidak** diindeks secara default (ukuran dan risiko bocoran kunci saat belajar); pengaturan di Pengaturan > Pencarian bila pemilik produk menginginkannya (Q-A3).
- **Normalisasi:** huruf kecil, hapus diakritik (NFD), tokenisasi sederhana; pencarian awalan dan fuzzy ringan; tanpa stemming bahasa (tidak ada pustaka stemmer Indonesia kecil yang disetujui).
- **Target:** ≤ 300 ms pada korpus penuh pada perangkat menengah (F16-AC2); indeks diperkirakan ± 1–2 MB mentah untuk ≈ 494 KB teks; angka diukur dan dilaporkan oleh `npm run size`.
- **Hasil** dikelompokkan per modul, menyorot kecocokan, dan tautannya memakai rute §7.2 dengan jangkar komponen.

---

## 12. Rendering konten dan keamanan

### 12.1 Rendering

- **Konten kursus (HTML tersanitasi dari build):** disisipkan lewat `innerHTML` pada kontainer khusus (`<ContentHtml>`), satu-satunya tempat `innerHTML` boleh dipakai. Aturan ESLint melarang `innerHTML`/`dangerouslySetInnerHTML` di luar komponen itu.
- **Teks buatan pengguna** (catatan, nama formasi, entri Info Terkini, alasan laporan): **selalu** sebagai teks (`textContent`/node teks). Catatan mendukung subset format dasar lewat penyaji aman buatan sendiri (tebal, miring, daftar, tautan `http(s)`) yang menghasilkan node DOM, bukan string HTML.
- **Soal figural:** `<img src="…svg" alt="…">` dengan teks alternatif deskriptif dari data soal (jika tersedia) dan kemampuan perbesar.
- **Kode di materi:** `<pre><code>` yang dapat digulir; tanpa penyorotan sintaks runtime.

### 12.2 Impor berkas

Hanya JSON; ukuran dibatasi (default 50 MB, dapat diubah); divalidasi skema sebelum disentuh; tidak ada `eval`, tidak ada eksekusi dari konten berkas (NFR-10).

### 12.3 Content Security Policy (meta)

Awal yang diwajibkan (diuji pada build produksi; longgarkan hanya dengan alasan tertulis):

```
default-src 'self';
script-src 'self';
style-src 'self';
img-src 'self' data: blob:;
font-src 'self';
connect-src 'self';
worker-src 'self';
manifest-src 'self';
object-src 'none';
base-uri 'self';
form-action 'none'
```

Catatan: CSP via `<meta>` tidak mendukung `frame-ancestors` dan beberapa direktif pelaporan; ini keterbatasan GitHub Pages. Pastikan keluaran build tidak memakai skrip/gaya sebaris (Vite menghasilkan berkas terpisah; verifikasi dengan uji E2E yang gagal bila ada pelanggaran CSP pada konsol).

### 12.4 Tautan eksternal dan privasi

Tautan keluar memakai `rel="noopener noreferrer"`. Tidak ada font, analitik, atau pihak ketiga. Tidak ada cookie. `Referrer-Policy` diatur lewat `<meta name="referrer" content="no-referrer">`.

---

## 13. Tema, aksesibilitas, dan responsivitas (arsitektur)

- **Token desain** pada `src/styles/tokens.css` (warna, spasi, tipografi, radius, bayangan) dengan dua set nilai: terang dan gelap. Tema ditentukan oleh `data-theme="light|dark"` pada `<html>`; nilai `system` mengikuti `prefers-color-scheme` melalui media query; tema dipasang **sebelum render pertama** (skrip kecil eksternal yang dimuat sinkron atau penentuan dari `meta` yang di-cache) untuk menghindari kilatan tema yang salah, tanpa menambah skrip sebaris (CSP).
- **Kontras:** seluruh pasangan warna teks/latar pada token memenuhi WCAG 2.1 AA; diaudit otomatis (axe) dan dicatat di UX-SPEC.
- **Status tidak hanya dengan warna:** komponen status (navigasi nomor CAT, lencana) memakai ikon/bentuk/teks selain warna (F05-AC3).
- **Navigasi keyboard penuh;** fokus terlihat; manajemen fokus pada perubahan rute dan dialog; `prefers-reduced-motion` dihormati.
- **Ukuran huruf** diatur lewat variabel `--font-scale` yang mengalikan basis `rem`; layout memakai satuan relatif sehingga tidak rusak pada 200% (F23-AC2).
- **Responsif:** desain ponsel-dulu (≥ 360 px); titik henti untuk tablet dan desktop di UX-SPEC; tabel lebar digulir di dalam kontainernya.

---

## 14. Performa dan anggaran

Anggaran bersifat **gerbang CI** (`npm run size`). Bila terlampaui, agen harus mengoptimalkan (pemisahan chunk, hapus dependensi, kompres), **bukan** menaikkan batas tanpa persetujuan pemilik produk.

| Anggaran | Batas | Dasar |
|---|---|---|
| JS rute awal (gzip) | ≤ 90 KB | Preact + signals + router + `idb` + shell |
| Total JS seluruh chunk (gzip) | ≤ 300 KB | Semua fitur, dimuat malas per rute |
| CSS total (gzip) | ≤ 30 KB | Token + CSS Modules |
| Satu berkas konten (gzip) | ≤ 250 KB | Pecah bila lebih (per topik/subtes) |
| Total konten mentah di `dist/content` | ≤ 8 MB | Estimasi: materi ≈ 0,5 MB; ±1.100–1.400 soal ≈ 2–3 MB; indeks pencarian ≈ 1–2 MB; SVG figural kecil; sisa lapang |
| Total `dist` mentah | ≤ 12 MB | Termasuk kerangka dan ikon |
| Waktu interaktif (ponsel menengah, jaringan lambat, muat pertama) | Layar utama dapat dipakai ≤ 4 detik | Konten dimuat malas; ukur dengan Lighthouse (laporan, bukan gerbang) |
| Respons interaksi | ≤ 100 ms (jawab/pindah soal) | NFR-05 |
| Pencarian | ≤ 300 ms | F16-AC2 |

**Teknik wajib:** pemisahan kode per rute; konten dimuat per modul/topik; `qindex` ringan untuk pengambilan sampel tanpa memuat badan soal; tidak ada pustaka grafik/ikon besar; gambar hanya SVG kecil.

---

## 15. Hosting dan deployment (GitHub Pages)

### 15.1 Prasyarat satu kali (dilakukan pemilik produk)

1. Buat repo GitHub (publik). Nama repo bebas; basis relatif membuatnya tidak penting.
2. Pengaturan repo > Pages > **Source: GitHub Actions**.
3. **Jangan commit data pribadi** (ekspor progres, NIM, nama, tangkapan layar berisi data pribadi). Lihat §15.6.

### 15.2 Basis path dan routing

- `vite.config.ts`: `base` diambil dari variabel lingkungan `VITE_BASE` dengan default `'./'` (relatif). Bila build produksi dengan basis relatif menimbulkan masalah pada SW atau pemasangan PWA, CI mengatur `VITE_BASE=/<nama-repo>/` sebagai cadangan. **Wajib diverifikasi pada build produksi yang disajikan dari subpath** (E2E menyajikan `dist` di bawah subpath).
- Routing hash (ADR-01) menghindari 404 saat muat ulang di subpath. `public/404.html` sederhana disediakan sebagai jaring pengaman yang mengarahkan ke `index.html`.
- `manifest.webmanifest` dan SW memakai `start_url` dan `scope` relatif.

### 15.3 Alur CI/CD

`.github/workflows/ci.yml` (setiap push dan PR) dan `deploy.yml` (hanya cabang `main`, setelah CI hijau):

| Langkah | Gerbang |
|---|---|
| `npm ci` | Lockfile konsisten |
| `npm run lint` dan `npm run typecheck` | 0 galat |
| `npm run test` (unit/komponen) | Seluruh lulus |
| `npm run content:validate` dan `content:verify` | M-01…M-07 |
| `npm run build` | Berhasil; `size` dalam anggaran (§14) |
| `npm run trace:check` | Setiap AC PRD memiliki uji beranotasi `@ac <ID>` yang lulus |
| `npm run bank:check -- --tier r1` (tag R1) / `--tier full --strict-freshness` (tag rilis akhir) | Kapasitas, verifikasi, dan kesegaran bank (CONTENT-PIPELINE §8); pada cabang kerja hanya peringatan |
| `npm run test:e2e` | Skenario inti termasuk **offline**, **pemulihan sesi**, **timer dengan jam virtual**, **CSP tanpa pelanggaran**, **audit a11y (axe)** |
| Deploy | Aksi resmi GitHub Pages (konfigurasi Pages, unggah artefak, deploy), disematkan pada versi mayor terkini saat implementasi |

### 15.4 Pengembangan lokal

- `npm run dev`: server pengembangan Vite di `localhost`.
- `npm run preview`: menyajikan `dist` produksi di `localhost` (service worker berfungsi pada `localhost`).
- Akses dari ponsel melalui alamat jaringan lokal (`http://192.168.x.x`) **tidak** mendukung service worker/pemasangan karena bukan konteks aman; untuk uji PWA di ponsel gunakan URL GitHub Pages (HTTPS).

### 15.5 Peringatan operasional GitHub Pages

- Perubahan dapat butuh beberapa menit untuk tampil; cache HTTP singkat (§2.2 butir 6). Karena aset ber-hash dan manifest konten `no-cache`, pembaruan konten tidak bergantung pada cache HTTP.
- Verifikasi batas ukuran dan bandwidth terbaru pada dokumentasi GitHub saat deployment pertama (anggaran §14 jauh di bawah batas yang didokumentasikan).

### 15.6 Aturan repo publik (wajib; juga masuk CLAUDE.md)

1. Tidak ada data pribadi pengguna dalam repo, commit, konten, fixture, atau pesan commit (termasuk NIM dan nama kampus).
2. Fixture uji memakai data sintetis.
3. Berkas `cpns-backup-*.json` masuk `.gitignore`.
4. Kunci/token/rahasia tidak ada (aplikasi tanpa backend sehingga seharusnya tidak ada); pemindaian rahasia dijalankan di CI bila tersedia.
5. Konten yang menyalin teks berhak cipta dilarang (R-13); penelusuran sumber ada pada materi.

---

## 16. Strategi kualitas (pointer ke TEST-PLAN)

| Tingkat | Cakupan wajib | Alat |
|---|---|---|
| Unit (engine) | Skoring TWK/TIU/TKP; mesin keadaan CAT; timer dengan jam virtual (termasuk tab latar belakang, muat ulang, kedaluwarsa); kalkulator (fixture F07-AC5); SRS; penaksir; perencana; pemilihan soal tanpa ulang; migrasi; ekspor/impor bolak-balik | Vitest |
| Komponen | Layar ujian (navigasi, status nomor, ragu), kartu soal, lencana, tabel responsif, formulir editor profil | Testing Library |
| E2E | Satu simulasi penuh dari awal ke hasil; pemulihan setelah muat ulang dan penutupan tab; autosubmit; mode offline (`context.setOffline`); pembaruan konten atomik; ekspor → hapus → impor identik; CSP bersih; navigasi keyboard | Playwright |
| Aksesibilitas | Audit otomatis tiap layar utama pada tema terang dan gelap | axe |
| Konten | Validasi skema, duplikat, kuota, kunci numerik, figural | `scripts/` |

TEST-PLAN.md merinci kasus uji dan checklist QA manual; dokumen ini hanya menetapkan bahwa semua gerbang di atas **wajib hijau** sebelum deploy.

---

## 17. Pemetaan fitur PRD ke modul kode

| Fitur | Rilis | `src/features/…` | `src/engine/…` | Store IndexedDB | Artefak konten |
|---|---|---|---|---|---|
| F-01 Onboarding | R1 | `onboarding` | — | `profile`, `settings`, `meta` | `config.exam-profiles` |
| F-02 Kurikulum | R1 | `curriculum` | `selection` (kuis) | `topic_progress`, `attempts` | `topics.*`, `questions.*` |
| F-03 Panduan | R1 | `guide` | — | `checklists` | `topics.seleksi/admin/asn/strategi`, `meta.checklists` |
| F-04 Latihan | R1 | `practice` | `selection`, `scoring` | `sessions`, `attempts`, `error_bank` | `qindex`, `questions.*` |
| F-05 Simulasi CAT | R1 | `cat` | `cat-session`, `timer`, `scoring`, `selection`, `exam-profile` | `sessions`, `attempts` | `qindex`, `questions.*`, `config.exam-profiles` |
| F-06 SKB IT | R2 | `skb` | `cat-session`, `scoring`, `calculators` | `sessions`, `custom_skb_profiles` | `questions.skb-*`, `config.skb-profiles` |
| F-07 Kalkulator | R1 | `calculators` | `calculators`, `exam-profile` | — | `config.exam-profiles` |
| F-08 Formasi | R2 | `formations` | `formation` | `formations` | `meta.formations-seed` |
| F-09 Analitik | R1/R3 | `analytics` | `analytics` | `sessions`, `attempts`, `topic_progress`, `study_log` | `qindex` |
| F-10 Penaksir | R3 | `analytics` | `estimator` | `sessions` | — |
| F-11 Pelatih waktu | R3 | `analytics` | `time-coach` | `attempts`, `sessions` | — |
| F-12 Bank Kesalahan/SRS | R3 | `practice` (ulangan) | `srs` | `srs_items`, `error_bank` | `qindex`, `questions.*` |
| F-13 Rencana | R1/R3 | `planner` | `planner` | `plans`, `profile` | `meta.plan-templates` |
| F-14 Pomodoro/streak | R3 | `planner` | `streak` | `study_log` | — |
| F-15 Flashcard | R3 | `flashcards` | `srs` | `srs_items` | `flashcards.*` |
| F-16 Cari/bookmark/catatan | R2 | `search`, `notes` | — | `bookmarks`, `notes` | `search.*` |
| F-17 Cetak/PDF | R4 | `print` (gaya cetak) | — | — | — |
| F-18 Info Terkini/Profil Ujian | R1 | `info`, `settings` | `exam-profile` | `info_entries`, `custom_exam_profiles` | `meta.info-seed`, `config.exam-profiles` |
| F-19 Belum Pasti | R1 | `uncertainties` | — | `verification_checks` | `meta.uncertainties` (dihasilkan) |
| F-20 Laporan | R1 | `reports` | — | `reports` | — |
| F-21 Glosarium/FAQ | R2 | `reference` | — | `bookmarks` | `meta.glossary`, `meta.faq` |
| F-22 Ekspor/impor | R1 | `backup` | — | semua store pengguna | — |
| F-23 Pengaturan | R1 | `settings` | — | `settings` | — |
| F-24 PWA/offline | R1 | `app` (SW, ContentSync) | — | `meta` | `manifest.json` |
| F-25 SQL/logika | R4 | `sandbox` | — | `attempts` | (didefinisikan saat R4) |

---

## 18. Penanganan galat dan observabilitas lokal

- **Tanpa telemetri.** Galat tidak dikirim ke mana pun.
- **Log diagnostik lokal:** cincin 200 entri di store `logs` (waktu, tingkat, kode, pesan singkat tanpa data pribadi). Tampil di Tentang; dapat disalin atau diekspor dengan persetujuan pengguna eksplisit.
- **Batas galat** per rute; pesan ramah dalam Bahasa Indonesia dengan opsi "Muat ulang" dan "Ekspor cadangan".
- **Mode terdegradasi:** bila IndexedDB tidak tersedia (mode pribadi tertentu atau diblokir), aplikasi menampilkan peringatan jelas, berjalan dengan penyimpanan sementara di memori, dan menonaktifkan klaim bahwa progres tersimpan; simulasi ujian tidak dapat dipulihkan dalam mode ini dan diberi peringatan.
- **Kegagalan penulisan:** kegagalan menyimpan jawaban sesi ujian menampilkan indikator tidak mengganggu tetapi jelas dan mencoba ulang; tidak membuang jawaban dari memori.

---

## 19. Risiko arsitektur dan mitigasi

| ID | Risiko | Mitigasi |
|---|---|---|
| AR-01 | Bug service worker/cache membuat aplikasi macet atau basi | SW minimalis (ADR-06); mode `prompt`; uji E2E offline dan pembaruan; versi SW dapat di-"unregister" dari Tentang (tombol pemulihan) |
| AR-02 | Data hilang karena penghapusan oleh peramban atau pengguna | Penyimpanan persisten dicoba; ekspor berkala; peringatan kuota; halaman Cadangan |
| AR-03 | Basis relatif merusak SW/PWA di subpath GitHub Pages | Cadangan `VITE_BASE=/repo/`; E2E menyajikan di subpath; verifikasi build produksi sebelum rilis |
| AR-04 | Versi aplikasi dan versi konten tidak cocok | Gerbang kompatibilitas (§10.6); pembaruan konten atomik |
| AR-05 | Perbedaan perilaku Safari/iOS (penyimpanan, SW) | Pengujian lintas-peramban untuk alur inti; peringatan ekspor; dokumentasikan keterbatasan |
| AR-06 | Timer meleset saat tab di latar belakang/perangkat tidur | Timer berbasis `deadline_at`; uji dengan jam virtual; resinkronisasi pada `visibilitychange` |
| AR-07 | Rantai pasok npm | Daftar dependensi disetujui; lockfile; rilis ≥ 14 hari; `npm audit` |
| AR-08 | CSP meta memblokir sumber daya sah atau Vite menghasilkan kode sebaris | Uji CSP di E2E; longgarkan hanya terdokumentasi |
| AR-09 | Dua tab menjalankan sesi sama | Web Locks atau kunci IndexedDB berdetak; pesan jelas |
| AR-10 | Kebocoran data pribadi ke repo publik | Aturan §15.6; `.gitignore`; fixture sintetis; pemindaian rahasia |
| AR-11 | Indeks pencarian terlalu besar untuk ponsel murah | Pemuatan malas; pecah per modul bila perlu; anggaran §14 |
| AR-12 | Ukuran kolam soal melonjak | Gerbang anggaran; `qindex` ringan; pemisahan per topik |
| AR-13 | Kehilangan kontrol versi konten karena ID dipakai ulang | `retired-ids.json` dan validasi |
| AR-14 | Migrasi data merusak data pengguna | Uji migrasi dengan fixture; ekspor otomatis sebelum migrasi bermakna |

---

## 20. Asumsi dan pertanyaan terbuka

### 20.1 Asumsi arsitektur

| ID | Asumsi |
|---|---|
| AS-01 | Pengguna memakai peramban evergreen terkini (Chrome/Edge/Firefox/Safari) pada Android, iOS, atau desktop. |
| AS-02 | Nama repo dan nama pengguna GitHub belum ditetapkan; basis relatif membuatnya tidak memengaruhi build. |
| AS-03 | Repo dan situs publik diterima pemilik produk (keputusan 7 Nov 2026); tidak ada layar login. |
| AS-04 | Tidak ada notasi matematika kompleks (diukur: 0 rumus LaTeX di Research Pack); rumus ditampilkan sebagai teks/kode. |
| AS-05 | npm dan Node LTS aktif sebagai toolchain; Playwright dan axe diterima sebagai dependensi pengembangan. |
| AS-06 | Pencarian atas teks soal dimatikan secara default (tidak diindeks). |
| AS-07 | Angka anggaran §14 adalah titik awal; dapat disesuaikan dengan persetujuan setelah pengukuran nyata. |
| AS-08 | `@preact/signals` dan `wouter-preact` diterima; agen boleh memilih router buatan sendiri bila memenuhi §7.2. |

### 20.2 Pertanyaan terbuka (dengan default)

| ID | Pertanyaan | Default |
|---|---|---|
| Q-A1 | Perangkat utama ponsel Anda Android atau iOS? (memengaruhi urgensi mitigasi penghapusan data pada Safari) | Dokumentasikan keduanya; ekspor berkala aktif default |
| Q-A2 | Perlu domain kustom di GitHub Pages? | Tidak; gunakan `*.github.io` |
| Q-A3 | Apakah pencarian teks soal perlu tersedia (opsional, tidak default)? | Tidak diindeks; dapat diaktifkan nanti |
| Q-A4 | Apakah bunyi/getar pengatur waktu pomodoro diinginkan? | Opsional, mati default; tanpa izin notifikasi |
| Q-A5 | Boleh menambah halaman "cara memasang aplikasi" khusus ponsel? | Ya, bagian dari Pengaturan > Pemasangan |

---

## 21. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari ARCHITECTURE |
|---|---|
| `DATA-SCHEMA.md` | Daftar store (§8.2), format manifest (§6.3), aturan ID dan `revision` (§6.2, §8.6), `export_version` (§8.8), skema Valibot sebagai implementasi (ADR-10) |
| `SPEC-CAT.md` | Batas engine (§7.3), `deadline_at` dan aturan timer (§9), kunci sesi (§8.7), penyimpanan atomik (§8.3), penundaan pembaruan saat sesi (§10.5) |
| `SPEC-ANALYTICS.md` | Modul engine analitik (§7.3), store `attempts`, `srs_items`, `study_log` (§8.2), kebijakan bunyi (§9) |
| `UX-SPEC.md` | Rute (§7.2), token tema dan a11y (§13), indikator offline/pembaruan (§10.3), kebijakan teks UI (§3.2) |
| `CONTENT-PIPELINE.md` | Tahap dan gerbang build (§6.1), aturan kompilasi (§6.2), struktur `content/` (§5), `retired-ids` |
| `TEST-PLAN.md` | Tabel strategi kualitas (§16), gerbang CI (§15.3), anggaran (§14) |
| `ROADMAP.md` | Pemetaan fitur → modul (§17), anggaran, urutan rilis |
| `CLAUDE.md` | Stack (§3), aturan lapisan (§4.3), perintah npm (§6.1, §15.3), aturan repo publik (§15.6), kebijakan dependensi (§3.3) |

---

**Akhir ARCHITECTURE.md.** Dokumen berikutnya: `DATA-SCHEMA.md` (menunggu perintah "lanjut").
