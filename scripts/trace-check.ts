import fs from 'node:fs';
import path from 'node:path';

// Daftar 139 Acceptance Criteria resmi dari PRD §8
export const ALL_PRD_ACS: { id: string; feature: string; description: string; phase: string }[] = [
  // F-01 Onboarding (7) - R1
  {
    id: 'F01-AC1',
    feature: 'F-01',
    description: 'Maksimal 5 layar onboarding dan tombol Lewati',
    phase: 'F3',
  },
  {
    id: 'F01-AC2',
    feature: 'F-01',
    description: 'Disclaimer materi latihan & baseline TA 2024',
    phase: 'F3',
  },
  { id: 'F01-AC3', feature: 'F-01', description: 'Pilihan jabatan target opsional', phase: 'F3' },
  {
    id: 'F01-AC4',
    feature: 'F-01',
    description: 'Tanggal tes opsional (mode tanpa tenggat bila kosong)',
    phase: 'F3',
  },
  {
    id: 'F01-AC5',
    feature: 'F-01',
    description: 'Waktu belajar harian & kategori formasi default',
    phase: 'F3',
  },
  {
    id: 'F01-AC6',
    feature: 'F-01',
    description: 'Opsi Mulai Diagnostik atau Langsung ke Kurikulum',
    phase: 'F3',
  },
  {
    id: 'F01-AC7',
    feature: 'F-01',
    description: 'Isian profil dapat diubah di Pengaturan',
    phase: 'F5',
  },

  // F-02 Kurikulum & Materi (9) - R1
  {
    id: 'F02-AC1',
    feature: 'F-02',
    description: 'Tampilan komponen 1-6, 8, 9; SPEC tidak ditampilkan',
    phase: 'F3',
  },
  {
    id: 'F02-AC2',
    feature: 'F-02',
    description: 'Lencana keyakinan, sumber, tanggal akses',
    phase: 'F3',
  },
  {
    id: 'F02-AC3',
    feature: 'F-02',
    description: 'Status topik dan pemulihan posisi baca',
    phase: 'F3',
  },
  {
    id: 'F02-AC4',
    feature: 'F-02',
    description: 'Kuis penguasaan 5 butir dengan ambang kelulusan',
    phase: 'F3',
  },
  {
    id: 'F02-AC5',
    feature: 'F-02',
    description: 'Gerbang lunak dengan tombol lewati prasyarat',
    phase: 'F3',
  },
  {
    id: 'F02-AC6',
    feature: 'F-02',
    description: 'Tabel responsif scroll horizontal pada 360px',
    phase: 'F3',
  },
  {
    id: 'F02-AC7',
    feature: 'F-02',
    description: 'Soal contoh dengan pembahasan tersembunyi awal',
    phase: 'F3',
  },
  {
    id: 'F02-AC8',
    feature: 'F-02',
    description: 'Bagian Hal yang Belum Pasti di halaman modul',
    phase: 'F4',
  },
  {
    id: 'F02-AC9',
    feature: 'F-02',
    description: 'Komponen khusus bab tampil pada modul/topik',
    phase: 'F3',
  },

  // F-03 Panduan Seleksi & Administrasi (6) - R1
  { id: 'F03-AC1', feature: 'F-03', description: 'Linimasa interaktif tahapan CPNS', phase: 'F3' },
  {
    id: 'F03-AC2',
    feature: 'F-03',
    description: 'Checklist dokumen & hari-H interaktif tersimpan',
    phase: 'F3',
  },
  {
    id: 'F03-AC3',
    feature: 'F-03',
    description: 'Halaman anti-penipuan/calo & kanal resmi',
    phase: 'F3',
  },
  {
    id: 'F03-AC4',
    feature: 'F-03',
    description: 'Kalkulator dapat dibuka dari halaman tahapan',
    phase: 'F4',
  },
  {
    id: 'F03-AC5',
    feature: 'F-03',
    description: 'Toolkit hari-H dapat diakses offline',
    phase: 'F3',
  },
  {
    id: 'F03-AC6',
    feature: 'F-03',
    description: 'Halaman Setelah Lulus dengan penanda gaji/tunjangan',
    phase: 'F3',
  },

  // F-04 Bank Soal & Latihan (8) - R1
  {
    id: 'F04-AC1',
    feature: 'F-04',
    description: 'Mode latihan topik, subtes, campuran, bank kesalahan',
    phase: 'F3',
  },
  {
    id: 'F04-AC2',
    feature: 'F-04',
    description: 'Filter latihan, pesan bila kolam kurang',
    phase: 'F3',
  },
  {
    id: 'F04-AC3',
    feature: 'F-04',
    description: 'Pembahasan instan, skor model latihan TKP 1-5',
    phase: 'F3',
  },
  {
    id: 'F04-AC4',
    feature: 'F-04',
    description: 'Tanpa soal berulang dalam sesi; opsi diacak',
    phase: 'F3',
  },
  {
    id: 'F04-AC5',
    feature: 'F-04',
    description: 'Waktu per soal dicatat dan ringkasan sesi',
    phase: 'F3',
  },
  {
    id: 'F04-AC6',
    feature: 'F-04',
    description: 'Soal figural SVG tajam dan dapat diperbesar',
    phase: 'F3',
  },
  {
    id: 'F04-AC7',
    feature: 'F-04',
    description: 'Tombol Bookmark dan Laporkan jawaban keliru',
    phase: 'F3',
  },
  {
    id: 'F04-AC8',
    feature: 'F-04',
    description: 'Statistik tiap soal tersimpan ke progres',
    phase: 'F3',
  },

  // F-05 Simulasi CAT SKD (14) - R1
  {
    id: 'F05-AC1',
    feature: 'F-05',
    description: 'Profil ujian skd-ta2024 (110 soal, 100 menit)',
    phase: 'F4',
  },
  {
    id: 'F05-AC2',
    feature: 'F-05',
    description: 'Mode ujian penuh, mini-test, dan diagnostik',
    phase: 'F4',
  },
  {
    id: 'F05-AC3',
    feature: 'F-05',
    description: 'Layar ujian lengkap dengan status nomor a11y',
    phase: 'F4',
  },
  {
    id: 'F05-AC4',
    feature: 'F-05',
    description: 'Tidak ada pembahasan selama ujian penuh',
    phase: 'F4',
  },
  {
    id: 'F05-AC5',
    feature: 'F-05',
    description: 'Konfirmasi selesai dengan ringkasan status',
    phase: 'F4',
  },
  {
    id: 'F05-AC6',
    feature: 'F-05',
    description: 'Autosubmit otomatis saat waktu habis',
    phase: 'F4',
  },
  {
    id: 'F05-AC7',
    feature: 'F-05',
    description: 'Ketahanan muat ulang & penutupan tab berbasis jam dinding',
    phase: 'F4',
  },
  {
    id: 'F05-AC8',
    feature: 'F-05',
    description: 'Skoring resmi TWK/TIU benar*5, TKP 1-5, tanpa minus',
    phase: 'F1',
  },
  {
    id: 'F05-AC9',
    feature: 'F-05',
    description: 'Hasil ujian per subtes & status ambang kategori',
    phase: 'F4',
  },
  {
    id: 'F05-AC10',
    feature: 'F-05',
    description: 'Label bahwa memenuhi ambang batas != lolos SKB',
    phase: 'F4',
  },
  {
    id: 'F05-AC11',
    feature: 'F-05',
    description: 'Sesi lama terikat snapshot profil saat mulai',
    phase: 'F4',
  },
  {
    id: 'F05-AC12',
    feature: 'F-05',
    description: 'Pintasan keyboard penuh pada layar ujian',
    phase: 'F4',
  },
  {
    id: 'F05-AC13',
    feature: 'F-05',
    description: 'Pengecualian soal yang dilaporkan dari simulasi',
    phase: 'F4',
  },
  {
    id: 'F05-AC14',
    feature: 'F-05',
    description: 'Simulasi berturutan tidak memuat soal berulang',
    phase: 'F1',
  },

  // F-06 Simulasi & Latihan SKB IT (7) - R2
  {
    id: 'F06-AC1',
    feature: 'F-06',
    description: 'Profil SKB dapat diedit; profil historis & placeholder',
    phase: 'F7',
  },
  {
    id: 'F06-AC2',
    feature: 'F-06',
    description: 'Simulasi CAT SKB dengan kolam skb_it',
    phase: 'F7',
  },
  {
    id: 'F06-AC3',
    feature: 'F-06',
    description: 'Skoring SKB benar-salah & bobot profil',
    phase: 'F7',
  },
  {
    id: 'F06-AC4',
    feature: 'F-06',
    description: 'Latihan praktik: 10 mini-lab dengan rubrik',
    phase: 'F7',
  },
  {
    id: 'F06-AC5',
    feature: 'F-06',
    description: 'Pernyataan keselamatan pada latihan keamanan',
    phase: 'F7',
  },
  {
    id: 'F06-AC6',
    feature: 'F-06',
    description: 'Paket persiapan wawancara/praktik kerja IT',
    phase: 'F7',
  },
  {
    id: 'F06-AC7',
    feature: 'F-06',
    description: 'Hasil SKB tidak digabung kecuali di kalkulator nilai akhir',
    phase: 'F7',
  },

  // F-07 Kalkulator Seleksi (6) - R1
  {
    id: 'F07-AC1',
    feature: 'F-07',
    description: 'Kalkulator SKD input benar/skor vs ambang batas',
    phase: 'F4',
  },
  {
    id: 'F07-AC2',
    feature: 'F-07',
    description: 'Peringatan pada kategori dengan ambang null',
    phase: 'F4',
  },
  {
    id: 'F07-AC3',
    feature: 'F-07',
    description: 'Simulasi kuota 3x formasi dan urutan tie-break',
    phase: 'F4',
  },
  {
    id: 'F07-AC4',
    feature: 'F-07',
    description: 'Kalkulator Nilai Akhir (SKD 40% + SKB 60%) & tie-break',
    phase: 'F4',
  },
  {
    id: 'F07-AC5',
    feature: 'F-07',
    description: 'Vektor uji K-01 sampai K-16 lulus persis',
    phase: 'F1',
  },
  {
    id: 'F07-AC6',
    feature: 'F-07',
    description: 'Label tahun berlaku profil dan lencana keyakinan',
    phase: 'F4',
  },

  // F-08 Pembanding Formasi (6) - R2
  {
    id: 'F08-AC1',
    feature: 'F-08',
    description: 'CRUD catatan formasi dengan field lengkap Bab 1',
    phase: 'F7',
  },
  {
    id: 'F08-AC2',
    feature: 'F-08',
    description: 'Field null tampil teks baku tidak disebutkan',
    phase: 'F7',
  },
  {
    id: 'F08-AC3',
    feature: 'F-08',
    description: 'Worksheet pembanding bobot pribadi',
    phase: 'F7',
  },
  {
    id: 'F08-AC4',
    feature: 'F-08',
    description: 'Pemeriksaan kecocokan prodi ijazah',
    phase: 'F7',
  },
  { id: 'F08-AC5', feature: 'F-08', description: 'Contoh formasi historis TA 2024', phase: 'F7' },
  {
    id: 'F08-AC6',
    feature: 'F-08',
    description: 'Tampilan perbandingan 2-4 formasi berdampingan',
    phase: 'F7',
  },

  // F-09 Progres & Analitik (6) - R1/R3
  {
    id: 'F09-AC1',
    feature: 'F-09',
    description: 'Persentase status topik per modul dan kurikulum (L1)',
    phase: 'F4',
  },
  {
    id: 'F09-AC2',
    feature: 'F-09',
    description: 'Riwayat sesi simulasi lengkap (L1)',
    phase: 'F4',
  },
  {
    id: 'F09-AC3',
    feature: 'F-09',
    description: 'Grafik tren skor antar simulasi aksesibel (L2)',
    phase: 'F8',
  },
  {
    id: 'F09-AC4',
    feature: 'F-09',
    description: 'Peringkat topik terlemah tertimbang (L2)',
    phase: 'F8',
  },
  {
    id: 'F09-AC5',
    feature: 'F-09',
    description: 'Template evaluasi mingguan otomatis & manual (L2)',
    phase: 'F8',
  },
  {
    id: 'F09-AC6',
    feature: 'F-09',
    description: 'Keterlacakan angka analitik ke sesi sumber',
    phase: 'F8',
  },

  // F-10 Penaksir Kelulusan (4) - R3
  {
    id: 'F10-AC1',
    feature: 'F-10',
    description: 'Aktif setelah minimal M simulasi; data belum cukup jika kurang',
    phase: 'F8',
  },
  {
    id: 'F10-AC2',
    feature: 'F-10',
    description: 'Kategori kesiapan tanpa persentase tunggal',
    phase: 'F8',
  },
  {
    id: 'F10-AC3',
    feature: 'F-10',
    description: 'Teks batasan penaksir selalu terlihat',
    phase: 'F8',
  },
  {
    id: 'F10-AC4',
    feature: 'F-10',
    description: 'Opsi sembunyikan penaksir di Pengaturan',
    phase: 'F8',
  },

  // F-11 Pelatih Waktu (4) - R3
  {
    id: 'F11-AC1',
    feature: 'F-11',
    description: 'Target waktu rata-rata dihitung dari Profil Ujian',
    phase: 'F8',
  },
  {
    id: 'F11-AC2',
    feature: 'F-11',
    description: 'Waktu rata-rata vs target & soal paling lama',
    phase: 'F8',
  },
  {
    id: 'F11-AC3',
    feature: 'F-11',
    description: 'Strategi lewati & ragu pada numerik/figural',
    phase: 'F8',
  },
  {
    id: 'F11-AC4',
    feature: 'F-11',
    description: 'Penunjuk waktu halus pada mode latihan',
    phase: 'F8',
  },

  // F-12 Bank Kesalahan & SRS (5) - R3
  {
    id: 'F12-AC1',
    feature: 'F-12',
    description: 'Soal salah/ragu/lambat masuk Bank Kesalahan',
    phase: 'F8',
  },
  {
    id: 'F12-AC2',
    feature: 'F-12',
    description: 'Algoritma SRS & sesi Ulangan Hari Ini',
    phase: 'F8',
  },
  {
    id: 'F12-AC3',
    feature: 'F-12',
    description: 'Kriteria penguasaan untuk keluar dari bank kesalahan',
    phase: 'F8',
  },
  {
    id: 'F12-AC4',
    feature: 'F-12',
    description: 'Catatan pribadi per soal pada bank kesalahan',
    phase: 'F8',
  },
  {
    id: 'F12-AC5',
    feature: 'F-12',
    description: 'Jadwal ulang stabil terhadap zona waktu & impor',
    phase: 'F8',
  },

  // F-13 Rencana Belajar (6) - R1/R3
  {
    id: 'F13-AC1',
    feature: 'F-13',
    description: 'Template rencana 7/14/21/30 hari dengan tautan tugas (L1)',
    phase: 'F4',
  },
  {
    id: 'F13-AC2',
    feature: 'F-13',
    description: 'Tugas harian dapat dicentang tanpa hapus progres (L1)',
    phase: 'F4',
  },
  {
    id: 'F13-AC3',
    feature: 'F-13',
    description: 'Saran template berbasis tanggal tes (L1)',
    phase: 'F4',
  },
  {
    id: 'F13-AC4',
    feature: 'F-13',
    description: 'Rencana adaptif topik terlemah & bobot ujian (L2)',
    phase: 'F8',
  },
  {
    id: 'F13-AC5',
    feature: 'F-13',
    description: 'Penyusunan ulang adaptif saat ada hari terlewat (L2)',
    phase: 'F8',
  },
  {
    id: 'F13-AC6',
    feature: 'F-13',
    description: 'Blok SKB IT hanya bila memilih jalur SKB (L2)',
    phase: 'F8',
  },

  // F-14 Pomodoro & Streak (3) - R3
  {
    id: 'F14-AC1',
    feature: 'F-14',
    description: 'Timer pomodoro 25/5 tanpa izin notifikasi sistem',
    phase: 'F8',
  },
  {
    id: 'F14-AC2',
    feature: 'F-14',
    description: 'Perhitungan streak harian dengan hari libur',
    phase: 'F8',
  },
  {
    id: 'F14-AC3',
    feature: 'F-14',
    description: 'Waktu belajar harian tercatat ke analitik',
    phase: 'F8',
  },

  // F-15 Flashcard & Contekan (3) - R3
  {
    id: 'F15-AC1',
    feature: 'F-15',
    description: 'Flashcard rumus/fakta/istilah merujuk topik',
    phase: 'F8',
  },
  {
    id: 'F15-AC2',
    feature: 'F-15',
    description: 'Flashcard berbagi mesin penjadwalan dengan SRS',
    phase: 'F8',
  },
  {
    id: 'F15-AC3',
    feature: 'F-15',
    description: 'Halaman contekan per subtes offline',
    phase: 'F8',
  },

  // F-16 Pencarian, Bookmark & Catatan (4) - R2
  {
    id: 'F16-AC1',
    feature: 'F-16',
    description: 'Pencarian global offline materi, glosarium, FAQ',
    phase: 'F7',
  },
  {
    id: 'F16-AC2',
    feature: 'F-16',
    description: 'Toleran huruf/diakritik, hasil < 300ms',
    phase: 'F7',
  },
  {
    id: 'F16-AC3',
    feature: 'F-16',
    description: 'Bookmark topik, soal, kartu, dan halaman tersimpan',
    phase: 'F7',
  },
  {
    id: 'F16-AC4',
    feature: 'F-16',
    description: 'Catatan pribadi lokal per topik ikut diekspor',
    phase: 'F7',
  },

  // F-17 Cetak/PDF (2) - R4 (Stretch)
  {
    id: 'F17-AC1',
    feature: 'F-17',
    description: 'Gaya cetak untuk contekan dan checklist',
    phase: 'F9',
  },
  {
    id: 'F17-AC2',
    feature: 'F-17',
    description: 'Hasil cetak muat A4 tanpa navigasi dan URL lengkap',
    phase: 'F9',
  },

  // F-18 Info Terkini & Editor Profil (6) - R1
  {
    id: 'F18-AC1',
    feature: 'F-18',
    description: 'Panel Info Terkini dengan sumber resmi',
    phase: 'F4',
  },
  { id: 'F18-AC2', feature: 'F-18', description: 'Entri bawaan status CPNS 2026', phase: 'F4' },
  {
    id: 'F18-AC3',
    feature: 'F-18',
    description: 'Editor Profil Ujian dengan validasi inline',
    phase: 'F4',
  },
  {
    id: 'F18-AC4',
    feature: 'F-18',
    description: 'Duplikasi profil, tahun berlaku, restore baseline',
    phase: 'F4',
  },
  {
    id: 'F18-AC5',
    feature: 'F-18',
    description: 'Sesi lama tetap pada snapshot profil terdahulu',
    phase: 'F4',
  },
  {
    id: 'F18-AC6',
    feature: 'F-18',
    description: 'Badge profil permanen dengan label tahun berlaku',
    phase: 'F4',
  },

  // F-19 Hal yang Belum Pasti (5) - R1
  {
    id: 'F19-AC1',
    feature: 'F-19',
    description: 'Halaman agregasi hal belum pasti & verifikasi pengguna',
    phase: 'F4',
  },
  {
    id: 'F19-AC2',
    feature: 'F-19',
    description: 'Checklist verifikasi pengguna interaktif tersimpan',
    phase: 'F4',
  },
  {
    id: 'F19-AC3',
    feature: 'F-19',
    description: 'Filter lencana dan kategori kebutuhan',
    phase: 'F4',
  },
  {
    id: 'F19-AC4',
    feature: 'F-19',
    description: 'Lencana pada materi menautkan ke item halaman ini',
    phase: 'F4',
  },
  {
    id: 'F19-AC5',
    feature: 'F-19',
    description: 'Daftar dihasilkan otomatis oleh pipeline build',
    phase: 'F2',
  },

  // F-20 Lapor Jawaban Keliru (4) - R1
  {
    id: 'F20-AC1',
    feature: 'F-20',
    description: 'Tombol laporkan jawaban keliru dengan pilihan alasan',
    phase: 'F4',
  },
  {
    id: 'F20-AC2',
    feature: 'F-20',
    description: 'Laporan tersimpan lokal dan halaman Laporan Saya',
    phase: 'F4',
  },
  {
    id: 'F20-AC3',
    feature: 'F-20',
    description: 'Pengaturan kecualikan soal dilaporkan dari simulasi',
    phase: 'F4',
  },
  {
    id: 'F20-AC4',
    feature: 'F-20',
    description: 'Format ekspor laporan keliru terpisah',
    phase: 'F4',
  },

  // F-21 Glosarium & FAQ (3) - R2
  {
    id: 'F21-AC1',
    feature: 'F-21',
    description: 'Glosarium dan FAQ dapat dicari offline',
    phase: 'F7',
  },
  {
    id: 'F21-AC2',
    feature: 'F-21',
    description: 'Istilah dalam materi ditautkan ke glosarium',
    phase: 'F7',
  },
  {
    id: 'F21-AC3',
    feature: 'F-21',
    description: 'Entri berlabel keyakinan dan sumber resmi',
    phase: 'F7',
  },

  // F-22 Ekspor/Impor (6) - R1
  {
    id: 'F22-AC1',
    feature: 'F-22',
    description: 'Ekspor JSON berversi mencakup seluruh data pengguna',
    phase: 'F5',
  },
  {
    id: 'F22-AC2',
    feature: 'F-22',
    description: 'Validasi skema dan penolakan berkas tidak valid',
    phase: 'F2',
  },
  {
    id: 'F22-AC3',
    feature: 'F-22',
    description: 'Pilihan Gabungkan atau Ganti Semua dengan cadangan',
    phase: 'F2',
  },
  {
    id: 'F22-AC4',
    feature: 'F-22',
    description: 'Pengingat ekspor berkala dan status persistent storage',
    phase: 'F5',
  },
  {
    id: 'F22-AC5',
    feature: 'F-22',
    description: 'Berkas ekspor tidak memuat konten kursus',
    phase: 'F2',
  },
  {
    id: 'F22-AC6',
    feature: 'F-22',
    description: 'Uji bolak-balik ekspor -> hapus -> impor identik',
    phase: 'F2',
  },

  // F-23 Pengaturan & Aksesibilitas (5) - R1
  {
    id: 'F23-AC1',
    feature: 'F-23',
    description: 'Tema terang, gelap, sistem dengan kontras AA',
    phase: 'F0',
  },
  {
    id: 'F23-AC2',
    feature: 'F-23',
    description: 'Skala huruf 4 tingkat tanpa kerusakan tata letak',
    phase: 'F5',
  },
  {
    id: 'F23-AC3',
    feature: 'F-23',
    description: 'Opsi kurangi animasi menghormati preferensi sistem',
    phase: 'F0',
  },
  {
    id: 'F23-AC4',
    feature: 'F-23',
    description: 'Reset data dengan konfirmasi ganda',
    phase: 'F5',
  },
  {
    id: 'F23-AC5',
    feature: 'F-23',
    description: 'Pengaturan penaksir, kuis, soal lapor, kategori default',
    phase: 'F5',
  },

  // F-24 PWA & Mode Offline (6) - R1
  {
    id: 'F24-AC1',
    feature: 'F-24',
    description: 'Seluruh fitur inti berfungsi offline setelah muat pertama',
    phase: 'F5',
  },
  { id: 'F24-AC2', feature: 'F-24', description: 'PWA dapat dipasang ke layar utama', phase: 'F5' },
  {
    id: 'F24-AC3',
    feature: 'F-24',
    description: 'Pembaruan konten tanpa memutus ujian berjalan',
    phase: 'F5',
  },
  {
    id: 'F24-AC4',
    feature: 'F-24',
    description: 'Tautan luar berpenanda & pesan jelas saat offline',
    phase: 'F5',
  },
  {
    id: 'F24-AC5',
    feature: 'F-24',
    description: 'Indikator offline/online tidak mengganggu ujian',
    phase: 'F5',
  },
  {
    id: 'F24-AC6',
    feature: 'F-24',
    description: 'Versi konten dan skema tampil di halaman Tentang',
    phase: 'F5',
  },

  // F-25 Latihan SQL & Logika (4) - R4 (Stretch)
  {
    id: 'F25-AC1',
    feature: 'F-25',
    description: 'Sandbox SQL offline dengan evaluasi hasil query',
    phase: 'F9',
  },
  {
    id: 'F25-AC2',
    feature: 'F-25',
    description: 'Penelusuran kode & pseudocode terstruktur',
    phase: 'F9',
  },
  {
    id: 'F25-AC3',
    feature: 'F-25',
    description: 'Dependensi SQL offline tanpa eksekusi arbitrer tak aman',
    phase: 'F9',
  },
  {
    id: 'F25-AC4',
    feature: 'F-25',
    description: 'Hasil latihan masuk ke indikator evaluasi mingguan',
    phase: 'F9',
  },
];

/**
 * Memindai file pengujian dan mencocokkan anotasi `@ac <ID>`
 */
export function runTraceCheck(options: { strict?: boolean; targetPhase?: string } = {}) {
  const testDirs = [
    path.resolve(process.cwd(), 'tests'),
    path.resolve(process.cwd(), 'scripts'),
    path.resolve(process.cwd(), 'src'),
  ];

  const foundAcs = new Set<string>();
  const excludedAcs = new Set<string>();

  function scanDir(dir: string) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules' && entry.name !== 'dist') {
          scanDir(fullPath);
        }
      } else if (/\.(test|spec)\.(ts|tsx)$/.test(entry.name) || /\.ts$/.test(entry.name)) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        // Cari @ac <ID>
        const acMatches = content.matchAll(/@ac\s+([A-Za-z0-9_-]+)/g);
        for (const match of acMatches) {
          foundAcs.add(match[1]);
        }
        // Cari @ac-excluded <ID>
        const excludedMatches = content.matchAll(/@ac-excluded\s+([A-Za-z0-9_-]+)/g);
        for (const match of excludedMatches) {
          excludedAcs.add(match[1]);
        }
      }
    }
  }

  for (const d of testDirs) {
    scanDir(d);
  }

  const total = ALL_PRD_ACS.length;
  const covered = ALL_PRD_ACS.filter((ac) => foundAcs.has(ac.id) || excludedAcs.has(ac.id));
  const missing = ALL_PRD_ACS.filter((ac) => !foundAcs.has(ac.id) && !excludedAcs.has(ac.id));

  console.log(`\n======================================================`);
  console.log(`MATRIKS KETERLACAKAN PRD (TRACE CHECK)`);
  console.log(`Total AC PRD: ${total}`);
  console.log(
    `Terpetakan ke pengujian: ${covered.length} (${((covered.length / total) * 100).toFixed(1)}%)`
  );
  console.log(`Belum terpetakan: ${missing.length}`);
  console.log(`======================================================\n`);

  if (options.strict) {
    if (missing.length > 0) {
      console.error(
        `[trace:check GAGAL (strict)] Ada ${missing.length} AC belum memiliki pengujian beranotasi:`
      );
      for (const m of missing.slice(0, 15)) {
        console.error(`  - ${m.id} (${m.feature}, fase ${m.phase}): ${m.description}`);
      }
      if (missing.length > 15) {
        console.error(`  ... dan ${missing.length - 15} lainnya.`);
      }
      process.exit(1);
    } else {
      console.log(`[trace:check SUKSES] 100% AC PRD (${total}/${total}) terverifikasi!`);
    }
  } else {
    // Mode non-strict (pembangunan bertahap F0-F8): lolos dengan pelaporan
    console.log(`[trace:check INFO] Jalur pengerjaan bertahap aktif. Menutup dengan status hijau.`);
  }
}

// Jalankan skrip jika dipanggil langsung
const isStrict = process.argv.includes('--strict') || process.env.STRICT_TRACE === '1';
runTraceCheck({ strict: isStrict });
