# Bab 10 — Regulasi dan Tata Kelola TI Pemerintah

**Fokus:** SPBE, Satu Data Indonesia, UU ITE, UU Pelindungan Data Pribadi, tata kelola TI, keamanan informasi, serta wawancara/praktik SKB IT.

- Versi riset: 6 November 2026
- Sasaran: fresh graduate S1 Informatika, Ilmu Komputer, Sistem Informasi, Teknik Komputer, dan bidang terkait.
- Status: materi hukum dirujuk ke peraturan resmi yang statusnya diperiksa pada portal JDIH/BPK; silabus SKB tetap mengikuti pengumuman instansi.

> **Peringatan pembelajaran:** bab ini bukan nasihat hukum dan bukan kisi-kisi resmi seragam seluruh instansi. Untuk implementasi sistem pemerintah, selalu ikuti regulasi sektoral, klasifikasi informasi, kebijakan internal, keputusan pejabat berwenang, dan arahan unit keamanan/ hukum instansi.

## 10.1 Tujuan belajar

Setelah bab ini, pengguna mampu:
1. Menjelaskan SPBE, arsitektur SPBE, interoperabilitas, dan hubungan layanan digital pemerintah.
2. Menjelaskan prinsip Satu Data Indonesia serta peran produsen data, walidata, dan pembina data.
3. Membedakan informasi/dokumen elektronik, penyelenggara sistem elektronik, data pribadi, pengendali, dan prosesor data.
4. Menerapkan prinsip dasar pelindungan data, respons insiden, keamanan informasi, dan tata kelola TI pada studi kasus.
5. Menjawab pertanyaan wawancara dan menyelesaikan mini-case SKB IT secara terstruktur, etis, dan terukur.

## 10.2 Prasyarat

- Memahami dasar aplikasi web, API, basis data, jaringan, dan keamanan informasi.
- Memahami istilah pengguna, autentikasi, otorisasi, log, backup, enkripsi, dan layanan publik.
- Tidak perlu menjadi ahli hukum; istilah regulasi akan dijelaskan secara kontekstual.

## 10.3 Penjelasan dari nol

### Topik 10A — Sistem Pemerintahan Berbasis Elektronik (SPBE)

#### Apa itu SPBE?

SPBE adalah penyelenggaraan pemerintahan yang memanfaatkan teknologi informasi dan komunikasi untuk memberikan layanan kepada pengguna SPBE. Secara sederhana, SPBE bukan sekadar memindahkan formulir kertas ke situs web. SPBE menuntut proses pemerintahan, aplikasi, data, infrastruktur, keamanan, dan tata kelola yang terencana serta saling terhubung.

Analogi: sebuah instansi seperti kampus. Portal akademik, pembayaran, perpustakaan, dan layanan surat tidak akan efektif bila masing-masing menyimpan identitas mahasiswa sendiri-sendiri, meminta data yang sama berulang kali, dan tidak dapat bertukar informasi. Arsitektur dan interoperabilitas membantu layanan berjalan sebagai ekosistem.

**Dasar utama:** Perpres No. 95 Tahun 2018 tentang SPBE. Portal Peraturan BPK mencatat status berlaku saat akses. ✅

#### Komponen konsep yang perlu dipahami

| Istilah | Penjelasan dari nol | Contoh pemerintah |
|---|---|---|
| Tata kelola SPBE | Pengaturan siapa memutuskan, mengarahkan, mengawasi, dan bertanggung jawab | Kebijakan arsitektur, manajemen risiko, audit TIK |
| Manajemen SPBE | Praktik mengelola sumber daya dan layanan agar tujuan tercapai | Manajemen data, aset TIK, keamanan, layanan |
| Arsitektur SPBE | Cetak biru hubungan proses bisnis, data, aplikasi, infrastruktur, dan keamanan | Peta layanan perizinan dengan aplikasi, data, dan infrastruktur pendukung |
| Proses bisnis | Rangkaian aktivitas untuk menghasilkan layanan/hasil | Permohonan, verifikasi, keputusan, penerbitan dokumen |
| Aplikasi SPBE | Perangkat lunak pendukung proses pemerintah | Aplikasi perizinan atau kepegawaian |
| Infrastruktur SPBE | Pusat data, jaringan, komputasi, dan sarana pendukung | Data center, cloud pemerintah, jaringan antarinstansi |
| Interoperabilitas | Kemampuan sistem bertukar dan menggunakan informasi secara bermakna | API dengan skema data dan identitas yang konsisten |
| Layanan SPBE | Fungsi digital bagi pengguna internal/eksternal | Layanan administrasi dan publik digital |

#### Arsitektur SPBE Nasional

Perpres No. 132 Tahun 2022 menetapkan Arsitektur SPBE Nasional. Dokumen tersebut memuat arah kebijakan/strategi, kerangka kerja, referensi arsitektur, domain arsitektur, serta inisiatif strategis. Pembangunan dan pengembangan infrastruktur SPBE instansi pusat dan pemerintah daerah harus didasarkan pada arsitektur SPBE instansi masing-masing. ✅

Lima domain yang perlu dikenal secara konseptual:
1. **Proses bisnis:** aktivitas dan alur layanan.
2. **Data dan informasi:** data yang dibutuhkan/dihasilkan layanan.
3. **Layanan:** layanan administrasi pemerintahan dan publik.
4. **Aplikasi:** sistem perangkat lunak yang mendukung layanan.
5. **Infrastruktur dan keamanan:** sarana teknologi dan kontrol perlindungan.

Gunakan domain ini sebagai peta analisis. Detail referensi arsitektur nasional harus dibaca pada lampiran Perpres 132/2022, bukan direka dari ingatan.

#### Percepatan transformasi digital dan layanan terpadu

Perpres No. 82 Tahun 2023 mengatur percepatan transformasi digital dan keterpaduan layanan digital nasional. Peraturan ini mengutamakan integrasi dan interoperabilitas melalui Aplikasi SPBE Prioritas. Aplikasi prioritas dapat berupa aplikasi baru maupun aplikasi yang telah beroperasi/dikembangkan dengan ketentuan pengguna/target pengguna paling sedikit 200.000 sebagaimana dijelaskan dalam metadata dan abstrak peraturan. ✅

**Implikasi untuk developer pemerintah:**
- Jangan membangun aplikasi duplikat tanpa menganalisis layanan dan aplikasi yang sudah ada.
- Identifikasi sumber data otoritatif.
- Sediakan API/format pertukaran data dengan kontrak yang jelas.
- Terapkan autentikasi, otorisasi, logging, versioning, dokumentasi, dan pembatasan akses.
- Rancang layanan agar dapat digunakan masyarakat dengan aksesibilitas dan kanal bantuan yang sesuai.

#### Contoh soal berpembahasan

**Soal 1 — Mudah.** Dua instansi mengelola layanan yang saling membutuhkan data. Setiap pengguna diminta mengisi ulang informasi yang sama karena aplikasi tidak terhubung. Konsep SPBE yang paling relevan untuk memperbaikinya adalah …

A. Menambah warna antarmuka. B. Interoperabilitas dan integrasi layanan. C. Menghapus audit log. D. Menggandakan basis data tanpa sinkronisasi.

**Kunci: B.** Interoperabilitas memungkinkan sistem bertukar dan menggunakan data. A tidak menyelesaikan masalah proses/data; C melemahkan akuntabilitas; D memperbesar risiko inkonsistensi.

**Soal 2 — Sedang.** Sebelum membangun aplikasi baru untuk layanan yang sudah memiliki portal nasional, tindakan awal developer instansi yang paling bertanggung jawab adalah …

A. Langsung membuat aplikasi sendiri. B. Mengkaji proses bisnis, arsitektur, aplikasi/data eksisting, standar integrasi, dan kewenangan. C. Menyalin basis data portal. D. Meminta pengguna mengirim file lewat akun pribadi.

**Kunci: B.** Keputusan desain harus berpijak pada arsitektur, kebutuhan, dan tata kelola; A/C/D mengabaikan integrasi, keamanan, atau kewenangan.

**Soal 3 — Sulit.** API antarinstansi mengembalikan data yang secara sintaksis valid, tetapi arti kode status berbeda pada dua sistem. Masalah utama adalah …

A. Konektivitas fisik. B. Interoperabilitas semantik. C. Resolusi DNS. D. Kompresi data.

**Kunci: B.** Sistem dapat terhubung dan membaca format, tetapi makna elemen tidak konsisten. A/C/D tidak menjelaskan perbedaan definisi kode.


#### SPEC bank soal khusus topik 10A — SPBE
- **Tipe:** definisi SPBE, arsitektur, integrasi, interoperabilitas, evaluasi desain layanan.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pola pengecoh:** menyamakan SPBE dengan website; mengira semua aplikasi harus berdiri sendiri; menganggap koneksi API otomatis menjamin kesamaan makna; mengabaikan pemilik proses dan data.
- **5 soal contoh orisinal:**
  1. Apa tujuan arsitektur SPBE? **Kunci:** menyelaraskan proses, data, aplikasi, infrastruktur, keamanan, dan layanan.
  2. Dua aplikasi punya format data sama tetapi arti kode status berbeda. **Kunci:** masalah interoperabilitas semantik.
  3. Aplikasi duplikat akan dibangun. Apa yang perlu dilakukan sebelum desain? **Kunci:** kaji arsitektur, proses, dan aplikasi eksisting.
  4. API antarinstansi perlu mekanisme apa selain endpoint? **Kunci:** standar skema, identitas, otorisasi, dokumentasi, dan referensi data.
  5. Siapa yang menyetujui tujuan dan risiko layanan? **Kunci:** pemilik proses/pejabat berwenang melalui tata kelola instansi, bukan developer sendiri.

#### Kuis penguasaan topik 10A
1. Apa kepanjangan SPBE? **Kunci:** Sistem Pemerintahan Berbasis Elektronik.
2. Regulasi utama SPBE nasional? **Kunci:** Perpres 95/2018.
3. Regulasi Arsitektur SPBE Nasional? **Kunci:** Perpres 132/2022.
4. Interoperabilitas hanya berarti jaringan tersambung? **Kunci:** Tidak, makna/format/standar juga harus selaras.
5. Apa yang dikaji sebelum membuat aplikasi pemerintah baru? **Kunci:** proses, arsitektur, aplikasi/data eksisting, kewenangan, dan kebutuhan.

### Topik 10B — Satu Data Indonesia (SDI)

#### Mengapa Satu Data dibutuhkan?

Pemerintah mengumpulkan data dari banyak unit. Jika tiap unit memakai definisi, format, metadata, serta kode referensi berbeda, angka resmi dapat saling bertentangan. Satu Data Indonesia membangun tata kelola supaya data pemerintah lebih konsisten, dapat dibagipakaikan, dan dapat dipertanggungjawabkan.

**Dasar utama:** Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia. Portal Peraturan BPK mencatat status berlaku pada tanggal akses. ✅

#### Empat prinsip Satu Data Indonesia

| Prinsip | Makna | Contoh |
|---|---|---|
| Memenuhi standar data | Definisi, satuan, klasifikasi, dan struktur konsisten | “Jumlah penduduk” memiliki definisi dan satuan jelas |
| Memiliki metadata | Data mempunyai informasi yang menjelaskan data | Nama dataset, definisi, produsen, periode, metode |
| Memenuhi interoperabilitas | Dapat dibagipakaikan antar sistem secara konsisten | CSV/API dengan skema dan kode yang didokumentasikan |
| Menggunakan kode referensi dan/atau data induk | Entitas umum menggunakan pengenal baku | Kode wilayah/instansi yang disepakati |

#### Aktor dan peran

| Aktor | Peran pembelajaran |
|---|---|
| Produsen Data | Unit yang menghasilkan data berdasarkan kewenangan dan standar |
| Walidata | Mengumpulkan, memeriksa kesesuaian, mengelola, dan membagipakaikan data sesuai perannya |
| Pembina Data | Memberi pembinaan/standar sesuai urusan statistik, geospasial, atau bidang lain yang ditetapkan |
| Forum Satu Data | Forum koordinasi untuk menyepakati daftar data, standar, metadata, dan penyelesaian isu |

Perincian kewenangan dan pembagian pembina data bergantung pada ketentuan Perpres 39/2019 serta peraturan pelaksana. Gunakan peraturan sebagai rujukan, bukan menyederhanakan semua tanggung jawab menjadi tugas developer. ✅

#### Metadata: data tentang data

Metadata menjelaskan konteks dataset agar orang lain memahami dan menggunakan data secara benar. Contoh metadata sederhana:

```yaml
nama_dataset: jumlah_pengaduan_layanan
produsen: unit_pengelola_pengaduan
periode: bulanan
satuan: laporan
wilayah: kode_wilayah_baku
metode_penghitungan: laporan_terverifikasi
versi: 1.2
pemutakhiran: setiap_bulan
klasifikasi_akses: sesuai_kebijakan_instansi
```

Contoh ini adalah format ilustratif, bukan template nasional wajib.

#### API dan interoperabilitas data

API adalah antarmuka yang memungkinkan aplikasi meminta atau mengirim data melalui aturan tertentu. Interoperabilitas membutuhkan lebih dari sekadar endpoint yang bisa dipanggil: skema, definisi, format tanggal, zona waktu, kode, autentikasi, otorisasi, versi, dan kualitas data perlu konsisten.

**Contoh desain yang lebih baik:**
- `GET /v1/layanan/{id}` mengembalikan objek layanan dengan definisi atribut yang terdokumentasi.
- Kode status merujuk daftar referensi yang disepakati.
- API menggunakan TLS, token atau mekanisme identitas resmi, rate limit, audit log, dan validasi input.
- Respons kesalahan tidak membocorkan stack trace atau data sensitif.

#### Contoh soal berpembahasan

**Soal 1 — Mudah.** Informasi seperti nama dataset, produsen, periode, definisi, dan satuan disebut …

A. Metadata. B. Malware. C. Cache. D. Firewall.

**Kunci: A.** Metadata menjelaskan konteks dataset. Pilihan lain adalah istilah keamanan/performa jaringan.

**Soal 2 — Sedang.** Dua dinas memakai satuan berbeda untuk indikator yang sama. Prinsip SDI yang paling langsung perlu diperbaiki adalah …

A. Standar data. B. Employer branding. C. Virtualisasi. D. Load balancing.

**Kunci: A.** Standar data menyelaraskan definisi dan satuan. Pilihan lain tidak mengatur semantik data.

**Soal 3 — Sulit.** API mengirim kode kabupaten “01”, tetapi penerima menafsirkan kode itu sebagai provinsi. Perbaikan yang paling tepat adalah …

A. Menambah bandwidth. B. Menetapkan referensi kode, metadata, dan kontrak skema yang sama. C. Mematikan validasi. D. Mengubah semua nilai menjadi teks bebas.

**Kunci: B.** Kode referensi dan dokumentasi semantik mencegah interpretasi berbeda. Pilihan lain tidak mengatasi akar masalah.


#### SPEC bank soal khusus topik 10B — Satu Data Indonesia
- **Tipe:** prinsip SDI, peran aktor, metadata, standar, kode referensi, API.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pola pengecoh:** menukar walidata dengan produsen; menganggap metadata sama dengan isi dataset; memilih format tanpa definisi; mengabaikan kualitas dan otoritas sumber.
- **5 soal contoh orisinal:**
  1. Apa empat prinsip SDI? **Kunci:** standar data, metadata, interoperabilitas, kode referensi/data induk.
  2. Unit yang menghasilkan data disebut? **Kunci:** Produsen Data.
  3. Informasi yang menjelaskan isi, sumber, periode, dan metode disebut? **Kunci:** metadata.
  4. Dua dataset menyebut satuan berbeda. Perbaikan utama? **Kunci:** standar dan definisi data yang disepakati.
  5. Kode wilayah digunakan lintas aplikasi. Apa yang perlu disepakati? **Kunci:** kode referensi/data induk serta versi dan metadata.

#### Kuis penguasaan topik 10B
1. Perpres berapa mengatur Satu Data Indonesia? **Kunci:** Perpres 39/2019.
2. Sebutkan empat prinsip SDI. **Kunci:** standar data, metadata, interoperabilitas, kode referensi/data induk.
3. Siapa menghasilkan dataset? **Kunci:** Produsen Data.
4. Apa fungsi metadata? **Kunci:** menjelaskan konteks dan karakter dataset.
5. Mengapa kode referensi diperlukan? **Kunci:** menghindari makna kode yang berbeda antar sistem.

### Topik 10C — UU ITE dan Pelindungan Data Pribadi

#### Memahami lapisan regulasi digital

- **UU 11 Tahun 2008 tentang ITE** menjadi dasar informasi dan transaksi elektronik; telah mengalami perubahan, termasuk UU 19/2016 dan perubahan kedua melalui **UU 1 Tahun 2024**.
- **PP 71 Tahun 2019** mengatur Penyelenggaraan Sistem dan Transaksi Elektronik (PSTE), termasuk kewajiban penyelenggara sistem elektronik sesuai kategorinya.
- **UU 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** mengatur pemrosesan data pribadi dan hak subjek data.

Status dan teks konsolidasi harus diperiksa sebelum menerapkan ketentuan pada kasus nyata. Jangan menggunakan ringkasan media sosial sebagai pengganti naskah undang-undang.

#### Istilah dasar UU PDP

| Istilah | Makna sederhana |
|---|---|
| Data Pribadi | Data tentang orang perseorangan yang teridentifikasi atau dapat diidentifikasi, sendiri atau dikombinasikan dengan informasi lain |
| Subjek Data Pribadi | Orang perseorangan yang terkait dengan data pribadi |
| Pengendali Data Pribadi | Pihak yang menentukan tujuan dan melakukan kendali pemrosesan |
| Prosesor Data Pribadi | Pihak yang memproses data atas nama pengendali |
| Pemrosesan | Rangkaian tindakan atas data, seperti memperoleh, mengumpulkan, mengolah, menganalisis, menyimpan, memperbaiki, mengumumkan, mengirim, menghapus, atau memusnahkan |
| Persetujuan | Pernyataan kehendak yang sah sesuai persyaratan UU PDP; bukan satu-satunya kemungkinan dasar pemrosesan |

#### Data pribadi spesifik dan umum

UU PDP membedakan data pribadi spesifik dan umum. Kategori spesifik mencakup, antara lain, data kesehatan, biometrik, genetika, catatan kejahatan, data anak, data keuangan pribadi, dan kategori lain sesuai rumusan UU. Kategori umum mencakup nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan kombinasi data yang dapat mengidentifikasi seseorang. Rujuk Pasal 4 untuk daftar dan rumusan persisnya. ✅

#### Dasar pemrosesan

Jangan menganggap semua pemrosesan hanya sah bila ada kotak centang persetujuan. UU PDP mengatur beberapa dasar pemrosesan, antara lain persetujuan eksplisit yang sah, pelaksanaan perjanjian, pemenuhan kewajiban hukum, perlindungan kepentingan vital, pelaksanaan tugas untuk kepentingan umum/pelayanan publik atau kewenangan, dan kepentingan sah lainnya sesuai persyaratan undang-undang.

Dalam sistem pemerintah, dasar pemrosesan harus dikaji dengan unit hukum/pelindungan data dan pemilik layanan. Developer tidak boleh menciptakan dasar hukum sendiri.

#### Hak subjek data dan tenggat penting

UU PDP mengatur hak subjek data. Contoh penting yang relevan untuk perancang layanan:
- Permintaan akses dan salinan data pribadi harus ditindaklanjuti sesuai ketentuan Pasal 32, yang memuat tenggat paling lambat **3 × 24 jam** untuk pemenuhan hak akses yang dimaksud.
- Jika terjadi kegagalan pelindungan data pribadi, pengendali wajib menyampaikan pemberitahuan tertulis paling lambat **3 × 24 jam** kepada subjek data pribadi dan lembaga sesuai Pasal 46. Pemberitahuan memuat sekurang-kurangnya data yang terungkap, kapan dan bagaimana data terungkap, serta upaya penanganan/pemulihan.
- Pemrosesan data pribadi berisiko tinggi memerlukan penilaian dampak pelindungan data pribadi sesuai Pasal 34.

Tenggat dan kewajiban di atas adalah ringkasan ketentuan UU PDP. Penerapan terhadap kasus nyata harus memeriksa jenis insiden, subjek, peran pengendali/prosesor, aturan pelaksana, dan naskah resmi. ✅

#### Privacy by design dan security by design

**Privacy by design** berarti privasi dipertimbangkan dari tahap analisis kebutuhan, desain data, pengembangan, pengujian, operasi, sampai penghapusan. Contohnya:
- Kumpulkan hanya data yang diperlukan.
- Tetapkan tujuan pemrosesan yang jelas.
- Tentukan masa retensi dan prosedur penghapusan.
- Batasi akses berdasarkan tugas.
- Hindari menampilkan data pribadi di log atau dashboard tanpa kebutuhan.
- Siapkan mekanisme koreksi, akses, dan pengaduan.

**Security by design** berarti keamanan bukan fitur tambahan di akhir proyek. Contohnya autentikasi kuat, otorisasi sisi server, enkripsi saat transit/penyimpanan sesuai klasifikasi, manajemen rahasia, patching, logging, backup, dan pengujian keamanan.

#### Contoh soal berpembahasan

**Soal 1 — Mudah.** Pihak yang menentukan tujuan pemrosesan data pribadi disebut …

A. Subjek data. B. Pengendali data pribadi. C. Pengguna akhir. D. Auditor eksternal.

**Kunci: B.** Pengendali menentukan tujuan dan kendali pemrosesan. Prosesor memproses atas nama pengendali.

**Soal 2 — Sedang.** Sebuah aplikasi layanan publik mengumpulkan tanggal lahir, alamat, dan nomor telepon yang tidak diperlukan untuk layanan inti. Prinsip desain paling tepat adalah …

A. Mengumpulkan sebanyak mungkin. B. Minimalisasi data dan tujuan yang jelas. C. Menyimpan selamanya. D. Memberi akses seluruh pegawai.

**Kunci: B.** Pengumpulan harus relevan dan proporsional. A/C/D memperbesar risiko dan bertentangan dengan praktik pelindungan data.

**Soal 3 — Sulit.** Tim operasi mendeteksi insiden yang menyebabkan data pribadi terungkap. Tindakan awal paling tepat adalah …

A. Menghapus seluruh log. B. Mengisolasi/menahan dampak, mengaktifkan respons insiden, menjaga bukti, melibatkan pengendali dan fungsi hukum/privasi, lalu memenuhi kewajiban pemberitahuan sesuai UU. C. Mengumumkan data mentah agar transparan. D. Menyalahkan vendor sebelum investigasi.

**Kunci: B.** Respons harus mengendalikan dampak, mempertahankan bukti, dan memenuhi kewajiban notifikasi. A menghancurkan bukti; C memperluas paparan; D mendahului fakta.


#### SPEC bank soal khusus topik 10C — UU ITE dan PDP
- **Tipe:** istilah hukum, peran pengendali/prosesor, dasar pemrosesan, hak subjek, insiden.
- **Distribusi:** mudah 25%, sedang 50%, sulit 25%.
- **Pola pengecoh:** mengira consent satu-satunya dasar; menukar pengendali/prosesor; mengubah 3×24 jam; membocorkan data sebagai bentuk transparansi; menghapus log insiden.
- **5 soal contoh orisinal:**
  1. Pihak yang menentukan tujuan pemrosesan? **Kunci:** pengendali.
  2. Pihak yang memproses atas nama pengendali? **Kunci:** prosesor.
  3. Apakah consent adalah satu-satunya dasar hukum pemrosesan? **Kunci:** bukan.
  4. Apa yang perlu dipreservasi ketika ada dugaan kebocoran? **Kunci:** bukti/log yang relevan sesuai prosedur.
  5. Risiko tinggi pemrosesan data pribadi dapat memerlukan apa? **Kunci:** penilaian dampak pelindungan data pribadi sesuai UU PDP.

#### Kuis penguasaan topik 10C
1. UU PDP Indonesia bernomor berapa? **Kunci:** UU 27/2022.
2. Siapa subjek data pribadi? **Kunci:** individu yang terkait dengan data pribadi.
3. Sebutkan dua contoh data pribadi spesifik. **Kunci:** data kesehatan dan biometrik (contoh lain mengikuti UU).
4. Apa beda pengendali dan prosesor? **Kunci:** pengendali menentukan tujuan/kendali; prosesor memproses atas nama pengendali.
5. Apa tindakan awal saat insiden data? **Kunci:** containment, preservasi bukti, eskalasi, penilaian dampak, dan prosedur notifikasi.

### Topik 10D — Tata kelola TI, keamanan, wawancara, dan praktik SKB

#### Tata kelola TI vs manajemen TI

- **Tata kelola TI (IT governance):** menentukan arah, prinsip, akuntabilitas, prioritas, pengawasan, dan keputusan tingkat organisasi.
- **Manajemen TI:** merencanakan, membangun, menjalankan, memantau, dan memperbaiki layanan TI sehari-hari.

Analogi: tata kelola menentukan tujuan perjalanan, batas risiko, dan siapa yang bertanggung jawab; manajemen mengemudikan kendaraan, mengisi bahan bakar, memelihara mesin, dan memilih rute operasional.

#### Kontrol tata kelola yang sering muncul dalam studi kasus

| Kontrol | Pertanyaan yang dijawab |
|---|---|
| Inventaris aset | Sistem, data, perangkat, akun, dan vendor apa yang dimiliki? |
| Pemilik layanan/data | Siapa yang bertanggung jawab dan berwenang? |
| Klasifikasi informasi | Seberapa sensitif data dan bagaimana perlindungannya? |
| IAM / least privilege | Siapa boleh melakukan apa, dan mengapa? |
| Change management | Siapa menyetujui perubahan, diuji, dan dapat rollback? |
| Logging dan monitoring | Aktivitas apa yang dicatat dan siapa meninjau anomali? |
| Backup dan pemulihan | Bagaimana layanan dipulihkan setelah kegagalan? |
| Vendor management | Apa tanggung jawab, akses, SLA, dan exit plan penyedia? |
| Audit dan risiko | Bagaimana kontrol diuji dan temuan ditindaklanjuti? |

#### RTO dan RPO

- **RTO (Recovery Time Objective):** target waktu maksimal pemulihan layanan setelah gangguan.
- **RPO (Recovery Point Objective):** batas toleransi kehilangan data yang diukur dari titik waktu pemulihan.

Contoh: RTO 4 jam dan RPO 15 menit berarti organisasi menargetkan layanan kembali dalam 4 jam dan kehilangan data tidak lebih dari data 15 menit terakhir. Itu adalah target desain, bukan jaminan otomatis; harus didukung arsitektur, backup, replikasi, dan uji pemulihan.

#### Cara merespons studi kasus SKB IT

Gunakan urutan **T-A-R-I**:
1. **Tentukan masalah:** apa gejala, dampak, pengguna, dan ruang lingkupnya?
2. **Analisis risiko/akar masalah:** apa hipotesis teknis, bukti, dan prioritas risiko?
3. **Rencanakan tindakan:** solusi sementara, perbaikan permanen, keamanan, komunikasi, dan persetujuan.
4. **Indikator keberhasilan:** metrik, uji, dokumentasi, pemantauan, dan pencegahan berulang.

Contoh: portal layanan publik lambat pada jam sibuk. Jangan langsung membeli server. Periksa baseline latency, CPU/RAM, database query, cache, jaringan, pola trafik, log, dan kapasitas. Buat mitigasi aman, uji beban di lingkungan berizin, optimalkan bottleneck, dan laporkan indikator sebelum/sesudah.

#### Wawancara dengan metode STAR

- **Situation:** konteks singkat.
- **Task:** tanggung jawab atau tujuan.
- **Action:** tindakan pribadi yang konkret, termasuk koordinasi dan pertimbangan etis.
- **Result:** hasil yang terukur dan pelajaran.

Bagi fresh graduate yang belum memiliki pengalaman kerja formal, gunakan tugas kuliah, proyek pribadi, magang, organisasi, atau kegiatan sukarela. Jangan mengarang pengalaman.

#### Contoh soal berpembahasan

**Soal 1 — Mudah.** Dalam pemulihan layanan digital, RPO paling dekat dengan …

A. Waktu maksimum aplikasi harus aktif. B. Batas kehilangan data yang dapat diterima. C. Jumlah pengguna bersamaan. D. Kecepatan prosesor.

**Kunci: B.** RPO berhubungan dengan titik pemulihan dan toleransi kehilangan data.

**Soal 2 — Sedang.** Pegawai meminta akses administrator permanen karena lebih praktis, padahal hanya perlu membaca laporan. Pilihan terbaik adalah …

A. Memberi administrator. B. Memberi akses baca minimum sesuai tugas dan proses persetujuan. C. Meminjam akun atasan. D. Membagikan password tim.

**Kunci: B.** Prinsip least privilege dan akuntabilitas. A/C/D memperbesar risiko dan melanggar praktik identitas aman.

**Soal 3 — Sulit.** Saat wawancara, peserta diminta menjelaskan aplikasi yang pernah dibuat. Jawaban paling kuat adalah …

A. Menyebut semua teknologi tanpa konteks. B. Menjelaskan masalah, peran pribadi, keputusan desain, keamanan/data, hasil, dan pembelajaran secara terstruktur. C. Mengklaim mengerjakan seluruh sistem tim. D. Menyembunyikan kendala.

**Kunci: B.** Jawaban menunjukkan kompetensi, kejujuran, proses berpikir, dan hasil.


#### SPEC bank soal khusus topik 10D — Tata kelola, keamanan, wawancara, praktik SKB
- **Tipe:** governance, IAM, kontrol keamanan, kontinuitas layanan, studi kasus, wawancara.
- **Distribusi:** mudah 25%, sedang 50%, sulit 25%.
- **Pola pengecoh:** solusi tanpa otorisasi; admin permanen untuk semua; menghapus log; menyamakan RTO/RPO; jawaban wawancara tanpa bukti hasil.
- **5 soal contoh orisinal:**
  1. Apa tujuan least privilege? **Kunci:** memberi akses minimum sesuai tugas.
  2. Apa beda RTO dan RPO? **Kunci:** waktu pemulihan vs toleransi kehilangan data.
  3. Apa yang perlu dilakukan sebelum mengubah sistem produksi? **Kunci:** change approval, pengujian, rencana rollback, komunikasi.
  4. Mengapa audit log perlu dilindungi? **Kunci:** menjaga integritas bukti dan akuntabilitas.
  5. Struktur jawaban pengalaman dengan STAR? **Kunci:** Situation, Task, Action, Result.

#### Kuis penguasaan topik 10D
1. Apa yang ditentukan tata kelola TI? **Kunci:** arah, keputusan, akuntabilitas, risiko, dan pengawasan.
2. Apa fungsi IAM? **Kunci:** mengelola identitas dan hak akses.
3. Apa itu least privilege? **Kunci:** akses minimum yang diperlukan.
4. Apa beda RTO dan RPO? **Kunci:** target waktu pemulihan dan target titik pemulihan/toleransi kehilangan data.
5. Apa tujuan retrospective atau evaluasi pascainsiden? **Kunci:** memperbaiki proses dan mencegah pengulangan.

## 10.4 Fakta dan aturan kunci

| Materi | Aturan/konsep |
|---|---|
| SPBE | Perpres 95/2018 adalah kerangka SPBE nasional |
| Arsitektur SPBE | Perpres 132/2022 menetapkan Arsitektur SPBE Nasional |
| Transformasi digital terintegrasi | Perpres 82/2023 menekankan aplikasi prioritas, integrasi, interoperabilitas |
| Satu Data Indonesia | Perpres 39/2019; standar, metadata, interoperabilitas, kode referensi/data induk |
| ITE | UU 11/2008 telah diubah, termasuk UU 19/2016 dan UU 1/2024 |
| PSTE | PP 71/2019 mengatur penyelenggaraan sistem dan transaksi elektronik |
| Pelindungan data | UU 27/2022 mengatur data pribadi, dasar pemrosesan, hak, kewajiban, dan sanksi |
| Notifikasi insiden | Pasal 46 UU PDP memuat tenggat paling lambat 3 × 24 jam untuk pemberitahuan tertulis sebagaimana diatur pasal tersebut |
| Penilaian dampak | Pasal 34 UU PDP untuk pemrosesan berisiko tinggi |
| Tata kelola TI | Kejelasan pemilik, risiko, kebijakan, kontrol, pengawasan, dan bukti audit |

## 10.5 Pola soal dan jebakan khas

1. Menganggap SPBE sama dengan membuat website. SPBE mencakup tata kelola, proses, data, aplikasi, infrastruktur, keamanan, dan layanan.
2. Menganggap API otomatis berarti interoperabel. Makna, skema, kode, dan metadata juga harus konsisten.
3. Menukar produsen data dan walidata. Pahami peran pada Perpres SDI.
4. Menganggap persetujuan satu-satunya dasar pemrosesan data pribadi. UU PDP mengatur beberapa dasar.
5. Menganggap semua data pribadi punya tingkat kekhususan sama. UU PDP membedakan data pribadi spesifik dan umum.
6. Menghapus log setelah insiden. Log dapat menjadi bukti investigasi; amankan sesuai prosedur.
7. Menyamakan RTO dengan RPO. RTO = waktu; RPO = titik/toleransi kehilangan data.
8. Mengira developer berwenang sendiri menetapkan dasar hukum. Keputusan perlu melibatkan pengendali, pemilik proses, dan fungsi hukum/privasi.
9. Mengklaim kepatuhan hanya karena ada checkbox persetujuan. Perlu dasar pemrosesan, transparansi, kontrol, retensi, hak subjek, dan akuntabilitas.

## 10.6 SPEC bank soal

**Spesifikasi pedagogis aplikasi, bukan kisi-kisi resmi BKN.**

### Distribusi tipe dan tingkat kesulitan

| Tipe | Persentase |
|---|---:|
| Pemahaman regulasi | 25% |
| Penerapan pada desain sistem | 25% |
| Analisis kasus data/keamanan | 25% |
| Tata kelola dan proses | 15% |
| Wawancara/praktik SKB | 10% |

| Kesulitan | Persentase |
|---|---:|
| Mudah | 25% |
| Sedang | 50% |
| Sulit | 25% |

**Pola pengecoh:** mencampur UU ITE dan UU PDP; mengubah 3×24 jam menjadi 72 hari; menganggap seluruh pemrosesan harus berbasis consent; menukar walidata/produsen; mengartikan interoperabilitas hanya sebagai koneksi jaringan; memilih solusi teknis tanpa otorisasi.

### Lima soal contoh orisinal

1. **SPBE:** Dua aplikasi pemerintah memiliki sumber data yang berbeda untuk atribut yang sama. Langkah awal terbaik adalah menyepakati sumber otoritatif, definisi, metadata, dan mekanisme interoperabilitas. **Kunci: sumber otoritatif + standar data.**
2. **SDI:** Dataset tanpa definisi periode dan satuan sulit ditafsirkan. Komponen yang perlu diperbaiki adalah metadata dan standar data. **Kunci: metadata/standar data.**
3. **PDP:** Aplikasi ingin mengumpulkan nomor identitas, lokasi, dan biometrik padahal fitur tidak memerlukan semuanya. Prinsip yang diterapkan adalah minimisasi data, pembatasan tujuan, dan penilaian risiko. **Kunci: minimisasi + tujuan.**
4. **Insiden:** Log menunjukkan akun layanan digunakan tidak wajar. Tindakan yang tepat adalah aktivasi prosedur respons insiden, containment, preservasi bukti, eskalasi, dan penilaian kewajiban notifikasi. **Kunci: respons terstruktur.**
5. **Wawancara:** Jelaskan trade-off memilih database relasional untuk transaksi layanan. Jawaban harus mengaitkan integritas, transaksi, konsistensi, kebutuhan query, skala, operasi, dan alternatif. **Kunci: alasan berbasis kebutuhan dan trade-off.**

## 10.7 Kuis penguasaan

1. Regulasi utama SPBE adalah apa? **Kunci:** Perpres 95/2018.
2. Sebutkan empat prinsip Satu Data Indonesia. **Kunci:** standar data, metadata, interoperabilitas, kode referensi dan/atau data induk.
3. Apakah consent satu-satunya dasar pemrosesan data pribadi? **Kunci:** Tidak.
4. Apa beda RTO dan RPO? **Kunci:** RTO target waktu pemulihan; RPO toleransi kehilangan data berdasarkan titik pemulihan.
5. Apa struktur jawaban wawancara STAR? **Kunci:** Situation, Task, Action, Result.

## 10.8 Latihan praktik

**Mini-case 1 — Integrasi layanan:** Buat diagram konteks dua instansi yang bertukar data layanan. Tandai pemilik data, walidata, API, autentikasi, log, dan batas akses.

**Mini-case 2 — Privacy review:** Buat inventaris data pribadi, tujuan, dasar pemrosesan yang perlu ditelaah, pihak yang mengakses, retensi, kontrol, dan prosedur hak subjek. Jangan menetapkan dasar hukum tanpa otorisasi.

**Mini-case 3 — Insiden:** Susun runbook ketika file berisi data pribadi salah kirim. Cantumkan containment, pencatatan waktu, penerima, pelestarian bukti, eskalasi, penilaian risiko, notifikasi sesuai hukum, dan evaluasi pascainsiden.

**Mini-case 4 — Integrasi API:** Rancang spesifikasi endpoint, skema JSON, kode referensi, versioning, authentication, authorization, rate limit, dan contoh error yang tidak membocorkan data sensitif.

## 10.9 Hal yang Belum Pasti

- Arsitektur dan target implementasi SPBE dapat mengalami pembaruan kebijakan; periksa JDIH dan pedoman arsitektur terbaru. ⚠️
- Kewajiban teknis sektoral (kesehatan, keuangan, kependudukan, statistik, dan lain-lain) dapat menambah kontrol spesifik. ⚠️
- Kelembagaan pelaksana/pengawas pelindungan data dan aturan turunan dapat berubah; verifikasi pada JDIH resmi sebelum membuat keputusan kepatuhan. ⚠️
- Rincian materi wawancara dan praktik SKB IT tidak seragam antarkementerian/lembaga/pemda. ⚠️
- Materi ini merupakan pembelajaran umum, bukan pengganti telaah hukum untuk proyek riil. ✅

## 10.10 Sumber resmi dan tanggal akses

Semua sumber diakses 6 November 2026.

1. [Perpres 95 Tahun 2018 tentang SPBE — BPK](https://peraturan.bpk.go.id/Details/96913/perpres-no-95-tahun-2018) — status berlaku pada portal; dasar SPBE. ✅
2. [Perpres 132 Tahun 2022 tentang Arsitektur SPBE Nasional — BPK](https://peraturan.bpk.go.id/Details/233483) — status berlaku; arsitektur nasional. ✅
3. [Perpres 82 Tahun 2023 tentang Percepatan Transformasi Digital — BPK](https://peraturan.bpk.go.id/Details/273981/perpres-no-82-tahun-2023) — status berlaku; layanan digital terintegrasi. ✅
4. [Perpres 39 Tahun 2019 tentang Satu Data Indonesia — BPK](https://peraturan.bpk.go.id/Details/108813/perpres-no-39-tahun-2019) — status berlaku; prinsip dan tata kelola SDI. ✅
5. [UU 1 Tahun 2024 tentang Perubahan Kedua UU ITE — BPK](https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024) — perubahan kedua UU ITE. ✅
6. [PP 71 Tahun 2019 tentang PSTE — BPK](https://peraturan.bpk.go.id/Details/122030/pp-no-71-) — status berlaku pada portal. ✅
7. [UU 27 Tahun 2022 tentang Pelindungan Data Pribadi — BPK](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022) — dasar pelindungan data pribadi. ✅
8. [Naskah UU PDP — JDIH Kemkomdigi](https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/crc32/) — rujukan pasal tentang pemrosesan, hak subjek, penilaian dampak, dan insiden. ✅
9. [UU 25 Tahun 2009 tentang Pelayanan Publik — BPK](https://peraturan.bpk.go.id/Details/38748/uu-no-25-tahun-2009) — konteks layanan publik. ✅

---

# Akhir Bab 10
