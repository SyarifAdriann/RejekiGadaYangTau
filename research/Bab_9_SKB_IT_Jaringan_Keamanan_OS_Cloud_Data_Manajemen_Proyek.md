# Bab 9 — SKB IT Bagian 2: Jaringan, Keamanan Siber, Sistem Operasi, Cloud, Data/BI, dan Proyek TI

**Research Pack CPNS | Tanggal akses sumber: 6 November 2026**  
**Sasaran:** pelamar jabatan IT, Pranata Komputer, Manggala Informatika, Penata Kelola Sistem dan Teknologi Informasi, serta jabatan terkait.

> **Batas klaim:** Ini adalah fondasi teknis profesional, bukan satu silabus SKB resmi untuk semua instansi. Contoh ujian praktik historis berbeda menurut jabatan dan instansi. Periksa pengumuman formasi serta standar kompetensi jabatan.

## 9.1 Tujuan belajar
1. Menjelaskan konsep jaringan, model OSI/TCP-IP, alamat IP, DNS, DHCP, routing, switching, dan protokol umum.
2. Mengidentifikasi ancaman siber dan memilih kontrol keamanan yang proporsional.
3. Menjelaskan proses, memori, file system, permission, service, dan perintah dasar sistem operasi.
4. Membedakan IaaS, PaaS, SaaS, deployment cloud, dan tanggung jawab bersama.
5. Menjelaskan konsep data pipeline, warehouse, BI, statistik, serta metrik dasar machine learning.
6. Menyusun rencana proyek TI, risiko, stakeholder, deliverable, sprint, dan pengendalian perubahan.

## 9.2 Prasyarat
- Dasar komputer dan internet.
- Pemahaman pemrograman/SQL dari Bab 8 membantu, tetapi tidak wajib untuk seluruh topik.
- Pahami perbedaan perangkat keras, sistem operasi, aplikasi, dan data.

## 9.3 Topik 1 — Jaringan komputer dan sistem operasi

### Tujuan belajar
- Membaca gambaran aliran data dari klien ke server.
- Mengenali lapisan OSI dan TCP/IP.
- Memahami IP, subnet, DNS, DHCP, NAT, routing, switching, TCP, UDP, HTTP/HTTPS.
- Menjelaskan fungsi OS dan melakukan troubleshooting dasar.

### Penjelasan jaringan dari nol
Jaringan komputer menghubungkan perangkat agar dapat bertukar data. Analogi: alamat IP seperti alamat rumah; router seperti petugas yang memilih jalan antarjaringan; switch menghubungkan perangkat dalam satu LAN; DNS seperti buku kontak yang menerjemahkan nama domain menjadi alamat IP.

**Model OSI 7 lapisan** adalah model konseptual untuk memahami fungsi komunikasi:
1. Physical: sinyal, kabel, radio, konektor.
2. Data Link: frame, MAC address, switching.
3. Network: IP dan routing.
4. Transport: TCP/UDP dan port.
5. Session: pengelolaan sesi komunikasi (pembagian konseptual).
6. Presentation: representasi, encoding, enkripsi (pembagian konseptual).
7. Application: protokol yang digunakan aplikasi, misalnya HTTP, DNS, SMTP.

Model TCP/IP lebih praktis dalam implementasi internet dan sering diringkas menjadi Link, Internet, Transport, Application.

**TCP** berorientasi koneksi dan menyediakan mekanisme pengiriman andal/berurutan. **UDP** lebih ringan dan tidak menjamin pengiriman/urutan dengan cara TCP. DNS menerjemahkan nama domain; DHCP mendistribusikan konfigurasi IP; HTTP/HTTPS dipakai komunikasi web; HTTPS adalah HTTP yang dilindungi TLS.

**Alamat IP:** IPv4 berukuran 32 bit, ditulis dalam empat oktet desimal (mis. 192.0.2.10); IPv6 berukuran 128 bit dan menggunakan notasi heksadesimal. CIDR `/24` berarti 24 bit bagian prefix jaringan, bukan berarti selalu tersedia 24 host.

### Penjelasan sistem operasi dari nol
Sistem operasi mengelola sumber daya perangkat dan menyediakan layanan bagi aplikasi. Komponen yang penting:
- Process: program yang sedang dieksekusi.
- Thread: unit eksekusi di dalam proses.
- Scheduler: menentukan giliran CPU.
- Memory management: mengelola RAM/virtual memory.
- File system: menyimpan dan menata berkas.
- Permission: menentukan siapa boleh membaca/menulis/mengeksekusi.
- Service/daemon: proses latar belakang.

### Fakta kunci
| Komponen | Kegunaan |
|---|---|
| Switch | Menghubungkan perangkat dalam LAN, meneruskan frame berdasarkan MAC |
| Router | Menghubungkan jaringan dan meneruskan paket berdasarkan IP/rute |
| Firewall | Mengizinkan/memblokir trafik berdasarkan kebijakan |
| DNS | Nama domain ↔ record alamat/layanan |
| DHCP | Distribusi konfigurasi IP secara dinamis |
| TCP | Koneksi, urutan, retransmisi/keandalan |
| UDP | Datagram tanpa jaminan delivery/urutan pada lapisan transport |
| Port | Mengidentifikasi endpoint layanan pada host |
| Process | Program berjalan dengan resource dan ruang alamat |
| File permission | Kontrol akses ke berkas/direktori |

Contoh port umum: HTTP 80, HTTPS 443, DNS 53, SSH 22, SMTP submission 587, RDP 3389. Port dapat dikonfigurasi berbeda; jangan menganggap nomor port saja membuktikan identitas atau keamanan layanan.

### Contoh soal
**1 (mudah).** Perangkat yang menghubungkan beberapa jaringan dan memilih jalur paket berdasarkan alamat IP adalah …
A. Switch; B. Router; C. Hub; D. Repeater.
**Kunci: B.** Router melakukan routing antarjaringan.

**2 (sedang).** Pengguna dapat membuka situs melalui alamat IP tetapi gagal memakai nama domain. Komponen yang pertama patut diperiksa adalah …
A. DNS; B. RAM; C. Printer; D. GPU.
**Kunci: A.** Akses IP bekerja tetapi resolusi nama gagal mengarah ke DNS.

**3 (sulit).** Sebuah server menjawab ping tetapi aplikasi web tidak dapat dibuka. Kesimpulan terbaik …
A. Pasti seluruh jaringan sehat; B. Ping hanya membuktikan keterjangkauan ICMP tertentu, perlu cek port, service, firewall, TLS, dan log aplikasi; C. DNS pasti salah; D. Server pasti aman.
**Kunci: B.** Ping bukan tes lengkap untuk layanan aplikasi.

### Pola soal & jebakan
- Switch dan router memiliki fungsi berbeda.
- Ping sukses tidak menjamin port aplikasi terbuka.
- DNS bukan layanan yang menyimpan seluruh konten situs.
- TCP/UDP dan IP bekerja pada lapisan berbeda.
- Jangan mengeksekusi perintah jaringan destruktif sebelum memahami dampaknya.

### SPEC bank soal
- **Tipe:** identifikasi perangkat, layer, protokol, troubleshooting skenario.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** DNS disamakan DHCP; switch disamakan router; port disamakan IP; ping dianggap tes aplikasi.
- **5 soal orisinal:**
  1. Alamat IP otomatis dari jaringan: DHCP.
  2. Protokol transport yang umum dipakai web andal: TCP.
  3. Fungsi router: meneruskan paket antarjaringan.
  4. HTTPS memakai lapisan keamanan TLS.
  5. Hak akses file hanya read untuk kelompok: permission harus dibatasi sesuai kebijakan sistem operasi.

### Kuis penguasaan
1. DNS melakukan apa? **Kunci:** resolusi nama/record domain.
2. DHCP melakukan apa? **Kunci:** distribusi konfigurasi IP.
3. Layer OSI untuk routing IP? **Kunci:** Network/lapisan 3.
4. Apa beda process dan thread? **Kunci:** process adalah instance program dengan resource/ruang alamat; thread adalah alur eksekusi dalam proses.
5. Ping sukses menjamin aplikasi bekerja? **Kunci:** tidak.

## 9.4 Topik 2 — Keamanan siber dan keamanan aplikasi

### Tujuan belajar
- Memahami confidentiality, integrity, availability.
- Membedakan autentikasi dan otorisasi.
- Menerapkan least privilege, MFA, enkripsi, hashing, backup, logging.
- Mengenali phishing, malware, ransomware, injection, broken access control, misconfiguration.
- Menjelaskan respons insiden dasar.

### Penjelasan dari nol
Keamanan siber melindungi sistem, jaringan, aplikasi, dan data dari akses/perubahan/gangguan yang tidak sah.

Tiga tujuan klasik adalah **CIA triad**:
- Confidentiality: informasi hanya diakses pihak berwenang.
- Integrity: informasi tidak diubah secara tidak sah dan tetap akurat.
- Availability: informasi/layanan tersedia saat dibutuhkan.

**Authentication** menjawab “siapa kamu?”; **authorization** menjawab “apa yang boleh kamu lakukan?”. Login membuktikan identitas; role dan permission menentukan akses. Least privilege memberi akses minimum sesuai tugas.

Perbedaan kriptografi:
- Encryption: data dapat dipulihkan dengan kunci yang tepat.
- Hashing: menghasilkan digest satu arah; cocok untuk integritas dan penyimpanan password dengan algoritma password hashing yang tepat, bukan hash cepat umum.
- Digital signature: memberi bukti integritas dan autentisitas penandatangan dengan pasangan kunci, dengan validitas bergantung tata kelola sertifikat/kunci.

**Ancaman:** phishing menipu pengguna agar menyerahkan kredensial; malware adalah perangkat lunak berbahaya; ransomware mengunci/mengenkripsi data untuk memeras; injection memanipulasi input agar dieksekusi sebagai perintah/query.

OWASP Top 10:2025 memuat risiko web seperti broken access control, security misconfiguration, software supply chain failures, cryptographic failures, injection, insecure design, authentication failures, software/data integrity failures, logging/alerting failures, dan mishandling of exceptional conditions. [OWASP Top 10:2025](https://top10.owasp.org/2025/), akses 6 November 2026. ✅ sebagai rilis OWASP terkini yang diperiksa.

NIST CSF 2.0 mengorganisasi hasil keamanan siber ke enam fungsi: Govern, Identify, Protect, Detect, Respond, Recover. [NIST CSF 2.0](https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final), akses 6 November 2026. ✅

### Fakta kunci
| Kontrol | Tujuan |
|---|---|
| MFA | Menambah faktor verifikasi selain password |
| Least privilege | Membatasi hak akses minimum |
| Patch management | Menutup kerentanan yang sudah diperbaiki vendor |
| Backup teruji | Memulihkan data dan layanan |
| Logging | Merekam aktivitas penting |
| Monitoring/alerting | Mendeteksi pola atau anomali |
| Segmentation | Membatasi pergerakan antarbagian jaringan |
| Encryption at rest/in transit | Melindungi data tersimpan/dalam transmisi |
| Incident response | Mengendalikan, menginvestigasi, dan memulihkan insiden |

### Contoh soal
**1 (mudah).** Login membuktikan identitas pengguna. Proses ini disebut …
A. Authorization; B. Authentication; C. Accounting; D. Routing.
**Kunci: B.** Autentikasi memverifikasi identitas; otorisasi menentukan izin.

**2 (sedang).** Aplikasi menerima input pengguna lalu langsung menyambungkannya ke query SQL. Risiko utama …
A. SQL injection; B. DDoS fisik; C. kehilangan kabel; D. DNS cache.
**Kunci: A.** Input harus dipisahkan dari struktur query, misalnya prepared statements.

**3 (sulit).** File server dienkripsi ransomware. Organisasi memiliki backup harian pada jaringan yang sama dan backup belum pernah diuji. Tindakan perbaikan strategis …
A. Hanya mengganti wallpaper; B. Isolasi insiden, pertahankan bukti, respons terkoordinasi, lalu tingkatkan backup offline/immutable dan uji pemulihan; C. Menghapus log; D. Membayar tanpa analisis.
**Kunci: B.** Menggabungkan containment, investigasi, dan recovery resilien. C merusak bukti.

### Pola soal & jebakan
- Hash bukan encryption; password tidak boleh disimpan sebagai plaintext.
- Authentication bukan authorization.
- Backup yang belum diuji bukan bukti pemulihan berhasil.
- MFA tidak menghapus seluruh risiko phishing/session theft.
- Security bukan tugas satu divisi saja; perlu governance, people, process, technology.

### SPEC bank soal
- **Tipe:** CIA, kontrol akses, kriptografi, ancaman web, respons insiden.
- **Distribusi:** mudah 25%, sedang 55%, sulit 20%.
- **Pengecoh:** hash dianggap dapat didekripsi; login dianggap izin penuh; backup lokal dianggap kebal ransomware; patch tanpa uji.
- **5 soal orisinal:**
  1. Data dimodifikasi tanpa izin: ancaman integrity.
  2. Pegawai hanya diberi akses ke modul tugas: least privilege.
  3. Password disimpan dengan password hashing adaptif bersalt: mitigasi penyimpanan password.
  4. Aplikasi salah konfigurasi bucket storage publik: security misconfiguration.
  5. Indikator insiden meningkat: detect, lalu respond berdasarkan playbook.

### Kuis penguasaan
1. CIA berarti? **Kunci:** confidentiality, integrity, availability.
2. Authentication menjawab? **Kunci:** siapa pengguna.
3. Authorization menjawab? **Kunci:** izin apa yang dimiliki.
4. Enkripsi data in transit melindungi? **Kunci:** data saat dikirim melalui jaringan.
5. Fungsi NIST CSF 2.0? **Kunci:** Govern, Identify, Protect, Detect, Respond, Recover.

## 9.5 Topik 3 — Cloud computing, virtualisasi, container, dan layanan infrastruktur

### Tujuan belajar
- Membedakan IaaS, PaaS, dan SaaS.
- Membedakan public, private, hybrid, dan community cloud secara konseptual.
- Menjelaskan virtual machine, container, object/block/file storage.
- Menilai keamanan, biaya, ketersediaan, dan ketergantungan vendor.

### Penjelasan dari nol
Cloud computing memberikan akses sesuai permintaan ke sumber daya komputasi melalui jaringan dengan model layanan yang dikelola penyedia dan/atau pelanggan.

| Model | Yang disediakan | Yang umumnya tetap dikelola pelanggan |
|---|---|---|
| IaaS | Compute, storage, network virtual | OS, middleware, aplikasi, data, konfigurasi akses |
| PaaS | Infrastruktur dan platform runtime/development | Kode aplikasi, konfigurasi aplikasi, data, akses |
| SaaS | Aplikasi siap pakai | Pengguna, data yang dimasukkan, konfigurasi penggunaan tertentu |

Google Cloud menjelaskan IaaS, PaaS, dan SaaS sebagai tingkat abstraksi dengan pembagian tanggung jawab berbeda. [Google Cloud — PaaS vs IaaS vs SaaS](https://cloud.google.com/learn/paas-vs-iaas-vs-saas), akses 6 November 2026. ✅

**VM** menjalankan OS tamu di atas virtualisasi; **container** mengemas aplikasi dan dependensinya dengan berbagi kernel host (pada container Linux pada umumnya), sehingga lebih ringan tetapi bukan batas keamanan sempurna.

Jenis penyimpanan:
- Block storage: blok perangkat/volume, sering untuk disk VM/database.
- File storage: direktori/file bersama.
- Object storage: objek dengan metadata dan key, cocok untuk banyak file/blob.

### Contoh soal
**1 (mudah).** Aplikasi email siap pakai berbasis web paling tepat termasuk …
A. IaaS; B. PaaS; C. SaaS; D. LAN.
**Kunci: C.** SaaS menyediakan aplikasi siap pakai.

**2 (sedang).** Tim ingin mengelola OS, middleware, dan aplikasi sendiri tetapi menyewa compute/network virtual. Model paling cocok …
A. SaaS; B. IaaS; C. PaaS penuh; D. On-premises saja.
**Kunci: B.** IaaS memberi kontrol lebih besar atas stack di atas infrastruktur.

**3 (sulit).** Instansi memindahkan data sensitif ke cloud tanpa meninjau lokasi, enkripsi, IAM, backup, dan kontrak. Risiko utama …
A. Cloud otomatis tidak aman; B. Kesalahan tata kelola dan shared responsibility; C. Semua risiko hilang jika public cloud; D. Hanya risiko bandwidth.
**Kunci: B.** Keamanan cloud bergantung konfigurasi, kontrol, kontrak, klasifikasi, dan tanggung jawab bersama.

### Pola soal & jebakan
- Cloud bukan otomatis murah atau aman.
- IaaS/PaaS/SaaS dibedakan berdasarkan tanggung jawab yang dikelola.
- Container bukan VM ringan dalam arti semua isolasinya identik.
- Perhatikan vendor lock-in, lokasi data, SLA, backup, dan exit plan.

### SPEC bank soal
- **Tipe:** klasifikasi layanan, arsitektur, storage, keamanan dan biaya cloud.
- **Distribusi:** 30/50/20.
- **Pengecoh:** menyamakan hosting biasa dengan SaaS; menganggap provider mengelola semua risiko; object storage sebagai file system.
- **5 soal orisinal:**
  1. Aplikasi HR siap pakai: SaaS.
  2. Runtime terkelola untuk deployment aplikasi: PaaS.
  3. VM dan disk virtual: IaaS.
  4. Arsip dokumen besar dengan metadata: object storage.
  5. Kebijakan IAM salah konfigurasi: risiko keamanan milik konfigurasi pelanggan/penyedia sesuai tanggung jawab.

### Kuis penguasaan
1. Tiga model layanan utama? **Kunci:** IaaS, PaaS, SaaS.
2. VM berbeda dari container karena? **Kunci:** VM umumnya memiliki OS tamu sendiri; container berbagi kernel host.
3. Object storage cocok untuk? **Kunci:** objek/blob dan metadata.
4. Apakah cloud berarti provider menanggung semua risiko? **Kunci:** tidak.
5. Apa vendor lock-in? **Kunci:** ketergantungan yang membuat perpindahan penyedia mahal/sulit.

## 9.6 Topik 4 — Data, statistik, BI, data warehouse, dan machine learning dasar

### Tujuan belajar
- Membedakan data operasional, warehouse, dan dashboard BI.
- Memahami ETL/ELT, dimensi, fakta, dan skema bintang.
- Menghitung/menafsirkan mean, median, modus, dan variasi sederhana.
- Membedakan classification, regression, dan clustering.
- Memilih metrik evaluasi yang sesuai konteks.

### Penjelasan dari nol
Data adalah catatan; informasi adalah data yang diberi konteks; insight adalah kesimpulan yang membantu keputusan. BI mengubah data menjadi laporan/dashboard untuk mendukung keputusan.

**ETL:** Extract (ambil), Transform (bersihkan/ubah), Load (muat). **ELT:** data dimuat dulu ke target lalu transformasi dilakukan di sana. Data warehouse menyimpan data terintegrasi untuk analisis historis.

**Star schema:** tabel fakta menyimpan kejadian/nilai (mis. transaksi), tabel dimensi menjelaskan entitas (tanggal, produk, unit). Dokumentasi Microsoft menjelaskan fakta untuk observasi/transaksi dan dimensi untuk filter/pengelompokan. [Microsoft Learn — Star schema](https://learn.microsoft.com/id-id/power-bi/guidance/star-schema), akses 6 November 2026. ✅

Statistik:
- Mean = jumlah nilai / banyak data.
- Median = nilai tengah setelah diurutkan.
- Modus = nilai yang paling sering muncul.
- Rentang = maksimum − minimum.

Machine learning:
- Classification: memprediksi kategori.
- Regression: memprediksi angka kontinu.
- Clustering: mengelompokkan tanpa label target yang tersedia.

Google ML Crash Course menjelaskan klasifikasi, regresi, evaluasi, dan pengolahan data numerik/kategorikal. [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course/), akses 6 November 2026. ✅

### Fakta kunci
| Istilah | Arti |
|---|---|
| ETL | Extract, Transform, Load |
| Data mart | Bagian data warehouse untuk kebutuhan domain tertentu |
| Fact table | Pengukuran/kejadian dengan foreign key dimensi |
| Dimension table | Konteks untuk filter dan group |
| Accuracy | Proporsi prediksi benar |
| Precision | TP/(TP+FP) |
| Recall | TP/(TP+FN) |
| F1 | Harmonic mean precision dan recall |
| Overfitting | Model terlalu menyesuaikan data latih dan buruk pada data baru |
| Data leakage | Informasi yang seharusnya tidak tersedia saat prediksi masuk ke pelatihan/evaluasi |

### Contoh soal
**1 (mudah).** Prediksi apakah email spam atau bukan adalah …
A. Regression; B. Classification; C. Clustering; D. Compression.
**Kunci: B.** Targetnya kategori.

**2 (sedang).** Data 2, 3, 3, 4, 100 memiliki mean jauh di atas median karena …
A. Tidak ada outlier; B. Nilai 100 menarik rata-rata ke atas; C. Modus 100; D. Median harus 100.
**Kunci: B.** Mean sensitif terhadap nilai ekstrem; median lebih robust.

**3 (sulit).** Dalam klasifikasi penyakit langka, false negative sangat mahal. Metrik yang perlu diprioritaskan bersama analisis threshold adalah …
A. Recall; B. Hanya accuracy; C. Ukuran file model; D. Jumlah fitur.
**Kunci: A.** Recall menilai proporsi kasus positif yang tertangkap; perlu trade-off precision dan konsekuensi operasional.

### Pola soal & jebakan
- Accuracy dapat menyesatkan pada kelas tidak seimbang.
- Precision dan recall berbeda penyebut.
- Clustering tidak memerlukan label target seperti supervised classification.
- Jangan membuat data leakage dari fitur yang baru tersedia setelah peristiwa target.
- Dashboard yang indah tidak otomatis berarti data berkualitas.

### SPEC bank soal
- **Tipe:** statistik, ETL, dimensional model, klasifikasi ML, metrik evaluasi.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** mean/median tertukar; precision/recall tertukar; fact/dimension tertukar; akurasi dipakai tanpa melihat distribusi kelas.
- **5 soal orisinal:**
  1. Data kategori target: classification.
  2. Prediksi pendapatan bulan depan: regression.
  3. Tabel dimensi tanggal untuk filter: dimension table.
  4. Recall = TP/(TP+FN).
  5. Model memiliki skor train 99% tetapi test 60%: indikasi overfitting.

### Kuis penguasaan
1. Apa beda ETL dan ELT? **Kunci:** urutan transformasi terhadap pemuatan.
2. Apa fungsi tabel dimensi? **Kunci:** filter, grouping, konteks.
3. Mean sensitif pada apa? **Kunci:** outlier/nilai ekstrem.
4. Apa tugas klasifikasi? **Kunci:** memprediksi kelas/kategori.
5. Apa itu data leakage? **Kunci:** kebocoran informasi yang membuat evaluasi/pelatihan tidak realistis.

## 9.7 Topik 5 — Manajemen proyek TI

### Tujuan belajar
- Menyusun scope, jadwal, anggaran, risiko, kualitas, komunikasi, dan stakeholder.
- Memahami waterfall dan Scrum.
- Menjelaskan product backlog, sprint, increment, review, retrospective, dan Definition of Done.
- Membedakan risiko, isu, asumsi, dan dependensi.

### Penjelasan dari nol
Proyek adalah pekerjaan sementara untuk menghasilkan produk/layanan/hasil tertentu. Proyek TI sering gagal bukan karena kode saja, tetapi karena kebutuhan kabur, stakeholder tidak selaras, data buruk, keamanan terlupakan, atau perubahan tanpa kendali.

**Waterfall** menggunakan tahapan yang relatif berurutan dan cocok jika ruang lingkup stabil serta dokumentasi/approval formal diperlukan. **Agile** mengembangkan produk bertahap, menerima umpan balik, dan menyesuaikan prioritas. Scrum adalah salah satu framework Agile; bukan sinonim seluruh Agile.

Dalam Scrum Guide 2020:
- Product Owner bertanggung jawab memaksimalkan nilai produk dan mengelola Product Backlog.
- Scrum Master membantu efektivitas Scrum.
- Developers membangun increment yang memenuhi Definition of Done.
- Sprint adalah event berdurasi tetap maksimal satu bulan.
- Event utama: Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.
Sumber: [Scrum Guide resmi](https://scrumguides.org/scrum-guide.html), akses 6 November 2026. ✅

### Fakta kunci
| Elemen proyek | Pertanyaan |
|---|---|
| Scope | Apa yang termasuk/tidak termasuk? |
| Schedule | Kapan dan ketergantungan apa? |
| Cost | Sumber daya/biaya berapa? |
| Quality | Kriteria penerimaan dan mutu? |
| Risk | Apa yang mungkin terjadi dan mitigasinya? |
| Stakeholder | Siapa dipengaruhi/berwenang? |
| Change control | Bagaimana usulan perubahan disetujui? |
| Acceptance | Siapa yang menerima output dan berdasarkan kriteria apa? |

### Contoh soal
**1 (mudah).** Daftar pekerjaan yang diprioritaskan dalam Scrum disebut …
A. Product Backlog; B. Incident log; C. Network route; D. Data dictionary.
**Kunci: A.** Product Backlog berisi pekerjaan/fitur yang diprioritaskan.

**2 (sedang).** Stakeholder meminta fitur baru di tengah sprint. Respons yang tepat …
A. Langsung mengubah sprint tanpa komunikasi; B. Diskusikan dampak dan prioritas dengan Product Owner serta ikuti aturan Scrum; C. Hapus semua backlog; D. Menyembunyikan perubahan.
**Kunci: B.** Perubahan harus dikelola transparan dan menjaga tujuan sprint.

**3 (sulit).** Proyek melewati tenggat karena integrasi sistem eksternal belum tersedia. Faktor ini paling tepat dicatat sebagai …
A. Risiko/dependensi proyek; B. Warna UI; C. Output selesai; D. Tidak perlu dilacak.
**Kunci: A.** Dependensi eksternal perlu owner, jadwal, mitigasi, dan rencana alternatif.

### Pola soal & jebakan
- Agile bukan berarti tanpa dokumentasi, estimasi, atau kontrol.
- Daily Scrum bukan rapat laporan kepada manajer; tujuannya inspeksi progres dan adaptasi rencana.
- Risiko adalah kejadian potensial; isu sudah terjadi.
- Scope creep muncul ketika ruang lingkup bertambah tanpa pengendalian dampak.

### SPEC bank soal
- **Tipe:** metodologi, peran Scrum, risiko, scope, perubahan, prioritas.
- **Distribusi:** mudah 30%, sedang 50%, sulit 20%.
- **Pengecoh:** Scrum Master dianggap atasan teknis; Product Owner disamakan project sponsor; isu dan risiko tertukar.
- **5 soal orisinal:**
  1. Pekerjaan prioritas: Product Backlog.
  2. Pertemuan refleksi proses sprint: Retrospective.
  3. Potensi vendor terlambat: risk/dependency.
  4. Vendor terlambat hari ini: issue.
  5. Fitur tanpa acceptance criteria: kebutuhan belum cukup jelas untuk penerimaan.

### Kuis penguasaan
1. Siapa mengelola Product Backlog? **Kunci:** Product Owner.
2. Apa tujuan retrospective? **Kunci:** memperbaiki efektivitas tim/proses.
3. Beda risiko dan isu? **Kunci:** risiko potensial; isu sudah terjadi.
4. Apa itu scope creep? **Kunci:** penambahan scope tak terkendali.
5. Mengapa acceptance criteria penting? **Kunci:** memberi dasar objektif untuk menilai selesai/diterima.

## 9.8 Mini-lab persiapan SKB IT
Kerjakan latihan berikut secara mandiri:
1. **Jaringan:** gambar arsitektur kantor kecil dengan router, switch, access point, VLAN pegawai/tamu, DHCP, DNS, firewall, dan server.
2. **Keamanan:** buat threat model ringkas portal layanan publik: aset, aktor, ancaman, kemungkinan, dampak, kontrol.
3. **OS:** dokumentasikan cara memeriksa proses, disk, memori, service, dan log pada Windows/Linux di lingkungan latihan.
4. **Cloud:** bandingkan IaaS/PaaS/SaaS untuk aplikasi persuratan serta tanggung jawab keamanan.
5. **BI:** buat skema bintang sederhana dari transaksi layanan dan dashboard waktu penyelesaian.
6. **Proyek:** buat backlog, estimasi, risiko, rencana sprint, acceptance criteria, dan demo increment.

Jangan menjalankan pemindaian jaringan, eksploitasi, atau pengujian penetrasi pada sistem instansi tanpa izin tertulis dan ruang lingkup resmi.

## 9.9 Hal yang Belum Pasti
- Materi dan kedalaman SKB IT berbeda berdasarkan jabatan/instansi. ⚠️
- Tool tertentu (Cisco, Linux, Windows Server, SQL engine, cloud vendor, Power BI) tidak dapat dianggap wajib untuk seluruh formasi. ⚠️
- Penggunaan port/protokol dapat dikonfigurasi berbeda; daftar port hanya referensi umum. ✅ sebagai default umum, bukan kepastian konfigurasi.
- Versi OWASP, dokumentasi vendor, dan layanan cloud terus berubah; periksa rilis terbaru sebelum menyusun materi aplikasi yang terkunci versinya. ⚠️

## 9.10 Sumber dan tanggal akses
1. [Microsoft Learn — Windows Commands](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands) — referensi perintah Windows. Akses 6 November 2026. ✅
2. [NIST Cybersecurity Framework 2.0](https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final) — kerangka keamanan siber. Akses 6 November 2026. ✅
3. [OWASP Top 10:2025](https://top10.owasp.org/2025/) — risiko aplikasi web. Akses 6 November 2026. ✅
4. [Google Cloud — IaaS/PaaS/SaaS](https://cloud.google.com/learn/paas-vs-iaas-vs-saas) — model layanan cloud. Akses 6 November 2026. ✅
5. [Microsoft Learn — Star Schema](https://learn.microsoft.com/id-id/power-bi/guidance/star-schema) — data warehouse/BI. Akses 6 November 2026. ✅
6. [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course/) — pengantar ML. Akses 6 November 2026. ✅
7. [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html) — peran dan event Scrum. Akses 6 November 2026. ✅

---

# Akhir Bab 9
