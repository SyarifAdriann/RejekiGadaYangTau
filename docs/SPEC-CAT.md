# SPEC-CAT — Spesifikasi Simulator CAT, Skoring, dan Kalkulator Seleksi

| Atribut | Nilai |
|---|---|
| Dokumen | `docs/SPEC-CAT.md` (4 dari 10 dokumen blueprint) |
| Versi | 1.0 |
| Tanggal | 7 November 2026 |
| Status | Draf untuk persetujuan pemilik produk |
| Bergantung pada | `PRD.md` (F-04, F-05, F-06, F-07; R-01…R-06), `ARCHITECTURE.md` (§4, §7.3, §8.3, §9), `DATA-SCHEMA.md` (§4.12, §4.13, §5.5) |
| Modul kode | `src/engine/{exam-profile,scoring,cat-session,timer,selection,calculators,bank-capacity,rng}.ts`, `src/features/{cat,practice,calculators,skb}` |

**Cara membaca.** Dokumen ini presisi dan dapat diuji: setiap aturan bernomor `SC-xx` dirujuk oleh TEST-PLAN. Pseudokode bersifat normatif (perilaku), bukan struktur kode wajib. **Seluruh angka** (jumlah soal, durasi, ambang, bobot) dibaca dari `ExamProfile`/`SkbProfile`; tidak ada angka ujian yang boleh ditulis keras di kode (P-2, R-01). Angka pada contoh di bawah mengikuti profil baseline `skd-ta2024` hanya untuk ilustrasi dan vektor uji.

---

## 1. Lingkup dan istilah

| Istilah | Arti |
|---|---|
| **Sesi** | Satu kali pengerjaan soal (`Session`, DATA-SCHEMA §5.5) |
| **Simulasi** | Sesi dengan Profil Ujian: `ujian_penuh`, `mini_test`, `diagnostik` (dan simulasi SKB) |
| **Latihan** | Sesi tanpa Profil Ujian (`latihan`), `kuis_penguasaan`, `ulangan` (SRS ditangani SPEC-ANALYTICS) |
| **Butir** | `SessionItem`: satu soal dalam sesi |
| **Kolam** | Kumpulan `QuestionIndexEntry` yang memenuhi syarat untuk sebuah sesi |
| **Sel** | Pasangan (topik, kesulitan) dalam satu subtes, dasar pengambilan sampel |
| **Jam** | Objek `{ now(): EpochMs }` yang disuntikkan; engine tidak memanggil `Date.now()` langsung (ARCHITECTURE §4.4) |

Yang diatur dokumen ini: pemilihan soal, mesin keadaan, timer, navigasi, skoring, evaluasi ambang batas, hasil, simulasi SKB, kalkulator, pemulihan, penanganan galat, dan kapasitas bank soal. Yang **tidak** diatur: tata letak visual (UX-SPEC), analitik lanjutan dan SRS (SPEC-ANALYTICS), isi soal (CONTENT-PIPELINE).

---

## 2. Mode sesi

| Mode | Profil | Timer | Umpan balik saat berjalan | Hasil | Kolam |
|---|---|---|---|---|---|
| `ujian_penuh` | `ExamProfile` | `hard` (autosubmit) | **Tidak ada** (SC-20) | Skor, ambang kategori, review | `skd`, `eligible_for_exam` |
| `mini_test` | `ExamProfile.simulation_modes.mini_test` | `hard` (default) | Tidak ada | Skor proporsional, tanpa status ambang resmi (lihat §7.5) | `skd`, `eligible_for_exam` |
| `diagnostik` | `ExamProfile.simulation_modes.diagnostik` | `soft` (penunjuk, tanpa autosubmit) | Tidak ada | Peta akurasi per topik; masukan perencana | `skd`, `eligible_for_exam` |
| `latihan` | — | opsional (`show_timer_in_practice`) | Sesuai `show_instant_feedback` | Ringkasan sesi | `skd`/`skb_it`, `confidence ∈ {verified, uncertain}` |
| `kuis_penguasaan` | — | tanpa | Setelah selesai (bukan per soal) | Lulus/tidak vs ambang topik | `mastery_quiz_ids` topik |
| `ulangan` | — | tanpa | Instan | Pemeringkatan ulang SRS | Butir SRS jatuh tempo |
| Simulasi SKB (`ujian_penuh` + `exam_kind='skb'`) | `SkbProfile` komponen `cat_skb` | `hard` | Tidak ada | Skor 0–`score_scale_max` | `skb_it`, `eligible_for_exam` |

**SC-01.** Soal berstatus `uncertain` **tidak pernah** masuk simulasi (hanya `latihan`, dengan lencana ⚠️). Soal `usage ≠ 'bank'` tidak masuk simulasi.

---

## 3. Pemilihan soal

### 3.1 Masukan dan keluaran

```
selectSession(params) -> { items: SelectedItem[], warnings: SelectionWarning[] } | Error('BANK_INSUFFICIENT', detail)

params = {
  mode, exam_profile | skb_profile,
  pool: QuestionIndexEntry[],          // sudah difilter eligible
  history: { session_id, started_at, question_ids[] }[],  // simulasi selesai/berjalan terbaru
  attempt_counts: Map<question_id, number>,               // jumlah kemunculan sebelumnya
  catalog: TopicCatalogEntry[],
  position_weights?: Map<topic_id, number>,               // khusus SKB
  rng_seed: uint32
}
```

### 3.2 PRNG berbenih

**SC-02.** `rng.ts` memakai PRNG deterministik 32-bit (mulberry32) yang diinisialisasi dari `rng_seed`. Benih sesi dibuat dari `crypto.getRandomValues` saat sesi dibuat dan disimpan di `Session.rng_seed`. **Urutan acakan wajib reproduktif:** dengan benih, kolam, dan riwayat yang sama, `selectSession` menghasilkan daftar yang identik. Pengacakan opsi per butir memakai benih turunan `hash32(rng_seed, question_id)` sehingga tidak bergantung pada urutan pengambilan.

### 3.3 Algoritma `ujian_penuh` (SKD)

Untuk setiap subtes `s` pada `exam_profile.subtests` (urutan profil), dengan kebutuhan `n_s = question_count`:

1. **Himpun topik** `T_s`: topik katalog dengan `scope='skd'` dan `subtest=s`.
2. **Bobot topik** `w_t`: `equal_per_topic` → semua 1; `proportional_to_pool` → jumlah soal eligible topik; `custom` → `custom_topic_weights` (topik tidak tercantum bobot 0). Bobot dinormalisasi.
3. **Bobot kesulitan** `m_k`: `difficulty_mix.tkp` untuk `tkp`, selain itu `difficulty_mix.default`.
4. **Target sel** pecahan: `x_{t,k} = n_s × w_t × m_k`.
5. **Pembulatan terbesar-sisa (largest remainder):** `c_{t,k} = floor(x_{t,k})`; sisa `r = n_s − Σ c_{t,k}`; tambahkan 1 ke `r` sel dengan bagian pecahan terbesar (seri diputus oleh `rng`). Batasi `c_{t,k} ≤ kapasitas sel` (jumlah soal eligible pada sel tersebut).
6. **Redistribusi kekurangan:** bila Σ c masih < `n_s` karena sel kekurangan soal, alokasikan sisa ke sel lain pada **topik yang sama** (kesulitan terdekat: sedang ↔ mudah/sulit), lalu ke topik lain secara proporsional terhadap kapasitas sisa. Tiap redistribusi menghasilkan `SelectionWarning { code:'REDISTRIBUTED', topic_id, from, to }`.
7. **Gagal terkendali:** bila total kapasitas subtes < `n_s`, lempar `BANK_INSUFFICIENT` dengan rincian per subtes/topik/kesulitan (dipakai UI §3.8 dan checker bank). **Sesi tidak dimulai.**
8. **Pilih soal pada tiap sel** dengan prioritas: (a) tidak ada pada `avoid_repeat_window_sessions` simulasi terakhir; (b) `attempt_counts` terkecil; (c) acak oleh `rng`. Bila sel kekurangan soal segar, pakai soal yang pernah muncul dan tambahkan `SelectionWarning { code:'REPEATED', count }`.
9. **Urutan butir:** `ui.order = 'by_subtest'` (default; subtes berurutan sesuai profil) → di dalam subtes diacak lintas topik; `'shuffled'` → seluruh butir diacak. Urutan subtes mengikuti profil (asumsi desain, bukan klaim resmi).
10. **Urutan opsi:** `options_order='shuffle'` → acak berbenih turunan; `'fixed'` → urutan sumber. Pengacakan diulang paling banyak 3 kali bila hasil membuat kunci benar berada pada huruf yang sama lebih dari 4 butir berturutan (kualitas pola jawaban).

**SC-03.** Setelah seleksi: (i) tidak ada `question_id` ganda dalam satu sesi; (ii) jumlah butir per subtes tepat `n_s`; (iii) selisih antara jumlah nyata per kesulitan dan target `n_s × m_k` ≤ 1 per subtes kecuali ada `REDISTRIBUTED`.

**SC-04.** Dua simulasi penuh berturutan **tidak berbagi soal** selama kolam eligible mencukupi (setiap sel memiliki ≥ 2× kebutuhan sel). Bila kolam cukup tetapi hasil tetap berbagi soal, itu cacat (uji TEST-PLAN).

### 3.4 `mini_test`

Sama dengan §3.3 tetapi `n_s = simulation_modes.mini_test.question_count[s]`. Pada subtes yang hanya memiliki sedikit soal, pembulatan sel dapat menghasilkan sel kosong; tidak apa-apa selama jumlah per subtes tepat dan tiap topik besar terwakili bila `n_s ≥ |T_s|`.

### 3.5 `diagnostik`

1. Untuk **setiap** topik SKD (25 topik) pilih `per_topic_questions` soal (default 2).
2. Kesulitan: soal pertama `sedang`; soal kedua bergantian `mudah` dan `sulit` menurut indeks topik genap/ganjil dalam modulnya (agar mengukur lintas tingkat). Bila sel kosong, pakai kesulitan terdekat.
3. Hindari soal yang pernah muncul pada simulasi/diagnostik sebelumnya bila tersedia.
4. Urutan: berdasarkan modul dan urutan topik (TWK → TIU verbal → numerik → figural → TKP).
5. Total butir = `25 × per_topic_questions` (default 50).

### 3.6 Simulasi SKB (`skb_it`)

1. Komponen `cat_skb` memberi `question_count`, `duration_minutes`, `topic_filter`.
2. Topik kandidat: `topic_filter` (null = seluruh topik `skb_it`).
3. **Bobot topik:** dasar 1 untuk setiap topik; bila pengguna memilih jabatan target (`UserProfile.target_positions` selain `belum_tahu`), tambahkan relevansi dari `content/config/position-topic-map.json`: `inti=+2`, `pendukung=+1`, `umum=0` pada tiap jabatan terpilih (gabungan dijumlahkan, maksimum 5). Peta ini rancangan aplikasi yang disusun pipeline dari Bab 0 §0.3.9 (kolom kompetensi) dan **berlabel "rancangan latihan"**.
4. Kesulitan memakai `difficulty_mix.default` dari profil SKD yang aktif (rancangan latihan).
5. Aturan §3.3 butir 4–8 berlaku sama (sel, pembulatan terbesar-sisa, riwayat).

### 3.7 `latihan` dan `kuis_penguasaan`

- **Latihan:** terapkan `PracticeFilters` (kesulitan, subtes, `only` ∈ {semua, salah, ragu, belum_dikerjakan}, jumlah). `salah`/`ragu` memakai `error_bank` dan riwayat; `belum_dikerjakan` memakai `attempt_counts = 0`. Urutan acak berbenih atau berurutan topik (opsi). Bila kolam < jumlah diminta: sesi dibuat dengan jumlah yang tersedia dan pesan "Hanya N soal tersedia" (F04-AC2). Tidak ada soal ganda.
- **Kuis penguasaan:** tepat soal `mastery_quiz_ids` topik (5), diacak urutan dan opsinya. Ulangan memakai soal yang sama dengan urutan baru; antarmuka menawarkan "Latihan topik" untuk soal baru.

### 3.8 Kapasitas bank (fungsi bersama)

**SC-05.** `bank-capacity.ts` mengekspor satu fungsi murni yang **dipakai bersama** oleh UI (lobi simulasi) dan skrip `bank:check` (CONTENT-PIPELINE §8):

```
computeBankCapacity(qindex, catalog, exam_profile, skb_profile?) -> {
  per_mode: {
    ujian_penuh: { max_distinct_sessions: number, limiting: {subtest, topic_id, difficulty, have, need_per_session}[] },
    mini_test:   { max_distinct_sessions: number, ... },
    diagnostik:  { max_distinct_sessions: number, ... },
    skb_cat:     { max_distinct_sessions: number, ... } | null
  },
  per_subtest: { [s]: { eligible: number, need_per_session: number, sessions_supported: number } },
  per_topic:   { [topic_id]: { eligible: number, by_difficulty: {mudah, sedang, sulit}, need_per_session: number } },
  mix_deviation: { [s]: number },        // simpangan maksimum distribusi kesulitan pada simulasi yang disimulasikan
  key_position_distribution: { [s]: {a,b,c,d,e: number} },   // proporsi letak kunci pada seluruh pool (sebelum acak)
  warnings: string[]
}
```

Perhitungan `max_distinct_sessions`: jalankan `selectSession` berulang pada **salinan kolam** dengan `avoid_repeat_window_sessions = ∞` dan membuang soal terpilih, hingga gagal (`BANK_INSUFFICIENT`) atau tercapai batas atas 20. Hasilnya mengungkap sel pembatas (`limiting`). Fungsi ini deterministik (benih tetap).

**SC-06.** Lobi simulasi menampilkan kapasitas ("Bank siap untuk N simulasi penuh tanpa soal berulang"); bila `max_distinct_sessions = 0` untuk mode yang dipilih, tombol Mulai dinonaktifkan dengan penjelasan sel yang kurang (data dari `limiting`).

---

## 4. Mesin keadaan sesi

### 4.1 Status

Status **tersimpan** (`Session.status`): `berjalan`, `selesai`, `dibatalkan`. Keadaan **UI sementara** (tidak disimpan): `menyiapkan` (seleksi/penulisan sesi), `konfirmasi_selesai` (dialog terbuka), `menyimpan`.

### 4.2 Peristiwa dan transisi

| Peristiwa (action) | Dari | Ke | Efek |
|---|---|---|---|
| `START(params)` | — | `berjalan` | Seleksi soal (§3), buat `Session`, set `started_at = now`, `deadline_at = started_at + durasi` bila `time_policy ≠ 'none'`, `current_index = 0`; tulis ke DB sebelum layar ujian tampil |
| `SELECT_OPTION(index, option_id)` | `berjalan` | `berjalan` | Set `selected_option_id`; `answer_changes += 1` bila sudah ada jawaban berbeda; `first_answered_at` bila pertama; `last_changed_at = now`; simpan |
| `CLEAR_ANSWER(index)` | `berjalan` | `berjalan` | **Hanya bila** `ui.allow_clear_answer = true` (default `false` pada simulasi; selalu tersedia pada `latihan`); set `selected_option_id = null` |
| `TOGGLE_DOUBT(index)` | `berjalan` | `berjalan` | Balik `doubt`; simpan |
| `NAVIGATE(to)` | `berjalan` | `berjalan` | `to ∈ {indeks, 'next', 'prev'}`; batas 0..N−1 (tidak melingkar); akumulasi waktu butir lama; `visits += 1` pada butir baru; set `current_index`; simpan |
| `OPEN_CONFIRM` | `berjalan` | `berjalan` + dialog | Tampilkan ringkasan (§8.4); timer **tetap berjalan** |
| `CANCEL_CONFIRM` | dialog | `berjalan` | Tutup dialog |
| `CONFIRM_SUBMIT` | `berjalan` | `selesai` | `finish_reason='manual'`; nilai (§7); transaksi penilaian (ARCHITECTURE §8.3) |
| `EXPIRE` | `berjalan` | `selesai` | Dipicu saat `remaining ≤ 0` (tab terlihat); `finish_reason='autosubmit_waktu_habis'`; dialog konfirmasi ditutup paksa; nilai |
| `RESTORE(now)` | `berjalan` | `berjalan` atau `selesai` | Bila `now ≥ deadline_at` dan `time_policy='hard'`: nilai dengan `finish_reason='autosubmit_saat_dibuka'`; selain itu lanjutkan (§6.4) |
| `ABANDON` | `berjalan` | `dibatalkan` | Hanya untuk `latihan`/`kuis`/`diagnostik` (dengan konfirmasi); simulasi `ujian_penuh`/`mini_test`/SKB **tidak dapat dibatalkan**, hanya diselesaikan (ARCHITECTURE §9 butir 3) |
| `TICK(now)` | `berjalan` | `berjalan`/`selesai` | Hitung sisa waktu; picu `EXPIRE` bila `hard` dan ≤ 0 |

**SC-07.** `cat-session.ts` adalah **reducer murni** `(state, action, clock) → {state, effects[]}`; `effects` meminta penulisan DB, pengumuman a11y, dan penilaian. Reducer tidak melakukan IO.

**SC-08 (invarian).** (i) `current_index ∈ [0, N−1]`. (ii) Status `selesai` bersifat terminal: tidak ada aksi yang mengubah jawaban pada sesi selesai. (iii) `SELECT_OPTION` ditolak bila opsi bukan milik butir. (iv) `finished_at ≥ started_at`. (v) Setelah `selesai`, `result` terisi dan `items` tidak berubah.

### 4.3 Penyimpanan per aksi

**SC-09.** Setiap aksi yang mengubah `Session` (`SELECT_OPTION`, `CLEAR_ANSWER`, `TOGGLE_DOUBT`, `NAVIGATE`) menghasilkan satu penulisan ke store `sessions` dalam transaksi tunggal sebelum UI menganggap perubahan "tersimpan" (ARCHITECTURE §8.3). Indikator simpan: `tersimpan` · `menyimpan` · `gagal-mencoba-lagi`. Kegagalan berulang (> 3 kali) menampilkan banner jelas; keadaan di memori tetap menjadi sumber kebenaran sementara dan penulisan dicoba lagi pada aksi berikutnya.

### 4.4 Akumulasi waktu per butir

- `time_spent_ms` bertambah hanya saat butir tampil **dan** halaman terlihat (`document.visibilityState = 'visible'`).
- Saat `NAVIGATE`, `visibilitychange→hidden`, `pagehide`, dan penilaian, tambahkan `now − entered_at` ke butir aktif dan tulis.
- **Pemulihan:** waktu antara penulisan terakhir dan pemulihan **tidak** dikreditkan ke butir mana pun (konservatif); total waktu ujian tetap ditentukan `deadline_at`.

---

## 5. Timer

### 5.1 Rumus

- `duration_ms = duration_minutes × 60000` dari profil.
- `deadline_at = started_at + duration_ms`.
- `remaining_ms = clamp(deadline_at − clock.now(), 0, duration_ms)`.
- `expired = time_policy === 'hard' && remaining_ms === 0`.
- Tampilan: `mm:ss` dengan `ceil(remaining_ms / 1000)` (detik penuh terakhir tampil `00:01` sebelum `00:00`); jam `h:mm:ss` bila ≥ 60 menit.

### 5.2 Siklus hidup

1. **Tik tampilan** setiap 250 ms saat tab terlihat; hasil selalu dihitung ulang dari `clock.now()` (bukan penghitung akumulatif; ADR-07).
2. **Pemicu tambahan:** `visibilitychange→visible`, `focus`, `pageshow`, dan `online` memicu hitung ulang dan pemeriksaan kedaluwarsa.
3. **Autosubmit presisi:** saat tab terlihat, pasang `setTimeout(remaining_ms)` sebagai penjaga; tik 250 ms tetap menjadi mekanisme utama.
4. **`time_policy = 'soft'`** (diagnostik): sisa waktu tampil sebagai penunjuk; melewati 0 menampilkan "Waktu panduan habis" dan menandai tampilan `lewat-waktu`, **tanpa** autosubmit.
5. **`time_policy = 'none'`**: tidak ada timer (kuis, latihan tanpa timer).

### 5.3 Pengumuman aksesibilitas

**SC-10.** Timer **tidak** memakai `aria-live` per detik. Wilayah `aria-live="polite"` terpisah mengumumkan sisa waktu hanya pada ambang **30, 10, 5, 1 menit** (yang kurang dari total durasi) dan "Waktu habis, jawaban dikirim" saat autosubmit. Pengguna dapat meminta pembacaan sisa waktu kapan saja lewat tombol/pintasan (§8.5).

### 5.4 Anomali jam

| Kasus | Perilaku |
|---|---|
| Jam sistem mundur sehingga `deadline_at − now > duration_ms` | `remaining_ms` di-*clamp* ke `duration_ms`; catat log `clock_anomaly` |
| Jam sistem maju melewati `deadline_at` | Sesi kedaluwarsa dan dinilai (sama dengan waktu habis); catat log |
| Perubahan zona waktu/DST | Tidak berpengaruh (epoch UTC) |
| Manipulasi jam sengaja oleh pengguna | **Di luar cakupan** (bukan model ancaman; hasil latihan pribadi) |

---

## 6. Ketahanan dan pemulihan

### 6.1 Satu sesi simulasi berjalan

**SC-11.** Paling banyak **satu** sesi dengan `status='berjalan'` untuk mode `ujian_penuh`/`mini_test`/SKB. Mencoba memulai simulasi lain saat ada yang berjalan menampilkan pilihan: **Lanjutkan** sesi berjalan (bila belum habis) atau, bila sudah melewati `deadline_at`, **Lihat hasil** (dinilai otomatis). Sesi `diagnostik`, `latihan`, `kuis_penguasaan` boleh berjalan berdampingan satu per jenis.

### 6.2 Kunci antar-tab

**SC-12.** Saat sesi dibuka, tab meminta **Web Lock** `cpns-session-<session_id>` (`ifAvailable`). Bila tidak diberikan, tab membuka sesi dalam mode **hanya-baca** dengan pesan "Sesi sedang terbuka di tab lain" (aksi menulis dinonaktifkan). Bila Web Locks tidak tersedia, gunakan catatan kunci di IndexedDB dengan detak 5 detik dan kedaluwarsa 15 detik.

### 6.3 Tabel kasus tepi

| ID | Kasus | Perilaku wajib |
|---|---|---|
| E-01 | Muat ulang halaman saat sesi berjalan, waktu masih ada | Sesi dipulihkan: jawaban, ragu, indeks aktif utuh; sisa waktu dari `deadline_at` (F05-AC7) |
| E-02 | Tab ditutup lalu dibuka sebelum waktu habis | Sama dengan E-01; aplikasi menawarkan "Lanjutkan sesi" di beranda |
| E-03 | Tab ditutup lalu dibuka **setelah** waktu habis | Otomatis dinilai dengan jawaban tersimpan; `finish_reason='autosubmit_saat_dibuka'`; hasil ditampilkan |
| E-04 | Tab di latar belakang lama (throttling) | Timer akurat saat kembali (hitung ulang dari jam dinding); bila lewat, autosubmit |
| E-05 | Perangkat tidur/ponsel terkunci | Sama dengan E-04 |
| E-06 | Dialog konfirmasi terbuka saat waktu habis | Dialog ditutup paksa, sesi dinilai (`EXPIRE`) |
| E-07 | Penulisan DB gagal saat menjawab | Keadaan memori tetap; indikator gagal; coba ulang; tidak ada jawaban yang dibuang (§4.3) |
| E-08 | Penulisan penilaian gagal | Sesi tetap `berjalan`; hasil dihitung di memori dan ditampilkan; coba tulis ulang; bila tetap gagal tawarkan ekspor JSON hasil |
| E-09 | Konten butir hilang (chunk belum terunduh/offline) | Sesi tidak dimulai (`CONTENT_UNAVAILABLE`); pada sesi berjalan, muat ulang chunk dari cache; bila tetap gagal, tampilkan pesan dan jangan menghapus sesi |
| E-10 | Soal direvisi/ dihapus sejak sesi dibuat | Sesi berjalan memakai konten saat dimuat (versi aktif tetap karena pembaruan konten ditunda selama sesi, ARCHITECTURE §10.5); tinjauan lama menampilkan penanda (§9.3) |
| E-11 | Tab kedua membuka sesi yang sama | Mode hanya-baca (SC-12) |
| E-12 | IndexedDB tidak tersedia | Simulasi diblokir dengan pesan (tidak dapat dipulihkan) atau dijalankan dengan peringatan eksplisit "tidak tersimpan" bila pengguna memilih (ARCHITECTURE §18) |
| E-13 | Pengguna menekan tombol Kembali peramban | Ditangani: tampilkan konfirmasi "Keluar dari layar ujian? Sesi tetap berjalan"; sesi tidak berubah |
| E-14 | Jumlah soal pada profil berubah setelah sesi dimulai | Tidak berpengaruh (`exam_profile_snapshot`) |
| E-15 | Pembaruan aplikasi tersedia saat ujian | Ditunda hingga sesi selesai (ARCHITECTURE §10.5) |

### 6.4 `RESTORE`

```
restore(session, clock):
  if session.status != 'berjalan': return
  if session.time_policy == 'hard' and clock.now() >= session.deadline_at:
      session = finish(session, 'autosubmit_saat_dibuka', finished_at = session.deadline_at)
  else:
      enter current item at clock.now()   # waktu jeda tidak dikreditkan (§4.4)
```

---

## 7. Skoring

### 7.1 Per butir

- **`benar_salah`:** `skor = points_per_correct` bila `selected_option_id = answer_key`; selain itu 0 (salah atau kosong). **Tidak ada skor negatif** (R-02).
- **`tkp_bobot`:** `skor = score` pada opsi terpilih (1–5); kosong = 0.
- `performance_ratio` (untuk analitik): `benar_salah`: 1/0; `tkp_bobot`: `skor / max_points_per_question`; kosong = 0.

**SC-13.** Skoring memakai **kunci pada revisi saat sesi dimulai** (`item.revision`/`key_revision`); bila `revision` konten berbeda saat penilaian (mis. setelah pembaruan), gunakan konten yang dimuat untuk sesi tersebut (versi aktif tetap selama sesi, E-10).

### 7.2 Per subtes dan total

```
subtest.score = Σ skor butir pada subtes
subtest.max_score = profil.subtests[s].max_score
total_score = Σ subtest.score          (TWK + TIU + TKP)
total_max = Σ subtest.max_score
```

Untuk `mini_test` dan `diagnostik`, `max_score` per subtes = `jumlah butir × poin per butir` (bukan nilai profil penuh).

### 7.3 Evaluasi kategori formasi (R-03)

```
evaluateCategory(result, rule):
  checks = []
  for key in ['twk','tiu','tkp']:
     t = rule.thresholds[key]
     if t != null: checks.push({key, threshold: t, value: result.subtest_scores[key].score, pass: value >= t})
  c = rule.thresholds.cumulative
  if c != null: checks.push({key:'cumulative', threshold: c, value: result.total_score, pass: total >= c})
  met = checks.length > 0 and all(checks.pass)
  return { formation_category, met, checks, special_warning: rule.special_warning }
```

**SC-14.** `met` bernilai benar **hanya** bila seluruh pemeriksaan tak-null lulus. Jika `checks` kosong (profil cacat), hasil adalah galat konfigurasi, bukan "lulus".

**SC-15.** Untuk `special_warning = true`, UI menampilkan peringatan tetap: "Baca definisi dan syarat kategori ini pada keputusan tahunan. Tanda '—' bukan izin mengabaikan ketentuan lain." Untuk **semua** hasil simulasi ditampilkan: "Memenuhi ambang batas belum berarti masuk SKB; peserta juga harus masuk peringkat (maks. 3 × kebutuhan jabatan)" (R-04).

### 7.4 Ambang batas hanya untuk simulasi penuh

**SC-16.** `category_result` dihitung hanya untuk `ujian_penuh` SKD. Untuk `mini_test`/`diagnostik`, **tidak** ada status lulus/tidak terhadap ambang resmi.

### 7.5 Skor proporsional mini-test

Mini-test menampilkan `skor / maksimum` dan persentase per subtes serta **"setara proyeksi 110 soal"** = `skor_subtes / max_subtes_mini × max_subtes_penuh` (dibulatkan ke bilangan bulat) sebagai **indikasi kasar**, berlabel "proyeksi kasar, bukan hasil simulasi penuh".

### 7.6 Skoring SKB

- Soal `skb_it`: `benar_salah`; `score_100 = correct / total × cat.score_scale_max`, dibulatkan setengah-naik ke 2 desimal.
- Skala asli instansi tidak diketahui (DS-A3); UI memberi label "skala latihan".

### 7.7 Hasil

**SC-17.** `SessionResult` (DATA-SCHEMA §5.5) diisi: skor per subtes (`question_count`, `answered`, `blank`, `correct` (null untuk TKP), `score`, `max_score`), `total_score`, `total_max`, `category_result`, `skb_result`, `duration_used_ms` (`min(finished_at, deadline_at) − started_at`), `doubt_count`.

**SC-18.** Penilaian **idempoten**: menilai sesi yang sudah `selesai` mengembalikan hasil tersimpan tanpa menulis ulang (ARCHITECTURE §8.3 butir 3).

---

## 8. Layar ujian: perilaku (bukan tata letak)

### 8.1 Status navigasi

| Kondisi butir | `nav_status` | Penanda (bukan hanya warna) |
|---|---|---|
| `doubt = true` (dijawab atau belum) | `ragu` | Ikon bendera + teks sr-only "ragu-ragu"; bila juga terjawab, titik kecil "terjawab" ditambahkan |
| `doubt = false` dan `selected_option_id ≠ null` | `terjawab` | Kotak terisi + tanda centang |
| `doubt = false` dan `selected_option_id = null` | `kosong` | Kotak berkontur kosong |
| Butir aktif | (tambahan) | Bingkai tebal + `aria-current="true"` |

**SC-19.** `nav_status` diturunkan dari data butir (tidak disimpan). Tombol Ragu-ragu pada butir yang sudah dijawab tidak menghapus jawaban.

### 8.2 Umpan balik

**SC-20.** Pada `ujian_penuh`, `mini_test`, `diagnostik`, simulasi SKB: tidak ada indikator benar/salah, kunci, pembahasan, atau skor TKP per opsi selama sesi berjalan (F05-AC4). Pada `latihan` dengan `show_instant_feedback = true`, setelah memilih jawaban: tampilkan kunci dan pembahasan (TKP: skor 1–5 setiap opsi berlabel "skor model latihan"); jawaban **terkunci** setelah umpan balik ditampilkan.

### 8.3 Tombol dan aturan

- **Berikutnya/Sebelumnya** aktif sesuai batas; pada butir terakhir "Berikutnya" menjadi "Tinjau & Selesai" yang membuka `OPEN_CONFIRM`.
- **Lompat** lewat panel navigasi ke butir mana pun (navigasi bebas).
- **Hapus jawaban** hanya jika `allow_clear_answer` (SC-08).
- **Selesai** selalu tersedia; membuka `OPEN_CONFIRM`.

### 8.4 Dialog konfirmasi selesai

Wajib menampilkan jumlah **terjawab**, **ragu-ragu**, dan **kosong** (dari `nav_status`), sisa waktu saat ini, dan teks: "Setelah dikonfirmasi, jawaban tidak dapat diubah." Tombol: **Kembali ke soal** (fokus awal) dan **Selesaikan**. Bila ada butir `ragu` atau `kosong`, tampilkan daftar nomor yang dapat diklik untuk kembali.

### 8.5 Pintasan keyboard

| Tombol | Aksi |
|---|---|
| `1`–`5` atau `a`–`e` | Pilih opsi pada posisi tampil ke-n |
| `→` / `n` | Butir berikutnya |
| `←` / `p` | Butir sebelumnya |
| `r` | Tandai/lepas ragu-ragu |
| `g` | Fokus ke panel navigasi nomor |
| `t` | Umumkan sisa waktu (a11y) |
| `?` | Tampilkan bantuan pintasan |
| `Enter` pada tombol Selesai | Buka konfirmasi |

Pintasan **tidak aktif** saat fokus berada di kolom teks atau dialog; tidak boleh bentrok dengan pintasan peramban (tanpa `Ctrl`/`Alt`). Seluruh fungsi dapat dioperasikan tanpa mouse (F05-AC12).

### 8.6 Mobile

Panel navigasi nomor muncul sebagai lembar bawah (bottom sheet) yang dibuka dari bilah bawah; **tidak ada** navigasi dengan geser (swipe) antar soal (risiko salah ketuk saat ujian); target sentuh ≥ 44 px (UX-SPEC).

---

## 9. Hasil dan tinjauan

### 9.1 Halaman hasil (isi wajib)

1. Skor per subtes dan total (`skor/maks`), jumlah benar (TWK/TIU), skor TKP, kosong.
2. Status terhadap kategori terpilih: tiap pemeriksaan (ambang, nilai, lulus/tidak) dan peringatan SC-15 (hanya `ujian_penuh` SKD).
3. Waktu terpakai, rata-rata detik per soal per subtes, 5 soal terlama (detail analitik di SPEC-ANALYTICS).
4. Daftar butir salah/ragu/kosong dengan tautan ke tinjauan.
5. Tombol: Tinjau pembahasan, Simulasi lagi, Lihat Bank Kesalahan, Buka Kalkulator Seleksi dengan skor terisi.
6. Label profil: "Profil: SKD TA 2024 (baseline) — bukan jaminan berlaku 2026/2027" (F18-AC6).

### 9.2 Mode tinjauan

Menampilkan setiap soal dengan: jawaban pengguna, kunci, pembahasan lengkap, alasan opsi lain salah, dan (TKP) skor 1–5 tiap opsi berlabel "skor model latihan". Navigasi bebas; filter: semua / salah / ragu / kosong; tombol Bookmark dan Laporkan (F-20).

### 9.3 Soal yang berubah setelah sesi

Saat tinjauan memuat soal: bila `revision` saat ini ≠ `item.revision` tampilkan "soal direvisi sejak sesi ini"; bila `question_id` termasuk `retired_ids`, tampilkan "soal telah dihapus dari bank" dan hanya tampilkan skor tersimpan. **Skor tidak dihitung ulang** (DATA-SCHEMA §8).

### 9.4 Riwayat

Daftar sesi simulasi: tanggal, mode, profil (tahun), skor per subtes dan total, status ambang, durasi; dapat difilter menurut mode/kategori; membuka halaman hasil (F05-AC11).

---

## 10. Kalkulator seleksi (F-07)

### 10.1 Aritmetika bilangan bulat berskala

**SC-21.** Semua perhitungan skor/bobot memakai bilangan bulat berskala: skor dikali **100** (centi-poin) dan bobot dikali **10.000** (`bp = Math.round(w × 10000)`). Hasil bagi akhir dibulatkan **setengah-naik** ke 2 desimal. Tidak ada operasi float langsung pada skor.

```
final_centi = round_half_up( (skd_centi × skd_bp + skb_centi × skb_bp) / 10000 )
skb_centi   = round_half_up( Σ (komponen_i_centi × weight_in_skb_bp_i) / 10000 )
```

### 10.2 Kalkulator SKD

Masukan: `twk_correct`, `tiu_correct`, `tkp_score` (atau skor langsung `twk_score`, `tiu_score`). Validasi: `twk_correct ≤ 30`, `tiu_correct ≤ 35`, `tkp_score ≤ 225` (batas dari profil), bilangan bulat tak negatif. Keluaran: skor per subtes, total, dan **evaluasi semua kategori** sekaligus (§7.3) dengan peringatan SC-15 dan label tahun profil.

### 10.3 Kuota dan pemeringkatan SKB

- `batas_peserta_skb = skb_selection.max_ratio_of_vacancy × kebutuhan` (kebutuhan bilangan bulat ≥ 1).
- **Simulasi pemeringkatan:** pengguna memasukkan daftar peserta hipotetis (label, `twk`, `tiu`, `tkp`; default berisi skor pengguna ditambah beberapa peserta contoh yang dapat diubah) dan kebutuhan. Langkah: (1) saring yang memenuhi kategori terpilih (§7.3); (2) urutkan menurun menurut total, lalu `tie_break_order` (`tkp`, `tiu`, `twk`); (3) potong pada `batas_peserta_skb`. **Bila nilai sama pada batas peringkat setelah seluruh pembanding**, tampilkan "Seri pada batas peringkat; aturan lanjutan tidak ada pada Research Pack—periksa ketentuan resmi", dan tandai semua peserta seri tersebut.
- Pesan tetap: peringkat dan kuota asli ditentukan panitia berdasarkan seluruh peserta nyata (R-04).

### 10.4 Nilai akhir

- Masukan: skor SKD (otomatis dari sesi terakhir atau manual), skor tiap komponen SKB profil, profil SKB aktif.
- `skb_centi` dan `final_centi` menurut §10.1; bobot dari `SkbProfile` (`skd_weight`, `skb_weight`, `weight_in_skb`).
- **Pembanding saat nilai akhir sama:** urutan `final_score.tie_break_order` (`skd_cumulative`, `tkp`, `tiu`, `twk`, `ipk`, `usia_tertinggi`); pengguna dapat memasukkan nilai pembanding untuk dua peserta hipotetis dan melihat siapa unggul pada pembanding mana.
- Tampilkan rumus dan langkah hitung.

### 10.5 Vektor uji kalkulator (wajib lulus)

| ID | Masukan | Keluaran yang diharapkan |
|---|---|---|
| K-01 | TIU benar 23 | TIU = 115 |
| K-02 | TWK 70, TIU 80, TKP 165, kategori `umum` | Tidak memenuhi (TKP 165 < 166); pemeriksaan TWK dan TIU lulus |
| K-03 | TWK 80, TIU 90, TKP 160, `umum` | Tidak memenuhi (hanya TKP gagal) |
| K-04 | TWK 65, TIU 80, TKP 166, `umum` | Memenuhi (batas tepat) |
| K-05 | TWK 60, TIU 85, TKP 170 (total 315), `cumlaude` | Memenuhi (TIU ≥ 85 dan total ≥ 311) |
| K-06 | TWK 100, TIU 84, TKP 230 (total 414), `cumlaude` | Tidak memenuhi (TIU 84 < 85) |
| K-07 | TWK 20, TIU 60, TKP 206 (total 286), `disabilitas` | Memenuhi (TIU ≥ 60 dan total ≥ 286) |
| K-08 | TWK 100, TIU 59, TKP 200 (total 359), `papua` | Tidak memenuhi (TIU 59 < 60) |
| K-09 | Kebutuhan 4 / 5 / 10 | Batas peserta SKB 12 / 15 / 30 |
| K-10 | SKD 380, SKB 420, bobot 0,4/0,6 | Nilai akhir 404,00 |
| K-11 | SKD 350, SKB 400, bobot 0,4/0,6 | Nilai akhir 380,00 |
| K-12 | A(SKD 400, SKB 410) dan B(SKD 380, SKB 430) | A = 406,00; B = 410,00; B lebih tinggi |
| K-13 | SKD 333,33 dan SKB 77,77, bobot 0,4/0,6 | Nilai akhir 179,99 (133,332 + 46,662 = 179,994 → dibulatkan 179,99) |
| K-14 | Pemeringkatan: tiga peserta total sama 400; TKP 170/165/165; TIU 80/85/80 | Urutan 1: TKP 170; 2: TKP 165 TIU 85; 3: TKP 165 TIU 80 |
| K-15 | Pemeringkatan: dua peserta identik total/TKP/TIU/TWK pada batas peringkat | Tanda "seri pada batas peringkat" untuk keduanya |
| K-16 | Komposit: SKD 400; komponen CAT 80, assessment 70, praktik 90 dengan `weight_in_skb` 0,5/0,25/0,25 | SKB = 80×0,5 + 70×0,25 + 90×0,25 = 80,00; final = 400×0,4 + 80×0,6 = 208,00 |

> K-13 menguji pembulatan setengah-naik dan aritmetika berskala. Hasil K-05 dan K-07 memeriksa bahwa `null` pada TWK/TKP tidak membuat pemeriksaan dilewati secara keliru dan bahwa kumulatif tetap dievaluasi.

### 10.6 Vektor uji skoring sesi

| ID | Skenario | Diharapkan |
|---|---|---|
| S-01 | TWK: 30 butir, 20 benar, 5 salah, 5 kosong | skor 100, max 150, `answered` 25, `blank` 5 |
| S-02 | TKP: 45 butir dengan skor opsi terpilih: 20 butir × 5, 15 × 4, 5 × 3, 3 × 2, 2 kosong | 100 + 60 + 15 + 6 + 0 = 181 |
| S-03 | Semua kosong | Seluruh subtes 0; `total_score` 0; tidak ada nilai negatif |
| S-04 | Jawaban diubah lima kali pada satu butir | Hanya jawaban akhir dinilai; `answer_changes = 4` setelah jawaban pertama |
| S-05 | Total simulasi penuh: TWK 100 + TIU 120 + TKP 181 | 401 dari 550 |
| S-06 | Autosubmit saat waktu habis dengan 10 butir belum dijawab | Butir kosong bernilai 0; `finish_reason = 'autosubmit_waktu_habis'` |
| S-07 | Mini-test: TWK 6 (4 benar), TIU 7 (5 benar), TKP 9 (skor 36) | TWK 20/30, TIU 25/35, TKP 36/45; proyeksi kasar TWK 100, TIU 125, TKP 180 |

---

## 11. Profil dan konfigurasi dalam alur simulasi

1. **Pemilih profil:** pengguna memilih `ExamProfile` (default `settings.default_exam_profile_id`) dan **kategori formasi** (default dari `UserProfile`). Keduanya dikunci pada saat sesi dimulai (A-13).
2. **Salinan beku:** `exam_profile_snapshot` menyimpan salinan lengkap profil saat mulai; pengeditan profil sesudahnya tidak mengubah sesi (F05-AC11, F18-AC5).
3. **Badge profil** tampil di layar ujian dan hasil dengan tahun berlaku dan status baseline (F18-AC6).
4. **Validasi profil** sebelum dipakai: aturan V-27/V-28 (DATA-SCHEMA §9) dijalankan; profil tidak valid tidak dapat dipilih.

---

## 12. Antarmuka engine (kontrak tingkat tinggi)

```ts
// exam-profile.ts
validateExamProfile(p): Result
evaluateCategory(result: SessionResult, rule: FormationCategoryRule): CategoryResult
// scoring.ts
scoreItem(item, question, profile): { score, max_score, correct, performance_ratio }
scoreSession(session, questions, profile, clock): SessionResult
// selection.ts
selectSession(params): { items, warnings } | throws BankInsufficient
// bank-capacity.ts
computeBankCapacity(qindex, catalog, profile, skbProfile?): BankCapacity
// cat-session.ts
reduce(state: Session, action: Action, clock: Clock): { state: Session; effects: Effect[] }
// timer.ts
remainingMs(session, clock): number
isExpired(session, clock): boolean
// calculators.ts
calcSkd(input, profile): SkdCalcResult
skbQuota(vacancy, profile): number
rankSkbParticipants(participants, vacancy, category, profile): RankedList
calcFinal(skd, components, skbProfile, rounding): FinalResult
compareTieBreak(a, b, order): number
```

Semua fungsi murni; kesalahan konfigurasi dilempar sebagai `ConfigError` berkode (bukan `null` diam-diam).

---

## 13. Asumsi dan pertanyaan terbuka (dokumen ini)

| ID | Asumsi | Dampak |
|---|---|---|
| CAT-A1 | Urutan soal `by_subtest` (TWK → TIU → TKP) adalah desain latihan, bukan klaim tentang CAT BKN. | UX, konfigurasi `ui.order` |
| CAT-A2 | `allow_clear_answer = false` pada simulasi adalah rancangan untuk meniru pembatasan umum; tidak diklaim resmi. | UX |
| CAT-A3 | Bobot relevansi jabatan–topik SKB (`position-topic-map.json`) adalah rancangan latihan. | SKB |
| CAT-A4 | Diagnostik memakai pola kesulitan bergantian (sedang + mudah/sulit). | Perencana |
| CAT-A5 | Tidak ada jeda (pause) pada simulasi bertimer `hard`. | Pengguna |
| CAT-A6 | Pengumuman a11y timer pada 30/10/5/1 menit. | A11y |

Tidak ada pertanyaan terbuka yang menghalangi pembangunan.

---

## 14. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari SPEC-CAT |
|---|---|
| `SPEC-ANALYTICS.md` | Definisi `performance_ratio`, hasil sesi, kapasitas bank, mode diagnostik sebagai masukan perencana |
| `UX-SPEC.md` | Status navigasi (§8.1), dialog konfirmasi (§8.4), pintasan (§8.5), halaman hasil (§9), lobi dengan kapasitas bank (SC-06) |
| `CONTENT-PIPELINE.md` | `computeBankCapacity` sebagai dasar `bank:check` (SC-05), syarat kolam (SC-04), `position-topic-map.json` |
| `TEST-PLAN.md` | Aturan SC-01…SC-21, kasus tepi E-01…E-15, vektor K-01…K-16 dan S-01…S-07 |
| `ROADMAP.md` | Urutan: rng → exam-profile → scoring → timer → cat-session → selection → bank-capacity → calculators → UI |
| `CLAUDE.md` | Larangan angka ujian tertulis keras; reducer murni; `clock` suntikan |

---

**Akhir SPEC-CAT.md.** Dokumen berikutnya: `SPEC-ANALYTICS.md`.
