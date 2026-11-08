# Bab 5 — TIU Figural: Penalaran Visual dan Pola Gambar

**Research Pack CPNS | Sasaran: fresh graduate S1 IT/Informatika/Sistem Informasi**  
**Tanggal akses sumber:** 6 November 2026  
**Status:** Materi latihan pedagogis; bukan klaim kisi-kisi resmi terbaru BKN.

> **Penting:** TIU secara umum mencakup kemampuan figural, tetapi rincian subtipe latihan seperti rotasi, pencerminan, analogi gambar, dan matriks tidak boleh disebut sebagai kisi-kisi resmi BKN kecuali diumumkan dalam dokumen seleksi tahun tertentu. Bab ini mengajarkan pola penalaran visual yang lazim dipakai dalam latihan psikometri dan tes kemampuan umum. Soal seluruhnya orisinal.

## 5.1 Tujuan belajar
1. Mengidentifikasi perubahan bentuk, arah, posisi, ukuran, jumlah, dan arsiran dalam rangkaian gambar.
2. Membedakan rotasi, refleksi, translasi, dan perubahan skala.
3. Menyelesaikan analogi visual, matriks 2×2/3×3, serta soal gambar yang berbeda sendiri.
4. Menjelaskan aturan pola secara tekstual sehingga dapat dikonversi menjadi SVG.
5. Menghindari kesalahan akibat hanya melihat satu ciri gambar.

## 5.2 Prasyarat
- Memahami kiri/kanan, atas/bawah, searah dan berlawanan arah jarum jam.
- Mengenali bangun dasar: garis, sudut, segitiga, persegi, lingkaran, panah, dan poligon.
- Tidak wajib memiliki kemampuan menggambar artistik.

## 5.3 Topik 1 — Transformasi: rotasi, refleksi, translasi, skala

### Tujuan belajar topik
- Menentukan pusat dan besar rotasi.
- Membedakan pencerminan horizontal, vertikal, dan diagonal.
- Melacak perpindahan objek tanpa mengubah orientasi.
- Mengidentifikasi perubahan ukuran yang proporsional.

### Penjelasan dari nol
Bayangkan sebuah panah pada jam. Jika panah diputar 90° searah jarum jam, ujungnya yang semula mengarah ke atas menjadi ke kanan. Bentuknya tidak berubah; hanya orientasinya.

**Rotasi** adalah pemutaran terhadap titik pusat. Sudut umum yang sering digunakan pada latihan adalah 90°, 180°, dan 270°. Rotasi 360° mengembalikan bentuk ke orientasi awal.

**Refleksi** adalah pencerminan terhadap garis. Cermin vertikal menukar sisi kiri dan kanan; cermin horizontal menukar sisi atas dan bawah. Objek asimetris membantu membedakan refleksi dari rotasi.

**Translasi** adalah perpindahan posisi tanpa mengubah arah, ukuran, atau bentuk. Contoh: titik bergeser dua kotak ke kanan.

**Dilatasi/skala** adalah pembesaran atau pengecilan proporsional terhadap pusat tertentu. Jika panjang sisi persegi menjadi dua kali, luasnya menjadi empat kali; jangan menyamakan skala panjang dan skala luas.

Analogi: memutar kertas, melihatnya di cermin, menggeser kertas di meja, dan memperbesar gambar pada layar adalah empat operasi berbeda.

### Fakta/aturan kunci
| Transformasi | Yang berubah | Yang tetap |
|---|---|---|
| Rotasi | Orientasi/sudut | Bentuk, ukuran, jarak antartitik dari pusat |
| Refleksi | Orientasi cermin/kiri-kanan atau atas-bawah | Bentuk dan ukuran |
| Translasi | Posisi | Orientasi, bentuk, ukuran |
| Dilatasi | Ukuran | Bentuk dan kesebangunan; bergantung pusat skala |

### Contoh soal berpembahasan
**Contoh 1 (mudah).** Panah mengarah ke atas. Setelah diputar 90° searah jarum jam, arah panah adalah …
- A. Kiri
- B. Kanan
- C. Bawah
- D. Tetap atas

**Kunci: B.** Putaran 90° searah jarum jam membawa atas ke kanan. A adalah rotasi 90° berlawanan arah jarum jam; C adalah 180°; D tidak mengalami rotasi.

**Contoh 2 (sedang).** Huruf F kapital sederhana dicerminkan pada garis vertikal. Ciri yang paling tepat adalah …
- A. Batang tegak tetap di kiri dan palang tetap mengarah kanan
- B. Bentuk menjadi terbalik kiri-kanan
- C. Bentuk diputar 180°
- D. Ukurannya menjadi dua kali

**Kunci: B.** Refleksi vertikal membalik kiri-kanan. C menghasilkan orientasi berbeda karena juga membalik atas-bawah. A sama dengan bentuk semula; D adalah skala.

**Contoh 3 (sulit).** Sebuah segitiga sama sisi bergeser tiga petak ke kiri, kemudian diputar 180° pada pusatnya. Operasi pertama dan kedua berturut-turut adalah …
- A. Refleksi lalu skala
- B. Translasi lalu rotasi
- C. Rotasi lalu refleksi
- D. Skala lalu translasi

**Kunci: B.** Pergeseran tanpa perubahan orientasi adalah translasi; pemutaran 180° adalah rotasi. Opsi lain menukar jenis operasi.

### Pola soal dan jebakan
- Jangan menyebut semua perubahan arah sebagai rotasi; bisa jadi refleksi.
- Gunakan objek asimetris (panah, huruf F, segitiga dengan titik) untuk membedakan transformasi.
- Perhatikan apakah pusat rotasi tetap atau objek berputar pada posisi yang berbeda.
- Hitung arah secara bertahap bila ada dua operasi berurutan.

### SPEC bank soal
- **Tipe:** identifikasi transformasi, transformasi berurutan, penentuan orientasi akhir.
- **Distribusi kesulitan:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** menukar arah jarum jam; mengira refleksi sebagai rotasi; lupa operasi pertama; mengubah ukuran padahal translasi.
- **Lima soal orisinal untuk generator:**
  1. Panah bawah diputar 90° berlawanan arah jarum jam. Kunci: kanan.
  2. Titik berpindah dari (2,3) ke (5,3). Operasi: translasi (+3,0).
  3. Bentuk asimetris dicerminkan terhadap sumbu-Y. Aturan: x berubah tanda, y tetap.
  4. Persegi sisi 2 diperbesar dengan faktor 3. Sisi akhir 6; luas awal 4 dan luas akhir 36.
  5. Panah atas diputar 90° searah jarum jam lalu 180°. Arah akhir kiri.

### Kuis penguasaan (5 soal)
1. Panah kanan diputar 180°. **Kunci:** kiri. Penjelasan: arah berlawanan setelah setengah putaran.
2. Objek dipindah tanpa berubah bentuk/arah. **Kunci:** translasi.
3. Pencerminan terhadap sumbu-X mengubah koordinat apa? **Kunci:** tanda y.
4. Faktor skala panjang 2 mengubah luas bangun serupa menjadi berapa kali? **Kunci:** 4 kali.
5. Panah atas diputar 270° searah jarum jam. **Kunci:** kiri. Penjelasan: setara 90° berlawanan arah jarum jam.

## 5.4 Topik 2 — Serial gambar, jumlah elemen, dan perubahan atribut

### Tujuan belajar topik
- Memisahkan pola bentuk, jumlah, posisi, arah, dan arsiran.
- Mendeteksi pola bertambah/berkurang dan siklus berulang.
- Melacak beberapa aturan yang berjalan bersamaan.

### Penjelasan dari nol
Pada serial gambar, gambar disusun dari kiri ke kanan. Tugas peserta adalah menemukan aturan yang mengubah gambar sebelumnya menjadi gambar berikutnya.

Jangan langsung menebak. Buat daftar ciri:
1. Jumlah objek.
2. Jenis objek.
3. Orientasi.
4. Posisi.
5. Ukuran.
6. Arsiran/warna.
7. Hubungan antarelemen.

Contoh: gambar 1 memiliki satu titik, gambar 2 dua titik, gambar 3 tiga titik. Aturannya mungkin penambahan satu titik. Namun jika setiap gambar juga berganti posisi titik dari atas ke bawah, ada dua aturan: jumlah bertambah dan posisi berpola.

### Fakta/aturan kunci
| Pola | Indikator | Cara uji |
|---|---|---|
| Aritmetis | Jumlah bertambah tetap | Hitung selisih |
| Siklus | Atribut bergilir A-B-C | Ulangi urutan |
| Alternasi | Dua aturan bergantian | Pisahkan posisi ganjil/genap |
| Akumulasi | Elemen lama dipertahankan dan ditambah | Bandingkan himpunan objek |
| Pengurangan | Elemen hilang teratur | Hitung sisa objek |
| Kombinasi | Dua gambar digabung | Uji operasi gabung, irisan, atau XOR visual |

### Contoh soal berpembahasan
**Contoh 1 (mudah).** Jumlah titik dalam tiga kotak berturut-turut adalah 2, 4, 6. Jumlah berikutnya …
- A. 7
- B. 8
- C. 9
- D. 10

**Kunci: B.** Selisih selalu +2. A mengubah selisih; C tidak genap; D melompat +4.

**Contoh 2 (sedang).** Arsiran berulang: kosong, setengah, penuh, kosong, setengah, … Kondisi berikutnya …
- A. Kosong
- B. Setengah
- C. Penuh
- D. Tidak beraturan

**Kunci: C.** Siklus tiga keadaan. A mengulang terlalu cepat; B tidak maju; D mengabaikan pola.

**Contoh 3 (sulit).** Jumlah segitiga pada gambar 1–4 adalah 1, 3, 6, 10. Jumlah gambar ke-5 menurut pola yang sama …
- A. 12
- B. 14
- C. 15
- D. 16

**Kunci: C.** Selisih +2, +3, +4, sehingga berikutnya +5: 10+5=15. Opsi lain tidak mengikuti kenaikan selisih.

### Pola soal & jebakan
- Satu gambar dapat memuat dua atau tiga pola sekaligus.
- Jangan fokus pada warna saja; hitung objek dan posisi.
- Pola pertumbuhan dapat memakai selisih bertingkat, bukan penambahan tetap.
- Pastikan urutan siklus dimulai dari gambar pertama, bukan gambar yang paling mudah dikenali.

### SPEC bank soal
- **Tipe:** melengkapi serial, menentukan aturan, menghitung objek, pola ganda.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** selisih pertama diulang padahal bertingkat; mengabaikan siklus; menghitung objek yang saling bertumpuk dua kali.
- **Lima soal orisinal:**
  1. Jumlah lingkaran 1,2,3,4; berikutnya 5.
  2. Arah panah atas-kanan-bawah-kiri; berikutnya atas.
  3. Arsiran 0%, 25%, 50%, 75%; berikutnya 100% (dalam model latihan).
  4. Jumlah sudut 3,4,5,6; berikutnya 7.
  5. Pola jumlah 2,5,9,14; berikutnya 20 karena selisih +3,+4,+5,+6.

### Kuis penguasaan (5 soal)
1. 3, 6, 9, 12, … **Kunci:** 15.
2. A-B-C-A-B-… **Kunci:** C.
3. 1, 4, 9, 16, … **Kunci:** 25 (kuadrat 1² sampai 5²).
4. Jumlah elemen 12, 10, 8, 6, … **Kunci:** 4.
5. Selisih 2, 4, 6, 8; pola bilangan 1, 3, 7, 13, … **Kunci:** 21 karena selisih berikutnya 10.

## 5.5 Topik 3 — Analogi gambar, matriks, dan gambar berbeda

### Tujuan belajar topik
- Menentukan hubungan transformasi antara pasangan gambar.
- Membaca pola pada baris dan kolom matriks.
- Memilih elemen yang tidak mengikuti aturan kelompok.
- Menerjemahkan aturan gambar menjadi instruksi SVG.

### Penjelasan dari nol
**Analogi gambar** memiliki struktur A berubah menjadi B; peserta mencari perubahan C menjadi pilihan yang sepadan. Aturan harus sama, bukan hasil gambarnya harus identik.

**Matriks figural** biasanya menampilkan kotak-kotak dengan satu bagian kosong. Aturan bisa berjalan per baris, per kolom, atau keduanya. Tes pertama aturan baris, kemudian kolom; jangan mengasumsikan semua matriks memakai aturan yang sama.

**Odd one out** meminta gambar yang tidak cocok dengan karakteristik kelompok. Cari invariant: jumlah sisi, jumlah titik, orientasi, simetri, atau hubungan bagian.

### Fakta kunci dan spesifikasi SVG
| Tipe | Representasi teks/SVG yang disarankan |
|---|---|
| Rotasi | Simpan shape dasar; terapkan `transform="rotate(deg cx cy)"` |
| Refleksi | Gunakan `scale(-1,1)` atau `scale(1,-1)` disertai translasi agar tetap dalam viewport |
| Translasi | Gunakan `translate(dx dy)` |
| Skala | Gunakan `scale(sx sy)` dengan titik pusat yang ditentukan |
| Matriks | Render setiap sel sebagai grup `<g>` dengan ukuran sel seragam |
| Jumlah objek | Gunakan array koordinat objek dan jumlah elemen yang eksplisit |

Catatan: teks di atas adalah spesifikasi implementasi, bukan SVG hasil render. Untuk menciptakan gambar ujian, gunakan bentuk vektor tanpa gambar raster agar tajam pada layar kecil.

### Contoh soal berpembahasan
**Contoh 1 (mudah).** Hubungan: gambar segitiga berubah menjadi segitiga yang sama tetapi diputar 180°. Gambar C adalah persegi dengan satu titik di pojok kiri atas. Setelah transformasi yang sama, titik berada di …
- A. Kiri atas
- B. Kanan atas
- C. Kanan bawah
- D. Tengah

**Kunci: C.** Rotasi 180° memindahkan kiri atas ke kanan bawah. B adalah refleksi horizontal; A tidak berubah; D translasi yang keliru.

**Contoh 2 (sedang).** Dalam matriks, setiap baris menambah satu garis: baris pertama 1, baris kedua 2, baris ketiga 3. Sel kosong pada baris ketiga harus berisi …
- A. Satu garis
- B. Dua garis
- C. Tiga garis
- D. Empat garis

**Kunci: C.** Aturan baris menunjukkan tiga garis untuk baris ketiga. Pengecoh mengulang jumlah dari baris lain atau menambah satu secara keliru.

**Contoh 3 (sulit).** Empat ikon memiliki jumlah sisi 3, 4, 5, dan 4; ikon mana yang paling mungkin berbeda jika tiga ikon lain mengikuti urutan poligon dengan satu sisi bertambah? **Kunci:** ikon bersisi 4 yang memutus urutan 3-4-5-6, jika opsi keempat adalah 6. Pembahasan menegaskan bahwa jawaban harus didasarkan pada aturan paling sederhana dan konsisten.

### Pola soal & jebakan
- Matriks dapat menggunakan aturan horizontal, vertikal, atau gabungan.
- Jangan memakai dua aturan berbeda hanya untuk memaksakan jawaban.
- Pada analogi, identifikasi operasi A→B sebelum melihat C.
- Pada odd-one-out, pilih sifat pembeda yang konsisten untuk tiga objek lain.

### SPEC bank soal
- **Tipe:** analogi visual, matriks, klasifikasi, elemen berbeda.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** aturan hanya cocok di satu baris; refleksi tertukar rotasi; objek dihitung ganda; pilihan hanya mirip secara estetis.
- **Lima soal orisinal:**
  1. Segitiga dengan titik di kiri atas diputar 90° searah jarum jam. Titik pindah kanan atas.
  2. Baris 1 memiliki 1 titik; baris 2 memiliki 2; baris 3 memiliki 3. Sel ketiga berisi 3 titik.
  3. Tiga poligon bersisi 3, 4, 5; prediksi keempat 6 sisi.
  4. Empat bentuk, tiga memiliki simetri lipat vertikal dan satu tidak. Kunci: bentuk tanpa simetri tersebut.
  5. Pasangan A→B menghapus satu titik; pasangan C harus menghapus satu titik juga, bukan mengubah warna.

### Kuis penguasaan (5 soal)
1. Apa yang harus dicari pertama pada analogi? **Kunci:** operasi A ke B.
2. Jika pola matriks konsisten per kolom, baris saja cukup? **Kunci:** tidak; uji kolom.
3. Invariant berarti … **Kunci:** sifat yang tetap.
4. SVG `rotate(180 cx cy)` melakukan … **Kunci:** rotasi 180° pada pusat (cx,cy).
5. Apa jebakan odd-one-out yang paling umum? **Kunci:** memilih berdasarkan rupa, bukan sifat logis yang konsisten.

## 5.6 Strategi waktu TIU Figural
1. Lakukan pemindaian umum selama 3–5 detik: jumlah, arah, posisi, bentuk, arsiran.
2. Uji satu aturan paling sederhana.
3. Jika tidak cocok pada semua gambar, uji pola kedua atau pola bergantian.
4. Jangan habiskan waktu terlalu lama pada satu gambar; tandai dan lanjutkan bila sistem ujian memungkinkan.
5. Latih mata dengan deskripsi verbal: “titik berpindah searah jarum jam satu sudut, sementara jumlah garis bertambah satu.”

## 5.7 SPEC umum bank soal Bab 5
- Format item: SVG statis per opsi, satu aturan utama untuk level mudah; dua aturan untuk sedang; tiga aturan atau transformasi gabungan untuk sulit.
- Distribusi kesulitan: 30% mudah, 50% sedang, 20% sulit.
- Metadata wajib: `pattern_type`, `transformations`, `shape_count`, `rotation_degrees`, `reflection_axis`, `difficulty`, `answer_key`, `explanation`.
- Generator tidak boleh membuat lebih dari satu jawaban benar. Setiap soal harus melewati validasi aturan secara otomatis.
- Variasikan bentuk dan orientasi agar peserta menguji pola, bukan menghafal posisi jawaban.

## 5.8 Hal yang Belum Pasti
- BKN tidak selalu memublikasikan rincian subtipe figural secara komprehensif untuk semua periode seleksi.
- Jumlah soal figural dan bobot internalnya tidak boleh ditetapkan sebagai angka universal tanpa dokumen tahun seleksi.
- Bentuk SVG di bab ini adalah rancangan pengajaran untuk aplikasi, bukan template visual resmi CAT.

## 5.9 Sumber dan tanggal akses
1. [Portal CAT BKN](https://cat.bkn.go.id/) — sistem CAT dan informasi seleksi. Akses 6 November 2026. ✅
2. [PermenPANRB No. 6 Tahun 2024](https://www.bkn.go.id/wp-content/uploads/2024/08/2024permenpanrb-Pengadaan-CASN-.pdf) — kerangka SKD dan TIU. Akses 6 November 2026. ✅
3. [Pedoman Seleksi CPNS — BKN, dokumen historis](https://www.bkn.go.id/wp-content/uploads/2020/05/2.-Buku-Panduan-utk-Panitia-Instansi-v2.pdf) — referensi historis, bukan blueprint 2026. Akses 6 November 2026. ⚠️

---

# Akhir Bab 5
