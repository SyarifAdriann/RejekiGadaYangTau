/**
 * Data Soal Tambahan TIU Verbal - Bagian 2 (Memenuhi Target Tier Full)
 * 10 Soal per Topik x 4 Topik = 40 Soal (ID 021 s.d. 030)
 */

import type { RawQuestionItem } from './twk-content';

export const TIU_VERBAL_PART2_QUESTIONS: Record<string, RawQuestionItem[]> = {
  // Topik 01: Kosakata, Sinonim, & Antonim (ID 021 s.d. 030)
  'tiu-verbal-01-kosakata': [
    {
      subtopic: 'sinonim-istilah-teknis',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Sinonim dari kata DEFISIT adalah...',
      correctAnswer: 'Kekurangan',
      distractors: ['Kelebihan', 'Keuntungan', 'Pemerataan', 'Kestabilan'],
      summary:
        'Menurut KBBI, defisit berarti kekurangan (dalam anggaran belanja atau kas keuangan).',
      perOptionExp: {
        a: 'Benar. Sinonim defisit adalah kekurangan.',
        b: 'Salah. Kelebihan adalah antonim defisit (surplus).',
        c: 'Salah. Keuntungan adalah laba.',
        d: 'Salah. Pemerataan adalah distribusi adil.',
        e: 'Salah. Kestabilan adalah ketetapan/ekuilibrium.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'antonim-kata',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Antonim dari kata SPORADIS adalah...',
      correctAnswer: 'Kerap / Teratur',
      distractors: ['Jarang', 'Kadang-kadang', 'Menular', 'Terpencil'],
      summary:
        'Sporadis bermakna keadaan yang tidak tentu atau jarang terjadi; antonimnya adalah kerap, berkala, atau teratur.',
      perOptionExp: {
        a: 'Salah. Jarang adalah sinonim sporadis.',
        b: 'Benar. Kerap atau teratur adalah lawan kata dari sporadis.',
        c: 'Salah. Kadang-kadang adalah sinonim dari kondisi sporadis.',
        d: 'Salah. Menular adalah epidemik.',
        e: 'Salah. Terpencil adalah terisolasi.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'sinonim-kata-formal',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Sinonim dari kata ABRASI adalah...',
      correctAnswer: 'Pengikisan',
      distractors: ['Pengurukan', 'Penimbunan', 'Pengendapan', 'Pembakaran'],
      summary:
        'Abrasi dalam KBBI adalah proses pengikisan batuan atau pesisir pantai oleh air, ombak, atau angin.',
      perOptionExp: {
        a: 'Salah. Pengurukan adalah penimbunan tanah.',
        b: 'Salah. Penimbunan adalah akumulasi material.',
        c: 'Benar. Abrasi bersinonim dengan pengikisan.',
        d: 'Salah. Pengendapan adalah sedimentasi.',
        e: 'Salah. Pembakaran adalah insinerasi.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'antonim-kata-formal',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Antonim dari kata PROGRESIF adalah...',
      correctAnswer: 'Regresif',
      distractors: ['Aktif', 'Dinamis', 'Revolusioner', 'Visioner'],
      summary:
        'Progresif bermakna ke arah kemajuan; antonimnya adalah regresif (ke arah kemunduran) atau konservatif.',
      perOptionExp: {
        a: 'Salah. Aktif bukan lawan kata langsung.',
        b: 'Salah. Dinamis adalah karakteristik perkembangan sejalan.',
        c: 'Salah. Revolusioner memiliki konotasi perubahan cepat progresif.',
        d: 'Benar. Regresif berarti bergerak mundur, lawan dari progresif.',
        e: 'Salah. Visioner berarti memandang jauh ke depan.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'sinonim-kata-serapan',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Sinonim yang paling tepat untuk kata TANGIBEL adalah...',
      correctAnswer: 'Berwujud nyata',
      distractors: ['Khayalan semu', 'Tidak teraba', 'Berbentuk gas', 'Hanya berupa konsep'],
      summary:
        'Tangibel (tangible) berarti dapat diraba, dilihat, atau dirasakan secara fisik (berwujud nyata).',
      perOptionExp: {
        a: 'Salah. Khayalan semu adalah ilusi.',
        b: 'Salah. Tidak teraba adalah intangibel.',
        c: 'Salah. Berbentuk gas bukan definisi semantik tangibel.',
        d: 'Salah. Konsep abstrak adalah antonim tangibel.',
        e: 'Benar. Tangibel bermakna berwujud nyata dan nyata teraba.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'antonim-istilah-ilmiah',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Antonim dari kata HETEROGEN adalah...',
      correctAnswer: 'Homogen',
      distractors: ['Campuran', 'Majemuk', 'Beragam', 'Bervariasi'],
      summary:
        'Heterogen berarti beraneka ragam atau tersusun atas unsur yang berbeda; antonimnya adalah homogen (serba sama).',
      perOptionExp: {
        a: 'Benar. Homogen (seragam/sejenis) adalah lawan kata dari heterogen.',
        b: 'Salah. Campuran adalah karakteristik heterogenitas.',
        c: 'Salah. Majemuk adalah sinonim heterogen.',
        d: 'Salah. Beragam adalah sinonim.',
        e: 'Salah. Bervariasi adalah sinonim.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'sinonim-istilah-kbbi',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Sinonim dari kata AMBIGU adalah...',
      correctAnswer: 'Bermakna ganda',
      distractors: [
        'Jelas dan tegas',
        'Bermakna tunggal',
        'Sangat rahasia',
        'Tanpa arti sama sekali',
      ],
      summary:
        'Ambigu dalam KBBI bermakna mempunyai lebih dari satu arti atau bermakna ganda sehingga menimbulkan keraguan.',
      perOptionExp: {
        a: 'Salah. Jelas dan tegas adalah antonim ambigu (gamblang).',
        b: 'Benar. Ambigu bersinonim dengan bermakna ganda / taksa.',
        c: 'Salah. Bermakna tunggal adalah univoce/eksplisit.',
        d: 'Salah. Sangat rahasia adalah konfidensial.',
        e: 'Salah. Tanpa arti adalah nonsens.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'antonim-kata-sifat',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Antonim dari kata STABIL adalah...',
      correctAnswer: 'Labil',
      distractors: ['Kukuh', 'Kuat', 'Konstan', 'Tetap'],
      summary:
        'Stabil bermakna mantap, kokoh, atau tidak mudah bergoyang; antonimnya adalah labil (mudah berubah atau goyah).',
      perOptionExp: {
        a: 'Salah. Kukuh adalah sinonim stabil.',
        b: 'Salah. Kuat berkaitan dengan daya tahan.',
        c: 'Benar. Labil adalah lawan kata langsung dari stabil.',
        d: 'Salah. Konstan adalah sifat keteraturan stabil.',
        e: 'Salah. Tetap adalah kondisi stabil.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'sinonim-kata-kebijakan',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Sinonim dari kata AKUNTABILITAS adalah...',
      correctAnswer: 'Pertanggungjawaban',
      distractors: ['Kemampuan', 'Keberhasilan', 'Kewenangan', 'Kedudukan'],
      summary:
        'Akuntabilitas adalah keadaan untuk dipertanggungjawabkan atau pertanggungjawaban dalam pelaksanaan tugas publik.',
      perOptionExp: {
        a: 'Salah. Kemampuan adalah kapabilitas/kompetensi.',
        b: 'Salah. Keberhasilan adalah pencapaian efektivitas.',
        c: 'Salah. Kewenangan adalah otoritas.',
        d: 'Benar. Akuntabilitas bersinonim dengan pertanggungjawaban.',
        e: 'Salah. Kedudukan adalah jabatan atau status.',
      },
      anchor: 'Bab_3#3.1',
    },
    {
      subtopic: 'antonim-kata-abstrak',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Antonim dari kata PARADOKS adalah...',
      correctAnswer: 'Selaras / Koheren',
      distractors: ['Pertentangan nyata', 'Ironi', 'Kontradiksi', 'Antitesis'],
      summary:
        'Paradoks adalah pernyataan yang seolah-olah bertentangan dengan kenyataan umum; lawannya adalah pernyataan yang selaras, konsisten, atau koheren.',
      perOptionExp: {
        a: 'Salah. Pertentangan nyata adalah makna paradoks.',
        b: 'Salah. Ironi memiliki nuansa pertentangan makna serupa.',
        c: 'Salah. Kontradiksi adalah karakteristik paradoks.',
        d: 'Salah. Antitesis adalah pasangan pertentangan.',
        e: 'Benar. Selaras atau koheren adalah lawan dari sifat paradoks.',
      },
      anchor: 'Bab_3#3.1',
    },
  ],

  // Topik 02: Analogi Verbal (ID 021 s.d. 030)
  'tiu-verbal-02-analogi': [
    {
      subtopic: 'alat-fungsi',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'ANEMOMETER : ANGIN = HIGROMETER : ...',
      correctAnswer: 'Kelembapan udara',
      distractors: ['Curah hujan', 'Tinggi gelombang', 'Suhu udara', 'Tekanan udara'],
      summary:
        'Anemometer adalah alat pengukur kecepatan angin, sebagaimana Higrometer adalah alat pengukur kelembapan udara.',
      perOptionExp: {
        a: 'Benar. Higrometer berfungsi mengukur kelembapan udara.',
        b: 'Salah. Curah hujan diukur dengan penakar hujan (ombrometer).',
        c: 'Salah. Gelombang laut diukur dengan alat pemantau gelombang (wave gauge).',
        d: 'Salah. Suhu udara diukur dengan termometer.',
        e: 'Salah. Tekanan udara diukur dengan barometer.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'sebab-akibat',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'KEMARAU : KEKERINGAN = HUJAN LEBAT : ...',
      correctAnswer: 'Banjir',
      distractors: ['Tanah longsor', 'Pelangi', 'Mendung', 'Panen'],
      summary:
        'Hubungan sebab-akibat langsung: Kemarau panjang menyebabkan kekeringan, sebagaimana hujan lebat terus-menerus menyebabkan banjir.',
      perOptionExp: {
        a: 'Salah. Tanah longsor membutuhkan kontur miring dan erosi, bukan akibat tunggal air tergenang.',
        b: 'Benar. Hujan lebat berlebih berakibat langsung pada banjir.',
        c: 'Salah. Pelangi adalah fenomena optik pembiasan.',
        d: 'Salah. Mendung adalah tanda sebelum hujan.',
        e: 'Salah. Panen adalah hasil pertanian.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'tempat-kegiatan',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'BENGKEL : MEKANIK = RUMAH SAKIT : ...',
      correctAnswer: 'Dokter',
      distractors: ['Pasien', 'Obat', 'Ambulans', 'Stetoskop'],
      summary:
        'Hubungan tempat kerja dan profesi utama yang menjalankan keahlian di sana: Bengkel adalah tempat kerja Mekanik, sebagaimana Rumah Sakit adalah tempat kerja Dokter.',
      perOptionExp: {
        a: 'Salah. Pasien adalah pihak yang dilayani, bukan profesi pekerja.',
        b: 'Salah. Obat adalah sarana medis.',
        c: 'Benar. Dokter adalah tenaga profesional yang berpraktik di rumah sakit.',
        d: 'Salah. Ambulans adalah kendaraan operasional.',
        e: 'Salah. Stetoskop adalah alat pemeriksaan.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'bagian-keseluruhan',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'BAB : BUKU = BAIT : ...',
      correctAnswer: 'Puisi',
      distractors: ['Lagu', 'Prosa', 'Kamus', 'Pena'],
      summary:
        'Hubungan bagian dari keseluruhan: Bab adalah kesatuan bagian dari Buku, sebagaimana Bait adalah kesatuan bagian dari Puisi.',
      perOptionExp: {
        a: 'Salah. Lagu lazimnya tersusun atas bait dan lirik nada, namun puisi secara spesifik terdiri dari bait secara literer.',
        b: 'Salah. Prosa tersusun atas paragraf.',
        c: 'Salah. Kamus tersusun atas lema/entri.',
        d: 'Benar. Bait merupakan bagian struktural dari sebuah puisi.',
        e: 'Salah. Pena adalah alat tulis.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'tingkat-intensitas',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'SEJUK : DINGIN = HANGAT : ...',
      correctAnswer: 'Panas',
      distractors: ['Mendidih', 'Terbakar', 'Beku', 'Redup'],
      summary:
        'Hubungan peningkatan gradasi suhu: Sejuk meningkat intensitasnya menjadi Dingin, sebagaimana Hangat meningkat intensitasnya menjadi Panas.',
      perOptionExp: {
        a: 'Salah. Mendidih adalah fase perubahan zat cair ekstrem.',
        b: 'Salah. Terbakar adalah reaksi kimia pembakaran.',
        c: 'Salah. Beku adalah kebalikan dari panas.',
        d: 'Salah. Redup berkaitan dengan intensitas cahaya.',
        e: 'Benar. Hangat menuju ke tingkatan suhu yang lebih tinggi menjadi Panas.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'bahan-produk',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'KAYU : MEJA = GANDUM : ...',
      correctAnswer: 'Roti',
      distractors: ['Padi', 'Sawah', 'Tepung', 'Oven'],
      summary:
        'Hubungan bahan baku utama dan produk jadi: Kayu diolah menjadi Meja, sebagaimana Gandum diolah menjadi Roti.',
      perOptionExp: {
        a: 'Benar. Gandum adalah bahan baku pembuatan roti.',
        b: 'Salah. Padi adalah tanaman pangan lain.',
        c: 'Salah. Tepung adalah produk antara (setengah jadi), bukan produk konsumsi akhir.',
        d: 'Salah. Sawah adalah lahan pertanian.',
        e: 'Salah. Oven adalah alat pemanggang.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'profesi-objek-kerja',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'NAKHODA : KAPAL = MASINIS : ...',
      correctAnswer: 'Kereta api',
      distractors: ['Pesawat terbang', 'Bus kota', 'Sepeda motor', 'Pelabuhan'],
      summary:
        'Hubungan profesi pengemudi dan kendaraan yang dikemudikan: Nakhoda mengemudikan Kapal, sebagaimana Masinis mengemudikan Kereta api.',
      perOptionExp: {
        a: 'Salah. Pesawat diterbangkan oleh pilot.',
        b: 'Benar. Masinis adalah profesi pengemudi kereta api.',
        c: 'Salah. Bus dikemudikan oleh sopir.',
        d: 'Salah. Sepeda motor dikendarai pengendara.',
        e: 'Salah. Pelabuhan adalah simpul transportasi laut.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'ilmu-objek-studi',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'ORNITOLOGI : BURUNG = ENTOMOLOGI : ...',
      correctAnswer: 'Serangga',
      distractors: ['Ikan', 'Tanaman', 'Reptil', 'Bakteri'],
      summary:
        'Hubungan cabang ilmu biologi dan objek kajiannya: Ornitologi mempelajari Burung, sebagaimana Entomologi mempelajari Serangga.',
      perOptionExp: {
        a: 'Salah. Ikan dipelajari dalam iktiologi.',
        b: 'Salah. Tanaman dipelajari dalam botani.',
        c: 'Benar. Entomologi adalah cabang ilmu yang mempelajari serangga.',
        d: 'Salah. Reptil dipelajari dalam herpetologi.',
        e: 'Salah. Bakteri dipelajari dalam bakteriologi.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'tindakan-hasil',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'BELAJAR : PANDAI = MENABUNG : ...',
      correctAnswer: 'Kaya / Sejahtera',
      distractors: ['Bekerja', 'Belanja', 'Hutang', 'Rugi'],
      summary:
        'Hubungan usaha yang konsisten dengan hasil yang dicapai: Belajar membawa kepandaian, sebagaimana Menabung membawa kekayaan/kesejahteraan.',
      perOptionExp: {
        a: 'Salah. Bekerja adalah aktivitas usaha lain.',
        b: 'Salah. Belanja adalah konsumsi.',
        c: 'Salah. Hutang adalah kewajiban pinjaman.',
        d: 'Benar. Menabung menghasilkan akumulasi kekayaan finansial.',
        e: 'Salah. Rugi adalah kegagalan usaha bisnis.',
      },
      anchor: 'Bab_3#3.2',
    },
    {
      subtopic: 'asosiasi-karakteristik',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'SINGA : KEBERANIAN = MERPATI : ...',
      correctAnswer: 'Perdamaian',
      distractors: ['Kecepatan', 'Kelicikan', 'Ketakutan', 'Kekuatan'],
      summary:
        'Hubungan simbolik lambang fauna: Singa melambangkan keberanian, sedangkan Merpati putih secara universal melambangkan perdamaian.',
      perOptionExp: {
        a: 'Salah. Kecepatan lazim disimbolkan oleh citah atau rajawali.',
        b: 'Salah. Kelicikan lazim disimbolkan oleh kancil atau serigala.',
        c: 'Salah. Merpati tidak melambangkan ketakutan.',
        d: 'Salah. Kekuatan disimbolkan oleh banteng atau gajah.',
        e: 'Benar. Burung merpati adalah simbol universal perdamaian.',
      },
      anchor: 'Bab_3#3.2',
    },
  ],

  // Topik 03: Pemahaman Bacaan & Penalaran Kritis (ID 021 s.d. 030)
  'tiu-verbal-03-bacaan-penalaran-kritis': [
    {
      subtopic: 'ide-pokok-paragraf',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Bacalah teks berikut:\n"Transformasi digital pada sektor layanan publik di Indonesia terus diakselerasi melalui implementasi Sistem Pemerintahan Berbasis Elektronik (SPBE). Digitalisasi ini tidak hanya memangkas birokrasi yang berbelit-belit, tetapi juga meningkatkan transparansi anggaran dan mempercepat penyelesaian urusan perizinan masyarakat secara daring."\n\nIde pokok paragraf di atas adalah...',
      correctAnswer:
        'Akselerasi transformasi digital melalui SPBE meningkatkan efisiensi dan transparansi layanan publik',
      distractors: [
        'Birokrasi di Indonesia selama ini selalu berbelit-belit tanpa solusi',
        'Anggaran pemerintah banyak terbuang pada pengadaan server aplikasi',
        'Masyarakat enggan mengurus perizinan jika tidak dilakukan secara tatap muka langsung',
        'Sistem pemerintahan elektronik hanya diterapkan pada bidang perpajakan nasional',
      ],
      summary:
        'Ide pokok mencakup gagasan sentral paragraf: integrasi SPBE untuk memangkas birokrasi, menaikkan transparansi, dan mempercepat izin.',
      perOptionExp: {
        a: 'Benar. Pernyataan ini merangkum gagasan utama seluruh kalimat teks.',
        b: 'Salah. Terlalu generalisir negatif dan bukan ide sentral akselerasi SPBE.',
        c: 'Salah. Bertentangan dengan teks.',
        d: 'Salah. Teks menyatakan urusan perizinan daring diterima masyarakat.',
        e: 'Salah. SPBE tidak dibatasi hanya perpajakan.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'kesimpulan-tersirat',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Bacalah teks berikut:\n"Pemerintah kota mewajibkan seluruh pengelola gedung bertingkat memasang instalasi pemanen air hujan (rainwater harvesting). Kebijakan ini diambil setelah data dinas lingkungan hidup mencatat penurunan muka air tanah yang mengkhawatirkan akibat eksploitasi sumur bor dalam selama lima tahun terakhir."\n\nKesimpulan tersirat dari kutipan teks tersebut adalah...',
      correctAnswer:
        'Pemanenan air hujan bertujuan mengurangi ketergantungan pada air tanah demi menjaga kestabilan lingkungan perkotaan',
      distractors: [
        'Pengelola gedung bertingkat dilarang sama sekali menggunakan air bersih untuk operasional toilet',
        'Penurunan muka air tanah disebabkan oleh tingginya curah hujan tahunan di kota tersebut',
        'Instalasi pemanen air hujan akan menghapuskan seluruh sistem drainase kota yang ada',
        'Dinas lingkungan hidup menyita seluruh sumur bor yang beroperasi tanpa kompromi',
      ],
      summary:
        'Kausalitas tersirat: instalasi pemanen air hujan adalah intervensi mitigasi untuk mengurangi eksploitasi air tanah yang memicu penurunan muka tanah.',
      perOptionExp: {
        a: 'Salah. Gedung tidak dilarang memakai air bersih, melainkan diwajibkan konservasi.',
        b: 'Benar. Solusi pemanenan air hujan menyasar akar masalah penurunan muka tanah.',
        c: 'Salah. Air tanah turun akibat eksploitasi sumur bor, bukan curah hujan tinggi.',
        d: 'Salah. Drainase kota tetap diperlukan untuk aliran limpasan hujan.',
        e: 'Salah. Teks tidak menyatakan tindakan penyitaan sepihak.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'fakta-dan-opini',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Kalimat manakah di bawah ini yang merupakan kalimat FAKTA, bukan opini?',
      correctAnswer:
        'Berdasarkan KepmenPANRB No. 321 Tahun 2024, durasi pengerjaan tes SKD CPNS formasi umum adalah 100 menit',
      distractors: [
        'Ujian CAT CPNS tahun ini dirasakan jauh lebih sulit dibandingkan tahun-tahun sebelumnya',
        'Soal Tes Karakteristik Pribadi adalah materi yang paling membingungkan bagi pelamar umum',
        'Belajar materi CPNS sebaiknya dilakukan pada malam hari agar suasana tenang dan fokus',
        'Formasi Pranata Komputer diperkirakan akan menjadi formasi paling populer di instansi pusat',
      ],
      summary:
        'Fakta adalah pernyataan objektif yang dapat diverifikasi kebenarannya melalui dokumen regulasi resmi yang sah, bukan estimasi atau perasaan subjektif.',
      perOptionExp: {
        a: 'Salah. Kata "dirasakan jauh lebih sulit" adalah impresi opini subjektif.',
        b: 'Salah. Kata "paling membingungkan" adalah opini subjektif peserta.',
        c: 'Benar. Regulasi resmi KepmenPANRB 321/2024 menetapkan durasi 100 menit secara faktual.',
        d: 'Salah. Anjuran belajar malam hari adalah opini saran preferensi.',
        e: 'Salah. "Diperkirakan akan menjadi populer" adalah opini prediksi spekulatif.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'tujuan-penulis',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Bacalah teks berikut:\n"Meningkatnya serangan ransomware pada institusi pemerintah daerah menuntut penguatan protokol pencadangan data mandiri. Setiap dinas wajib menerapkan aturan 3-2-1 backup: tiga salinan data, disimpan pada dua jenis media berbeda, dengan salah satu salinan berada di lokasi terpisah (offsite). Langkah preventif ini terbukti mampu memulihkan layanan dinas dalam hitungan jam tanpa harus membayar tebusan pemeras."\n\nTujuan utama penulis dalam teks di atas adalah...',
      correctAnswer:
        'Mengedukasi instansi tentang pentingnya penerapan strategi backup 3-2-1 untuk memitigasi serangan ransomware',
      distractors: [
        'Mempromosikan penyedia layanan cloud komersial tertentu kepada dinas pemerintah',
        'Mengumumkan bahwa seluruh sistem pemerintah daerah telah lumpuh total secara permanen',
        'Menyalahkan aparat penegak hukum atas merebaknya kejahatan siber internasional',
        'Menjelaskan cara kerja teknis bahasa pemrograman malware ransomware secara mendalam',
      ],
      summary:
        'Tujuan teks adalah memberikan edukasi dan dorongan preventif kepada dinas mengenai metode pencadangan data 3-2-1.',
      perOptionExp: {
        a: 'Salah. Teks tidak menyebut merek komersial tertentu.',
        b: 'Salah. Teks tidak menyatakan kelumpuhan permanen, melainkan langkah mitigasi.',
        c: 'Salah. Penulis tidak mencari kambing hitam penegak hukum.',
        d: 'Benar. Penulis mengedukasi dan membagikan formula praktis backup 3-2-1 bagi ketahanan sistem.',
        e: 'Salah. Teks tidak membedah kode sumber malware.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'melemahkan-argumen',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Sebuah dinas menyatakan: "Penerapan absensi presensi berbasis pengenalan wajah (facial recognition) berhasil menurunkan tingkat keterlambatan pegawai dinas hingga 85% dalam satu bulan, membuktikan bahwa teknologi ini meningkatkan dedikasi dan produktivitas kerja pegawai secara signifikan."\n\nPernyataan manakah yang paling MELEMAHKAN kesimpulan dinas tersebut?',
      correctAnswer:
        'Meskipun hadir tepat waktu untuk pemindaian wajah di gerbang kantor, sebagian besar pegawai kemudian meninggalkan meja kerja untuk urusan pribadi tanpa menyelesaikan tugas dinas',
      distractors: [
        'Aplikasi facial recognition dibeli dengan anggaran belanja dinas tahun sebelumnya',
        'Kamera pemindai wajah memerlukan penerangan lampu yang cukup saat pagi hari mendung',
        'Beberapa pegawai memakai kacamata saat proses pemindaian wajah berlangsung',
        'Pegawai merasa antrean mesin presensi bergerak lebih cepat dibanding menggunakan sidik jari',
      ],
      summary:
        'Memperlemah argumen: membuktikan bahwa penurunan keterlambatan presensi fisik tidak berkorelasi dengan peningkatan produktivitas kerja sesungguhnya (tugas tidak diselesaikan).',
      perOptionExp: {
        a: 'Salah. Asal anggaran tidak relevan dengan validitas korelasi produktivitas.',
        b: 'Salah. Masalah teknis pencahayaan minor tidak membantah argumen esensi produktivitas.',
        c: 'Salah. Kacamata adalah detail operasional sensor.',
        d: 'Salah. Kecepatan antrean justru mendukung efisiensi alat, bukan memperlemah.',
        e: 'Benar. Pernyataan ini meruntuhkan klaim bahwa tepat waktu absensi sama dengan peningkatan dedikasi dan produktivitas nyata.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'makna-kontekstual-istilah',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Dalam kalimat "Pemerintah berupaya memangkas mata rantai distribusi pangan yang panjang guna menekan laju inflasi", frasa MATA RANTAI DISTRIBUSI bermakna...',
      correctAnswer:
        'Rangkaian tahapan perantara perpindahan barang dari produsen hingga sampai ke konsumen akhir',
      distractors: [
        'Rantai besi yang digunakan untuk mengikat barang logistik di atas truk angkutan',
        'Perjanjian rahasia kartel pasar gelap yang melanggar hukum persaingan usaha',
        'Daftar harga komoditas pokok yang dicatat harian oleh pengelola pasar induk',
        'Stasiun pengisian bahan bakar umum yang berada di sepanjang jalan pantura',
      ],
      summary:
        'Mata rantai distribusi adalah metafora ekonomi yang merujuk pada urutan saluran dan perantara perdagangan.',
      perOptionExp: {
        a: 'Benar. Makna istilah adalah rangkaian saluran perantara logistik dagang.',
        b: 'Salah. Ini arti harfiah benda fisik rantai besi.',
        c: 'Salah. Kartel adalah istilah persengkokolan monopoli.',
        d: 'Salah. Ini catatan indeks harga.',
        e: 'Salah. SPBU adalah infrastruktur energi.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'kalimat-tidak-efektif',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Kalimat manakah di bawah ini yang merupakan kalimat TIDAK EFEKTIF karena pemborosan kata (pleonasme)?',
      correctAnswer:
        'Para peserta-peserta ujian CPNS saling tolong-menolong satu sama lain saat proses verifikasi berkas',
      distractors: [
        'Peserta ujian CPNS saling membantu saat proses verifikasi berkas berlangsung',
        'Para peserta ujian CPNS tolong-menolong saat proses verifikasi berkas berlangsung',
        'Seluruh peserta ujian hadir tepat waktu di ruang tunggu seleksi',
        'Panitia memverifikasi dokumen persyaratan pelamar dengan cermat',
      ],
      summary:
        'Kalimat b pleonasme ganda: "para" sudah jamak lalu diulang "peserta-peserta", dan "saling" diikuti bentuk ulang "tolong-menolong" serta "satu sama lain".',
      perOptionExp: {
        a: 'Kalimat efektif dan lugas.',
        b: 'Benar. Pilihan B tidak efektif karena pleonasme jamak ("para peserta-peserta") dan reduplikasi resiprokal berlebih ("saling tolong-menolong satu sama lain").',
        c: 'Kalimat efektif.',
        d: 'Kalimat efektif dengan struktur S-P-O-K baku.',
        e: 'Kalimat efektif.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'pertanyaan-penalaran-kritis-asumsi',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Seorang analis kebijakan menyatakan: "Untuk mengurangi polusi udara perkotaan secara drastis, pemerintah harus memberlakukan tarif pajak kendaraan bermotor konvensional sebesar 50% sehingga warga beralih menggunakan transportasi umum massal."\n\nAsumsi tersembunyi yang MENDASARI argumen analis di atas adalah...',
      correctAnswer:
        'Kapasitas, jangkauan rute, dan keandalan armada transportasi umum massal sudah memadai untuk menampung lonjakan perpindahan penumpang',
      distractors: [
        'Seluruh warga kota memiliki anggaran cadangan untuk membeli kendaraan listrik impor',
        'Polusi udara di perkotaan 100% hanya disebabkan oleh kendaraan roda dua bermesin 2-tak',
        'Pemerintah berencana menghapuskan seluruh jalan protokol di pusat perkotaan',
        'Warga perkotaan lebih memilih berjalan kaki puluhan kilometer dibanding membayar tiket bus',
      ],
      summary:
        'Asumsi yang mendasari kebijakan peralihan paksa: sarana transportasi massal alternatif diasumsikan telah tersedia dan andal menampung masyarakat.',
      perOptionExp: {
        a: 'Salah. Analis menyarankan peralihan ke transportasi umum, bukan membeli kendaraan listrik pribadi.',
        b: 'Salah. Bukan asumsi yang diperlukan untuk efektivitas peralihan moda.',
        c: 'Benar. Kebijakan memaksa warga beralih mengasumsikan moda transportasi umum alternatif sudah siap dan memadai.',
        d: 'Salah. Ekstrem dan tidak rasional.',
        e: 'Salah. Asumsi tidak masuk akal dalam mobilitas modern.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'hubungan-antar-paragraf',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Jika Paragraf 1 memaparkan bahaya kebocoran data pribadi akibat phishing, dan Paragraf 2 memaparkan langkah-langkah teknis penggunaan autentikasi dua faktor (2FA) dan kebiasaan memverifikasi tautan surel, hubungan isi antar-paragraf tersebut adalah...',
      correctAnswer:
        'Paragraf 2 menyajikan solusi preventif atas permasalahan ancaman siber yang dipaparkan pada Paragraf 1',
      distractors: [
        'Paragraf 2 membantah seluruh temuan data yang disampaikan pada Paragraf 1',
        'Paragraf 2 mengulang kembali contoh-contoh kasus phishing tanpa memberikan hal baru',
        'Paragraf 2 memaparkan dampak kerugian ekonomi makro dari kasus peretasan perbankan',
        'Paragraf 2 menyajikan analisis historis asal-usul ditemukannya teknologi internet',
      ],
      summary:
        'Hubungan problem-solution: Paragraf 1 mengangkat permasalahan ancaman phishing, Paragraf 2 menghadirkan solusi mitigasi 2FA.',
      perOptionExp: {
        a: 'Salah. Paragraf 2 tidak membantah bahaya phishing.',
        b: 'Salah. 2FA adalah solusi aktif, bukan sekadar pengulangan contoh.',
        c: 'Salah. Kerugian perbankan bukan topik Paragraf 2.',
        d: 'Benar. Pola hubungan teks adalah masalah (phishing) diikuti solusi penanganan (2FA dan kebiasaan verifikasi).',
        e: 'Salah. Tidak ada pembahasan sejarah awal internet.',
      },
      anchor: 'Bab_3#3.3',
    },
    {
      subtopic: 'kesimpulan-paragraf-induktif',
      difficulty: 'mudah',
      keyLetter: 'e',
      stem: 'Bacalah teks berikut:\n"Padi di sawah mengering karena saluran irigasi tertutup lumpur. Tanaman jagung di ladang layu sebelum mengeluarkan tongkol buah. Sumur-sumur warga di pedesaan mulai mengeluarkan air keruh berpasir. Oleh karena itu, pasokan air untuk pertanian dan rumah tangga di desa tersebut berada dalam kondisi kritis."\n\nPenalaran paragraf di atas berpola...',
      correctAnswer:
        'Induktif (dari penjelasan bukti-bukti khusus menuju kesimpulan umum di akhir kalimat)',
      distractors: [
        'Deduktif (kesimpulan umum di awal kalimat diikuti perincian khusus)',
        'Campuran (kesimpulan di awal dan diulang di akhir paragraf)',
        'Deskriptif murni tanpa simpulan logis',
        'Naratif kronologis fiksi dongeng',
      ],
      summary:
        'Paragraf induktif meletakkan premis-premis khusus berupa fakta-fakta lapangan terlebih dahulu, lalu diakhiri oleh kalimat konklusi umum yang ditandai kata penghubung "Oleh karena itu".',
      perOptionExp: {
        a: 'Salah. Deduktif menaruh kalimat utama di awal paragraf.',
        b: 'Salah. Campuran memiliki gagasan utama di awal dan ditegaskan kembali di akhir.',
        c: 'Salah. Teks memiliki kesimpulan logis yang jelas.',
        d: 'Salah. Teks bertema fakta lingkungan faktual, bukan fiksi.',
        e: 'Benar. Bukti-bukti spesifik dipaparkan terlebih dahulu sebelum ditarik kesimpulan umum di akhir (induktif).',
      },
      anchor: 'Bab_3#3.3',
    },
  ],

  // Topik 04: Logika Silogisme & Penalaran Analitis (ID 021 s.d. 030)
  'tiu-verbal-04-logika-silogisme-analitis': [
    {
      subtopic: 'silogisme-kategorik-standar',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Premis 1: Semua pegawai negeri sipil (PNS) wajib menaati kode etik ASN.\nPremis 2: Sebagian pranata komputer di dinas ini adalah PNS.\n\nKesimpulan yang sah dan logis adalah...',
      correctAnswer: 'Sebagian pranata komputer di dinas ini wajib menaati kode etik ASN',
      distractors: [
        'Semua pranata komputer di dinas ini wajib menaati kode etik ASN',
        'Semua yang menaati kode etik ASN adalah pranata komputer di dinas ini',
        'Sebagian pranata komputer di dinas ini tidak perlu menaati peraturan kedinasan',
        'Tidak ada pranata komputer yang menjadi pegawai negeri sipil',
      ],
      summary:
        'Aturan silogisme universal positif + partikular positif = partikular positif: Sebagian pranata komputer yang berstatus PNS wajib menaati kode etik ASN.',
      perOptionExp: {
        a: 'Benar. Mengikuti kaidah premis partikular ("sebagian").',
        b: 'Salah. Menggeneralisir "semua" padahal premis 2 hanya partikular.',
        c: 'Salah. Terbalik hubungan logisnya.',
        d: 'Salah. Melanggar fakta premis 1.',
        e: 'Salah. Bertentangan langsung dengan Premis 2.',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'modus-ponens',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Premis 1: Jika nilai SKD pelamar melampaui ambang batas passing grade dan masuk peringkat 3 kali formasi, maka pelamar berhak mengikuti tes SKB.\nPremis 2: Pelamar A memperoleh nilai SKD di atas ambang batas dan menempati peringkat kedua dari alokasi 1 formasi.\n\nKesimpulan yang tepat adalah...',
      correctAnswer: 'Pelamar A berhak mengikuti tes SKB',
      distractors: [
        'Pelamar A otomatis dinyatakan lulus final CPNS tanpa perlu tes lanjutan',
        'Pelamar A gugur karena bukan menempati peringkat pertama',
        'Pelamar A harus mengulang ujian SKD pada sesi berikutnya',
        'Pelamar A belum memenuhi syarat mengikuti tahapan lanjutan',
      ],
      summary:
        'Modus Ponens (p -> q, p, maka q): Pelamar A memenuhi kedua syarat antecedent (p), sehingga berhak mengikuti tes SKB (q).',
      perOptionExp: {
        a: 'Salah. Lulus SKD mengantarkan ke SKB, belum lulus final CPNS.',
        b: 'Benar. Karena masuk peringkat 2 (kuota 3x formasi = 3 orang), pelamar A berhak ikut SKB.',
        c: 'Salah. Kuota SKB adalah 3 kali formasi, peringkat 2 memenuhi kuota.',
        d: 'Salah. Tidak ada ketentuan mengulang sesi SKD pada periode yang sama.',
        e: 'Salah. Pelamar A memenuhi seluruh syarat formal.',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'modus-tollens',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Premis 1: Jika sebuah server basis data terhubung ke jaringan publik, maka firewall pelindung port wajib diaktifkan.\nPremis 2: Firewall pelindung port pada server X tidak diaktifkan.\n\nKesimpulan yang sah berdasarkan aturan Modus Tollens adalah...',
      correctAnswer: 'Server X tidak terhubung ke jaringan publik',
      distractors: [
        'Server X sedang mengalami serangan malware dari luar',
        'Server X terhubung ke jaringan publik tanpa perlindungan',
        'Semua server basis data tidak memiliki firewall',
        'Port server X terbuka lebar untuk semua akses pengguna',
      ],
      summary:
        'Modus Tollens (p -> q, ~q, maka ~p): Mengingat firewall tidak aktif (~q), maka server X tidak terhubung ke jaringan publik (~p).',
      perOptionExp: {
        a: 'Salah. Spekulasi yang tidak dapat ditarik dari premis formal.',
        b: 'Salah. Menolak konsekuen (~q) menegasikan anteseden (~p), bukan sebaliknya.',
        c: 'Benar. Kesimpulan Modus Tollens: Server X tidak terhubung ke jaringan publik.',
        d: 'Salah. Bertentangan dengan aturan premis 1.',
        e: 'Salah. Spekulasi di luar koridor logika deduktif.',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'silogisme-hipotetik-rantai',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Premis 1: Jika jaringan internet kantor stabil, maka pembaruan repositori kode berjalan lancar.\nPremis 2: Jika pembaruan repositori kode berjalan lancar, maka deployment aplikasi selesai tepat waktu.\n\nKesimpulan yang sah dari kedua premis adalah...',
      correctAnswer:
        'Jika jaringan internet kantor stabil, maka deployment aplikasi selesai tepat waktu',
      distractors: [
        'Jika deployment aplikasi selesai tepat waktu, maka internet kantor pasti stabil',
        'Deployment aplikasi selesai tepat waktu meskipun jaringan internet padam total',
        'Pembaruan repositori kode tidak berpengaruh pada jadwal deployment aplikasi',
        'Jaringan internet kantor selalu stabil setiap hari kerja',
      ],
      summary:
        'Silogisme Hipotetis (p -> q, q -> r, maka p -> r): Jika internet stabil, maka deployment selesai tepat waktu.',
      perOptionExp: {
        a: 'Salah. Kekeliruan membalik implikasi (affirming the consequent).',
        b: 'Salah. Bertentangan dengan rantai sebab-akibat.',
        c: 'Salah. Melanggar premis 2.',
        d: 'Benar. Kesimpulan transitif silogisme hipotetis: p -> r.',
        e: 'Salah. Kondisi faktual kestabilan internet harian tidak dinyatakan.',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'penalaran-analitis-urutan-posisi',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Lima orang calon ASN (A, B, C, D, E) duduk berderet menghadap panggung tes:\n1. B duduk tepat di sebelah kanan A.\n2. C duduk di antara B dan D.\n3. E duduk di ujung paling kiri barisan.\n\nSiapakah yang duduk di posisi tepat di tengah-tengah barisan (posisi ke-3 dari kiri)?',
      correctAnswer: 'B',
      distractors: ['A', 'C', 'D', 'E'],
      summary:
        'Analisis posisi barisan dari kiri ke kanan: E di ujung paling kiri (1: E). B di sebelah kanan A, dan C di antara B dan D. Maka urutan lengkap: E, A, B, C, D. Posisi ke-3 di tengah adalah B.',
      perOptionExp: {
        a: 'A berada di posisi ke-2 dari kiri.',
        b: 'C berada di posisi ke-4 dari kiri.',
        c: 'D berada di ujung paling kanan (posisi ke-5).',
        d: 'E berada di ujung paling kiri (posisi ke-1).',
        e: 'Benar. B duduk di urutan ke-3 tepat di tengah barisan (E - A - B - C - D).',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'silogisme-negasi-parsial',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Premis 1: Tidak ada dokumen rahasia negara yang boleh difoto menggunakan gawai pribadi.\nPremis 2: Dokumen Z adalah dokumen rahasia negara.\n\nKesimpulan yang sah adalah...',
      correctAnswer: 'Dokumen Z tidak boleh difoto menggunakan gawai pribadi',
      distractors: [
        'Dokumen Z boleh difoto jika telah mendapat izin lisan rekan kerja',
        'Semua dokumen yang tidak boleh difoto adalah dokumen Z',
        'Dokumen Z boleh diunggah ke media sosial pribadi jika akun dikunci privat',
        'Sebagian dokumen rahasia negara boleh difoto tanpa batasan',
      ],
      summary:
        'Universal negatif (Semua A bukan B, x adalah A, maka x bukan B): Dokumen Z mutlak tidak boleh difoto dengan gawai pribadi.',
      perOptionExp: {
        a: 'Benar. Konsekuensi logis langsung dari premis universal negatif.',
        b: 'Salah. Pengecualian izin lisan bertentangan dengan premis 1.',
        c: 'Salah. Kekeliruan membalik himpunan universal.',
        d: 'Salah. Bertentangan langsung dengan larangan kerahasiaan.',
        e: 'Salah. Melanggar premis 1 yang meniadakan seluruh pengecualian ("tidak ada").',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'penalaran-analitis-jadwal-piket',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Empat analis TI (P, Q, R, S) dijadwalkan piket malam dari Senin hingga Kamis (satu orang per hari):\n- P piket pada hari sebelum R piket.\n- Q piket pada hari Kamis.\n- S tidak piket pada hari Senin.\n\nSiapakah yang bertugas piket pada hari Senin?',
      correctAnswer: 'P',
      distractors: ['Q', 'R', 'S', 'Tidak dapat ditentukan'],
      summary:
        'Hari: Sen, Sel, Rab, Kam. Q piket Kamis. P sebelum R (harus 2 hari berurutan: Sen-Sel atau Sel-Rab). S tidak piket Senin. Jika P-R di Sel-Rab, maka Senin harus diisi S (kontradiksi syarat S bukan Senin). Maka P-R harus di Sen-Sel, dan S di Rabu. Jadi, Senin adalah P.',
      perOptionExp: {
        a: 'Q bertugas pada hari Kamis sesuai premis langsung.',
        b: 'Benar. P harus bertugas pada hari Senin agar S tidak bertugas di hari Senin dan P sebelum R.',
        c: 'R bertugas pada hari Selasa.',
        d: 'S bertugas pada hari Rabu.',
        e: 'Jadwal dapat ditentukan secara unik dan pasti.',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'silogisme-disjungtif',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Premis 1: Aplikasi pelayanan publik akan di-hosting di server Pusat Data Nasional (PDN) atau di cloud lokal bersertifikasi BSSN.\nPremis 2: Aplikasi pelayanan publik tidak di-hosting di cloud lokal bersertifikasi BSSN.\n\nKesimpulan yang sah menurut aturan silogisme disjungtif adalah...',
      correctAnswer: 'Aplikasi pelayanan publik di-hosting di server Pusat Data Nasional (PDN)',
      distractors: [
        'Aplikasi pelayanan publik tidak di-hosting di mana pun dan dibatalkan perilisannya',
        'Aplikasi pelayanan publik di-hosting di server asing di luar negeri',
        'Aplikasi pelayanan publik di-hosting di komputer jinjing pengembang',
        'Pusat Data Nasional menolak melayani hosting instansi tersebut',
      ],
      summary:
        'Silogisme Disjungtif (p v q, ~q, maka p): Karena opsi cloud lokal dinegasikan, maka opsi yang tersisa (PDN) wajib bernilai benar.',
      perOptionExp: {
        a: 'Salah. Pilihan disjungsi menjamin minimal salah satu opsi terealisasi.',
        b: 'Salah. Membawa opsi luar yang melanggar premis.',
        c: 'Benar. Mengeliminasi salah satu disjungsi memastikan disjungsi lainnya berlaku (p).',
        d: 'Salah. Komputer pribadi bukan infrastruktur hosting publik resmi.',
        e: 'Salah. Spekulasi penolakan tanpa dasar premis.',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'penalaran-analitis-perbandingan-nilai',
      difficulty: 'sulit',
      keyLetter: 'd',
      stem: 'Hasil simulasi tryout menunjukkan:\n- Nilai TWK Budi lebih tinggi daripada nilai TWK Candra.\n- Nilai TWK Anton lebih rendah daripada nilai TWK Candra.\n- Nilai TWK Dedi lebih tinggi daripada nilai TWK Budi.\n\nSiapakah peserta yang memperoleh nilai TWK tertinggi dan terendah secara berturut-turut?',
      correctAnswer: 'Dedi dan Anton',
      distractors: ['Budi dan Anton', 'Dedi dan Candra', 'Candra dan Anton', 'Budi dan Candra'],
      summary:
        'Urutan pemeringkatan nilai dari tertinggi ke terendah: Dedi > Budi > Candra > Anton. Nilai tertinggi adalah Dedi, dan nilai terendah adalah Anton.',
      perOptionExp: {
        a: 'Budi berada di posisi kedua di bawah Dedi.',
        b: 'Candra berada di posisi ketiga, bukan terendah.',
        c: 'Candra bukan peraih nilai tertinggi.',
        d: 'Benar. Dedi tertinggi dan Anton terendah sesuai urutan D > B > C > A.',
        e: 'Budi bukan peraih nilai tertinggi.',
      },
      anchor: 'Bab_3#3.4',
    },
    {
      subtopic: 'kesalahan-logika-fallacy',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Seorang peserta berargumen: "Program aplikasi sistem kepegawaian ini pasti sangat buruk dan penuh celah keamanan karena programmer yang membuatnya masih berusia muda dan baru lulus kuliah tahun ini."\n\nArgumen di atas mengandung cacat logika (logical fallacy) jenis...',
      correctAnswer:
        'Argumentum ad Hominem (menyerang karakteristik pribadi pembuat, bukan menilai kualitas kode dan arsitektur aplikasinya)',
      distractors: [
        'Strawman Fallacy (memanipulasi argumen lawan menjadi karikatur lemah)',
        'False Dilemma (mempersempit pilihan seolah hanya ada dua kubu ekstrem)',
        'Appeal to Authority (membenarkan argumen hanya karena perkataan tokoh terkenal)',
        'Post Hoc Ergo Propter Hoc (menganggap urutan waktu kejadian sebagai hubungan sebab-akibat)',
      ],
      summary:
        'Ad Hominem adalah sesat pikir yang menyerang pribadi, usia, atau latar belakang individu pembuat, bukan menguji validitas karya atau klaim teknisnya.',
      perOptionExp: {
        a: 'Salah. Strawman menyerang argumen yang didistorsi.',
        b: 'Salah. False dilemma memaksakan dikotomi hitam-putih.',
        c: 'Salah. Appeal to authority mengandalkan ketenaran tokoh.',
        d: 'Salah. Post hoc mengasumsikan korelasi waktu sebagai sebab-akibat.',
        e: 'Benar. Penolakan aplikasi didasarkan semata pada usia/status pembuatnya (ad hominem personal attack).',
      },
      anchor: 'Bab_3#3.4',
    },
  ],
};
