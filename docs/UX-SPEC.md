# UX-SPEC — Spesifikasi Pengalaman Pengguna dan Antarmuka

| Atribut | Nilai |
|---|---|
| Dokumen | `docs/UX-SPEC.md` (6 dari 10 dokumen blueprint) |
| Versi | 1.0 |
| Tanggal | 7 November 2026 |
| Status | Draf untuk persetujuan pemilik produk |
| Bergantung pada | `PRD.md` (semua F-xx, NFR-08, §12.6), `ARCHITECTURE.md` (§7.2 rute, §10.3, §13), `DATA-SCHEMA.md` (§5.2 `Settings`), `SPEC-CAT.md` (§8, §9), `SPEC-ANALYTICS.md` (§2.8, §4) |
| Modul kode | `src/ui`, `src/styles`, `src/app`, `src/features/*` |

**Cara membaca.** §3 adalah kontrak visual (token dengan rasio kontras yang sudah dihitung). §5–6 adalah katalog komponen dan layar. §7 memerinci layar ujian. §10 adalah katalog teks antarmuka yang wajib dipakai persis (disimpan di `src/ui/strings.id.ts`). Wireframe berupa teks; agen bebas memilih detail piksel selama kontrak (struktur, perilaku, token, a11y) dipenuhi. Aturan bernomor `UX-xx` dirujuk TEST-PLAN.

---

## 1. Prinsip dan nada

| ID | Prinsip | Konsekuensi |
|---|---|---|
| UX-P1 | **Tenang dan jelas.** Pengguna sedang belajar di bawah tekanan waktu | Tata letak lapang, satu aksi utama per layar, tanpa animasi menekan, tanpa hitung mundur menakutkan di luar ujian |
| UX-P2 | **Jujur tentang ketidakpastian** | Lencana keyakinan, label tahun, label "rancangan latihan" selalu terlihat dan tidak disembunyikan dalam menu (PRD §12.6) |
| UX-P3 | **Ponsel dulu** (≥ 360 px) | Semua alur inti dapat dikerjakan satu tangan; desktop menambah ruang, bukan fitur berbeda |
| UX-P4 | **Tidak hanya warna** | Status selalu memakai ikon/bentuk/teks selain warna (NFR-08) |
| UX-P5 | **Aman dari kesalahan** | Konfirmasi untuk tindakan yang tak dapat dibatalkan; keadaan kosong dan galat selalu menjelaskan langkah berikutnya |
| UX-P6 | **Konsistensi** | Satu komponen untuk satu fungsi; teks dari katalog tunggal |

**Nada bahasa:** Bahasa Indonesia yang ramah dan profesional, menyapa dengan **"kamu"**. Hindari jargon tanpa penjelasan pada layar pemula (SSCASN, SKD, SKB dijelaskan pada kemunculan pertama dengan tautan glosarium). Tidak ada janji kelulusan. Tidak ada kata-kata yang menakut-nakuti ("gagal", "buruk") untuk hasil latihan; gunakan "belum memenuhi ambang batas" dan "perlu dilatih".

---

## 2. Pola lintas layar

### 2.1 Kerangka halaman

```
┌───────────────────────────────────────────┐
│ [Judul layar]            [Badge Profil]   │  <- header (sticky); badge: "SKD TA 2024 · baseline"
│                          [● Siap offline] │
├───────────────────────────────────────────┤
│  konten                                   │
│                                           │
├───────────────────────────────────────────┤
│ Beranda  Belajar  Uji  Progres  Lainnya   │  <- bilah bawah (mobile); sisi kiri (desktop)
└───────────────────────────────────────────┘
```

- **Badge Profil** (F18-AC6): selalu tampil di header layar yang menyentuh format/ambang (Simulasi, Hasil, Kalkulator, Info). Teks baseline: "Baseline TA 2024 · bukan jaminan berlaku 2026/2027".
- **Indikator konten/offline** (ARCHITECTURE §10.3): ikon + teks pendek: "Siap offline", "Mengunduh materi 42%", "Pembaruan tersedia", "Offline" — tidak mengganggu ujian (UX-17).
- **Pada layar ujian**, bilah navigasi disembunyikan (mode fokus) dan header diganti bilah ujian (§7).

### 2.2 Navigasi utama

| Tab | Isi | Rute (ARCHITECTURE §7.2) |
|---|---|---|
| **Beranda** | Ringkasan, lanjutkan, rencana hari ini, ulangan, info status | `#/` |
| **Belajar** | Kurikulum (modul → topik), panduan seleksi, glosarium/FAQ | `#/belajar`, `#/panduan`, `#/glosarium`, `#/faq` |
| **Uji** | Latihan, Simulasi SKD, Latihan SKB, Ulangan/Kartu, Bank Kesalahan | `#/latihan`, `#/simulasi`, `#/skb`, `#/ulangan`, `#/kartu` |
| **Progres** | Dasbor, rencana belajar, evaluasi mingguan, kalkulator | `#/analitik`, `#/rencana`, `#/hitung` |
| **Lainnya** | Formasi, Cari, Tersimpan, Catatan, Info Terkini, Belum Pasti, Laporan, Pengaturan, Cadangan, Tentang | `#/formasi`, `#/cari`, `#/tersimpan`, `#/catatan`, `#/info`, `#/belum-pasti`, `#/laporan`, `#/pengaturan`, `#/cadangan`, `#/tentang` |

Desktop (≥ 1024 px): rel samping tetap dengan kelompok yang sama dan sub-item terlihat. Pencarian global (`/` atau ikon) tersedia di header semua layar kecuali ujian.

### 2.3 Pola keadaan

| Keadaan | Pola |
|---|---|
| Memuat | Kerangka (skeleton) dengan teks sr-only "Memuat…"; tidak ada spinner penuh layar > 400 ms tanpa konteks |
| Kosong | Ikon + judul + satu kalimat + satu tombol aksi ("Mulai tes diagnostik") |
| Galat | Ikon + pesan manusiawi + penyebab bila diketahui + tombol "Coba lagi" + "Ekspor cadangan" bila terkait data |
| Offline | Lencana di header; fitur yang butuh jaringan (tautan eksternal) menampilkan pesan jelas (F24-AC4) |
| Pembaruan | Spanduk tidak memblokir: "Pembaruan siap. Terapkan setelah sesi ini?" (§11) |
| Penyimpanan | Indikator kecil "Tersimpan ✓ / Menyimpan… / Gagal menyimpan — mencoba lagi" pada layar yang menulis data penting (ujian, kuis) |

### 2.4 Tautan eksternal

Ikon "↗" + `rel="noopener noreferrer"`; label aksesibel "(membuka situs luar)". Saat offline: dialog "Kamu sedang offline. Tautan ini butuh internet."

---

## 3. Token desain

### 3.1 Warna (variabel CSS; `src/styles/tokens.css`)

Rasio kontras dihitung dengan rumus luminans relatif WCAG 2.x. Syarat: teks ≥ 4,5 : 1; komponen UI dan batas fungsional ≥ 3 : 1.

**Terang** (`:root[data-theme="light"]` dan bawaan):

| Token | Hex | Pasangan | Rasio |
|---|---|---|---:|
| `--bg` | `#FFFFFF` | — | — |
| `--surface` | `#F6F7F9` | — | — |
| `--surface-2` | `#EDEFF3` | — | — |
| `--text` | `#14181F` | di `--bg` | 17,79 |
| `--text-2` | `#404856` | di `--bg` | 9,21 |
| `--text-muted` | `#586070` | di `--bg` / `--surface` | 6,32 / 5,90 |
| `--primary` | `#1B4FD8` | di `--bg` / `--surface` | 6,65 / 6,21 |
| `--on-primary` | `#FFFFFF` | di `--primary` | 6,65 |
| `--primary-soft` | `#E6EDFC` | teks `--primary` di atasnya | 5,67 |
| `--success` / `--success-bg` | `#0B6B3A` / `#E3F4EA` | teks di bg | 6,61 / 5,79 |
| `--warning` / `--warning-bg` | `#8A4B00` / `#FFF1DB` | teks di bg | 6,80 / 6,11 |
| `--danger` / `--danger-bg` | `#B3261E` / `#FDE7E5` | teks di bg | 6,54 / 5,52 |
| `--info` / `--info-bg` | `#0B5CAD` / `#E3F0FB` | teks di bg | 6,67 / 5,76 |
| `--border` | `#C9CED6` | pemisah dekoratif saja | 1,58 (tidak dipakai untuk batas komponen) |
| `--border-strong` | `#7A8393` | batas komponen interaktif di `--bg` / `--surface` | 3,82 / 3,56 |
| `--focus` | `#1B4FD8` | cincin fokus di `--bg` / `--surface` | 6,65 / 6,21 |

**Gelap** (`:root[data-theme="dark"]`; juga lewat `prefers-color-scheme: dark` bila `theme=system`):

| Token | Hex | Pasangan | Rasio |
|---|---|---|---:|
| `--bg` | `#0F1218` | — | — |
| `--surface` | `#171B23` | — | — |
| `--surface-2` | `#1F242E` | — | — |
| `--text` | `#EEF1F6` | di `--bg` | 16,56 |
| `--text-2` | `#C6CCD8` | di `--bg` | 11,63 |
| `--text-muted` | `#A3ABBB` | di `--bg` / `--surface` | 8,12 / 7,47 |
| `--primary` | `#7EA4FF` | di `--bg` / `--surface` | 7,72 / 7,10 |
| `--on-primary` | `#0A1020` | di `--primary` | 7,80 |
| `--primary-soft` | `#1B2742` | teks `--primary` di atasnya | 6,10 |
| `--success` / `--success-bg` | `#5FD39A` / `#12281D` | teks di bg | 10,06 / 8,37 |
| `--warning` / `--warning-bg` | `#F2B35C` / `#2D2210` | teks di bg | 10,16 / 8,44 |
| `--danger` / `--danger-bg` | `#FF8A80` / `#341715` | teks di bg | 8,21 / 7,19 |
| `--info` / `--info-bg` | `#74B7FF` / `#102338` | teks di bg | 8,89 / 7,55 |
| `--border` | `#3A4252` | pemisah dekoratif saja | 1,86 |
| `--border-strong` | `#6B7588` | batas komponen di `--bg` / `--surface` / `--surface-2` | 4,04 / 3,72 / 3,35 |
| `--focus` | `#9DBAFF` | cincin fokus di `--bg` / `--surface` | 9,73 / 8,95 |

**UX-01.** Pasangan di atas **wajib** dipakai; perubahan warna harus menyertakan perhitungan ulang rasio di komentar token dan lolos axe. **UX-02.** Batas kartu opsi, kolom input, dan kotak navigasi memakai `--border-strong`, **bukan** `--border`. **UX-03.** Warna semantik (success/warning/danger/info) tidak pernah menjadi satu-satunya pembeda; selalu disertai ikon dan teks.

### 3.2 Tipografi

- **Keluarga:** tumpukan sistem: `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif`; kode: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`. Tidak ada font eksternal (NFR-02).
- **Skala dasar** (rem; `html { font-size: calc(100% * var(--font-scale)) }`, `--font-scale` ∈ {0,9; 1; 1,15; 1,3}, F23-AC2):

| Peran | Ukuran | Berat | Tinggi baris |
|---|---|---|---|
| `display` | 1,75 rem | 700 | 1,25 |
| `h1` | 1,5 rem | 700 | 1,3 |
| `h2` | 1,25 rem | 650 | 1,35 |
| `h3` | 1,1 rem | 600 | 1,4 |
| `body` | 1 rem | 400 | 1,6 |
| `small` | 0,875 rem | 400 | 1,5 |
| `caption` | 0,8125 rem | 450 | 1,4 |
| `mono` | 0,9375 rem | 400 | 1,5 |

- Lebar baris materi ≤ 70 karakter (`max-inline-size: 70ch`). Teks soal dan opsi tidak memakai ukuran di bawah `body`.

### 3.3 Ruang, bentuk, dan lain-lain

| Token | Nilai |
|---|---|
| Spasi | `--space-1…8` = 4, 8, 12, 16, 24, 32, 48, 64 px |
| Radius | `--radius-s` 6 px · `--radius-m` 10 px · `--radius-l` 16 px · `--radius-full` 999 px |
| Elevasi | `--shadow-1` (kartu) · `--shadow-2` (dialog/lembar bawah); di tema gelap dengan batas, bukan bayangan |
| Gerak | `--motion-fast` 120 ms · `--motion-base` 200 ms; easing `cubic-bezier(.2,0,0,1)`; semua animasi nonaktif bila `prefers-reduced-motion` atau `settings.reduce_motion = 'on'` |
| Target sentuh | **≥ 44 × 44 px** untuk semua kontrol interaktif (UX-04) |
| Cincin fokus | 3 px `--focus`, offset 2 px, terlihat di semua tema (UX-05) |
| z-index | konten 0 · header 10 · bilah bawah 20 · lembar bawah/dialog 30 · toast 40 |
| Zona aman | Padding mengikuti `env(safe-area-inset-*)` pada ponsel |

### 3.4 Titik henti (breakpoint)

| Nama | Lebar | Perilaku |
|---|---|---|
| `compact` | < 600 px | Satu kolom; bilah bawah; lembar bawah untuk panel sekunder |
| `medium` | 600–1023 px | Satu–dua kolom; bilah bawah tetap; dialog tengah |
| `expanded` | ≥ 1024 px | Rel samping; layout dua kolom (konten + panel); layar ujian dua kolom |

Tabel/diagram lebar digulir horizontal di dalam kontainernya. **UX-06.** Badan halaman **tidak** pernah menggulir menyamping.

---

## 4. Aksesibilitas (lintas layar)

| ID | Aturan |
|---|---|
| UX-07 | `<html lang="id">`; satu `<h1>` per layar; hierarki heading berurutan; landmark: `header`, `nav`, `main`, `aside`, `footer` |
| UX-08 | Seluruh fungsi dapat dioperasikan dengan keyboard; urutan fokus mengikuti urutan visual; tidak ada jebakan fokus kecuali dialog (yang mengunci dan mengembalikan fokus ke pemicu) |
| UX-09 | Pada perubahan rute, fokus dipindah ke `h1` layar baru dan judul dokumen (`document.title`) diperbarui |
| UX-10 | Tombol ikon memiliki `aria-label` Bahasa Indonesia; ikon dekoratif `aria-hidden` |
| UX-11 | Lencana keyakinan: `role="img"` + `aria-label` ("Terverifikasi sumber resmi", "Perlu diverifikasi", "Tidak ditemukan sumber"); selalu disertai ikon berbeda bentuk (✓ lingkaran, segitiga!, silang) |
| UX-12 | Status dengan warna wajib disertai teks atau `aria-label` setara |
| UX-13 | Formulir: label terhubung (`<label for>`), pesan galat terhubung (`aria-describedby`), ringkasan galat di atas formulir bila > 1 galat, tidak mengandalkan warna |
| UX-14 | Dialog memakai `role="dialog"` atau `alertdialog`, `aria-modal`, judul `aria-labelledby`, Esc menutup bila aman (tidak pada konfirmasi selesai ujian) |
| UX-15 | Tabel data memakai `<th scope>`; tabel responsif tetap dapat dibaca pembaca layar |
| UX-16 | Ukuran huruf hingga 200% tidak merusak layout; teks tidak terpotong; reflow tanpa gulir dua arah pada 320 CSS px |
| UX-17 | Indikator konten/offline dan pembaruan menggunakan `aria-live="polite"` dan **tidak** diumumkan selama sesi ujian berjalan |
| UX-18 | Animasi dapat dimatikan; tidak ada kedipan > 3 kali per detik |
| UX-19 | Gambar figural memiliki `alt` deskriptif (DATA-SCHEMA `FigureRef.alt`) dan dapat diperbesar (lightbox dengan fokus terkunci) |
| UX-20 | Konten bertabel/berkode memiliki `tabindex="0"` pada kontainer yang dapat digulir agar dapat digulir dengan keyboard |

---

## 5. Katalog komponen

Setiap komponen: tanggung jawab · varian/keadaan · aksesibilitas. Berkas di `src/ui/<Nama>.tsx`.

| Komponen | Keadaan/varian | A11y dan catatan |
|---|---|---|
| `AppShell` | compact / medium / expanded; mode fokus (ujian) | Landmark; skip-link "Lewati ke konten" |
| `Header`, `ProfileBadge`, `StatusPill` (offline/konten) | normal, mengunduh, pembaruan, offline | `aria-live="polite"` (UX-17) |
| `Button` | primer, sekunder, teks, bahaya; `loading`, `disabled` | Target ≥ 44 px; `aria-busy` saat loading |
| `IconButton` | — | `aria-label` wajib |
| `Card` | biasa, interaktif (tautan seluruh kartu), peringatan | Kartu interaktif satu target fokus |
| `Badge` / `ConfidenceBadge` | `verified` ✓, `uncertain` !, `not_found` × | UX-11; tautan ke F-19 pada ⚠️/❌ |
| `LabelChip` | "Rancangan latihan", "Skor model latihan", "Tahun berlaku 2024" | Tidak dapat disembunyikan (PRD §12.6) |
| `Tabs` | horizontal; geser tidak dipakai | `role="tablist"`, panah kiri/kanan |
| `Accordion` | satu/lebih terbuka | `aria-expanded`; judul sebagai `button` |
| `ResponsiveTable` | gulir horizontal; kolom pertama lengket | Kontainer `tabindex=0`; keterangan `caption` |
| `ContentHtml` | satu-satunya `innerHTML` (ARCHITECTURE §12.1) | Gaya tipografi materi; tabel dibungkus `table-scroll` |
| `QuestionCard` | latihan, ujian, tinjauan | Lihat §7 |
| `OptionButton` | default, terpilih, benar, salah, terkunci, dinonaktifkan | `role="radio"` di dalam `radiogroup`; benar/salah dengan ikon + teks |
| `FigureImage` | normal, diperbesar | `alt` dari data; latar putih bawaan |
| `NavGrid` | per-nomor: kosong, terjawab, ragu, aktif | Daftar tombol; label "Soal 12, terjawab" |
| `TimerDisplay` | normal, mendekati batas, kritis, soft-lewat | `role="timer"`, **tanpa** `aria-live` per detik (SC-10) |
| `ConfirmDialog` | standar, bahaya | UX-14; fokus awal pada aksi aman |
| `BottomSheet` | tutup geser tidak dipakai di ujian | Dialog modal; Esc menutup |
| `Toast` | info, sukses, galat | `aria-live="polite"`; hilang ≥ 6 detik atau manual; tidak untuk info kritis |
| `ProgressBar` / `RingProgress` | berpenentu | `role="progressbar"` + nilai teks |
| `LineChart`, `BarChart` | SVG buatan sendiri; penanda bentuk berbeda per seri | Tabel data alternatif ("Lihat sebagai tabel"); deskripsi teks ringkas (F09-AC3) |
| `Stepper` | onboarding | `aria-current="step"` |
| `Form`: `TextField`, `NumberField`, `DateField`, `Select`, `Checkbox`, `RadioGroup`, `Switch` | normal, galat, nonaktif | UX-13; `inputmode` numerik untuk skor |
| `ChecklistItem` | centang, catatan, hapus/sembunyikan (item pengguna) | Checkbox asli |
| `EmptyState`, `ErrorState`, `Skeleton` | — | §2.3 |
| `Notice` | info, peringatan, penting (disclaimer) | Ikon + judul + teks; `role="note"` |

---

## 6. Spesifikasi layar

Wireframe menggambarkan lebar `compact` (360 px). `expanded` memperlebar kolom dan memindahkan panel sekunder ke kanan; perilaku tetap.

### 6.1 Onboarding — `#/mulai` (F-01)

Lima layar dengan `Stepper` dan tombol Lewati pada tiap layar (F01-AC1).

| Langkah | Isi |
|---|---|
| 1 Selamat datang | Apa aplikasi ini (belajar CPNS mandiri untuk jalur IT), apa yang **tidak** dijanjikan (tidak menjamin lulus; bukan soal asli), tombol "Lanjut" |
| 2 Penting diketahui | Tiga catatan (UX copy §10.1): baseline TA 2024 bukan jaminan 2026/2027; verifikasi di sscasn.bkn.go.id; data tersimpan di perangkat ini saja. Kotak "Saya mengerti" **tidak** memblokir (F01-AC2) |
| 3 Jabatan target | Kartu pilihan multi-pilih (5 jabatan dari Bab 0 + "Belum tahu"), tiap kartu satu kalimat penjelasan; opsional |
| 4 Waktu dan tanggal | Tanggal tes (opsional; dengan teks "Kosongkan bila belum ada jadwal resmi"), menit belajar per hari (preset 30/60/90/kustom), kategori formasi (default Umum) |
| 5 Mulai | Dua tombol setara: "Mulai tes diagnostik (±45 menit)" dan "Langsung ke kurikulum" |

### 6.2 Beranda — `#/`

```
┌ Halo! Hari ini: Sel, 7 Nov ─────────────┐
│ ┌ Lanjutkan ──────────────────────────┐ │   <- sesi berjalan / topik terakhir / diagnostik
│ │ Topik: Deret Angka · 60% dibaca     │ │
│ │ [Lanjutkan]                         │ │
│ └─────────────────────────────────────┘ │
│ ┌ Rencana hari ini (3 tugas) ─────────┐ │   <- bila ada rencana aktif
│ │ ☐ Latihan 10 soal TIU numerik 15m   │ │
│ │ ☐ Ulangan hari ini (12 butir)  10m  │ │
│ └─────────────────────────────────────┘ │
│ ┌ Info penting ───────────────────────┐ │
│ │ ⚠️ Status CPNS 2026: belum ada      │ │   <- dari entri Info Terkini
│ │ pengumuman resmi yang kami temukan  │ │
│ │ (per 6 Nov 2026). [Baca selengkapnya]│ │
│ └─────────────────────────────────────┘ │
│ Streak 4 hari · Kurikulum 18% dikuasai  │
└─────────────────────────────────────────┘
```

Keadaan: pengguna baru → kartu "Mulai di sini" (diagnostik/kurikulum/panduan seleksi). Sesi simulasi berjalan → spanduk lengket "Sesi simulasi sedang berjalan — Lanjutkan (sisa 54:12)" menimpa kartu lain.

### 6.3 Kurikulum — `#/belajar`, modul, topik (F-02)

**Daftar modul:** kartu per modul (12) dikelompokkan: *Mulai dari sini* (Seleksi & Regulasi, Administrasi & Formasi), *SKD* (TWK, TIU Verbal/Numerik/Figural, TKP), *SKB IT* (3 modul), *Setelah lolos & strategi* (ASN, Strategi). Tiap kartu: judul, jumlah topik, progres, ikon status.

**Halaman modul:** pengantar (`intro_html`), daftar topik berurutan dengan status (`belum_mulai`, `sedang_dipelajari`, `dikuasai`, `dilewati`) berupa ikon + teks, ikon kunci untuk topik terkunci, tombol "Lewati prasyarat" (F02-AC5); bagian tambahan modul (`extras`); "Hal yang belum pasti" modul.

**Halaman topik** (`#/belajar/:module/:topic`):

```
┌ ← TWK · Pancasila              [✓ Terverifikasi] ┐
│ Perkiraan 45 menit · terakhir diperiksa 6 Nov 26│
│ ┌ Daftar isi ▾ ─────────────────────────────┐   │
│ ▸ Tujuan belajar                              │
│ ▾ Penjelasan dari nol                         │
│   … ContentHtml …                             │
│ ▸ Fakta, rumus, dan aturan kunci              │
│ ▸ Contoh soal berpembahasan (3)               │
│ ▸ Pola soal dan jebakan                       │
│ ▸ Kuis penguasaan (5 soal)      [Mulai kuis]  │
│ ▸ Sumber dan keyakinan                        │
│ ▸ Tambahan: …                                 │
│ [Bookmark] [Catatan] [Laporkan]               │
└───────────────────────────────────────────────┘
```

- Komponen 1–6, 8, 9 tampil berurutan sebagai `Accordion` (semua terbuka di `expanded`); komponen SPEC tidak tampil (F02-AC1).
- Lencana keyakinan topik di header; lencana inline pada klaim; ⚠️/❌ membuka butir F-19 terkait (F19-AC4).
- **Contoh soal:** tiap contoh tertutup sampai "Lihat pembahasan" ditekan (F02-AC7).
- **Kuis penguasaan:** layar tersendiri (komponen `QuestionCard` mode kuis), hasil: "4 dari 5 benar — topik dikuasai" atau "3 dari 5 — pelajari lagi atau coba kembali" dengan pembahasan; tombol "Lewati" selalu tersedia.
- Posisi baca tersimpan; tombol "Lanjutkan dari sini".
- Tombol di dasar halaman: "Topik berikutnya" (mengikuti urutan modul).

### 6.4 Panduan seleksi — `#/panduan` (F-03)

- **Linimasa interaktif:** daftar vertikal tahap (Pengumuman → Pendaftaran SSCASN → Administrasi → Sanggah → SKD → SKB → Penetapan → Pemberkasan → CPNS → Latsar → PNS); tiap tahap membuka lembar dengan ringkasan, tautan ke topik, dan peringatan relevan.
- **Checklist:** `#/panduan/checklist/:id`; `ChecklistItem` tersimpan; teks peringatan tetap di atas ("Ikuti pengumuman instansimu", R-15); tombol "Tambah item sendiri".
- **Anti-penipuan:** halaman ringkas dengan tanda-tanda penipuan dan kanal resmi.
- **Toolkit hari-H:** checklist + panduan manajemen waktu/stres (Bab 11 §11C).
- **Setelah lulus:** topik Bab 7 dengan ⚠️ pada angka berubah-ubah.

### 6.5 Latihan — `#/latihan` (F-04)

**Penyiapan:** kartu pilihan "Per topik", "Per subtes", "Campuran SKD", "Hanya yang pernah salah/ragu/belum dikerjakan"; filter kesulitan; jumlah (10/20/30/kustom); sakelar "Pembahasan langsung" dan "Tampilkan timer". Jika kolam kurang: "Hanya N soal tersedia" (F04-AC2). **Sesi:** `QuestionCard` + penyimpan ringkas; umpan balik instan sesuai SPEC-CAT §8.2. **Ringkasan:** benar/salah, waktu, topik terlemah, tautan "Latihan lagi pada topik ini".

### 6.6 Simulasi — `#/simulasi` (F-05)

**Lobi:**

```
┌ Simulasi SKD ───────────── [SKD TA 2024 · baseline] ┐
│ ┌ Sesi berjalan ─────────────────────────────────┐ │ (bila ada)
│ │ Ujian penuh · sisa 54:12   [Lanjutkan]         │ │
│ └────────────────────────────────────────────────┘ │
│ Mode:  (•) Ujian penuh 110 soal · 100 menit         │
│        ( ) Mini-test 22 soal · 20 menit             │
│        ( ) Diagnostik ±50 soal · 45 menit           │
│ Kategori formasi: [Umum ▾]                          │
│ Profil: SKD TA 2024  [Ganti profil]                 │
│ ┌ Kapasitas bank ────────────────────────────────┐ │
│ │ ✓ Siap untuk 5 simulasi penuh tanpa soal       │ │
│ │   berulang. [Detail]                            │ │
│ └────────────────────────────────────────────────┘ │
│ ⓘ Mini-test dan diagnostik adalah rancangan latihan │
│ [ Mulai ]                                           │
│ Riwayat · Hasil terakhir 401/550                    │
└─────────────────────────────────────────────────────┘
```

- Kapasitas bank dari `computeBankCapacity` (SPEC-CAT SC-05/SC-06); bila 0, tombol Mulai nonaktif dengan penjelasan sel kurang.
- Angka mode (110/100 menit, 22/20, 50/45) **diambil dari profil**, bukan teks tetap.
- Sebelum `ujian_penuh`: lembar "Sebelum mulai" (membaca aturan: timer, tidak ada pembahasan, tidak ada jeda, autosubmit) dengan tombol "Mulai sekarang".

**Riwayat** (`#/simulasi/riwayat`): daftar sesi (SPEC-CAT §9.4).

### 6.7 Layar ujian dan hasil — lihat §7.

### 6.8 SKB IT — `#/skb` (F-06)

Tab: **CAT SKB**, **Praktik**, **Wawancara**, **Profil**.
- **CAT SKB:** lobi seperti §6.6 dengan profil SKB; label "Format SKB ditentukan instansi; angka ini hanya latihan".
- **Praktik:** daftar 10 lab (6 mini-lab, 4 mini-case) dengan estimasi waktu; halaman lab: skenario, langkah, hasil yang diharapkan, **pernyataan keselamatan** terlihat (R-12), rubrik swa-nilai (slider/radio per kriteria), contoh jawaban tersembunyi sampai "Lihat contoh jawaban", simpan skor.
- **Wawancara:** paket pertanyaan teknis dan perilaku (Bab 10 §10.3D) dengan catatan jawaban pribadi.
- **Profil:** daftar profil SKB (contoh historis, placeholder, kustom) dengan editor komponen dan bobot (validasi: jumlah bobot = 100%).

### 6.9 Kalkulator — `#/hitung` (F-07)

Tiga tab: **Skor SKD**, **Kuota & peringkat SKB**, **Nilai akhir**.

- **Skor SKD:** `NumberField` TWK benar, TIU benar, skor TKP (atau skor langsung); tombol "Isi dari simulasi terakhir"; keluaran: skor per subtes, total, dan tabel **semua kategori** (✓/× per pemeriksaan) dengan peringatan kategori khusus (SPEC-CAT SC-15) dan badge tahun profil.
- **Kuota & peringkat:** kebutuhan → batas peserta; tabel peserta hipotetis (ditambah/dihapus) dengan hasil peringkat dan penanda "seri pada batas peringkat".
- **Nilai akhir:** skor SKD, komponen SKB, profil SKB; rumus dan langkah hitung ditampilkan; pembanding dua peserta untuk tie-break.
- Semua hasil memuat `LabelChip` tahun berlaku dan lencana keyakinan profil.

### 6.10 Formasi — `#/formasi` (F-08)

- **Daftar:** kartu formasi (instansi, jabatan, jenjang, status verifikasi: "Terverifikasi", "Belum terverifikasi", "Contoh historis"), tombol "Tambah formasi", "Bandingkan (2–4)".
- **Formulir/Detail:** field Bab 1 §1.7.E dalam kelompok (Identitas, Syarat, Penempatan, Seleksi, Sumber); nilai kosong menampilkan "tidak disebutkan dalam sumber yang diinput" (R-10); pemeriksa kecocokan prodi (input prodi ijazah → "cocok persis / perlu cek manual / tidak ditemukan" + pesan verifikasi resmi); tautan pengumuman.
- **Perbandingan:** `ResponsiveTable` dengan kolom pertama lengket, 2–4 formasi; baris worksheet dengan bobot yang dapat diatur dan skor pribadi berlabel "alat bantu pribadi, bukan peluang".

### 6.11 Progres — `#/analitik`, `#/rencana` (F-09…F-14)

- **Dasbor:** kartu menurut SPEC-ANALYTICS §2.8; setiap kartu dengan "Lihat tabel" untuk grafik; keadaan kosong menawarkan diagnostik.
- **Penaksir:** kartu dengan kategori (ikon + teks), selisih terhadap ambang, rentang skor, pembatas, dan **teks batasan tetap** (SPEC-ANALYTICS §4.5); tombol "Sembunyikan penaksir".
- **Pelatih waktu:** tabel rasio per subtes/topik dengan label (cepat/sesuai/agak lambat/lambat), 5 penyedot waktu, saran strategi, pos kecepatan.
- **Evaluasi mingguan:** formulir templat Bab 11 §11.8 (baris indikator; kolom: minggu ini, minggu lalu, tindakan); sel otomatis terisi dan terkunci, sel manual dapat diedit.
- **Rencana:** pilih template 7/14/21/30 atau adaptif (R3); tampilan per hari dengan tugas ber-checkbox yang menautkan ke fitur; tombol "Susun ulang"; penjelasan per hari; mode crash course diberi penanda; **bila tanggal tes kosong**, label "tanpa tenggat" dan tidak ada saran berbasis tanggal.
- **Pomodoro:** komponen kecil yang dapat diakses dari Rencana/Beranda (fase, sisa waktu, mulai/jeda/selesai); streak ditampilkan netral.

### 6.12 Ulangan dan kartu — `#/ulangan`, `#/kartu` (F-12, F-15)

- **Ulangan hari ini:** hitung butir jatuh tempo (dibatasi kuota), tombol "Mulai ulangan"; sesi menampilkan satu butir per layar; untuk soal: jawab lalu lihat pembahasan; untuk kartu: tampilkan depan → "Tampilkan jawaban" → empat tombol Lagi/Sulit/Baik/Mudah (dengan teks interval perkiraan: "Lagi: besok", dst.).
- **Bank Kesalahan:** daftar dengan alasan (salah/ragu/lambat/kosong), jumlah kesalahan, topik, catatan pribadi, filter; tombol "Latih yang ini".
- **Flashcard:** pilih topik/semua; pencarian; kartu dapat diberi bookmark.

### 6.13 Cari, Tersimpan, Catatan — `#/cari`, `#/tersimpan`, `#/catatan` (F-16)

- **Cari:** kolom pencarian di atas; hasil dikelompokkan per modul; cuplikan dengan sorotan; keadaan memuat indeks ("Menyiapkan pencarian…") dan kosong ("Tidak ada hasil untuk …").
- **Tersimpan:** tab Topik/Soal/Kartu/Glosarium.
- **Catatan:** daftar catatan per topik; editor teks dengan format dasar aman; ekspor ikut cadangan.

### 6.14 Info Terkini dan Hal yang Belum Pasti — `#/info`, `#/belum-pasti` (F-18, F-19)

- **Info Terkini:** daftar entri (seed dan buatan pengguna) dengan status (Resmi terverifikasi / Belum terverifikasi), tanggal, tautan; tombol "Tambah entri"; **Editor Profil Ujian** di tab terpisah: formulir terkelompok (Format, Skor, Ambang per kategori dengan opsi "tidak dicantumkan", Bobot, Mode latihan), validasi inline (V-27), "Duplikasi profil", "Kembalikan ke baseline" (F18-AC3/AC4).
- **Hal yang Belum Pasti:** dua tab: **Belum pasti** (daftar per modul dengan tautan ke topik) dan **Perlu kamu verifikasi** (checklist interaktif, tersimpan); filter menurut lencana ⚠️/❌ dan kebutuhan (administrasi, format ujian, SKB, regulasi TI) (F19-AC3).

### 6.15 Glosarium, FAQ, Laporan — `#/glosarium`, `#/faq`, `#/laporan` (F-20, F-21)

Daftar abjad dengan pencarian cepat; entri glosarium memiliki lencana dan tautan topik; FAQ sebagai akordeon. **Laporan Saya:** daftar laporan dengan alasan, status (baru/diekspor), tombol "Ekspor laporan (JSON)".

### 6.16 Pengaturan, Cadangan, Tentang — `#/pengaturan`, `#/cadangan`, `#/tentang` (F-22…F-24)

- **Pengaturan:** kelompok: Tampilan (tema, ukuran huruf, kurangi animasi), Belajar (ambang kuis penguasaan, pembahasan langsung default, timer pada latihan, kategori default, profil default), Pencarian (sertakan teks soal), Privasi/data (tampilkan penaksir, kecualikan soal dilaporkan), Pemasangan (cara memasang di Android/iOS/desktop), Pomodoro/streak/ulangan (kuota), Reset data (konfirmasi ganda dengan tawaran ekspor).
- **Cadangan:** kartu **Ekspor** (tombol, tanggal ekspor terakhir, pengingat), kartu **Impor** (pilih berkas → pratinjau → Gabungkan/Ganti semua), kartu **Penyimpanan** (status persisten, perkiraan pemakaian, peringatan kuota, penjelasan awam tentang risiko penghapusan oleh peramban dan perbedaan perangkat).
- **Tentang:** versi aplikasi, `content_version`, versi skema, status sinkron konten, tombol "Periksa pembaruan", "Pulihkan aplikasi (hapus cache aplikasi)" (AR-01), log diagnostik (lihat, salin), sumber dan lisensi dependensi, disclaimer lengkap.

---

## 7. Layar ujian dan hasil (F-05, F-06)

### 7.1 Layar ujian — `compact` (360 px)

```
┌─────────────────────────────────────────┐
│ ⏱ 54:12      Soal 23/110      [☰ Nomor] │  <- bilah ujian (lengket); ☰ membuka lembar navigasi
│ ● Tersimpan                             │
├─────────────────────────────────────────┤
│ TIU                                     │
│ Soal teks … (stem_html / FigureImage)   │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ○ A  opsi 1                         │ │  <- OptionButton (radiogroup)
│ │ ◉ B  opsi 2 (terpilih)              │ │
│ │ ○ C  opsi 3                         │ │
│ │ ○ D  opsi 4                         │ │
│ │ ○ E  opsi 5                         │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ [⚑ Ragu-ragu]  [‹ Sebelumnya] [Berikutnya ›]│  <- bilah aksi bawah (lengket)
│                    [ Selesai ]          │
└─────────────────────────────────────────┘
```

**Lembar navigasi nomor** (`BottomSheet` dari ☰): `NavGrid` dikelompokkan per subtes ("TWK 1–30", "TIU 31–65", "TKP 66–110"; mengikuti profil) dengan ≥ 6 kolom pada 360 px; legenda di atas; tombol "Selesai" di dasar. Tidak ada navigasi dengan geser antar soal (SPEC-CAT §8.6).

**`expanded`:** dua kolom: soal (kiri, ± 65%) dan panel kanan tetap (timer, `NavGrid` penuh, legenda, tombol Selesai); bilah aksi di bawah soal.

### 7.2 Komponen layar ujian

| Elemen | Spesifikasi |
|---|---|
| Timer | `TimerDisplay`: `mm:ss`/`h:mm:ss`; normal; ≤ 10 menit: ikon jam + teks "10 menit tersisa" dengan latar `--warning-bg`; ≤ 5 menit: `--danger-bg` + teks "5 menit tersisa"; tanpa animasi berkedip; soft-lewat (diagnostik): "Waktu panduan habis" |
| Penyimpan | Teks kecil "Tersimpan ✓" / "Menyimpan…" / "Gagal menyimpan, mencoba lagi…" (SPEC-CAT §4.3) |
| `OptionButton` | Huruf A–E dari **posisi tampil** (bukan `option_id`); area klik seluruh kartu; batas `--border-strong`; terpilih: batas 2 px `--primary`, latar `--primary-soft`, **titik radio terisi** (bukan hanya warna); fokus: cincin 3 px; tinggi ≥ 48 px; teks panjang membungkus |
| Tombol Ragu-ragu | Toggle dengan `aria-pressed`; ikon bendera; teks "Ragu-ragu" / "Batal ragu-ragu" |
| `NavGrid` sel | 44 × 44 px; **kosong**: kotak berkontur `--border-strong`, angka; **terjawab**: kotak terisi `--primary` dengan ikon ✓ dan angka kontras `--on-primary`; **ragu**: kotak dengan bendera di sudut + batas kuning-tua (`--warning`) 2 px (bila juga terjawab: ✓ kecil ditambahkan); **aktif**: bingkai tebal 3 px + garis bawah; `aria-label` "Soal 12, terjawab, ragu-ragu" |
| Legenda | Ikon + teks untuk Kosong, Terjawab, Ragu-ragu, Aktif |
| Selesai | Membuka konfirmasi (SPEC-CAT §8.4) |

### 7.3 Dialog konfirmasi selesai

```
┌ Selesaikan ujian? ──────────────────────┐
│ Terjawab: 98   Ragu-ragu: 7   Kosong: 5 │
│ Sisa waktu 12:30                        │
│ Setelah dikonfirmasi, jawaban tidak     │
│ dapat diubah.                           │
│ Soal ragu/kosong: 14 · 31 · 66 · …      │  <- tautan nomor
│ [ Kembali ke soal ]   [ Selesaikan ]    │  <- fokus awal pada "Kembali ke soal"
└─────────────────────────────────────────┘
```

Esc tidak menutup (UX-14); tombol "Kembali ke soal" menutup.

### 7.4 Halaman hasil — `#/simulasi/hasil/:id`

```
┌ Hasil Simulasi · Ujian penuh ───────────┐
│ [SKD TA 2024 · baseline]  Kategori: Umum │
│ Total 401 / 550                          │
│ TWK 100/150 · TIU 120/175 · TKP 181/225  │  <- bar per subtes + angka
│ ┌ Status terhadap ambang (Umum) ────────┐│
│ │ TWK ≥ 65  ✓ 100                       ││
│ │ TIU ≥ 80  ✓ 120                       ││
│ │ TKP ≥ 166 ✓ 181                       ││
│ │ ⓘ Memenuhi ambang ≠ otomatis masuk    ││
│ │   SKB (maks. 3× kebutuhan jabatan)    ││
│ └───────────────────────────────────────┘│
│ Waktu terpakai 98:14 · rata-rata 53 s/soal│
│ Soal terlama: 14 · 88 · 31 · 9 · 52       │
│ [Tinjau pembahasan] [Bank Kesalahan]      │
│ [Buka kalkulator] [Simulasi lagi]         │
└───────────────────────────────────────────┘
```

Status memakai ikon ✓/× + teks. Untuk `special_warning` ditampilkan `Notice` peringatan (SC-15). Tinjauan: kartu soal dengan jawaban pengguna, kunci, pembahasan lengkap, per-opsi, TKP skor 1–5 berlabel "skor model latihan"; filter semua/salah/ragu/kosong; Bookmark dan Laporkan.

### 7.5 Mulai dan pemulihan

- **Mulai:** lembar "Sebelum mulai" → hitung mundur 3 detik **opsional** (dapat dilewati) → layar ujian; sesi ditulis ke DB sebelum layar tampil.
- **Pemulihan:** saat aplikasi dibuka dan ada sesi berjalan: dialog "Ada simulasi yang belum selesai. Lanjutkan?" (sisa waktu tampil); bila waktu sudah habis: "Waktu simulasi sudah habis. Jawabanmu dinilai otomatis. [Lihat hasil]".
- **Tab kedua:** layar hanya-baca dengan pesan SC-12.

---

## 8. Mode gelap, cetak, dan gerak

- **Gelap:** seluruh token §3.1; gambar figural tetap di atas petak putih berbingkai `--border-strong` (ADR-09); `color-scheme: dark` pada elemen formulir; tidak ada gambar yang memerlukan versi gelap.
- **Cetak** (F-17, R4): `@media print` — sembunyikan navigasi, header interaktif, tombol; latar putih, teks hitam; ukuran dasar 11 pt; tautan sumber ditulis URL lengkap; tabel dicegah terpotong (`break-inside: avoid`); judul halaman memuat tanggal cetak; berlaku untuk contekan rumus, ringkasan hafalan, checklist dokumen, checklist hari-H.
- **Gerak:** transisi 120–200 ms untuk membuka akordeon/lembar; tanpa efek paralaks; `prefers-reduced-motion` → tanpa transisi.

---

## 9. Responsivitas dan perilaku ponsel

- Tata letak satu kolom pada `compact`; lembar bawah untuk panel sekunder (navigasi nomor, filter, detail).
- Bilah bawah tetap; tidak menutupi konten (padding bawah = tinggi bilah + zona aman).
- Papan ketik virtual: bidang input yang difokuskan digulir ke tampilan; bilah aksi lengket tidak menutup input.
- Orientasi lanskap pada ponsel: layar ujian memakai dua kolom bila lebar ≥ 640 px.
- Tidak ada fitur yang bergantung pada hover; tooltip digantikan teks bantu atau lembar.
- Pemilih berkas impor dan unduhan ekspor bekerja pada peramban seluler (tombol, bukan tautan unduh sebaris).

---

## 10. Katalog teks antarmuka (wajib, `src/ui/strings.id.ts`)

Kunci stabil; teks Indonesia. Agen boleh menambah kunci; **tidak boleh mengubah makna** teks yang menyangkut label kejujuran (§10.1).

### 10.1 Label kejujuran dan peringatan

| Kunci | Teks |
|---|---|
| `badge.baseline` | `Baseline TA 2024 · bukan jaminan berlaku 2026/2027` |
| `label.rancangan_latihan` | `Rancangan latihan` |
| `label.skor_model_tkp` | `Skor model latihan` |
| `label.tahun_berlaku` | `Tahun berlaku {tahun}` |
| `label.alat_bantu` | `Alat bantu, bukan jaminan` |
| `label.null_formasi` | `tidak disebutkan dalam sumber yang diinput` |
| `notice.bukan_soal_asli` | `Soal di aplikasi ini adalah soal latihan orisinal, bukan soal ujian asli.` |
| `notice.verifikasi_resmi` | `Selalu verifikasi jadwal, formasi, dan ketentuan di sscasn.bkn.go.id dan pengumuman resmi instansi.` |
| `notice.status_cpns_2026` | `Per 6 November 2026, penelusuran kami belum menemukan pengumuman resmi yang cukup untuk menetapkan jadwal, kuota, passing grade, atau formasi CPNS umum 2026.` |
| `notice.ambang_bukan_skb` | `Memenuhi ambang batas belum berarti masuk SKB; peserta juga harus masuk peringkat (paling banyak 3 × kebutuhan jabatan).` |
| `notice.kategori_khusus` | `Baca definisi dan syarat kategori ini pada keputusan tahunan. Tanda "—" bukan izin mengabaikan ketentuan lain.` |
| `notice.skb_format` | `Format SKB ditentukan instansi pembuka formasi. Angka pada profil ini hanya pengaturan latihan.` |
| `notice.keselamatan_lab` | `Jangan menjalankan pemindaian jaringan, eksploitasi, atau uji penetrasi pada sistem instansi tanpa izin tertulis dan ruang lingkup resmi.` |
| `notice.penaksir` | `Perkiraan ini hanya berdasarkan simulasi latihanmu pada profil {profil}. Soal latihan bukan soal asli, tingkat kesulitannya tidak dikalibrasi terhadap ujian resmi, dan perkiraan ini tidak memperhitungkan persaingan atau peringkat SKB. Bukan jaminan.` |
| `notice.data_lokal` | `Progresmu tersimpan hanya di peramban perangkat ini. Ekspor cadangan secara berkala; ponsel dan laptop tidak tersinkron otomatis.` |

### 10.2 Konfirmasi dan sistem

| Kunci | Teks |
|---|---|
| `exam.confirm.title` | `Selesaikan ujian?` |
| `exam.confirm.body` | `Setelah dikonfirmasi, jawaban tidak dapat diubah.` |
| `exam.confirm.back` | `Kembali ke soal` |
| `exam.confirm.submit` | `Selesaikan` |
| `exam.expired` | `Waktu habis. Jawabanmu dikirim otomatis.` |
| `exam.resume.prompt` | `Ada simulasi yang belum selesai. Lanjutkan?` |
| `exam.resume.expired` | `Waktu simulasi sudah habis. Jawabanmu dinilai otomatis.` |
| `exam.readonly_other_tab` | `Sesi sedang terbuka di tab lain.` |
| `exam.save.ok` / `.saving` / `.failed` | `Tersimpan` / `Menyimpan…` / `Gagal menyimpan, mencoba lagi…` |
| `exam.timer.announce` | `Sisa waktu {menit} menit.` |
| `bank.capacity.ok` | `Bank siap untuk {n} simulasi penuh tanpa soal berulang.` |
| `bank.capacity.low` | `Bank hanya cukup untuk {n} simulasi penuh tanpa soal berulang.` |
| `bank.capacity.zero` | `Bank belum cukup untuk memulai simulasi ini: {rincian}.` |
| `sync.ready` | `Siap offline` |
| `sync.downloading` | `Mengunduh materi {persen}%` |
| `sync.update_available` | `Pembaruan siap. Terapkan setelah sesi ini?` |
| `sync.incompatible` | `Perbarui aplikasi untuk mendapatkan konten terbaru.` |
| `net.offline` | `Kamu sedang offline.` |
| `storage.warning` | `Penyimpanan hampir penuh. Ekspor cadangan.` |
| `empty.progress` | `Belum ada data. Mulai tes diagnostik untuk melihat peta kelemahanmu.` |
| `empty.search` | `Tidak ada hasil untuk "{kata}".` |
| `error.generic` | `Terjadi kesalahan. Datamu aman. Coba lagi atau ekspor cadangan.` |
| `calc.seri_batas` | `Seri pada batas peringkat. Aturan lanjutan tidak ada pada materi ini; periksa ketentuan resmi.` |
| `estimator.insufficient` | `Data belum cukup. Selesaikan minimal {n} simulasi penuh.` |
| `estimator.cat.berpeluang` | `Berpeluang` |
| `estimator.cat.mendekati` | `Mendekati` |
| `estimator.cat.belum_siap` | `Belum siap` |
| `status.met` / `.not_met` | `Memenuhi ambang` / `Belum memenuhi ambang` |

### 10.3 Lencana keyakinan

| Nilai | Ikon | Label tampil | `aria-label` |
|---|---|---|---|
| `verified` | lingkaran-centang | `Terverifikasi` | `Terverifikasi sumber resmi` |
| `uncertain` | segitiga-seru | `Perlu diverifikasi` | `Perlu diverifikasi, belum pasti` |
| `not_found` | lingkaran-silang | `Tidak ditemukan` | `Tidak ditemukan sumber resmi` |

---

## 11. Pola pembaruan dan penyimpanan di UI

1. **Pembaruan konten/aplikasi:** spanduk tipis di atas konten (bukan dialog) berbunyi `sync.update_available`; tombol "Terapkan"; **tidak muncul** selama sesi simulasi berjalan (muncul setelah sesi selesai).
2. **Penyimpanan hampir penuh:** `storage.warning` sebagai `Notice` di Beranda dan Cadangan.
3. **Pengingat ekspor:** `Notice` lembut di Beranda bila `last_export_at` lebih lama dari `export_reminder_days`; dapat ditutup 24 jam.
4. **Mode terdegradasi** (ARCHITECTURE §18): spanduk kuning permanen "Penyimpanan tidak tersedia — progres tidak akan tersimpan".

---

## 12. Asumsi dan pertanyaan terbuka (dokumen ini)

| ID | Asumsi | Dampak |
|---|---|---|
| UX-A1 | Sapaan "kamu" dipakai di seluruh antarmuka. | Teks |
| UX-A2 | Empat tab bawah + "Lainnya" (Beranda, Belajar, Uji, Progres, Lainnya) mengelompokkan seluruh rute ARCHITECTURE §7.2. | Navigasi |
| UX-A3 | Hitung mundur 3 detik sebelum ujian bersifat opsional. | Ujian |
| UX-A4 | Aplikasi tidak memakai ilustrasi/ikon bermerek; ikon sederhana SVG buatan sendiri. | Visual |
| UX-A5 | Warna merek tunggal (biru `--primary`); tidak ada tema warna lain. | Visual |

Tidak ada pertanyaan terbuka yang menghalangi pembangunan.

---

## 13. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari UX-SPEC |
|---|---|
| `TEST-PLAN.md` | Aturan UX-01…UX-20; audit axe pada tiap layar utama untuk tema terang dan gelap; uji target sentuh dan keyboard; uji kontras token |
| `ROADMAP.md` | Urutan komponen dasar → layar ujian → kurikulum → layar lain |
| `CONTENT-PIPELINE.md` | Label kejujuran pada konten (§10.1), alt gambar figural, lencana keyakinan |
| `CLAUDE.md` | Aturan teks tunggal (`strings.id.ts`), token warna wajib, larangan hanya-warna, target sentuh 44 px |

---

**Akhir UX-SPEC.md.** Dokumen berikutnya: `CONTENT-PIPELINE.md`.
