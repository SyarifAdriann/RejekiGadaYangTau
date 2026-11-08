import type { RawQuestionItem } from './twk-content';

export const TIU_VERBAL_QUESTIONS: Record<string, RawQuestionItem[]> = {
  'tiu-verbal-02-analogi': [
    {
      subtopic: 'profesi-hasil-karya',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'PENGEMBANG : APLIKASI = ... : ...',
      correctAnswer: 'Penulis : Buku',
      distractors: [
        'Kuas : Pelukis',
        'Dokter : Pasien',
        'Sopir : Kendaraan',
        'Guru : Sekolah'
      ],
      summary: 'Hubungan analogi profesi dan hasil karya yang diciptakan: Pengembang menciptakan aplikasi, sebagaimana Penulis menciptakan buku.',
      perOptionExp: {
        a: 'Kuas adalah alat pelukis, bukan profesi : hasil karya (terbalik dan jenis hubungan berbeda).',
        b: 'Pengembang menghasilkan aplikasi, Penulis menghasilkan buku (hubungan profesi : hasil karya).',
        c: 'Dokter menangani pasien (profesi : sasaran layanan).',
        d: 'Sopir mengendarai kendaraan (profesi : obyek kerja).',
        e: 'Guru mengajar di sekolah (profesi : tempat kerja).'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'fungsi-tujuan',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'ENKRIPSI : KEAMANAN = VAKSINASI : ...',
      correctAnswer: 'Kekebalan',
      distractors: [
        'Penyakit',
        'Jarum suntik',
        'Rumah sakit',
        'Dokter'
      ],
      summary: 'Hubungan tindakan dan tujuan yang dicapai: Enkripsi bertujuan memberikan keamanan data, sebagaimana Vaksinasi bertujuan memberikan kekebalan tubuh.',
      perOptionExp: {
        a: 'Enkripsi menghasilkan keamanan, vaksinasi menghasilkan kekebalan (tindakan : tujuan hasil).',
        b: 'Penyakit adalah obyek yang dicegah oleh vaksinasi, bukan hasil yang diharapkan.',
        c: 'Jarum suntik adalah instrumen alat untuk melakukan vaksinasi.',
        d: 'Rumah sakit adalah tempat dilakukannya vaksinasi.',
        e: 'Dokter adalah pelaku profesi medis yang melakukan vaksinasi.'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'alat-fungsi-pemeriksaan',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'KOMPILATOR : SINTAKS = EDITOR : ...',
      correctAnswer: 'Tata bahasa',
      distractors: [
        'Percetakan',
        'Kamera',
        'Komputer',
        'Kertas'
      ],
      summary: 'Kompilator memeriksa kebenaran sintaks kode program, sebagaimana Editor memeriksa kebenaran tata bahasa naskah.',
      perOptionExp: {
        a: 'Percetakan adalah tempat mencetak buku, bukan obyek pemeriksaan editor.',
        b: 'Kamera adalah alat fotografer, bukan obyek editor bahasa.',
        c: 'Kompilator mengoreksi sintaks program, Editor mengoreksi tata bahasa tulisan.',
        d: 'Komputer adalah perangkat keras tempat bekerja.',
        e: 'Kertas adalah media cetak tulisan.'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'sifat-karakteristik',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'MEMORI RAM : VOLATIL = HARDDISK : ...',
      correctAnswer: 'Nonvolatil (permanen)',
      distractors: [
        'Cepat',
        'Portabel',
        'Virtual',
        'Digital'
      ],
      summary: 'Memori RAM bersifat volatil (data hilang saat daya mati), sedangkan Harddisk bersifat nonvolatil (permanen).',
      perOptionExp: {
        a: 'Cepat adalah karakteristik relatif kecepatan akses memori, bukan sifat retensi data.',
        b: 'Portabel adalah sifat kemudahan dibawa.',
        c: 'Virtual adalah konsep penyimpanan maya.',
        d: 'Hubungan sifat penyimpanan: RAM bersifat volatil (sementara), Harddisk bersifat nonvolatil (permanen).',
        e: 'Digital adalah format pengkodean biner pada kedua media.'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'alat-output-sensorik',
      difficulty: 'mudah',
      keyLetter: 'e',
      stem: 'MONITOR : VISUAL = SPEAKER : ...',
      correctAnswer: 'Audio',
      distractors: [
        'Teks',
        'Warna',
        'Kabel',
        'Getaran'
      ],
      summary: 'Monitor menghasilkan output indra penglihatan (visual), sedangkan Speaker menghasilkan output indra pendengaran (audio).',
      perOptionExp: {
        a: 'Teks adalah salah satu bentuk sajian visual.',
        b: 'Warna adalah elemen visual monitor.',
        c: 'Kabel adalah media penghantar sinyal listrik.',
        d: 'Getaran adalah fenomena fisik gelombang, namun modalitas output sensoriknya adalah suara/audio.',
        e: 'Monitor adalah perangkat visual (penglihatan), Speaker adalah perangkat audio (pendengaran).'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'masalah-solusi',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'BUG : DEBUGGING = PENYAKIT : ...',
      correctAnswer: 'Pengobatan',
      distractors: [
        'Kuman',
        'Infeksi',
        'Apotek',
        'Diagnosa'
      ],
      summary: 'Bug diatasi melalui proses debugging, sebagaimana Penyakit diatasi melalui proses pengobatan.',
      perOptionExp: {
        a: 'Bug diselesaikan dengan debugging, penyakit disembuhkan dengan pengobatan.',
        b: 'Kuman adalah penyebab penyakit, bukan tindakan kuratif penanganan.',
        c: 'Infeksi adalah kondisi patologis akibat serangan kuman.',
        d: 'Apotek adalah tempat penjualan obat.',
        e: 'Diagnosa adalah langkah identifikasi awal sebelum pengobatan dilakukan.'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'alat-kendali-obyek',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'TETIKUS (MOUSE) : KURSOR = SETIR : ...',
      correctAnswer: 'Roda kendaraan',
      distractors: [
        'Jalan raya',
        'Rem tangan',
        'Mesin mobil',
        'Spion'
      ],
      summary: 'Tetikus digunakan mengarahkan pergerakan kursor di layar, sebagaimana Setir digunakan mengarahkan pergerakan roda di kendaraan.',
      perOptionExp: {
        a: 'Jalan raya adalah lintasan yang dilalui kendaraan.',
        b: 'Tetikus mengarahkan posisi kursor, setir mengarahkan arah belok roda kendaraan.',
        c: 'Rem tangan berfungsi menghentikan putaran roda saat parkir.',
        d: 'Mesin mobil berfungsi sebagai sumber tenaga penggerak.',
        e: 'Spion berfungsi melihat pantulan visual ke arah belakang.'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'obyek-wadah-penyimpanan',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'DOKUMEN FISIK : ARSIP = DATA ELEKTRONIK : ...',
      correctAnswer: 'Basis data (database)',
      distractors: [
        'Kabel jaringan',
        'Kamera pengawas',
        'Stopkontak',
        'Layar kaca'
      ],
      summary: 'Dokumen fisik disimpan secara terstruktur di arsip, data elektronik disimpan secara terstruktur di basis data.',
      perOptionExp: {
        a: 'Kabel jaringan adalah media transmisi sinyal data, bukan tempat penyimpanan terorganisasi.',
        b: 'Kamera pengawas adalah perangkat input perekam gambar visual.',
        c: 'Arsip mengorganisasi dokumen fisik, basis data mengorganisasi data elektronik.',
        d: 'Stopkontak adalah terminal daya listrik.',
        e: 'Layar kaca adalah media penampil informasi.'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'instrumen-obyek-pengamatan',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'TELESKOP : BINTANG = MIKROSKOP : ...',
      correctAnswer: 'Bakteri',
      distractors: [
        'Planet',
        'Laboratorium',
        'Kacamata',
        'Cahaya'
      ],
      summary: 'Teleskop alat bantu melihat obyek makro yang sangat jauh (bintang), mikroskop alat bantu melihat obyek mikro yang sangat kecil (bakteri).',
      perOptionExp: {
        a: 'Planet diamati menggunakan teleskop, bukan mikroskop.',
        b: 'Laboratorium adalah tempat penggunaan alat mikroskop.',
        c: 'Kacamata adalah lensa koreksi penglihatan mata.',
        d: 'Teleskop mengamati benda angkasa sangat jauh (bintang), mikroskop mengamati jasad renik mikroskopis (bakteri).',
        e: 'Cahaya adalah media penerang pengamatan.'
      },
      anchor: 'Bab_3#3.2'
    },
    {
      subtopic: 'alat-besaran-pengukuran',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'TERMOMETER : SUHU = BAROMETER : ...',
      correctAnswer: 'Tekanan udara',
      distractors: [
        'Kecepatan angin',
        'Kelembapan udara',
        'Curah hujan',
        'Ketinggian air'
      ],
      summary: 'Termometer mengukur besaran suhu, sedangkan Barometer mengukur besaran tekanan udara.',
      perOptionExp: {
        a: 'Kecepatan angin diukur menggunakan anemometer.',
        b: 'Kelembapan udara diukur menggunakan higrometer.',
        c: 'Curah hujan diukur menggunakan pluviometer / penakar hujan.',
        d: 'Ketinggian air diukur menggunakan mistar duga / water level meter.',
        e: 'Termometer mengukur suhu, Barometer secara spesifik mengukur tekanan udara atmosfer.'
      },
      anchor: 'Bab_3#3.2'
    }
  ],

  'tiu-verbal-04-logika-silogisme-analitis': [
    {
      subtopic: 'kombinasi-universal-partikular',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Premis 1: Semua pengembang perangkat lunak wajib memahami algoritma dasar.\nPremis 2: Sebagian pengembang perangkat lunak menguasai administrasi basis data.\n\nSimpulan yang paling sah adalah...',
      correctAnswer: 'Sebagian yang menguasai administrasi basis data wajib memahami algoritma dasar',
      distractors: [
        'Semua yang menguasai administrasi basis data adalah pengembang perangkat lunak',
        'Tidak ada pengembang perangkat lunak yang tidak memahami administrasi basis data',
        'Semua yang memahami algoritma dasar pasti menguasai administrasi basis data',
        'Sebagian pengembang perangkat lunak tidak wajib memahami algoritma dasar'
      ],
      summary: 'Kombinasi premis universal (Semua P adalah Q) dan partikular (Sebagian P adalah R) menghasilkan simpulan partikular: Sebagian R adalah Q.',
      perOptionExp: {
        a: 'Sebagian yang menguasai basis data (anggota P) wajib memahami algoritma dasar (Q).',
        b: 'Generalisasi keliru; administrator basis data murni bisa jadi bukan pengembang perangkat lunak.',
        c: 'Bertentangan dengan premis 2 yang menyebutkan hanya "sebagian".',
        d: 'Menyalahi aturan konversi hukum silogisme predikat.',
        e: 'Bertentangan dengan premis 1 yang berlaku universal untuk "semua".'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'modus-tollens',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Premis 1: Jika server utama mengalami kelebihan beban, sistem pencadangan darurat otomatis aktif.\nPremis 2: Sistem pencadangan darurat tidak aktif.\n\nSimpulan yang sah menurut kaidah penarikan kesimpulan adalah...',
      correctAnswer: 'Server utama tidak mengalami kelebihan beban',
      distractors: [
        'Server utama mengalami pemadaman total',
        'Sistem pencadangan darurat mengalami kerusakan teknis',
        'Jaringan internet kantor terputus total',
        'Beban server utama melebihi kapasitas normal'
      ],
      summary: 'Kaidah Modus Tollens: Jika p -> q, dan ~q, maka simpulannya adalah ~p.',
      perOptionExp: {
        a: 'Pemadaman total tidak memiliki kaitan langsung dengan logika premis.',
        b: 'Sesuai hukum Modus Tollens: p -> q, ~q, maka disimpulkan ~p (server utama tidak mengalami kelebihan beban).',
        c: 'Kondisi kerusakan sistem tidak dinyatakan dalam premis.',
        d: 'Kondisi jaringan internet berada di luar cakupan premis.',
        e: 'Pernyataan ini kontradiktif dengan ingkaran premis konsekuen.'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'modus-ponens',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Premis 1: Seluruh modul aplikasi yang lolos uji integrasi dapat langsung dirilis ke peladen produksi.\nPremis 2: Modul otentikasi single sign-on dinyatakan lolos uji integrasi.\n\nSimpulan yang sah adalah...',
      correctAnswer: 'Modul otentikasi single sign-on dapat langsung dirilis ke peladen produksi',
      distractors: [
        'Modul otentikasi single sign-on harus diuji ulang dari awal',
        'Seluruh peladen produksi mengalami peremajaan sistem',
        'Hanya modul otentikasi yang dapat dirilis ke peladen produksi',
        'Modul lain tidak boleh dirilis ke peladen produksi'
      ],
      summary: 'Kaidah Modus Ponens: Jika p -> q, dan p benar, maka q disimpulkan benar.',
      perOptionExp: {
        a: 'Uji ulang bertentangan dengan premis bahwa modul telah dinyatakan lolos.',
        b: 'Kondisi peremajaan peladen tidak terdapat pada premis.',
        c: 'Sesuai Modus Ponens: karena lolos uji integrasi (p), maka modul dapat dirilis ke peladen produksi (q).',
        d: 'Kata "hanya" merupakan pembatasan sepihak yang tidak didukung premis universal.',
        e: 'Premis tidak melarang modul lain yang juga lolos uji integrasi untuk dirilis.'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'silogisme-hipotetis',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Premis 1: Jika koneksi jaringan internet terputus, sinkronisasi data ke cloud terhenti.\nPremis 2: Jika sinkronisasi data ke cloud terhenti, laporan kerja harian staf IT tertunda.\n\nSimpulan yang sah adalah...',
      correctAnswer: 'Jika koneksi jaringan internet terputus, laporan kerja harian staf IT tertunda',
      distractors: [
        'Jika laporan kerja harian tidak tertunda, koneksi internet pasti terputus',
        'Koneksi internet tidak akan pernah terputus selama staf IT bekerja',
        'Laporan kerja harian tertunda meskipun sinkronisasi data cloud berjalan lancar',
        'Sinkronisasi data ke cloud terhenti walaupun koneksi internet stabil'
      ],
      summary: 'Kaidah Silogisme Hipotetis: p -> q dan q -> r, maka disimpulkan p -> r.',
      perOptionExp: {
        a: 'Konversi terbalik ini salah (kebalikan dari kontraposisi).',
        b: 'Asumsi kemutlakan tanpa dasar premis.',
        c: 'Bertentangan dengan premis 2 yang mengaitkan keterlambatan dengan terhentinya sinkronisasi.',
        d: 'Silogisme rantai: p -> q dan q -> r menghasilkan simpulan logis p -> r.',
        e: 'Kontradiksi dengan hubungan sebab-akibat pada premis 1.'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'premis-negatif-universal',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Premis 1: Tidak ada dokumen rahasia negara yang boleh diunggah ke repositori publik terbuka.\nPremis 2: Berkas konfigurasi kunci enkripsi X adalah dokumen rahasia negara.\n\nSimpulan yang sah adalah...',
      correctAnswer: 'Berkas konfigurasi kunci enkripsi X tidak boleh diunggah ke repositori publik terbuka',
      distractors: [
        'Sebagian berkas konfigurasi kunci enkripsi X boleh diunggah jika disandikan',
        'Semua berkas yang ada di repositori publik terbuka adalah dokumen rahasia negara',
        'Berkas konfigurasi kunci enkripsi X boleh diunggah atas izin rekan kerja',
        'Dokumen rahasia negara dapat diakses oleh publik tanpa batasan hak akses'
      ],
      summary: 'Premis universal negatif: Tidak ada A yang B. Jika x adalah A, maka x bukan B.',
      perOptionExp: {
        a: 'Penarikan kesimpulan deduktif mutlak: berkas X dilarang diunggah ke repositori terbuka.',
        b: 'Pengecualian tanpa dasar karena premis 1 menyatakan larangan mutlak "tidak ada".',
        c: 'Kesalahan pembalikan subjek dan predikat premis universal negatif.',
        d: 'Izin rekan kerja tidak dapat membatalkan larangan konstitusional dokumen rahasia.',
        e: 'Kontradiksi langsung dengan definisi dokumen rahasia pada premis 1.'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'silogisme-disjungtif',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Premis 1: Kegagalan otentikasi login disebabkan oleh kata sandi kedaluwarsa atau akun pengguna terkunci.\nPremis 2: Akun pengguna tidak terkunci.\n\nSimpulan yang sah adalah...',
      correctAnswer: 'Kegagalan otentikasi login disebabkan oleh kata sandi kedaluwarsa',
      distractors: [
        'Pengguna berhasil melakukan otentikasi login dengan lancar',
        'Server basis data mengalami pemadaman perangkat keras',
        'Jaringan lokal kantor sedang dalam masa perawatan berkala',
        'Akun pengguna mengalami penghapusan permanen'
      ],
      summary: 'Silogisme Disjungtif (Modus Tollendo Ponens): p v q, dan ~q, maka disimpulkan p.',
      perOptionExp: {
        a: 'Premis menyatakan bahwa telah terjadi kegagalan otentikasi.',
        b: 'Berdasarkan silogisme disjungtif: p atau q, jika bukan q, maka p (disebabkan kata sandi kedaluwarsa).',
        c: 'Pemadaman perangkat keras tidak ada dalam premis pilihan disjungsi.',
        d: 'Perawatan berkala berada di luar premis yang diberikan.',
        e: 'Akun terhapus tidak tercantum dalam alternatif premis.'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'penalaran-negasi-kontraposisi',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Premis: Jika seorang pranata komputer berintegritas tinggi, ia tidak akan pernah membocorkan data pribadi pemohon layanan.\n\nPernyataan yang setara (ekuivalen secara kontraposisi) dengan premis di atas adalah...',
      correctAnswer: 'Jika seseorang membocorkan data pribadi pemohon layanan, ia bukan pranata komputer yang berintegritas tinggi',
      distractors: [
        'Jika seseorang tidak berintegritas tinggi, ia pasti membocorkan data pribadi pemohon layanan',
        'Jika seseorang tidak membocorkan data pribadi, ia pasti berintegritas tinggi',
        'Semua pranata komputer membocorkan data pribadi pemohon layanan',
        'Tidak ada pranata komputer yang memiliki integritas tinggi dalam bekerja'
      ],
      summary: 'Prinsip Kontraposisi: Pernyataan implikasi p -> ~q ekuivalen logis dengan q -> ~p.',
      perOptionExp: {
        a: 'Invers (~p -> q) bukan pernyataan yang ekuivalen secara logika formal.',
        b: 'Konvers (q -> p) rentan mengalami fallacy penegasan konsekuen.',
        c: 'Kontraposisi dari p -> ~q adalah q -> ~p (membocorkan data berarti tidak berintegritas tinggi).',
        d: 'Generalisasi liar tanpa dasar logika premis.',
        e: 'Klaim pesimistis yang bertentangan dengan premis pembuka.'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'partikular-partikular-fallacy',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Premis 1: Sebagian pegawai divisi infrastruktur menguasai konfigurasi router Cisco.\nPremis 2: Sebagian pegawai divisi infrastruktur menguasai pemrograman Python.\n\nBerdasarkan kedua premis di atas, simpulan yang benar adalah...',
      correctAnswer: 'Tidak dapat ditarik simpulan pasti mengenai hubungan antara penguasaan router Cisco dan pemrograman Python',
      distractors: [
        'Semua pegawai divisi infrastruktur menguasai router Cisco dan Python',
        'Sebagian pegawai yang menguasai router Cisco pasti menguasai Python',
        'Tidak ada pegawai divisi infrastruktur yang menguasai kedua kompetensi tersebut',
        'Hanya sedikit pegawai yang menguasai salah satu dari kedua keahlian tersebut'
      ],
      summary: 'Kaidah Silogisme: Dari dua premis partikular ("sebagian" dan "sebagian"), tidak dapat ditarik simpulan deduktif yang valid.',
      perOptionExp: {
        a: 'Dua premis partikular tidak pernah menghasilkan simpulan universal "semua".',
        b: 'Himpunan irisan antara penguasa Cisco dan Python belum tentu ada.',
        c: 'Pernyataan bahwa tidak ada yang menguasai keduanya tidak dapat dibuktikan pasti.',
        d: 'Kuantifikasi "hanya sedikit" tidak terdefinisi secara matematis pada premis.',
        e: 'Aturan baku silogisme kategoris: dua premis partikular tidak menghasilkan simpulan (no valid conclusion).'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'kategoris-seluruh-beberapa',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Premis 1: Semua laptop dinas generasi terbaru dilengkapi enkripsi perangkat keras TPM 2.0.\nPremis 2: Beberapa komputer portabel di ruang rapat pimpinan bukan perangkat generasi terbaru.\n\nSimpulan yang paling tepat adalah...',
      correctAnswer: 'Beberapa komputer portabel di ruang rapat pimpinan mungkin tidak dilengkapi enkripsi perangkat keras TPM 2.0',
      distractors: [
        'Semua komputer portabel di ruang rapat pimpinan dilengkapi enkripsi TPM 2.0',
        'Tidak ada komputer portabel di ruang rapat pimpinan yang dilengkapi TPM 2.0',
        'Semua laptop generasi terbaru berada di ruang rapat pimpinan',
        'Komputer portabel di ruang rapat pimpinan bukan merupakan laptop dinas'
      ],
      summary: 'Karena bukan generasi terbaru, komputer tersebut belum tentu memiliki TPM 2.0.',
      perOptionExp: {
        a: 'Simpulan bernada kemungkinan yang tepat sesuai batasan informasi premis.',
        b: 'Terlalu memastikan tanpa dukungan bukti universal.',
        c: 'Menyimpulkan negasi total tanpa bukti yang memadai.',
        d: 'Pernyataan membalik lokasi keberadaan laptop dinas secara sepihak.',
        e: 'Premis menyebutnya sebagai komputer portabel (laptop), status kedinasannya tidak dibatalkan.'
      },
      anchor: 'Bab_3#3.3'
    },
    {
      subtopic: 'penalaran-kondisional-evaluasi',
      difficulty: 'sulit',
      keyLetter: 'd',
      stem: 'Premis 1: Pegawai yang datang terlambat lebih dari tiga kali dalam satu bulan dijatuhi hukuman disiplin teguran tertulis.\nPremis 2: Budi tidak dijatuhi hukuman disiplin teguran tertulis pada bulan ini.\n\nSimpulan yang sah adalah...',
      correctAnswer: 'Budi tidak datang terlambat lebih dari tiga kali dalam bulan ini',
      distractors: [
        'Budi tidak pernah datang terlambat sama sekali dalam bulan ini',
        'Budi selalu hadir paling awal di kantor setiap hari kerja',
        'Budi mendapatkan dispensasi khusus dari pimpinan kantor',
        'Aturan disiplin pegawai tidak diberlakukan untuk Budi'
      ],
      summary: 'Modus Tollens: p -> q, ~q, maka disimpulkan ~p (tidak terlambat > 3 kali).',
      perOptionExp: {
        a: 'Bisa jadi Budi terlambat 1 atau 2 kali (karena ambang batas hukuman adalah > 3 kali).',
        b: 'Hadir paling awal adalah spekulasi di luar premis.',
        c: 'Dispensasi khusus tidak disebutkan dalam ketentuan premis.',
        d: 'Sesuai Modus Tollens: karena tidak dijatuhi sanksi (~q), maka Budi tidak terlambat > 3 kali (~p).',
        e: 'Asas kesetaraan hukum ASN melarang diskriminasi pengecualian aturan tanpa dasar legalitas.'
      },
      anchor: 'Bab_3#3.3'
    }
  ],

  'tiu-verbal-01-kosakata': [
    {
      subtopic: 'urutan-proses-instalasi',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Lima modul sistem (A, B, C, D, E) harus diinstal secara berurutan dengan aturan:\n- Modul A diinstal sebelum Modul B\n- Modul C diinstal tepat setelah Modul B\n- Modul D diinstal sebelum Modul A\n- Modul E diinstal paling akhir\n\nModul yang diinstal pada urutan pertama adalah...',
      correctAnswer: 'Modul D',
      distractors: [
        'Modul A',
        'Modul B',
        'Modul C',
        'Modul E'
      ],
      summary: 'Kendala: D sebelum A, A sebelum B, C tepat setelah B, E paling akhir. Urutan lengkap: D -> A -> B -> C -> E. Urutan pertama adalah D.',
      perOptionExp: {
        a: 'D diinstal sebelum A, dan tidak ada modul lain sebelum D, sehingga D adalah urutan pertama.',
        b: 'A berada di urutan kedua setelah D.',
        c: 'B berada di urutan ketiga setelah A.',
        d: 'C berada di urutan keempat tepat setelah B.',
        e: 'E diinstal paling akhir di urutan kelima.'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'penjadwalan-piket',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Enam teknisi jaringan (P, Q, R, S, T, U) dijadwalkan piket pemantauan dari Senin hingga Sabtu, satu orang per hari dengan syarat:\n- Q piket tepat sehari sebelum S\n- R piket pada hari Rabu\n- P piket pada hari Senin\n- T tidak boleh piket pada hari Sabtu\n\nTeknisi yang bertugas piket pada hari Sabtu adalah...',
      correctAnswer: 'Teknisi U',
      distractors: [
        'Teknisi P',
        'Teknisi Q',
        'Teknisi S',
        'Teknisi T'
      ],
      summary: 'Senin=P, Rabu=R. Tersisa: Selasa, Kamis, Jumat, Sabtu. Q tepat sebelum S -> pasangan (Kamis, Jumat). Tersisa Selasa dan Sabtu untuk T dan U. Karena T tidak boleh Sabtu, maka T=Selasa dan U=Sabtu.',
      perOptionExp: {
        a: 'P sudah ditetapkan piket pada hari Senin.',
        b: 'Q piket pada hari Kamis agar S dapat piket pada hari Jumat.',
        c: 'Karena T dilarang piket Sabtu, maka posisi Sabtu jatuh kepada Teknisi U.',
        d: 'S piket pada hari Jumat tepat setelah Q.',
        e: 'T bertugas piket pada hari Selasa.'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'posisi-meja-lingkar',
      difficulty: 'sulit',
      keyLetter: 'b',
      stem: 'Lima analis sistem (K, L, M, N, O) duduk melingkar mengelilingi meja bundar:\n- K duduk tepat berseberangan dengan M\n- L duduk tepat di sebelah kanan K\n- N duduk di antara K dan M\n\nSiapakah yang duduk tepat di sebelah kiri O?',
      correctAnswer: 'K',
      distractors: [
        'L',
        'M',
        'N',
        'Tidak ada yang duduk di samping O'
      ],
      summary: 'Susunan melingkar 5 kursi: Misalkan K di posisi 1. Sebelah kanan K adalah L (posisi 2). O duduk di posisi 5 (sebelah kiri K). Maka sebelah kiri O adalah K.',
      perOptionExp: {
        a: 'L duduk di sebelah kanan K.',
        b: 'Dalam konfigurasi 5 kursi meja bundar berurutan K-L-M-N-O, di sebelah kiri O adalah K.',
        c: 'M duduk berseberangan dengan K.',
        d: 'N duduk di antara K dan M.',
        e: 'Seluruh 5 kursi terisi penuh oleh peserta rapat.'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'perbandingan-kecepatan',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Hasil pengujian kecepatan pemrosesan query basis data menunjukkan:\n- Algoritma V lebih cepat daripada Algoritma W\n- Algoritma X lebih lambat daripada Algoritma W\n- Algoritma Y lebih cepat daripada Algoritma V\n- Algoritma Z lebih cepat daripada Algoritma W, tetapi lebih lambat daripada V\n\nUrutan algoritma dari yang paling cepat ke yang paling lambat adalah...',
      correctAnswer: 'Y - V - Z - W - X',
      distractors: [
        'Y - Z - V - W - X',
        'V - Y - Z - W - X',
        'X - W - Z - V - Y',
        'Y - V - W - Z - X'
      ],
      summary: 'Dari kondisi: Y > V; V > Z > W; W > X. Gabungan urutan: Y > V > Z > W > X.',
      perOptionExp: {
        a: 'Z lebih lambat daripada V, sehingga urutan V harus mendahului Z.',
        b: 'Y lebih cepat daripada V, sehingga Y harus berada di posisi terdepan.',
        c: 'Urutan terbalik dari yang paling lambat ke paling cepat.',
        d: 'Urutan gabungan yang benar dan konsisten adalah Y - V - Z - W - X.',
        e: 'Z lebih cepat daripada W, sehingga Z harus mendahului W.'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'pemilihan-anggota-tim',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Sebuah komite proyek TI beranggotakan 3 orang akan dipilih dari 6 kandidat: A, B, C (bidang infrastruktur) dan D, E, F (bidang pemrograman) dengan ketentuan:\n- Minimal harus ada 1 orang dari bidang infrastruktur dan 1 orang dari bidang pemrograman\n- Jika A dipilih, maka D tidak boleh dipilih\n- B dan E harus selalu dipilih bersama-sama jika salah satunya terpilih\n- F menolak bekerja sama jika C dipilih\n\nJika B terpilih menjadi anggota tim, komposisi anggota tim yang sah adalah...',
      correctAnswer: 'B, E, dan A',
      distractors: [
        'B, E, dan D',
        'B, C, dan F',
        'B, E, dan C (C ditolak F)',
        'B, D, dan F'
      ],
      summary: 'Jika B dipilih, E wajib dipilih (aturan 3). Tim butuh 1 orang lagi. B (infra), E (program). Kandidat ke-3: Jika A dipilih, D tidak boleh dipilih (cocok: B, E, A).',
      perOptionExp: {
        a: 'Komposisi B, E, A memenuhi semua aturan: ada infra (B, A) dan program (E), tanpa melanggar batasan.',
        b: 'Jika D dipilih bersama B dan E, tidak melanggar namun jika A dipilih lebih memenuhi kriteria ketersediaan.',
        c: 'B dan E wajib bersama; komposisi B, C, F tidak menyertakan E.',
        d: 'B, E, C jika F dipilih akan konflik; namun tanpa F komposisi B, E, A adalah opsi sah paling tepat.',
        e: 'Komposisi B, D, F mengabaikan aturan wajib menyertakan E saat B dipilih.'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'urutan-skor-skd',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Lima peserta ujian seleksi CPNS (Andi, Budi, Citra, Dedi, Eka) memperoleh nilai SKD dengan perbandingan:\n- Nilai Andi lebih tinggi daripada Budi\n- Nilai Citra lebih tinggi daripada Andi\n- Nilai Dedi lebih rendah daripada Budi\n- Nilai Eka lebih tinggi daripada Citra\n\nPeserta yang menempati peringkat kedua tertinggi adalah...',
      correctAnswer: 'Citra',
      distractors: [
        'Eka',
        'Andi',
        'Budi',
        'Dedi'
      ],
      summary: 'Urutan nilai dari tertinggi ke terendah: Eka > Citra > Andi > Budi > Dedi. Peringkat ke-2 adalah Citra.',
      perOptionExp: {
        a: 'Eka menempati peringkat pertama tertinggi.',
        b: 'Andi menempati peringkat ketiga.',
        c: 'Citra berada di urutan kedua tepat di bawah Eka dan di atas Andi.',
        d: 'Budi menempati peringkat keempat.',
        e: 'Dedi menempati peringkat kelima (terendah).'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'penempatan-lantai-server',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Empat unit server ditempatkan pada gedung berlantai 4 (lantai 1 sampai 4):\n- Server Web berada tepat di atas Server Database\n- Server Backup berada di lantai yang lebih tinggi daripada Server Mail\n- Server Database berada di lantai 2\n\nServer Backup ditempatkan di lantai...',
      correctAnswer: 'Lantai 4',
      distractors: [
        'Lantai 1',
        'Lantai 2',
        'Lantai 3',
        'Lantai dasar basement'
      ],
      summary: 'Database di lantai 2. Web tepat di atas Database, jadi Web di lantai 3. Tersisa lantai 1 dan 4. Backup lebih tinggi dari Mail, jadi Backup di lantai 4 dan Mail di lantai 1.',
      perOptionExp: {
        a: 'Lantai 1 ditempati oleh Server Mail.',
        b: 'Server Backup harus berada di lantai 4 karena lebih tinggi daripada Server Mail di lantai 1.',
        c: 'Lantai 2 ditempati oleh Server Database.',
        d: 'Lantai 3 ditempati oleh Server Web tepat di atas Database.',
        e: 'Gedung hanya terdiri atas lantai 1 hingga 4.'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'penugasan-modul-proyek',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Empat programmer (Rian, Sinta, Taufik, Umam) menangani empat modul berbeda (Frontend, Backend, Database, Security):\n- Rian tidak menangani Frontend maupun Security\n- Sinta menangani Backend\n- Taufik bukan penanggung jawab Security\n\nProgrammer yang menangani modul Security adalah...',
      correctAnswer: 'Umam',
      distractors: [
        'Rian',
        'Sinta',
        'Taufik',
        'Tidak ada yang bersedia'
      ],
      summary: 'Sinta = Backend. Tersisa: Frontend, Database, Security. Rian bukan Frontend dan bukan Security -> Rian = Database. Tersisa Taufik dan Umam untuk Frontend dan Security. Taufik bukan Security -> Taufik = Frontend. Maka Umam = Security.',
      perOptionExp: {
        a: 'Rian menangani Database.',
        b: 'Sinta menangani Backend.',
        c: 'Taufik menangani Frontend.',
        d: 'Seluruh modul wajib memiliki penanggung jawab resmi.',
        e: 'Berdasarkan eliminasi kendala, modul Security secara sah ditangani oleh Umam.'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'alokasi-hari-audit',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Audit sistem informasi pada 5 divisi (Kepegawaian, Keuangan, Humas, Logistik, Layanan) dilakukan Senin hingga Jumat:\n- Audit Keuangan dilakukan sebelum Kepegawaian, tetapi setelah Humas\n- Audit Layanan dilakukan tepat setelah Kepegawaian\n- Audit Humas tidak dilakukan pada hari Senin\n\nDivisi yang diaudit pada hari pertama (Senin) adalah...',
      correctAnswer: 'Divisi Logistik',
      distractors: [
        'Divisi Humas',
        'Divisi Keuangan',
        'Divisi Kepegawaian',
        'Divisi Layanan'
      ],
      summary: 'Rangkaian urutan: Humas -> Keuangan -> Kepegawaian -> Layanan (butuh 4 hari berurutan). Karena Humas bukan Senin, maka Humas=Selasa, Keuangan=Rabu, Kepegawaian=Kamis, Layanan=Jumat. Sehingga hari Senin adalah Divisi Logistik.',
      perOptionExp: {
        a: 'Divisi Logistik mengisi hari Senin karena rangkaian 4 divisi lainnya menempati Selasa-Jumat.',
        b: 'Humas dilarang diaudit pada hari Senin sesuai syarat premis.',
        c: 'Keuangan berada di urutan setelah Humas (Rabu).',
        d: 'Kepegawaian berada di urutan setelah Keuangan (Kamis).',
        e: 'Layanan berada di urutan penutup (Jumat).'
      },
      anchor: 'Bab_3#3.4'
    },
    {
      subtopic: 'evaluasi-prioritas-fitur',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Prioritas penyelesaian lima fitur aplikasi (F1, F2, F3, F4, F5) ditentukan sebagai berikut:\n- F1 diselesaikan sebelum F3\n- F4 diselesaikan sebelum F1 dan F2\n- F5 diselesaikan paling akhir setelah F3\n\nFitur yang diselesaikan pada prioritas pertama adalah...',
      correctAnswer: 'Fitur F4',
      distractors: [
        'Fitur F1',
        'Fitur F2',
        'Fitur F3',
        'Fitur F5'
      ],
      summary: 'F4 mendahului F1 dan F2. F1 mendahului F3. F5 paling akhir. Maka fitur pada urutan pertama adalah F4.',
      perOptionExp: {
        a: 'F1 didahului oleh F4.',
        b: 'F2 didahului oleh F4.',
        c: 'F3 diselesaikan setelah F1.',
        d: 'F4 tidak didahului fitur manapun dan mendahului seluruh cabang fitur lainnya.',
        e: 'F5 diselesaikan paling akhir.'
      },
      anchor: 'Bab_3#3.4'
    }
  ],

  'tiu-verbal-03-bacaan-penalaran-kritis': [
    {
      subtopic: 'ide-pokok-spbe',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Bacalah paragraf berikut:\n"Transformasi digital di sektor pemerintahan melalui Sistem Pemerintahan Berbasis Elektronik (SPBE) bukan sekadar pengadaan infrastruktur peladen dan komputer baru. Esensi reformasi digital terletak pada keterpaduan proses bisnis, standarisasi tata kelola data nasional, serta perubahan budaya kerja aparatur menuju keterbukaan informasi. Tanpa interoperabilitas antarsistem instansi, digitalisasi hanya akan melahirkan pulau-pulau aplikasi yang saling terisolasi dan memboroskan anggaran negara."\n\nIde pokok paragraf di atas adalah...',
      correctAnswer: 'Esensi SPBE terletak pada keterpaduan tata kelola dan proses bisnis, bukan sekadar infrastruktur',
      distractors: [
        'Anggaran pengadaan server kementerian mengalami pemborosan yang sangat parah',
        'Pemerintah pusat melarang instansi daerah membuat aplikasi pelayanan baru',
        'Teknologi komputer modern tidak diperlukan dalam birokrasi pemerintahan',
        'Seluruh pegawai negeri wajib digantikan oleh sistem kecerdasan buatan'
      ],
      summary: 'Ide pokok kalimat utama paragraf menegaskan esensi reformasi digital SPBE pada tata kelola data dan proses bisnis terpadu.',
      perOptionExp: {
        a: 'Pemborosan anggaran hanya dampak negatif dari ketiadaan interoperabilitas, bukan ide pokok.',
        b: 'Ide pokok merangkum gagasan sentral paragraf mengenai hakikat sejati transformasi SPBE.',
        c: 'Paragraf tidak melarang teknologi, melainkan menekankan keterpaduan arsitektur sistem.',
        d: 'Komputer dan peladen tetap dibutuhkan sebagai sarana pendukung.',
        e: 'Tidak ada wacana penggantian total pegawai dengan AI pada teks.'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'fakta-vs-opini',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Bacalah kalimat-kalimat berikut:\n(1) Serangan siber ransomware berhasil melumpuhkan akses pusat data sementara di beberapa kantor dinas.\n(2) Insiden tersebut mengakibatkan gangguan antrean pada layanan paspor dan imigrasi bandara selama empat hari.\n(3) Menurut sebagian pengamat, sistem keamanan siber Indonesia merupakan yang paling lemah di kawasan Asia Tenggara.\n(4) Badan Siber dan Sandi Negara segera menerjunkan tim tanggap darurat forensik digital ke lokasi pusat data.\n\nKalimat yang berisi opini (pendapat subjektif) adalah nomor...',
      correctAnswer: 'Kalimat (3)',
      distractors: [
        'Kalimat (1)',
        'Kalimat (2)',
        'Kalimat (4)',
        'Semua kalimat di atas adalah fakta terverifikasi'
      ],
      summary: 'Kalimat (3) memuat frasa "menurut sebagian pengamat" dan penilaian subjektif superlatif "paling lemah".',
      perOptionExp: {
        a: 'Kalimat (3) merupakan opini karena berisi tafsir subjektif pengamat yang belum tentu memiliki tolok ukur kuantitatif mutlak.',
        b: 'Kalimat (1) adalah kalimat fakta peristiwa serangan teknis yang terjadi secara objektif.',
        c: 'Kalimat (2) adalah fakta peristiwa dampak durasi antrean yang dapat diverifikasi datanya.',
        d: 'Kalimat (4) adalah fakta tindakan institusional yang dilakukan BSSN.',
        e: 'Terdapat kalimat opini yang jelas pada kalimat nomor (3).'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'simpulan-paragraf-sdi',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Bacalah teks berikut:\n"Kebijakan Satu Data Indonesia (SDI) dirancang untuk mengatasi fenomena tumpang-tindih data sektoral antarkementerian. Selama bertahun-tahun, data luas lahan pertanian, penerima subsidi pupuk, dan angka kemiskinan seringkali berbeda drastis antara instansi satu dengan lainnya. Dengan penerapan standar metadata baku, kode referensi tunggal, dan portal interoperabilitas, kebijakan SDI diharapkan menjadi rujukan tunggal dalam perumusan keputusan strategis pemerintah."\n\nSimpulan yang paling tepat dari teks tersebut adalah...',
      correctAnswer: 'Kebijakan Satu Data Indonesia hadir untuk menyatukan standar data sektoral agar kebijakan negara berbasis data yang valid',
      distractors: [
        'Kementerian Pertanian adalah instansi yang paling sering memalsukan data statistik',
        'Data kemiskinan di Indonesia tidak akan pernah dapat dihitung secara akurat',
        'Subsidi pupuk bagi petani harus dihentikan sementara sampai portal SDI selesai dibangun',
        'Portal SDI hanya dapat diakses oleh peneliti perguruan tinggi negeri terakreditasi A'
      ],
      summary: 'Simpulan merangkum tujuan utama SDI: menghapus disparitas data melalui standarisasi untuk mendukung akurasi kebijakan publik.',
      perOptionExp: {
        a: 'Menyudutkan satu instansi adalah fitnah yang tidak tertulis pada teks.',
        b: 'Klaim pesimistis ekstrem bertentangan dengan optimisme reformasi data dalam bacaan.',
        c: 'Simpulan logis komprehensif merangkum latar belakang, metode standarisasi, dan tujuan strategis SDI.',
        d: 'Penghentian subsidi tidak pernah disinggung dalam teks.',
        e: 'SDI adalah inisiatif keterbukaan data pemerintah untuk rujukan kebijakan nasional.'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'pernyataan-sesuai-teks',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Bacalah kutipan berikut:\n"Penerapan komputasi awan (cloud computing) oleh instansi pemerintah mampu memangkas biaya pemeliharaan server fisik lokal hingga 40 persen per tahun. Selain penghematan anggaran listrik dan pendingin ruangan data center, sistem cloud pemerintah juga mempermudah mekanisme disaster recovery saat terjadi bencana fisik di suatu daerah."\n\nPernyataan yang SESUAI dengan kutipan di atas adalah...',
      correctAnswer: 'Komputasi awan membantu penghematan anggaran operasional dan mempermudah pemulihan bencana sistem pemerintah',
      distractors: [
        'Komputasi awan mengakibatkan pemadaman listrik total di seluruh gedung instansi',
        'Pemerintah melarang pemanfaatan sistem disaster recovery di wilayah rawan gempa',
        'Biaya pemeliharaan server lokal naik 40 persen setelah migrasi ke cloud',
        'Pusat data fisik lokal lebih tahan bencana dibandingkan komputasi awan'
      ],
      summary: 'Kutipan secara eksplisit menyebut pemangkasan biaya operasional (40%) dan kemudahan disaster recovery pemulihan bencana.',
      perOptionExp: {
        a: 'Teks menyebutkan penghematan anggaran listrik, bukan pemadaman total.',
        b: 'Disaster recovery justru dipermudah dan didorong implementasinya.',
        c: 'Biaya dipangkas (turun 40%), bukan naik.',
        d: 'Cloud mempermudah pemulihan bencana dibandingkan server fisik lokal.',
        e: 'Pernyataan d selaras sempurna dengan isi kutipan bacaan.'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'maksud-tersirat-penulis',
      difficulty: 'sulit',
      keyLetter: 'b',
      stem: 'Bacalah teks berikut:\n"Kita sering membanggakan angka penetrasi pengguna internet di Indonesia yang menembus ratusan juta jiwa. Namun, di balik angka fantastis itu, mayoritas aktivitas online masyarakat masih terkonsentrasi pada konsumsi hiburan pasif di media sosial, sementara pemanfaatan untuk edukasi formal, literasi keuangan, dan ekonomi produktif masih sangat minim. Fenomena ini ibarat memiliki jalan tol megah yang hanya dilintasi delapan puluh persen oleh kendaraan mainan."\n\nMaksud tersirat penulis melalui metafora "jalan tol dan kendaraan mainan" adalah...',
      correctAnswer: 'Mengkritisi ketimpangan antara infrastruktur digital yang maju dengan kualitas pemanfaatannya yang belum produktif',
      distractors: [
        'Menuntut pemerintah menutup seluruh jalan tol yang melintasi pulau Jawa',
        'Mengimbau produsen mainan anak untuk menghentikan penjualan mobil mainan',
        'Mengharuskan tarif langganan internet dinaikkan agar masyarakat jera bermain media sosial',
        'Menilai bahwa pembangunan infrastruktur jaringan internet di Indonesia sia-sia belaka'
      ],
      summary: 'Penulis menggunakan analogi jalan tol (infrastruktur besar) dan kendaraan mainan (aktivitas tidak produktif) untuk menyindir kesenjangan nilai guna.',
      perOptionExp: {
        a: 'Penafsiran harfiah yang keliru terhadap majas metafora penulis.',
        b: 'Maksud tersirat adalah otokritik terhadap rendahnya literasi produktif di tengah kemajuan infrastruktur digital.',
        c: 'Kekeliruan memahami perumpamaan kiasan sastra.',
        d: 'Kenaikan tarif bukan solusi literasi yang ditawarkan penulis.',
        e: 'Infrastruktur tetap penting, yang dikritik adalah rendahnya produktivitas pemanfaatannya.'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'penentuan-judul-teks',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Bacalah teks berikut:\n"Implementasi kecerdasan buatan (artificial intelligence) dalam mendeteksi anomali transaksi penyaluran bantuan sosial terbukti meningkatkan akurasi data kemiskinan hingga 85 persen. Algoritma pembelajaran mesin mampu mengenali pola transaksi fiktif, kepemilikan ganda nomor induk kependudukan, dan ketidaksesuaian aset pemohon secara seketika (real-time). Melalui inovasi ini, potensi kebocoran anggaran negara dapat dicegah sebelum dana dicairkan ke rekening yang salah sasaran."\n\nJudul yang paling tepat dan representatif untuk bacaan di atas adalah...',
      correctAnswer: 'Pemanfaatan Kecerdasan Buatan dalam Pencegahan Salah Sasaran Bantuan Sosial',
      distractors: [
        'Kegagalan Penyaluran Bantuan Sosial di Indonesia',
        'Bahaya Ancaman Algoritma Pembelajaran Mesin bagi Masyarakat Miskin',
        'Penghapusan Nomor Induk Kependudukan oleh Sistem Komputer',
        'Daftar Hitam Rekening Penerima Bantuan Keuangan Pemerintah'
      ],
      summary: 'Judul yang baik merangkum subyek teknologi (AI) dan obyek manfaat utama (pencegahan salah sasaran bansos).',
      perOptionExp: {
        a: 'Judul ini tepat, positif, representatif, dan merangkum seluruh pesan keberhasilan sistem AI pada teks.',
        b: 'Teks justru membahas keberhasilan dan solusi pencegahan kebocoran bantuan.',
        c: 'AI pada teks digunakan secara konstruktif melindungi hak warga miskin.',
        d: 'NIK tidak dihapus, melainkan diverifikasi agar tidak ganda.',
        e: 'Teks tidak membahas pembuatan daftar hitam, melainkan deteksi pola fiktif.'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'kelemahan-arsitektur-monolitik',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Bacalah kutipan teknis berikut:\n"Banyak portal pelayanan publik generasi awal dibangun dengan arsitektur monolitik, di mana modul pengguna, pembayaran, pendaftaran, dan pelaporan terikat erat dalam satu basis kode tunggal. Ketika terjadi lonjakan akses pada modul pendaftaran seleksi, seluruh sistem berpotensi mengalami crash karena modul-modul lain ikut terbebani dan tidak dapat diskalakan secara mandiri. Hal inilah yang mendorong transisi ke arsitektur layanan mikro (microservices)."\n\nBerdasarkan kutipan di atas, kelemahan mendasar arsitektur monolitik adalah...',
      correctAnswer: 'Keterikatan erat antarfitur membuat sistem tidak dapat diskalakan per modul dan rentan mengalami kelumpuhan total saat satu modul terbebani',
      distractors: [
        'Membutuhkan biaya lisensi perangkat lunak yang jauh lebih mahal daripada microservices',
        'Tidak dapat diakses melalui peramban web pada komputer pribadi',
        'Seluruh basis kode sumber harus disimpan di kantor kementerian pusat secara manual',
        'Menyebabkan kerusakan permanen pada fisik prosesor komputer pengguna'
      ],
      summary: 'Teks menegaskan modularitas yang terikat erat (tightly coupled) membuat sistem monolitik tidak fleksibel diskalakan saat beban puncak.',
      perOptionExp: {
        a: 'Biaya lisensi bukan faktor teknis utama yang disorot kutipan.',
        b: 'Aplikasi monolitik tetap dapat diakses melalui web browser umum.',
        c: 'Tightly coupled dan ketiadaan independensi penskalaan (scaling) adalah kelemahan spesifik monolitik menurut teks.',
        d: 'Lokasi penyimpanan repositori kode tidak membatalkan arsitektur monolitik.',
        e: 'Kelemahan berada pada perangkat lunak sisi server, bukan merusak prosesor klien.'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'hak-pemilik-data-pdp',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Bacalah teks berikut:\n"Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi secara tegas menempatkan subjek data pribadi sebagai pemilik hak utama. Pengendali data di instansi pemerintah wajib meminta persetujuan yang sah dan eksplisit sebelum memproses data warga. Selain itu, pemilik data berhak meminta perbaikan atas kesalahan data dirinya, menuntut ganti rugi atas kebocoran data akibat kelalaian, serta menarik kembali persetujuan pemrosesan data sewaktu-waktu."\n\nSalah satu hak subjek data pribadi yang ditegaskan dalam teks adalah...',
      correctAnswer: 'Berhak meminta perbaikan atas data dirinya yang salah dan menuntut ganti rugi jika terjadi kebocoran akibat kelalaian',
      distractors: [
        'Berhak menghapus basis data kependudukan nasional secara sepihak dari rumah',
        'Wajib menyerahkan seluruh kata sandi rekening bank kepada petugas dinas',
        'Berhak membagikan data identitas tetangga ke media sosial tanpa izin',
        'Dibebaskan dari seluruh kewajiban hukum sebagai warga negara Republik Indonesia'
      ],
      summary: 'Teks menyebutkan hak meminta perbaikan kesalahan data, hak ganti rugi kebocoran akibat kelalaian, dan hak menarik persetujuan.',
      perOptionExp: {
        a: 'Warga negara tidak memiliki hak merusak atau menghapus basis data nasional.',
        b: 'Kata sandi pribadi adalah data rahasia yang tidak boleh diserahkan kepada pihak lain.',
        c: 'Membagikan data orang lain tanpa hak melanggar ketentuan pidana UU PDP.',
        d: 'Hak privasi data tidak menghapuskan kewajiban hukum konstitusional warga.',
        e: 'Hak perbaikan data dan hak ganti rugi kebocoran tertulis eksplisit di dalam teks.'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'kerja-jarak-jauh-asn',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Bacalah teks berikut:\n"Penerapan skema kerja fleksibel (Flexible Working Arrangement) bagi ASN di bidang teknologi informasi menuntut pergeseran paradigma evaluasi kinerja. Parameter keberhasilan tidak lagi diukur dari jam kehadiran fisik di kantor, melainkan dari ketercapaian target luaran proyek perangkat lunak dan keandalan sistem yang dikelola. Sistem pemantauan kinerja berbasis penugasan digital menjadi kunci menjaga disiplin dan akuntabilitas kerja jarak jauh."\n\nKalimat utama paragraf di atas adalah...',
      correctAnswer: 'Penerapan skema kerja fleksibel bagi ASN di bidang TI menuntut pergeseran paradigma evaluasi kinerja',
      distractors: [
        'Pegawai negeri sipil tidak perlu lagi mematuhi aturan disiplin jam kerja kantor',
        'Aplikasi komputer pemantau proyek berhasil menggantikan peran pimpinan instansi',
        'Seluruh kantor kementerian harus segera ditutup dan dijual kepada investor swasta',
        'Target luaran perangkat lunak tidak dapat diukur secara kuantitatif'
      ],
      summary: 'Kalimat utama terletak di awal paragraf (deduktif): tuntutan pergeseran paradigma evaluasi pada skema kerja fleksibel.',
      perOptionExp: {
        a: 'Disiplin tetap wajib ditegakkan melalui akuntabilitas target luaran.',
        b: 'Kalimat pertama merupakan kalimat utama yang memuat gagasan sentral paragraf deduktif ini.',
        c: 'Pimpinan tetap memegang peran supervisi melalui sistem digital.',
        d: 'Gedung kantor dinas tetap merupakan aset milik negara yang sah.',
        e: 'Target luaran perangkat lunak justru dapat diukur secara objektif.'
      },
      anchor: 'Bab_3#3.5'
    },
    {
      subtopic: 'inklusivitas-web-wcag',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Bacalah kutipan berikut:\n"Standar aksesibilitas Web Content Accessibility Guidelines (WCAG) 2.1 level AA menetapkan empat prinsip fundamental dalam desain web publik: perceivable (dapat dirasakan), operable (dapat dioperasikan), understandable (dapat dipahami), dan robust (tangguh). Portal instansi yang memenuhi standar ini memastikan bahwa tuna netra pengguna pembaca layar (screen reader) maupun difabel fisik pengguna keyboard dapat mengakses informasi layanan secara mandiri tanpa hambatan arsitektur digital."\n\nSimpulan induktif dari kutipan bacaan tersebut adalah...',
      correctAnswer: 'Penerapan standar WCAG pada portal instansi menjamin kesetaraan hak akses layanan digital bagi seluruh warga, termasuk penyandang disabilitas',
      distractors: [
        'Penggunaan mouse komputer diwajibkan bagi seluruh pengguna aplikasi pemerintahan',
        'Penyandang disabilitas dilarang mengakses layanan publik jika tidak memiliki screen reader tipe premium',
        'Portal instansi pemerintah hanya boleh dibangun dengan teks hitam putih tanpa gambar grafis',
        'Prinsip keterpahaman web hanya berlaku bagi pakar teknologi informasi bersertifikat'
      ],
      summary: 'Kepatuhan pada WCAG menjamin inklusivitas dan non-diskriminasi bagi seluruh warga berkebutuhan khusus.',
      perOptionExp: {
        a: 'Simpulan induktif merangkum pesan utama teks bahwa WCAG mewujudkan keadilan aksesibilitas bagi semua warga.',
        b: 'WCAG justru mewajibkan aksesibilitas keyboard tanpa ketergantungan pada mouse.',
        c: 'Layanan publik wajib mudah diakses oleh perangkat screen reader standar tanpa biaya memberatkan.',
        d: 'Gambar grafis diperbolehkan asalkan disertai teks alternatif (alt text) deskriptif.',
        e: 'Prinsip understandable ditujukan untuk kemudahan pemahaman masyarakat awam pengguna awam.'
      },
      anchor: 'Bab_3#3.5'
    }
  ]
};

console.log('[tiu-verbal-content] Data TIU Verbal siap.');
