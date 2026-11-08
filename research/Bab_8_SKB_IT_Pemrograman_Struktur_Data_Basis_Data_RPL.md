# Bab 8 — SKB IT Bagian 1: Pemrograman, Struktur Data, Basis Data, dan Rekayasa Perangkat Lunak

**Research Pack CPNS | Tanggal akses sumber: 6 November 2026**  
**Sasaran:** fresh graduate S1 Informatika, Sistem Informasi, Ilmu Komputer, Teknik Komputer, atau jurusan terkait.

> **Batas klaim:** Tidak ada satu silabus SKB IT yang berlaku untuk seluruh instansi. Materi ini adalah fondasi kompetensi teknis yang relevan untuk jabatan IT. Materi tes sebenarnya harus dicocokkan dengan pengumuman instansi, standar kompetensi jabatan, dan bentuk SKB tahun seleksi.

## 8.1 Tujuan belajar
1. Menulis dan membaca pseudocode serta program sederhana dengan variabel, percabangan, perulangan, dan fungsi.
2. Memilih struktur data dan algoritma dasar serta memperkirakan kompleksitasnya.
3. Merancang tabel relasional, kunci, normalisasi dasar, dan query SQL.
4. Memahami tahapan SDLC, kebutuhan fungsional/nonfungsional, UML, pengujian, serta pemeliharaan.
5. Menganalisis kasus kebutuhan sistem pemerintah dan mengusulkan solusi yang aman, terukur, dan dapat dipelihara.

## 8.2 Prasyarat
- Logika matematika dasar.
- Mengenal komputer, file, dan aplikasi.
- Tidak perlu menguasai bahasa pemrograman tertentu; contoh menggunakan pseudocode dan SQL umum.

## 8.3 Topik 1 — Dasar pemrograman, algoritma, struktur data

### Tujuan belajar
- Memahami input-process-output.
- Menggunakan tipe data, operator, kondisi, loop, dan fungsi.
- Menjelaskan array, stack, queue, linked list, hash map, tree, dan graph.
- Membaca algoritma pencarian/pengurutan serta Big-O secara dasar.

### Penjelasan dari nol
Program adalah instruksi terurut yang mengubah input menjadi output. Bayangkan aplikasi menghitung total biaya layanan: menerima jumlah item dan harga, mengalikan, menambahkan pajak jika berlaku, lalu menampilkan total.

**Variabel** adalah tempat bernama untuk menyimpan nilai. **Tipe data** menentukan jenis nilai dan operasi yang masuk akal: integer, float, string, boolean, tanggal, dan sebagainya. **Percabangan** memilih jalur sesuai kondisi. **Perulangan** mengulang operasi. **Fungsi** membungkus tugas agar dapat dipakai ulang.

Pseudocode contoh:
```text
INPUT jumlah, harga
subtotal = jumlah * harga
IF subtotal > 100000 THEN
    diskon = subtotal * 0.10
ELSE
    diskon = 0
END IF
total = subtotal - diskon
OUTPUT total
```

**Struktur data** adalah cara menyimpan dan mengorganisasi data agar operasi tertentu efisien.

| Struktur | Analogi | Operasi khas |
|---|---|---|
| Array/list | Deretan loker | Akses berdasarkan indeks |
| Linked list | Rantai simpul | Sisip/hapus melalui tautan |
| Stack | Tumpukan piring | LIFO: terakhir masuk, pertama keluar |
| Queue | Antrean loket | FIFO: pertama masuk, pertama keluar |
| Hash map | Kamus/kartu indeks | Cari berdasarkan key |
| Tree | Struktur folder | Hubungan parent-child |
| Graph | Peta rute | Simpul dan sisi/hubungan |

**Algoritma** adalah langkah pemecahan masalah. Linear search memeriksa elemen satu per satu, sedangkan binary search membagi ruang pencarian menjadi dua dan memerlukan data terurut.

Big-O menggambarkan bagaimana kebutuhan waktu/ruang bertumbuh terhadap ukuran input, bukan janji waktu detik tertentu. Contoh: O(1) konstan, O(log n) logaritmik, O(n) linear, O(n log n), O(n²) kuadratik.

### Fakta kunci
- Stack: LIFO; queue: FIFO.
- Binary search membutuhkan data terurut dan akses yang mendukung pembagian pencarian.
- Loop bersarang sering berpotensi O(n²), tetapi analisis bergantung jumlah iterasi aktual.
- Hash map umumnya memberi pencarian rata-rata mendekati O(1), tetapi worst case dapat lebih buruk.
- Uji batas: input kosong, satu elemen, nilai ekstrem, duplikasi, dan format tidak valid.

### Contoh soal berpembahasan
**1 (mudah).** Struktur data untuk antrean tiket yang melayani pengguna sesuai urutan kedatangan adalah …
A. Stack; B. Queue; C. Tree; D. Graph.
**Kunci: B.** Queue menggunakan FIFO. Stack LIFO; tree/graph merepresentasikan hierarki/jaringan.

**2 (sedang).** Data `[3, 8, 12, 19, 25]` dicari dengan binary search. Prasyarat penting yang sudah dipenuhi adalah …
A. Data harus acak; B. Data terurut; C. Semua nilai unik; D. Tidak boleh angka negatif.
**Kunci: B.** Binary search membagi rentang pada data terurut. Nilai duplikat masih mungkin ditangani dengan aturan tambahan.

**3 (sulit).** Program memeriksa setiap pasangan dari n data menggunakan dua loop penuh. Kompleksitas waktu paling mungkin …
A. O(1); B. O(log n); C. O(n); D. O(n²).
**Kunci: D.** Dua iterasi yang masing-masing tumbuh sebanding n memberi n×n. Opsi lain tidak merepresentasikan pasangan penuh.

### Pola soal & jebakan
- Stack dan queue sering tertukar.
- Binary search bukan sekadar “mencari cepat”; urutan data adalah syarat penting.
- Big-O tidak sama dengan lama eksekusi absolut.
- Algoritma yang benar harus menangani kasus tepi dan input tidak valid.

### SPEC bank soal
- **Tipe:** tracing pseudocode, pilihan struktur data, kompleksitas, algoritma pencarian/pengurutan.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** salah memperbarui variabel loop; LIFO/FIFO tertukar; menganggap binary search berlaku pada semua data; mengabaikan loop bersarang.
- **5 soal orisinal:**
  1. Operasi pop pada stack mengambil elemen terbaru. Kunci: LIFO.
  2. Struktur untuk relasi pertemanan yang saling terhubung: graph.
  3. Pencarian satu-satu pada n elemen: O(n).
  4. Dua loop masing-masing 1..n: O(n²).
  5. Fungsi yang menerima daftar dan mengembalikan jumlah elemen: fungsi dengan input parameter dan return value.

### Kuis penguasaan
1. Apa output proses program disebut? **Kunci:** hasil yang dihasilkan setelah pemrosesan.
2. Queue menggunakan prinsip apa? **Kunci:** FIFO.
3. Binary search butuh kondisi apa? **Kunci:** data terurut.
4. Kompleksitas loop tunggal sampai n? **Kunci:** O(n).
5. Mengapa perlu menguji input kosong? **Kunci:** mencegah kegagalan/hasil salah pada batas.

## 8.4 Topik 2 — Basis data relasional dan SQL

### Tujuan belajar
- Menjelaskan database, tabel, record, field, PK, dan FK.
- Membaca ERD dan relasi 1:1, 1:N, M:N.
- Memahami normalisasi 1NF–3NF secara praktis.
- Menulis SELECT, WHERE, JOIN, GROUP BY, HAVING, ORDER BY, INSERT, UPDATE, DELETE.
- Menjelaskan transaksi, ACID, indeks, dan backup.

### Penjelasan dari nol
Basis data relasional menyimpan data dalam tabel yang memiliki baris dan kolom. Contoh sistem layanan: tabel `pegawai`, `unit`, `permohonan`, dan `status_permohonan`.

**Primary key (PK)** mengidentifikasi satu baris secara unik. **Foreign key (FK)** menghubungkan sebuah tabel dengan key tabel lain. Analogi: NIK/ID adalah nomor identitas, sedangkan kolom `unit_id` pada pegawai merujuk pada unit yang tercatat di tabel unit.

Relasi:
- 1:1: satu pegawai memiliki satu profil detail.
- 1:N: satu unit memiliki banyak pegawai.
- M:N: banyak pegawai dapat mengikuti banyak pelatihan; biasanya memerlukan tabel penghubung.

**Normalisasi** mengurangi duplikasi dan anomali.
- 1NF: nilai tiap sel atomik dan baris dapat dibedakan.
- 2NF: sudah 1NF dan setiap atribut non-key bergantung penuh pada seluruh candidate key (relevan pada key gabungan).
- 3NF: sudah 2NF dan menghindari ketergantungan transitif atribut non-key pada key.

SQL dasar:
```sql
SELECT unit_id, COUNT(*) AS jumlah_pegawai
FROM pegawai
WHERE status = 'Aktif'
GROUP BY unit_id
HAVING COUNT(*) >= 5
ORDER BY jumlah_pegawai DESC;
```

`WHERE` menyaring baris sebelum agregasi; `HAVING` menyaring kelompok hasil agregasi. `JOIN` menggabungkan data dari tabel terkait. `UPDATE` dan `DELETE` harus memakai kondisi yang tepat; selalu periksa dampaknya dan gunakan transaksi jika sesuai.

### Fakta kunci
| Perintah/konsep | Fungsi |
|---|---|
| SELECT | Membaca data |
| INSERT | Menambah baris |
| UPDATE | Mengubah baris |
| DELETE | Menghapus baris |
| CREATE/ALTER/DROP | Mendefinisikan/mengubah/menghapus objek skema |
| INNER JOIN | Baris yang cocok pada kedua sisi |
| LEFT JOIN | Semua baris kiri dan pasangan yang cocok dari kanan |
| GROUP BY | Mengelompokkan untuk agregasi |
| HAVING | Menyaring kelompok |
| Index | Mempercepat akses tertentu dengan biaya penyimpanan dan pemeliharaan |
| Transaction | Sekumpulan operasi yang dikelola sebagai satu unit kerja |

ACID: Atomicity, Consistency, Isolation, Durability. Analogi transaksi transfer: debit dan kredit harus berhasil sebagai satu unit; jika langkah penting gagal, sistem membatalkan seluruh transaksi sesuai mekanisme.

### Contoh soal
**1 (mudah).** Kolom yang menjamin identitas unik satu baris adalah …
A. Foreign key; B. Primary key; C. View; D. Trigger.
**Kunci: B.** PK mengidentifikasi record secara unik.

**2 (sedang).** Klausa SQL untuk menyaring hasil `COUNT(*)` per kelompok adalah …
A. WHERE; B. ORDER BY; C. HAVING; D. LIMIT.
**Kunci: C.** HAVING menyaring hasil agregasi kelompok. WHERE menyaring baris sebelum agregasi.

**3 (sulit).** Perintah `UPDATE pegawai SET status='Nonaktif';` tanpa WHERE akan …
A. Mengubah satu record; B. Mengubah semua record dalam tabel; C. Menghapus tabel; D. Tidak melakukan apa pun.
**Kunci: B.** UPDATE tanpa WHERE berlaku terhadap semua baris; risiko besar.

### Pola soal & jebakan
- PK tidak sama dengan FK.
- WHERE dan HAVING berbeda.
- LEFT JOIN mempertahankan seluruh baris tabel kiri.
- UPDATE/DELETE tanpa WHERE dapat memengaruhi seluruh tabel.
- Indeks tidak selalu mempercepat semua query; indeks menambah biaya tulis/penyimpanan.

### SPEC bank soal
- **Tipe:** identifikasi kunci, normalisasi, query result, JOIN, transaksi dan ACID.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** SELECT disamakan dengan DELETE; FK disamakan PK; JOIN salah kardinalitas; WHERE/HAVING tertukar.
- **5 soal orisinal:**
  1. Tabel `departemen` dan `pegawai`: FK lazim pada pegawai.
  2. Semua pegawai harus tampil termasuk yang belum punya departemen: LEFT JOIN dari pegawai.
  3. Menyaring total belanja kelompok ≥ 1 juta: HAVING SUM(...).
  4. Transfer harus utuh atau batal: Atomicity.
  5. Satu kolom berisi daftar nomor telepon dipisah koma: melanggar atomisitas 1NF dalam model relasional umum.

### Kuis penguasaan
1. Apa fungsi primary key? **Kunci:** unik mengidentifikasi record.
2. JOIN untuk mempertahankan seluruh baris kiri? **Kunci:** LEFT JOIN.
3. Filter agregat memakai apa? **Kunci:** HAVING.
4. Apa arti Durability? **Kunci:** transaksi yang berhasil tetap tersimpan meski terjadi kegagalan setelah commit.
5. Risiko UPDATE tanpa WHERE? **Kunci:** seluruh baris dapat berubah.

## 8.5 Topik 3 — Rekayasa Perangkat Lunak, analisis, dan desain sistem

### Tujuan belajar
- Menjelaskan SDLC dan pendekatan waterfall/agile.
- Membedakan kebutuhan fungsional dan nonfungsional.
- Menulis user story dan acceptance criteria.
- Mengenali diagram use case, activity, sequence, class, dan ERD.
- Memahami pengujian unit, integrasi, sistem, UAT, dan pemeliharaan.

### Penjelasan dari nol
Rekayasa perangkat lunak (RPL) adalah disiplin membangun dan memelihara perangkat lunak secara sistematis. Fokusnya bukan sekadar menulis kode, tetapi memastikan produk menyelesaikan kebutuhan, aman, dapat digunakan, dan dapat dipelihara.

**SDLC** dapat dipahami sebagai siklus: perencanaan → analisis kebutuhan → desain → implementasi → pengujian → deployment → pemeliharaan. Model waterfall menekankan fase berurutan; Agile mengembangkan produk bertahap dan mengakomodasi umpan balik.

Kebutuhan:
- Fungsional: sistem melakukan apa. Contoh: pengguna dapat mengajukan permohonan.
- Nonfungsional: kualitas/kondisi sistem. Contoh: 95% request selesai di bawah 2 detik pada beban yang ditetapkan; tersedia 99,5% sesuai definisi SLA.

User story: “Sebagai petugas layanan, saya ingin melihat status permohonan agar dapat memberi informasi kepada pemohon.” Acceptance criteria menetapkan syarat yang dapat diuji.

Diagram UML:
- Use case: aktor dan tujuan interaksi.
- Activity: alur aktivitas/keputusan.
- Sequence: urutan pesan antarobjek/komponen.
- Class: struktur kelas dan relasi.

Pengujian:
- Unit: bagian kecil seperti fungsi.
- Integrasi: interaksi antarkomponen.
- Sistem: sistem sebagai keseluruhan.
- UAT: validasi oleh pengguna/pemilik proses apakah kebutuhan operasional terpenuhi.

### Fakta kunci
| Konsep | Fokus |
|---|---|
| Requirement | Kebutuhan stakeholder |
| Use case | Tujuan aktor berinteraksi |
| Activity diagram | Alur proses |
| Sequence diagram | Urutan pesan berdasarkan waktu |
| Class diagram | Struktur kelas/atribut/relasi |
| Unit test | Unit terkecil |
| Integration test | Interaksi komponen |
| UAT | Kesesuaian dengan kebutuhan pengguna |
| Regression test | Memastikan perubahan tidak merusak fungsi lama |

### Contoh soal
**1 (mudah).** Kebutuhan “pengguna dapat mengunduh surat” termasuk …
A. Fungsional; B. Nonfungsional; C. Batasan hardware; D. Risiko.
**Kunci: A.** Menyatakan fungsi yang harus tersedia.

**2 (sedang).** Diagram yang paling tepat untuk menggambarkan alur keputusan pengajuan layanan adalah …
A. Class; B. Activity; C. Deployment saja; D. Component.
**Kunci: B.** Activity diagram menggambarkan alur aktivitas dan keputusan.

**3 (sulit).** Setelah perubahan modul autentikasi, tim ingin memastikan fungsi pengajuan yang sebelumnya berfungsi tetap berjalan. Jenis tes utama …
A. Regression testing; B. Hanya UAT; C. Penetration test; D. Benchmark database saja.
**Kunci: A.** Regression testing memeriksa fungsi lama setelah perubahan.

### Pola soal & jebakan
- UAT tidak sama dengan unit test.
- Requirement fungsional menjelaskan fungsi; nonfungsional mengukur kualitas/constraint.
- Activity dan sequence diagram punya fokus berbeda.
- Agile bukan berarti tanpa dokumentasi atau tanpa perencanaan.
- Deployment bukan akhir siklus; pemeliharaan terus berlangsung.

### SPEC bank soal
- **Tipe:** pemilihan tahap SDLC, klasifikasi kebutuhan, diagram, pengujian, studi kasus.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** salah diagram; menganggap testing hanya akhir; UAT disamakan unit test; nonfungsional terlalu abstrak.
- **5 soal orisinal:**
  1. “Sistem harus mendukung 1.000 sesi bersamaan” = nonfungsional/performa.
  2. Menggambarkan interaksi aktor-pelayanan = use case.
  3. Menggambarkan pesan browser→API→database = sequence diagram.
  4. Validasi dari petugas layanan akhir = UAT.
  5. Menjalankan ulang tes setelah perbaikan bug = regression test.

### Kuis penguasaan
1. Apa beda functional dan nonfunctional requirement? **Kunci:** fungsi yang dilakukan vs kualitas/kendala sistem.
2. Diagram untuk alur keputusan? **Kunci:** activity.
3. Diagram untuk struktur kelas? **Kunci:** class.
4. Tes fungsi kecil? **Kunci:** unit test.
5. Mengapa regression test perlu? **Kunci:** menjaga fungsi lama setelah perubahan.

## 8.6 Panduan studi kasus IT untuk SKB
Gunakan urutan jawaban berikut ketika mendapat skenario sistem:
1. Definisikan pengguna, masalah, dan tujuan layanan.
2. Kumpulkan kebutuhan dan batas kewenangan.
3. Susun alur proses serta model data.
4. Pilih arsitektur sederhana yang dapat dipelihara.
5. Jelaskan autentikasi, otorisasi, audit log, backup, dan perlindungan data.
6. Tunjukkan rencana uji dan kriteria penerimaan.
7. Rencanakan deployment, monitoring, dokumentasi, dan rollback.

Contoh mini case: instansi ingin mengembangkan portal pengajuan surat. Rancang fitur permohonan, verifikasi, status, notifikasi, laporan, role-based access, validasi berkas, audit log, backup, dan kanal pengaduan. Hindari mengumpulkan atribut pribadi yang tidak diperlukan.

## 8.7 Hal yang Belum Pasti
- Instansi dan jabatan berbeda dapat menguji bahasa pemrograman, DBMS, diagram, atau framework yang berbeda. ⚠️
- Tidak ada satu daftar bahasa pemrograman wajib untuk seluruh SKB IT. ⚠️
- Model SDLC dan UML adalah pengetahuan profesional umum, bukan jaminan seluruhnya keluar sebagai soal.
- Sintaks SQL dapat berbeda antar-DBMS; bab ini memakai SQL umum dan perlu penyesuaian engine.

## 8.8 Sumber dan tanggal akses
1. [Python Tutorial — dokumentasi resmi Python](https://docs.python.org/3/tutorial/) — dasar kontrol alur, fungsi, struktur data. Akses 6 November 2026. ✅
2. [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html) — SQL, join, agregasi, foreign key, transaksi. Akses 6 November 2026. ✅
3. [MDN Core Web Development](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core) — fondasi web dan best practice. Akses 6 November 2026. ✅
4. [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html) — kerangka Scrum. Akses 6 November 2026. ✅
5. [Pengumuman/formasi CPNS instansi dan SKB IT pada Bab 0](https://rekrutmen.ekon.go.id/assets/downloads/cpns/Pengumuman%201%20Seleksi%20CPNS%20Ekon%20TA%202024.pdf) — contoh materi praktik aplikasi/data; bersifat instansi dan tahun tertentu. Akses 6 November 2026. ✅

---

# Akhir Bab 8
