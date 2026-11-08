# TEST-PLAN — Rencana Pengujian dan Gerbang Kualitas

| Atribut | Nilai |
|---|---|
| Dokumen | `docs/TEST-PLAN.md` (8 dari 10 dokumen blueprint) |
| Versi | 1.0 |
| Tanggal | 7 November 2026 |
| Status | Draf untuk persetujuan pemilik produk |
| Bergantung pada | Seluruh dokumen sebelumnya; terutama `PRD.md` §8 (139 kriteria penerimaan), §9 (NFR), §10 (metrik) |
| Lokasi uji | `tests/{unit,component,e2e,fixtures}`, `scripts/**/*.test.ts` |

**Cara membaca.** §2–§7 mendefinisikan katalog uji (ID stabil). §8 adalah **matriks keterlacakan**: setiap kriteria penerimaan PRD dipetakan ke minimal satu uji. §9–§11 adalah gerbang CI, QA manual, dan daftar periksa rilis. Agen yang membangun fitur **wajib** menulis uji berID di sini bersamaan dengan fiturnya; fitur tanpa uji tidak dianggap selesai.

---

## 1. Strategi

### 1.1 Prinsip

| ID | Prinsip |
|---|---|
| TP-P1 | **Uji dulu untuk logika berisiko.** Skoring, timer, mesin keadaan CAT, kalkulator, SRS, penaksir, ekspor/impor ditulis dengan pengujian lebih dulu (ARCHITECTURE ADR-03). |
| TP-P2 | **Deterministik.** Tidak ada uji yang bergantung pada waktu nyata atau acak tak berbenih; jam dan RNG disuntikkan. |
| TP-P3 | **Fixture dari dokumen.** Vektor uji K-xx, S-xx, E-x, R-x diambil persis dari SPEC-CAT/SPEC-ANALYTICS dan disimpan sebagai fixture. |
| TP-P4 | **Uji negatif wajib.** Setiap aturan validasi V-xx dan CP-xx memiliki fixture yang harus ditolak. |
| TP-P5 | **Uji nyata atas risiko nyata.** Offline, pemulihan sesi, pembaruan konten, CSP, dan aksesibilitas diuji di peramban sungguhan (Playwright), bukan hanya jsdom. |
| TP-P6 | **Jangan menurunkan standar agar lulus.** Uji yang gagal diperbaiki pada penyebabnya; tidak boleh dilemahkan, dilewati, atau dihapus tanpa persetujuan (lihat CLAUDE.md). |

### 1.2 Piramida dan alat

| Tingkat | Alat | Jumlah kasar | Lingkungan |
|---|---|---|---|
| Unit (engine, data, skema, skrip) | Vitest; `fake-indexeddb` untuk repositori | ratusan | Node/jsdom |
| Komponen | Vitest + `@testing-library/preact` | puluhan | jsdom/happy-dom |
| E2E | Playwright (Chromium, Firefox, WebKit) + `@axe-core/playwright` | ±35 skenario | build produksi disajikan di bawah subpath |
| Konten/skrip | Vitest pada `scripts/` + fixture konten | puluhan | Node |
| Non-fungsional | Skrip dan Lighthouse (laporan) | belasan | Node/peramban |
| Manual | Daftar periksa §10 | — | Perangkat nyata |

### 1.3 Infrastruktur uji

- **Jam virtual:** unit memakai objek `clock` suntikan; E2E memakai `page.clock` (Playwright) untuk memajukan waktu ujian 100 menit tanpa menunggu.
- **RNG berbenih:** benih tetap pada fixture untuk reproduksibilitas.
- **Disajikan di subpath:** server statis untuk E2E menyajikan `dist/` di `/<nama-repo>/` untuk mengambil bug basis path dan SW (AR-03).
- **Bank mini:** `tests/fixtures/bank-mini/` (≈ 40 soal sintetis) untuk uji cepat; `tests/fixtures/bank-full/` (dibangkitkan skrip, ≈ 1.300 soal sintetis valid) untuk uji kapasitas; `tests/fixtures/bank-gap/` (sengaja kurang) untuk uji `bank:check` gagal.
- **Data sintetis saja:** tidak ada data pribadi di fixture (ARCHITECTURE §15.6).
- **Offline:** `context.setOffline(true)` setelah pemuatan pertama dan sinkronisasi konten selesai.
- **Jaringan terbatas:** E2E memblokir semua permintaan lintas-origin dan memastikan nol permintaan (NF-08).

---

## 2. Uji unit — engine dan data

Kolom "Sumber" menunjuk aturan atau vektor pada dokumen spesifikasi.

### 2.1 Skoring dan profil

| ID | Uji | Sumber |
|---|---|---|
| UT-SC-01 | Skor benar_salah: benar=5, salah=0, kosong=0 | SC §7.1 |
| UT-SC-02 | TKP: skor = skor opsi terpilih; kosong=0 | SC §7.1 |
| UT-SC-03 | Tidak ada skor negatif pada kombinasi apa pun (uji properti, 1.000 acak berbenih) | R-02 |
| UT-SC-04 | Vektor S-01…S-07 | SC §10.6 |
| UT-SC-05 | Penilaian idempoten: dua kali menilai sesi selesai tidak menulis ulang | SC-18 |
| UT-SC-06 | Skor memakai kunci pada revisi sesi (SC-13) | SC-13 |
| UT-SC-07 | `performance_ratio`: benar_salah 1/0; TKP skor/5; kosong 0 | SC §7.1 |
| UT-EP-01 | `validateExamProfile` menerima baseline `skd-ta2024` dan menolak profil melanggar V-27 | V-27 |
| UT-EP-02 | `evaluateCategory`: K-02…K-08 | SC §10.5 |
| UT-EP-03 | Ambang `null` tidak dievaluasi, kumulatif tetap dievaluasi (K-05, K-07) | SC §7.3 |
| UT-EP-04 | `checks` kosong ⇒ `ConfigError`, bukan "lulus" | SC-14 |
| UT-EP-05 | Hasil kategori hanya untuk `ujian_penuh` SKD | SC-16 |

### 2.2 Kalkulator

| ID | Uji | Sumber |
|---|---|---|
| UT-CAL-01 | K-01 … K-04 (hitungan benar, ambang batas tepat) | SC §10.5 |
| UT-CAL-02 | K-09 (kuota 4/5/10 → 12/15/30) | SC §10.5 |
| UT-CAL-03 | K-10 … K-12 (nilai akhir) | SC §10.5 |
| UT-CAL-04 | K-13 (pembulatan setengah-naik, aritmetika berskala) | SC-21 |
| UT-CAL-05 | K-14 (urutan tie-break TKP → TIU → TWK) | R-04 |
| UT-CAL-06 | K-15 (seri pada batas peringkat ditandai) | SC §10.3 |
| UT-CAL-07 | K-16 (komposit SKB) | SC §10.5 |
| UT-CAL-08 | Pemeringkatan menyaring peserta yang tidak memenuhi kategori | SC §10.3 |
| UT-CAL-09 | Validasi masukan: melebihi jumlah soal/skor maksimum ditolak | SC §10.2 |
| UT-CAL-10 | Tie-break nilai akhir: urutan kumulatif SKD, TKP, TIU, TWK, IPK, usia | R-05 |
| UT-CAL-11 | Properti: `final` monoton terhadap masing-masing komponen | — |

### 2.3 Mesin keadaan CAT

| ID | Uji | Sumber |
|---|---|---|
| UT-CAT-01 | `START` menghasilkan sesi dengan `deadline_at = started_at + durasi`, `current_index = 0` | SC §4.2 |
| UT-CAT-02 | `SELECT_OPTION` menyimpan jawaban, menaikkan `answer_changes` hanya saat berubah | SC §4.2, S-04 |
| UT-CAT-03 | `TOGGLE_DOUBT` tidak menghapus jawaban; `nav_status` diturunkan (ragu menimpa) | SC-19 |
| UT-CAT-04 | `CLEAR_ANSWER` ditolak bila `allow_clear_answer=false` pada simulasi; diizinkan pada latihan | SC §4.2 |
| UT-CAT-05 | `NAVIGATE` dibatasi 0..N−1; tidak melingkar | SC-08 |
| UT-CAT-06 | `CONFIRM_SUBMIT` → `selesai` dengan `finish_reason='manual'` | SC §4.2 |
| UT-CAT-07 | `EXPIRE` menutup dialog konfirmasi dan menilai | E-06 |
| UT-CAT-08 | `RESTORE` sebelum/sesudah tenggat (E-01, E-03) | SC §6.4 |
| UT-CAT-09 | Invarian: sesi `selesai` terminal; tidak menerima aksi mengubah jawaban | SC-08 |
| UT-CAT-10 | `ABANDON` ditolak pada `ujian_penuh`/`mini_test`/SKB | SC §4.2 |
| UT-CAT-11 | Hanya satu sesi simulasi berjalan | SC-11 |
| UT-CAT-12 | Reducer murni: aksi sama + keadaan sama ⇒ hasil sama; tidak ada IO | SC-07 |
| UT-CAT-13 | Efek `write` dihasilkan untuk setiap aksi pengubah | SC-09 |
| UT-CAT-14 | Akumulasi `time_spent_ms` hanya saat terlihat; pemulihan tidak mengkredit jeda | SC §4.4 |

### 2.4 Timer

| ID | Uji | Sumber |
|---|---|---|
| UT-TM-01 | `remainingMs` = `deadline − now`, di-clamp 0..durasi | SC §5.1 |
| UT-TM-02 | Tampilan `ceil(remaining/1000)`; `00:01` sebelum `00:00` | SC §5.1 |
| UT-TM-03 | Kedaluwarsa hanya bila `time_policy='hard'` | SC §5.2 |
| UT-TM-04 | Jam mundur: `remaining` ≤ durasi, log anomali | SC §5.4 |
| UT-TM-05 | Jam maju melewati tenggat → kedaluwarsa | SC §5.4 |
| UT-TM-06 | Tab latar belakang 30 menit, lalu kembali: sisa waktu benar | E-04 |
| UT-TM-07 | `soft`: tidak ada autosubmit, tanda "lewat waktu" | SC §5.2 |
| UT-TM-08 | `none`: tanpa timer | SC §5.2 |
| UT-TM-09 | Ambang pengumuman a11y {30,10,5,1} menit hanya yang < durasi | SC-10 |
| UT-TM-10 | Simulasi 100 menit dengan jam virtual: simpangan 0 ms terhadap formula | NFR-04 |

### 2.5 Seleksi soal dan kapasitas bank

| ID | Uji | Sumber |
|---|---|---|
| UT-RNG-01 | PRNG deterministik: benih sama ⇒ deret sama | SC-02 |
| UT-SEL-01 | Reproduksibilitas: benih + kolam + riwayat sama ⇒ daftar identik | SC-02 |
| UT-SEL-02 | Komposisi per subtes tepat `n_s`; tidak ada ganda; simpangan kesulitan ≤ 1 | SC-03 |
| UT-SEL-03 | Dua simulasi penuh berturutan tidak berbagi soal bila kolam cukup | SC-04 |
| UT-SEL-04 | Redistribusi saat sel kekurangan menghasilkan `REDISTRIBUTED` | SC §3.3 |
| UT-SEL-05 | `BANK_INSUFFICIENT` bila total kapasitas < `n_s`; sesi tidak dibuat | SC §3.3 |
| UT-SEL-06 | Pengecualian soal `uncertain` dan `usage≠bank` | SC-01 |
| UT-SEL-07 | Soal segar diprioritaskan terhadap `avoid_repeat_window_sessions` | SC §3.3 |
| UT-SEL-08 | Mini-test: jumlah per subtes sesuai profil | SC §3.4 |
| UT-SEL-09 | Diagnostik: 2 soal × 25 topik, pola kesulitan bergantian | SC §3.5 |
| UT-SEL-10 | SKB: pembobotan jabatan, `topic_filter` | SC §3.6 |
| UT-SEL-11 | Kuis penguasaan: tepat 5 soal `mastery` dari topik | SC §3.7 |
| UT-SEL-12 | Pengacakan opsi berbenih turunan; `fixed` mempertahankan urutan | SC §3.3 butir 10 |
| UT-SEL-13 | `pool` `exclude_reported_questions` menyaring soal dilaporkan | F05-AC13 |
| UT-CAP-01 | `computeBankCapacity`: bank-full ⇒ ≥ 5 simulasi penuh; bank-gap ⇒ < 3 dengan `limiting` benar | SC-05 |
| UT-CAP-02 | Deterministik (dua panggilan identik) | SC-05 |
| UT-CAP-03 | Distribusi kesulitan simulasi dan letak kunci dilaporkan | SC-05 |
| UT-CAP-04 | Kapasitas mini-test, diagnostik, dan CAT SKB dihitung | SC-05 |

### 2.6 Analitik, penaksir, SRS, rencana

| ID | Uji | Sumber |
|---|---|---|
| UT-AN-01 | Akurasi topik berbobot kekinian dengan prior; `n_eff` | AN §2.2 |
| UT-AN-02 | Atribusi layak: `key_revision` lebih lama dikecualikan; soal retired dikecualikan | AN-01 |
| UT-AN-03 | Peringkat kelemahan; topik tanpa data tidak diperingkat | AN-02, AN-03 |
| UT-AN-04 | Kepentingan topik (equal_per_topic): TWK 3/110, TKP 11,25/110 (diskalakan skd_weight) | AN §2.5 |
| UT-AN-05 | Tren: hanya simulasi penuh dengan profil sama; kemiringan | AN §2.7 |
| UT-AN-06 | Pembagian dengan nol ⇒ "data belum cukup", bukan `NaN` | AN-E9 |
| UT-ES-01 | E-1 … E-6 dalam toleransi 0,005 | AN §4.6 |
| UT-ES-02 | n < 3 ⇒ `data_belum_cukup` | AN-06 |
| UT-ES-03 | Lantai simpangan (`SIGMA_FLOOR_RATIO`) aktif saat variansi nol | AN §4.2 |
| UT-ES-04 | `erf` Abramowitz–Stegun akurat ≤ 1,5·10⁻⁷ pada 50 titik | AN §4.3 |
| UT-ES-05 | UI tidak menerima `P_all` numerik untuk ditampilkan (kontrak keluaran) | AN-07 |
| UT-TC-01 | Target waktu baseline: TWK 42,76; TIU 69,49; TKP 50,78 detik | AN §5.2 |
| UT-TC-02 | Klasifikasi rasio (batas 0,75/1,15/1,5) | AN §5.3 |
| UT-TC-03 | Penyedot waktu dan deteksi gegabah | AN §5.3 |
| UT-TC-04 | Pos kecepatan 25/50/75% | AN §5.5 |
| UT-SRS-01 | R-1 … R-5 persis | AN §6.6 |
| UT-SRS-02 | Pemetaan hasil jawaban → `g` | AN §6.3 |
| UT-SRS-03 | Kuota baru/ulangan dan urutan antrean | AN §6.4 |
| UT-SRS-04 | `due_date` stabil terhadap perubahan zona waktu | AN-09 |
| UT-SRS-05 | Aturan masuk/keluar Bank Kesalahan | AN-04, AN-05 |
| UT-PL-01 | `suggestTemplate`: batas D=28/27/20/19/12/11/7/6 | AN §8.1 |
| UT-PL-02 | Instansiasi template ke tanggal; hari libur terpetakan | AN §8.1 |
| UT-PL-03 | Rencana adaptif deterministik | AN-11 |
| UT-PL-04 | Tidak ada tugas "belajar topik baru" pada T−2 dan T−1 | AN §8.2 |
| UT-PL-05 | Simulasi penuh tiap 7 hari dan di T−3; tinjau di hari berikutnya | AN §8.2 |
| UT-PL-06 | Susun ulang: tugas terlewat dialokasikan ulang + `adaptation_log` | AN §8.3 |
| UT-PL-07 | Tanpa `test_date`: rencana bergulir 7 hari, tanpa saran template | AN §8.5 |
| UT-PL-08 | `test_date` di masa lalu diperlakukan tanpa tanggal | AN-E7 |
| UT-ST-01 | Hari aktif (15 menit/10 soal/simulasi/topik dikuasai) | AN-10 |
| UT-ST-02 | Streak berakhir kemarin tetap hidup; hari libur tidak memutus | AN §7.2 |
| UT-PM-01 | Pomodoro berbasis tenggat; bertahan muat ulang; pencatatan menit/siklus | AN §7.3 |
| UT-FM-01 | Pencocokan prodi: cocok persis / perlu cek manual / tidak ditemukan; normalisasi huruf besar dan diakritik | PRD F08-AC4 |
| UT-FM-02 | Skor worksheet tertimbang | PRD F08-AC3 |

### 2.7 Data, skema, konten-loader, pencarian

| ID | Uji | Sumber |
|---|---|---|
| UT-SCH-01 | Seluruh contoh JSON DATA-SCHEMA valid terhadap skema Valibot | DATA-SCHEMA |
| UT-SCH-02 | Setiap V-xx memiliki fixture negatif yang ditolak | §9 DATA-SCHEMA |
| UT-DB-01 | Penulisan sesi atomik; kegagalan tidak meninggalkan setengah data | ARCH §8.3 |
| UT-DB-02 | Transaksi penilaian multi-store: gagal ⇒ semua batal, sesi tetap `berjalan` | ARCH §8.3 |
| UT-DB-03 | Repositori memvalidasi data pada batas baca/tulis | ARCH §8.1 |
| UT-DB-04 | Kunci Web Locks: tab kedua hanya-baca; fallback kunci IndexedDB | SC-12 |
| UT-MG-01 | Setiap migrasi berjalan pada fixture keadaan lama tanpa kehilangan data | NFR-14 |
| UT-EX-01 | Ekspor → hapus → impor menghasilkan keadaan identik | F22-AC6 |
| UT-EX-02 | Impor menolak berkas tidak valid tanpa mengubah data | F22-AC2 |
| UT-EX-03 | Aturan gabung per store (DATA-SCHEMA §7) | DATA-SCHEMA §7 |
| UT-EX-04 | Sesi `berjalan` dari berkas menjadi `dibatalkan` pada gabung | DATA-SCHEMA §7 |
| UT-EX-05 | `export_version` lebih tinggi ditolak dengan pesan perbarui aplikasi | V-43 |
| UT-EX-06 | Berkas ekspor tidak memuat konten kursus | F22-AC5 |
| UT-EX-07 | Validator impor V-41/V-42 | DATA-SCHEMA §9 |
| UT-CL-01 | `ContentSync`: unduh semua berkas, verifikasi sha256, status siap | ARCH §10 |
| UT-CL-02 | Berkas dengan sha256 salah ditolak | ARCH §10.1 |
| UT-CL-03 | Pembaruan atomik: kegagalan di tengah ⇒ versi lama tetap aktif | ARCH §10.4 |
| UT-CL-04 | Gerbang kompatibilitas: `min_app_version` lebih tinggi ⇒ `incompatible` | ARCH §10.6 |
| UT-SRCH-01 | Normalisasi huruf besar/kecil dan diakritik; awalan; fuzzy ringan | F16-AC2 |
| UT-SRCH-02 | Pengindeksan build menghasilkan indeks dapat dimuat ulang; hasil dikelompokkan per modul | F16-AC1 |
| UT-I18N-01 | Semua kunci `strings.id.ts` dari UX §10 ada dan tidak kosong; tidak ada teks UI tertulis keras di komponen (lint) | NFR-09 |
| UT-CFG-01 | Tidak ada angka ujian tertulis keras di kode (lint/grep terhadap 110, 100, 166, 311, 286 di `src/` di luar konfigurasi dan uji) | R-01, P-2 |

---

## 3. Uji komponen

| ID | Uji |
|---|---|
| CT-01 | `ConfidenceBadge`: tiga nilai, ikon berbeda, `aria-label` benar (UX-11) |
| CT-02 | `NavGrid`: status kosong/terjawab/ragu/aktif dengan ikon dan `aria-label`; tidak hanya warna (SC §8.1, UX-12) |
| CT-03 | `OptionButton`: terpilih bertitik radio; benar/salah dengan ikon+teks; keyboard (panah/spasi) |
| CT-04 | `TimerDisplay`: tanpa `aria-live` per detik; wilayah pengumuman terpisah mengumumkan pada ambang (SC-10) |
| CT-05 | `ConfirmDialog`: fokus awal pada "Kembali ke soal"; Esc tidak menutup konfirmasi ujian; fokus kembali ke pemicu |
| CT-06 | `ResponsiveTable`: kontainer `tabindex=0`, `caption`, kolom pertama lengket |
| CT-07 | `ContentHtml`: menyisipkan HTML tersanitasi; satu-satunya `innerHTML` (lint) |
| CT-08 | Formulir: label terhubung, galat terhubung `aria-describedby`, ringkasan galat |
| CT-09 | `LineChart`/`BarChart`: penanda bentuk berbeda per seri; tersedia "Lihat sebagai tabel" |
| CT-10 | `ChecklistItem`: centang tersimpan; item pengguna dapat ditambah/disembunyikan |
| CT-11 | `Tabs`/`Accordion`: navigasi keyboard dan atribut ARIA |
| CT-12 | `QuestionCard` mode ujian tidak merender kunci/pembahasan di DOM (tidak sekadar disembunyikan) — mencegah kebocoran kunci |
| CT-13 | `FigureImage`: `alt` dari data; dapat diperbesar dengan fokus terkunci |
| CT-14 | `ProfileBadge`: menampilkan teks baseline; tidak dapat disembunyikan pada layar yang mensyaratkan (UX §2.1) |
| CT-15 | `LabelChip`: "Skor model latihan" tampil pada pembahasan TKP; "Rancangan latihan" pada mini-test/diagnostik |

---

## 4. Uji E2E (Playwright)

Semua uji E2E dijalankan pada build produksi di bawah subpath, dengan CSP aktif; konsol dipantau: **pelanggaran CSP atau galat tak tertangani menggagalkan uji**.

| ID | Skenario | Cakupan |
|---|---|---|
| E2E-01 | Pembukaan pertama: onboarding lima layar (lengkapi dan lewati); disclaimer; jabatan; tanggal kosong ⇒ mode tanpa tenggat; kategori; pilih diagnostik/kurikulum | F-01 |
| E2E-02 | Kurikulum: modul → topik; komponen 1–6,8,9; SPEC tidak tampil; lencana; posisi baca pulih; kuis penguasaan lulus (4/5), gagal (3/5), lewati; gerbang lunak | F-02 |
| E2E-03 | Latihan: per topik/subtes/campuran; filter; pembahasan instan; tanpa soal berulang; waktu dicatat; ringkasan; figural dapat diperbesar | F-04 |
| E2E-04 | **Simulasi penuh SKD** dari lobi → ujian → konfirmasi → hasil; skor/ambang benar terhadap jawaban terskrip; tidak ada pembahasan selama ujian | F-05 |
| E2E-05 | Muat ulang di tengah ujian ⇒ sesi pulih utuh; sisa waktu benar | F05-AC7 |
| E2E-06 | Tutup tab lalu buka (a) sebelum tenggat, (b) sesudah tenggat ⇒ dinilai otomatis | F05-AC7 |
| E2E-07 | Autosubmit saat dialog konfirmasi terbuka (jam virtual) | F05-AC6 |
| E2E-08 | Dua tab: tab kedua hanya-baca | SC-12 |
| E2E-09 | Ujian penuh hanya dengan keyboard (pintasan a–e, panah, r, g, t, ?) | F05-AC12 |
| E2E-10 | **Offline:** muat pertama → tunggu "Siap offline" → mode pesawat → materi, latihan, simulasi, kalkulator, panduan berfungsi | F-24, M-16 |
| E2E-11 | Pembaruan konten: sajikan v1 lalu v2; unduh sebagian lalu putus ⇒ v1 tetap; lengkap ⇒ tawaran terapkan; terapkan ⇒ v2 aktif; data pengguna utuh | F24-AC3 |
| E2E-12 | Pembaruan aplikasi ditunda saat sesi berjalan dan ditawarkan setelah selesai | ARCH §10.5 |
| E2E-13 | Ekspor → reset → impor ⇒ keadaan identik; pengingat ekspor; status penyimpanan | F-22 |
| E2E-14 | Kalkulator: input fixture K-xx pada UI menghasilkan keluaran yang sama; peringatan kategori khusus | F-07 |
| E2E-15 | Editor Profil Ujian: duplikasi baseline, ubah jumlah soal, validasi inline; sesi lama tetap memakai snapshot; "Kembalikan ke baseline" | F-18 |
| E2E-16 | SKB IT: simulasi CAT SKB (profil placeholder), lab dengan pernyataan keselamatan dan rubrik, nilai akhir | F-06 |
| E2E-17 | Formasi: tambah/ubah/hapus; `null` tampil "tidak disebutkan…"; pemeriksa prodi; perbandingan 2–4; seed historis dapat dihapus | F-08 |
| E2E-18 | Dasbor setelah beberapa simulasi: progres, tren, topik terlemah, pelatih waktu, penaksir (E-1…E-5 lewat data seed) dengan teks batasan | F-09…F-11 |
| E2E-19 | Rencana: template 7/14/21/30; centang; susun ulang; adaptif; tanpa tanggal | F-13, F-14 |
| E2E-20 | Ulangan harian, Bank Kesalahan, flashcard (empat tombol), kuota | F-12, F-15 |
| E2E-21 | Pencarian offline, bookmark, catatan, glosarium/FAQ | F-16, F-21 |
| E2E-22 | Info Terkini seed; badge profil; halaman Hal yang Belum Pasti (agregasi, filter, checklist tersimpan); tautan balik dari lencana | F-18, F-19 |
| E2E-23 | Laporkan jawaban keliru → Laporan Saya → ekspor; opsi kecualikan soal dilaporkan | F-20 |
| E2E-24 | Pengaturan: tema, ukuran huruf (200% tanpa rusak), kurangi animasi, reset dengan konfirmasi ganda, sembunyikan penaksir | F-23 |
| E2E-25 | PWA di subpath: manifest, SW, instal; **nol permintaan lintas-origin**; CSP tanpa pelanggaran; tautan eksternal `rel` benar | NFR-02, NFR-10 |
| E2E-26 | **Audit axe** semua layar utama pada tema terang dan gelap (0 pelanggaran kritis/serius) | NFR-08, M-15 |
| E2E-27 | Viewport 360 px: tidak ada gulir horizontal pada badan; tabel menggulir di kontainernya | NFR-07, UX-06 |
| E2E-28 | IndexedDB diblokir/gagal: spanduk mode terdegradasi; simulasi diperingatkan | ARCH §18 |
| E2E-29 | Bank tidak cukup (fixture bank-gap): tombol Mulai nonaktif dengan rincian; kapasitas tampil benar | SC-06 |
| E2E-30 | (R4) Cetak dan sandbox SQL/logika | F-17, F-25 |
| E2E-31 | Panduan: linimasa, checklist dokumen/hari-H tersimpan dan dapat diubah, anti-penipuan, toolkit hari-H, setelah lulus | F-03 |
| E2E-32 | Pemulihan setelah penulisan gagal: indikator, percobaan ulang, tidak ada jawaban hilang | SC E-07 |
| E2E-33 | Kuis penguasaan dan latihan tidak menampilkan kunci di DOM sebelum menjawab | CT-12 |

---

## 5. Uji konten dan skrip

| ID | Uji | Sumber |
|---|---|---|
| CS-01 | Fixture negatif: tiap V-01…V-34 ditolak dengan kode yang tepat | DATA-SCHEMA §9 |
| CS-02 | Soal numerik: penyelesai menghitung ulang; kunci salah ditolak; dua opsi bernilai sama ditolak | CP-15, V-10 |
| CS-03 | Penyelesai: uji unit per `solver_id` dengan kasus tabulasi | CP-15 |
| CS-04 | Generator figural deterministik (seed sama ⇒ SVG sama); validator menolak soal dengan dua opsi benar | CP-16 |
| CS-05 | Sanitasi SVG dan HTML: `<script>`, `on*`, `javascript:` dihapus/ditolak | V-32, NFR-10 |
| CS-06 | `blind:export` tidak memuat kunci/skor/penjelasan/verifikasi; `blind:import` menilai `cocok`/`tidak_cocok` (TKP: Spearman ≥ 0,7) | §7.2 |
| CS-07 | `bank:check` pada bank-full ⇒ kode 0 (r1 dan full); pada bank-gap ⇒ kode 1 dengan `gaps.json` memuat sel pembatas yang benar | CP §8 |
| CS-08 | `bank:check` kesegaran: butir `regulation_dependent` dengan `last_verified` lebih dari 180 hari ⇒ peringatan; dengan `--strict-freshness` ⇒ gagal | C-12 |
| CS-09 | `bank:check` rekaman cek ulang: tidak ada/lebih lama dari batas ⇒ gagal/peringatan sesuai tabel; `ada_perubahan` belum tertangani ⇒ gagal; `tidak_dapat_diperiksa` ⇒ peringatan | C-13 |
| CS-10 | `bank:check` distribusi letak kunci: kolam bias ⇒ peringatan (shuffle) / gagal (fixed) | C-06 |
| CS-11 | `bank:check` menolak soal `uncertain` dalam kolam eligible | C-09 |
| CS-12 | Ekstraksi ketidakpastian: bagian "Hal yang Belum Pasti" dan lencana ⚠️/❌ menjadi `UncertaintyItem` dengan `needs` benar dan jangkar | F19-AC5 |
| CS-13 | Build deterministik: masukan sama ⇒ hash dan `content_version` sama | CP-24 |
| CS-14 | Manifest: `sha256`/`bytes` sesuai berkas; `retired_ids` terisi | DATA-SCHEMA §4.14 |
| CS-15 | Tautan glosarium otomatis pada materi | F21-AC2 |
| CS-16 | Keterlacakan: semua `research_anchor` ada | V-34, NFR-13 |
| CS-17 | Katalog: 48 topik, 12 modul, tiap topik memiliki berkas | V-21, M-01 |
| CS-18 | Template rencana: panjang hari sesuai; tautan valid | V-30 |
| CS-19 | Lab: `safety_notice` untuk lab keamanan; rubrik ≥ 2 kriteria | V-31 |
| CS-20 | `content:status` menghasilkan `PROGRESS.md` konsisten dengan `bank:check` | §13.2 |
| CS-21 | Kuota per topik dan distribusi kesulitan ±10 poin | V-22 |
| CS-22 | Duplikat/hampir duplikat terdeteksi (stem identik; n-gram ≥ 0,85) | V-18 |
| CS-23 | Regulasi: soal tanpa `regulation_year`/sumber ditolak | V-14 |
| CS-24 | Soal TKP: 5 opsi, skor permutasi 1–5 | V-08, C-07 |
| CS-25 | `eligible_for_exam` diturunkan benar | V-29 |

---

## 6. Uji non-fungsional

| ID | Uji | Ambang |
|---|---|---|
| NF-01 | Drift timer: (a) simulasi 100 menit pada jam virtual; (b) uji waktu nyata 5 menit dengan tab di latar belakang 60 detik | Simpangan ≤ 1 s / 100 menit (NFR-04, M-13) |
| NF-02 | Performa: Lighthouse (ponsel emulasi) laporan; interaksi jawab/pindah soal ≤ 100 ms; pencarian ≤ 300 ms pada korpus penuh | NFR-05, F16-AC2 (laporan; gerbang untuk interaksi dan pencarian) |
| NF-03 | Anggaran ukuran (`size`): JS awal ≤ 90 KB gz; total JS ≤ 300 KB gz; CSS ≤ 30 KB gz; berkas konten ≤ 250 KB gz; konten ≤ 8 MB; `dist` ≤ 12 MB | ARCH §14 |
| NF-04 | Soak: simulasi penuh dengan 110 butir, navigasi acak 10.000 aksi; tidak ada kebocoran memori berarti, tidak ada galat | — |
| NF-05 | Kuota penyimpanan: mensimulasikan hampir penuh ⇒ peringatan; penulisan gagal ditangani | F22-AC4 |
| NF-06 | Kontras token: skrip menghitung rasio dari `tokens.css` dan membandingkan dengan tabel UX §3.1 (teks ≥ 4,5; komponen ≥ 3) | UX-01, UX-02 |
| NF-07 | Dependensi: hanya yang disetujui (ARCH §3.4); lisensi diperiksa; `npm audit` laporan | NFR-12 |
| NF-08 | Nol permintaan jaringan lintas-origin saat runtime (rute diblokir pada E2E) | NFR-02 |
| NF-09 | Target sentuh ≥ 44 px pada kontrol interaktif (skrip ukur DOM pada layar utama) | UX-04 |
| NF-10 | Cincin fokus terlihat pada semua kontrol interaktif (uji gambar/gaya terhitung) | UX-05 |
| NF-11 | Kompatibilitas peramban: alur inti pada Chromium, Firefox, WebKit | NFR-07 |
| NF-12 | Lint arsitektur: aturan lapisan (ARCH §4.3) dan larangan `innerHTML` di luar `ContentHtml` | ARCH §4.3 |

---

## 7. Cakupan aturan spesifikasi

| Dokumen | Aturan → uji |
|---|---|
| SPEC-CAT | SC-01→UT-SEL-06; SC-02→UT-RNG-01, UT-SEL-01; SC-03→UT-SEL-02; SC-04→UT-SEL-03; SC-05→UT-CAP-01…04; SC-06→E2E-29; SC-07→UT-CAT-12; SC-08→UT-CAT-05, 09; SC-09→UT-CAT-13, E2E-32; SC-10→UT-TM-09, CT-04; SC-11→UT-CAT-11; SC-12→UT-DB-04, E2E-08; SC-13→UT-SC-06; SC-14→UT-EP-04; SC-15→E2E-04, 14; SC-16→UT-EP-05; SC-17→UT-SC-04; SC-18→UT-SC-05; SC-19→UT-CAT-03, CT-02; SC-20→E2E-04, CT-12, E2E-33; SC-21→UT-CAL-04; E-01…E-15→E2E-05/06/07/08/28/32, UT-TM-04…06, UT-CAT-08 |
| SPEC-ANALYTICS | AN-01→UT-AN-02; AN-02/03→UT-AN-03; AN-04/05→UT-SRS-05; AN-06→UT-ES-02; AN-07→UT-ES-05, E2E-18; AN-08→UT-TC-01; AN-09→UT-SRS-04; AN-10→UT-ST-01; AN-11→UT-PL-03; AN-E1…E9→UT-AN-06, UT-PL-08, UT-SRS-04, UT-EX-03 |
| CONTENT-PIPELINE | CP-01…CP-26 → CS-01…CS-25 (CP-15→CS-02/03; CP-16→CS-04; CP-18→CS-25, CS-11; CP-19/20→CS-07; CP-21/22→CS-14, CS-13) |
| UX-SPEC | UX-01/02→NF-06; UX-04→NF-09; UX-05→NF-10; UX-06→E2E-27; UX-07…UX-20→E2E-26, CT-01…CT-15, MQ-05/06 |
| ARCHITECTURE | ADR-03→UT-*; ADR-06→E2E-10/11/25; ADR-07→UT-TM-*, NF-01; ADR-08→NF-08; ADR-09→CT-13, CS-05; ADR-11→UT-CL-04; §4.3→NF-12; §8→UT-DB-*, UT-EX-*, UT-MG-01 |

---

## 8. Matriks keterlacakan: kriteria penerimaan PRD → uji

Setiap baris memetakan **seluruh** AC fitur tersebut. Uji dapat memetakan beberapa AC.

| Fitur | Pemetaan AC → uji |
|---|---|
| **F-01** (7) | AC1→E2E-01 · AC2→E2E-01 · AC3→E2E-01, UT-SEL-10 · AC4→E2E-01, UT-PL-07 · AC5→E2E-01 · AC6→E2E-01 · AC7→E2E-24 |
| **F-02** (9) | AC1→E2E-02, CT-07 · AC2→CT-01, E2E-02 · AC3→E2E-02, UT-DB-01 · AC4→E2E-02, UT-SEL-11 · AC5→E2E-02 · AC6→CT-06, E2E-27 · AC7→E2E-02 · AC8→E2E-22 · AC9→E2E-02 |
| **F-03** (6) | AC1→E2E-31 · AC2→E2E-31, CT-10 · AC3→E2E-31 · AC4→E2E-31, E2E-14 · AC5→E2E-31 · AC6→E2E-31 |
| **F-04** (8) | AC1→E2E-03 · AC2→UT-SEL-02, E2E-03 · AC3→CT-03, CT-15, E2E-03 · AC4→UT-SEL-12, UT-SEL-02 · AC5→E2E-03 · AC6→E2E-03, E2E-27 · AC7→E2E-23 · AC8→UT-AN-02, E2E-03 |
| **F-05** (14) | AC1→UT-EP-01, E2E-04 · AC2→UT-SEL-08, UT-SEL-09, E2E-04 · AC3→CT-02, E2E-04 · AC4→CT-12, E2E-04 · AC5→UT-CAT-06, E2E-04 · AC6→UT-CAT-07, E2E-07 · AC7→E2E-05, E2E-06, UT-CAT-08 · AC8→UT-SC-01…04 · AC9→UT-EP-02, E2E-04 · AC10→E2E-04 · AC11→E2E-15 · AC12→E2E-09 · AC13→UT-SEL-13, E2E-23 · AC14→UT-SEL-03 |
| **F-06** (7) | AC1→E2E-16, UT-SCH-01 · AC2→E2E-16 · AC3→UT-CAL-07, E2E-16 · AC4→E2E-16 · AC5→E2E-16, CS-19 · AC6→E2E-16 · AC7→UT-CAL-07 |
| **F-07** (6) | AC1→UT-CAL-01, E2E-14 · AC2→UT-EP-03, E2E-14 · AC3→UT-CAL-02, UT-CAL-05, UT-CAL-06 · AC4→UT-CAL-03, UT-CAL-10 · AC5→UT-CAL-01…07 (K-01…K-16) · AC6→E2E-14 |
| **F-08** (6) | AC1→E2E-17 · AC2→E2E-17 · AC3→UT-FM-02, E2E-17 · AC4→UT-FM-01 · AC5→E2E-17 · AC6→E2E-17, E2E-27 |
| **F-09** (6) | AC1→E2E-18 · AC2→E2E-18 · AC3→CT-09, E2E-18 · AC4→UT-AN-03 · AC5→UT-AN-01, E2E-18 · AC6→UT-AN-01, E2E-18 |
| **F-10** (4) | AC1→UT-ES-02, E2E-18 · AC2→UT-ES-01, UT-ES-05 · AC3→E2E-18 · AC4→E2E-24 |
| **F-11** (4) | AC1→UT-TC-01 · AC2→UT-TC-02, UT-TC-03, E2E-18 · AC3→UT-TC-03 · AC4→E2E-03 |
| **F-12** (5) | AC1→UT-SRS-05 · AC2→UT-SRS-01, UT-SRS-03, E2E-20 · AC3→UT-SRS-05 · AC4→E2E-20 · AC5→UT-SRS-04, UT-EX-01 |
| **F-13** (6) | AC1→E2E-19 · AC2→E2E-19 · AC3→UT-PL-01 · AC4→UT-PL-03 · AC5→UT-PL-06, E2E-19 · AC6→UT-PL-03 |
| **F-14** (3) | AC1→UT-PM-01, E2E-19 · AC2→UT-ST-02 · AC3→UT-PM-01 |
| **F-15** (3) | AC1→CS-18 (kartu), E2E-20 · AC2→UT-SRS-01 · AC3→E2E-20, E2E-30 |
| **F-16** (4) | AC1→UT-SRCH-02, E2E-21 · AC2→UT-SRCH-01, NF-02 · AC3→E2E-21 · AC4→E2E-21, UT-EX-01 |
| **F-17** (2) | AC1→E2E-30 · AC2→E2E-30 |
| **F-18** (6) | AC1→E2E-22 · AC2→E2E-22 · AC3→UT-EP-01, E2E-15 · AC4→E2E-15 · AC5→E2E-15 · AC6→CT-14, E2E-22 |
| **F-19** (5) | AC1→CS-12, E2E-22 · AC2→E2E-22 · AC3→E2E-22 · AC4→E2E-22 · AC5→CS-12 |
| **F-20** (4) | AC1→E2E-23 · AC2→E2E-23, UT-EX-01 · AC3→E2E-23 · AC4→UT-EX-03, E2E-23 |
| **F-21** (3) | AC1→E2E-21 · AC2→CS-15, CT-10 · AC3→CT-01 |
| **F-22** (6) | AC1→UT-EX-01 · AC2→UT-EX-02 · AC3→E2E-13, UT-EX-03 · AC4→E2E-13, NF-05 · AC5→UT-EX-06 · AC6→E2E-13, UT-EX-01 |
| **F-23** (5) | AC1→E2E-24, E2E-26 · AC2→E2E-24 · AC3→E2E-24 · AC4→E2E-24 · AC5→E2E-24 |
| **F-24** (6) | AC1→E2E-10 · AC2→E2E-25 · AC3→E2E-11, E2E-12 · AC4→E2E-10 · AC5→E2E-10 · AC6→E2E-25 |
| **F-25** (4) | AC1…AC4→E2E-30 |

**Metrik PRD §10:** M-01→CS-17; M-02→CS-01; M-03→CS-01 (V-09); M-04→CS-02; M-05→CS-04; M-06→CS-22; M-07→CS-23, CS-08; M-08→CS-07; M-09→MQ-12; M-10→UT-CAL-*, UT-SC-04; M-11→E2E-04; M-12→E2E-05/06; M-13→NF-01; M-14→E2E-13; M-15→E2E-26; M-16→E2E-10; M-17 (kesiapan bank)→CS-07, `bank:check`.

**NFR:** NFR-01→E2E-10; NFR-02→NF-08, E2E-25; NFR-03→UT-DB-01/02, E2E-05/06/32; NFR-04→NF-01, UT-TM-10; NFR-05→NF-02; NFR-06→NF-03; NFR-07→E2E-27, NF-11, MQ-01…04; NFR-08→E2E-26, NF-06, NF-09, NF-10, MQ-05…06; NFR-09→UT-I18N-01; NFR-10→CS-05, E2E-25, NF-12; NFR-11→CS-17, CS-13; NFR-12→NF-07; NFR-13→CS-16; NFR-14→UT-MG-01, UT-EX-05.

---

## 9. Gerbang CI

| Gerbang | Perintah | Syarat |
|---|---|---|
| G1 Lint dan tipe | `npm run lint`, `npm run typecheck` | 0 galat; aturan lapisan, larangan `innerHTML`, UT-CFG-01, UT-I18N-01 |
| G2 Unit dan komponen | `npm run test` | Seluruh lulus; cakupan engine ≥ 90% garis dan ≥ 85% cabang (laporan; gerbang untuk `src/engine`) |
| G3 Konten | `npm run content:validate && npm run content:verify` | V-01…V-34, M-01…M-07 |
| G4 Build | `npm run build` | Berhasil; `size` dalam anggaran (NF-03) |
| G5 E2E | `npm run test:e2e` | E2E-01…E2E-33 (kecuali R4) lulus; tanpa pelanggaran CSP; tanpa permintaan lintas-origin |
| G6 A11y | termasuk E2E-26 | 0 pelanggaran kritis/serius |
| G7 Kesiapan bank | `npm run bank:check -- --tier r1` (tag R1) / `--tier full --strict-freshness` (tag rilis akhir) | Kode 0; pada cabang kerja hanya peringatan |
| G8 Dependensi | `npm audit`, skrip lisensi | Laporan; tidak boleh ada dependensi di luar daftar |
| G9 Keterlacakan | `npm run trace:check` | Setiap `F01-AC1`…`F25-AC4` PRD memiliki uji beranotasi `@ac <ID>` yang lulus; AC yang dikeluarkan ditandai `@ac-excluded` dengan alasan di `PROGRESS.md` |
| Deploy | Hanya cabang `main` setelah G1–G6 hijau (G7 pada tag rilis) | — |

**Aturan:** gerbang gagal ⇒ tidak ada deploy; uji flakey tidak boleh dilewati — perbaiki penyebab (TP-P6).

---

## 10. QA manual (daftar periksa)

Dilakukan pada tiap tag rilis; hasil dicatat di `docs/qa/` atau di `content/qa/`.

| ID | Pemeriksaan | Perangkat |
|---|---|---|
| MQ-01 | Alur inti (onboarding, kurikulum, latihan, simulasi, hasil, ekspor/impor) | Android Chrome (ponsel menengah, 360 px) |
| MQ-02 | Alur inti + pemasangan ke layar utama + mode pesawat | Android Chrome |
| MQ-03 | Alur inti; penyimpanan setelah beberapa hari tidak dibuka (Safari/layar utama); ekspor/impor | iOS Safari |
| MQ-04 | Alur inti | Desktop Chrome, Firefox, Edge |
| MQ-05 | Pembaca layar: TalkBack (Android) dan VoiceOver (iOS) pada layar ujian, hasil, kalkulator | Perangkat nyata |
| MQ-06 | Pembaca layar desktop (NVDA atau VoiceOver) pada kurikulum dan dasbor; navigasi keyboard penuh | Desktop |
| MQ-07 | **Soak ujian:** satu simulasi penuh 100 menit di ponsel dengan layar terkunci beberapa menit dan berpindah aplikasi; hasil dan timer benar | Android dan iOS |
| MQ-08 | Cadangan: ekspor dari ponsel, impor ke laptop (dan sebaliknya); sesi/progres tampil benar | Dua perangkat |
| MQ-09 | Audit label kejujuran: setiap layar yang menyentuh format/ambang menampilkan tahun berlaku; TKP berlabel "skor model latihan"; mini-test/diagnostik berlabel "rancangan latihan"; `null` formasi berlabel baku | Semua |
| MQ-10 | Teks: pemindaian ejaan dan nada ("kamu") pada layar utama; tidak ada teks tertulis keras berbahasa Inggris tak sengaja | Semua |
| MQ-11 | Cetak (R4): contekan rumus dan checklist | Desktop |
| MQ-12 | **Pemeriksaan sampel soal (V3, M-09):** 20 soal acak dari `spotcheck:pick`; pemilik produk mengisi; ≥ 19 benar | Pemilik produk |
| MQ-13 | Peninjauan kesegaran: pemilik produk membuka `sscasn.bkn.go.id` dan memastikan tidak ada pengumuman yang berbeda dari Info Terkini/baseline pada hari rilis | Pemilik produk |
| MQ-14 | Uji "kebocoran kunci": pada layar ujian/kuis, memeriksa sumber halaman/DOM tidak memuat kunci sebelum jawaban | Desktop |

---

## 11. Daftar periksa rilis (go/no-go)

| Rilis | Syarat |
|---|---|
| **R1** | G1–G6 hijau; `bank:check --tier r1` kode 0; M-01…M-16 sesuai target R1; fixture K-01…K-16, S-01…S-07 lulus; E2E-01…E2E-15, 22…29, 31…33 lulus; MQ-01…04, 07, 09, 13, 14 selesai; `spotcheck` dibuat (MQ-12 diisi atau ditandai menunggu); `freshness-recheck.json` ≤ 30 hari |
| **R2** | R1 + E2E-16, 17, 21; modul SKB lengkap; `bank:check` memasukkan SKB (≥ 150 soal eligible SKB) |
| **R3** | R2 + E2E-18…20; UT-ES/TC/SRS/PL/ST/PM lulus; MQ-05, 06, 08 selesai |
| **Akhir** | R3 + `bank:check --tier full --strict-freshness` kode 0; `freshness-recheck.json` ≤ 14 hari; V3 selesai atau tercantum "menunggu pemilik"; G1–G9 hijau; MQ-01…10 selesai |

---

## 12. Cacat dan keparahan

| Tingkat | Definisi | Aksi |
|---|---|---|
| **S1 Kritis** | Skor/ambang salah; sesi hilang; timer salah; kunci jawaban salah dikonfirmasi; data pengguna hilang; kebocoran kunci di DOM; pelanggaran privasi | Blok rilis; perbaiki segera dengan uji regresi |
| **S2 Mayor** | Fitur inti tidak berfungsi pada satu peramban/perangkat; pelanggaran a11y serius; label kejujuran hilang | Perbaiki sebelum rilis |
| **S3 Minor** | Kosmetik, teks, edge case jarang | Dapat ditunda dengan catatan |

Setiap cacat S1/S2 yang ditemukan menghasilkan **uji regresi baru** berID di dokumen ini.

---

## 13. Asumsi dan pertanyaan terbuka (dokumen ini)

| ID | Asumsi | Dampak |
|---|---|---|
| TP-A1 | Cakupan engine 90%/85% adalah target rancangan. | G2 |
| TP-A2 | WebKit di Playwright mendekati Safari iOS tetapi tidak identik; MQ-03 menutup celah. | Lintas-peramban |
| TP-A3 | `bank-full` fixture sintetis dibangkitkan skrip untuk uji kapasitas (bukan konten nyata). | CS-07 |
| TP-A4 | Pemeriksaan manusia (V3) dapat tertunda tanpa memblokir rilis bila tercantum eksplisit. | Rilis |

Tidak ada pertanyaan terbuka yang menghalangi pembangunan.

---

## 14. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari TEST-PLAN |
|---|---|
| `ROADMAP.md` | Gerbang rilis (§11), gerbang CI (§9), urutan menulis uji bersama fitur |
| `CLAUDE.md` | TP-P1…P6; larangan melemahkan uji; kewajiban uji berID per fitur |
| `START-PROMPT.md` | Kondisi selesai (semua gerbang hijau) |

---

**Akhir TEST-PLAN.md.** Dokumen berikutnya: `ROADMAP.md`.
