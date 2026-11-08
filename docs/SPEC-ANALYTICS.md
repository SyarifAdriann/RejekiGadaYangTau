# SPEC-ANALYTICS — Analitik, Penaksir, Pelatih Waktu, SRS, Perencana

| Atribut | Nilai |
|---|---|
| Dokumen | `docs/SPEC-ANALYTICS.md` (5 dari 10 dokumen blueprint) |
| Versi | 1.0 |
| Tanggal | 7 November 2026 |
| Status | Draf untuk persetujuan pemilik produk |
| Bergantung pada | `PRD.md` (F-09…F-15), `DATA-SCHEMA.md` (§5.4–5.10, §4.8), `SPEC-CAT.md` (§7, §3.5, SC-05) |
| Modul kode | `src/engine/{analytics,estimator,time-coach,srs,planner,streak}.ts`, `src/features/{analytics,planner,flashcards,practice}` |

**Cara membaca.** Semua algoritma di sini deterministik, murni, dan menerima `clock` suntikan. Konstanta bernama (`HALF_LIFE_DAYS`, `N_MIN`, dst.) hidup di satu berkas `src/engine/analytics-config.ts` dan **diekspos sebagai konfigurasi**, bukan tersebar. Nilai awal adalah **parameter rancangan** (bukan ketentuan resmi) dan dapat dikalibrasi tanpa mengubah logika. Aturan bernomor `AN-xx` dirujuk TEST-PLAN.

---

## 1. Sumber data dan prinsip

| Sumber | Store | Dipakai untuk |
|---|---|---|
| Jawaban akhir per butir | `attempts` | Akurasi, waktu, bank kesalahan |
| Sesi | `sessions` | Riwayat skor, tren, penaksir |
| Kemajuan topik | `topic_progress` | Penyelesaian kurikulum, perencana |
| Log belajar | `study_log` | Streak, evaluasi mingguan, pomodoro |
| Butir ulangan | `srs_items`, `error_bank` | Ulangan berjarak |
| Konten | `qindex`, katalog topik, profil ujian | Bobot kepentingan topik, target waktu |

**Prinsip.**
1. **Jujur terhadap keterbatasan data.** Dengan data sedikit, tampilkan "data belum cukup", bukan angka yang tampak pasti (P-7, RK-12).
2. **Dapat ditelusuri.** Setiap angka dapat dirunut ke sesi sumbernya (F09-AC6).
3. **Tanpa efek samping.** Fungsi analitik membaca data dan mengembalikan hasil; penulisan dilakukan oleh fitur.
4. **Lokal dan deterministik.** Hasil sama untuk data dan `clock` yang sama.

### 1.1 Konstanta (nilai awal, dapat dikonfigurasi)

| Konstanta | Nilai awal | Makna |
|---|---:|---|
| `HALF_LIFE_DAYS` | 14 | Paruh waktu bobot kekinian |
| `PRIOR_ALPHA`, `PRIOR_BETA` | 1, 1 | Prior akurasi topik |
| `N_MIN_TOPIC` | 8 | Jumlah jawaban minimum agar topik "cukup data" |
| `ESTIMATOR_MIN_SIMS` | 3 | Simulasi penuh minimum untuk penaksir (M) |
| `ESTIMATOR_MAX_SIMS` | 5 | Simulasi terakhir yang dipakai (K) |
| `SIGMA_FLOOR_RATIO` | 0,04 | Lantai simpangan = 4% skor maksimum |
| `P_BERPELUANG` | 0,75 | Ambang kategori "berpeluang" |
| `P_MENDEKATI` | 0,40 | Ambang kategori "mendekati" |
| `STREAK_MIN_FOCUS_MIN` | 15 | Menit fokus agar hari dihitung |
| `STREAK_MIN_QUESTIONS` | 10 | Soal dijawab agar hari dihitung |
| `SRS_NEW_PER_DAY` | 20 | Butir baru per hari (dari `settings.new_srs_per_day`) |
| `SRS_MAX_REVIEWS_PER_DAY` | 100 | Batas ulangan per hari |
| `SLOW_FACTOR` | 2,0 | Faktor "terlalu lambat" untuk Bank Kesalahan |
| `FAST_FACTOR` | 0,4 | Faktor "terlalu cepat" untuk deteksi gegabah |

---

## 2. Metrik dasar

### 2.1 Kinerja butir

`performance_ratio` (dihitung saat sesi dinilai dan disimpan pada `Attempt`): `benar_salah` → 1 atau 0; `tkp_bobot` → `skor / 5`; kosong → 0.

### 2.2 Akurasi topik (dihaluskan, berbobot kekinian)

Untuk topik `t` dengan atribusi layak (§2.4) `i = 1..n`, usia jawaban `a_i` (hari penuh) dan rasio `p_i`:

```
w_i      = 0.5 ^ (a_i / HALF_LIFE_DAYS)
acc_t    = ( Σ w_i · p_i + PRIOR_ALPHA ) / ( Σ w_i + PRIOR_ALPHA + PRIOR_BETA )
n_eff_t  = Σ w_i
```

- **`cukup_data(t)`** ⇔ `n ≥ N_MIN_TOPIC` (jumlah jawaban layak, tanpa pembobotan).
- Dengan prior 1/1, topik tanpa data bernilai 0,5 dan **tidak diperingkat** (AN-03).

### 2.3 Akurasi mentah (untuk tampilan)

`akurasi_mentah = Σ p_i / n` (tanpa penghalusan dan tanpa kekinian). Dipakai pada ringkasan sesi dan evaluasi mingguan; tidak dipakai untuk peringkat kelemahan.

### 2.4 Atribusi layak

**AN-01.** Sebuah `Attempt` **layak** untuk analitik bila: (i) soalnya ada pada konten aktif dan bukan `retired`; (ii) `attempt.key_revision ≥ question.key_revision` saat ini (kunci/opsi tidak berubah sejak itu); (iii) `mode ∈ {latihan, ujian_penuh, mini_test, diagnostik, kuis_penguasaan}` (mode `ulangan` dihitung pada SRS saja agar tidak menggandakan). Attempt tidak layak tetap tampil pada riwayat sesi tetapi tidak mempengaruhi akurasi, kelemahan, dan penaksir.

### 2.5 Kepentingan topik

Kepentingan topik `imp_t` = porsinya terhadap skor akhir:

- **SKD:** `imp_t = skd_weight × (n_s × w_t / Σ_{t'∈subtes s} w_{t'}) / total_soal`, dengan `n_s` jumlah soal subtes `s`, `w_t` bobot topik (SPEC-CAT §3.3), `total_soal` = jumlah soal profil (110 pada baseline). Pada `equal_per_topic`: TWK 10 topik → tiap topik 3/110 dari kepentingan SKD; TKP 4 topik → 11,25/110.
- **SKB** (bila `skb_track_enabled`): `imp_t = skb_weight × (w_t / Σ w)` dengan `w_t` dari bobot jabatan (SPEC-CAT §3.6).
- Bila jalur SKB nonaktif, `Σ imp = 1` hanya atas topik SKD (diskalakan ulang).

### 2.6 Skor kelemahan dan peringkat

```
weakness_t = (1 − acc_t) × imp_t
ranking    = topik dengan cukup_data(t), urut menurun menurut weakness_t
```

**AN-02.** Topik `dikuasai` (kuis penguasaan) tetap diperingkat menurut data jawabannya. **AN-03.** Topik dengan `cukup_data = false` ditampilkan di daftar terpisah "Perlu latihan lebih dulu (data belum cukup)" dan **tidak** masuk peringkat; perencana tetap memperlakukannya (§8.2).

### 2.7 Tren

- Hanya simulasi `ujian_penuh` dengan `exam_profile_id` yang sama dihitung.
- Seri: skor per subtes dan total, urut waktu.
- Rerata bergerak jendela 3; kemiringan = regresi linier kuadrat-terkecil atas ≤ 5 simulasi terakhir (butuh ≥ 3 titik; kemiringan ditampilkan sebagai "naik/stabil/turun" dengan ambang ±1% skor maksimum subtes per simulasi).
- Grafik dapat dibaca tanpa warna (penanda bentuk berbeda per subtes, F09-AC3).

### 2.8 Dasbor (F-09)

| Kartu | Definisi |
|---|---|
| Kurikulum | Jumlah topik per `TopicStatus` per modul dan total; persentase `dikuasai` dan `dikuasai + dilewati` ditampilkan **terpisah** (F09-AC1) |
| Riwayat simulasi | Daftar `ujian_penuh`/`mini_test`/`diagnostik`: tanggal, profil (tahun), skor per subtes, total, status ambang (F09-AC2) |
| Tren | §2.7 |
| Topik terlemah | 5 teratas dari peringkat §2.6, dengan akurasi, jumlah jawaban, waktu rata-rata, tautan ke latihan topik |
| Perlu data | Daftar §AN-03 |
| Pelatih waktu | Ringkasan §5 |
| Penaksir | Ringkasan §4 (dapat disembunyikan) |
| Ulangan hari ini | Jumlah butir jatuh tempo (§6) |

---

## 3. Bank Kesalahan

### 3.1 Aturan masuk

Saat sesi dinilai, untuk setiap butir (hanya mode `latihan`, `ujian_penuh`, `mini_test`, `diagnostik`; bukan `kuis_penguasaan` kecuali salah):

| Kondisi | `reasons` ditambah | Catatan |
|---|---|---|
| Salah (`benar_salah`) atau TKP dengan skor < 5 | `salah` | TKP skor 4 juga masuk dengan alasan `salah` tetapi bobot SRS "Sulit" (§6.3) |
| Benar tetapi `doubt = true` | `ragu` | |
| Benar dan `time_spent_ms > SLOW_FACTOR × target_ms` | `lambat` | `target_ms` dari §5.2 |
| Kosong pada simulasi penuh/mini-test | `kosong` | |

**AN-04.** Bila butir sudah ada, `wrong_count`, `doubt_count`, `slow_count`, `blank_count` bertambah; `last_wrong_at` hanya diperbarui oleh `salah`/`kosong`; `correct_streak = 0` pada `salah`/`kosong`.

### 3.2 Aturan keluar

**AN-05.** Butir berstatus `dikuasai` bila `correct_streak ≥ 3` **dan** `srs.interval_days ≥ 7`. Butir `dikuasai` keluar dari antrean ulangan harian tetapi tetap tersimpan dan dapat difilter; jika kemudian salah lagi, status kembali `aktif`.

`correct_streak` bertambah pada setiap jawaban benar tanpa `ragu` (di sesi apa pun, termasuk `ulangan`).

### 3.3 Catatan pengguna

Setiap butir Bank Kesalahan dapat diberi catatan singkat (`user_note`); catatan ikut ekspor (F12-AC4).

---

## 4. Penaksir kesiapan (F-10)

### 4.1 Prasyarat

**AN-06.** Penaksir hanya aktif bila ada ≥ `ESTIMATOR_MIN_SIMS` (3) simulasi `ujian_penuh` **selesai** dengan `exam_profile_id` yang sama dengan profil aktif. Selain itu: status `data_belum_cukup`, tanpa angka.

### 4.2 Statistik per subtes dan total

Ambil ≤ `ESTIMATOR_MAX_SIMS` (5) simulasi terbaru, urut dari terlama (indeks `j = 1..n`) dan skor `x_j` untuk subtes (atau total):

```
bobot_j = j                          # simulasi lebih baru berbobot lebih besar
mu      = Σ bobot_j · x_j / Σ bobot_j
s       = simpangan baku sampel tak bias (n − 1) dari x_j
sigma_p = max( s, SIGMA_FLOOR_RATIO × max_score ) × sqrt(1 + 1/n)     # simpangan prediktif
```

### 4.3 Probabilitas per pemeriksaan

Untuk setiap pemeriksaan non-null pada aturan kategori terpilih (SPEC-CAT §7.3), dengan ambang `T`:

```
z       = (T − mu) / sigma_p
P_check = 1 − Φ(z)
```

`Φ` dihitung dengan aproksimasi `erf` Abramowitz–Stegun 7.1.26 (galat ≤ 1,5·10⁻⁷):

```
erf(x) ≈ sign(x)·[ 1 − (((((a5·t + a4)·t + a3)·t + a2)·t + a1)·t)·exp(−x²) ],  t = 1/(1 + p·|x|)
a1=0.254829592, a2=−0.284496736, a3=1.421413741, a4=−1.453152027, a5=1.061405429, p=0.3275911
Φ(z) = 0.5 · (1 + erf(z/√2))
```

### 4.4 Gabungan dan kategori

```
P_all = Π P_check                 # asumsi independen; konservatif bila subtes berkorelasi positif
kategori = 'berpeluang'  jika P_all ≥ P_BERPELUANG
           'mendekati'   jika P_MENDEKATI ≤ P_all < P_BERPELUANG
           'belum_siap'  selainnya
pembatas = pemeriksaan dengan P_check terkecil
```

**AN-07.** UI **tidak** menampilkan `P_all` sebagai persentase. UI menampilkan: kategori (label + ikon, bukan hanya warna), **selisih** `mu − T` per pemeriksaan (poin di atas/bawah ambang), **rentang skor** `mu ± sigma_p` per subtes, pemeriksaan pembatas, dan tren (naik/stabil/turun).

### 4.5 Batasan wajib ditampilkan (F10-AC3)

Teks tetap pada kartu penaksir: "Perkiraan ini hanya berdasarkan simulasi latihan Anda pada profil [nama profil, tahun]. Soal latihan bukan soal asli, tingkat kesulitannya tidak dikalibrasi terhadap ujian resmi, dan perkiraan ini tidak memperhitungkan persaingan atau peringkat SKB. Bukan jaminan." Pengguna dapat menyembunyikan penaksir di Pengaturan (F10-AC4).

### 4.6 Vektor uji penaksir (kategori `umum`; ambang TWK 65, TIU 80, TKP 166)

Toleransi pada `P`: ±0,005. `max_score`: TWK 150, TIU 175, TKP 225.

| ID | Skor simulasi (lama → baru) | `mu` / `sigma_p` | `P_check` (TWK/TIU/TKP) | `P_all` | Kategori |
|---|---|---|---|---:|---|
| E-1 | TWK 90,95,100,105,110 · TIU 100,105,110,100,115 · TKP 170,175,180,175,185 | TWK 103,33/8,66 · TIU 107,67/7,67 · TKP 179,00/9,86 | 1,0000 / 0,9998 / 0,9063 | 0,906 | `berpeluang` |
| E-2 | TWK dan TIU seperti E-1 · TKP 155,160,165,170,175 | TKP 168,33/9,86 | 1,0000 / 0,9998 / 0,5935 | 0,593 | `mendekati`; pembatas TKP |
| E-3 | TWK 50,55,60 · TIU 60,65,70 · TKP 140,150,145 | TWK 56,67/6,93 · TIU 66,67/8,08 · TKP 145,83/10,39 | 0,1145 / 0,0495 / 0,0262 | 0,0001 | `belum_siap` |
| E-4 | Hanya 2 simulasi | — | — | — | `data_belum_cukup` |
| E-5 | TWK 70,65,75 · TIU 80,85,75 · TKP 160,170,165 | TWK 70,83/6,93 · TIU 79,17/8,08 · TKP 165,83/10,39 | 0,8001 / 0,4589 / 0,4936 | 0,181 | `belum_siap` |
| E-6 | Kategori `cumlaude` (TIU ≥ 85, kumulatif ≥ 311) · TIU 100,105,110,100,115 · total 330,340,350,345,360 | TIU 107,67/7,67 · total 349,33/24,10 | TIU 0,9984 · kumulatif 0,9442 | 0,943 | `berpeluang` |

> Pada E-6 hanya pemeriksaan non-null (TIU dan kumulatif) yang masuk `P_all` (SPEC-CAT §7.3). `sigma_p` total memakai `max_score` 550 sehingga lantai = 22.

---

## 5. Pelatih waktu (F-11)

### 5.1 Baseline

Rata-rata keseluruhan: `durasi_detik / jumlah_soal` (100 menit/110 soal ≈ 54,5 detik).

### 5.2 Target per butir

```
bobot_subtes (awal): twk = 0,80 ; tiu = 1,30 ; tkp = 0,95        # rancangan, dapat diubah di konfigurasi
satuan  = durasi_detik / Σ_s ( jumlah_soal_s × bobot_s )
target_subtes_s = satuan × bobot_s                               # detik per soal
faktor_kesulitan: mudah = 0,80 ; sedang = 1,00 ; sulit = 1,25
target_butir = question.target_seconds  jika ada
               selain itu  target_subtes_s × faktor_kesulitan
```

Nilai baseline: TWK ≈ 42,8 s; TIU ≈ 69,5 s; TKP ≈ 50,8 s (sedang). Pada profil lain, dihitung ulang dari profil.

**AN-08.** Bobot subtes dan faktor kesulitan adalah rancangan latihan dan berlabel demikian; tidak diklaim dari ketentuan resmi. Target dapat diatur pengguna per subtes (F11-AC1).

### 5.3 Analisis pascasimulasi (F11-AC2)

Untuk setiap subtes dan topik: `rasio = waktu_rata_rata / target`.

| Rasio | Label |
|---|---|
| ≤ 0,75 | cepat |
| 0,75–1,15 | sesuai |
| 1,15–1,50 | agak lambat |
| > 1,50 | lambat |

- **Penyedot waktu:** butir dengan `time_spent_ms > 2 × target_butir`; tampilkan 5 teratas.
- **Gegabah:** butir salah dengan `time_spent_ms < FAST_FACTOR × target_butir`.
- **Ambang keputusan:** `lewati_setelah = round(1,5 × target_butir)` detik (disebut sebagai "batas keputusan").

### 5.4 Saran strategi

Aturan sederhana yang menghasilkan teks Indonesia dari templat (tersimpan di `src/ui/strings.id.ts`):

| Kondisi | Saran |
|---|---|
| TIU numerik `lambat` dan akurasi < 60% | "Pada TIU numerik, tandai ragu-ragu dan lanjutkan setelah ±{lewati_setelah} detik; kembali bila waktu tersisa." |
| TIU figural `lambat` | "Pindai pola dalam 3–5 detik, uji satu aturan sederhana dulu, lalu lanjutkan jika belum cocok." (Bab 5 §5.6) |
| TKP `sesuai` tetapi akurasi rendah | "Waktu sudah cukup; fokus pada logika pilihan: legalitas, kewenangan, kepentingan publik." (Bab 6 §6.8) |
| Banyak butir `gegabah` | "Banyak jawaban salah diberikan terlalu cepat; baca opsi sampai akhir sebelum menjawab." |
| Waktu habis dengan banyak butir kosong | "Gunakan pos waktu: pada 25/50/75% waktu, targetkan nomor soal tertentu (lihat tabel kecepatan)." |

### 5.5 Pos kecepatan (pacing)

Untuk simulasi penuh, tabel pos pada 25%, 50%, 75% waktu: jumlah butir yang seharusnya sudah diselesaikan = `round(fraksi × jumlah_soal)`; pada hasil dibandingkan dengan kemajuan nyata (butir yang dijawab pada waktu tersebut dari `first_answered_at`).

### 5.6 Penunjuk waktu pada latihan (opsional)

Penunjuk halus: netral hingga 100% target, kuning-bertanda "mendekati batas" pada 100–150%, merah-bertanda "melewati batas" pada > 150%; selalu disertai teks (bukan hanya warna). Dapat dimatikan.

---

## 6. Pengulangan berjarak (F-12, F-15)

### 6.1 Butir

`SrsItem` (DATA-SCHEMA §5.7): `kind ∈ {question, card}`, `ease_factor`, `interval_days`, `repetitions`, `lapses`, `due_date` (tanggal kalender lokal), `state`.

### 6.2 Algoritma (SM-2 yang dimodifikasi)

Nilai awal butir baru: `ease_factor = 2,5`, `interval_days = 0`, `repetitions = 0`, `lapses = 0`, `state = 'baru'`.

Penilaian `g ∈ {0 Lagi, 1 Sulit, 2 Baik, 3 Mudah}`; `prev = interval_days` sebelum pembaruan; pembulatan setengah-naik.

| g | `lapses` | `repetitions` | `ease_factor` | `interval_days` baru | `state` |
|---|---|---|---|---|---|
| 0 Lagi | +1 | 0 | `max(1,3; ease − 0,20)` | 1 | `ulang` |
| 1 Sulit | — | +1 | `max(1,3; ease − 0,15)` | rep=1 → 1; selain itu `max(prev + 1; round(prev × 1,2))` | `belajar` |
| 2 Baik | — | +1 | tetap | rep=1 → 1; rep=2 → 3; selain itu `max(prev + 1; round(prev × ease))` | `belajar` |
| 3 Mudah | — | +1 | `min(2,8; ease + 0,10)` | rep=1 → 3; rep=2 → 6; selain itu `max(prev + 1; round(prev × ease × 1,3))` | `belajar` |

`ease` pada kolom interval memakai nilai **setelah** pembaruan baris itu. `due_date = tanggal_lokal_hari_ini + interval_days` (aritmetika komponen tanggal kalender; tidak memakai milidetik, aman terhadap DST). Butir berstatus `dikuasai` bila `interval_days ≥ 21` dan `repetitions ≥ 4` (tetap dijadwalkan).

### 6.3 Pemetaan hasil jawaban ke nilai `g`

| Situasi | `g` |
|---|---|
| Salah, kosong, atau TKP skor ≤ 3 | 0 |
| TKP skor 4 | 1 |
| Benar tetapi `doubt = true`, atau waktu > `1,5 × target` | 1 |
| Benar, tanpa ragu, waktu sewajarnya | 2 |
| Benar, tanpa ragu, waktu < `0,6 × target` | 3 |
| Flashcard | nilai langsung dari tombol pengguna: Lagi/Sulit/Baik/Mudah |

### 6.4 Kuota harian dan urutan

- **Baru:** butir baru diperkenalkan ≤ `SRS_NEW_PER_DAY` (20) per hari (gabungan soal dan kartu, berselang-seling).
- **Ulangan:** ≤ `SRS_MAX_REVIEWS_PER_DAY` (100) per hari.
- **Urutan antrean:** `due_date` terlama dahulu; lalu `lapses` terbanyak; lalu skor kelemahan topik terbesar (§2.6).
- **Tertinggal:** butir yang terlambat tetap `due`; tidak dijadwalkan ulang otomatis; tampil di puncak antrean.
- **Gelombang ulang dalam sesi:** butir dengan `g = 0` dimunculkan lagi di akhir sesi yang sama (sekali) sebelum sesi ditutup.

### 6.5 Ketahanan (F12-AC5)

**AN-09.** `due_date` berupa tanggal kalender lokal; perubahan zona waktu perangkat tidak menggeser butir (butir yang jatuh tempo "hari ini" tetap hari ini sesuai tanggal lokal saat ini). Impor progres menyalin `due_date` apa adanya. "Hari ini" dihitung dari `clock.now()` dan zona waktu perangkat saat itu.

### 6.6 Vektor uji SRS (awal: ease 2,5; interval 0)

| ID | Urutan `g` | Hasil setelah tiap langkah: (ease, interval, repetitions, lapses) |
|---|---|---|
| R-1 | 2, 2, 2, 2 | (2,50; 1; 1; 0) → (2,50; 3; 2; 0) → (2,50; 8; 3; 0) → (2,50; 20; 4; 0) |
| R-2 | 3, 3, 3 | (2,60; 3; 1; 0) → (2,70; 6; 2; 0) → (2,80; 22; 3; 0) |
| R-3 | 2, 2, 0, 2, 2 | …(2,50; 3; 2; 0) → (2,30; 1; 0; 1) → (2,30; 1; 1; 1) → (2,30; 3; 2; 1) |
| R-4 | 1, 1, 1 | (2,35; 1; 1; 0) → (2,20; 2; 2; 0) → (2,05; 3; 3; 0) |
| R-5 | 0 × 10 | ease turun 2,30; 2,10; 1,90; 1,70; 1,50; 1,30; lalu tetap 1,30 (batas bawah); interval selalu 1; `lapses` = 10 |

Catatan R-1: pada langkah ke-3, `round(3 × 2,5)` = `round(7,5)` → 8 (setengah-naik).

---

## 7. Streak, pomodoro, dan log belajar (F-14)

### 7.1 Hari aktif

**AN-10.** Suatu hari kalender lokal **aktif** bila ada setidaknya satu dari: (a) `focus_minutes ≥ STREAK_MIN_FOCUS_MIN` (15); (b) `questions_answered ≥ STREAK_MIN_QUESTIONS` (10); (c) satu simulasi selesai; (d) satu topik berstatus `dikuasai` pada hari itu.

### 7.2 Streak

- `streak` = jumlah hari aktif **berturutan** berakhir hari ini atau kemarin (hari ini yang belum aktif tidak memutus streak sampai hari berganti; tampil "hari ini belum").
- **Hari libur:** bila `streak_rest_day_enabled`, pengguna dapat menandai hingga **1 hari libur per 7 hari bergulir**; hari libur tidak menambah dan tidak memutus streak. Hari tanpa aktivitas dan bukan libur memutus streak.
- Tampilkan `streak_saat_ini` dan `streak_terpanjang`. Tidak ada hukuman, peringatan menakutkan, atau penghitung mundur menekan.

### 7.3 Pomodoro

- **Fase:** `idle`, `fokus`, `istirahat_pendek`, `istirahat_panjang`, `jeda`. Default 25/5; istirahat panjang 15 setelah 4 siklus (dari `settings.pomodoro`).
- **Berbasis tenggat:** setiap fase menyimpan `phase_deadline_at`; sisa waktu = `deadline − now` (sama dengan prinsip timer ujian). Status disimpan di `meta['pomodoro_state']` sehingga bertahan muat ulang.
- **Pencatatan:** fase `fokus` yang selesai menambah `focus_minutes` (durasi penuh) dan `pomodoros_completed` pada `study_log` hari itu. Fase yang dihentikan sebelum selesai menambah `focus_minutes` sebesar menit penuh yang telah berlalu (dibulatkan ke bawah) tetapi **tidak** menambah `pomodoros_completed`.
- **Pemberitahuan:** hanya pengingat dalam aplikasi (visual + opsional bunyi/getar). Bunyi hanya setelah ada interaksi pengguna sebelumnya (kebijakan autoplay); **tanpa izin notifikasi sistem** (F14-AC1). Opsional: Screen Wake Lock bila didukung dan diizinkan pengguna, tanpa mengganggu simulasi.

### 7.4 Aktivitas di log

Setiap sesi/belajar menulis aktivitas ke `study_log` (jenis, referensi, menit). Waktu baca topik dihitung dari penampilan halaman topik dalam keadaan terlihat, dibatasi maksimum 30 menit per kunjungan berurutan tanpa interaksi (mencegah waktu semu).

---

## 8. Rencana belajar (F-13)

### 8.1 Level 1 — Template (R1)

1. Pengguna memilih `PlanTemplate` (7/14/21/30 hari); **saran** berdasarkan sisa hari `D` bila `test_date` terisi:

| `D` (sisa hari sampai hari-H, tidak termasuk hari-H) | Saran |
|---|---|
| ≥ 28 | `plan-30-hari` |
| 20–27 | `plan-21-hari` |
| 12–19 | `plan-14-hari` |
| 7–11 | `plan-7-hari` (+ `D − 7` hari penyangga di awal: ulangan ringan dan diagnostik) |
| < 7 | `plan-7-hari` **dipadatkan**: pertahankan hari 1 (diagnostik), hari simulasi, dan hari terakhir (istirahat); isi hari lain dengan tugas template berprioritas tertinggi (§8.2) |

Bila `test_date` kosong, tidak ada saran; pengguna memilih sendiri (F13-AC3).

2. `start_date` default hari ini; hari template dipetakan ke tanggal kalender berurutan (hari libur template tetap hari libur).
3. Tugas dapat dicentang; hari terlewat ditandai "terlewat" tanpa menghapus progres (F13-AC2). Tugas bertaut langsung ke fitur (`PlanLink`).

### 8.2 Level 2 — Adaptif (R3)

**Masukan:** `today`, `test_date` (opsional), `daily_minutes` (M), `skb_track_enabled`, `topic_progress`, peringkat kelemahan (§2.6) atau hasil diagnostik, jumlah ulangan jatuh tempo, riwayat simulasi, tugas yang sudah selesai.

**Langkah:**

1. **Horizon.** `D = test_date − today` (hari). Bila tanpa tanggal: rencana bergulir 7 hari ke depan.
2. **Kapasitas harian.** Setiap hari `M` menit; setiap hari ke-7 dari awal rencana kapasitas `0,5 × M` (hari ringan); hari terakhir sebelum tes `min(M, 30)` menit hanya ulangan ringan dan checklist hari-H (tanpa materi baru).
3. **Blok tetap:**
   a. **Ulangan SRS** harian: `min(20, max(5, ceil(0,5 × jumlah_jatuh_tempo)))` menit bila ada butir jatuh tempo.
   b. **Diagnostik** pada hari pertama bila belum ada data cukup (< `N_MIN_TOPIC` jawaban pada ≥ 50% topik).
   c. **Simulasi penuh SKD:** setiap 7 hari dan satu simulasi **terakhir** pada `T−3` (bila `D ≥ 7`); hari sesudah simulasi menerima tugas "Tinjau hasil simulasi" (30 menit). Bila `M < 130`, simulasi menempati hari itu sendiri (100 menit) dan peninjauan di hari berikutnya.
   d. **Simulasi SKB** (bila jalur SKB aktif dan `D ≥ 10`): satu pada `T−5`.
4. **Tugas variabel** (sisa kapasitas), disusun dari daftar kandidat:
   - **Belajar topik** (`link: topic`) untuk topik yang belum `dikuasai`/`dilewati`, `est_minutes` dari katalog.
   - **Latihan topik** (`link: practice`, 10 soal ≈ 15 menit) untuk topik dengan `weakness` tinggi atau data kurang.
   - **Kuis penguasaan** (≈ 5 menit) setelah topik selesai dipelajari.
   - **Lab SKB** (jalur SKB aktif).
5. **Prioritas** `prio(tugas) = weakness_t_efektif × imp_t`, dengan `weakness_t_efektif = (1 − acc_t)` bila `cukup_data`, selain itu 0,5; dikalikan 0,3 untuk latihan pada topik `dikuasai`. Jalur SKB mendapat porsi menit: `skb_share = 0,30` bila `D < 14`, selain itu `0,40` dari kapasitas variabel.
6. **Alokasi greedy:** untuk setiap hari berurutan, isi kapasitas sisa dengan tugas prioritas tertinggi yang muat (`est_minutes ≤ sisa`); seri diputus menurut urutan modul/topik. Tugas "belajar" harus mendahului "latihan" dan "kuis" topik yang sama.
7. **Larangan materi baru:** pada `T−2` dan `T−1` tidak ada tugas "belajar topik" baru.
8. **Penjelasan:** setiap rencana menyertakan alasan ringkas per hari ("Prioritas: TIU numerik (akurasi 52%, bobot tinggi)").

**AN-11.** Rencana adaptif adalah fungsi deterministik dari masukan (tanpa acak). Dua kali pemanggilan dengan masukan sama menghasilkan rencana identik.

### 8.3 Susun ulang (F13-AC5)

Saat pengguna menekan "Susun ulang" (atau otomatis saat membuka rencana jika ada hari terlewat): tandai tugas lama yang belum selesai sebagai `terlewat`; jalankan §8.2 dari `today`; tambahkan entri `adaptation_log {at, reason, summary}` yang menjelaskan perubahan (mis. "2 hari terlewat; waktu yang tersisa dialokasikan ulang ke TIU numerik dan TKP").

### 8.4 Mode crash course

`D ≤ 7`: aktif otomatis dengan penanda; konten dibatasi pada: diagnostik, topik berprioritas tertinggi (maks. 3 per hari), ulangan SRS, simulasi penuh di `T−3`, dan hari-H. Pesan jujur: rencana 7 hari bukan pengganti belajar dari nol (Bab 11 §11B).

### 8.5 Tanpa tanggal tes

Rencana bergulir 7 hari memakai kapasitas harian dan prioritas yang sama; label "tanpa tenggat"; tidak ada saran template berbasis tanggal (R-07).

---

## 9. Evaluasi mingguan (F09-AC5)

- **Minggu:** Senin–Minggu menurut tanggal lokal; `week_start` = Senin.
- **Otomatis** (`WeeklyReview.auto`): akurasi mentah (§2.3) per `twk`, `tiu_verbal`, `tiu_numerik`, `tiu_figural`, `tkp` dari attempt layak pada minggu itu; rata-rata detik per soal; `blank_count` ("Soal yang ditinggalkan").
- **Perbandingan:** nilai minggu ini vs minggu lalu dengan selisih (poin persentase) dan panah/teks naik-turun.
- **Manual:** latihan coding selesai, query SQL berhasil, mini-case IT selesai (dapat terisi otomatis dari `lab_progress` yang selesai pada minggu itu, dapat dikoreksi), rata-rata jam tidur, fokus pekan depan.
- **Tindakan:** kolom teks per indikator; aplikasi menyarankan satu tindakan untuk indikator terlemah (dari §2.6 dan §5.4).
- Nilai kosong ditampilkan "—", bukan 0.

---

## 10. Kasus tepi dan integritas

| ID | Kasus | Perilaku |
|---|---|---|
| AN-E1 | Tidak ada data sama sekali | Dasbor menampilkan keadaan kosong dengan ajakan tes diagnostik |
| AN-E2 | Data hasil impor tanpa `Attempt` tetapi ada `sessions` | `attempts` direkonstruksi dari `sessions.items` bila `result` ada dan `Attempt` belum ada (migrasi/impor) |
| AN-E3 | Konten disegarkan; kunci soal berubah | Attempt lama tidak layak (§2.4) dan dikecualikan |
| AN-E4 | Soal dihapus (`retired`) | Attempt dikecualikan dari akurasi; sesi lama tetap menampilkan skor |
| AN-E5 | Profil ujian dikustomisasi (jumlah soal berubah) | Penaksir hanya memakai simulasi dengan `exam_profile_id` yang sama; target waktu dihitung dari profil aktif |
| AN-E6 | Jam perangkat berubah | `due_date` dan hari aktif tetap berbasis tanggal lokal; hari yang lompat tidak merusak data; anomali dicatat di log |
| AN-E7 | `test_date` di masa lalu | Perencana menganggap tanpa tanggal dan menampilkan pemberitahuan agar pengguna memperbarui tanggal |
| AN-E8 | Seluruh topik `dikuasai` | Rencana berisi simulasi, ulangan, dan latihan campuran |
| AN-E9 | Pembagian dengan nol (jumlah jawaban 0) | Fungsi mengembalikan `null`/"data belum cukup", tidak `NaN` |

---

## 11. Antarmuka engine (kontrak tingkat tinggi)

```ts
// analytics.ts
topicAccuracy(attempts, topicId, clock): { acc: number; n: number; n_eff: number; cukup_data: boolean }
rankWeakness(topics, attempts, importance, clock): { ranked: WeaknessRow[]; insufficient: string[] }
trend(sessions, profileId): TrendSeries
eligibleAttempt(attempt, question | null): boolean
// estimator.ts
estimateReadiness(sessions, profile, category): ReadinessResult | { status: 'data_belum_cukup' }
// time-coach.ts
targetSeconds(question, profile): number
analyzeSession(session, questions, profile): TimeCoachReport
// srs.ts
gradeFromAttempt(attempt, targetSeconds): 0 | 1 | 2 | 3
review(item, grade, clock): SrsItem
dueQueue(items, settings, weakness, clock): SrsItem[]
// planner.ts
suggestTemplate(daysLeft): string
instantiateTemplate(template, startDate, restDays): PlanRecord
buildAdaptivePlan(input): PlanRecord
// streak.ts
streak(studyLog, settings, clock): { current: number; longest: number; todayActive: boolean }
```

---

## 12. Asumsi dan pertanyaan terbuka (dokumen ini)

| ID | Asumsi | Dampak |
|---|---|---|
| AN-A1 | Seluruh konstanta §1.1, bobot subtes §5.2, dan parameter perencana §8.2 adalah rancangan latihan, dapat dikalibrasi. | Penaksir, pelatih waktu, perencana |
| AN-A2 | Penaksir memakai pendekatan normal dengan simpangan prediktif dan lantai; metode sederhana yang dapat diaudit lebih dipilih daripada model rumit. | Akurasi penaksir |
| AN-A3 | `P_all` sebagai hasil kali probabilitas independen (konservatif). | Kategori kesiapan |
| AN-A4 | Hari aktif streak memakai ambang 15 menit/10 soal. | Motivasi |
| AN-A5 | Satu hari libur per 7 hari bergulir. | Streak |

Tidak ada pertanyaan terbuka yang menghalangi pembangunan.

---

## 13. Keterkaitan dengan dokumen lain

| Dokumen | Diwarisi dari SPEC-ANALYTICS |
|---|---|
| `UX-SPEC.md` | Isi kartu dasbor (§2.8), kategori kesiapan + batasan (§4.4–4.5), label pelatih waktu (§5.3), ulangan harian (§6.4), streak/pomodoro (§7), rencana (§8), evaluasi mingguan (§9) |
| `CONTENT-PIPELINE.md` | `target_seconds` per soal (opsional), kebutuhan `est_minutes` topik, templat rencana |
| `TEST-PLAN.md` | Aturan AN-01…AN-11, vektor E-1…E-6 (penaksir), R-1…R-5 (SRS), kasus AN-E1…AN-E9 |
| `ROADMAP.md` | R1: dasbor dasar + template (L1); R3: seluruh dokumen ini |
| `CLAUDE.md` | Larangan menampilkan peluang sebagai persentase tunggal; konstanta di satu berkas konfigurasi |

---

**Akhir SPEC-ANALYTICS.md.** Dokumen berikutnya: `UX-SPEC.md`.
