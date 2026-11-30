export interface RawQuestionItem {
  subtopic: string;
  difficulty: 'mudah' | 'sedang' | 'sulit';
  keyLetter: 'a' | 'b' | 'c' | 'd' | 'e';
  stem: string;
  correctAnswer: string;
  distractors: [string, string, string, string];
  summary: string;
  perOptionExp: Record<'a' | 'b' | 'c' | 'd' | 'e', string>;
  anchor: string;
  targetSeconds?: number;
}

export const TWK_TOPICS_QUESTIONS: Record<string, RawQuestionItem[]> = {
  'twk-01-pancasila': [
    {
      subtopic: 'pengamalan-sila-1',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Seorang ASN IT ditugaskan memelihara server pada hari besar keagamaan rekan kerjanya. Sikap yang paling mencerminkan pengamalan Sila Pertama Pancasila adalah...',
      correctAnswer:
        'Bersedia bertukar jadwal piket pemeliharaan secara sukarela untuk menghormati hak ibadah rekan kerja',
      distractors: [
        'Menolak tugas pemeliharaan karena menganggap hari libur keagamaan berlaku mutlak untuk seluruh pegawai tanpa kecuali',
        'Meminta rekan kerja yang sedang merayakan hari besar untuk tetap hadir membantu pemantauan sistem dari rumah',
        'Menyerahkan tanggung jawab pemeliharaan server sepenuhnya kepada staf outsourcing tanpa pengawasan',
        'Meminta kompensasi finansial berlipat sebelum bersedia menjalankan tugas dinas pemeliharaan',
      ],
      summary:
        'Sila Pertama menekankan toleransi dan penghormatan terhadap kebebasan menjalankan ibadah dan perayaan keagamaan rekan kerja.',
      perOptionExp: {
        a: 'Menolak tugas dinas tanpa kompromi mengabaikan kelangsungan layanan publik kritis.',
        b: 'Sikap proaktif bertukar jadwal piket menghargai hak beribadah rekan kerja sesuai nilai ketuhanan.',
        c: 'Memaksa rekan yang merayakan hari besar untuk bekerja melanggar prinsip toleransi beragama.',
        d: 'Lepas tangan kepada outsourcing tanpa pengawasan melanggar akuntabilitas kedinasan ASN.',
        e: 'Menuntut kompensasi berlebih mencerminkan orientasi materi daripada pengabdian toleran.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'pengamalan-sila-2',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Dalam perancangan aplikasi bantuan sosial, tim pengembang menemukan adanya potensi diskriminasi algoritma terhadap kelompok masyarakat rentan. Tindakan yang mencerminkan Sila Kedua Pancasila adalah...',
      correctAnswer:
        'Mengkalibrasi ulang parameter algoritma agar adil, inklusif, dan tidak membedakan latar belakang sosial penerima hak',
      distractors: [
        'Melanjutkan peluncuran aplikasi apa adanya dengan pertimbangan efisiensi waktu penyelesaian proyek sistem',
        'Menghapus fitur verifikasi kelayakan otomatis dan mengalihkan seluruh validasi manual kepada pejabat lokal',
        'Menyembunyikan temuan bias data tersebut dari laporan uji kelayakan sistem demi menjaga reputasi instansi',
        'Membatasi akses pendaftaran aplikasi hanya untuk warga yang memiliki perangkat ponsel pintar tipe terbaru',
      ],
      summary:
        'Sila Kedua menjamin perlakuan yang adil, manusiawi, dan tidak diskriminatif terhadap seluruh warga negara.',
      perOptionExp: {
        a: 'Membiarkan bias algoritma melanggar prinsip keadilan dan kemanusiaan yang beradab.',
        b: 'Menghapus otomatisasi secara total menimbulkan inefisiensi tanpa menyelesaikan akar masalah teknis.',
        c: 'Mengkalibrasi ulang algoritma memastikan perlakuan setara dan adil bagi seluruh lapisan masyarakat.',
        d: 'Menutup-nutupi kelemahan sistem bertentangan dengan prinsip transparansi dan kejujuran ilmiah.',
        e: 'Membatasi spesifikasi perangkat mendiskriminasi masyarakat ekonomi menengah ke bawah.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'pengamalan-sila-3',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Saat terjadi insiden siber yang menyerang basis data kependudukan nasional, sikap ASN IT yang berlandaskan Sila Ketiga Pancasila adalah...',
      correctAnswer:
        'Mengutamakan koordinasi tanggap darurat dan keselamatan data nasional di atas ego sektoral institusi sendiri',
      distractors: [
        'Menyalahkan unit kerja instansi lain di media sosial untuk melepaskan diri dari tuntutan publik',
        'Menutup akses komunikasi data secara sepihak tanpa memberitahu lembaga pengelola keamanan siber negara',
        'Menunggu arahan tertulis berbelit-belit sementara kebocoran data terus berlangsung secara masif',
        'Mengarsipkan data cadangan di server pribadi yang tidak terdaftar demi keamanan data unit sendiri',
      ],
      summary:
        'Sila Ketiga mengamanatkan persatuan bangsa dan menolak ego sektoral demi keutuhan serta keselamatan nasional.',
      perOptionExp: {
        a: 'Sinergi tanggap darurat lintas instansi menomorsatukan persatuan dan keutuhan keamanan negara.',
        b: 'Menyalahkan pihak lain mencederai soliditas aparatur negara dalam menghadapi krisis.',
        c: 'Memutus koordinasi memperlambat langkah penanganan insiden siber terpadu.',
        d: 'Pasif menunggu birokrasi saat darurat mengorbankan kepentingan publik yang lebih besar.',
        e: 'Menyimpan data dinas di server pribadi ilegal melanggar hukum dan protokol keamanan informasi.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'pengamalan-sila-4',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Dalam forum koordinasi SPBE, terjadi perdebatan hangat mengenai pemilihan framework perangkat lunak standar. Sikap yang selaras dengan Sila Keempat Pancasila adalah...',
      correctAnswer:
        'Mengedepankan musyawarah berbasis kajian teknis objektif dan menghargai konsensus bersama secara bertanggung jawab',
      distractors: [
        'Memaksakan framework pilihan sendiri dengan ancaman tidak akan ikut serta dalam proses pengkodean',
        'Membiarkan rapat berlarut-larut tanpa keputusan hingga batas waktu proyek berakhir secara mandek',
        'Mengambil keputusan voting kilat tanpa memberi kesempatan penjelasan bagi opsi alternatif yang kredibel',
        'Menyerahkan keputusan sepihak kepada vendor eksternal tanpa mempertimbangkan kedaulatan teknologi instansi',
      ],
      summary:
        'Sila Keempat mengedepankan musyawarah yang dipimpin oleh hikmat kebijaksanaan demi mencapai mufakat.',
      perOptionExp: {
        a: 'Egoisme dan ancaman memboikot bertentangan dengan semangat kekeluargaan permusyawaratan.',
        b: 'Berlarut-larut tanpa hasil menunjukkan ketiadaan kepemimpinan bijaksana.',
        c: 'Voting tanpa telaah mendalam mengabaikan substansi kebenaran teknis.',
        d: 'Musyawarah berbasis kajian objektif mencerminkan kebijaksanaan dalam permusyawaratan perwakilan.',
        e: 'Melepas kedaulatan teknologi kepada vendor swasta merugikan kepentingan negara jangka panjang.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'pengamalan-sila-5',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Pemerataan fasilitas laboratorium komputer dan koneksi internet di sekolah-sekolah perbatasan adalah wujud pengamalan Sila Kelima Pancasila karena...',
      correctAnswer:
        'Menjamin keadilan sosial bagi seluruh generasi bangsa untuk memperoleh sarana belajar setara',
      distractors: [
        'Mendorong penjualan produk gawai dari produsen multinasional tertentu di daerah pedesaan',
        'Merupakan syarat administratif belaka agar instansi memperoleh penghargaan dari organisasi internasional',
        'Dapat dijadikan sumber pendapatan retribusi daerah baru bagi pemerintah kabupaten setempat',
        'Mengurangi beban anggaran pusat dengan membebankan biaya pemeliharaan mandiri pada warga setempat',
      ],
      summary:
        'Sila Kelima menjamin hak keadilan sosial dan pemerataan akses pendidikan serta teknologi bagi segenap warga.',
      perOptionExp: {
        a: 'Pemerataan adalah amanat keadilan konstitusional, bukan ajang komersialisasi merek gawai.',
        b: 'Kewajiban negara berakar pada nilai luhur Pancasila, bukan sekadar mengejar piagam penghargaan.',
        c: 'Fasilitas pendidikan dasar adalah layanan publik gratis, bukan obyek retribusi komersial.',
        d: 'Membebani warga tidak mampu di perbatasan bertolak belakang dengan keadilan sosial.',
        e: 'Keadilan sosial terwujud nyata saat anak-anak di daerah perbatasan menikmati akses belajar setara.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'sejarah-piagam-jakarta',
      difficulty: 'sulit',
      keyLetter: 'b',
      stem: 'Penghapusan tujuh kata dalam Piagam Jakarta pada tanggal 18 Agustus 1945 oleh para pendiri bangsa menunjukkan bahwa...',
      correctAnswer:
        'Para pendiri bangsa memiliki kebesaran jiwa dan kenegarawanan demi persatuan Republik Indonesia',
      distractors: [
        'Terjadi intervensi militer asing yang memaksa penyeragaman ideologi negara',
        'Para tokoh Islam tidak peduli dengan nilai-nilai syariat dalam kehidupan pribadi dan bermasyarakat',
        'Konstitusi negara disusun secara tergesa-gesa tanpa melalui perdebatan konseptual yang matang',
        'Sistem pemerintahan federal resmi disepakati untuk menggantikan cita-cita negara kesatuan',
      ],
      summary:
        'Penghapusan tujuh kata menunjukkan kenegarawanan para tokoh bangsa demi merekatkan persatuan dari barat hingga timur.',
      perOptionExp: {
        a: 'Keputusan murni hasil musyawarah kenegarawanan putra bangsa, bukan desakan kekuatan asing.',
        b: 'Kebesaran jiwa para pendiri bangsa berhasil menyelamatkan persatuan bangsa majemuk sejak hari pertama kemerdekaan.',
        c: 'Tokoh Islam justru menunjukkan teladan pengorbanan tertinggi demi kemaslahatan persatuan nasional.',
        d: 'Perdebatan BPUPK dan PPKI berlangsung sangat mendalam, filosofis, dan komprehensif.',
        e: 'Konsensus para pendiri bangsa secara konsisten adalah bentuk Negara Kesatuan Republik Indonesia.',
      },
      anchor: 'Bab_2#2.4',
    },
    {
      subtopic: 'ideologi-terbuka',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Sebagai ideologi terbuka, dimensi fleksibilitas Pancasila bermakna bahwa...',
      correctAnswer:
        'Pancasila memiliki keluwesan merespons tantangan zaman melalui penafsiran instrumental dan praksis tanpa mengubah nilai dasarnya',
      distractors: [
        'Sila-sila dalam Pancasila dapat diganti sewaktu-waktu melalui keputusan menteri hukum',
        'Pancasila dapat digabungkan dengan paham komunisme dan liberalisme menjadi ideologi campuran',
        'Masyarakat bebas melanggar ketentuan hukum asalkan memiliki niat subjektif yang baik',
        'Pemerintah berwenang membubarkan lembaga negara tanpa dasar mekanisme konstitusi formal',
      ],
      summary:
        'Dimensi fleksibilitas ideologi terbuka memampukan adaptasi perkembangan Iptek dan zaman melalui nilai instrumental.',
      perOptionExp: {
        a: 'Nilai dasar Pancasila bersifat tetap dan tidak boleh diubah oleh pejabat manapun.',
        b: 'Pancasila memiliki kepribadian luhur tersendiri dan menolak paham ateisme maupun individualisme ekstrem.',
        c: 'Keluwesan instrumental memungkinkan regulasi SPBE dan UU siber tumbuh berlandaskan nilai dasar luhur bangsa.',
        d: 'Ketaatan pada hukum positif adalah cerminan keteraturan bangsa beradab.',
        e: 'Penyelenggaraan negara wajib patuh pada batas-batas kewenangan konstitusi.',
      },
      anchor: 'Bab_2#2.4',
    },
  ],

  'twk-02-uud-1945-amendemen': [
    {
      subtopic: 'kedaulatan-rakyat-hukum',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'UUD 1945 Pasal 1 ayat (2) hasil amendemen menyatakan: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar". Makna pasal ini adalah...',
      correctAnswer:
        'Kedaulatan rakyat tidak lagi dilaksanakan sepenuhnya oleh MPR, melainkan diatur melalui mekanisme pembagian kekuasaan konstitusi',
      distractors: [
        'MPR tetap menjadi lembaga tertinggi negara pemegang mandat tunggal kedaulatan rakyat',
        'Rakyat bebas mengambil alih gedung pemerintahan sewaktu-waktu tanpa mekanisme hukum perwakilan',
        'Presiden dapat membubarkan Dewan Perwakilan Rakyat apabila terjadi kebuntuan politik legislasi',
        'Kekuasaan kehakiman berada di bawah kendali pengawasan langsung kementerian hukum eksekutif',
      ],
      summary:
        'Pasal 1 ayat (2) menggeser konsep supremasi parlemen (MPR) menuju supremasi konstitusi (konstitusionalisme).',
      perOptionExp: {
        a: 'Supremasi konstitusi menggantikan konsep lembaga tertinggi negara sehingga check and balances berjalan efektif.',
        b: 'Sebelum amendemen, kedaulatan dilakukan sepenuhnya oleh MPR; pasca-amendemen menurut UUD.',
        c: 'Kedaulatan rakyat disalurkan melalui mekanisme konstitusi dan pemilu yang sah.',
        d: 'Presiden tidak dapat membubarkan atau membekukan DPR (Pasal 7C UUD 1945).',
        e: 'Kekuasaan kehakiman adalah kekuasaan yang merdeka dan bebas dari campur tangan eksekutif (Pasal 24 ayat 1).',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'tahapan-amendemen',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Pembatasan masa jabatan Presiden dan Wakil Presiden maksimal dua periode masa jabatan (5 tahun x 2) disahkan pada...',
      correctAnswer: 'Amendemen Pertama UUD 1945 pada Sidang Umum MPR tahun 1999 (Pasal 7)',
      distractors: [
        'Amendemen Kedua UUD 1945 pada Sidang Tahunan MPR tahun 2000',
        'Amendemen Ketiga UUD 1945 pada Sidang Tahunan MPR tahun 2001',
        'Amendemen Keempat UUD 1945 pada Sidang Tahunan MPR tahun 2002',
        'Dekret Presiden 5 Juli 1959 di hadapan parlemen',
      ],
      summary:
        'Pasal 7 UUD 1945 diamendemen pertama kali pada tahun 1999 untuk mencegah kekuasaan kepresidenan tanpa batas.',
      perOptionExp: {
        a: 'Amendemen Kedua tahun 2000 berfokus pada bab HAM, Pemda, DPR, dan Hankam.',
        b: 'Amendemen Ketiga tahun 2001 berfokus pada Lembaga Kepresidenan, MK, KY, BPK, Pemilu.',
        c: 'Amendemen Keempat tahun 2002 berfokus pada komposisi MPR, DPD, Pendidikan, dan Perekonomian.',
        d: 'Pasal 7 diamendemen pada Perubahan Pertama tahun 1999: dapat dipilih kembali hanya untuk satu kali masa jabatan.',
        e: 'Dekret Presiden 1959 mengembalikan ke naskah asli UUD 1945 yang belum membatasi masa jabatan.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'hak-asasi-manusia',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Hak warga negara untuk berkomunikasi dan memperoleh informasi untuk mengembangkan pribadi dan lingkungan sosialnya dijamin dalam UUD 1945 Pasal...',
      correctAnswer: 'Pasal 28F',
      distractors: ['Pasal 28A', 'Pasal 28C', 'Pasal 28G', 'Pasal 28I'],
      summary:
        'Pasal 28F menjamin hak berkomunikasi, memperoleh, mengolah, dan menyampaikan informasi menggunakan segala saluran.',
      perOptionExp: {
        a: 'Pasal 28A mengatur hak untuk hidup dan mempertahankan kehidupannya.',
        b: 'Pasal 28C mengatur hak mengembangkan diri melalui pemenuhan kebutuhan dasar dan pendidikan.',
        c: 'Pasal 28F secara khusus menjadi fondasi konstitusional hak akses informasi dan teknologi digital.',
        d: 'Pasal 28G mengatur hak perlindungan diri pribadi, kehormatan, dan rasa aman dari ancaman.',
        e: 'Pasal 28I mengatur hak-hak asasi yang tidak dapat dikurangi dalam keadaan apapun (non-derogable rights).',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'perekonomian-nasional',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Sistem perekonomian nasional Indonesia berlandaskan demokrasi ekonomi dengan prinsip efisiensi berkeadilan sebagaimana diatur dalam UUD 1945 Pasal 33 ayat (1) disusun sebagai...',
      correctAnswer: 'Usaha bersama berdasar atas asas kekeluargaan',
      distractors: [
        'Sistem pasar bebas tanpa intervensi dan kendali regulasi negara',
        'Monopoli penuh aparatur pemerintah terhadap seluruh sektor industri',
        'Kepemilikan modal tunggal oleh konglomerasi korporasi swasta',
        'Sistem pertukaran barter antarpulau secara tertutup',
      ],
      summary:
        'Pasal 33 ayat (1) menegaskan perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan.',
      perOptionExp: {
        a: 'Pasar bebas murni tanpa kendali bertentangan dengan asas demokrasi ekonomi Pancasila.',
        b: 'Teks konstitusi menyatakan perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan.',
        c: 'Monopoli mutlak mematikan inisiatif kreatif ekonomi rakyat.',
        d: 'Konsentrasi modal pada segelintir elit memicu ketimpangan sosial tajam.',
        e: 'Sistem barter tertutup tidak relevan dengan perdagangan ekonomi terbuka modern berkeadilan.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'anggaran-pendidikan',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Alokasi anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD bertujuan untuk memajukan ilmu pengetahuan dan teknologi dengan...',
      correctAnswer:
        'Menjunjung tinggi nilai-nilai agama dan persatuan bangsa untuk kemajuan peradaban (Pasal 31 ayat 5)',
      distractors: [
        'Menghapuskan seluruh kurikulum ilmu sosial dan sejarah kebangsaan',
        'Mengutamakan sertifikasi komersial berbiaya mahal bagi seluruh guru dan dosen',
        'Membiayai proyek politik instansi pendidikan tanpa audit pertanggungjawaban',
        'Membatasi riset teknologi hanya pada bidang militer dan persenjataan',
      ],
      summary:
        'Pasal 31 ayat (5) mengamanatkan pemerintah memajukan Iptek dengan menjunjung tinggi nilai agama dan persatuan bangsa.',
      perOptionExp: {
        a: 'Pendidikan nasional mengintegrasikan Iptek dengan budi pekerti dan sejarah kebangsaan.',
        b: 'Sertifikasi guru bertujuan meningkatkan kompetensi pedagogis, bukan komersialisasi.',
        c: 'Seluruh dana APBN pendidikan wajib dikelola secara akuntabel dan diaudit BPK.',
        d: 'Riset mencakup seluruh aspek peradaban, termasuk ketahanan pangan, kesehatan, dan TI.',
        e: 'Konstitusi secara tegas memadukan kemajuan Iptek dengan keluhuran nilai agama dan persatuan bangsa.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'kewenangan-perubahan-uud',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Berdasarkan Pasal 37 UUD 1945, usul perubahan pasal-pasal UUD dapat diagendakan dalam sidang MPR apabila diajukan oleh sekurang-kurangnya...',
      correctAnswer:
        '1/3 dari jumlah anggota MPR dan dihadiri oleh sekurang-kurangnya 2/3 dari jumlah anggota MPR',
      distractors: [
        '1/2 dari jumlah anggota DPR dan dihadiri oleh seluruh pimpinan partai politik',
        '1/4 dari jumlah anggota DPD dan disetujui langsung oleh Mahkamah Konstitusi',
        'Seluruh anggota dewan kabinet kepresidenan dalam sidang paripurna',
        'Mayoritas mutlak 3/4 dari seluruh gubernur provinsi di Indonesia',
      ],
      summary:
        'Pasal 37: usul diajukan min 1/3 anggota MPR, sidang dihadiri min 2/3 anggota, putusan diambil min 50%+1 seluruh anggota.',
      perOptionExp: {
        a: 'Syarat usul adalah 1/3 dari jumlah anggota MPR secara tertulis.',
        b: 'Kewenangan amendemen ada pada MPR, bukan persetujuan sepihak MK.',
        c: 'Pasal 37 ayat (1) dan (3) mengatur kuorum usul 1/3 dan kuorum kehadiran 2/3 anggota MPR.',
        d: 'Kabinet eksekutif tidak memiliki hak konstitusional mengubah naskah UUD.',
        e: 'Gubernur daerah memimpin eksekutif daerah, sedangkan kewenangan amendemen konstitusi berada pada MPR.',
      },
      anchor: 'Bab_2#2.5',
    },
    {
      subtopic: 'pasal-7c-presiden-dpr',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Salah satu perbaikan mendasar dalam ketatanegaraan Indonesia pasca-amendemen untuk mencegah kembalinya otoritarianisme adalah adanya ketentuan Pasal 7C UUD 1945 yang menyatakan...',
      correctAnswer: 'Presiden tidak dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat',
      distractors: [
        'DPR memiliki kekuasaan mutlak mencopot menteri kabinet tanpa persetujuan Presiden',
        'Presiden dapat menjabat tanpa batasan periode asalkan terpilih dalam pemilu langsung',
        'Mahkamah Agung berhak membatalkan hasil pemilihan umum kepala daerah secara sepihak',
        'Panglima TNI memegang hak veto terhadap setiap rancangan undang-undang anggaran',
      ],
      summary:
        'Pasal 7C menjamin kedudukan DPR tidak dapat dibubarkan oleh Presiden, mengakhiri preseden masa lalu.',
      perOptionExp: {
        a: 'Pasal 7C secara tegas melarang Presiden membekukan atau membubarkan DPR sebagai mitra sejajar.',
        b: 'Menteri diangkat dan diberhentikan oleh Presiden karena kabinet bertanggung jawab kepada Presiden.',
        c: 'Masa jabatan Presiden dibatasi secara ketat maksimal dua periode (Pasal 7).',
        d: 'Sengketa pemilu kepala daerah menjadi kewenangan peradilan sesuai mandat undang-undang.',
        e: 'TNI tunduk pada supremasi sipil dan kebijakan politik negara.',
      },
      anchor: 'Bab_2#2.5',
    },
  ],

  'twk-03-lembaga-negara': [
    {
      subtopic: 'mahkamah-konstitusi',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Lembaga yudikatif yang berwenang menguji undang-undang terhadap Undang-Undang Dasar 1945 (judicial review) adalah...',
      correctAnswer: 'Mahkamah Konstitusi (Pasal 24C ayat 1)',
      distractors: [
        'Mahkamah Agung Republik Indonesia',
        'Komisi Yudisial Republik Indonesia',
        'Dewan Perwakilan Rakyat Komisi III',
        'Badan Pembinaan Hukum Nasional',
      ],
      summary:
        'Mahkamah Konstitusi menguji UU terhadap UUD, sedangkan Mahkamah Agung menguji peraturan di bawah UU terhadap UU.',
      perOptionExp: {
        a: 'Mahkamah Agung menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang.',
        b: 'Komisi Yudisial mengusulkan Hakim Agung dan menjaga kode etik perilaku hakim.',
        c: 'Mahkamah Konstitusi memegang kewenangan menguji konstitusionalitas undang-undang terhadap UUD 1945.',
        d: 'DPR memegang kekuasaan membentuk undang-undang, bukan menguji keabsahan normanya di persidangan.',
        e: 'BPHN adalah unit di kementerian eksekutif yang membidangi perencanaan dan pembinaan hukum.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'komisi-yudisial',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Tugas pokok Komisi Yudisial (KY) sebagaimana diatur dalam Pasal 24B UUD 1945 adalah...',
      correctAnswer:
        'Mengusulkan pengangkatan hakim agung dan menjaga kehormatan, keluhuran martabat, serta perilaku hakim',
      distractors: [
        'Mengadili perkara tindak pidana korupsi yang dilakukan oleh pejabat tinggi negara',
        'Menetapkan vonis hukuman kasasi terhadap sengketa perdata masyarakat',
        'Memeriksa laporan keuangan kementerian dan lembaga negara secara berkala',
        'Mengawasi jalannya pemilihan umum komisioner Komisi Pemberantasan Korupsi',
      ],
      summary:
        'Pasal 24B UUD 1945 mengatur KY sebagai lembaga mandiri yang mengusulkan Hakim Agung dan menegakkan etika kehakiman.',
      perOptionExp: {
        a: 'Pengadilan Tipikor dan KPK yang berwenang mengadili perkara tindak pidana korupsi.',
        b: 'KY berwenang mengusulkan hakim agung serta menegakkan kehormatan dan etika profesi hakim.',
        c: 'Vonis kasasi merupakan kewenangan mutlak Mahkamah Agung.',
        d: 'Pemeriksaan laporan keuangan negara adalah tugas konstitusional BPK.',
        e: 'Pengawasan pemilu diselenggarakan oleh Bawaslu.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'badan-pemeriksa-keuangan',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Berdasarkan UUD 1945 Pasal 23E, hasil pemeriksaan atas pengelolaan dan tanggung jawab keuangan negara oleh BPK diserahkan kepada...',
      correctAnswer: 'DPR, DPD, dan DPRD sesuai dengan kewenangannya untuk ditindaklanjuti',
      distractors: [
        'Presiden dan para menteri koordinator semata untuk konsumsi rapat internal',
        'Perusahaan konsultan akuntan publik swasta untuk disahkan ulang',
        'Pihak kepolisian secara langsung tanpa pemberitahuan kepada dewan perwakilan',
        'Bank Indonesia sebagai otoritas moneter nasional tertinggi',
      ],
      summary:
        'Pasal 23E ayat (2) menyatakan hasil pemeriksaan keuangan diserahkan kepada DPR, DPD, dan DPRD.',
      perOptionExp: {
        a: 'Hasil pemeriksaan diserahkan kepada lembaga perwakilan rakyat (DPR, DPD, DPRD) sebagai bentuk pengawasan publik.',
        b: 'Laporan juga diserahkan kepada Presiden, namun mandat pengawasan utama ada pada lembaga perwakilan rakyat.',
        c: 'BPK adalah lembaga audit eksternal negara yang independen dan mandiri, bukan subordinat swasta.',
        d: 'Jika ditemukan indikasi pidana, BPK melaporkan ke APH, namun mandat penyerahan konstitusi kepada perwakilan.',
        e: 'Bank Indonesia berfokus pada stabilitas nilai rupiah dan sistem pembayaran moneter.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'dewan-perwakilan-daerah',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Dewan Perwakilan Daerah (DPD) memiliki kewenangan mengajukan rancangan undang-undang kepada DPR yang berkaitan dengan...',
      correctAnswer:
        'Otonomi daerah, hubungan pusat dan daerah, serta pengelolaan sumber daya ekonomi daerah (Pasal 22D)',
      distractors: [
        'Perjanjian internasional dan pernyataan perang melawan negara lain',
        'Penetapan struktur hierarki kepangkatan kemiliteran nasional',
        'Pengangkatan duta besar dan konsul jenderal di luar negeri',
        'Penetapan tarif pajak perdagangan internasional ekspor-impor',
      ],
      summary:
        'Pasal 22D mengatur kewenangan DPD dalam legislasi yang berkaitan dengan daerah, otonomi, dan perimbangan keuangan pusat-daerah.',
      perOptionExp: {
        a: 'Pernyataan perang dan perjanjian internasional adalah wewenang Presiden dengan persetujuan DPR (Pasal 11).',
        b: 'Kebijakan pertahanan dan kemiliteran merupakan urusan pemerintahan absolut pusat di ranah Presiden dan DPR.',
        c: 'Pengangkatan duta adalah wewenang Presiden dengan pertimbangan DPR (Pasal 13).',
        d: 'DPD berwenang mengajukan dan membahas RUU terkait otonomi daerah dan perimbangan keuangan daerah.',
        e: 'Kebijakan fiskal tarif nasional merupakan ranah kewenangan DPR dan Pemerintah Pusat.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'fungsi-dpr',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Tiga fungsi utama Dewan Perwakilan Rakyat (DPR) yang ditegaskan dalam Pasal 20A ayat (1) UUD 1945 adalah...',
      correctAnswer: 'Fungsi legislasi, fungsi anggaran, dan fungsi pengawasan',
      distractors: [
        'Fungsi yudikasi, fungsi eksekutif, dan fungsi federasi',
        'Fungsi penyidikan, fungsi penuntutan, dan fungsi vonis',
        'Fungsi moneter, fungsi perbankan, dan fungsi fiskal',
        'Fungsi pertahanan, fungsi diplomasi, dan fungsi perbantuan',
      ],
      summary:
        'Pasal 20A ayat (1) UUD 1945 menetapkan tiga fungsi DPR: fungsi legislasi, fungsi anggaran, dan fungsi pengawasan.',
      perOptionExp: {
        a: 'Yudikasi adalah ranah kekuasaan kehakiman (MA/MK), eksekutif adalah ranah Presiden.',
        b: 'Legislasi (membentuk UU), anggaran (menyusun APBN), dan pengawasan (mengontrol jalannya pemerintahan).',
        c: 'Penyidikan dan penuntutan adalah fungsi aparat penegak hukum (Polisi dan Kejaksaan).',
        d: 'Moneter adalah ranah bank sentral (Bank Indonesia).',
        e: 'Pertahanan dan diplomasi berada di bawah kepemimpinan Presiden sebagai kepala eksekutif.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'hak-angket-dpr',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang atau kebijakan pemerintah yang penting, strategis, dan berdampak luas disebut...',
      correctAnswer: 'Hak Angket (Pasal 20A ayat 2)',
      distractors: ['Hak Interpelasi', 'Hak Menyatakan Pendapat', 'Hak Imunitas', 'Hak Protokoler'],
      summary:
        'Hak Angket adalah hak penyelidikan. Hak Interpelasi adalah hak meminta keterangan. Hak Menyatakan Pendapat adalah hak tindak lanjut.',
      perOptionExp: {
        a: 'Hak Interpelasi adalah hak meminta keterangan kepada pemerintah mengenai kebijakan penting.',
        b: 'Hak Menyatakan Pendapat adalah hak menyatakan pendapat atas kebijakan atau tindak lanjut interpelasi/angket.',
        c: 'Hak Imunitas adalah kekebalan hukum anggota dewan atas pernyataan dalam rapat kerja resmi.',
        d: 'Hak Protokoler adalah hak perlakuan tata krama kedinasan resmi.',
        e: 'Hak Angket secara spesifik merupakan hak DPR untuk melakukan penyelidikan terhadap kebijakan strategis pemerintah.',
      },
      anchor: 'Bab_2#2.6',
    },
    {
      subtopic: 'kedudukan-mpr-pasca-amendemen',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Perubahan mendasar kedudukan MPR pasca-amendemen UUD 1945 dalam struktur ketatanegaraan Indonesia adalah...',
      correctAnswer:
        'Tidak lagi menjadi lembaga tertinggi negara pemegang kedaulatan rakyat penuh, melainkan lembaga tinggi negara setara dengan sistem check and balances',
      distractors: [
        'Dibubarkan fungsinya dan digantikan sepenuhnya oleh dewan pertimbangan kepresidenan',
        'Memiliki kewenangan mengangkat menteri koordinator kabinet pemerintahan eksekutif',
        'Dapat menjatuhkan vonis pidana terhadap pejabat negara yang terindikasi tindak pidana',
        'Menjadi cabang kekuasaan yudikatif yang mengawasi hakim agung dan hakim konstitusi',
      ],
      summary:
        'Pasca-amendemen, Indonesia menganut prinsip kesetaraan cabang kekuasaan (check and balances) tanpa lembaga tertinggi negara.',
      perOptionExp: {
        a: 'MPR tidak lagi menjadi lembaga tertinggi negara, melainkan lembaga tinggi negara dengan kewenangan terbatas konstitusi.',
        b: 'MPR tetap ada dan terdiri dari anggota DPR dan DPD (Pasal 2 ayat 1).',
        c: 'Pengangkatan menteri adalah hak prerogatif murni Presiden dalam sistem presidensial.',
        d: 'Vonis pidana hanya dapat dijatuhkan oleh pengadilan yudikatif independen.',
        e: 'MPR adalah cabang legislatif/permufakatan, bukan pengawas peradilan.',
      },
      anchor: 'Bab_2#2.6',
    },
  ],

  'twk-04-nkri': [
    {
      subtopic: 'otonomi-daerah-asas',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Pelimpahan sebagian wewenang pemerintahan oleh Pemerintah Pusat kepada Gubernur selaku wakil pemerintah pusat di daerah disebut...',
      correctAnswer: 'Asas Dekonsentrasi',
      distractors: [
        'Asas Desentralisasi',
        'Asas Tugas Pembantuan (Medebewind)',
        'Asas Sentralisasi Mutlak',
        'Asas Federalisme Regional',
      ],
      summary:
        'Dekonsentrasi adalah pelimpahan wewenang pusat ke wakil pusat (Gubernur/instansi vertikal). Desentralisasi adalah penyerahan urusan ke daerah otonom.',
      perOptionExp: {
        a: 'Desentralisasi adalah penyerahan urusan pemerintahan oleh pusat kepada daerah otonom berdasarkan asas otonomi.',
        b: 'Dekonsentrasi adalah pelimpahan wewenang pusat kepada perangkat vertikal atau gubernur selaku wakil pusat.',
        c: 'Tugas Pembantuan adalah penugasan dari pusat/provinsi kepada desa/daerah disertai pembiayaan.',
        d: 'Sentralisasi mutlak memusatkan seluruh keputusan di ibukota tanpa pendelegasian.',
        e: 'Indonesia menganut negara kesatuan dengan desentralisasi, bukan negara federal.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'deklarasi-djuanda',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Deklarasi Djuanda yang dicetuskan pada tanggal 13 Desember 1957 memiliki arti penting bagi kedaulatan wilayah NKRI karena...',
      correctAnswer:
        'Menyatakan bahwa laut di antara dan menghubungkan pulau-pulau nusantara adalah bagian integral dari wilayah kedaulatan Indonesia',
      distractors: [
        'Menetapkan pembagian wilayah Indonesia ke dalam 16 negara bagian serikat',
        'Menyerahkan pengelolaan wilayah teritorial laut kepada armada dagang internasional',
        'Membatasi garis pantai Indonesia hanya sejauh 3 mil laut dari masing-masing pulau',
        'Menyetujui pangkalan militer negara asing didirikan di perairan selat strategis nusantara',
      ],
      summary:
        'Deklarasi Djuanda melahirkan konsep negara kepulauan (Archipelagic State) yang mengintegrasikan daratan dan lautan nusantara.',
      perOptionExp: {
        a: 'Deklarasi Djuanda menyatakan laut bukan pemisah melainkan penghubung dan pemersatu pulau-pulau NKRI.',
        b: 'Deklarasi Djuanda memperkuat negara kesatuan, bukan mendirikan negara serikat.',
        c: 'Aturan kolonial 1939 (3 mil) justru diubah menjadi 12 mil dari garis pangkal terluar kepulauan.',
        d: 'Indonesia berdaulat penuh atas perairan pedalaman dan tidak mengizinkan pangkalan militer asing.',
        e: 'Wilayah laut nusantara adalah kesatuan kedaulatan mutlak NKRI.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'wawasan-nusantara',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Wawasan Nusantara berkedudukan sebagai visi kebangsaan dan geopolitik Indonesia. Salah satu implementasi wawasan nusantara di bidang pertahanan siber adalah...',
      correctAnswer:
        'Membangun infrastruktur pertahanan informasi terpadu yang memantau dan melindungi seluruh ruang siber nusantara tanpa diskriminasi wilayah',
      distractors: [
        'Memfokuskan pengamanan jaringan internet hanya di sekitar gedung kementerian ibukota pusat',
        'Mengizinkan lalu lintas data rahasia intelijen melintasi peladen publik tanpa proteksi enkripsi',
        'Menolak kerja sama pengamanan informasi dengan instansi pemerintah daerah di kepulauan',
        'Menutup seluruh akses komunikasi digital antarwarga masyarakat di wilayah perbatasan laut',
      ],
      summary:
        'Wawasan Nusantara memandang seluruh ruang darat, laut, udara, dan siber nusantara sebagai satu kesatuan pertahanan dan keamanan.',
      perOptionExp: {
        a: 'Memfokuskan pengamanan hanya di pusat mengabaikan kerentanan pertahanan wilayah daerah perbatasan.',
        b: 'Membiarkan data rahasia tanpa enkripsi membahayakan ketahanan informasi nasional.',
        c: 'Pertahanan siber terpadu mencerminkan doktrin persatuan wilayah nusantara sebagai satu kesatuan utuh.',
        d: 'Kerja sama pusat-daerah adalah pilar utama keterpaduan wawasan nusantara.',
        e: 'Warga perbatasan berhak atas komunikasi dan informasi publik untuk kemakmuran hidup.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'batas-wilayah-laut',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Zona Ekonomi Eksklusif (ZEE) Indonesia memiliki batas selebar...',
      correctAnswer: '200 mil laut diukur dari garis pangkal laut wilayah Indonesia',
      distractors: [
        '3 mil laut diukur dari pasang surut pantai terendah',
        '12 mil laut diukur dari garis pantai pulau terluar',
        '24 mil laut diukur dari garis batas laut teritorial',
        '350 mil laut diukur dari palung laut terdalam',
      ],
      summary:
        'Laut Teritorial = 12 mil laut. Zona Tambahan = 24 mil laut. Zona Ekonomi Eksklusif (ZEE) = 200 mil laut (UNCLOS 1982).',
      perOptionExp: {
        a: '3 mil laut adalah batas Teritoriale Zee en Maritieme Kringen Ordonnantie 1939 peninggalan Belanda.',
        b: '12 mil laut adalah lebar Laut Teritorial tempat berlakunya kedaulatan penuh negara.',
        c: '24 mil laut adalah batas terluar Zona Tambahan tempat berlakunya pengawasan bea cukai/imigrasi.',
        d: '200 mil laut adalah lebar Zona Ekonomi Eksklusif untuk hak berdaulat eksplorasi dan eksploitasi SDA laut.',
        e: '350 mil laut adalah batas maksimal Landas Kontinen dengan pembuktian geologis ilmiah.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'urusan-pemerintahan',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, urusan pemerintahan yang sepenuhnya menjadi kewenangan Pemerintah Pusat (urusan pemerintahan absolut) meliputi...',
      correctAnswer:
        'Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama',
      distractors: [
        'Pendidikan, kebudayaan, kesehatan masyarakat, dan pengelolaan pasar tradisional',
        'Pariwisata daerah, perhubungan darat lokal, dan penanaman modal usaha mikro',
        'Pengelolaan air limbah, penerangan jalan umum, dan kebersihan lingkungan kota',
        'Penyelenggaraan transportasi bus antarkota dalam satu wilayah kabupaten',
      ],
      summary:
        '6 Urusan Pemerintahan Absolut: Hankam, Polugri, Yustisi, Moneter/Fiskal Nasional, dan Agama.',
      perOptionExp: {
        a: 'Pendidikan dan kesehatan adalah urusan pemerintahan konkuren wajib terkait pelayanan dasar.',
        b: 'Pariwisata dan penanaman modal adalah urusan pemerintahan konkuren pilihan bagi daerah.',
        c: 'Kebersihan dan limbah adalah urusan konkuren wajib pelayanan publik pemerintah daerah.',
        d: 'Transportasi lokal diatur oleh dinas perhubungan daerah setempat.',
        e: 'Enam urusan absolut mutlak menjadi wewenang pusat: Polugri, Pertahanan, Keamanan, Yustisi, Moneter/Fiskal, dan Agama.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'integrasi-era-digital',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Peran strategis seorang ASN IT dalam memperkokoh integrasi nasional di era digital adalah...',
      correctAnswer:
        'Menyaring konten disinformasi dan hoaks yang berpotensi memecah belah persatuan suku, agama, dan antargolongan',
      distractors: [
        'Menyebarkan kembali berita kontroversial yang belum terbukti kebenarannya agar memicu perdebatan sengit',
        'Membuat akun anonim untuk memprovokasi pengguna media sosial yang berbeda preferensi politik',
        'Membocorkan arsip korespondensi rahasia pimpinan instansi untuk menarik perhatian netizen',
        'Mendukung gerakan separatis di ruang obrolan maya demi kebebasan berekspresi tanpa batas',
      ],
      summary:
        'ASN berfungsi sebagai perekat dan pemersatu bangsa (UU ASN) dengan melawan hoaks dan narasi pemecah belah bangsa.',
      perOptionExp: {
        a: 'Memerangi hoaks dan narasi adu domba menjaga stabilitas ketertiban umum dan keutuhan persatuan nasional.',
        b: 'Menyebarkan berita bohong menciderai integritas ASN dan dapat dijerat sanksi pidana UU ITE.',
        c: 'Provokasi online melanggar kode etik dan asas netralitas aparatur sipil negara.',
        d: 'Membocorkan rahasia kedinasan adalah pelanggaran berat terhadap sumpah jabatan.',
        e: 'Mendukung separatisme melanggar janji setia kepada NKRI dan UUD 1945.',
      },
      anchor: 'Bab_2#2.7',
    },
    {
      subtopic: 'kedaulatan-data',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Kedaulatan data nasional mensyaratkan penempatan pusat data yang mengelola data strategis publik di dalam wilayah yurisdiksi Indonesia. Tujuan utama kebijakan ini adalah...',
      correctAnswer:
        'Melindungi kerahasiaan data warga serta menjamin kepatuhan hukum dan keamanan nasional dari yurisdiksi asing',
      distractors: [
        'Mencegah masyarakat Indonesia mengakses informasi dan berita dari kantor berita luar negeri',
        'Memastikan seluruh perangkat keras komputer diimpor dari satu negara mitra dagang saja',
        'Mengurangi kecepatan transfer data agar sistem perbankan lebih mudah dipantau secara manual',
        'Membebankan pajak ganda pada setiap transaksi pengiriman surat elektronik antarwarga',
      ],
      summary:
        'Kedaulatan data menjamin data strategis publik berada di bawah yurisdiksi hukum Indonesia dan terlindungi dari intervensi asing.',
      perOptionExp: {
        a: 'Kedaulatan data tidak membatasi kebebasan masyarakat mengakses informasi ilmu pengetahuan global.',
        b: 'Kedaulatan teknologi mengedepankan diversifikasi vendor dan peningkatan TKDN nasional.',
        c: 'Penyimpanan data di wilayah yurisdiksi NKRI memastikan penegakan hukum dan perlindungan hak privasi warga negara.',
        d: 'Infrastruktur pusat data modern dirancang untuk kecepatan tinggi dan keandalan tinggi.',
        e: 'Penempatan data ditujukan untuk keamanan kedaulatan, bukan pembebanan pajak yang tidak wajar.',
      },
      anchor: 'Bab_2#2.7',
    },
  ],
};

console.log('[twk-content] Modul TWK data siap.');
