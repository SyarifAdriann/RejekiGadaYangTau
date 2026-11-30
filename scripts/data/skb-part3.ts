import type { RawSkbQuestion } from './skb-part1';

export const SKB_PART3_QUESTIONS: Record<string, RawSkbQuestion[]> = {
  // 9. Sistem Pemerintahan Berbasis Elektronik (SPBE)
  'skb-it-09-spbe': [
    {
      question_id: 'q-skb-09-001',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'regulasi-dasar-spbe',
      difficulty: 'mudah',
      stem: 'Peraturan Presiden Republik Indonesia yang menjadi landasan hukum utama penyelenggaraan Sistem Pemerintahan Berbasis Elektronik (SPBE) terpadu secara nasional adalah...',
      options: [
        { option_id: 'a', text: 'Perpres Nomor 95 Tahun 2018' },
        { option_id: 'b', text: 'Perpres Nomor 39 Tahun 2019' },
        { option_id: 'c', text: 'Undang-Undang Nomor 1 Tahun 2024' },
        { option_id: 'd', text: 'Peraturan Pemerintah Nomor 71 Tahun 2019' },
        { option_id: 'e', text: 'Instruksi Presiden Nomor 3 Tahun 2003' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Peraturan Presiden Nomor 95 Tahun 2018 adalah dasar hukum utama SPBE nasional untuk mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, dan akuntabel.',
        per_option: {
          a: 'Benar; Perpres No. 95 Tahun 2018 mengatur tentang Sistem Pemerintahan Berbasis Elektronik.',
          b: 'Perpres No. 39 Tahun 2019 mengatur tentang Satu Data Indonesia (SDI).',
          c: 'UU No. 1 Tahun 2024 mengatur tentang Perubahan Kedua UU ITE.',
          d: 'PP No. 71 Tahun 2019 mengatur tentang Penyelenggaraan Sistem dan Transaksi Elektronik (PSTE).',
          e: 'Inpres No. 3 Tahun 2003 adalah kebijakan awal e-Government masa lampau.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 95/2018 JDIH BPK' },
      sources: [
        {
          title: 'Perpres Nomor 95 Tahun 2018 tentang SPBE',
          url: 'https://peraturan.bpk.go.id/Details/96913/perpres-no-95-tahun-2018',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-09-002',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'arsitektur-spbe-nasional',
      difficulty: 'sedang',
      stem: 'Berdasarkan Perpres No. 132 Tahun 2022 tentang Arsitektur SPBE Nasional, kerangka kerja Arsitektur SPBE terdiri atas enam domain terintegrasi. Manakah yang BUKAN merupakan salah satu dari enam domain tersebut?',
      options: [
        { option_id: 'a', text: 'Domain Proses Bisnis' },
        { option_id: 'b', text: 'Domain Data dan Informasi' },
        { option_id: 'c', text: 'Domain Layanan SPBE' },
        { option_id: 'd', text: 'Domain Komersialisasi Produk Digital' },
        { option_id: 'e', text: 'Domain Keamanan SPBE' },
      ],
      answer_key: 'd',
      explanation: {
        summary:
          'Enam domain Arsitektur SPBE Nasional adalah: 1. Proses Bisnis, 2. Data dan Informasi, 3. Layanan SPBE, 4. Aplikasi SPBE, 5. Infrastruktur SPBE, dan 6. Keamanan SPBE. Domain Komersialisasi tidak ada dalam arsitektur pemerintahan.',
        per_option: {
          a: 'Domain Proses Bisnis adalah domain resmi SPBE.',
          b: 'Domain Data dan Informasi adalah domain resmi SPBE.',
          c: 'Domain Layanan SPBE adalah domain resmi SPBE.',
          d: 'Benar; Komersialisasi bukan domain Arsitektur SPBE Nasional.',
          e: 'Domain Keamanan SPBE adalah domain resmi SPBE.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 132/2022 tentang Arsitektur SPBE Nasional',
      },
      sources: [
        {
          title: 'Perpres No. 132 Tahun 2022',
          url: 'https://peraturan.bpk.go.id/Details/233483',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-09-003',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'tingkat-kematangan-spbe',
      difficulty: 'sedang',
      stem: 'Dalam evaluasi indeks kematangan SPBE oleh KemenPANRB, indikator penerapan layanan SPBE yang telah terintegrasi secara dinamis antarsistem instansi dan adaptif terhadap perubahan kebutuhan publik berada pada tingkat (level) kematangan...',
      options: [
        { option_id: 'a', text: 'Tingkat 1: Rintisan' },
        { option_id: 'b', text: 'Tingkat 2: Terkelola' },
        { option_id: 'c', text: 'Tingkat 3: Terstandarisasi' },
        { option_id: 'd', text: 'Tingkat 4: Terintegrasi / Terpadu' },
        { option_id: 'e', text: 'Tingkat 5: Optimum' },
      ],
      answer_key: 'e',
      explanation: {
        summary:
          'Tingkat kematangan SPBE (skala 1-5): Level 1 (Rintisan/informasi), Level 2 (Terkelola/interaksi dua arah), Level 3 (Terstandarisasi/transaksi), Level 4 (Terintegrasi antarlayanan), Level 5 (Optimum/adaptif dan kolaboratif berkelanjutan).',
        per_option: {
          a: 'Level 1: Rintisan (layanan informasi satu arah).',
          b: 'Level 2: Terkelola (layanan interaksi).',
          c: 'Level 3: Terstandarisasi (layanan transaksi daring).',
          d: 'Level 4: Terintegrasi (kolaborasi data antar-layanan instansi).',
          e: 'Benar; Level 5 (Optimum) adalah tingkat tertinggi yang adaptif, dinamis, dan terus berimprovisasi.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'PermenPANRB No. 59 Tahun 2020 tentang Pemantauan dan Evaluasi SPBE',
      },
      sources: [
        { title: 'Pedoman Evaluasi SPBE KemenPANRB', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-09-004',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'pusat-data-nasional',
      difficulty: 'mudah',
      stem: 'Infrastruktur SPBE terbagi (shared infrastructure) yang disediakan oleh pemerintah pusat untuk menyatukan penempatan server dan basis data seluruh kementerian, lembaga, dan pemerintah daerah guna efisiensi anggaran adalah...',
      options: [
        { option_id: 'a', text: 'Pusat Data Nasional (PDN)' },
        { option_id: 'b', text: 'Server Komputer Lokal Dinas' },
        { option_id: 'c', text: 'Cloud Server Publik Asing' },
        { option_id: 'd', text: 'Warnet Pemerintah' },
        { option_id: 'e', text: 'Jaringan VPN Komersial' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pusat Data Nasional (PDN) adalah fasilitas komputasi awan dan data center bersama yang dibangun Kementerian Kominfo/Kemkomdigi untuk menampung sistem elektronik instansi pemerintah sesuai mandat Perpres 95/2018.',
        per_option: {
          a: 'Benar; Pusat Data Nasional (PDN) adalah infrastruktur SPBE berbagi pakai nasional.',
          b: 'Data center lokal mandiri yang terfragmentasi justru dihindari untuk efisiensi belanja negara.',
          c: 'Server publik asing di luar yurisdiksi regulasi melanggar kedaulatan data pemerintah.',
          d: 'Bukan infrastruktur resmi pemerintah.',
          e: 'Bukan infrastruktur resmi pusat data SPBE.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 95/2018 Pasal 27 tentang Pusat Data Nasional',
      },
      sources: [{ title: 'Perpres SPBE No. 95/2018', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-09-005',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'splp-interoperabilitas',
      difficulty: 'sedang',
      stem: 'Komponen Sistem Penghubung Layanan Pemerintah (SPLP) dalam arsitektur SPBE berfungsi sebagai...',
      options: [
        { option_id: 'a', text: 'Platform media sosial interaksi pegawai antar dinas' },
        {
          option_id: 'b',
          text: 'Perangkat lunak middleware integrasi dan jembatan pertukaran data (Enterprise Service Bus / API Gateway) antar-sistem elektronik instansi pemerintah',
        },
        { option_id: 'c', text: 'Antivirus terpusat untuk komputer desktop ASN' },
        { option_id: 'd', text: 'Mesin pencetak kartu identitas pegawai otomatis' },
        { option_id: 'e', text: 'Server pemutar video sosialisasi program dinas' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Sistem Penghubung Layanan Pemerintah (SPLP) berfungsi sebagai gerbang integrasi data dan interoperabilitas antarlayanan SPBE melalui API terstandar, routing pesan, dan audit log pertukaran data lintas instansi.',
        per_option: {
          a: 'Bukan media sosial pegawai.',
          b: 'Benar; SPLP adalah middleware interoperabilitas pertukaran data resmi SPBE.',
          c: 'Bukan antivirus desktop.',
          d: 'Bukan alat pencetak kartu fisik.',
          e: 'Bukan media streaming video.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 95/2018 Pasal 29 tentang Sistem Penghubung Layanan Pemerintah',
      },
      sources: [
        { title: 'Pedoman Interoperabilitas SPLP Kominfo', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-09-006',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'jaringan-intra-pemerintah',
      difficulty: 'sedang',
      stem: 'Jaringan Intra Pemerintah (JIP) menurut regulasi SPBE diselenggarakan dengan tujuan untuk...',
      options: [
        {
          option_id: 'a',
          text: 'Menyediakan akses Wi-Fi gratis tanpa sandi di seluruh ruang publik',
        },
        {
          option_id: 'b',
          text: 'Menghubungkan jaringan komputer tertutup antar-instansi pemerintah secara aman, terisolasi dari internet publik, dan berkecepatan tinggi',
        },
        { option_id: 'c', text: 'Menggantikan seluruh operator seluler komersial di Indonesia' },
        { option_id: 'd', text: 'Menyiarkan siaran radio pemerintah daerah' },
        { option_id: 'e', text: 'Memblokir akses ke seluruh website luar negeri' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Jaringan Intra Pemerintah (JIP) adalah jaringan komunikasi tertutup (closed private network) yang aman dan terenkripsi untuk menghubungkan simpul komunikasi antar-instansi pemerintah.',
        per_option: {
          a: 'Bukan layanan Wi-Fi publik terbuka.',
          b: 'Benar; JIP adalah jaringan tertutup antarpemerintah yang aman dari intrik internet publik.',
          c: 'Bukan operator seluler komersial.',
          d: 'Bukan pemancar radio penyiaran.',
          e: 'Bukan firewall sensor internet nasional.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 95/2018 Pasal 28 tentang Jaringan Intra Pemerintah',
      },
      sources: [{ title: 'Perpres SPBE No. 95/2018', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-09-007',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'aplikasi-umum-vs-khusus',
      difficulty: 'sedang',
      stem: 'Sesuai ketentuan SPBE, aplikasi yang dibangun oleh pemerintah pusat untuk digunakan secara bersama oleh seluruh kementerian, lembaga, dan pemda dengan fungsi standar yang sama (contoh: SRIKANDI untuk kearsipan persuratan dinas) dikategorikan sebagai...',
      options: [
        { option_id: 'a', text: 'Aplikasi Khusus' },
        { option_id: 'b', text: 'Aplikasi Umum' },
        { option_id: 'c', text: 'Aplikasi Komersial' },
        { option_id: 'd', text: 'Aplikasi Open Source Pihak Ketiga' },
        { option_id: 'e', text: 'Aplikasi Uji Coba' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Aplikasi Umum SPBE adalah aplikasi yang sama, standar, dan diterapkan bersama oleh berbagai instansi pemerintah (contoh: SRIKANDI untuk persuratan, SP4N-LAPOR! untuk aspirasi). Aplikasi Khusus dibangun untuk kebutuhan unik tugas fungsi instansi tertentu.',
        per_option: {
          a: 'Aplikasi Khusus dibangun khusus untuk fungsi spesifik yang tidak ada pada aplikasi umum.',
          b: 'Benar; Aplikasi Umum adalah aplikasi standar bersama lintas instansi pemerintah.',
          c: 'Bukan aplikasi komersial berbayar perorangan.',
          d: 'Kategori resmi Perpres 95/2018 hanya membedakan Aplikasi Umum dan Aplikasi Khusus.',
          e: 'Bukan status pengujian.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 95/2018 Pasal 32 tentang Aplikasi SPBE',
      },
      sources: [{ title: 'Perpres SPBE No. 95/2018', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-09-008',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'tim-koordinasi-spbe',
      difficulty: 'sedang',
      stem: 'Kementerian yang bertindak sebagai Koordinator Tim Koordinasi SPBE Nasional yang memimpin perumusan kebijakan, evaluasi, dan pemantauan SPBE nasional adalah...',
      options: [
        { option_id: 'a', text: 'Kementerian Keuangan' },
        { option_id: 'b', text: 'Kementerian Dalam Negeri' },
        {
          option_id: 'c',
          text: 'Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi (KemenPANRB)',
        },
        { option_id: 'd', text: 'Kementerian Hukum dan HAM' },
        { option_id: 'e', text: 'Badan Pengawas Keuangan dan Pembangunan (BPKP)' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Kementerian PANRB memimpin Tim Koordinasi SPBE Nasional yang beranggotakan Kementerian Kominfo, Bappenas, Kemenkeu, Kemendagri, BSSN, dan BRIN.',
        per_option: {
          a: 'Kemenkeu mengkoordinasikan penganggaran SPBE terpadu.',
          b: 'Kemendagri mengkoordinasikan penerapan SPBE di tingkat pemerintah daerah.',
          c: 'Benar; KemenPANRB adalah Ketua Koordinator Tim Koordinasi SPBE Nasional.',
          d: 'Kemenkumham membidangi harmonisasi regulasi hukum perundang-undangan.',
          e: 'BPKP membidangi pengawasan dan audit akuntabilitas.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 95/2018 Pasal 63 Tim Koordinasi SPBE Nasional',
      },
      sources: [{ title: 'Perpres Nomor 95 Tahun 2018', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-09-009',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'moratorium-aplikasi-spbe',
      difficulty: 'sedang',
      stem: 'Kebijakan pemerintah dalam transformasi digital melarang kementerian/lembaga/pemda membuat aplikasi baru yang fungsinya telah tersedia pada Aplikasi Umum SPBE Nasional. Kebijakan ini dikenal sebagai...',
      options: [
        { option_id: 'a', text: 'Moratorium Pembangunan Aplikasi Sejenis / Integrasi Aplikasi' },
        { option_id: 'b', text: 'Privatisasi Server Daerah' },
        { option_id: 'c', text: 'Pembatasan Lisensi Software' },
        { option_id: 'd', text: 'Audit Forensik Tahunan' },
        { option_id: 'e', text: 'Standardisasi Gaji Programmer ASN' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pemerintah menerbitkan kebijakan moratorium pembuatan aplikasi baru yang duplikatif untuk mencegah pemborosan anggaran APBN/APBD dan mendorong konsolidasi ke Aplikasi SPBE Berbagi Pakai.',
        per_option: {
          a: 'Benar; Moratorium aplikasi duplikatif mewajibkan pemanfaatan aplikasi umum nasional.',
          b: 'Pemerintah tidak memprivatisasi server.',
          c: 'Bukan pembatasan lisensi komersial.',
          d: 'Audit forensik adalah respons insiden kejahatan digital.',
          e: 'Standardisasi gaji ASN diatur tersendiri dalam manajemen kepegawaian.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Surat Edaran MenPANRB tentang Keterpaduan Layanan Digital Nasional',
      },
      sources: [
        { title: 'SE MenPANRB Keterpaduan Layanan Digital', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-09-010',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'csirt-keamanan-spbe',
      difficulty: 'sedang',
      stem: 'Unit kerja tanggap darurat yang wajib dibentuk pada setiap instansi pemerintah untuk menangani dan merespons insiden keamanan siber pada sistem SPBE disebut...',
      options: [
        { option_id: 'a', text: 'Computer Security Incident Response Team (CSIRT)' },
        { option_id: 'b', text: 'Helpdesk Layanan Publik' },
        { option_id: 'c', text: 'Satuan Polisi Pamong Praja' },
        { option_id: 'd', text: 'Panitia Pengadaan Barang dan Jasa' },
        { option_id: 'e', text: 'Pejabat Pengelola Informasi dan Dokumentasi (PPID)' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'CSIRT (Computer Security Incident Response Team) instansi pemerintah bertindak sebagai garda terdepan penanganan insiden siber yang dikoordinasikan oleh BSSN (Pusat CSIRT Nasional).',
        per_option: {
          a: 'Benar; CSIRT (di instansi disebut Tim Tanggap Insiden Siber) mengamankan SPBE.',
          b: 'Helpdesk melayani keluhan umum pengguna, bukan investigasi teknis siber.',
          c: 'Satpol PP adalah penegak perda ketertiban umum fisik.',
          d: 'Panitia pengadaan bertugas memproses lelang belanja barang dan jasa.',
          e: 'PPID melayani keterbukaan informasi publik UU KIP.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Peraturan BSSN No. 10 Tahun 2020 tentang Pembentukan CSIRT',
      },
      sources: [{ title: 'Peraturan BSSN tentang CSIRT', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-09-011',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'govtech-indonesia',
      difficulty: 'sedang',
      stem: 'Berdasarkan Perpres No. 82 Tahun 2023 tentang Percepatan Transformasi Digital dan Keterpaduan Layanan Digital Nasional, penyelenggara teknologi pemerintah terpadu (GovTech Indonesia) yang ditugaskan adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Perum Percetakan Uang Republik Indonesia (INA DIGITAL / Perum Peruri)',
        },
        { option_id: 'b', text: 'PT Telkom Indonesia' },
        { option_id: 'c', text: 'Badan Siber dan Sandi Negara' },
        { option_id: 'd', text: 'PT Pos Indonesia' },
        { option_id: 'e', text: 'Kementerian Perhubungan' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Perpres No. 82 Tahun 2023 menugaskan BUMN Perum Peruri sebagai GovTech Indonesia (INA DIGITAL) untuk mengintegrasikan layanan digital prioritas nasional.',
        per_option: {
          a: 'Benar; Perum Peruri ditugaskan sebagai GovTech Indonesia pengelola INA DIGITAL.',
          b: 'PT Telkom adalah BUMN telekomunikasi, bukan institusi GovTech pelaksana mandat Perpres 82/2023.',
          c: 'BSSN membidangi keamanan siber dan persandian negara.',
          d: 'PT Pos Indonesia membidangi logistik dan kurir.',
          e: 'Kemenhub membidangi sektor transportasi.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 82 Tahun 2023 Pasal 6 tentang Penugasan GovTech',
      },
      sources: [
        {
          title: 'Perpres No. 82 Tahun 2023',
          url: 'https://peraturan.bpk.go.id/Details/273981/perpres-no-82-tahun-2023',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-09-012',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'prinsip-spbe',
      difficulty: 'mudah',
      stem: 'Prinsip tata kelola SPBE yang menyatakan bahwa layanan publik digital harus mudah diakses oleh seluruh lapisan masyarakat termasuk penyandang disabilitas adalah prinsip...',
      options: [
        { option_id: 'a', text: 'Keterpaduan' },
        { option_id: 'b', text: 'Aksesibilitas dan Kemudahan' },
        { option_id: 'c', text: 'Komersialisasi' },
        { option_id: 'd', text: 'Kerahasiaan Tertutup' },
        { option_id: 'e', text: 'Sentralisasi Absolut' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Prinsip penyelenggaraan SPBE meliputi: efektivitas, keterpaduan, kesinambungan, efisiensi, akuntabilitas, interoperabilitas, dan keamanan serta kemudahan aksesibilitas bagi semua pengguna.',
        per_option: {
          a: 'Keterpaduan adalah integrasi antarsistem pemerintah.',
          b: 'Benar; Aksesibilitas menjamin layanan ramah difabel dan mudah digunakan.',
          c: 'Komersialisasi bukan prinsip pelayanan publik pemerintah.',
          d: 'Kerahasiaan tertutup bertentangan dengan prinsip transparansi pelayanan publik.',
          e: 'Sentralisasi absolut bukan prinsip SPBE.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 95/2018 Pasal 2 Prinsip SPBE' },
      sources: [{ title: 'Perpres SPBE No. 95/2018', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-09-013',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'audit-tik-spbe',
      difficulty: 'sedang',
      stem: 'Ruang lingkup pelaksanaan Audit TIK dalam penyelenggaraan SPBE menurut Perpres No. 95 Tahun 2018 mencakup audit atas tiga komponen utama, yaitu...',
      options: [
        {
          option_id: 'a',
          text: 'Audit Tata Kelola TIK, Audit Manajemen TIK, dan Audit Fungsionalitas TIK',
        },
        { option_id: 'b', text: 'Audit Penggajian, Audit Pajak, dan Audit Gedung' },
        { option_id: 'c', text: 'Audit Kecepatan Internet, Kuota Bandwidth, dan Jumlah Komputer' },
        { option_id: 'd', text: 'Audit Kehadiran ASN, Pakaian Dinas, dan Jam Pulang Kantor' },
        { option_id: 'e', text: 'Audit Merek Laptop, Ukuran Monitor, dan Jenis Mouse' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Sesuai Pasal 56 Perpres 95/2018, Audit TIK SPBE terdiri atas: 1. Audit Tata Kelola TIK, 2. Audit Manajemen TIK, dan 3. Audit Fungsionalitas TIK (infrastruktur, aplikasi, dan keamanan).',
        per_option: {
          a: 'Benar; tiga pilar Audit TIK SPBE adalah Tata Kelola, Manajemen, dan Fungsionalitas TIK.',
          b: 'Bukan ranah audit TIK melainkan audit keuangan dan aset umum.',
          c: 'Bukan pengelompokan resmi regulasi audit SPBE.',
          d: 'Itu adalah pengawasan disiplin pegawai ASN.',
          e: 'Bukan pengelompokan audit profesional.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 95/2018 Pasal 56 tentang Audit TIK' },
      sources: [{ title: 'Perpres Nomor 95 Tahun 2018', url: null, accessed_at: '2026-11-08' }],
    },
  ],

  // 10. Satu Data Indonesia (SDI) & Interoperabilitas Data
  'skb-it-10-satu-data-indonesia': [
    {
      question_id: 'q-skb-10-001',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'regulasi-sdi',
      difficulty: 'mudah',
      stem: 'Kebijakan tata kelola data pemerintah untuk menghasilkan data yang akurat, mutakhir, terpadu, dan dapat dipertanggungjawabkan diatur dalam Peraturan Presiden nomor...',
      options: [
        { option_id: 'a', text: 'Perpres Nomor 39 Tahun 2019' },
        { option_id: 'b', text: 'Perpres Nomor 95 Tahun 2018' },
        { option_id: 'c', text: 'Undang-Undang Nomor 27 Tahun 2022' },
        { option_id: 'd', text: 'Peraturan Pemerintah Nomor 71 Tahun 2019' },
        { option_id: 'e', text: 'Perpres Nomor 132 Tahun 2022' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Peraturan Presiden Nomor 39 Tahun 2019 adalah payung hukum resmi Satu Data Indonesia (SDI).',
        per_option: {
          a: 'Benar; Perpres No. 39 Tahun 2019 mengatur tentang Satu Data Indonesia.',
          b: 'Perpres No. 95/2018 adalah regulasi SPBE.',
          c: 'UU No. 27/2022 adalah Undang-Undang Pelindungan Data Pribadi.',
          d: 'PP No. 71/2019 mengatur PSTE.',
          e: 'Perpres No. 132/2022 mengatur Arsitektur SPBE Nasional.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 39/2019 JDIH BPK' },
      sources: [
        {
          title: 'Perpres Nomor 39 Tahun 2019 tentang Satu Data Indonesia',
          url: 'https://peraturan.bpk.go.id/Details/108813/perpres-no-39-tahun-2019',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-10-002',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: '4-prinsip-sdi',
      difficulty: 'mudah',
      stem: 'Data yang dihasilkan oleh instansi pemerintah wajib memenuhi 4 Prinsip Satu Data Indonesia. Manakah yang BUKAN merupakan salah satu dari 4 prinsip tersebut?',
      options: [
        { option_id: 'a', text: 'Memenuhi Standar Data' },
        { option_id: 'b', text: 'Memiliki Metadata' },
        { option_id: 'c', text: 'Memenuhi Kaidah Interoperabilitas Data' },
        { option_id: 'd', text: 'Menggunakan Kode Referensi dan/atau Data Induk' },
        { option_id: 'e', text: 'Disimpan Secara Rahasia dan Dilarang Dibagipakaikan' },
      ],
      answer_key: 'e',
      explanation: {
        summary:
          'Empat Prinsip Satu Data Indonesia (Pasal 5 Perpres 39/2019): 1. Standar Data, 2. Metadata, 3. Interoperabilitas Data, dan 4. Kode Referensi dan/atau Data Induk. Prinsip SDI justru mewajibkan data dapat dibagipakaikan (open by default, kecuali yang dikecualikan hukum).',
        per_option: {
          a: 'Standar Data adalah prinsip resmi SDI.',
          b: 'Metadata adalah prinsip resmi SDI.',
          c: 'Interoperabilitas Data adalah prinsip resmi SDI.',
          d: 'Kode Referensi dan Data Induk adalah prinsip resmi SDI.',
          e: 'Benar; Merahasiakan dan melarang bagi pakai data bertentangan total dengan semangat Satu Data Indonesia.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 39/2019 Pasal 5 Prinsip Satu Data Indonesia',
      },
      sources: [{ title: 'Perpres SDI No. 39/2019', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-10-003',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'peran-walidata-daerah',
      difficulty: 'sedang',
      stem: 'Dalam kelembagaan Satu Data Indonesia di tingkat pemerintah daerah (provinsi/kabupaten/kota), unit kerja yang menjalankan peran sebagai Walidata Daerah adalah...',
      options: [
        { option_id: 'a', text: 'Dinas Komunikasi dan Informatika (Diskominfo)' },
        { option_id: 'b', text: 'Dinas Kependudukan dan Catatan Sipil' },
        { option_id: 'c', text: 'Inspektorat Daerah' },
        { option_id: 'd', text: 'Dinas Pendapatan Daerah' },
        { option_id: 'e', text: 'Satuan Polisi Pamong Praja' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Sesuai tata kelola SDI, Dinas Kominfo bertindak sebagai Walidata Daerah yang bertugas mengumpulkan, memeriksa kesesuaian standar data, mengelola portal satu data daerah, dan menyebarluaskan data.',
        per_option: {
          a: 'Benar; Diskominfo bertindak sebagai Walidata tingkat daerah.',
          b: 'Disdukcapil bertindak sebagai Produsen Data kependudukan.',
          c: 'Inspektorat adalah aparat pengawas internal pemerintah (APIP).',
          d: 'Dispenda/Bapenda adalah produsen data retribusi daerah.',
          e: 'Satpol PP adalah penegak peraturan daerah.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 39/2019 Kelembagaan SDI Daerah' },
      sources: [
        { title: 'Pedoman Penyelenggaraan SDI di Daerah', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-10-004',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'pembina-data-statistik',
      difficulty: 'mudah',
      stem: 'Lembaga pemerintah non-kementerian yang bertindak sebagai Pembina Data Statistik tingkat nasional dalam penyelenggaraan Satu Data Indonesia adalah...',
      options: [
        { option_id: 'a', text: 'Badan Pusat Statistik (BPS)' },
        { option_id: 'b', text: 'Badan Informasi Geospasial (BIG)' },
        { option_id: 'c', text: 'Kementerian Keuangan' },
        { option_id: 'd', text: 'Badan Siber dan Sandi Negara (BSSN)' },
        { option_id: 'e', text: 'Kementerian PPN / Bappenas' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pembina Data SDI: 1. Data Statistik dibina oleh BPS, 2. Data Geospasial dibina oleh BIG, 3. Data Keuangan Negara dibina oleh Kementerian Keuangan.',
        per_option: {
          a: 'Benar; BPS adalah Pembina Data Statistik nasional.',
          b: 'BIG adalah Pembina Data Geospasial.',
          c: 'Kemenkeu adalah Pembina Data Keuangan Negara tingkat pusat.',
          d: 'BSSN membina keamanan data dan siber.',
          e: 'Bappenas adalah Koordinator Forum Satu Data Indonesia tingkat pusat.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 39/2019 Pasal 11 Pembina Data SDI' },
      sources: [{ title: 'Perpres SDI No. 39/2019', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-10-005',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'pembina-data-geospasial',
      difficulty: 'mudah',
      stem: 'Instansi yang bertugas sebagai Pembina Data Geospasial (peta digital, batas wilayah, dan tata ruang) dalam Satu Data Indonesia adalah...',
      options: [
        { option_id: 'a', text: 'Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)' },
        { option_id: 'b', text: 'Badan Informasi Geospasial (BIG)' },
        { option_id: 'c', text: 'Kementerian Agraria dan Tata Ruang / BPN' },
        { option_id: 'd', text: 'Kementerian Lingkungan Hidup dan Kehutanan' },
        { option_id: 'e', text: 'Badan Riset dan Inovasi Nasional (BRIN)' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Badan Informasi Geospasial (BIG) adalah Pembina Data Geospasial nasional yang menetapkan standar data spasial, peta dasar, dan jaring kontrol geodesi nasional.',
        per_option: {
          a: 'BMKG menyediakan data cuaca dan iklim.',
          b: 'Benar; BIG adalah Pembina Data Geospasial resmi per Perpres 39/2019.',
          c: 'Kemen ATR/BPN adalah produsen data pertanahan.',
          d: 'KLHK adalah produsen data kehutanan.',
          e: 'BRIN membidangi riset dan inovasi sains.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 39/2019 Pasal 12 Pembina Data Geospasial',
      },
      sources: [{ title: 'Perpres Nomor 39 Tahun 2019', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-10-006',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'interoperabilitas-data',
      difficulty: 'sedang',
      stem: 'Kaidah Interoperabilitas Data dalam prinsip SDI mewajibkan bahwa data yang disajikan oleh instansi produsen harus...',
      options: [
        {
          option_id: 'a',
          text: 'Disimpan dalam format berkas berpemilik (proprietary) yang hanya bisa dibuka dengan software berbayar tertentu',
        },
        {
          option_id: 'b',
          text: 'Memiliki struktur yang konsisten, format terbuka (open format seperti JSON, CSV, XML), dan dapat dibaca serta dipertukarkan antarsistem elektronik secara otomatis (machine-readable)',
        },
        { option_id: 'c', text: 'Dicetak di atas kertas dan dikirim melalui pos dinas' },
        {
          option_id: 'd',
          text: 'Dilindungi dengan password enkripsi yang tidak boleh dibagikan ke instansi lain',
        },
        {
          option_id: 'e',
          text: 'Dibuat dalam bentuk gambar tangkapan layar (screenshot/scan PDF gambar) yang tidak dapat disalin teksnya',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Interoperabilitas data berarti data dapat saling berinteraksi dan dibagipakaikan antar-sistem komputer melalui format terbuka dan terbaca mesin (machine-readable) tanpa terikat pada perangkat lunak berbayar tertentu.',
        per_option: {
          a: 'Format proprietary berbayar melanggar kaidah interoperabilitas data terbuka.',
          b: 'Benar; struktur konsisten, format terbuka, dan machine-readable adalah inti interoperabilitas SDI.',
          c: 'Kertas fisik bukan sistem pertukaran data elektronik.',
          d: 'Password sepihak menghalangi integrasi antarlayanan.',
          e: 'Scan gambar tidak machine-readable dan menyulitkan pemrosesan analitik.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 39/2019 Pasal 7 Interoperabilitas Data',
      },
      sources: [
        { title: 'Pedoman Interoperabilitas Data SDI', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-10-007',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'kode-referensi-data-induk',
      difficulty: 'sedang',
      stem: 'Mengapa penerapan Kode Referensi dan Data Induk (Master Data) seperti Kode Wilayah Administrasi Pemerintahan Kemendagri mutlak diwajibkan dalam Satu Data Indonesia?',
      options: [
        {
          option_id: 'a',
          text: 'Untuk mencegah duplikasi pengkodean dan menjamin data dari berbagai kementerian/daerah dapat digabungkan (relate/join) secara presisi tanpa ambiguitas penamaan',
        },
        { option_id: 'b', text: 'Agar ukuran nama kota menjadi lebih panjang di database' },
        { option_id: 'c', text: 'Untuk membatasi jumlah daerah yang boleh menyalurkan bantuan' },
        { option_id: 'd', text: 'Karena diwajibkan oleh perusahaan teknologi luar negeri' },
        { option_id: 'e', text: 'Agar data hanya bisa diakses oleh pegawai Kemendagri saja' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Kode Referensi dan Data Induk berfungsi sebagai identitas acuan tunggal nasional (single source of truth). Misalnya kode wilayah `32.01` pasti merujuk Kabupaten Bogor, sehingga data dari Kemenkes, Kemendikbud, dan Kemensos dapat disatukan secara akurat.',
        per_option: {
          a: 'Benar; menjamin keterpaduan relasi data dan mencegah inkonsistensi penamaan antar-instansi.',
          b: 'Bukan untuk memperpanjang ukuran.',
          c: 'Bukan untuk membatasi penyaluran bantuan.',
          d: 'Ini adalah regulasi kedaulatan data nasional Indonesia.',
          e: 'Data justru dibuka untuk interoperabilitas seluruh instansi.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Perpres 39/2019 Pasal 8 Kode Referensi dan Data Induk',
      },
      sources: [{ title: 'Perpres Nomor 39 Tahun 2019', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-10-008',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'produsen-data',
      difficulty: 'mudah',
      stem: 'Pihak di lingkungan instansi pemerintah yang memiliki kewenangan dan tanggung jawab menghasilkan data spesifik sesuai dengan tugas dan fungsinya (contoh: Dinas Kesehatan memproduksi data fasilitas puskesmas) disebut...',
      options: [
        { option_id: 'a', text: 'Walidata' },
        { option_id: 'b', text: 'Produsen Data' },
        { option_id: 'c', text: 'Pembina Data' },
        { option_id: 'd', text: 'Pengguna Data' },
        { option_id: 'e', text: 'Sekretariat Forum' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Produsen Data adalah unit pada instansi pemerintah yang menghasilkan data berdasarkan kewenangan yang diatur dalam peraturan perundang-undangan.',
        per_option: {
          a: 'Walidata bertugas memeriksa standar, mengelola, dan menyebarluaskan data.',
          b: 'Benar; Produsen Data adalah unit kerja pembuat/penghasil data sektoral.',
          c: 'Pembina Data menetapkan standar teknis jenis data (BPS/BIG/Kemenkeu).',
          d: 'Pengguna Data memanfaatkan data untuk perencanaan dan kebijakan.',
          e: 'Sekretariat Forum memfasilitasi administrasi pertemuan forum SDI.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 39/2019 Kelembagaan Produsen Data' },
      sources: [{ title: 'Perpres SDI No. 39/2019', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-10-009',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'metadata-sdi',
      difficulty: 'sedang',
      stem: 'Berdasarkan standar Satu Data Indonesia, Metadata yang wajib disertakan pada setiap kumpulan data (dataset) publik adalah informasi terstruktur mengenai...',
      options: [
        {
          option_id: 'a',
          text: 'Informasi yang mendeskripsikan data: definisi variabel, satuan ukur, metodologi pengumpulan, produsen, tanggal rilis, dan batasan penggunaan',
        },
        { option_id: 'b', text: 'Daftar nama keluarga pembuat aplikasi' },
        { option_id: 'c', text: 'Password akun administrator server database' },
        { option_id: 'd', text: 'Harga jual dataset kepada masyarakat' },
        { option_id: 'e', text: 'Nomor rekening kas daerah instansi' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Metadata adalah informasi terstruktur yang mendeskripsikan, menjelaskan, dan memudahkan pencarian, penggunaan, atau pengelolaan data (data tentang data), sehingga pengguna memahami konteks dan keakuratan dataset.',
        per_option: {
          a: 'Benar; definisi variabel, produsen, dan metodologi adalah komponen wajib metadata.',
          b: 'Bukan informasi pribadi programmer.',
          c: 'Kredensial rahasia dilarang keras dimasukkan ke metadata publik.',
          d: 'Data publik SDI tidak diperjualbelikan.',
          e: 'Bukan nomor rekening perbankan.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 39/2019 Pasal 6 Metadata' },
      sources: [
        { title: 'Standar Metadata Satu Data Indonesia', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-10-010',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'forum-satu-data',
      difficulty: 'sedang',
      stem: 'Wadah koordinasi dan komunikasi antarpemangku kepentingan SDI (Pembina Data, Walidata, dan Produsen Data) untuk menyepakati Daftar Data prioritas tahunan yang akan dikumpulkan disebut...',
      options: [
        { option_id: 'a', text: 'Forum Satu Data Indonesia' },
        { option_id: 'b', text: 'Rapat Paripurna DPR' },
        { option_id: 'c', text: 'Sidang Kabinet Terbuka' },
        { option_id: 'd', text: 'Musyawarah Perencanaan Pembangunan (Musrenbang)' },
        { option_id: 'e', text: 'Dewan Pengupahan Nasional' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Forum Satu Data Indonesia adalah wadah komunikasi dan koordinasi antar-instansi untuk menyepakati rencana daftar data yang dikumpulkan, rencana aksi, dan penyelesaian sengketa data.',
        per_option: {
          a: 'Benar; Forum Satu Data Indonesia adalah badan koordinasi resmi per Perpres 39/2019.',
          b: 'Rapat paripurna DPR adalah ranah legislatif politik hukum.',
          c: 'Sidang kabinet adalah rapat menteri kabinet presiden.',
          d: 'Musrenbang menyusun rencana program pembangunan daerah/nasional umum.',
          e: 'Dewan Pengupahan membahas upah minimum ketenagakerjaan.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 39/2019 Pasal 21 Forum SDI' },
      sources: [{ title: 'Perpres Nomor 39 Tahun 2019', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-10-011',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'portal-satu-data',
      difficulty: 'mudah',
      stem: 'Alamat portal resmi Satu Data Indonesia tingkat nasional yang berfungsi sebagai kanal tunggal bagi pakai data terbuka instansi pemerintah bagi publik adalah...',
      options: [
        { option_id: 'a', text: 'data.go.id' },
        { option_id: 'b', text: 'sscasn.bkn.go.id' },
        { option_id: 'c', text: 'pajak.go.id' },
        { option_id: 'd', text: 'kemkes.go.id' },
        { option_id: 'e', text: 'polri.go.id' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Portal Satu Data Indonesia beralamat resmi di `data.go.id`, menyajikan ribuan dataset terbuka dari kementerian, lembaga, dan pemerintah daerah se-Indonesia.',
        per_option: {
          a: 'Benar; data.go.id adalah Portal Satu Data Indonesia resmi.',
          b: 'sscasn.bkn.go.id adalah portal pendaftaran seleksi ASN.',
          c: 'pajak.go.id adalah portal perpajakan Ditjen Pajak.',
          d: 'kemkes.go.id adalah portal Kementerian Kesehatan.',
          e: 'polri.go.id adalah portal Kepolisian Negara Republik Indonesia.',
        },
      },
      verification: { method: 'cross_source', notes: 'Portal Nasional SDI' },
      sources: [
        {
          title: 'Portal Resmi Satu Data Indonesia',
          url: 'https://data.go.id',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-10-012',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'bagi-pakai-data',
      difficulty: 'sedang',
      stem: 'Prinsip berbagi pakai data (Data Sharing) antar-instansi pemerintah dalam SDI menegaskan bahwa instansi pengguna...',
      options: [
        {
          option_id: 'a',
          text: 'Wajib membayar biaya lisensi per baris data kepada instansi produsen',
        },
        {
          option_id: 'b',
          text: 'Dapat mengakses dan memanfaatkan data dari instansi produsen tanpa dipungut biaya melalui Sistem Penghubung Layanan Pemerintah untuk kepentingan kedinasan',
        },
        {
          option_id: 'c',
          text: 'Dilarang menggunakan data jika instansi produsen berasal dari kementerian berbeda',
        },
        { option_id: 'd', text: 'Harus menjual kembali data tersebut ke pihak swasta' },
        { option_id: 'e', text: 'Harus menghapus data tersebut dalam waktu 1 jam' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pasal 42 Perpres 39/2019 menegaskan bahwa bagi pakai data antar-instansi pemerintah dilakukan tanpa dipungut biaya melalui Jaringan Intra Pemerintah / SPLP guna efisiensi penyelenggaraan negara.',
        per_option: {
          a: 'Bagi pakai data antarpemerintah dilarang memungut biaya lisensi.',
          b: 'Benar; bagi pakai data difasilitasi gratis via SPLP untuk tugas pelayanan publik.',
          c: 'SDI justru meruntuhkan ego sektoral kementerian.',
          d: 'Pemerintah dilarang memperjualbelikan data publik.',
          e: 'Data dapat disimpan dan dianalisis sesuai kebutuhan dinas.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 39/2019 Pasal 42 Bagi Pakai Data' },
      sources: [{ title: 'Perpres Nomor 39 Tahun 2019', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-10-013',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'standar-data-konsep',
      difficulty: 'sedang',
      stem: 'Komponen Standar Data dalam SDI yang mendefinisikan konsep, cakupan, dan batasan operasional suatu variabel data agar tidak terjadi multitafsir antar-daerah disebut...',
      options: [
        { option_id: 'a', text: 'Definisi Konsep dan Variabel Data' },
        { option_id: 'b', text: 'Kapasitas Harddisk' },
        { option_id: 'c', text: 'Kecepatan Prosesor' },
        { option_id: 'd', text: 'Merek Kabel Jaringan' },
        { option_id: 'e', text: 'Nomor Seri Komputer' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Standar Data memuat konsep, definisi, cakupan, klasifikasi, ukuran, satuan, dan atribut variabel data. Definisi konsep memastikan misalnya istilah "kemiskinan" atau "desa tertinggal" memiliki kriteria pengukuran yang seragam.',
        per_option: {
          a: 'Benar; Definisi Konsep dan Variabel Data menyamakan persepsi pengukuran nasional.',
          b: 'Kapasitas harddisk adalah spesifikasi hardware.',
          c: 'Kecepatan prosesor adalah spesifikasi hardware komputasi.',
          d: 'Merek kabel adalah infrastruktur fisik.',
          e: 'Nomor seri adalah inventaris aset barang.',
        },
      },
      verification: { method: 'cross_source', notes: 'Perpres 39/2019 Pasal 6 Standar Data' },
      sources: [
        { title: 'Petunjuk Teknis Standar Data BPS', url: null, accessed_at: '2026-11-08' },
      ],
    },
  ],

  // 11. Aspek Hukum TI: UU ITE & Pelindungan Data Pribadi (UU PDP)
  'skb-it-11-uu-ite-pdp': [
    {
      question_id: 'q-skb-11-001',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'pdp-klasifikasi-spesifik',
      difficulty: 'sedang',
      stem: 'Berdasarkan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) Pasal 4, manakah kelompok data di bawah ini yang seluruhnya dikategorikan sebagai "Data Pribadi yang Bersifat Spesifik"?',
      options: [
        { option_id: 'a', text: 'Nama lengkap, jenis kelamin, dan nomor telepon seluler' },
        {
          option_id: 'b',
          text: 'Data kesehatan, data biometrik, data genetika, dan catatan kejahatan',
        },
        { option_id: 'c', text: 'Alamat rumah, tanggal lahir, dan pekerjaan' },
        { option_id: 'd', text: 'Agama, status perkawinan, dan nomor induk kependudukan (NIK)' },
        { option_id: 'e', text: 'Nama ibu kandung, alamat email, dan nomor pelat kendaraan' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pasal 4 UU No. 27/2022: Data Pribadi Spesifik meliputi data kesehatan, data biometrik, data genetika, catatan kejahatan, data anak, data keuangan pribadi, dan data lain sesuai ketentuan hukum. Nama, jenis kelamin, dan NIK adalah Data Pribadi Umum.',
        per_option: {
          a: 'Nama, jenis kelamin, nomor telepon adalah data pribadi umum.',
          b: 'Benar; data kesehatan, biometrik, genetika, dan rekam jejak kriminal adalah data spesifik.',
          c: 'Alamat, tanggal lahir, pekerjaan adalah data pribadi umum.',
          d: 'Agama, perkawinan, NIK adalah data pribadi umum.',
          e: 'Nama ibu dan email adalah data pribadi umum.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 27 Tahun 2022 Pasal 4 tentang Klasifikasi Data Pribadi',
      },
      sources: [
        {
          title: 'Undang-Undang Nomor 27 Tahun 2022 tentang PDP',
          url: 'https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-11-002',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'pdp-notifikasi-insiden',
      difficulty: 'sedang',
      stem: 'Berdasarkan Pasal 46 UU No. 27 Tahun 2022 tentang PDP, dalam hal terjadi kegagalan pelindungan data pribadi (kebocoran data), Pengendali Data Pribadi wajib menyampaikan pemberitahuan tertulis kepada lembaga pengawas dan subjek data pribadi paling lambat...',
      options: [
        { option_id: 'a', text: '1 x 24 jam' },
        { option_id: 'b', text: '3 x 24 jam' },
        { option_id: 'c', text: '7 hari kalender' },
        { option_id: 'd', text: '14 hari kerja' },
        { option_id: 'e', text: '30 hari kalender' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pasal 46 ayat (1) UU PDP menegaskan batas waktu notifikasi tertulis kegagalan pelindungan data pribadi adalah paling lambat 3 x 24 jam (72 jam) sejak insiden diketahui.',
        per_option: {
          a: '1 x 24 jam adalah waktu tanggap awal mitigasi, bukan tenggat notifikasi tertulis resmi.',
          b: 'Benar; Pasal 46 UU PDP menetapkan batas maksimal 3 x 24 jam.',
          c: '7 hari melebihi batas waktu undang-undang.',
          d: '14 hari melanggar ketentuan UU PDP.',
          e: '30 hari adalah kelalaian berat penanganan insiden.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 27 Tahun 2022 Pasal 46 Notifikasi Kebocoran Data',
      },
      sources: [{ title: 'UU PDP No. 27/2022', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-11-003',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'uu-ite-pasal-30-illegal-access',
      difficulty: 'mudah',
      stem: 'Tindakan mengakses komputer atau sistem elektronik milik orang lain/instansi pemerintah secara tanpa hak atau melawan hukum (hacking/penerobosan) diatur dan dilarang dalam UU ITE pada...',
      options: [
        { option_id: 'a', text: 'Pasal 27' },
        { option_id: 'b', text: 'Pasal 28' },
        { option_id: 'c', text: 'Pasal 30' },
        { option_id: 'd', text: 'Pasal 35' },
        { option_id: 'e', text: 'Pasal 40' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Pasal 30 UU ITE mengatur tindak pidana akses ilegal (Illegal Access): mengakses komputer/sistem elektronik orang lain tanpa hak, melanggar pengamanan, atau menerobos sistem pertahanan.',
        per_option: {
          a: 'Pasal 27 mengatur muatan kesusilaan, perjudian, penghinaan, pemerasan.',
          b: 'Pasal 28 mengatur berita bohong (hoaks) dan SARA.',
          c: 'Benar; Pasal 30 UU ITE mengatur larangan akses ilegal ke sistem komputer.',
          d: 'Pasal 35 mengatur manipulasi dokumen elektronik (pemalsuan).',
          e: 'Pasal 40 mengatur peran pemerintah dalam pencegahan konten terlarang.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 1 Tahun 2024 tentang Perubahan Kedua UU ITE',
      },
      sources: [
        {
          title: 'UU ITE No. 1/2024',
          url: 'https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-11-004',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'pdp-peran-dpo',
      difficulty: 'sedang',
      stem: 'Berdasarkan UU No. 27 Tahun 2022, pejabat atau profesi yang ditunjuk oleh Pengendali Data Pribadi untuk memastikan kepatuhan organisasi terhadap regulasi PDP, memberikan saran, dan menjadi narahubung dengan otoritas pengawas adalah...',
      options: [
        { option_id: 'a', text: 'Data Protection Officer (DPO) / Pejabat Pelindung Data Pribadi' },
        { option_id: 'b', text: 'Public Relations Officer' },
        { option_id: 'c', text: 'Ketua Tim Pengadaan Barang' },
        { option_id: 'd', text: 'Database Administrator' },
        { option_id: 'e', text: 'Chief Financial Officer' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pasal 53 UU PDP mewajibkan penunjukan Pejabat atau Petugas Pelindung Data Pribadi (Data Protection Officer - DPO) bagi instansi yang melakukan pemrosesan data untuk pelayanan publik berskala besar.',
        per_option: {
          a: 'Benar; DPO (Pejabat Pelindung Data Pribadi) mengawal kepatuhan UU PDP organisasi.',
          b: 'PR Officer mengurus hubungan media eksternal umum.',
          c: 'Ketua pengadaan mengurus lelang barang.',
          d: 'DBA mengelola aspek teknis database.',
          e: 'CFO mengelola keuangan.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 27 Tahun 2022 Pasal 53-54 tentang Pejabat Pelindung Data Pribadi',
      },
      sources: [{ title: 'UU PDP No. 27/2022', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-11-005',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'pdp-hak-subjek-data',
      difficulty: 'sedang',
      stem: 'Hak subjek data pribadi (warga negara) yang dijamin dalam UU PDP untuk meminta penghapusan dan/atau pemusnahan data pribadi miliknya dari sistem instansi pemerintah apabila masa retensi telah berakhir atau persetujuan ditarik disebut...',
      options: [
        { option_id: 'a', text: 'Hak untuk Mengubah Password' },
        { option_id: 'b', text: 'Hak Penghapusan dan Pemusnahan Data (Right to Erasure)' },
        { option_id: 'c', text: 'Hak Penuntutan Ganti Rugi Mutlak' },
        { option_id: 'd', text: 'Hak Pembelian Server Komputer' },
        { option_id: 'e', text: 'Hak Penolakan Pemeriksaan Pajak' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pasal 8 UU PDP menjamin hak subjek data untuk mengakhiri pemrosesan, menghapus, dan/atau memusnahkan data pribadi miliknya (Right to Erasure) sesuai peraturan perundang-undangan.',
        per_option: {
          a: 'Bukan sekadar mengganti kata sandi akun.',
          b: 'Benar; Hak penghapusan dan pemusnahan data dijamin tegas dalam UU PDP Pasal 8.',
          c: 'Tuntutan ganti rugi diatur terpisah pada Pasal 12 melalui proses hukum.',
          d: 'Bukan hak kepemilikan aset perangkat keras.',
          e: 'Pemeriksaan pajak adalah kewajiban hukum yang dikecualikan dari penolakan data.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 27 Tahun 2022 Pasal 8 Hak Subjek Data',
      },
      sources: [{ title: 'UU PDP No. 27/2022', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-11-006',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'uu-ite-pasal-33-gangguan-sistem',
      difficulty: 'sedang',
      stem: 'Tindakan sengaja melakukan serangan siber (seperti melancarkan DDoS atau ransomware) yang mengakibatkan sistem elektronik instansi pemerintah tidak dapat bekerja sebagaimana mestinya atau terganggu pengoperasiannya dilarang dalam UU ITE pada...',
      options: [
        { option_id: 'a', text: 'Pasal 29' },
        { option_id: 'b', text: 'Pasal 31' },
        { option_id: 'c', text: 'Pasal 33' },
        { option_id: 'd', text: 'Pasal 38' },
        { option_id: 'e', text: 'Pasal 42' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Pasal 33 UU ITE mengatur larangan tindakan apa pun yang berakibat terganggunya Sistem Elektronik dan/atau mengakibatkan Sistem Elektronik menjadi tidak bekerja sebagaimana mestinya (seperti penyerangan DDoS/Ransomware).',
        per_option: {
          a: 'Pasal 29 mengatur ancaman kekerasan atau menakut-nakuti secara pribadi.',
          b: 'Pasal 31 mengatur intersepsi/penyadapan transmisi elektronik ilegal.',
          c: 'Benar; Pasal 33 UU ITE melarang perbuatan yang mengganggu sistem elektronik.',
          d: 'Pasal 38 mengatur gugatan perdata masyarakat.',
          e: 'Pasal 42 mengatur penyidikan pidana tindak pidana ITE.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU ITE Pasal 33 tentang Gangguan Sistem Elektronik',
      },
      sources: [
        { title: 'UU Nomor 1 Tahun 2024 (Revisi UU ITE)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-11-007',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'tte-sertifikat-elektronik',
      difficulty: 'mudah',
      stem: 'Berdasarkan regulasi UU ITE dan PP No. 71 Tahun 2019, Tanda Tangan Elektronik (TTE) Tersertifikasi yang sah pada dokumen kedinasan pemerintah wajib diterbitkan oleh...',
      options: [
        {
          option_id: 'a',
          text: 'Penyelenggara Sertifikasi Elektronik (PSrE) yang berinduk dan terdaftar resmi di Kementerian Kominfo / BSrE BSSN',
        },
        { option_id: 'b', text: 'Perusahaan fotokopi terdekat' },
        { option_id: 'c', text: 'Aplikasi scanner ponsel tanpa sertifikat root' },
        { option_id: 'd', text: 'Pencetakan stempel basah lalu difoto' },
        { option_id: 'e', text: 'Toko komputer swasta' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'TTE tersertifikasi memiliki kekuatan hukum pembuktian tertinggi jika menggunakan sertifikat digital yang diterbitkan oleh PSrE Indonesia terdaftar (contohnya Balai Sertifikasi Elektronik - BSrE BSSN untuk instansi pemerintah).',
        per_option: {
          a: 'Benar; PSrE terdaftar resmi (seperti BSrE BSSN) menjamin keabsahan hukum TTE.',
          b: 'Fotokopi bukan penerbit tanda tangan elektronik.',
          c: 'Scan gambar tanda tangan tanpa sertifikat kriptografi digital mudah disangkal dan bukan TTE tersertifikasi.',
          d: 'Stempel difoto tergolong TTE tidak tersertifikasi dengan kekuatan pembuktian lemah.',
          e: 'Toko komputer bukan otoritas sertifikasi berizin.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'PP No. 71 Tahun 2019 Pasal 60 Penyelenggara Sertifikasi Elektronik',
      },
      sources: [
        { title: 'PP Nomor 71 Tahun 2019 tentang PSTE', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-11-008',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'pdp-prinsip-pemrosesan',
      difficulty: 'sedang',
      stem: 'Prinsip pemrosesan data pribadi dalam UU PDP yang menyatakan bahwa pengumpulan data harus dibatasi hanya pada data yang benar-benar relevan dan diperlukan sesuai dengan tujuan yang sah dikenal sebagai...',
      options: [
        { option_id: 'a', text: 'Prinsip Akumulasi Maksimal' },
        { option_id: 'b', text: 'Prinsip Pembatasan Tujuan dan Minimalisasi Data' },
        { option_id: 'c', text: 'Prinsip Monetisasi Data' },
        { option_id: 'd', text: 'Prinsip Sentralisasi Total' },
        { option_id: 'e', text: 'Prinsip Retensi Permanen' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pasal 16 UU PDP mewajibkan prinsip pembatasan tujuan (tujuan pemrosesan jelas dan spesifik) dan minimalisasi data (hanya mengumpulkan data yang benar-benar esensial, tidak meminta data berlebihan).',
        per_option: {
          a: 'Mengumpulkan data sebanyak-banyaknya dilarang oleh UU PDP.',
          b: 'Benar; Prinsip pembatasan tujuan dan minimalisasi data mencegah pengumpulan data yang tidak relevan.',
          c: 'Monetisasi data pemerintah dilarang.',
          d: 'Sentralisasi bukan prinsip pemrosesan privasi.',
          e: 'Retensi permanen dilarang; data wajib dihapus setelah masa retensi selesai.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 27 Tahun 2022 Pasal 16 Prinsip Pemrosesan Data Pribadi',
      },
      sources: [{ title: 'UU PDP No. 27/2022', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-11-009',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'uu-ite-pasal-32-data-tampering',
      difficulty: 'sedang',
      stem: 'Seorang pegawai IT instansi yang sengaja mengubah, menambah, mengurangi, atau merusak isi dokumen elektronik pendaftaran seleksi orang lain tanpa wewenang melanggar ketentuan UU ITE...',
      options: [
        { option_id: 'a', text: 'Pasal 27' },
        { option_id: 'b', text: 'Pasal 32' },
        { option_id: 'c', text: 'Pasal 36' },
        { option_id: 'd', text: 'Pasal 45' },
        { option_id: 'e', text: 'Pasal 50' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pasal 32 UU ITE melarang perbuatan dengan sengaja dan tanpa hak mengubah, merusak, menghilangkan, memindahkan, atau menyembunyikan Dokumen Elektronik milik orang lain atau milik publik.',
        per_option: {
          a: 'Pasal 27 mengatur konten terlarang kesusilaan/perjudian.',
          b: 'Benar; Pasal 32 UU ITE mengatur larangan perusakan dan pengubahan dokumen elektronik (data tampering).',
          c: 'Pasal 36 mengatur perbuatan yang mengakibatkan kerugian materiil bagi orang lain.',
          d: 'Pasal 45 mengatur ketentuan sanksi pidana penjara/denda.',
          e: 'Pasal 50 mengatur ketentuan peralihan.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU ITE Pasal 32 Pengubahan Dokumen Elektronik',
      },
      sources: [
        {
          title: 'UU No. 1 Tahun 2024 tentang Perubahan Kedua UU ITE',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-11-010',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'pdp-dasar-pemrosesan',
      difficulty: 'sedang',
      stem: 'Dalam penyelenggaraan layanan publik oleh instansi pemerintah, dasar hukum pemrosesan data pribadi warga negara yang paling sering digunakan (yang tidak memerlukan persetujuan eksplisit individual setiap saat) adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Pemenuhan kewajiban peraturan perundang-undangan dan pelaksanaan tugas dalam rangka kepentingan umum / kewenangan resmi instansi pemerintah',
        },
        { option_id: 'b', text: 'Persetujuan lisan di telepon' },
        { option_id: 'c', text: 'Keuntungan komersial bisnis daerah' },
        { option_id: 'd', text: 'Perjanjian kerja sama dengan influencer media sosial' },
        { option_id: 'e', text: 'Instruksi tidak resmi atasan kantor' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pasal 20 ayat (2) UU PDP menyatakan pemrosesan data pribadi sah jika didasarkan pada: persetujuan subjek, pemenuhan kewajiban perjanjian, pemenuhan kewajiban hukum, pelaksanaan kewenangan instansi pemerintah, atau kepentingan umum yang sah.',
        per_option: {
          a: 'Benar; Pasal 20 UU PDP melegalkan pemrosesan data untuk pelaksanaan kewenangan resmi undang-undang pelayanan publik.',
          b: 'Persetujuan harus eksplisit dan terdokumentasi sah, bukan sekadar lisan tanpa bukti.',
          c: 'Layanan publik bukan untuk mencari laba komersial.',
          d: 'Bukan dasar hukum pemrosesan data resmi negara.',
          e: 'Instruksi lisan tanpa dasar hukum tidak sah menurut UU PDP.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 27 Tahun 2022 Pasal 20 Dasar Pemrosesan Data Pribadi',
      },
      sources: [{ title: 'UU PDP No. 27/2022', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-11-011',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'pdp-sanksi-administratif',
      difficulty: 'sedang',
      stem: 'Pengendali data pribadi yang melanggar kewajiban pelindungan data pribadi menurut UU No. 27 Tahun 2022 dapat dikenakan sanksi administratif secara bertahap berupa...',
      options: [
        {
          option_id: 'a',
          text: 'Peringatan tertulis, penghentian sementara kegiatan pemrosesan, penghapusan data, dan/atau denda administratif',
        },
        { option_id: 'b', text: 'Penyitaan seluruh gedung kantor pemerintah' },
        { option_id: 'c', text: 'Pemutusan jaringan listrik satu provinsi' },
        { option_id: 'd', text: 'Pencabutan status kewarganegaraan seluruh staf' },
        { option_id: 'e', text: 'Penutupan akses internet secara nasional' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pasal 57 UU PDP mengatur sanksi administratif: 1. Peringatan tertulis, 2. Penghentian sementara kegiatan, 3. Penghapusan/pemusnahan data pribadi, dan/atau 4. Denda administratif (maksimal 2% dari pendapatan tahunan bagi korporasi).',
        per_option: {
          a: 'Benar; hierarki sanksi administratif resmi per Pasal 57 UU PDP.',
          b: 'Bukan sanksi administratif UU PDP.',
          c: 'Bukan sanksi regulasi data.',
          d: 'Kewarganegaraan diatur dalam hukum tata negara dan HAM.',
          e: 'Bukan sanksi proporsional pelanggaran pengendali data.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 27 Tahun 2022 Pasal 57 Sanksi Administratif',
      },
      sources: [{ title: 'UU PDP No. 27/2022', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-11-012',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'alat-bukti-elektronik',
      difficulty: 'mudah',
      stem: 'Berdasarkan Pasal 5 UU ITE, Informasi Elektronik dan/atau Dokumen Elektronik serta hasil cetaknya merupakan...',
      options: [
        {
          option_id: 'a',
          text: 'Alat bukti hukum yang sah dan merupakan perluasan dari alat bukti yang sah menurut hukum acara yang berlaku di Indonesia',
        },
        { option_id: 'b', text: 'Bukan merupakan alat bukti dan ditolak di pengadilan' },
        { option_id: 'c', text: 'Hanya berlaku jika dicetak di kertas segel bermeterai fisik' },
        { option_id: 'd', text: 'Hanya sah untuk perkara perdata, bukan pidana' },
        { option_id: 'e', text: 'Hanya sah apabila disetujui oleh terdakwa' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pasal 5 ayat (1) dan (2) UU ITE secara tegas menyatakan bahwa Informasi Elektronik dan/atau Dokumen Elektronik adalah alat bukti hukum yang sah dan memperluas alat bukti yang diatur dalam KUHAP/KUHPer.',
        per_option: {
          a: 'Benar; Informasi dan Dokumen Elektronik sah diakui sebagai alat bukti hukum perundang-undangan.',
          b: 'Salah; UU ITE secara eksplisit mengakuinya.',
          c: 'Dokumen elektronik tidak memerlukan kertas fisik untuk diakui.',
          d: 'Berlaku baik untuk hukum acara pidana maupun perdata.',
          e: 'Keabsahan bukti ditentukan oleh undang-undang dan hakim, bukan persetujuan terdakwa.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU ITE Pasal 5 tentang Keabsahan Alat Bukti Elektronik',
      },
      sources: [{ title: 'UU ITE No. 1/2024', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-11-013',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'pdp-dpia-requirement',
      difficulty: 'sedang',
      stem: 'Kapan Pengendali Data Pribadi instansi pemerintah diwajibkan melakukan Penilaian Dampak Pelindungan Data Pribadi (Data Protection Impact Assessment / DPIA)?',
      options: [
        {
          option_id: 'a',
          text: 'Ketika pemrosesan data pribadi memiliki potensi risiko tinggi terhadap hak subjek data, seperti evaluasi profil otomatis berskala besar atau pemrosesan data biometrik/kesehatan',
        },
        { option_id: 'b', text: 'Hanya jika instansi mengalami kebangkrutan keuangan' },
        { option_id: 'c', text: 'Setiap kali pegawai membeli perlengkapan alat tulis kantor' },
        { option_id: 'd', text: 'Hanya jika diminta oleh lembaga swadaya masyarakat asing' },
        { option_id: 'e', text: 'DPIA tidak pernah diwajibkan di instansi pemerintah' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pasal 34 UU PDP mewajibkan Pengendali Data Pribadi melakukan penilaian dampak pelindungan data (DPIA) jika pemrosesan data pribadi berpotensi menimbulkan risiko tinggi bagi hak subjek data.',
        per_option: {
          a: 'Benar; DPIA wajib dilakukan pada pemrosesan berisiko tinggi (data biometrik, data skala besar, profilisasi).',
          b: 'Kebangkrutan bukan pemicu kewajiban DPIA.',
          c: 'Pengadaan ATK tidak terkait privasi data.',
          d: 'Kewajiban DPIA diamanatkan oleh undang-undang nasional, bukan LSM luar.',
          e: 'Instansi pemerintah yang mengelola data publik skala besar wajib melaksanakan DPIA.',
        },
      },
      verification: { method: 'cross_source', notes: 'UU No. 27 Tahun 2022 Pasal 34 DPIA' },
      sources: [{ title: 'UU PDP No. 27/2022', url: null, accessed_at: '2026-11-08' }],
    },
  ],

  // 12. Tata Kelola TI Instansi Pemerintah & Mini-Case/Wawancara SKB
  'skb-it-12-tata-kelola-wawancara-praktik': [
    {
      question_id: 'q-skb-12-001',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'etika-insiden-pelayanan',
      difficulty: 'sedang',
      stem: 'Saat hari pertama pembukaan layanan publik penting, server aplikasi antrean daring instansi Anda tiba-tiba down akibat lonjakan pengunjung. Antrean fisik di kantor mulai ricuh dan pimpinan meminta penjelasan segera. Tindakan prioritas yang paling profesional dan beretika sebagai ASN IT adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Menyalahkan vendor pihak ketiga pembuat aplikasi di depan publik dan media',
        },
        {
          option_id: 'b',
          text: 'Segera berkoordinasi dengan tim teknis melakukan diagnosa bottleneck/restart layanan, mengaktifkan prosedur darurat (contingency plan) tiket antrean manual sementara agar warga tetap terlayani, dan menyampaikan laporan kendala secara transparan kepada pimpinan beserta estimasi waktu pemulihan',
        },
        {
          option_id: 'c',
          text: 'Mematikan ponsel dan meninggalkan kantor agar tidak dimarahi pimpinan',
        },
        {
          option_id: 'd',
          text: 'Mengunci pintu ruang server dan melarang siapa pun masuk tanpa memberi solusi',
        },
        {
          option_id: 'e',
          text: 'Membuat postingan klarifikasi di media sosial pribadi menyalahkan keterbatasan server dinas',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Sebagai ASN profesional yang berorientasi pelayanan, fokus utama adalah kelangsungan layanan publik (mengaktifkan SOP darurat antrean manual), penanganan teknis cepat, dan komunikasi transparan tanpa menyalahkan pihak lain.',
        per_option: {
          a: 'Menyalahkan pihak lain melanggar kode etik akuntabilitas dan merusak citra instansi.',
          b: 'Benar; mengaktifkan rencana darurat demi melayani warga, penanganan teknis segera, dan pelaporan jelas ke pimpinan.',
          c: 'Lari dari tanggung jawab adalah pelanggaran disiplin berat ASN.',
          d: 'Panik dan menutup diri memperparah situasi krisis.',
          e: 'Mengumbar kelemahan internal dinas di medsos pribadi melanggar integritas dan kode etik ASN.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Core Values BerAKHLAK: Berorientasi Pelayanan & Akuntabel',
      },
      sources: [{ title: 'SE MenPANRB No. 20 Tahun 2021', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-12-002',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'perintah-atasan-menyimpang',
      difficulty: 'sulit',
      stem: 'Pimpinan instansi meminta Anda secara lisan untuk mengekstrak dan memberikan basis data lengkap berisi nama, NIK, dan nomor HP pelamar kerja dari server dinas untuk dibagikan kepada tim sukses partai politik. Sikap Anda yang paling tepat sesuai UU ASN dan UU PDP adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Langsung mematuhi perintah karena pimpinan memegang jabatan tertinggi di dinas',
        },
        {
          option_id: 'b',
          text: 'Menolak secara santun dan profesional dengan menjelaskan ketentuan hukum larangan penyalahgunaan data pribadi (UU PDP) serta asas netralitas ASN (UU ASN), serta meminta arahan tertulis resmi jika pimpinan tetap bersikeras',
        },
        {
          option_id: 'c',
          text: 'Menjual data tersebut untuk keuntungan pribadi sebelum memberikannya ke pimpinan',
        },
        {
          option_id: 'd',
          text: 'Menghapus seluruh database server agar pimpinan tidak bisa mengakses data lagi',
        },
        {
          option_id: 'e',
          text: 'Menuruti perintah dengan syarat Anda dijanjikan kenaikan pangkat lebih cepat',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'ASN wajib netral dan mematuhi peraturan perundang-undangan. Membagikan data pribadi warga untuk kepentingan politik melanggar UU PDP dan asas netralitas ASN. Pasal 24 UU ASN menegaskan kewajiban menolak perintah yang bertentangan dengan hukum.',
        per_option: {
          a: 'Kepatuhan ASN dibatasi oleh hukum; perintah yang melanggar undang-undang wajib ditolak.',
          b: 'Benar; menolak secara santun berbasis aturan hukum dan menjaga netralitas serta keamanan data.',
          c: 'Menjual data adalah tindak pidana kejahatan siber berat.',
          d: 'Merusak database negara adalah sabotase ilegal yang melanggar UU ITE.',
          e: 'Kolusi untuk kenaikan pangkat adalah pelanggaran kode etik integritas.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UU No. 20 Tahun 2023 tentang ASN & UU PDP No. 27/2022',
      },
      sources: [
        { title: 'UU Nomor 20 Tahun 2023 tentang ASN', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-12-003',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'komunikasi-teknis-ke-non-teknis',
      difficulty: 'sedang',
      stem: 'Dalam wawancara SKB, Anda ditanya: "Bagaimana cara Anda menjelaskan usulan anggaran migrasi server ke cloud kepada Kepala Dinas yang berlatar belakang non-TI agar beliau menyetujuinya?". Jawaban terbaik Anda adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Menggunakan istilah teknis bahasa Inggris serumit mungkin agar terlihat sangat kompeten',
        },
        {
          option_id: 'b',
          text: 'Menerjemahkan manfaat teknis ke dalam bahasa nilai bisnis dan pelayanan publik: menjelaskan efisiensi anggaran jangka panjang, jaminan sistem tidak mudah down saat jam kerja, keamanan data dari bencana fisik, serta perbandingan biaya CAPEX vs OPEX yang mudah dipahami',
        },
        {
          option_id: 'c',
          text: 'Menyatakan bahwa pimpinan tidak perlu tahu rincian teknis dan cukup menandatangani berkas pencairan',
        },
        {
          option_id: 'd',
          text: 'Mengancam bahwa jika usulan tidak disetujui maka sistem dinas pasti akan diretas',
        },
        {
          option_id: 'e',
          text: 'Meminta staf humas yang menjelaskan karena merasa bukan tugas seorang programmer',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Kompetensi komunikasi strategis ASN IT diuji pada kemampuan mengonversi arsitektur teknis rumit menjadi argumen nilai publik (manfaat layanan warga, efisiensi anggaran, mitigasi risiko) yang relevan bagi pengambil kebijakan non-teknis.',
        per_option: {
          a: 'Jargon teknis berlebihan justru membingungkan dan menghambat komunikasi efektif.',
          b: 'Benar; menyelaraskan teknologi dengan tujuan organisasi dan bahasa nilai publik.',
          c: 'Sikap arogan yang meremehkan pimpinan melanggar etika birokrasi.',
          d: 'Menakut-nakuti pimpinan tanpa dasar analisis risiko profesional adalah tindakan manipulatif.',
          e: 'ASN IT harus mampu mempresentasikan dan mempertanggungjawabkan usulan teknologinya sendiri.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Kompetensi Sosio-Kultural & Teknis JF Pranata Komputer',
      },
      sources: [
        {
          title: 'Kamus Kompetensi Teknis JF Pranata Komputer BKN',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-12-004',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'kolaborasi-ego-sektoral',
      difficulty: 'sedang',
      stem: 'Saat instansi Anda hendak mengintegrasikan data layanan perizinan dengan dinas lain, kepala bidang di dinas mitra enggan berbagi data karena menganggap basis data tersebut adalah milik eksklusif dinasnya (ego sektoral). Upaya Anda sebagai ASN IT adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Melakukan peretasan (hacking) diam-diam ke server dinas mitra untuk menyalin data',
        },
        {
          option_id: 'b',
          text: 'Menyerah dan membiarkan warga menginput data yang sama berulang kali di kedua dinas',
        },
        {
          option_id: 'c',
          text: 'Mengajak tim teknis dinas mitra berdialog, menjelaskan mandat regulasi SPBE dan SDI tentang bagi pakai data antar-instansi, menjamin keamanan pertukaran data via API terenkripsi, serta menyusun MoU teknis interoperabilitas yang menguntungkan kedua belah pihak',
        },
        {
          option_id: 'd',
          text: 'Membuat berita viral di media sosial tentang keburukan dinas mitra tersebut',
        },
        { option_id: 'e', text: 'Melaporkan dinas mitra ke pihak kepolisian dengan tuduhan makar' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Tantangan integrasi SPBE terbesar sering kali bersifat non-teknis (kultur ego sektoral). Pendekatan kolaboratif (nilai Kolaboratif BerAKHLAK) melalui dialog, dasar hukum resmi (Perpres 95/2018 & 39/2019), dan jaminan tata kelola teknis adalah solusi yang profesional.',
        per_option: {
          a: 'Peretasan adalah tindak pidana ilegal access yang melanggar hukum berat.',
          b: 'Sikap pasif merugikan pelayanan publik masyarakat.',
          c: 'Benar; pendekatan kolaboratif, sosialisasi regulasi, dan kepastian tata kelola keamanan data.',
          d: 'Membuat viral merusak hubungan kerja sama antar-instansi pemerintah.',
          e: 'Tuduhan berlebihan yang tidak berdasar hukum.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Core Values BerAKHLAK: Kolaboratif & Harmonis',
      },
      sources: [
        { title: 'Pedoman Transformasi Budaya Digital ASN', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-12-005',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'pengelolaan-kode-sumber-milik-negara',
      difficulty: 'mudah',
      stem: 'Setelah aplikasi sistem informasi dinas selesai dibangun oleh tim pengembang internal ASN, seluruh kode sumber (source code) dan dokumentasi arsitektur aplikasi tersebut berstatus sebagai...',
      options: [
        {
          option_id: 'a',
          text: 'Kekayaan intelektual pribadi programmer yang boleh dijual kembali ke daerah lain',
        },
        {
          option_id: 'b',
          text: 'Aset Tak Berwujud milik Pemerintah Negara Republik Indonesia yang wajib didokumentasikan, disimpan di repositori resmi pemerintah, dan dilindungi keamanannya',
        },
        {
          option_id: 'c',
          text: 'File sampah yang harus dihapus setelah aplikasi berjalan di server',
        },
        { option_id: 'd', text: 'Milik pribadi pimpinan kantor secara turun-temurun' },
        {
          option_id: 'e',
          text: 'Domain publik yang wajib disebarkan kodenya beserta password root ke internet',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Perangkat lunak yang dikembangkan menggunakan sumber daya dan jam kerja kedinasan negara merupakan Barang Milik Negara (BMN) kategori Aset Tak Berwujud yang wajib dicatat dalam inventaris aset instansi.',
        per_option: {
          a: 'Programmer dilarang mengklaim atau memperjualbelikan kode yang dibuat untuk kedinasan.',
          b: 'Benar; Source code adalah Aset Tak Berwujud Milik Negara yang wajib diarsipkan di repositori resmi.',
          c: 'Menghapus source code menghilangkan kemampuan pemeliharaan aplikasi (maintainability).',
          d: 'Bukan warisan pribadi individu pejabat.',
          e: 'Mengekspos rahasia kredensial sistem melanggar keamanan informasi negara.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Standar Akuntansi Pemerintah (SAP) Aset Tak Berwujud TIK',
      },
      sources: [
        {
          title: 'PMK tentang Pengelolaan Barang Milik Negara Berupa Aset Tak Berwujud',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-12-006',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'prioritas-fitur-keterbatasan-waktu',
      difficulty: 'sedang',
      stem: 'Menjelang peluncuran sistem dalam 1 pekan, Anda menyadari masih ada 10 fitur tambahan yang belum selesai dikerjakan, sementara waktu sangat terbatas. Langkah terbaik yang Anda ambil adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Memaksa menyelesaikan semua fitur dengan mengabaikan pengujian keamanan dan validasi input',
        },
        {
          option_id: 'b',
          text: 'Melakukan triase prioritas bersama Product Owner/Pimpinan: memastikan fitur inti pelayanan publik (core MVP) telah stabil, aman, dan teruji penuh, serta menunda fitur sekunder yang tidak krusial ke jadwal pembaruan (update) berikutnya',
        },
        {
          option_id: 'c',
          text: 'Membatalkan seluruh peluncuran sistem secara sepihak tanpa memberitahu siapa pun',
        },
        {
          option_id: 'd',
          text: 'Mengundurkan diri dari ASN karena merasa beban kerja terlalu tinggi',
        },
        {
          option_id: 'e',
          text: 'Menyalin kode bajakan dari website luar negeri tanpa lisensi yang sah',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Dalam rekayasa perangkat lunak profesional, mengorbankan keamanan dan stabilitas demi mengejar kuantitas fitur adalah kesalahan fatal. Mengutamakan MVP (Minimum Viable Product) yang aman dan stabil adalah keputusan arsitektur yang bijak.',
        per_option: {
          a: 'Mengabaikan keamanan akan berakibat fatal pada potensi kebocoran data saat rilis.',
          b: 'Benar; triase prioritas memastikan fungsi inti stabil dan menjadwalkan sisanya secara realistis.',
          c: 'Membatalkan sepihak tanpa koordinasi menunjukkan sikap tidak bertanggung jawab.',
          d: 'Menyerah tanpa solusi adalah sikap tidak pantas bagi seorang abdi negara.',
          e: 'Menggunakan kode bajakan melanggar hak cipta dan berisiko backdoor keamanan.',
        },
      },
      verification: { method: 'cross_source', notes: 'Manajemen Ruang Lingkup Proyek Agile MVP' },
      sources: [{ title: 'The Lean Startup (Eric Ries)', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-12-007',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'handling-user-resistance',
      difficulty: 'sedang',
      stem: 'Saat aplikasi persuratan dinas baru diluncurkan, sejumlah pegawai senior menolak menggunakan aplikasi karena merasa lebih nyaman dengan sistem manual kertas yang sudah puluhan tahun mereka jalankan. Sikap dan tindakan Anda adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Mengejek pegawai senior tersebut sebagai orang yang gaptek (gagap teknologi)',
        },
        {
          option_id: 'b',
          text: 'Melakukan pendekatan persuasif dan empatik: menyelenggarakan bimbingan teknis (bimtek) ramah pengguna, menyederhanakan antarmuka (UI/UX) aplikasi, mendengarkan masukan kendala mereka, serta mendampingi secara sabar hingga mereka terbiasa',
        },
        {
          option_id: 'c',
          text: 'Mengunci komputer para pegawai senior tersebut agar tidak bisa bekerja',
        },
        {
          option_id: 'd',
          text: 'Membiarkan aplikasi ditinggalkan dan kembali ke sistem kertas sepenuhnya',
        },
        { option_id: 'e', text: 'Melaporkan mereka ke pimpinan agar dipotong gajinya' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Manajemen perubahan (Change Management) memerlukan empati dan pelatihan bertahap. Penolakan pengguna seringkali bukan karena membangkang, melainkan karena rasa cemas terhadap ketidaktahuan teknologi baru.',
        per_option: {
          a: 'Mengejek rekan kerja melanggar nilai Harmonis dan etika ASN.',
          b: 'Benar; bimbingan ramah, perbaikan UX, dan pendampingan bertahap memfasilitasi adopsi digital sukses.',
          c: 'Mengunci komputer rekan kerja adalah sabotase internal yang tidak etis.',
          d: 'Kembali ke kertas menggagalkan target modernisasi transformasi digital SPBE.',
          e: 'Pendekatan hukuman represif justru menciptakan resistensi dan iklim kerja yang toksik.',
        },
      },
      verification: { method: 'cross_source', notes: 'Prosci ADKAR Model for Change Management' },
      sources: [
        {
          title: 'Change Management: The People Side of Change',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-12-008',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'manajemen-insiden-kebocoran',
      difficulty: 'sulit',
      stem: 'Anda secara tidak sengaja menemukan bahwa salah satu API portal perizinan daerah mengekspos data pribadi foto KTP ribuan warga ke internet tanpa enkripsi dan tanpa autentikasi. Langkah pertama yang wajib Anda lakukan adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Mengunggah tangkapan layar celah keamanan tersebut ke forum media sosial agar viral dan dipuji sebagai hacker hebat',
        },
        {
          option_id: 'b',
          text: 'Segera mendokumentasikan temuan secara internal, melaporkannya langsung secara berjenjang kepada pimpinan dan tim penanggung jawab teknis/CSIRT untuk segera dilakukan penutupan akses (containment), serta menjaga kerahasiaan celah tersebut agar tidak dieksploitasi pihak luar',
        },
        {
          option_id: 'c',
          text: 'Mengabaikannya karena itu bukan aplikasi yang Anda kembangkan sendiri',
        },
        {
          option_id: 'd',
          text: 'Memeras kepala dinas dengan meminta imbalan uang jika ingin celah tersebut diperbaiki',
        },
        { option_id: 'e', text: 'Menghapus seluruh file foto KTP tersebut dari server' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Prinsip Responsible Disclosure mewajibkan temuan celah keamanan dilaporkan secara tertutup dan segera kepada pihak berwenang internal (pimpinan/CSIRT) guna penanganan cepat tanpa membahayakan data warga ke ruang publik.',
        per_option: {
          a: 'Mengekspos celah ke publik sebelum ditambal membuka peluang peretas jahat mencuri data warga.',
          b: 'Benar; pelaporan internal segera ke CSIRT/pimpinan untuk tindakan containment cepat dan bertanggung jawab.',
          c: 'Sikap masa bodoh bertentangan dengan komitmen integritas pelindungan aset negara.',
          d: 'Pemerasan adalah tindak pidana korupsi dan kejahatan hukum berat.',
          e: 'Menghapus data sepihak merusak integritas operasional layanan kependudukan.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Responsible Vulnerability Disclosure Framework BSSN',
      },
      sources: [
        { title: 'Panduan Penanganan Insiden Siber BSSN', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-12-009',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'penggunaan-ai-di-pemerintahan',
      difficulty: 'sedang',
      stem: 'Dalam memanfaatkan teknologi kecerdasan buatan generatif (Generative AI / LLM) untuk membantu penyusunan draf naskah dinas, prinsip kehati-hatian yang wajib ditaati oleh ASN adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Dilarang memasukkan data rahasia negara, data pribadi warga, atau informasi berklasifikasi terbatas ke dalam prompt platform AI publik, serta wajib memverifikasi kebenaran fakta dan akurasi hukum sebelum naskah diterbitkan',
        },
        {
          option_id: 'b',
          text: 'Menyerahkan seluruh keputusan persetujuan izin kepada AI tanpa peninjauan manusia sama sekali',
        },
        {
          option_id: 'c',
          text: 'Mempercayai 100% seluruh output jawaban AI tanpa perlu dicek ulang',
        },
        {
          option_id: 'd',
          text: 'Mengharuskan seluruh pegawai menggunakan AI untuk semua pekerjaan pribadi',
        },
        {
          option_id: 'e',
          text: 'Memasukkan database NIK kependudukan ke prompt AI agar proses analisis cepat',
        },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pemanfaatan AI di sektor publik harus mematuhi etika kecerdasan artifisial (SE Menkominfo No. 9 Tahun 2023): menjaga kerahasiaan data rahasia negara/pribadi, mencegah halusinasi AI, serta memastikan prinsip "Human in the Loop" (tanggung jawab akhir ada pada manusia).',
        per_option: {
          a: 'Benar; perlindungan data rahasia dan verifikasi manusia (Human-in-the-loop) adalah kewajiban mutlak.',
          b: 'Pemberian keputusan publik sepihak oleh AI melanggar asas akuntabilitas pemerintahan.',
          c: 'Model AI rentan mengalami halusinasi fakta dan kesalahan rujukan regulasi.',
          d: 'AI adalah alat bantu penunjang, bukan kewajiban mutlak seluruh pekerjaan.',
          e: 'Memasukkan NIK warga ke server AI publik adalah pelanggaran fatal UU PDP.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Surat Edaran Menkominfo No. 9 Tahun 2023 tentang Etika Kecerdasan Artifisial',
      },
      sources: [{ title: 'SE Menkominfo tentang Etika AI', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-12-010',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'pengelolaan-kata-sandi-asn',
      difficulty: 'mudah',
      stem: 'Tindakan seorang staf ASN yang menempelkan secarik kertas bertuliskan username dan password akun administrator database server pada monitor kantor dinas tergolong sebagai...',
      options: [
        { option_id: 'a', text: 'Praktik baik agar rekan kerja tidak lupa password' },
        {
          option_id: 'b',
          text: 'Pelanggaran berat terhadap standar keamanan informasi fisik dan kebijakan Clean Desk',
        },
        { option_id: 'c', text: 'Bentuk transparansi birokrasi yang dianjurkan undang-undang' },
        { option_id: 'd', text: 'Cara paling aman menyimpan kredensial' },
        { option_id: 'e', text: 'Implementasi autentikasi dua faktor' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Menulis kredensial di tempat terbuka melanggar kebijakan Clean Desk / Clear Screen (ISO 27001) dan memicu risiko physical shoulder surfing, memungkinkan pihak yang tidak berhak menyusup ke sistem negara.',
        per_option: {
          a: 'Bukan praktik baik, melainkan kelalaian keamanan fatal.',
          b: 'Benar; pelanggaran serius terhadap keamanan fisik dan manajemen kredensial.',
          c: 'Transparansi birokrasi terkait pelayanan publik, bukan membocorkan kata sandi sistem.',
          d: 'Ini adalah cara paling rentan dan berbahaya.',
          e: 'Menempel kertas bukan faktor autentikasi kedua.',
        },
      },
      verification: { method: 'cross_source', notes: 'ISO/IEC 27001 Clean Desk Policy' },
      sources: [
        { title: 'Information Security Management Handbook', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-12-011',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'penanganan-perbedaan-pendapat-teknis',
      difficulty: 'sedang',
      stem: 'Saat merancang arsitektur aplikasi baru, terjadi perbedaan pendapat teknis yang tajam antara Anda (yang mengusulkan basis data PostgreSQL) dan rekan sejawat Anda (yang mengusulkan MongoDB). Cara penyelesaian yang paling tepat adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Melakukan pemungutan suara adu popularitas di antara pegawai non-teknis',
        },
        {
          option_id: 'b',
          text: 'Melakukan perbandingan objektif berbasis kebutuhan proses bisnis instansi: menyusun matriks analisis kebutuhan struktur data (relasional vs dokumen), kebutuhan transaksi ACID keuangan, kompetensi tim pengelola, serta membuat Proof of Concept (PoC) singkat sebelum menyepakati keputusan bersama',
        },
        {
          option_id: 'c',
          text: 'Bermusuhan dan menolak berbicara dengan rekan kerja tersebut selama proyek berlangsung',
        },
        {
          option_id: 'd',
          text: 'Memutuskan menggunakan kedua database sekaligus tanpa alasan kebutuhan yang jelas',
        },
        {
          option_id: 'e',
          text: 'Memaksa pimpinan memilih tanpa memberikan analisis kelebihan dan kekurangan',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Keputusan arsitektur perangkat lunak harus didasarkan pada fakta objektif, kebutuhan bisnis, pertimbangan arsitektural (trade-off), dan bukti eksperimen (PoC), bukan ego pribadi atau debat kusir.',
        per_option: {
          a: 'Pilihan arsitektur data tidak ditentukan oleh popularitas non-teknis.',
          b: 'Benar; evaluasi kebutuhan teknis terstruktur dan pembuatan PoC adalah cara profesional.',
          c: 'Merusak keharmonisan tim kerja dan melanggar kode etik ASN.',
          d: 'Menggabungkan sembarangan menambah beban pemeliharaan (architectural bloat).',
          e: 'Pimpinan memerlukan telaah staf yang komprehensif untuk mengambil keputusan.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Software Architecture Tradeoff Analysis Method (ATAM)',
      },
      sources: [
        {
          title: 'Software Architecture in Practice (Bass, Clements, Kazman)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-12-012',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'dokumentasi-teknis-warisan',
      difficulty: 'mudah',
      stem: 'Mengapa penyusunan dokumentasi teknis (kamus data, diagram arsitektur, panduan instalasi server, dan SOP pemeliharaan) mutlak wajib diselesaikan oleh ASN IT sebelum berpindah tugas/mutasi?',
      options: [
        { option_id: 'a', text: 'Hanya untuk formalitas pengumpulan laporan bulanan' },
        {
          option_id: 'b',
          text: 'Untuk menjamin keberlanjutan layanan (business continuity) dan memudahkan pegawai pengganti dalam memelihara serta mengembangkan sistem tanpa bergantung pada individu pembuat awal',
        },
        { option_id: 'c', text: 'Agar ukuran lemari arsip kantor dinas menjadi penuh' },
        { option_id: 'd', text: 'Karena dokumentasi dapat dijual secara bebas kepada masyarakat' },
        { option_id: 'e', text: 'Agar sistem tidak dapat diubah lagi oleh siapa pun' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Dokumentasi teknis yang lengkap mencegah ketergantungan pada sosok pahlawan individu (single person dependency) dan memastikan kelangsungan operasional sistem negara tetap terjaga saat terjadi rotasi/mutasi aparatur.',
        per_option: {
          a: 'Dokumentasi adalah instrumen operasional kritis, bukan sekadar formalitas kertas.',
          b: 'Benar; menjaga business continuity dan transfer pengetahuan antar-generasi pegawai ASN.',
          c: 'Bukan untuk membebani ruang arsip fisik.',
          d: 'Dokumentasi internal sistem negara bersifat rahasia kedinasan.',
          e: 'Dokumentasi justru mempermudah pengembangan sistem di masa depan.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Knowledge Management & Business Continuity ISO 22301',
      },
      sources: [
        { title: 'IT Service Continuity Management', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-12-013',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'prinsip-keamanan-data-pribadi-pribadi',
      difficulty: 'sedang',
      stem: 'Seorang teman seangkatan yang bertugas di dinas lain meminta tolong Anda secara pribadi untuk memeriksa data riwayat kesehatan dan alamat tempat tinggal calon pasangannya melalui hak akses database dinas kesehatan yang Anda miliki. Sikap Anda yang paling berintegritas adalah...',
      options: [
        { option_id: 'a', text: 'Langsung membantunya karena dia adalah sahabat karib Anda' },
        {
          option_id: 'b',
          text: 'Menolak permintaan tersebut dengan tegas dan sopan, karena hak akses data kedinasan hanya boleh digunakan untuk pelaksanaan tugas dinas resmi, dan menyalahgunakannya untuk kepentingan pribadi adalah pelanggaran etika ASN serta tindak pidana UU PDP',
        },
        { option_id: 'c', text: 'Membantunya dengan syarat dia mentraktir makan siang' },
        {
          option_id: 'd',
          text: 'Memberikan password akun database Anda agar dia mengecek sendiri',
        },
        { option_id: 'e', text: 'Menolak tetapi membocorkan data orang lain sebagai gantinya' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Penyalahgunaan hak akses sistem elektronik untuk kepentingan privat tanpa dasar kedinasan melanggar integritas ASN, kode etik pegawai, dan merupakan tindak pidana akses data pribadi tanpa hak per UU PDP.',
        per_option: {
          a: 'Hubungan persahabatan tidak boleh mengalahkan kepatuhan hukum dan integritas negara.',
          b: 'Benar; penolakan tegas berbasis aturan etika kedinasan dan kepatuhan undang-undang data pribadi.',
          c: 'Menerima traktiran atas akses data adalah bentuk gratifikasi terlarang.',
          d: 'Membagikan kredensial adalah pelanggaran keamanan sistem yang fatal.',
          e: 'Membocorkan data orang lain tetap merupakan tindak pidana.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Integritas ASN UU No. 20/2023 & UU PDP No. 27/2022',
      },
      sources: [{ title: 'Kode Etik dan Kode Perilaku ASN', url: null, accessed_at: '2026-11-08' }],
    },
  ],
};
