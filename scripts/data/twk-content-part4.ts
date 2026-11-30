/**
 * Data Soal Tambahan TWK - Bagian 4 (Memenuhi Target Tier Full)
 * 8 Soal per Topik x 10 Topik = 80 Soal (ID 018 s.d. 025)
 */

import type { RawQuestionItem } from './twk-content';

export const TWK_PART4_QUESTIONS: Record<string, RawQuestionItem[]> = {
  // 1. Pancasila: Falsafah, Nilai, Pengamalan (ID 018 s.d. 025)
  'twk-01-pancasila': [
    {
      subtopic: 'pengamalan-sila-1-toleransi',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Dalam suatu tim kerja di instansi pemerintah yang memiliki keberagaman agama, bagaimana wujud pengamalan Sila Pertama Pancasila yang paling nyata saat memasuki waktu ibadah rekan kerja?',
      correctAnswer:
        'Memberikan ruang, kesempatan, dan waktu yang memadai bagi rekan kerja untuk melaksanakan ibadah agamanya tanpa dipersulit',
      distractors: [
        'Meminta rekan kerja menunda ibadah hingga seluruh target harian selesai dikerjakan',
        'Memaksakan seluruh anggota tim untuk mengikuti ritual keagamaan mayoritas di kantor',
        'Mengurangi penilaian kinerja pegawai yang izin menunaikan ibadah wajibnya',
        'Mengabaikan keberagaman dan melarang pembicaraan mengenai waktu ibadah',
      ],
      summary:
        'Sila Pertama menuntut sikap saling menghormati dan memberi kebebasan menjalankan ibadah sesuai agama masing-masing.',
      perOptionExp: {
        a: 'Benar. Memberikan kesempatan ibadah menghormati kebebasan beragama sesuai butir Sila Pertama.',
        b: 'Salah. Memaksa menunda ibadah melanggar hak asasi beragama.',
        c: 'Salah. Pemaksaan ritual melanggar prinsip tiada paksaan dalam beragama.',
        d: 'Salah. Mengurangi nilai kinerja karena ibadah adalah diskriminasi.',
        e: 'Salah. Sikap acuh mengabaikan harmoni toleransi.',
      },
      anchor: 'Bab_2#2.1',
    },
    {
      subtopic: 'pengamalan-sila-2-kemanusiaan',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Seorang ASN melihat warga rentan yang sedang antre di loket pelayanan mengalami pingsan karena kelelahan. Sikap yang mencerminkan pengamalan Sila Kedua Pancasila adalah...',
      correctAnswer:
        'Segera menghentikan aktivitas sejenak untuk memberikan pertolongan pertama, memanggil tim medis, dan memastikan warga tersebut ditangani dengan layak',
      distractors: [
        'Melanjutkan pelayanan antrean berikutnya tanpa mempedulikan warga yang pingsan agar waktu tidak terbuang',
        'Meminta warga sekitar yang antre untuk menggotongnya keluar gedung tanpa pendampingan petugas',
        'Memarahi warga tersebut karena tidak sarapan sebelum datang mengantre di kantor dinas',
        'Mengambil foto insiden tersebut untuk diunggah ke status media sosial pribadi',
      ],
      summary:
        'Sila Kedua menekankan pengakuan atas martabat manusia, sikap tolong-menolong, dan empati kemanusiaan yang beradab.',
      perOptionExp: {
        a: 'Salah. Sikap dingin mengabaikan keselamatan jiwa melanggar nilai kemanusiaan.',
        b: 'Benar. Pertolongan cepat berempati merupakan perwujudan konkret Sila Kedua.',
        c: 'Salah. Lepas tanggung jawab kepada sesama warga antrean.',
        d: 'Salah. Memarahi korban menunjukkan ketiadaan adab kemanusiaan.',
        e: 'Salah. Menjadikan musibah sebagai konten media sosial nir-etika.',
      },
      anchor: 'Bab_2#2.1',
    },
    {
      subtopic: 'pengamalan-sila-3-persatuan',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Ketika terjadi perbedaan pendapat kedaerahan di antara pegawai saat penentuan lokasi bakti sosial instansi, tindakan yang paling mencerminkan Sila Ketiga Pancasila adalah...',
      correctAnswer:
        'Mengutamakan kepentingan persatuan dan kemanfaatan sosial bagi masyarakat luas di atas sentimen kedaerahan kelompok tertentu',
      distractors: [
        'Memaksakan bakti sosial dilaksanakan di kampung halaman pimpinan tertinggi instansi',
        'Membatalkan seluruh kegiatan bakti sosial karena tidak ada kesepakatan primordial',
        'Membagi dana kegiatan hanya kepada kelompok pegawai yang satu suku saja',
        'Membuat kubu-kubu kedaerahan di dalam lingkungan kantor dinas',
      ],
      summary:
        'Sila Ketiga menempatkan persatuan, kesatuan, serta kepentingan dan keselamatan bangsa di atas kepentingan pribadi dan golongan.',
      perOptionExp: {
        a: 'Salah. Mengutamakan primordialisme pimpinan melanggar keadilan persatuan.',
        b: 'Salah. Membatalkan kegiatan merugikan masyarakat penerima manfaat.',
        c: 'Benar. Mengutamakan kemanfaatan umum di atas sentimen daerah menegakkan Sila Ketiga.',
        d: 'Salah. Diskriminasi etnis melanggar semangat persatuan Indonesia.',
        e: 'Salah. Membentuk kubu sektarian merusak kohesi sosial ASN.',
      },
      anchor: 'Bab_2#2.1',
    },
    {
      subtopic: 'pengamalan-sila-4-musyawarah',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Dalam rapat penyusunan SOP layanan TI, usulan Anda tidak disetujui dan forum menyepakati usulan rekan lain secara bulat. Sikap yang sesuai dengan pengamalan Sila Keempat Pancasila adalah...',
      correctAnswer:
        'Menerima dan melaksanakan keputusan rapat bersama dengan iktikad baik dan rasa penuh tanggung jawab',
      distractors: [
        'Melakukan boikot dan menolak mengerjakan tugas yang menjadi tanggung jawabnya',
        'Menyebarkan rumor negatif mengenai rekan yang usulannya disetujui di forum rapat',
        'Membuat SOP tandingan secara diam-diam tanpa sepengetahuan atasan',
        'Meminta forum rapat diulang hingga usulan pribadi diterima',
      ],
      summary:
        'Sila Keempat mengamanatkan musyawarah untuk mufakat dan menghormati serta menjunjung tinggi setiap keputusan yang dicapai.',
      perOptionExp: {
        a: 'Salah. Boikot melanggar etika dan kedisiplinan ASN.',
        b: 'Salah. Fitnah merusak iklim kerja organisasi.',
        c: 'Salah. Membuat aturan tandingan melanggar hierarki organisasi.',
        d: 'Benar. Menjalankan hasil musyawarah mufakat secara bertanggung jawab adalah inti Sila Keempat.',
        e: 'Salah. Memaksakan kehendak bertentangan dengan asas demokrasi Pancasila.',
      },
      anchor: 'Bab_2#2.1',
    },
    {
      subtopic: 'pengamalan-sila-5-keadilan-sosial',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Seorang pejabat pengadaan teknologi informasi menolak permintaan kerabat dekatnya yang meminta perlakuan khusus tanpa melalui proses lelang resmi. Tindakan ini mencerminkan pengamalan Sila...',
      correctAnswer: 'Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia)',
      distractors: [
        'Pertama (Ketuhanan Yang Maha Esa)',
        'Kedua (Kemanusiaan yang Adil dan Beradab)',
        'Ketiga (Persatuan Indonesia)',
        'Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan)',
      ],
      summary:
        'Sila Kelima menekankan keadilan, penolakan perlakuan diskriminatif/nepotisme, serta menjaga keseimbangan antara hak dan kewajiban.',
      perOptionExp: {
        a: 'Salah. Sila 1 fokus pada aspek religiusitas dan toleransi.',
        b: 'Salah. Sila 2 fokus pada hak asasi dan empati martabat manusiawi.',
        c: 'Salah. Sila 3 fokus pada integrasi nasional dan cinta tanah air.',
        d: 'Salah. Sila 4 fokus pada permusyawaratan perwakilan dan demokrasi.',
        e: 'Benar. Memberikan kesempatan adil tanpa nepotisme adalah penegakan Sila Kelima.',
      },
      anchor: 'Bab_2#2.1',
    },
    {
      subtopic: 'kedudukan-pancasila-sumber-hukum',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Kedudukan Pancasila sebagai "Sumber dari Segala Sumber Hukum Negara" ditegaskan dalam peraturan perundang-undangan nasional, yaitu...',
      correctAnswer:
        'Pasal 2 Undang-Undang No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan',
      distractors: [
        'Pasal 1 UUD 1945 sebelum amendemen',
        'Ketetapan MPRS No. XXV/MPRS/1966',
        'Instruksi Presiden No. 12 Tahun 1968',
        'Undang-Undang No. 5 Tahun 2014 tentang ASN',
      ],
      summary:
        'UU 12/2011 Pasal 2 secara eksplisit menetapkan Pancasila sebagai sumber dari segala sumber hukum negara Republik Indonesia.',
      perOptionExp: {
        a: 'Benar. Pasal 2 UU 12/2011 mengatur Pancasila sebagai sumber segala sumber hukum negara.',
        b: 'Salah. Pasal 1 UUD 1945 mengatur bentuk negara dan kedaulatan.',
        c: 'Salah. TAP MPRS XXV/1966 mengatur pembubaran PKI.',
        d: 'Salah. Inpres 12/1968 mengatur tata urutan pengucapan Pancasila.',
        e: 'Salah. UU 5/2014 mengatur manajemen ASN.',
      },
      anchor: 'Bab_2#2.1',
    },
    {
      subtopic: 'pancasila-sebagai-pandangan-hidup',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Pancasila berfungsi sebagai petunjuk arah dalam kehidupan sehari-hari masyarakat Indonesia dalam bersikap, bertingkah laku, dan bertutur kata. Dalam konteks ini Pancasila berkedudukan sebagai...',
      correctAnswer: 'Pandangan Hidup Bangsa (Way of Life)',
      distractors: [
        'Dasar Negara (Philosophische Grondslag)',
        'Perjanjian Luhur Bangsa',
        'Ideologi Terbuka',
        'Moral Pembangunan',
      ],
      summary:
        'Pancasila sebagai pandangan hidup bangsa (Weltanschauung/way of life) menjadi pedoman moral dan etika perilaku warga dalam bermasyarakat.',
      perOptionExp: {
        a: 'Salah. Dasar negara berfungsi sebagai landasan yuridis penyelenggaraan tata negara.',
        b: 'Benar. Pandangan hidup bangsa berfungsi sebagai pedoman perilaku harian warga negara.',
        c: 'Salah. Perjanjian luhur merujuk pada konsensus pendiri bangsa pada 18 Agustus 1945.',
        d: 'Salah. Ideologi terbuka merujuk pada sifat fleksibilitas nilai instrumentalnya.',
        e: 'Salah. Moral pembangunan adalah istilah masa Orde Baru.',
      },
      anchor: 'Bab_2#2.1',
    },
    {
      subtopic: 'dimensi-ideologi-pancasila',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Sebagai ideologi terbuka, Pancasila memiliki tiga dimensi utama. Dimensi yang menekankan bahwa nilai-nilai dasar Pancasila bersumber dari nilai-nilai nyata yang hidup dan berkembang dalam masyarakat Indonesia disebut dimensi...',
      correctAnswer: 'Realitas',
      distractors: ['Idealisme', 'Fleksibilitas', 'Normatif', 'Teleologis'],
      summary:
        'Tiga dimensi ideologi terbuka (Koento Wibisono): 1) Dimensi Realitas (nilai berakar dari kenyataan hidup masyarakat), 2) Dimensi Idealisme (memuat harapan dan cita-cita), 3) Dimensi Fleksibilitas/Pengembangan (kemampuan berinteraksi dengan perkembangan zaman).',
      perOptionExp: {
        a: 'Salah. Dimensi Idealisme memuat cita-cita masa depan bangsa.',
        b: 'Salah. Dimensi Fleksibilitas memuat keterbukaan terhadap inovasi zaman.',
        c: 'Benar. Dimensi Realitas mencerminkan nilai yang bersumber dari kultur nyata masyarakat.',
        d: 'Salah. Dimensi normatif bukan istilah dimensi ideologi tiga serangkai.',
        e: 'Salah. Teleologis adalah terminologi filsafat tujuan.',
      },
      anchor: 'Bab_2#2.1',
    },
  ],

  // 2. UUD 1945, Amendemen, & Tata Urutan Peraturan (ID 018 s.d. 025)
  'twk-02-uud-1945-amendemen': [
    {
      subtopic: 'tata-urutan-peraturan-uu-12-2011',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Berdasarkan Pasal 7 ayat (1) UU No. 12 Tahun 2011, hierarki jenis peraturan perundang-undangan di Indonesia yang berada tepat satu tingkat di bawah Undang-Undang / Peraturan Pemerintah Pengganti Undang-Undang (Perppu) adalah...',
      correctAnswer: 'Peraturan Pemerintah (PP)',
      distractors: [
        'Ketetapan MPR (TAP MPR)',
        'Peraturan Presiden (Perpres)',
        'Peraturan Daerah Provinsi (Perda Provinsi)',
        'Peraturan Menteri (Permen)',
      ],
      summary:
        'Hierarki Pasal 7 UU 12/2011: 1) UUD 1945, 2) TAP MPR, 3) UU/Perppu, 4) PP, 5) Perpres, 6) Perda Provinsi, 7) Perda Kab/Kota.',
      perOptionExp: {
        a: 'Benar. PP berada tepat di bawah UU/Perppu.',
        b: 'Salah. TAP MPR berada di atas UU/Perppu.',
        c: 'Salah. Perpres berada di bawah PP.',
        d: 'Salah. Perda Provinsi berada di bawah Perpres.',
        e: 'Salah. Permen diatur di Pasal 8, bukan hierarki utama Pasal 7.',
      },
      anchor: 'Bab_2#2.2',
    },
    {
      subtopic: 'amendemen-uud-periode-tahapan',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Amendemen UUD 1945 berlangsung sebanyak empat kali dalam Sidang MPR. Pada amendemen ke berapakah pasal mengenai Dewan Perwakilan Daerah (DPD) dan Mahkamah Konstitusi (MK) pertama kali disahkan ke dalam naskah konstitusi?',
      correctAnswer: 'Amendemen Ketiga (Tahun 2001)',
      distractors: [
        'Amendemen Pertama (Tahun 1999)',
        'Amendemen Kedua (Tahun 2000)',
        'Amendemen Keempat (Tahun 2002)',
        'Dekret Presiden 5 Juli 1959',
      ],
      summary:
        'Amendemen Ketiga (2001) mengesahkan pembentukan DPD (Pasal 22C-22D), Mahkamah Konstitusi (Pasal 24C), dan Komisi Yudisial (Pasal 24B).',
      perOptionExp: {
        a: 'Salah. Amendemen I (1999) membatasi masa jabatan presiden dan wewenang legislasi DPR.',
        b: 'Benar. Amendemen III (2001) melahirkan lembaga MK, KY, dan DPD.',
        c: 'Salah. Amendemen II (2000) fokus pada HAM, Pemda, DPR, dan lambang negara.',
        d: 'Salah. Amendemen IV (2002) fokus pada penghapusan DPA, pendidikan, dan perekonomian.',
        e: 'Salah. Dekret 1959 memberlakukan kembali UUD 1945 awal.',
      },
      anchor: 'Bab_2#2.2',
    },
    {
      subtopic: 'pasal-keuangan-negara',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Berdasarkan Pasal 23 ayat (1) UUD 1945 hasil amendemen, Anggaran Pendapatan dan Belanja Negara (APBN) sebagai wujud dari pengelolaan keuangan negara ditetapkan setiap tahun dengan...',
      correctAnswer: 'Undang-Undang',
      distractors: [
        'Peraturan Pemerintah',
        'Peraturan Presiden',
        'Ketetapan MPR',
        'Keputusan Bersama Menteri Keuangan dan PPN',
      ],
      summary:
        'Pasal 23 ayat (1) UUD 1945 menyatakan: "Anggaran pendapatan dan belanja negara sebagai wujud dari pengelolaan keuangan negara ditetapkan setiap tahun dengan undang-undang dan dilaksanakan secara terbuka dan bertanggung jawab untuk sebesar-besar kemakmuran rakyat."',
      perOptionExp: {
        a: 'Salah. APBN tidak ditetapkan dengan PP.',
        b: 'Salah. Perpres bukan bentuk hukum penetapan APBN tahunan.',
        c: 'Benar. Pasal 23 ayat (1) mewajibkan APBN ditetapkan dengan Undang-Undang.',
        d: 'Salah. TAP MPR tidak lagi menetapkan APBN pasca-amendemen.',
        e: 'Salah. Keputusan menteri adalah regulasi internal teknis.',
      },
      anchor: 'Bab_2#2.2',
    },
    {
      subtopic: 'kesepakatan-dasar-amendemen',
      difficulty: 'sulit',
      keyLetter: 'd',
      stem: 'Dalam melakukan perubahan (amendemen) UUD 1945, Panitia Ad Hoc MPR menyepakati lima kesepakatan dasar. Manakah yang BUKAN merupakan kesepakatan dasar amendemen UUD 1945?',
      correctAnswer:
        'Mengubah bentuk Negara Kesatuan Republik Indonesia menjadi Negara Federasi Serikat',
      distractors: [
        'Tidak mengubah Pembukaan UUD 1945',
        'Tetap mempertahankan Negara Kesatuan Republik Indonesia (NKRI)',
        'Mempertegas sistem pemerintahan presidensial',
        'Memasukkan hal-hal normatif yang ada dalam Penjelasan ke dalam pasal-pasal',
      ],
      summary:
        'Lima kesepakatan dasar amendemen: 1) Tidak mengubah Pembukaan UUD 1945, 2) Mempertahankan NKRI, 3) Mempertegas sistem presidensial, 4) Meniadakan Penjelasan dan memindahkan hal normatif ke pasal, 5) Perubahan secara adendum.',
      perOptionExp: {
        a: 'Salah. Tidak mengubah Pembukaan adalah kesepakatan sah.',
        b: 'Salah. Mempertahankan NKRI adalah komitmen mutlak.',
        c: 'Salah. Mempertegas presidensial adalah butir ke-3 kesepakatan dasar.',
        d: 'Benar. Mengubah NKRI menjadi federasi bertentangan secara mutlak dengan kesepakatan dasar.',
        e: 'Salah. Memindahkan penjelasan normatif adalah butir ke-4.',
      },
      anchor: 'Bab_2#2.2',
    },
    {
      subtopic: 'hak-asasi-manusia-pasal-28',
      difficulty: 'mudah',
      keyLetter: 'e',
      stem: 'Hak setiap orang untuk berkomunikasi dan memperoleh informasi untuk mengembangkan pribadi dan lingkungan sosialnya, serta hak untuk mencari, memperoleh, memiliki, menyimpan, mengolah, dan menyampaikan informasi diatur dalam UUD 1945 Pasal...',
      correctAnswer: 'Pasal 28F',
      distractors: ['Pasal 28A', 'Pasal 28B', 'Pasal 28C', 'Pasal 28D'],
      summary:
        'Pasal 28F UUD 1945 mengatur hak atas kebebasan informasi dan komunikasi, yang menjadi fondasi hukum keterbukaan informasi publik dan teknologi informatika.',
      perOptionExp: {
        a: 'Salah. Pasal 28A mengatur hak untuk hidup dan mempertahankan kehidupan.',
        b: 'Salah. Pasal 28B mengatur hak membentuk keluarga dan hak kelangsungan anak.',
        c: 'Salah. Pasal 28C mengatur hak mengembangkan diri dan pendidikan.',
        d: 'Salah. Pasal 28D mengatur hak atas kepastian hukum yang adil.',
        e: 'Benar. Pasal 28F mengatur hak berkomunikasi dan memperoleh informasi.',
      },
      anchor: 'Bab_2#2.2',
    },
    {
      subtopic: 'pasal-pendidikan-anggaran',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Berdasarkan Pasal 31 ayat (4) UUD 1945 hasil amendemen keempat, negara memprioritaskan anggaran pendidikan sekurang-kurangnya berapa persen dari APBN dan APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional?',
      correctAnswer: '20 persen',
      distractors: ['10 persen', '15 persen', '25 persen', '30 persen'],
      summary:
        'Pasal 31 ayat (4) UUD 1945 menetapkan alokasi anggaran pendidikan sekurang-kurangnya 20% dari APBN serta APBD.',
      perOptionExp: {
        a: 'Benar. Alokasi wajib (mandatory spending) pendidikan adalah minimal 20%.',
        b: 'Salah. 10% sebelumnya merupakan mandatory spending kesehatan.',
        c: 'Salah. 15% bukan angka konstitusional pasal pendidikan.',
        d: 'Salah. 25% melebihi batas minimal undang-undang dasar.',
        e: 'Salah. 30% bukan angka mandat konstitusi.',
      },
      anchor: 'Bab_2#2.2',
    },
    {
      subtopic: 'perubahan-uud-pasal-37',
      difficulty: 'sulit',
      keyLetter: 'b',
      stem: 'Sesuai dengan ketentuan Pasal 37 ayat (5) UUD 1945 hasil amendemen, pasal manakah dalam konstitusi yang ditegaskan secara absolut KHUSUS TIDAK DAPAT DILAKUKAN PERUBAHAN sama sekali?',
      correctAnswer: 'Bentuk Negara Kesatuan Republik Indonesia',
      distractors: [
        'Masa jabatan Presiden dan Wakil Presiden',
        'Jumlah kementerian negara',
        'Mata uang rupiah sebagai lambang moneter',
        'Wewenang Dewan Perwakilan Rakyat',
      ],
      summary:
        'Pasal 37 ayat (5) menyatakan tegas: "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan."',
      perOptionExp: {
        a: 'Salah. Masa jabatan presiden dapat diubah melalui prosedur amendemen standar.',
        b: 'Benar. Pasal 37 ayat (5) melarang pengubahan bentuk NKRI secara absolut.',
        c: 'Salah. Kementerian negara diatur lebih lanjut dengan UU.',
        d: 'Salah. Mata uang dan lambang negara dapat disesuaikan UU.',
        e: 'Salah. Wewenang DPR dapat diamendemen.',
      },
      anchor: 'Bab_2#2.2',
    },
    {
      subtopic: 'pemberhentian-presiden-impeachment',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Dalam mekanisme pemakzulan (impeachment) Presiden/Wakil Presiden menurut Pasal 7B UUD 1945, lembaga peradilan manakah yang berwenang memeriksa, mengadili, dan memutus pendapat DPR mengenai dugaan pelanggaran hukum oleh Presiden?',
      correctAnswer: 'Mahkamah Konstitusi',
      distractors: [
        'Mahkamah Agung',
        'Komisi Yudisial',
        'Pengadilan Tinggi Tata Usaha Negara',
        'Kejaksaan Agung',
      ],
      summary:
        'Pasal 7B ayat (1) UUD 1945 menetapkan Mahkamah Konstitusi wajib memeriksa, mengadili, dan memutus dengan seadil-adilnya pendapat DPR mengenai dugaan pelanggaran Presiden.',
      perOptionExp: {
        a: 'Salah. MA mengadili perkara kasasi dan uji materiil di bawah undang-undang.',
        b: 'Salah. KY mengawasi perilaku etika hakim.',
        c: 'Benar. MK memiliki wewenang konstitusional mengadili pendapat DPR terkait pemakzulan.',
        d: 'Salah. PTUN mengadili sengketa tata usaha negara.',
        e: 'Salah. Kejaksaan adalah lembaga penuntutan pidana.',
      },
      anchor: 'Bab_2#2.2',
    },
  ],

  // 3. Lembaga Negara & Sistem Pemerintahan (ID 018 s.d. 025)
  'twk-03-lembaga-negara': [
    {
      subtopic: 'wewenang-mahkamah-konstitusi',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Berdasarkan Pasal 24C ayat (1) UUD 1945, manakah di bawah ini yang BUKAN merupakan wewenang Mahkamah Konstitusi (MK)?',
      correctAnswer:
        'Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang',
      distractors: [
        'Menguji undang-undang terhadap Undang-Undang Dasar',
        'Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD',
        'Memutus pembubaran partai politik',
        'Memutus perselisihan tentang hasil pemilihan umum',
      ],
      summary:
        'Menguji peraturan di bawah UU terhadap UU adalah wewenang Mahkamah Agung (Pasal 24A). Empat wewenang MK (Pasal 24C) adalah uji UU thd UUD, sengketa kewenangan lembaga negara, pembubaran parpol, dan perselisihan hasil pemilu.',
      perOptionExp: {
        a: 'Benar. Pengujian peraturan di bawah UU terhadap UU adalah ranah Mahkamah Agung (MA).',
        b: 'Salah. Uji UU terhadap UUD adalah wewenang MK.',
        c: 'Salah. Sengketa kewenangan lembaga negara adalah wewenang MK.',
        d: 'Salah. Pembubaran partai politik adalah wewenang MK.',
        e: 'Salah. Perselisihan hasil pemilu adalah wewenang MK.',
      },
      anchor: 'Bab_2#2.3',
    },
    {
      subtopic: 'fungsi-dewan-perwakilan-daerah',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Sesuai dengan ketentuan Pasal 22D UUD 1945, bidang legislasi yang menjadi kewenangan Dewan Perwakilan Daerah (DPD) untuk ikut membahas rancangan undang-undang adalah hal-hal yang berkaitan dengan...',
      correctAnswer:
        'Otonomi daerah, hubungan pusat dan daerah, pembentukan dan pemekaran serta penggabungan daerah, dan pengelolaan sumber daya alam',
      distractors: [
        'Hubungan luar negeri, pertahanan negara, dan pengesahan perjanjian internasional militer',
        'Pengangkatan duta besar, konsul, dan pemberian grasi serta rehabilitasi',
        'Pengangkatan hakim agung dan penetapan ketua Mahkamah Konstitusi',
        'Penyusunan kurikulum pendidikan nasional dan penetapan upah minimum regional',
      ],
      summary:
        'Pasal 22D UUD 1945 membatasi kewenangan legislasi DPD pada isu kedaerahan: otonomi, pemekaran, perimbangan keuangan pusat-daerah, dan sumber daya ekonomi daerah.',
      perOptionExp: {
        a: 'Salah. Hubungan luar negeri dan pertahanan adalah urusan mutlak pemerintah pusat dan DPR.',
        b: 'Benar. DPD berwenang pada isu otonomi daerah dan perimbangan pusat-daerah sesuai Pasal 22D.',
        c: 'Salah. Duta besar dan grasi adalah prerogatif Presiden dengan pertimbangan DPR/MA.',
        d: 'Salah. Hakim agung disetujui oleh DPR atas usulan KY.',
        e: 'Salah. Upah minimum bukan mandat konstitusional DPD.',
      },
      anchor: 'Bab_2#2.3',
    },
    {
      subtopic: 'wewenang-badan-pemeriksa-keuangan',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Badan Pemeriksa Keuangan (BPK) merupakan lembaga negara yang bebas dan mandiri. Hasil pemeriksaan keuangan negara yang dilakukan oleh BPK diserahkan kepada...',
      correctAnswer: 'DPR, DPD, dan DPRD sesuai dengan kewenangannya',
      distractors: [
        'Presiden dan Wakil Presiden untuk disahkan menjadi peraturan',
        'Kepolisian dan Kejaksaan Agung secara langsung untuk ditahan',
        'Kementerian Keuangan untuk dilakukan audit ulang',
        'Lembaga swadaya masyarakat pemerhati anti korupsi',
      ],
      summary:
        'Pasal 23E ayat (2) UUD 1945 menyatakan hasil pemeriksaan BPK diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya untuk ditindaklanjuti.',
      perOptionExp: {
        a: 'Salah. BPK tidak menyerahkan hasil pemeriksaan utama kepada Presiden untuk disahkan.',
        b: 'Salah. Penyerahan ke APH dilakukan jika ditemukan unsur pidana investigatif, bukan laporan umum tahunan.',
        c: 'Benar. Pasal 23E ayat (2) mewajibkan penyerahan kepada DPR, DPD, dan DPRD.',
        d: 'Salah. Kemenkeu adalah auditee (objek yang diperiksa), bukan penerima laporan pengawasan legislatif.',
        e: 'Salah. LSM dapat mengakses informasi publik setelah laporan resmi diserahkan ke parlemen.',
      },
      anchor: 'Bab_2#2.3',
    },
    {
      subtopic: 'tugas-komisi-yudisial',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Berdasarkan Pasal 24B ayat (1) UUD 1945, wewenang utama Komisi Yudisial (KY) adalah mengusulkan pengangkatan...',
      correctAnswer:
        'Hakim Agung dan menjaga serta menegakkan kehormatan, keluhuran martabat, serta perilaku hakim',
      distractors: [
        'Hakim Konstitusi dan menetapkan vonis hukuman mati perkara korupsi',
        'Jaksa Agung dan memimpin penyidikan tindak pidana khusus',
        'Kapolri dan mengoordinasikan operasi keamanan dalam negeri',
        'Menteri Hukum dan HAM serta memantau lapas terpadu',
      ],
      summary:
        'Pasal 24B ayat (1) UUD 1945 menetapkan Komisi Yudisial berwenang mengusulkan pengangkatan hakim agung serta menjaga keluhuran martabat hakim.',
      perOptionExp: {
        a: 'Salah. Hakim Konstitusi diusulkan masing-masing 3 orang oleh MA, DPR, dan Presiden.',
        b: 'Salah. Jaksa Agung diangkat oleh Presiden.',
        c: 'Salah. Kapolri diangkat oleh Presiden dengan persetujuan DPR.',
        d: 'Benar. KY berwenang mengusulkan Hakim Agung dan menjaga kode etik perilaku hakim.',
        e: 'Salah. Menkumham adalah anggota kabinet menteri pembantu Presiden.',
      },
      anchor: 'Bab_2#2.3',
    },
    {
      subtopic: 'sistem-presidensiil-indonesia',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Salah satu ciri utama sistem pemerintahan presidensial yang dianut oleh Republik Indonesia pasca-amendemen UUD 1945 adalah...',
      correctAnswer:
        'Presiden berkedudukan sebagai kepala negara sekaligus kepala pemerintahan, dan menteri-menteri bertanggung jawab langsung kepada Presiden bukan kepada parlemen',
      distractors: [
        'Presiden dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat setiap saat',
        'Perdana Menteri memimpin jalannya kabinet dan dapat dijatuhkan oleh mosi tidak percaya parlemen',
        'Masa jabatan Presiden tidak terbatas selama didukung oleh koalisi mayoritas legislatif',
        'Menteri kabinet diangkat dan diberhentikan oleh Ketua Mahkamah Agung',
      ],
      summary:
        'Sistem presidensial memadukan kepala negara dan kepala pemerintahan pada Presiden, menteri diangkat dan bertanggung jawab kepada Presiden (Pasal 17), serta Presiden tidak dapat membubarkan DPR (Pasal 7C).',
      perOptionExp: {
        a: 'Salah. Pasal 7C menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.',
        b: 'Salah. Sistem parlementer yang menggunakan perdana menteri dan mosi tidak percaya.',
        c: 'Salah. Pasal 7 membatasi masa jabatan presiden maksimal dua periode berturut-turut.',
        d: 'Salah. Menteri diangkat dan diberhentikan oleh Presiden.',
        e: 'Benar. Ciri presidensial murni: menteri bertanggung jawab kepada Presiden selaku kepala eksekutif.',
      },
      anchor: 'Bab_2#2.3',
    },
    {
      subtopic: 'kewenangan-prerogatif-presiden',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Dalam memberikan amnesti dan abolisi, Presiden Republik Indonesia wajib memperhatikan pertimbangan dari lembaga negara...',
      correctAnswer: 'Dewan Perwakilan Rakyat (DPR)',
      distractors: [
        'Mahkamah Agung (MA)',
        'Mahkamah Konstitusi (MK)',
        'Komisi Yudisial (KY)',
        'Kejaksaan Agung',
      ],
      summary:
        'Pasal 14 ayat (1) UUD 1945: Grasi dan rehabilitasi memerlukan pertimbangan MA. Pasal 14 ayat (2): Amnesti dan abolisi memerlukan pertimbangan DPR.',
      perOptionExp: {
        a: 'Benar. Pasal 14 ayat (2) menyatakan Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan DPR.',
        b: 'Salah. MA memberikan pertimbangan untuk Grasi dan Rehabilitasi (Pasal 14 ayat 1).',
        c: 'Salah. MK tidak memberikan pertimbangan amnesti.',
        d: 'Salah. KY bertugas pada seleksi hakim agung dan kode etik.',
        e: 'Salah. Kejaksaan bukan lembaga pemberi pertimbangan konstitusional Pasal 14.',
      },
      anchor: 'Bab_2#2.3',
    },
    {
      subtopic: 'tiga-fungsi-dpr',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Berdasarkan Pasal 20A ayat (1) UUD 1945, Dewan Perwakilan Rakyat memiliki tiga fungsi utama, yaitu fungsi...',
      correctAnswer: 'Legislasi, anggaran, dan pengawasan',
      distractors: [
        'Yudikatif, eksekutif, dan legislatif',
        'Penyidikan, penuntutan, dan peradilan',
        'Perencanaan, pelaksanaan, dan pelaporan',
        'Regulasi, sertifikasi, dan standardisasi',
      ],
      summary:
        'Tiga fungsi konstitusional DPR (Pasal 20A ayat 1): fungsi legislasi (membentuk UU), fungsi anggaran (membahas APBN), dan fungsi pengawasan (mengawasi eksekutif).',
      perOptionExp: {
        a: 'Salah. Ini adalah pemisahan trias politica cabang kekuasaan negara.',
        b: 'Benar. Tiga fungsi DPR adalah legislasi, anggaran, dan pengawasan.',
        c: 'Salah. Ini tahapan penegakan hukum pidana.',
        d: 'Salah. Ini siklus manajemen proyek operasional.',
        e: 'Salah. Ini fungsi teknis kelembagaan standardisasi.',
      },
      anchor: 'Bab_2#2.3',
    },
    {
      subtopic: 'hak-angket-dpr',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang dan/atau kebijakan pemerintah yang berkaitan dengan hal penting, strategis, dan berdampak luas yang diduga bertentangan dengan peraturan perundang-undangan disebut hak...',
      correctAnswer: 'Angket',
      distractors: ['Interpelasi', 'Menyatakan pendapat', 'Imunitas', 'Protokoler'],
      summary:
        'Hak DPR: 1) Hak Interpelasi (meminta keterangan), 2) Hak Angket (penyelidikan pelaksanaan UU/kebijakan), 3) Hak Menyatakan Pendapat.',
      perOptionExp: {
        a: 'Salah. Interpelasi adalah hak meminta keterangan kepada pemerintah.',
        b: 'Salah. Menyatakan pendapat adalah hak lanjutan atas kebijakan atau dugaan pelanggaran.',
        c: 'Benar. Hak penyelidikan resmi DPR adalah hak angket.',
        d: 'Salah. Hak imunitas adalah kekebalan hukum atas pernyataan dalam rapat dinas.',
        e: 'Salah. Hak protokoler berkaitan dengan tata tempat dan penghormatan kedinasan.',
      },
      anchor: 'Bab_2#2.3',
    },
  ],

  // 4. NKRI: Wilayah, Desentralisasi, Otonomi Daerah (ID 018 s.d. 025)
  'twk-04-nkri': [
    {
      subtopic: 'asas-penyelenggaraan-pemerintahan-daerah',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Penyerahan urusan pemerintahan oleh pemerintah pusat kepada daerah otonom berdasarkan asas otonomi daerah disebut asas...',
      correctAnswer: 'Desentralisasi',
      distractors: ['Dekonsentrasi', 'Tugas Pembantuan', 'Sentralisasi', 'Akreditasi'],
      summary:
        'Desentralisasi adalah penyerahan wewenang pemerintahan oleh Pemerintah Pusat kepada daerah otonom untuk mengatur dan mengurus urusan pemerintahan.',
      perOptionExp: {
        a: 'Benar. Desentralisasi adalah penyerahan urusan ke daerah otonom.',
        b: 'Salah. Dekonsentrasi adalah pelimpahan wewenang kepada gubernur sebagai wakil pemerintah pusat di wilayah wilayah.',
        c: 'Salah. Tugas pembantuan (medebewind) adalah penugasan urusan tertentu.',
        d: 'Salah. Sentralisasi memusatkan seluruh kewenangan di pusat.',
        e: 'Salah. Akreditasi adalah pengakuan kelayakan formal.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'dekonsentrasi-wilayah',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Pelimpahan sebagian urusan pemerintahan yang menjadi kewenangan pemerintah pusat kepada gubernur sebagai wakil pemerintah pusat di wilayah provinsi dinamakan asas...',
      correctAnswer: 'Dekonsentrasi',
      distractors: ['Desentralisasi', 'Tugas Pembantuan', 'Deregulasi', 'Privatisasi'],
      summary:
        'Dekonsentrasi adalah pelimpahan wewenang dari pusat kepada pejabat/instansi vertikal atau gubernur selaku wakil pemerintah pusat di daerah.',
      perOptionExp: {
        a: 'Salah. Desentralisasi melimpahkan urusan ke daerah otonom mandiri.',
        b: 'Benar. Dekonsentrasi adalah pelimpahan ke wakil pemerintah pusat (Gubernur).',
        c: 'Salah. Tugas pembantuan menugaskan pelaksanaan proyek/kegiatan tertentu.',
        d: 'Salah. Deregulasi adalah penyederhanaan aturan birokrasi.',
        e: 'Salah. Privatisasi adalah pelepasan aset ke sektor swasta.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'enam-urusan-pemerintahan-absolut',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, manakah bidang urusan di bawah ini yang merupakan Urusan Pemerintahan Absolut yang sepenuhnya tetap menjadi kewenangan Pemerintah Pusat dan TIDAK diserahkan ke daerah?',
      correctAnswer:
        'Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama',
      distractors: [
        'Pendidikan, kesehatan, pekerjaan umum, perumahan rakyat, dan ketenteraman umum',
        'Pariwisata, pertanian, kelautan dan perikanan, perdagangan, dan perindustrian',
        'Pengelolaan sampah, tata ruang kota, dan perpustakaan daerah',
        'Penetapan trayek angkutan kota dan retribusi pasar tradisional',
      ],
      summary:
        'Pasal 10 UU 23/2014 menetapkan 6 urusan pemerintahan absolut: politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, dan agama.',
      perOptionExp: {
        a: 'Salah. Ini adalah urusan wajib pelayanan dasar pemerintah daerah.',
        b: 'Salah. Ini adalah urusan pemerintahan pilihan yang dapat dikelola daerah.',
        c: 'Benar. Enam urusan absolut: hankam, polugri, yustisi, moneter/fiskal, dan agama.',
        d: 'Salah. Ini urusan konkuren wajib non-pelayanan dasar daerah.',
        e: 'Salah. Retribusi pasar adalah urusan otonom kabupaten/kota.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'deklarasi-djuanda-wilayah-laut',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Deklarasi Djuanda yang dicetuskan pada tanggal 13 Desember 1957 memiliki arti yang sangat monumental bagi kedaulatan wilayah NKRI karena...',
      correctAnswer:
        'Menyatakan bahwa laut di antara dan di dalam kepulauan Indonesia adalah satu kesatuan utuh wilayah kedaulatan NKRI, bukan laut bebas internasional',
      distractors: [
        'Menyerahkan pengelolaan selat-selat strategis kepada pengawasan bersama PBB',
        'Membagi wilayah perairan Indonesia menjadi wilayah persemakmuran dagang',
        'Menetapkan mata uang tunggal rupiah untuk transaksi pelayaran internasional',
        'Membubarkan armada angkatan laut Belanda di Papua Barat secara sepihak',
      ],
      summary:
        'Deklarasi Djuanda mengubah konsep batas laut warisan kolonial (3 mil dari garis pantai) menjadi konsep negara kepulauan (archipelagic state) yang menyatukan daratan dan perairan kepulauan nusantara.',
      perOptionExp: {
        a: 'Salah. Indonesia justru menegakkan kedaulatan mandiri atas perairan kepulauan.',
        b: 'Salah. Deklarasi Djuanda menolak fragmentasi laut Indonesia.',
        c: 'Salah. Deklarasi fokus pada kedaulatan batas teritorial maritim.',
        d: 'Benar. Deklarasi Djuanda menyatukan seluruh perairan antarpulau ke dalam kedaulatan NKRI (Negara Kepulauan).',
        e: 'Salah. Peristiwa Trikora terjadi pada tahun 1961-1962.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'zona-ekonomi-eksklusif-zee',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Berdasarkan Konvensi Hukum Laut Internasional (UNCLOS 1982) yang diratifikasi Indonesia, lebar Zona Ekonomi Eksklusif (ZEE) yang memberikan hak berdaulat untuk mengeksplorasi dan mengeksploitasi sumber daya alam laut adalah sejauh...',
      correctAnswer: '200 mil laut diukur dari garis pangkal laut teritorial',
      distractors: [
        '3 mil laut diukur dari pasang surut air laut terendah',
        '12 mil laut diukur dari garis pantai pulau terluar',
        '24 mil laut diukur dari garis batas laut wilayah',
        '350 mil laut diukur dari palung laut terdalam',
      ],
      summary:
        'UNCLOS 1982: Laut Teritorial = 12 mil laut, Zona Tambahan = 24 mil laut, Zona Ekonomi Eksklusif (ZEE) = 200 mil laut dari garis pangkal.',
      perOptionExp: {
        a: 'Salah. 3 mil laut adalah batas teritorial lama ordonansi kolonial Belanda 1939.',
        b: 'Salah. 12 mil laut adalah batas Laut Teritorial Indonesia.',
        c: 'Salah. 24 mil laut adalah Zona Tambahan (Contiguous Zone).',
        d: 'Salah. 350 mil laut adalah batas maksimal landas kontinen luar pada kondisi geologis tertentu.',
        e: 'Benar. Lebar Zona Ekonomi Eksklusif (ZEE) adalah 200 mil laut.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'daerah-khusus-dan-istimewa',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Pasal 18B ayat (1) UUD 1945 menyatakan bahwa negara mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa. Contoh daerah di Indonesia yang memiliki otonomi khusus dengan regulasi kekhususan tersendiri adalah...',
      correctAnswer: 'Provinsi Papua dan Daerah Istimewa Yogyakarta',
      distractors: [
        'Provinsi Jawa Barat dan Provinsi Bali',
        'Provinsi Sumatera Barat dan Provinsi Riau',
        'Provinsi Jawa Timur dan Provinsi Kalimantan Barat',
        'Provinsi Sulawesi Selatan dan Provinsi Maluku',
      ],
      summary:
        'Daerah berstatus istimewa/khusus dengan UU tersendiri: DIY (UU 13/2012), Aceh (UU 11/2006), DKI Jakarta (UU 2/2024), dan Papua (UU 2/2021).',
      perOptionExp: {
        a: 'Benar. Papua memiliki Otonomi Khusus (Otsus) dan DIY memiliki status Keistimewaan.',
        b: 'Salah. Jawa Barat dan Bali berstatus daerah otonom provinsi reguler.',
        c: 'Salah. Sumatera Barat dan Riau berstatus provinsi reguler.',
        d: 'Salah. Jawa Timur dan Kalbar berstatus provinsi reguler.',
        e: 'Salah. Sulsel dan Maluku berstatus provinsi reguler.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'perimbangan-keuangan-daerah',
      difficulty: 'sulit',
      keyLetter: 'b',
      stem: 'Dana yang dialokasikan dalam APBN kepada daerah dengan tujuan untuk membantu mendanai kegiatan khusus yang merupakan urusan daerah dan sesuai dengan prioritas nasional dinamakan...',
      correctAnswer: 'Dana Alokasi Khusus (DAK)',
      distractors: [
        'Dana Alokasi Umum (DAU)',
        'Dana Bagi Hasil (DBH)',
        'Dana Penyesuaian Moneter',
        'Dana Hibah Darurat PBB',
      ],
      summary:
        'Hubungan keuangan pusat-daerah: DAU untuk pemerataan kemampuan keuangan umum, DBH dari bagi hasil pajak/SDA, dan DAK untuk mendanai kegiatan fisik/nonfisik khusus prioritas nasional.',
      perOptionExp: {
        a: 'Salah. DAU bersifat block grant untuk pemerataan belanja umum daerah tanpa keterikatan proyek tertentu.',
        b: 'Benar. DAK dialokasikan untuk mendanai program khusus prioritas nasional.',
        c: 'Salah. DBH bersumber dari bagi hasil pendapatan pajak dan sumber daya alam.',
        d: 'Salah. Bukan jenis dana transfer ke daerah dalam UU HKPD.',
        e: 'Salah. Bantuan internasional bukan pos transfer ke daerah APBN.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'tujuan-nkri-pembukaan-uud',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Empat tujuan nasional Negara Kesatuan Republik Indonesia tercantum secara tegas dalam naskah Pembukaan UUD 1945 alinea ke-...',
      correctAnswer: 'Keempat',
      distractors: ['Pertama', 'Kedua', 'Ketiga', 'Kelima'],
      summary:
        'Pembukaan alinea IV: melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia.',
      perOptionExp: {
        a: 'Salah. Alinea I memuat hak kemerdekaan dan anti-penjajahan.',
        b: 'Salah. Alinea II memuat perjuangan kemerdekaan menuju negara merdeka, bersatu, berdaulat, adil, makmur.',
        c: 'Salah. Alinea III memuat pernyataan kemerdekaan atas berkat rahmat Allah.',
        d: 'Benar. Alinea IV memuat empat tujuan nasional, dasar negara Pancasila, dan pembentukan UUD.',
        e: 'Salah. Pembukaan UUD 1945 hanya terdiri dari empat alinea.',
      },
      anchor: 'Bab_2#2.4',
    },
  ],

  // 5. Bhinneka Tunggal Ika & Lambang Negara (ID 018 s.d. 025)
  'twk-05-bhinneka-simbol-konsensus': [
    {
      subtopic: 'asal-usul-semboyan-bhinneka',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Semboyan "Bhinneka Tunggal Ika" pertama kali dipopulerkan dari karya sastra Jawa Kuno, yaitu Kakawin Sutasoma yang dikarang oleh pujangga termasyhur Kerajaan Majapahit bernama...',
      correctAnswer: 'Mpu Tantular',
      distractors: ['Mpu Prapanca', 'Mpu Sedah', 'Mpu Panuluh', 'Mpu Gandring'],
      summary:
        'Kutipan "Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa" terdapat pada Pupuh 139 bait 5 Kakawin Sutasoma karangan Mpu Tantular pada masa pemerintahan Raja Hayam Wuruk.',
      perOptionExp: {
        a: 'Benar. Mpu Tantular mengarang Kakawin Sutasoma yang memuat semboyan Bhinneka Tunggal Ika.',
        b: 'Salah. Mpu Prapanca mengarang Kitab Negarakertagama.',
        c: 'Salah. Mpu Sedah mengarang Kitab Bharatayuddha bersama Mpu Panuluh.',
        d: 'Salah. Mpu Panuluh melanjutkan penulisan Bharatayuddha.',
        e: 'Salah. Mpu Gandring adalah pembuat keris legenda Ken Arok.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'pengaturan-lambang-negara-uu-24-2009',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Pengaturan mengenai Bendera, Bahasa, dan Lambang Negara serta Lagu Kebangsaan Republik Indonesia diatur secara komprehensif dalam...',
      correctAnswer: 'Undang-Undang No. 24 Tahun 2009',
      distractors: [
        'Undang-Undang No. 12 Tahun 2011',
        'Undang-Undang No. 5 Tahun 2014',
        'Undang-Undang No. 23 Tahun 2014',
        'Undang-Undang No. 30 Tahun 2014',
      ],
      summary:
        'UU No. 24 Tahun 2009 mengatur Bendera Sang Merah Putih, Bahasa Indonesia, Lambang Garuda Pancasila, dan Lagu Kebangsaan Indonesia Raya.',
      perOptionExp: {
        a: 'Salah. UU 12/2011 mengatur pembentukan peraturan perundang-undangan.',
        b: 'Benar. UU 24/2009 adalah undang-undang khusus lambang dan identitas kehormatan negara.',
        c: 'Salah. UU 5/2014 mengatur Aparatur Sipil Negara.',
        d: 'Salah. UU 23/2014 mengatur Pemerintahan Daerah.',
        e: 'Salah. UU 30/2014 mengatur Administrasi Pemerintahan.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'makna-jumlah-bulu-garuda',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Jumlah helai bulu pada ekor Lambang Negara Garuda Pancasila melambangkan...',
      correctAnswer: 'Bulan kemerdekaan Republik Indonesia (Agustus / bulan ke-8)',
      distractors: [
        'Tanggal kemerdekaan Republik Indonesia (tanggal 17)',
        'Dua angka terakhir tahun kemerdekaan Republik Indonesia (tahun 45)',
        'Jumlah sila dalam dasar negara Pancasila (5)',
        'Jumlah provinsi awal pada saat proklamasi kemerdekaan',
      ],
      summary:
        'Konfigurasi helai bulu Garuda: 17 helai pada masing-masing sayap, 8 helai pada ekor, 19 helai di bawah perisai/pangkal ekor, dan 45 helai pada leher, melambangkan 17-8-1945.',
      perOptionExp: {
        a: 'Salah. 17 helai bulu sayap melambangkan tanggal 17.',
        b: 'Salah. 45 helai bulu leher melambangkan tahun 1945.',
        c: 'Benar. 8 helai bulu ekor melambangkan bulan Agustus (bulan ke-8).',
        d: 'Salah. Sila Pancasila berjumlah lima.',
        e: 'Salah. Provinsi awal berjumlah delapan namun bukan makna simbolik utama ekor.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'perancang-lambang-garuda',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Tokoh nasional yang memimpin perancangan awal bentuk fisik Lambang Negara Garuda Pancasila yang kemudian disempurnakan oleh Presiden Soekarno adalah...',
      correctAnswer: 'Sultan Hamid II',
      distractors: ['Mohammad Yamin', 'Ki Hajar Dewantara', 'Raden Saleh', 'Soepomo'],
      summary:
        'Sultan Hamid II (Syarif Abdul Hamid Alkadrie) adalah ketua panitia teknis lambang negara yang merancang sketsa awal Garuda Pancasila pada masa RIS.',
      perOptionExp: {
        a: 'Salah. Mohammad Yamin adalah anggota panitia yang mengusulkan ornamen sejarah.',
        b: 'Salah. Ki Hajar Dewantara memberi masukan filosofis pendidikan kebangsaan.',
        c: 'Salah. Raden Saleh adalah pelukis kenamaan era kolonial abad ke-19.',
        d: 'Benar. Sultan Hamid II adalah perancang figuratif lambang Garuda Pancasila.',
        e: 'Salah. Soepomo adalah perancang konstitusi dan dasar hukum adat.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'semboyan-pita-cengkeraman',
      difficulty: 'mudah',
      keyLetter: 'e',
      stem: 'Pita putih yang dicengkeram kokoh oleh kedua kaki burung Garuda Pancasila bertuliskan semboyan nasional...',
      correctAnswer: 'Bhinneka Tunggal Ika',
      distractors: [
        'Garuda Pancasila Jaya',
        'Indonesia Raya Bersatu',
        'Tut Wuri Handayani',
        'Jalesveva Jayamahe',
      ],
      summary:
        'Kedua cakar Garuda mencengkeram pita putih bertuliskan huruf latin semboyan resmi negara "Bhinneka Tunggal Ika".',
      perOptionExp: {
        a: 'Salah. Bukan semboyan lambang negara.',
        b: 'Salah. Semboyan tidak resmi.',
        c: 'Salah. Tut Wuri Handayani adalah semboyan pendidikan nasional.',
        d: 'Salah. Jalesveva Jayamahe adalah semboyan TNI Angkatan Laut.',
        e: 'Benar. Bhinneka Tunggal Ika tertulis pada pita cengkeraman kaki Garuda.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'larangan-terhadap-lambang-negara',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Berdasarkan UU No. 24 Tahun 2009, tindakan manakah di bawah ini yang secara tegas DILARANG terhadap Lambang Negara Garuda Pancasila?',
      correctAnswer:
        'Mencoret, menulisi, menggambari, atau membuat rusak Lambang Negara dengan maksud menodai, menghina, atau merendahkan kehormatannya',
      distractors: [
        'Memasang Lambang Negara di ruang kerja dinas kepala kantor pemerintah',
        'Memasang Lambang Negara di gedung sidang pengadilan negeri',
        'Menyematkan Lambang Negara pada ijazah resmi perguruan tinggi negeri',
        'Menggunakan Lambang Negara pada stempel dinas instansi kementerian',
      ],
      summary:
        'Pasal 67 UU 24/2009 memuat larangan perusakan, penodaan, penghinaan, atau penggunaan lambang negara untuk kepentingan komersial reklame yang merendahkan martabat negara.',
      perOptionExp: {
        a: 'Benar. Menodai atau merusak lambang negara adalah tindak pidana larangan UU 24/2009.',
        b: 'Salah. Ruang kerja dinas justru diwajibkan memasang lambang negara.',
        c: 'Salah. Gedung pengadilan adalah lokasi resmi penempatan lambang negara.',
        d: 'Salah. Ijazah resmi berhak memuat lambang negara.',
        e: 'Salah. Stempel dinas kementerian adalah penggunaan resmi yang sah.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'lagu-kebangsaan-indonesia-raya',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Lagu Kebangsaan Indonesia Raya yang digubah oleh Wage Rudolf Supratman pertama kali diperdengarkan secara instrumental biola di muka umum pada peristiwa bersejarah...',
      correctAnswer: 'Kongres Pemuda II tanggal 28 Oktober 1928 di Jakarta',
      distractors: [
        'Kongres Budi Utomo tanggal 20 Mei 1908 di Yogyakarta',
        'Rapat Raksasa Ikada tanggal 19 September 1945 di Jakarta',
        'Proklamasi Kemerdekaan tanggal 17 Agustus 1945 di Pegangsaan Timur',
        'Sidang Pertama BPUPKI tanggal 29 Mei 1945',
      ],
      summary:
        'Lagu Indonesia Raya diperdengarkan pertama kali oleh W.R. Supratman saat malam penutupan Kongres Pemuda II pada 28 Oktober 1928 yang melahirkan Sumpah Pemuda.',
      perOptionExp: {
        a: 'Salah. 1908 adalah kelahiran organisasi Budi Utomo.',
        b: 'Benar. Diperdengarkan pertama kali pada Kongres Pemuda II 28 Oktober 1928.',
        c: 'Salah. Rapat Ikada terjadi sebulan pasca-proklamasi.',
        d: 'Salah. Pada proklamasi dinyanyikan lagu secara vokal bersama pengibaran bendera.',
        e: 'Salah. BPUPKI bersidang tahun 1945.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'empat-konsensus-dasar-kebangsaan',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Empat Konsensus Dasar Berbangsa dan Bernegara (sebelumnya dikenal sebagai Empat Pilar Kebangsaan) terdiri atas...',
      correctAnswer: 'Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika',
      distractors: [
        'Pancasila, GBHN, Orde Baru, dan Dekret Presiden',
        'UUD 1945, Piagam PBB, Deklarasi HAM, dan Trisakti',
        'Pancasila, Manifesto Politik, Tritura, dan Deklarasi Djuanda',
        'UUD 1945, Bhinneka Tunggal Ika, Sumpah Pemuda, dan Konferensi Asia Afrika',
      ],
      summary:
        'Empat pilar/konsensus dasar konsensus kebangsaan Indonesia: Pancasila (ideologi), UUD 1945 (konstitusi), NKRI (bentuk negara), dan Bhinneka Tunggal Ika (semboyan perekat keragaman).',
      perOptionExp: {
        a: 'Salah. GBHN dan Orde Baru adalah instrumen era lama.',
        b: 'Salah. Piagam PBB bukan konsensus internal kebangsaan Indonesia.',
        c: 'Benar. Empat konsensus dasar: Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.',
        d: 'Salah. Dokumen sejarah spesifik bukan empat pilar konsensus.',
        e: 'Salah. Sumpah Pemuda adalah tonggak sejarah bukan pilar konsensus.',
      },
      anchor: 'Bab_2#2.5',
    },
  ],

  // 6. Bela Negara: Konsep, Nilai Dasar, Regulasi (ID 018 s.d. 025)
  'twk-06-bela-negara': [
    {
      subtopic: 'dasar-hukum-bela-negara',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Kewajiban dan hak setiap warga negara untuk ikut serta dalam upaya pembelaan negara secara konstitusional ditegaskan dalam UUD 1945 Pasal...',
      correctAnswer: 'Pasal 27 ayat (3)',
      distractors: [
        'Pasal 27 ayat (1)',
        'Pasal 27 ayat (2)',
        'Pasal 29 ayat (2)',
        'Pasal 31 ayat (1)',
      ],
      summary:
        'Pasal 27 ayat (3) UUD 1945 menyatakan: "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."',
      perOptionExp: {
        a: 'Benar. Pasal 27 ayat (3) mengatur hak dan kewajiban bela negara.',
        b: 'Salah. Pasal 27 ayat (1) mengatur persamaan kedudukan di dalam hukum dan pemerintahan.',
        c: 'Salah. Pasal 27 ayat (2) mengatur hak atas pekerjaan dan penghidupan yang layak.',
        d: 'Salah. Pasal 29 ayat (2) mengatur kemerdekaan beribadah menurut agama.',
        e: 'Salah. Pasal 31 ayat (1) mengatur hak mendapatkan pendidikan.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'pertahanan-dan-keamanan-pasal-30',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Berdasarkan Pasal 30 ayat (2) UUD 1945, usaha pertahanan dan keamanan negara dilaksanakan melalui Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) dengan menempatkan...',
      correctAnswer: 'TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung',
      distractors: [
        'Rakyat sebagai kekuatan utama, dan militer asing sebagai kekuatan pendukung',
        'TNI sebagai satu-satunya penegak hukum dan keamanan dalam negeri tanpa bantuan kepolisian',
        'Organisasi kemasyarakatan sebagai komponen komando bersenjata mandiri',
        'Pemerintah daerah sebagai pemegang komando operasi perang kedaerahan',
      ],
      summary:
        'Pasal 30 ayat (2) UUD 1945: TNI dan POLRI adalah kekuatan utama, sedangkan rakyat berperan sebagai kekuatan pendukung.',
      perOptionExp: {
        a: 'Salah. Militer asing dilarang menguasai sishankamrata.',
        b: 'Benar. TNI dan POLRI sebagai kekuatan utama, rakyat sebagai kekuatan pendukung.',
        c: 'Salah. Polri adalah alat negara penegak kamtibmas, TNI penegak pertahanan.',
        d: 'Salah. Ormas dilarang menjadi kekuatan bersenjata militer.',
        e: 'Salah. Komando pertahanan bersifat terpusat nasional di bawah Presiden dan Panglima TNI.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'lima-nilai-dasar-bela-negara',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Berdasarkan UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, manakah yang BUKAN merupakan salah satu dari 5 (lima) Nilai Dasar Bela Negara?',
      correctAnswer: 'Keinginan menguasai wilayah negara tetangga untuk ekspansi ekonomi maritim',
      distractors: [
        'Cinta tanah air',
        'Sadar berbangsa dan bernegara',
        'Setia pada Pancasila sebagai ideologi negara',
        'Rela berkorban untuk bangsa dan negara',
      ],
      summary:
        'Lima Nilai Dasar Bela Negara (UU 23/2019): 1) Cinta tanah air, 2) Sadar berbangsa dan bernegara, 3) Setia pada Pancasila, 4) Rela berkorban untuk bangsa dan negara, 5) Kemampuan awal bela negara.',
      perOptionExp: {
        a: 'Salah. Cinta tanah air adalah nilai dasar pertama.',
        b: 'Salah. Sadar berbangsa dan bernegara adalah nilai dasar kedua.',
        c: 'Benar. Ekspansi wilayah negara lain bertentangan dengan politik bebas aktif dan hak kedaulatan internasional.',
        d: 'Salah. Setia pada Pancasila adalah nilai dasar ketiga.',
        e: 'Salah. Rela berkorban adalah nilai dasar keempat.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'bela-negara-asn-pranata-komputer',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Sebagai seorang ASN di bidang Teknologi Informasi (Pranata Komputer), bentuk perwujudan aksi bela negara non-militer yang paling profesional dan berdampak langsung pada ketahanan negara adalah...',
      correctAnswer:
        'Mengamankan sistem informasi publik instansi dari ancaman peretasan siber dan memastikan kelangsungan layanan digital warga tetap andal',
      distractors: [
        'Mengikuti latihan fisik baris-berbaris setiap hari dan meninggalkan meja operasional server',
        'Menyebarkan informasi rahasia kementerian ke forum daring internasional',
        'Membeli perangkat keras impor ilegal tanpa dokumen kepabeanan dinas',
        'Membuat aplikasi peretasan untuk menyerang situs web instansi pemerintah lain',
      ],
      summary:
        'Bela negara profesional dilakukan sesuai bidang keahlian (profesi). Bagi ASN IT, membentengi kedaulatan data dan infrastruktur siber negara adalah tugas bela negara utama.',
      perOptionExp: {
        a: 'Salah. Mengabaikan tanggung jawab fungsional server demi latihan fisik tidak profesional.',
        b: 'Salah. Membocorkan data rahasia adalah pengkhianatan terhadap negara.',
        c: 'Salah. Penyelundupan ilegal adalah tindak pidana.',
        d: 'Benar. Menjaga ketahanan dan kedaulatan sistem data publik adalah implementasi bela negara ASN IT.',
        e: 'Salah. Meretas situs negara adalah kejahatan siber.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'komponen-cadangan-komcad',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Berdasarkan UU No. 23 Tahun 2019, sumber daya nasional yang telah disiapkan untuk dikerahkan melalui mobilisasi guna memperbesar dan memperkuat kekuatan dan kemampuan komponen utama dinamakan...',
      correctAnswer: 'Komponen Cadangan (Komcad)',
      distractors: [
        'Komponen Inti Utama',
        'Komponen Pendukung Tambahan',
        'Satuan Pengamanan Swakarsa',
        'Laskar Perjuangan Sipil',
      ],
      summary:
        'Sistem pertahanan Indonesia membagi sumber daya pertahanan: Komponen Utama (TNI), Komponen Cadangan (warga/sumber daya terlatih siap mobilisasi), dan Komponen Pendukung.',
      perOptionExp: {
        a: 'Salah. Komponen utama adalah TNI.',
        b: 'Salah. Komponen pendukung tidak dimobilisasi sebagai pasukan tempur bersenjata langsung.',
        c: 'Salah. Satpam swakarsa adalah pengamanan lingkungan kepolisian.',
        d: 'Salah. Laskar sipil era revolusi bukan struktur pertahanan formal modern.',
        e: 'Benar. Komponen Cadangan disiapkan untuk memperkuat Komponen Utama saat mobilisasi negara.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'ancaman-hibrida-dan-siber',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Bentuk ancaman terhadap kedaulatan negara yang memadukan ancaman militer konvensional, serangan siber, disinformasi propaganda, dan sabotase ekonomi secara simultan dikategorikan sebagai...',
      correctAnswer: 'Ancaman Hibrida (Hybrid Threat)',
      distractors: [
        'Ancaman Militer Agresi Murni',
        'Ancaman Tradisional Batas Teritorial',
        'Ancaman Bencana Alam Geologis',
        'Ancaman Inflasi Musiman',
      ],
      summary:
        'Doktrin pertahanan modern mendefinisikan Ancaman Hibrida sebagai kombinasi taktik militer, teknologi siber, perang informasi, dan tekanan diplomatik/ekonomi non-linier.',
      perOptionExp: {
        a: 'Benar. Ancaman hibrida memadukan instrumen militer dan non-militer canggih secara terpadu.',
        b: 'Salah. Agresi murni hanya mengandalkan kekuatan militer konvensional bersenjata.',
        c: 'Salah. Ancaman tradisional adalah sengketa perbatasan klasik.',
        d: 'Salah. Bencana alam adalah fenomena lingkungan non-militer murni.',
        e: 'Salah. Inflasi musiman adalah dinamika pasar reguler.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'peringatan-hari-bela-negara',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Hari Bela Negara di Indonesia diperingati setiap tanggal 19 Desember untuk mengenang peristiwa sejarah penting, yaitu...',
      correctAnswer:
        'Pembentukan Pemerintah Darurat Republik Indonesia (PDRI) oleh Sjafruddin Prawiranegara di Sumatera Barat pada tahun 1948',
      distractors: [
        'Pertempuran 10 November 1945 di Surabaya',
        'Serangan Umum 1 Maret 1949 di Yogyakarta',
        'Peristiwa Bandung Lautan Api pada Maret 1946',
        'Proklamasi Kemerdekaan 17 Agustus 1945 di Jakarta',
      ],
      summary:
        'Keppres No. 28 Tahun 2006 menetapkan 19 Desember sebagai Hari Bela Negara mengenang deklarasi PDRI tahun 1948 saat Agresi Militer Belanda II ketika pimpinan negara ditawan.',
      perOptionExp: {
        a: 'Salah. 10 November diperingati sebagai Hari Pahlawan.',
        b: 'Benar. 19 Desember adalah peringatan berdirinya PDRI di Bukittinggi menjaga eksistensi RI.',
        c: 'Salah. 1 Maret diperingati sebagai Hari Penegakan Kedaulatan Negara.',
        d: 'Salah. Bandung Lautan Api terjadi pada 23 Maret 1946.',
        e: 'Salah. 17 Agustus adalah Hari Proklamasi Kemerdekaan.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'kemampuan-awal-bela-negara',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Salah satu indikator nilai dasar "Memiliki Kemampuan Awal Bela Negara" secara psikis dan fisik dalam kehidupan aparatur sipil negara adalah...',
      correctAnswer:
        'Senantiasa menjaga kesehatan jasmani dan rohani, berintegritas moral tinggi, serta memiliki kecerdasan emosional dan spiritual',
      distractors: [
        'Memiliki senjata api laras panjang pribadi tanpa izin resmi',
        'Memiliki kekebalan fisik mistis dan menolak pemeriksaan kesehatan medis',
        'Menyendiri dari interaksi sosial dan menolak bekerja sama dengan tim dinas',
        'Mengutamakan olahraga binaraga dan menolak menyelesaikan tugas administrasi kantor',
      ],
      summary:
        'Kemampuan awal bela negara mencakup aspek psikis (integritas, kecerdasan spiritual, ketabahan mental) dan aspek fisik (kebugaran jasmani dan pola hidup sehat).',
      perOptionExp: {
        a: 'Salah. Senjata api tanpa izin adalah tindak pidana kepemilikan senjata ilegal.',
        b: 'Salah. Keyakinan mistis bukan indikator kesiapan fisik ilmiah.',
        c: 'Salah. Kebugaran jasmani dan kematangan rohani/moral adalah indikator resmi.',
        d: 'Salah. Mengisolasi diri merusak nilai kolaborasi bela negara.',
        e: 'Salah. Mengabaikan tugas kantor melanggar kewajiban kedinasan.',
      },
      anchor: 'Bab_2#2.6',
    },
  ],

  // 7. Nasionalisme, Patriotisme, & Karakter Bangsa (ID 018 s.d. 025)
  'twk-07-nasionalisme-patriotisme': [
    {
      subtopic: 'definisi-nasionalisme-terbuka',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Nasionalisme yang sehat dan dianut oleh bangsa Indonesia adalah nasionalisme yang berasaskan kemanusiaan universal, bukan nasionalisme sempit (chauvinisme). Apa ciri utama dari chauvinisme yang harus dihindari?',
      correctAnswer:
        'Rasa cinta tanah air yang berlebihan dengan memandang rendah dan menghina bangsa-bangsa lain di dunia',
      distractors: [
        'Rasa bangga menggunakan produk buatan usaha mikro dan kecil dalam negeri',
        'Kesediaan menghormati bendera dan lagu kebangsaan negara sahabat',
        'Kemampuan berdiplomasi dalam forum kerja sama multilateral internasional',
        'Keinginan memajukan kebudayaan daerah agar dikenal di tingkat dunia',
      ],
      summary:
        'Chauvinisme adalah nasionalisme sempit yang mengagung-agungkan bangsa sendiri secara membabi-buta sembari merendahkan bangsa lain.',
      perOptionExp: {
        a: 'Benar. Chauvinisme memandang ras/bangsa sendiri superior dan menghina bangsa lain.',
        b: 'Salah. Membeli produk lokal adalah nasionalisme positif.',
        c: 'Salah. Menghormati negara sahabat adalah diplomasi yang beradab.',
        d: 'Salah. Kerja sama multilateral sejalan dengan pergaulan internasional.',
        e: 'Salah. Promosi budaya lokal adalah diplomasi budaya konstruktif.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'perbedaan-nasionalisme-dan-patriotisme',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Meskipun saling terkait erat, konsep nasionalisme dan patriotisme memiliki fokus penekanan yang berbeda. Perbedaan mendasar di antara keduanya adalah...',
      correctAnswer:
        'Nasionalisme menekankan pada kesadaran identitas dan rasa cinta terhadap bangsa, sedangkan patriotisme menekankan pada sikap rela berkorban demi membela tanah air',
      distractors: [
        'Nasionalisme hanya dimiliki oleh warga sipil, sedangkan patriotisme hanya berlaku untuk anggota militer',
        'Nasionalisme bersifat destruktif kedaerahan, sedangkan patriotisme bersifat global tanpa batas negara',
        'Nasionalisme diwajibkan hanya pada saat perang, sedangkan patriotisme diterapkan hanya di masa damai',
        'Nasionalisme berkaitan dengan pengelolaan uang negara, sedangkan patriotisme berkaitan dengan olahraga',
      ],
      summary:
        'Nasionalisme adalah paham kebangsaan dan rasa cinta tanah air, sedangkan patriotisme (jiwa patriot) adalah kesediaan berkorban jiwa raga demi kejayaan dan keselamatan tanah air.',
      perOptionExp: {
        a: 'Salah. Keduanya berlaku untuk seluruh warga negara tanpa membedakan profesi.',
        b: 'Benar. Nasionalisme berfokus pada paham identitas cinta bangsa; patriotisme berfokus pada kerelaan berkorban.',
        c: 'Salah. Nasionalisme Indonesia berwawasan kebangsaan integratif, bukan destruktif.',
        d: 'Salah. Keduanya hidup di setiap fase perjalanan bangsa.',
        e: 'Salah. Penyempitan arti yang keliru.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'tokoh-dan-penggagas-nasionalisme',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Pencetus konsep nasionalisme modern Ernest Renan menyatakan bahwa syarat utama terbentuknya suatu bangsa (nation) adalah...',
      correctAnswer:
        "Adanya kehendak bersama untuk bersatu (le desir d'etre ensemble) yang didorong oleh kesamaan riwayat penderitaan di masa lalu",
      distractors: [
        'Persamaan ras fisik, warna kulit, dan garis keturunan darah leluhur',
        'Persamaan keyakinan agama mutlak dan bahasa ibu tunggal',
        'Penguasaan wilayah geografis benua yang luas oleh satu dinasti kerajaan',
        'Kepemilikan cadangan kekayaan tambang emas yang melimpah',
      ],
      summary:
        'Ernest Renan (1882) menegaskan bangsa bukan semata faktor ras, bahasa, atau batas alam, melainkan solidaritas moral besar yang lahir dari kesadaran sejarah bersama dan kehendak untuk hidup bersatu.',
      perOptionExp: {
        a: 'Salah. Renan menolak penentuan bangsa berdasarkan batas ras biologis.',
        b: 'Salah. Renan menolak kriteria agama tunggal sebagai pembentuk bangsa.',
        c: 'Benar. Renan mendefinisikan bangsa sebagai kehendak bersama untuk bersatu (plebisit harian).',
        d: 'Salah. Dinasti monarki bukan konsep bangsa modern.',
        e: 'Salah. Kekayaan material bukan faktor ikatan kebangsaan.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'tiga-serangkai-indische-partij',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Organisasi politik pertama di Hindia Belanda yang secara tegas memproklamirkan tujuan kemerdekaan Indonesia dan memperkenalkan konsep nasionalisme Hindia tanpa memandang perbedaan etnis (Indische Partij) didirikan oleh Tiga Serangkai, yaitu...',
      correctAnswer:
        'Douwes Dekker (Danudirja Setiabudi), Tjipto Mangoenkoesoemo, dan Suwardi Suryaningrat (Ki Hajar Dewantara)',
      distractors: [
        'Soekarno, Mohammad Hatta, dan Sutan Sjahrir',
        'Budi Utomo, H.O.S. Tjokroaminoto, dan Agus Salim',
        "K.H. Ahmad Dahlan, K.H. Hasyim Asy'ari, dan Buya Hamka",
        'Wahidin Sudirohusodo, Soetomo, dan Gunawan Mangunkusumo',
      ],
      summary:
        'Indische Partij (1912) didirikan oleh Tiga Serangkai: E.F.E. Douwes Dekker, dr. Tjipto Mangoenkoesoemo, dan R.M. Suwardi Suryaningrat.',
      perOptionExp: {
        a: 'Salah. Soekarno-Hatta-Sjahrir adalah tokoh pergerakan PNI dan era kemerdekaan 1945.',
        b: 'Salah. H.O.S. Tjokroaminoto adalah pemimpin Sarekat Islam.',
        c: 'Salah. Tokoh ulama pergerakan ormas Islam kebangsaan.',
        d: 'Benar. Tiga Serangkai pendiri Indische Partij adalah Douwes Dekker, Cipto, dan Suwardi.',
        e: 'Salah. Wahidin dan Soetomo adalah tokoh pendiri Budi Utomo.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'pengutamaan-produk-dalam-negeri',
      difficulty: 'mudah',
      keyLetter: 'e',
      stem: 'Sebagai aparatur sipil negara, wujud nyata pengamalan nasionalisme ekonomi dalam penyelenggaraan pengadaan barang dan jasa pemerintah adalah...',
      correctAnswer:
        'Memprioritaskan belanja produk yang memiliki sertifikasi Tingkat Komponen Dalam Negeri (TKDN) tinggi guna mendukung industri nasional',
      distractors: [
        'Mengutamakan pengadaan barang impor bermerek mewah untuk meningkatkan gengsi instansi',
        'Memanipulasi dokumen sertifikat asal barang agar produk asing terlihat seperti buatan lokal',
        'Menghindari penggunaan software buatan anak bangsa karena menganggapnya pasti bermutu rendah',
        'Menyalurkan seluruh alokasi anggaran belanja ke perusahaan milik keluarga sendiri',
      ],
      summary:
        'Instruksi Presiden No. 2 Tahun 2022 mewajibkan percepatan peningkatan penggunaan produk dalam negeri (P3DN) dan bobot TKDN dalam pengadaan pemerintah.',
      perOptionExp: {
        a: 'Salah. Mengutamakan barang impor mewah pemborosan devisa negara.',
        b: 'Salah. Pemalsuan dokumen adalah tindak pidana korupsi pengadaan.',
        c: 'Salah. Sikap rendah diri terhadap produk bangsa sendiri adalah inferioritas mental.',
        d: 'Salah. Nepotisme melanggar UU 28/1999.',
        e: 'Benar. Pengutamaan produk bersertifikat TKDN adalah wujud nasionalisme ekonomi konkret.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'karakter-integritas-bangsa',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Pembangunan karakter bangsa (nation and character building) yang digagas para pendiri negara bertujuan membentuk generasi bangsa yang memiliki ciri khas kepribadian...',
      correctAnswer:
        'Berakhlak mulia, beretos kerja keras, bergotong-royong, dan mandiri tanpa kehilangan akar budaya luhur nusantara',
      distractors: [
        'Meniru secara membabi buta seluruh gaya hidup budaya asing tanpa seleksi nilai',
        'Menolak mempelajari teknologi modern karena dianggap merusak tradisi kuno',
        'Mengutamakan kepentingan materialistik pribadi di atas nasib sesama warga',
        'Memusuhi segala bentuk diplomasi dan perdagangan dengan dunia luar',
      ],
      summary:
        'Karakter bangsa Indonesia memadukan nilai keluhuran budaya spiritual, kerja keras, gotong royong, dan adaptif terhadap kemajuan iptek global.',
      perOptionExp: {
        a: 'Benar. Karakter bangsa yang kuat berakar pada moral luhur, etos kerja, dan gotong royong.',
        b: 'Salah. Meniru budaya asing secara buta mengikis identitas kepribadian nasional.',
        c: 'Salah. Sikap tertutup ekstrem menghambat kemajuan iptek bangsa.',
        d: 'Salah. Materialisme individualistis bertentangan dengan Pancasila.',
        e: 'Salah. Isolasionisme bertentangan dengan prinsip politik bebas aktif.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'patriotisme-masa-kini',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Dalam era keterbukaan informasi dan perang asimetris saat ini, tindakan seorang ASN muda yang paling mencerminkan jiwa patriotisme adalah...',
      correctAnswer:
        'Menolak menyebarkan berita bohong (hoaks) bernuansa SARA dan aktif mengedukasi masyarakat dengan informasi resmi yang mencerahkan',
      distractors: [
        'Ikut memviralkan isu perpecahan antarsuku agar mendapatkan lonjakan pengikut di media sosial',
        'Membuat akun anonim untuk menghujat kebijakan pemerintah daerah di dunia maya',
        'Menghabiskan jam dinas untuk bermain game online demi mengejar prestasi esports pribadi',
        'Menjual data kependudukan dinas ke platform gelap demi keuntungan finansial cepat',
      ],
      summary:
        'Patriotisme digital diwujudkan dengan menjaga kedamaian ruang siber, memerangi hoaks pemecah belah, dan menyajikan informasi benar bagi publik.',
      perOptionExp: {
        a: 'Salah. Menyebarkan hoaks merusak persatuan dan melanggar hukum ITE.',
        b: 'Benar. Menolak hoaks dan menjaga harmoni sosial adalah patriotisme era digital.',
        c: 'Salah. Menghujat secara anarki bukan kritik konstruktif.',
        d: 'Salah. Menyalahgunakan jam kerja dinas melanggar disiplin PNS.',
        e: 'Salah. Menjual data dinas adalah pengkhianatan pidana PDP.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'sumpah-pemuda-1928-ikrar',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Tiga ikrar bersejarah dalam Sumpah Pemuda 28 Oktober 1928 memuat tekad pemuda Indonesia untuk mengakui...',
      correctAnswer:
        'Satu tumpah darah yang satu (tanah air Indonesia), satu bangsa (bangsa Indonesia), dan menjunjung bahasa persatuan (bahasa Indonesia)',
      distractors: [
        'Satu agama yang seragam, satu mata uang tunggal, dan satu bendera persemakmuran',
        'Satu kebudayaan etnis tunggal, satu wilayah jajahan, dan satu sistem pendidikan militer',
        'Satu partai politik tunggal, satu federasi serikat, dan satu lambang kedaulatan kerajaan',
        'Satu parlemen rakyat, satu hukum adat Jawa, dan satu kedaulatan laut bebas',
      ],
      summary:
        'Tiga butir Sumpah Pemuda 1928: 1) Bertumpah darah yang satu, tanah Indonesia; 2) Berbangsa yang satu, bangsa Indonesia; 3) Menjunjung bahasa persatuan, bahasa Indonesia.',
      perOptionExp: {
        a: 'Salah. Indonesia mengakui keberagaman agama, bukan pemaksaan satu agama.',
        b: 'Salah. Keragaman budaya dihormati dalam bingkai Bhinneka Tunggal Ika.',
        c: 'Benar. Tiga ikrar resmi: tumpah darah Indonesia, bangsa Indonesia, bahasa persatuan bahasa Indonesia.',
        d: 'Salah. Sumpah Pemuda tidak membentuk partai politik tunggal.',
        e: 'Salah. Hukum nasional bukan hukum satu adat semata.',
      },
      anchor: 'Bab_2#2.7',
    },
  ],

  // 8. Sejarah Perjuangan Bangsa & Pergerakan Nasional (ID 018 s.d. 025)
  'twk-08-sejarah-perjuangan': [
    {
      subtopic: 'organisasi-pergerakan-budi-utomo',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Tanggal berdirinya organisasi Budi Utomo pada 20 Mei 1908 oleh para mahasiswa STOVIA di Batavia hingga kini diperingati oleh bangsa Indonesia sebagai...',
      correctAnswer: 'Hari Kebangkitan Nasional',
      distractors: [
        'Hari Sumpah Pemuda',
        'Hari Pahlawan',
        'Hari Lahir Pancasila',
        'Hari Kemerdekaan',
      ],
      summary:
        'Budi Utomo didirikan 20 Mei 1908 diinisiasi oleh dr. Wahidin Soedirohoesodo dan Soetomo, menjadi tonggak Kebangkitan Nasional modern.',
      perOptionExp: {
        a: 'Benar. 20 Mei diperingati sebagai Hari Kebangkitan Nasional.',
        b: 'Salah. Hari Sumpah Pemuda diperingati setiap 28 Oktober.',
        c: 'Salah. Hari Pahlawan diperingati setiap 10 November.',
        d: 'Salah. Hari Lahir Pancasila diperingati setiap 1 Juni.',
        e: 'Salah. Hari Kemerdekaan diperingati setiap 17 Agustus.',
      },
      anchor: 'Bab_2#2.8',
    },
    {
      subtopic: 'sidang-bpupki-pertama-1945',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Sidang Pertama BPUPKI yang berlangsung pada tanggal 29 Mei sampai dengan 1 Juni 1945 secara khusus membahas agenda mendasar mengenai...',
      correctAnswer: 'Perumusan dasar negara Indonesia merdeka',
      distractors: [
        'Penyusunan naskah proklamasi kemerdekaan',
        'Pembagian wilayah provinsi dan pembentukan kementerian kabinet',
        'Pemilihan Presiden dan Wakil Presiden Republik Indonesia pertama',
        'Pembentukan Komite Nasional Indonesia Pusat (KNIP)',
      ],
      summary:
        'Sidang Pertama BPUPKI (29 Mei - 1 Juni 1945) mendengarkan usulan dasar negara dari Mohammad Yamin, Soepomo, dan Ir. Soekarno (yang menyampaikan pidato Lahirnya Pancasila pada 1 Juni).',
      perOptionExp: {
        a: 'Salah. Naskah proklamasi dirumuskan pada malam 16-17 Agustus 1945 di rumah Laksamana Maeda.',
        b: 'Benar. Sidang I BPUPKI khusus membahas dasar negara Republik Indonesia.',
        c: 'Salah. Pembagian provinsi diputuskan oleh PPKI pada 19 Agustus 1945.',
        d: 'Salah. Pemilihan Soekarno-Hatta dilakukan pada Sidang I PPKI 18 Agustus 1945.',
        e: 'Salah. KNIP dibentuk pada Sidang PPKI akhir Agustus 1945.',
      },
      anchor: 'Bab_2#2.8',
    },
    {
      subtopic: 'piagam-jakarta-dan-perubahan-sila-pertama',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Pada tanggal 18 Agustus 1945, terjadi perubahan penting pada kalimat sila pertama naskah Piagam Jakarta dari "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya" menjadi "Ketuhanan Yang Maha Esa". Perubahan historis ini dipelopori oleh...',
      correctAnswer:
        'Mohammad Hatta setelah menerima aspirasi dari perwakilan warga dan tokoh Indonesia bagian timur demi menjaga persatuan bangsa',
      distractors: [
        'Jenderal Mallaby dari pihak Sekutu yang mengancam akan membombardir Jakarta',
        'Pemerintah Militer Jepang yang ingin mempertahankan kekuasaan jajahannya',
        'Gubernur Jenderal Van Mook melalui perundingan rahasia Linggarjati',
        'Menteri Luar Negeri Amerika Serikat melalui siaran radio internasional',
      ],
      summary:
        'Bung Hatta memprakarsai musyawarah kilat sebelum sidang PPKI 18 Agustus 1945 bersama tokoh Islam (Ki Bagus Hadikusumo, Wahid Hasyim, Kasman Singodimedjo, Teuku M. Hasan) mengganti tujuh kata demi keutuhan NKRI.',
      perOptionExp: {
        a: 'Salah. Sekutu tidak terlibat dalam perumusan mukadimah konstitusi.',
        b: 'Salah. Jepang telah menyerah tanpa syarat kepada Sekutu pada 15 Agustus 1945.',
        c: 'Benar. Bung Hatta mengakomodasi aspirasi tokoh Indonesia Timur demi persatuan bangsa.',
        d: 'Salah. Van Mook adalah perwakilan NICA Belanda.',
        e: 'Salah. Amerika Serikat tidak mendikte perubahan kalimat sila pertama.',
      },
      anchor: 'Bab_2#2.8',
    },
    {
      subtopic: 'peristiwa-rengasdengklok',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Latar belakang utama terjadinya Peristiwa Rengasdengklok pada tanggal 16 Agustus 1945 di mana para pemuda membawa Soekarno dan Hatta keluar kota adalah...',
      correctAnswer:
        'Perbedaan pandangan antara golongan pemuda dan golongan tua mengenai waktu dan tata cara proklamasi kemerdekaan tanpa campur tangan janji Jepang',
      distractors: [
        'Penyelamatan pimpinan negara dari ancaman serangan udara tentara Sekutu',
        'Upaya menyusun teks pembukaan UUD di tempat persembunyian bawah tanah',
        'Perayaan kemenangan militer Indonesia atas pasukan kolonial Belanda',
        'Rencana pembentukan pasukan tentara reguler bersenjata di Karawang',
      ],
      summary:
        'Golongan pemuda (Wikana, Sukarni, Chaerul Saleh) mendesak proklamasi segera diumumkan tanpa menunggu sidang PPKI yang dianggap bentukan Jepang.',
      perOptionExp: {
        a: 'Salah. Bukan karena ancaman serangan udara Sekutu di Jakarta.',
        b: 'Salah. Pembukaan UUD telah dirancang di BPUPKI sebelumnya.',
        c: 'Salah. Kemerdekaan belum diproklamasikan pada 16 Agustus.',
        d: 'Benar. Pemuda mendesak proklamasi mandiri seketika lepas dari pengaruh Jepang.',
        e: 'Salah. BKR dibentuk pasca-kemerdekaan pada akhir Agustus 1945.',
      },
      anchor: 'Bab_2#2.8',
    },
    {
      subtopic: 'perjanjian-linggarjati-dan-renville',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Salah satu dampak politik yang sangat merugikan posisi wilayah kedaulatan Republik Indonesia akibat ditandatanganinya Perjanjian Renville pada Januari 1948 adalah...',
      correctAnswer:
        'Wilayah de facto Indonesia semakin menyempit dan pasukan TNI harus ditarik mundur (hijrah) dari daerah kantong gerilya di Jawa Barat dan Jawa Timur ke wilayah Yogyakarta',
      distractors: [
        'Indonesia kehilangan kedaulatan atas seluruh pulau Sumatera secara permanen',
        'Belanda secara sukarela menyerahkan seluruh wilayah Irian Barat kepada Indonesia',
        'Ibu kota Republik Indonesia dipindahkan ke Bukittinggi oleh pihak Belanda',
        'Tentara Sekutu menduduki seluruh pelabuhan ekspor Indonesia tanpa syarat',
      ],
      summary:
        'Perjanjian Renville menetapkan Garis Van Mook yang memotong wilayah RI, memaksa Divisi Siliwangi hijrah (long march) dari Jawa Barat ke Yogyakarta.',
      perOptionExp: {
        a: 'Salah. Sumatera tetap memiliki wilayah kantong pertahanan RI.',
        b: 'Salah. Belanda menolak menyerahkan Irian Barat hingga tahun 1962.',
        c: 'Salah. Pemindahan ke Bukittinggi adalah inisiatif PDRI saat agresi militer II.',
        d: 'Salah. Sekutu telah menyerahkan wewenang kepada NICA Belanda.',
        e: 'Benar. Garis Van Mook Renville mempersempit wilayah RI dan memaksa TNI hijrah.',
      },
      anchor: 'Bab_2#2.8',
    },
    {
      subtopic: 'konferensi-meja-bundar-kmb',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Hasil utama Konferensi Meja Bundar (KMB) di Den Haag pada akhir tahun 1949 yang ditandatangani oleh delegasi Indonesia di bawah pimpinan Mohammad Hatta adalah...',
      correctAnswer:
        'Belanda mengakui kedaulatan penuh Republik Indonesia Serikat (RIS) sebagai negara merdeka dan berdaulat tanpa syarat',
      distractors: [
        'Belanda tetap menjajah wilayah Indonesia selama masa transisi 20 tahun ke depan',
        'Indonesia dibubarkan dan diubah menjadi koloni protektorat persemakmuran Inggris',
        'Penyerahan langsung wilayah Papua Barat kepada kedaulatan RI saat hari penandatanganan KMB',
        'Pembentukan pangkalan militer permanen tentara kerajaan Belanda di Jawa Tengah',
      ],
      summary:
        'KMB (23 Agustus - 2 November 1949) menghasilkan penyerahan/pengakuan kedaulatan kepada RIS pada 27 Desember 1949, dengan masalah Irian Barat ditunda pembahasannya satu tahun kemudian.',
      perOptionExp: {
        a: 'Benar. Inti KMB adalah pengakuan kedaulatan Belanda kepada RIS.',
        b: 'Salah. Belanda resmi melepaskan kekuasaan kolonialnya di Indonesia.',
        c: 'Salah. Indonesia bukan protektorat Inggris.',
        d: 'Salah. Status Papua Barat ditunda pembahasannya setahun kemudian, bukan diserahkan seketika.',
        e: 'Salah. Pasukan KNIL dibubarkan dan tentara Belanda ditarik pulang.',
      },
      anchor: 'Bab_2#2.8',
    },
    {
      subtopic: 'kembali-ke-negara-kesatuan-1950',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Bentuk negara Republik Indonesia Serikat (RIS) hasil KMB hanya bertahan kurang dari satu tahun. Pada tanggal 17 Agustus 1950, Indonesia resmi kembali ke bentuk Negara Kesatuan Republik Indonesia (NKRI) melalui peristiwa bersejarah yang dipelopori oleh...',
      correctAnswer: 'Mosi Integral Mohammad Natsir di hadapan parlemen RIS',
      distractors: [
        'Dekret Presiden 5 Juli 1959',
        'Supersemar 11 Maret 1966',
        'Maklumat Pemerintah 3 November 1945',
        "Resolusi Jihad K.H. Hasyim Asy'ari",
      ],
      summary:
        'Mosi Integral Natsir yang disampaikan pada 3 April 1950 di parlemen RIS berhasil menyatukan kembali negara-negara bagian boneka bentukan Belanda ke dalam NKRI pada 17 Agustus 1950.',
      perOptionExp: {
        a: 'Salah. Dekret Presiden 1959 membubarkan Konstituante dan kembali ke UUD 1945.',
        b: 'Benar. Mosi Integral Natsir adalah landasan politik pembubaran RIS kembali ke NKRI.',
        c: 'Salah. Supersemar 1966 terkait peralihan kekuasaan Orde Baru.',
        d: 'Salah. Maklumat 3 November 1945 mendorong pembentukan multipartai politik.',
        e: 'Salah. Resolusi Jihad 22 Oktober 1945 memicu pertempuran Surabaya.',
      },
      anchor: 'Bab_2#2.8',
    },
    {
      subtopic: 'konferensi-asia-afrika-kaa-1955',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Peran diplomasi internasional Indonesia yang sangat berpengaruh dalam menggalang solidaritas antarbangsa yang baru merdeka dan melahirkan Dasasila Bandung tercermin dalam penyelenggaraan...',
      correctAnswer: 'Konferensi Asia Afrika (KAA) tahun 1955 di Bandung',
      distractors: [
        'Gerakan Non-Blok Pertama tahun 1961 di Beograd',
        'Deklarasi ASEAN tahun 1967 di Bangkok',
        'Konferensi Tingkat Tinggi APEC tahun 1994 di Bogor',
        'KTT G20 tahun 2022 di Bali',
      ],
      summary:
        'KAA 18-24 April 1955 di Gedung Merdeka Bandung diprakarsai Indonesia, melahirkan Dasasila Bandung dan menginspirasi kemerdekaan bangsa-bangsa Asia dan Afrika.',
      perOptionExp: {
        a: 'Salah. KTT Non-Blok I Beograd adalah kelanjutan dari semangat KAA.',
        b: 'Salah. Deklarasi Bangkok 1967 melahirkan organisasi regional ASEAN.',
        c: 'Salah. KTT APEC adalah forum kerja sama ekonomi Pasifik.',
        d: 'Benar. KAA 1955 di Bandung melahirkan Dasasila Bandung sebagai pedoman anti-kolonialisme.',
        e: 'Salah. KTT G20 Bali adalah forum ekonomi negara maju dan berkembang masa kini.',
      },
      anchor: 'Bab_2#2.8',
    },
  ],

  // 9. Bahasa Indonesia: Ejaan, Tata Kalimat Baku & Komunikasi Kedinasan (ID 018 s.d. 025)
  'twk-09-bahasa-indonesia': [
    {
      subtopic: 'ejaan-eyd-v-huruf-kapital',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Berdasarkan Pedoman Umum Ejaan Bahasa Indonesia (EYD Edisi V), penulisan huruf kapital yang BENAR terdapat pada kalimat...',
      correctAnswer:
        'Presiden Republik Indonesia Joko Widodo meresmikan proyek infrastruktur Pusat Data Nasional kemarin.',
      distractors: [
        'Banyak turis asing yang berlibur ke Pulau Bali untuk menikmati Tari kecak.',
        'Kami membeli jeruk Bali dan pisang Ambon di pasar tradisional terdekat.',
        'Ayah membaca Surat Kabar Kompas sambil meminum secangkir Teh hangat.',
        'Semua peserta seleksi cpns wajib membawa kartu tanda peserta ujian.',
      ],
      summary:
        'Nama jabatan yang diikuti nama orang resmi ditulis kapital: Presiden Republik Indonesia Joko Widodo. Nama jenis buah tidak dikapitalisasi (jeruk bali, pisang ambon). Nama tarian tradisional kata tari dan jenis tidak dikapitalisasi kecuali nama diri.',
      perOptionExp: {
        a: 'Benar. Jabatan yang melekat pada nama diri ditulis dengan huruf kapital.',
        b: 'Salah. Tari kecak seharusnya tari kecak (bukan huruf kapital).',
        c: 'Salah. Jeruk bali dan pisang ambon adalah nama jenis, huruf kecil.',
        d: 'Salah. Surat kabar dan teh bukan nama diri.',
        e: 'Salah. CPNS adalah singkatan resmi yang wajib kapital.',
      },
      anchor: 'Bab_2#2.9',
    },
    {
      subtopic: 'penulisan-kata-gabung-terikat',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Penulisan bentuk terikat yang BENAR sesuai kaidah tata bahasa bahasa Indonesia baku adalah...',
      correctAnswer: 'subunsur, pascasarjana, antarkota, dan tunawisma',
      distractors: [
        'sub unsur, pasca sarjana, antar kota, dan tuna wisma',
        'sub-unsur, pasca-sarjana, antar-kota, dan tuna-wisma',
        'subUnsur, pascaSarjana, antarKota, dan tunaWisma',
        'sub_unsur, pasca_sarjana, antar_kota, dan tuna_wisma',
      ],
      summary:
        'Bentuk terikat (sub-, pasca-, antar-, tuna-, pra-, multi-, dsb.) ditulis serangkai langsung dengan kata dasar yang mengikutinya tanpa spasi atau tanda hubung.',
      perOptionExp: {
        a: 'Salah. Dipisah dengan spasi melanggar kaidah bentuk terikat.',
        b: 'Benar. Bentuk terikat wajib ditulis serangkai: pascasarjana, antarkota, subunsur.',
        c: 'Salah. Tanda hubung hanya digunakan jika diikuti kata yang diawali huruf kapital (antar-ASEAN).',
        d: 'Salah. CamelCase bukan konvensi ejaan bahasa Indonesia baku.',
        e: 'Salah. Underscore bukan tanda baca baku bahasa Indonesia.',
      },
      anchor: 'Bab_2#2.9',
    },
    {
      subtopic: 'kalimat-efektif-kelogisan',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Kalimat berikut yang memenuhi syarat sebagai KALIMAT EFEKTIF adalah...',
      correctAnswer:
        'Panitia mengumumkan bahwa pelaksanaan ujian SKD CPNS akan dimulai tepat pukul 08.00 WIB.',
      distractors: [
        'Bagi para peserta ujian yang membawa tas harap dititipkan di loker tempat penitipan barang.',
        'Untuk mempersingkat waktu, marilah kita segera memulai acara pembukaan ini.',
        'Dalam rapat itu membicarakan tentang peningkatan mutu pelayanan publik kantor dinas.',
        'Meskipun menghadapi kendala teknis jaringan, tetapi sistem aplikasi tetap berhasil dipulihkan.',
      ],
      summary:
        'Kalimat efektif harus memiliki subjek yang jelas, tidak ambigu, tidak mubazir kata (pleonasme), dan tidak menggunakan konjungsi ganda (meskipun... tetapi...).',
      perOptionExp: {
        a: 'Salah. Subjek tidak jelas karena diawali preposisi "Bagi", dan kata "para peserta" mubazir.',
        b: 'Salah. "Mempersingkat waktu" tidak logis (waktu tidak dapat dipersingkat, melainkan menghemat waktu).',
        c: 'Benar. Kalimat efektif dengan struktur S-P-O-K yang jelas dan logis.',
        d: 'Salah. Preposisi "Dalam" mengaburkan subjek, dan kata "tentang" setelah predikat transitif tidak baku.',
        e: 'Salah. Penggunaan konjungsi subordinatif ganda "meskipun ... tetapi" merusak struktur kalimat.',
      },
      anchor: 'Bab_2#2.9',
    },
    {
      subtopic: 'kata-baku-dan-tidak-baku',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Deretan kata di bawah ini yang SELURUHNYA merupakan kata baku menurut KBBI adalah...',
      correctAnswer: 'kuitansi, jadwal, kualitas, karier, dan autentik',
      distractors: [
        'kwitansi, jadual, kwalitas, karir, dan otentik',
        'kuitansi, jadual, kualitas, karier, dan otentik',
        'kwitansi, jadwal, kwalitas, karir, dan autentik',
        'kuitansi, jadwal, kualitas, karir, dan otentik',
      ],
      summary:
        'Bentuk baku menurut KBBI: kuitansi (bukan kwitansi), jadwal (bukan jadual), kualitas (bukan kwalitas), karier (bukan karir), autentik (bukan otentik).',
      perOptionExp: {
        a: 'Salah. Kwitansi, jadual, kwalitas, karir, otentik adalah bentuk tidak baku.',
        b: 'Salah. Jadual dan otentik tidak baku.',
        c: 'Salah. Kwitansi dan karir tidak baku.',
        d: 'Benar. Seluruh kata merupakan lema baku KBBI: kuitansi, jadwal, kualitas, karier, autentik.',
        e: 'Salah. Karir dan otentik tidak baku.',
      },
      anchor: 'Bab_2#2.9',
    },
    {
      subtopic: 'penggunaan-tanda-baca-titik-koma',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Penggunaan tanda titik koma (;) yang BENAR menurut kaidah EYD terdapat pada kalimat...',
      correctAnswer:
        'Hari sudah larut malam; para staf teknologi informasi masih tekun memantau pemulihan server.',
      distractors: [
        'Ibu membeli perlengkapan dapur; seperti wajan, panci, dan spatula.',
        'Jika tugas ini selesai; kami akan segera menyerahkannya kepada atasan.',
        'Semua peserta ujian hadir; kecuali peserta nomor antrean sembilan.',
        'Rapat ditunda; karena pimpinan dinas mendadak ada tugas ke luar kota.',
      ],
      summary:
        'Tanda titik koma (;) digunakan sebagai pengganti konjungsi untuk memisahkan bagian kalimat yang sejenis dan setara dalam kalimat majemuk setara.',
      perOptionExp: {
        a: 'Salah. Tidak boleh ditaruh sebelum kata perincian "seperti".',
        b: 'Salah. Anak kalimat di awal dipisahkan tanda koma, bukan titik koma.',
        c: 'Salah. Preposisi perkecualian tidak diawali titik koma.',
        d: 'Salah. Sebelum konjungsi sebab "karena" tidak menggunakan titik koma.',
        e: 'Benar. Memisahkan dua klausa majemuk setara yang tidak dihubungkan konjungsi.',
      },
      anchor: 'Bab_2#2.9',
    },
    {
      subtopic: 'penulisan-surat-dinas-resmi',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Dalam tata naskah dinas resmi instansi pemerintah, penulisan alamat tujuan surat yang BENAR sesuai kaidah bahasa Indonesia adalah...',
      correctAnswer:
        'Yth. Kepala Badan Kepegawaian Negara\nJalan Mayor Jenderal Sutoyo No. 12\nJakarta Timur',
      distractors: [
        'Kepada Yth. Bapak Kepala Badan Kepegawaian Negara\nJl. Mayjen Sutoyo No. 12\nJakarta Timur',
        'Kepada Yth. Kepala BKN\nJln. Mayjen Sutoyo 12\nJakarta Timur.',
        'Yth: Kepala Badan Kepegawaian Negara\nJalan Mayjen. Sutoyo No 12\nJakarta Timur',
        'Kepada: Yth. Kepala BKN Pusat\nDi Tempat',
      ],
      summary:
        'Kaidah alamat surat dinas: 1) Tidak menggunakan kata "Kepada", 2) Tidak menggunakan kata sapaan "Bapak/Ibu" jika diikuti nama jabatan, 3) Kata "Jalan" tidak disingkat "Jl./Jln.", 4) Tanpa tanda titik dua (:) setelah Yth, 5) Di akhir baris tidak diberi tanda titik.',
      perOptionExp: {
        a: 'Benar. Sesuai seluruh kaidah tata naskah dinas baku.',
        b: 'Salah. Pemborosan "Kepada Yth", singkatan "Jl.", dan penambahan sapaan "Bapak".',
        c: 'Salah. Menggunakan "Kepada", singkatan "Jln.", dan tanda titik di akhir baris.',
        d: 'Salah. Menggunakan titik dua setelah Yth.',
        e: 'Salah. Penggunaan frasa "Di Tempat" tidak baku.',
      },
      anchor: 'Bab_2#2.9',
    },
    {
      subtopic: 'makna-kata-konotasi-denotasi',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Kalimat manakah di bawah ini yang menggunakan kata bermakna DENOTASI (makna sebenarnya)?',
      correctAnswer:
        'Petugas kebersihan memotong dahan pohon yang patah dan menutupi jalan masuk kantor dinas.',
      distractors: [
        'Pejabat korup itu akhirnya harus merasakan pahitnya meja hijau pengadilan tipikor.',
        'Karyawan teladan tersebut menjadi anak emas pimpinan karena dedikasinya yang tinggi.',
        'Sikapnya yang tinggi hati membuat rekan kerjanya merasa enggan untuk berdiskusi.',
        'Kabar angin mengenai mutasi pejabat struktural itu meresahkan pegawai kantor.',
      ],
      summary:
        'Denotasi adalah makna lugas sebenarnya sesuai arti leksikal tanpa kiasan. Memotong dahan pohon bermakna harfiah tindakan fisik.',
      perOptionExp: {
        a: 'Salah. "Meja hijau" adalah konotasi pengadilan peradilan.',
        b: 'Benar. "Memotong dahan pohon" adalah makna fisik denotatif sebenarnya.',
        c: 'Salah. "Anak emas" adalah konotasi orang yang paling disayangi/diistimewakan.',
        d: 'Salah. "Tinggi hati" adalah konotasi sombong/angkuh.',
        e: 'Salah. "Kabar angin" adalah konotasi desas-desus rumor.',
      },
      anchor: 'Bab_2#2.9',
    },
    {
      subtopic: 'penulisan-unsur-serapan',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Penulisan kata serapan asing ke dalam bahasa Indonesia baku yang TEPAT adalah...',
      correctAnswer: 'standardisasi, efektivitas, sinkronisasi, dan hierarki',
      distractors: [
        'standarisasi, efektifitas, sinkronisir, dan hirarki',
        'standardisasi, efektifitas, sinkronisasi, dan hirarki',
        'standarisasi, efektivitas, sinkronisasi, dan hierarki',
        'standarisasi, efektivitas, sinkronisir, dan hierarkis',
      ],
      summary:
        'Penyerapan baku: standardization -> standardisasi (bukan standarisasi), effectiveness -> efektivitas (bukan efektifitas), synchronization -> sinkronisasi, hierarchy -> hierarki (bukan hirarki).',
      perOptionExp: {
        a: 'Salah. Standarisasi, efektifitas, hirarki adalah bentuk tidak baku.',
        b: 'Salah. Efektifitas dan hirarki tidak baku.',
        c: 'Benar. Seluruh penyerapan baku: standardisasi, efektivitas, sinkronisasi, hierarki.',
        d: 'Salah. Standarisasi tidak baku.',
        e: 'Salah. Standarisasi dan sinkronisir tidak baku.',
      },
      anchor: 'Bab_2#2.9',
    },
  ],

  // 10. Integritas & Anti-Korupsi (ID 018 s.d. 025)
  'twk-10-integritas-antikorupsi': [
    {
      subtopic: 'sembilan-nilai-integritas-kpk',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Komisi Pemberantasan Korupsi (KPK) merumuskan 9 (sembilan) Nilai Integritas yang dikelompokkan ke dalam tiga rumpun nilai (Jujur, Peduli, Mandiri, Disiplin, Tanggung Jawab, Kerja Keras, Sederhana, Berani, Adil). Tiga nilai yang termasuk dalam rumpun "Etos Kerja" adalah...',
      correctAnswer: 'Mandiri, Kerja Keras, dan Sederhana',
      distractors: [
        'Jujur, Disiplin, dan Tanggung Jawab',
        'Berani, Adil, dan Peduli',
        'Jujur, Berani, dan Adil',
        'Peduli, Ramah, dan Sabar',
      ],
      summary:
        'Tiga rumpun 9 Nilai Integritas KPK: 1) Rumpun Inti (Jujur, Disiplin, Tanggung Jawab), 2) Rumpun Etos Kerja (Mandiri, Kerja Keras, Sederhana), 3) Rumpun Sikap (Berani, Peduli, Adil).',
      perOptionExp: {
        a: 'Benar. Rumpun Etos Kerja terdiri atas Mandiri, Kerja Keras, dan Sederhana.',
        b: 'Salah. Rumpun Inti terdiri dari Jujur, Disiplin, dan Tanggung Jawab.',
        c: 'Salah. Rumpun Sikap terdiri dari Berani, Peduli, dan Adil.',
        d: 'Salah. Gabungan nilai inti dan sikap.',
        e: 'Salah. Ramah dan sabar bukan bagian dari 9 nilai integritas resmi KPK.',
      },
      anchor: 'Bab_2#2.10',
    },
    {
      subtopic: 'definisi-gratifikasi-pasal-12b',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Berdasarkan Pasal 12B UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, apa yang dimaksud dengan Gratifikasi yang wajib dilaporkan oleh pegawai negeri atau penyelenggara negara?',
      correctAnswer:
        'Pemberian dalam arti luas, meliputi pemberian uang, barang, rabat (diskon), komisi, pinjaman tanpa bunga, tiket perjalanan, fasilitas penginapan, dan fasilitas lainnya',
      distractors: [
        'Gaji pokok bulanan dan tunjangan kinerja resmi yang ditransfer oleh bendahara dinas',
        'Hadiah ulang tahun dari anak kandung yang dibeli menggunakan uang tabungan pribadinya',
        'Ganti rugi uang perjalanan dinas resmi yang telah diverifikasi sesuai bukti riil kuitansi',
        'Pemberian honor narasumber yang telah dipotong pajak sesuai pagu anggaran resmi DIPA',
      ],
      summary:
        'Pasal 12B UU 20/2001 mendefinisikan gratifikasi dalam arti luas yang berhubungan dengan jabatan dan berlawanan dengan kewajiban atau tugas penerima.',
      perOptionExp: {
        a: 'Salah. Gaji dan tukin adalah hak kedinasan yang sah.',
        b: 'Benar. Gratifikasi didefinisikan secara komprehensif dalam arti luas mencakup uang, fasilitas, dan komisi.',
        c: 'Salah. Hadiah keluarga sedarah dalam lingkup privat wajar tidak berhubungan dengan jabatan kedinasan.',
        d: 'Salah. Penggantian biaya riil dinas adalah hak operasional.',
        e: 'Salah. Honor narasumber resmi sesuai standar biaya masukan sah.',
      },
      anchor: 'Bab_2#2.10',
    },
    {
      subtopic: 'batas-waktu-lapor-gratifikasi',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Seorang ASN menerima bingkisan parsel berharga mewah dari rekanan proyek pemenang tender pengadaan server. Berapa batas waktu maksimal bagi ASN tersebut untuk melaporkan penerimaan gratifikasi tersebut kepada KPK agar tidak dianggap sebagai suap?',
      correctAnswer: '30 hari kerja terhitung sejak tanggal gratifikasi tersebut diterima',
      distractors: [
        '7 hari kerja terhitung sejak tanggal penyerahan barang',
        '14 hari kalender terhitung sejak barang diterima',
        '60 hari kalender terhitung sejak akhir tahun anggaran',
        '90 hari kerja setelah proyek selesai dikerjakan',
      ],
      summary:
        'Pasal 12C UU 20/2001 menyatakan ketentuan pidana gratifikasi tidak berlaku jika penerima melaporkan gratifikasi kepada KPK paling lambat 30 hari kerja.',
      perOptionExp: {
        a: 'Salah. Batas 7 hari adalah batas pelaporan internal UPG instansi di beberapa kementerian.',
        b: 'Salah. Batas undang-undang adalah 30 hari kerja, bukan 14 hari kalender.',
        c: 'Benar. Pasal 12C menetapkan batas pelaporan resmi ke KPK adalah 30 hari kerja.',
        d: 'Salah. Terlalu lama melewati batas aman hukum.',
        e: 'Salah. Melebihi ketentuan perundang-undangan.',
      },
      anchor: 'Bab_2#2.10',
    },
    {
      subtopic: 'tujuh-tipologi-tipikor-uu-tipikor',
      difficulty: 'sulit',
      keyLetter: 'd',
      stem: 'Undang-Undang Tindak Pidana Korupsi (UU No. 31/1999 jo UU No. 20/2001) mengelompokkan 30 bentuk perbuatan korupsi ke dalam 7 (tujuh) Tipologi Delik Utama. Manakah di bawah ini yang merupakan salah satu dari tujuh tipologi tersebut?',
      correctAnswer: 'Perbuatan Curang (Fraudulent Act)',
      distractors: [
        'Keterlambatan masuk kantor pegawai negeri',
        'Pelanggaran kode pakaian seragam kerja dinas',
        'Penyalahgunaan kendaraan dinas untuk belanja akhir pekan',
        'Kegagalan mencapai target kinerja tahunan organisasi',
      ],
      summary:
        'Tujuh tipologi korupsi: 1) Merugikan keuangan negara, 2) Suap-menyuap, 3) Penggelapan dalam jabatan, 4) Pemerasan, 5) Perbuatan curang, 6) Benturan kepentingan dalam pengadaan, 7) Gratifikasi.',
      perOptionExp: {
        a: 'Salah. Keterlambatan adalah pelanggaran disiplin kerja PNS (PP 94/2021).',
        b: 'Salah. Seragam kerja adalah tata tertib kantor dinas.',
        c: 'Salah. Ini pelanggaran etika aset dinas ringan.',
        d: 'Benar. Perbuatan curang adalah satu dari 7 tipologi delik korupsi dalam UU Tipikor.',
        e: 'Salah. Capaian target kinerja adalah evaluasi kompetensi manajerial.',
      },
      anchor: 'Bab_2#2.10',
    },
    {
      subtopic: 'whistleblowing-system-wbs',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Mekanisme internal instansi yang dirancang untuk menerima, memproses, menindaklanjuti laporan dugaan korupsi, serta memberikan perlindungan kerahasiaan identitas bagi pelapor internal disebut...',
      correctAnswer: 'Whistleblowing System (WBS)',
      distractors: [
        'Sistem Pengendalian Intern Pemerintah (SPIP)',
        'Laporan Harta Kekayaan Penyelenggara Negara (LHKPN)',
        'Unit Pengendalian Gratifikasi (UPG)',
        'Zona Integritas Wilayah Bebas dari Korupsi (WBK)',
      ],
      summary:
        'Whistleblowing System (WBS) adalah sarana pelaporan dugaan tindak pidana korupsi oleh pegawai internal dengan jaminan perlindungan identitas saksi pelapor.',
      perOptionExp: {
        a: 'Salah. SPIP adalah sistem manajemen pengendalian risiko operasional pemerintah.',
        b: 'Salah. LHKPN adalah laporan kepemilikan aset pejabat publik.',
        c: 'Salah. UPG adalah unit teknis penerima laporan pemberian gratifikasi.',
        d: 'Salah. WBK adalah predikat akreditasi unit kerja reformasi birokrasi.',
        e: 'Benar. WBS adalah sistem pelaporan pelanggaran dengan proteksi kerahasiaan pelapor.',
      },
      anchor: 'Bab_2#2.10',
    },
    {
      subtopic: 'benturan-kepentingan-conflict-of-interest',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Seorang pejabat pembuat komitmen (PPK) menunjuk perusahaan percetakan milik adik kandungnya sebagai pemenang langsung proyek buku pedoman dinas tanpa lelang transparan. Situasi pelanggaran etika ini dikategorikan sebagai...',
      correctAnswer: 'Benturan Kepentingan (Conflict of Interest)',
      distractors: [
        'Kekhilafan administratif tanpa sengaja',
        'Efisiensi birokrasi percepatan serapan anggaran',
        'Pemberian subsidi keluarga kurang mampu',
        'Solidaritas kekeluargaan yang dibenarkan adat',
      ],
      summary:
        'Benturan kepentingan terjadi ketika seorang pejabat publik memiliki kepentingan pribadi/keluarga yang mempengaruhi netralitas dan kualitas keputusannya.',
      perOptionExp: {
        a: 'Benar. Menunjuk usaha keluarga sendiri adalah bentuk benturan kepentingan dalam pengadaan.',
        b: 'Salah. Penunjukan langsung keluarga bukan kekhilafan, melainkan kesengajaan nepotisme.',
        c: 'Salah. Melanggar hukum tidak dapat dibenarkan atas nama efisiensi.',
        d: 'Salah. Pengadaan dinas bukan program bansos keluarga.',
        e: 'Salah. Hukum positif melarang nepotisme primordial dalam tata kelola uang negara.',
      },
      anchor: 'Bab_2#2.10',
    },
    {
      subtopic: 'kewajiban-lhkpn-asn',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Penyelenggara negara dan pejabat strategis wajib melaporkan harta kekayaannya secara berkala melalui instrumen e-LHKPN ke Komisi Pemberantasan Korupsi dengan tujuan...',
      correctAnswer:
        'Menjamin transparansi kepemilikan aset, mencegah perolehan kekayaan tidak sah (illicit enrichment), dan menegakkan akuntabilitas publik',
      distractors: [
        'Menentukan besaran pajak penghasilan yang akan disita langsung oleh KPK',
        'Memamerkan prestasi kesuksesan finansial pejabat kepada khalayak umum',
        'Menyeleksi pejabat yang berhak mendapatkan tambahan modal pinjaman bank pemerintah',
        'Mengurangi jumlah kepemilikan tabungan pribadi pejabat menjadi nol rupiah',
      ],
      summary:
        'LHKPN adalah instrumen transparansi untuk mengawasi kejujuran dan integritas perolehan kekayaan pejabat negara agar terhindar dari tindak pidana korupsi.',
      perOptionExp: {
        a: 'Salah. KPK bukan lembaga pemungut pajak negara (itu wewenang Ditjen Pajak).',
        b: 'Benar. LHKPN bertujuan menegakkan transparansi dan mencegah penumpukan kekayaan haram.',
        c: 'Salah. LHKPN bukan ajang pamer kekayaan (hedonisme).',
        d: 'Salah. LHKPN bukan jaminan aplikasi kredit perbankan.',
        e: 'Salah. LHKPN tidak melarang kepemilikan aset sah yang wajar.',
      },
      anchor: 'Bab_2#2.10',
    },
    {
      subtopic: 'predikat-wbk-wbbm',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Dalam pembangunan Zona Integritas (ZI) menuju Wilayah Bebas dari Korupsi (WBK) dan Wilayah Birokrasi Bersih dan Melayani (WBBM), unit kerja instansi pemerintah dinilai pada enam area perubahan, salah satunya adalah penguatan...',
      correctAnswer: 'Akuntabilitas Kinerja dan Pengawasan',
      distractors: [
        'Kekuasaan pimpinan unit kerja agar tidak dapat diaudit',
        'Anggaran belanja dinas tanpa pertanggungjawaban',
        'Pemberian honorarium tambahan non-tata usaha',
        'Pembatasan akses informasi publik bagi wartawan',
      ],
      summary:
        'Enam area perubahan Zona Integritas: 1) Manajemen Perubahan, 2) Penataan Tatalaksana, 3) Penataan Sistem Manajemen SDM, 4) Penguatan Akuntabilitas Kinerja, 5) Penguatan Pengawasan, 6) Peningkatan Kualitas Pelayanan Publik.',
      perOptionExp: {
        a: 'Salah. ZI justru membatasi kekuasaan absolut pimpinan dengan transparansi.',
        b: 'Salah. Seluruh belanja wajib dipertanggungjawabkan.',
        c: 'Benar. Penguatan Akuntabilitas Kinerja dan Pengawasan adalah dua dari enam pilar ZI.',
        d: 'Salah. Honor siluman melanggar integritas.',
        e: 'Salah. Menutup akses publik bertentangan dengan pilar pelayanan publik prima.',
      },
      anchor: 'Bab_2#2.10',
    },
  ],
};
