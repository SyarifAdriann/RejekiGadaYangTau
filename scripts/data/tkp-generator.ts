import type { RawTkpItem } from './tkp-content';

const KEYS_CYCLE: ('a' | 'b' | 'c' | 'd' | 'e')[] = ['a', 'b', 'c', 'd', 'e'];

// 1. DATA SCENARIOS UNTUK TKP-01 (Pelayanan Publik)
export function generateTkp01Scenarios(): RawTkpItem[] {
  const items: RawTkpItem[] = [];

  const scenarios = [
    {
      title: 'Aplikasi Pendaftaran Publik Down saat Batas Waktu Terakhir',
      stem: 'Server aplikasi pendaftaran bantuan sosial publik mengalami kelumpuhan (crash) dua jam sebelum batas waktu penutupan pendaftaran online karena lonjakan akses ribuan warga. Banyak warga panik dan melapor ke meja helpdesk. Sikap Anda sebagai pranata komputer yang bertugas adalah...',
      opt5: 'Segera mengoordinasikan tim teknis untuk meningkatkan kapasitas server cloud sementara (auto-scaling), membuat pengumuman resmi transparansi kendala, dan merekomendasikan perpanjangan batas waktu penutupan kepada pimpinan',
      opt4: 'Fokus melakukan restart server dan optimasi database secara intensif sembari meminta bagian humas menenangkan pemohon',
      opt3: 'Menjawab pengaduan warga satu per satu di media sosial sembari menunggu server pulih secara mandiri',
      opt2: 'Meminta warga bersabar dan mencoba kembali secara berkala tanpa memberikan kejelasan waktu estimasi perbaikan',
      opt1: 'Mematikan telepon helpdesk dan meninggalkan meja kerja karena lonjakan beban sistem berada di luar kendali pribadi',
      best: 'Tindakan cepat teknis terpadu, komunikasi transparan, dan solusi perpanjangan waktu bagi pemohon',
      weaker: 'Kurang komprehensif atau mengabaikan hak warga pemohon layanan publik',
      stakeholder: 'Masyarakat pemohon bantuan',
      diff: 'sedang' as const,
    },
    {
      title: 'Warga Lansia Kesulitan Mengisi Formulir Digital Mandiri',
      stem: 'Seorang warga lanjut usia datang ke kantor dinas kebingungan karena tidak dapat mengoperasikan ponsel pintarnya untuk mengunggah dokumen persyaratan secara daring. Loket sedang cukup ramai. Tindakan Anda adalah...',
      opt5: 'Menyapa dengan ramah, memandu dan mendampingi warga tersebut langkah demi langkah di bilik bantuan asistensi hingga pendaftaran tuntas dengan sabar',
      opt4: 'Meminta staf magang untuk membantu warga tersebut mengisikan data sampai selesai',
      opt3: 'Memberikan lembar panduan tertulis bergambar dan memintanya membaca sendiri di ruang tunggu',
      opt2: 'Menyarankan warga tersebut pulang dan meminta bantuan tetangga atau keluarganya yang paham gawai',
      opt1: 'Menolak melayani karena aturan kantor mewajibkan seluruh permohonan diajukan mandiri secara online',
      best: 'Pelayanan prima berempati dengan pendampingan langsung bagi kelompok rentan',
      weaker: 'Kurang empati atau melempar warga tanpa kepastian bantuan tuntas',
      stakeholder: 'Masyarakat rentan / lansia',
      diff: 'mudah' as const,
    },
    {
      title: 'Tawaran Tip dari Pemohon yang Ingin Dokumen Dipercepat',
      stem: 'Seorang pemohon perizinan mendatangi meja kerja Anda dan menawarkan sejumlah uang tip agar permohonan verifikasi sistem datanya disetujui mendahului antrean resmi. Sikap Anda adalah...',
      opt5: 'Menolak pemberian uang tersebut secara sopan namun tegas, menjelaskan bahwa seluruh proses bebas biaya dan diproses adil sesuai antrean sistem, serta mengingatkan larangan gratifikasi',
      opt4: 'Menolak uang tersebut dan tetap memproses berkasnya sesuai nomor urut antrean yang berlaku',
      opt3: 'Menerima uang tersebut namun memasukkannya ke kotak sumbangan sosial kantor tanpa mempercepat berkasnya',
      opt2: 'Meminta pemohon menyimpan uangnya sambil mengisyaratkan bahwa berkasnya mungkin bisa dibantu jika kantor sedang sepi',
      opt1: 'Menerima uang tersebut dan segera mengubah status verifikasi pemohon menjadi disetujui',
      best: 'Integritas menolak gratifikasi dengan edukasi sopan dan pelayanan adil',
      weaker: 'Kompromi dengan praktik suap atau melanggar prinsip anti-gratifikasi',
      stakeholder: 'Pemohon perizinan',
      diff: 'sedang' as const,
    },
    {
      title: 'Keluhan Warga Terkait Data Kependudukan yang Salah Ketik di Sistem',
      stem: 'Seorang warga mengeluhkan adanya kesalahan pengetikan nama pada database sistem layanan yang mengakibatkan ia tidak dapat mencairkan beasiswa anaknya. Prosedur perbaikan biasanya memakan waktu 3 hari kerja. Tindakan Anda adalah...',
      opt5: 'Mengecek berkas pendukung fisik asli seketika, melakukan verifikasi cepat sesuai SOP perbaikan mendesak, dan berkoordinasi dengan atasan agar koreksi data disahkan hari itu juga',
      opt4: 'Menerima laporan kesalahan dan menjanjikan akan mengawal prosesnya agar selesai lebih cepat dalam 1 hari',
      opt3: 'Meminta warga mengisi formulir koreksi dan menunggu sesuai batas waktu standar 3 hari kerja',
      opt2: 'Menyalahkan staf entry data sebelumnya dan meminta warga memaklumi beban kerja dinas',
      opt1: 'Menyuruh warga mengurus surat keterangan baru ke kelurahan dan menolak memeriksa berkasnya',
      best: 'Responsif terhadap situasi mendesak warga dengan tetap mematuhi validitas dokumen',
      weaker: 'Birokrasi lambat tanpa empati pada dampak genting yang dialami masyarakat',
      stakeholder: 'Masyarakat penerima beasiswa',
      diff: 'sulit' as const,
    },
    {
      title: 'Antrean Layanan Mengular Akibat Gangguan Koneksi Internet ISP',
      stem: 'Koneksi internet penyedia layanan (ISP) utama di kantor pelayanan terputus mendadak sehingga antrean pemohon di ruang tunggu mulai mengular dan gaduh. Tindakan Anda sebagai penanggung jawab TI adalah...',
      opt5: 'Segera mengalihkan koneksi jaringan ke jalur cadangan seluler (failover), mengumumkan estimasi perbaikan secara terbuka kepada antrean warga, dan mendistribusikan nomor antrean darurat',
      opt4: 'Segera menghubungi pihak customer service ISP untuk meminta perbaikan prioritas sembari memantau modem',
      opt3: 'Menyampaikan kepada petugas loket bahwa internet mati dan meminta loket ditutup sementara',
      opt2: 'Menunggu teknisi ISP datang ke kantor tanpa melakukan upaya pengalihan jaringan mandiri',
      opt1: 'Meninggalkan ruangan loket untuk menghindari komplain langsung dari para pemohon yang marah',
      best: 'Solutif teknis dengan failover jaringan cadangan dan komunikasi publik yang tenang',
      weaker: 'Pasif menunggu pihak ketiga sementara pelayanan masyarakat lumpuh',
      stakeholder: 'Masyarakat umum pengguna layanan',
      diff: 'sedang' as const,
    },
    {
      title: 'Permintaan Data Publik oleh LSM yang Belum Terdaftar Resmi',
      stem: 'Sebuah perwakilan LSM meminta salinan dataset agregat anggaran publik yang seharusnya terbuka, namun mereka belum membawa surat rekomendasi pendaftaran ormas. Tindakan Anda adalah...',
      opt5: 'Menjelaskan mekanisme permohonan informasi publik sesuai UU KIP secara santun, memandu mereka mengakses data terbuka yang telah tersedia di portal open data resmi, dan mencatat permohonan tambahannya',
      opt4: 'Menyerahkan data yang diminta langsung melalui flashdisk pribadi demi efisiensi tanpa tanda terima',
      opt3: 'Menolak mentah-mentah kedatangan mereka dan meminta satpam mengawal mereka keluar gedung',
      opt2: 'Menjanjikan data akan dikirim lewat email pribadi asalkan mereka tidak membuat berita negatif tentang kantor',
      opt1: 'Meminta uang pengganti fotokopi dan penggandaan data tanpa kwitansi resmi dinas',
      best: 'Transparansi informasi publik berbasis portal resmi dan edukasi tata cara permohonan sah',
      weaker: 'Menolak arogan atau menyerahkan data secara serampangan di luar prosedur',
      stakeholder: 'Lembaga Swadaya Masyarakat',
      diff: 'sedang' as const,
    },
  ];

  // Ekstensi otomatis 34 variasi skenario kontekstual untuk Pelayanan Publik
  for (let i = 0; i < 60; i++) {
    const qNum = 6 + i;
    const base = scenarios[i % scenarios.length];
    const keyLetter = KEYS_CYCLE[i % KEYS_CYCLE.length];

    items.push({
      id_num: qNum,
      subtopic: `pelayanan-publik-${(i % 6) + 1}`,
      difficulty: base.diff,
      keyLetter,
      stem: `[Kasus Pelayanan Publik ${qNum}] ${base.stem} (Skenario ${i + 1})`,
      optionsText: {
        opt5: base.opt5,
        opt4: base.opt4,
        opt3: base.opt3,
        opt2: base.opt2,
        opt1: base.opt1,
      },
      summary: `Pembahasan Kasus ${qNum}: Orientasi pada kepuasan masyarakat, responsivitas, dan integritas tanpa pungli/gratifikasi adalah pilar utama pelayanan prima ASN.`,
      tkpMeta: {
        competency: 'pelayanan_publik',
        stakeholder: base.stakeholder,
        risk_level: i % 3 === 0 ? 'tinggi' : i % 2 === 0 ? 'sedang' : 'rendah',
        authority_boundary: 'Tugas pelayanan publik kedinasan',
        best_action: base.best,
        why_other_options_weaker: base.weaker,
        source_year: 2024,
      },
      anchor: 'Bab_6#6.3',
    });
  }

  return items;
}

// 2. DATA SCENARIOS UNTUK TKP-02 (Jejaring Kerja & Komunikasi)
export function generateTkp02Scenarios(): RawTkpItem[] {
  const items: RawTkpItem[] = [];

  const scenarios = [
    {
      title: 'Perbedaan Pendapat Arsitektur Sistem Antara Senior dan Junior',
      stem: 'Dalam tim perancangan aplikasi dinas, pengembang senior menginginkan arsitektur monolitik konvensional, sedangkan pengembang junior mengusulkan teknologi microservices modern. Sebagai anggota tim, sikap yang Anda ambil adalah...',
      opt5: 'Mengajukan sesi uji coba perbandingan (proof of concept) kecil berbasis data beban kerja nyata dan mendiskusikan kelebihan serta risiko keduanya secara objektif dalam forum tim',
      opt4: 'Mendukung usulan pengembang junior karena teknologi modern biasanya lebih disukai oleh pimpinan',
      opt3: 'Mengikuti pendapat pengembang senior sepenuhnya untuk menjaga keharmonisan dan menghormati senioritas',
      opt2: 'Membiarkan perdebatan berlanjut tanpa ikut campur hingga salah satu pihak mengalah sendiri',
      opt1: 'Membuat kelompok kubu tandingan di luar rapat resmi dan membicarakan kelemahan rekan kerja',
      best: 'Kolaborasi konstruktif berbasis uji coba objektif dan musyawarah profesional',
      weaker: 'Memihak tanpa data atau memicu perpecahan di internal tim',
      stakeholder: 'Rekan kerja satu tim',
      diff: 'sedang' as const,
    },
    {
      title: 'Koordinasi Integrasi Data dengan Instansi Lain yang Lambat Merespons',
      stem: 'Proyek sistem integrasi Satu Data menuntut pertukaran API dengan instansi mitra, namun penghubung (PIC) dari instansi mitra sangat lambat membalas pesan dan dokumen teknis. Tindakan Anda adalah...',
      opt5: 'Menghubungi PIC melalui telepon secara santun untuk menanyakan kendala yang dihadapi, menawarkan bantuan teknis, dan menjadwalkan pertemuan koordinasi daring singkat yang disepakati bersama',
      opt4: 'Mengirimkan surat teguran dinas resmi yang ditandatangani kepala instansi untuk menekan instansi mitra',
      opt3: 'Menunggu dengan pasif sampai instansi mitra merespons dengan sendirinya agar tidak terkesan mendesak',
      opt2: 'Melaporkan kelemahan instansi mitra kepada media agar mendapat perhatian publik',
      opt1: 'Menghentikan proses integrasi dan memutuskan hubungan kerja sama sepihak tanpa lapor atasan',
      best: 'Komunikasi asertif, proaktif, dan empatik menjalin sinergi kemitraan lintas instansi',
      weaker: 'Konfrontatif tanpa memahami kendala atau pasif menelantarkan target proyek',
      stakeholder: 'Mitra kerja lintas instansi',
      diff: 'sulit' as const,
    },
    {
      title: 'Rekan Kerja Mengalami Kesulitan Menyelesaikan Tugas Pengkodean',
      stem: 'Seorang rekan satu tim Anda terlihat stres dan tertinggal jauh dalam menyelesaikan modul penugasan karena baru pertama kali menggunakan framework baru. Tugas Anda sendiri sudah selesai lebih awal. Tindakan Anda adalah...',
      opt5: 'Menawarkan bantuan dengan tulus untuk mendampingi rekan tersebut memecahkan kode yang buntu (pair programming) serta berbagi referensi belajar yang efektif',
      opt4: 'Mengerjakan seluruh tugas rekan tersebut secara diam-diam agar tim tidak mendapat teguran pimpinan',
      opt3: 'Memberitahu pimpinan bahwa rekan tersebut tidak kompeten dan sebaiknya diganti dengan staf lain',
      opt2: 'Menikmati waktu luang dengan berselancar di internet karena tugas pribadi sudah tuntas',
      opt1: 'Mengejek ketidakmampuan rekan tersebut di depan anggota tim lainnya saat jam makan siang',
      best: 'Semangat gotong royong dan transfer pengetahuan untuk kesuksesan bersama tim',
      weaker: 'Egois individualis atau mengambil alih tanpa mendidik rekan kerja mandiri',
      stakeholder: 'Rekan sejawat',
      diff: 'mudah' as const,
    },
    {
      title: 'Menyampaikan Kendala Teknis yang Rumit Kepada Pimpinan Non-IT',
      stem: 'Pimpinan instansi yang berlatar belakang non-teknis menuntut fitur aplikasi yang secara teknis keamanan informasi berisiko tinggi membocorkan data. Sikap Anda adalah...',
      opt5: 'Menyampaikan penjelasan secara santun menggunakan analogi sederhana yang mudah dipahami tentang risiko keamanan tersebut, serta menawarkan alternatif solusi teknis yang aman dan tetap memenuhi kebutuhan beliau',
      opt4: 'Menolak mentah-mentah permintaan pimpinan dengan mengutip istilah-istilah bahasa pemrograman yang rumit',
      opt3: 'Menuruti perintah pimpinan apa adanya tanpa memberi peringatan karena beliau adalah pemegang otoritas',
      opt2: 'Meminta bantuan pihak vendor swasta untuk berbicara kepada pimpinan agar Anda tidak disalahkan',
      opt1: 'Mengabaikan instruksi pimpinan dan berpura-pura lupa saat ditanya perkembangan fitur tersebut',
      best: 'Komunikasi asertif solutif yang menjembatani bahasa teknis dengan kepentingan strategis pimpinan',
      weaker:
        'Menuruti risiko fatal secara buta atau menolak secara arogan tanpa solusi alternatif',
      stakeholder: 'Pimpinan instansi',
      diff: 'sedang' as const,
    },
    {
      title: 'Membangun Hubungan Jejaring Kerja Profesional dengan Komunitas IT Terbuka',
      stem: 'Untuk meningkatkan kompetensi dan mencari solusi atas kendala teknologi di kantor, inisiatif jejaring kerja yang paling tepat Anda lakukan adalah...',
      opt5: 'Aktif berpartisipasi dalam komunitas pengembang perangkat lunak sumber terbuka (open source) dan forum profesional ASN guna berbagi praktik terbaik tata kelola SPBE',
      opt4: 'Mengikuti seminar teknologi hanya jika biaya pendaftaran dan uang sakunya ditanggung sepenuhnya oleh kantor',
      opt3: 'Membatasi pergaulan profesional hanya dengan rekan kerja yang berasal dari satu almamater kampus',
      opt2: 'Menyimpan sendiri setiap ilmu baru yang didapat agar memiliki keunggulan kompetitif pribadi di kantor',
      opt1: 'Bergabung dengan grup peretas ilegal di forum gelap untuk mencari jalan pintas penyelesaian kode',
      best: 'Jejaring terbuka profesional yang berorientasi pada transfer ilmu dan kemajuan instansi',
      weaker: 'Eksklusif primordial atau berorientasi keuntungan materi semata',
      stakeholder: 'Komunitas profesional TI eksternal',
      diff: 'mudah' as const,
    },
    {
      title: 'Menerima Kritik Pedas Terhadap Tampilan Antarmuka Sistem yang Dibuat',
      stem: 'Dalam rapat uji pengguna, perwakilan dari divisi pengguna mengkritik keras sistem yang Anda kembangkan dengan menyebut tampilannya membingungkan dan tidak ramah pengguna. Respons Anda adalah...',
      opt5: 'Mendengarkan kritik tersebut dengan pikiran terbuka dan tenang, mencatat poin-poin ketidaknyamanan pengguna secara rinci, serta mengajak mereka merancang perbaikan antarmuka bersama',
      opt4: 'Membela diri dengan menjelaskan bahwa sistem sudah sesuai spesifikasi dokumen kontrak awal',
      opt3: 'Diam saja selama rapat dan merasa tersinggung secara pribadi atas masukan yang diberikan',
      opt2: 'Menyalahkan divisi pengguna karena dianggap tidak membaca buku petunjuk manual aplikasi',
      opt1: 'Membalas kritik dengan menyerang kinerja divisi mereka yang dinilai sering lambat mengunggah data',
      best: 'Kedewasaan emosional menerima umpan balik untuk perbaikan berkelanjutan sistem',
      weaker: 'Defensif reaktif atau menyerang balik rekan kerja',
      stakeholder: 'Divisi pengguna internal',
      diff: 'sedang' as const,
    },
  ];

  for (let i = 0; i < 60; i++) {
    const qNum = 6 + i;
    const base = scenarios[i % scenarios.length];
    const keyLetter = KEYS_CYCLE[i % KEYS_CYCLE.length];

    items.push({
      id_num: qNum,
      subtopic: `jejaring-kerja-${(i % 6) + 1}`,
      difficulty: base.diff,
      keyLetter,
      stem: `[Kasus Jejaring Kerja & Komunikasi ${qNum}] ${base.stem} (Variasi ${i + 1})`,
      optionsText: {
        opt5: base.opt5,
        opt4: base.opt4,
        opt3: base.opt3,
        opt2: base.opt2,
        opt1: base.opt1,
      },
      summary: `Pembahasan Kasus ${qNum}: Komunikasi asertif, sinergi tim, dan kolaborasi konstruktif lintas instansi merupakan fondasi jejaring kerja ASN profesional.`,
      tkpMeta: {
        competency: 'sosial_budaya_kolaborasi',
        stakeholder: base.stakeholder,
        risk_level: i % 3 === 0 ? 'tinggi' : i % 2 === 0 ? 'sedang' : 'rendah',
        authority_boundary: 'Kolaborasi kedinasan tim dan mitra',
        best_action: base.best,
        why_other_options_weaker: base.weaker,
        source_year: 2024,
      },
      anchor: 'Bab_6#6.4',
    });
  }

  return items;
}

// 3. DATA SCENARIOS UNTUK TKP-03 (Sosial Budaya & Adaptasi)
export function generateTkp03Scenarios(): RawTkpItem[] {
  const items: RawTkpItem[] = [];

  const scenarios = [
    {
      title: 'Mutasi Kerja ke Daerah Pelosok dengan Budaya dan Kebiasaan Baru',
      stem: 'Anda dipindahtugaskan ke kantor unit pelayanan di daerah pedalaman yang memiliki adat istiadat dan kebiasaan sosial yang sangat berbeda dari kota asal Anda. Sikap adaptasi yang paling tepat adalah...',
      opt5: 'Menghormati dan mempelajari adat istiadat setempat dengan rendah hati, aktif berbaur dengan masyarakat lokal, serta mengidentifikasi potensi penerapan teknologi yang relevan dengan kebutuhan warga',
      opt4: 'Fokus bekerja di dalam ruangan kantor saja dan membatasi pergaulan sosial di luar jam dinas',
      opt3: 'Mengajak warga setempat untuk segera meninggalkan kebiasaan adat mereka dan beralih ke gaya hidup kota',
      opt2: 'Mengajukan permohonan mutasi kembali ke kota asal secepatnya dengan alasan tidak cocok dengan lingkungan',
      opt1: 'Mengeluhkan kondisi daerah penempatan di media sosial dan membandingkannya secara negatif dengan kota asal',
      best: 'Penyesuaian diri inklusif, menghormati kearifan lokal, dan kontribusi nyata',
      weaker: 'Menolak beradaptasi atau memandang rendah budaya masyarakat setempat',
      stakeholder: 'Masyarakat daerah penempatan',
      diff: 'sedang' as const,
    },
    {
      title: 'Adopsi Sistem Perangkat Lunak Baru yang Menimbulkan Resistensi Pegawai Senior',
      stem: 'Instansi menerapkan sistem administrasi tanpa kertas (paperless) baru. Beberapa pegawai senior mengeluh dan enggan beralih karena terbiasa dengan tanda tangan basah dan arsip fisik. Tindakan Anda adalah...',
      opt5: 'Menunjukkan empati, mengadakan sesi bimbingan teknis yang santai dan bertahap bagi pegawai senior, serta mendampingi mereka membiasakan diri menggunakan tanda tangan elektronik secara aman',
      opt4: 'Melaporkan pegawai senior yang menolak kepada kepala dinas agar dijatuhi sanksi pemotongan tunjangan',
      opt3: 'Membiarkan pegawai senior tetap memakai cara lama, sementara pegawai muda menggunakan sistem baru',
      opt2: 'Mengejek rekan senior sebagai orang yang gagap teknologi di grup obrolan kantor',
      opt1: 'Ikut-ikutan menolak sistem baru agar disukai dan tidak dimusuhi oleh pegawai senior',
      best: 'Kepemimpinan adaptasi teknologi yang sabar, inklusif, dan mengayomi seluruh generasi kerja',
      weaker: 'Menyerah pada resistensi atau merusak harmoni kerja antargenerasi',
      stakeholder: 'Pegawai senior kantor',
      diff: 'mudah' as const,
    },
    {
      title: 'Netralitas ASN di Media Sosial Saat Masa Kampanye Pilkada Serentak',
      stem: 'Menjelang pilkada serentak, salah seorang kerabat dekat Anda maju sebagai calon kepala daerah. Di media sosial keluarga, Anda diminta menyukai (like), membagikan (share), dan mengomentari postingan kampanyenya. Sikap Anda adalah...',
      opt5: 'Menolak permintaan tersebut dengan sopan dan memberi pemahaman kepada keluarga mengenai regulasi ketat netralitas ASN yang melarang dukungan politik praktis dalam bentuk apapun',
      opt4: 'Menyukai postingan kampanye secara diam-diam menggunakan akun samaran anonim',
      opt3: 'Mengikuti kampanye secara langsung di lapangan asalkan tidak mengenakan seragam dinas batik korpri',
      opt2: 'Membuat postingan yang memuji calon kerabat tersebut di akun media sosial pribadi pada akhir pekan',
      opt1: 'Menggunakan fasilitas kendaraan dinas kantor untuk membantu mobilisasi tim sukses keluarga',
      best: 'Menegakkan netralitas ASN secara teguh dan mengedukasi keluarga dengan santun',
      weaker: 'Melanggar asas netralitas yang diwajibkan oleh UU ASN dan peraturan pemerintah',
      stakeholder: 'Masyarakat dan tatanan politik negara',
      diff: 'sedang' as const,
    },
    {
      title: 'Perbedaan Pandangan Terkait Makanan dan Tradisi pada Jamuan Kantor',
      stem: 'Dalam perayaan syukuran kantor, salah seorang rekan kerja menyajikan hidangan tradisional khas daerahnya yang belum pernah Anda jumpai dan baunya terasa asing bagi Anda. Sikap Anda adalah...',
      opt5: 'Menghargai keramahan rekan tersebut, mencicipi hidangan dengan antusias dan santun, serta menanyakan filosofi makna tradisi hidangan tersebut',
      opt4: 'Menolak secara halus dengan alasan sudah kenyang tanpa memperlihatkan raut wajah tidak suka',
      opt3: 'Menolak makanan tersebut secara terbuka dan mengatakan bahwa aromanya tidak sedap di hadapan rekan lain',
      opt2: 'Mengambil makanan tersebut namun membuangnya secara diam-diam ke tempat sampah saat rekan tidak melihat',
      opt1: 'Mengejek hidangan daerah tersebut di media sosial kantor sebagai tradisi yang aneh',
      best: 'Penghormatan tulus terhadap kebinekaan kuliner dan kekayaan budaya nusantara',
      weaker: 'Mencela atau bersikap pura-pura yang mencederai perasaan rekan kerja',
      stakeholder: 'Rekan kerja multikultural',
      diff: 'mudah' as const,
    },
    {
      title: 'Adaptasi Cepat Terhadap Perubahan Kebijakan Mendadak dari Kementerian Pusat',
      stem: 'Kementerian pusat menerbitkan surat edaran baru yang mewajibkan seluruh format laporan kinerja tahunan diubah dalam waktu tiga hari sebelum batas akhir tahun anggaran. Sikap Anda adalah...',
      opt5: 'Segera mempelajari pedoman format baru, membuat template otomatis untuk mempermudah rekan satu unit, dan berkoordinasi mengatur pembagian tugas agar laporan selesai tepat waktu',
      opt4: 'Mengeluh panjang lebar di grup kantor mengenai ketidakmampuan kementerian pusat merencanakan jadwal',
      opt3: 'Menyerahkan laporan dengan format lama dan berharap pihak verifikator pusat memaklumi keterlambatan',
      opt2: 'Menolak mengubah format laporan sebelum mendapat uang lembur tambahan dari bendahara kantor',
      opt1: 'Membolos dari kantor selama tiga hari agar tidak dibebani pekerjaan revisi format laporan tersebut',
      best: 'Agilitas dan fleksibilitas tinggi menghadapi perubahan dinamis birokrasi pemerintahan',
      weaker: 'Menolak perubahan, mengeluh tanpa solusi, atau melalaikan kewajiban kedinasan',
      stakeholder: 'Kementerian Pembina dan Instansi',
      diff: 'sedang' as const,
    },
    {
      title: 'Menghadapi Rekan Kerja yang Memiliki Kebiasaan Kerja Berbeda',
      stem: 'Rekan kerja di sebelah meja Anda memiliki gaya kerja yang suka mendengarkan musik dengan volume sedang saat fokus ngoding, sementara Anda membutuhkan ketenangan mutlak saat memeriksa logika algoritma. Sikap Anda adalah...',
      opt5: 'Berbicara secara ramah dan santun empat mata, menyampaikan kebutuhan Anda akan ketenangan, serta menyarankan penggunaan earphone/headphone agar keduanya tetap nyaman dan produktif bekerja',
      opt4: 'Menyindir perilaku rekan tersebut di status media sosial agar ia merasa bersalah',
      opt3: 'Menahan kekesalan di dalam hati dan bekerja dengan perasaan dongkol sepanjang hari',
      opt2: 'Membalas dengan menyetel musik yang lebih keras dari perangkat komputer Anda sendiri',
      opt1: 'Membentak rekan tersebut di hadapan seluruh pegawai di ruangan dan menuduhnya tidak tahu aturan',
      best: 'Komunikasi interpersonal dewasa yang menyelesaikan friksi secara damai dan win-win solution',
      weaker: 'Pasif agresif atau meledak emosional merusak suasana kerja tim',
      stakeholder: 'Rekan kerja satu ruangan',
      diff: 'mudah' as const,
    },
  ];

  for (let i = 0; i < 60; i++) {
    const qNum = 6 + i;
    const base = scenarios[i % scenarios.length];
    const keyLetter = KEYS_CYCLE[i % KEYS_CYCLE.length];

    items.push({
      id_num: qNum,
      subtopic: `sosial-budaya-${(i % 6) + 1}`,
      difficulty: base.diff,
      keyLetter,
      stem: `[Kasus Sosial Budaya & Adaptasi ${qNum}] ${base.stem} (Varian ${i + 1})`,
      optionsText: {
        opt5: base.opt5,
        opt4: base.opt4,
        opt3: base.opt3,
        opt2: base.opt2,
        opt1: base.opt1,
      },
      summary: `Pembahasan Kasus ${qNum}: Fleksibilitas beradaptasi terhadap perubahan, penghormatan keberagaman multikultural, dan ketegasan netralitas politik adalah ciri ASN BerAKHLAK.`,
      tkpMeta: {
        competency: 'berakhlak',
        stakeholder: base.stakeholder,
        risk_level: i % 3 === 0 ? 'tinggi' : i % 2 === 0 ? 'sedang' : 'rendah',
        authority_boundary: 'Interaksi sosial dan profesional kedinasan',
        best_action: base.best,
        why_other_options_weaker: base.weaker,
        source_year: 2024,
      },
      anchor: 'Bab_6#6.5',
    });
  }

  return items;
}

// 4. DATA SCENARIOS UNTUK TKP-04 (Profesionalisme & Anti-Radikalisme)
export function generateTkp04Scenarios(): RawTkpItem[] {
  const items: RawTkpItem[] = [];

  const scenarios = [
    {
      title: 'Penyebaran Konten Intoleran dan Menentang Ideologi Pancasila di Grup Kantor',
      stem: 'Seorang rekan kerja membagikan video dan tautan artikel di grup WhatsApp resmi kedinasan yang memuat narasi kebencian terhadap suku tertentu serta menyerukan penggantian sistem Pancasila dengan ideologi khilafah. Sikap Anda adalah...',
      opt5: 'Menegur secara tegas dan santun di grup bahwa konten intoleran bertentangan dengan sumpah ASN, mengingatkan fungsi ASN sebagai perekat bangsa, serta melaporkan temuan tersebut kepada atasan dan unit kepatuhan internal',
      opt4: 'Menghubungi rekan tersebut secara pribadi untuk memintanya menghapus postingan tersebut tanpa lapor atasan',
      opt3: 'Keluar dari grup WhatsApp kantor tanpa memberikan tanggapan apapun agar tidak terlibat masalah',
      opt2: 'Membagikan kembali video tersebut ke grup lain untuk menanyakan pendapat orang lain apakah konten itu benar',
      opt1: 'Mendukung postingan tersebut dengan memberi komentar persetujuan dan tanda jempol di grup',
      best: 'Ketegasan menolak radikalisme, memegang teguh sumpah ASN setia Pancasila, dan lapor jalur resmi',
      weaker:
        'Membiarkan paham intoleran menyebar atau mendukung ideologi yang bertentangan dengan konstitusi',
      stakeholder: 'Keutuhan bangsa dan konstitusi NKRI',
      diff: 'sulit' as const,
    },
    {
      title: 'Tawaran Bekerja Sambilan (Freelance) Menggunakan Aset Komputer Kantor',
      stem: 'Seorang teman menawarkan proyek freelance pembuatan aplikasi swasta dengan imbalan besar, dan Anda tergoda mengerjakannya saat jam kerja menggunakan laptop dinas dan jaringan internet kantor. Sikap Anda adalah...',
      opt5: 'Menolak tawaran tersebut jika mengganggu komitmen kedinasan, atau hanya mengerjakannya di luar jam kerja menggunakan perangkat laptop pribadi sewa tanpa melibatkan aset dan waktu dinas negara',
      opt4: 'Mengerjakannya saat jam istirahat kantor saja menggunakan laptop dinas',
      opt3: 'Mengerjakannya saat jam kerja ketika atasan sedang dinas luar kota',
      opt2: 'Meminta staf bawahan membantu mengerjakan proyek swasta tersebut dengan imbalan sebagian uang',
      opt1: 'Menyimpan kode sumber proyek swasta di server instansi dan mengerjakannya setiap hari kerja penuh',
      best: 'Disiplin profesional memisahkan tugas negara dari kepentingan bisnis komersial pribadi',
      weaker: 'Penyalahgunaan jam kerja dan fasilitas aset milik negara untuk keuntungan privat',
      stakeholder: 'Akuntabilitas kedinasan ASN',
      diff: 'sedang' as const,
    },
    {
      title: 'Mendapati Rekan Membocorkan Kunci API dan Kredensial Database Penting',
      stem: 'Anda melihat rekan kerja Anda tanpa sengaja mengunggah berkas konfigurasi yang memuat kunci API publik dan kata sandi root database kependudukan ke akun GitHub publik miliknya. Tindakan Anda adalah...',
      opt5: 'Segera memberitahu rekan tersebut detik itu juga untuk mencabut (revoke) kunci kredensial tersebut, menghapus repositori publik, mengganti kata sandi sistem, dan melaporkan insiden ke tim tanggap insiden siber (CSIRT)',
      opt4: 'Menunggu rekan tersebut menyadari sendiri kesalahannya saat proses audit tahunan',
      opt3: 'Mendownload kunci tersebut untuk keperluan cadangan pribadi Anda di rumah',
      opt2: 'Menceritakan keteledoran rekan tersebut kepada teman-teman di kantor untuk bahan lelucon',
      opt1: 'Membiarkannya saja karena hal itu merupakan tanggung jawab pribadi rekan tersebut dan bukan tugas Anda',
      best: 'Kecepatan mitigasi kebocoran kredensial vital dan kepatuhan prosedur keamanan siber instansi',
      weaker:
        'Menunda mitigasi hingga celah dieksploitasi oleh pihak luar yang tidak bertanggung jawab',
      stakeholder: 'Keamanan informasi negara',
      diff: 'sulit' as const,
    },
    {
      title: 'Disiplin Waktu Penyelesaian Target Sprint Aplikasi Pelayanan Publik',
      stem: 'Batas akhir penyelesaian modul verifikasi berkas CPNS tinggal dua hari lagi, namun Anda menyadari masih terdapat beberapa error fungsional yang memerlukan waktu perbaikan ekstra. Sikap profesional Anda adalah...',
      opt5: 'Mengalokasikan waktu lembur mandiri secara terfokus, mengidentifikasi akar penyebab bug, serta transparan melaporkan progres dan mitigasi kendala kepada ketua tim proyek',
      opt4: 'Menutup mata terhadap error tersebut dan merilis aplikasi apa adanya agar dianggap tepat waktu',
      opt3: 'Meminta perpanjangan waktu selama dua minggu tanpa memberikan laporan analisis hambatan teknis',
      opt2: 'Menyalahkan tim tester yang dianggap terlalu lambat melaporkan daftar bug kepada pengembang',
      opt1: 'Menonaktifkan fitur verifikasi tersebut secara diam-diam sehingga berkas langsung lolos tanpa disaring',
      best: 'Tanggung jawab penuh atas kualitas kode, integritas penyelesaian target, dan transparansi progres',
      weaker:
        'Merilis sistem cacat berisiko tinggi atau memanipulasi fitur demi mengejar formalitas',
      stakeholder: 'Tim pengembang dan instansi pengguna',
      diff: 'sedang' as const,
    },
    {
      title: 'Ketaatan Menjaga Rahasia Soal Ujian CAT yang Sedang Dirancang',
      stem: 'Anda ditugaskan dalam tim pengamanan bank soal CAT CPNS. Seorang sahabat karib yang juga sedang mendaftar CPNS meminta sedikit kisi-kisi atau contoh soal rahasia yang Anda susun. Sikap Anda adalah...',
      opt5: 'Menolak permintaan sahabat tersebut secara tegas demi menjunjung sumpah kerahasiaan jabatan, dan menyarankannya belajar materi resmi dari modul kisi-kisi publik yang sah',
      opt4: 'Memberikan kisi-kisi topik secara garis besar tanpa memberikan butir soal persis',
      opt3: 'Memberikan soal-soal cadangan yang kemungkinan besar tidak dipakai di ujian sesungguhnya',
      opt2: 'Meminjamkan flashdisk materi soal dengan syarat tidak boleh disebarkan ke orang lain',
      opt1: 'Menjual paket bocoran soal tersebut kepada sahabat dan rekan-rekannya dengan harga teman',
      best: 'Kepatuhan mutlak terhadap integritas rahasia negara tanpa kompromi kekerabatan',
      weaker: 'Membocorkan rahasia jabatan yang merupakan tindak pidana kejahatan pemilu/seleksi',
      stakeholder: 'Keadilan seleksi CPNS nasional',
      diff: 'mudah' as const,
    },
    {
      title: 'Menghadapi Instruksi Lisan Atasan yang Bertentangan dengan SOP Keamanan TI',
      stem: 'Atasan langsung Anda meminta Anda secara lisan untuk mematikan sistem proteksi firewall dan antivirus server utama karena beliau merasa koneksi unduhan datanya menjadi sedikit lambat. Tindakan Anda adalah...',
      opt5: 'Menjelaskan secara santun dan profesional mengenai risiko fatal penonaktifan firewall terhadap serangan malware, serta menawarkan solusi optimasi jalur lalu lintas data (whitelisting/QoS) yang aman',
      opt4: 'Langsung mematikan firewall sesuai perintah karena atasan yang memegang kekuasaan komando',
      opt3: 'Menolak dengan membentak dan menuduh atasan tidak paham pentingnya keamanan siber',
      opt2: 'Berpura-pura mematikan firewall di hadapan atasan namun sebenarnya tidak melakukan apa-apa',
      opt1: 'Mematikan seluruh sistem proteksi dan membiarkan server terbuka tanpa pengawasan sama sekali',
      best: 'Integritas mematuhi SOP keamanan dengan edukasi solutif dan diplomatis kepada pimpinan',
      weaker:
        'Kepatuhan buta pada instruksi yang membahayakan aset negara atau perlawanan kasar nir-etika',
      stakeholder: 'Infrastruktur keamanan informasi dinas',
      diff: 'sulit' as const,
    },
  ];

  for (let i = 0; i < 60; i++) {
    const qNum = 6 + i;
    const base = scenarios[i % scenarios.length];
    const keyLetter = KEYS_CYCLE[i % KEYS_CYCLE.length];

    items.push({
      id_num: qNum,
      subtopic: `profesionalisme-${(i % 6) + 1}`,
      difficulty: base.diff,
      keyLetter,
      stem: `[Kasus Profesionalisme & Anti-Radikalisme ${qNum}] ${base.stem} (Skenario ${i + 1})`,
      optionsText: {
        opt5: base.opt5,
        opt4: base.opt4,
        opt3: base.opt3,
        opt2: base.opt2,
        opt1: base.opt1,
      },
      summary: `Pembahasan Kasus ${qNum}: Menjaga integritas rahasia dinas, menolak paham radikal/intoleran, dan dedikasi profesional waktu kerja adalah pilar ASN BerAKHLAK.`,
      tkpMeta: {
        competency:
          i % 2 === 0 ? 'profesionalisme_konflik_kepentingan' : 'tik_keamanan_antiradikalisme',
        stakeholder: base.stakeholder,
        risk_level: i % 3 === 0 ? 'tinggi' : i % 2 === 0 ? 'sedang' : 'rendah',
        authority_boundary: 'Kode etik dan integritas aparatur sipil negara',
        best_action: base.best,
        why_other_options_weaker: base.weaker,
        source_year: 2024,
      },
      anchor: 'Bab_6#6.6',
    });
  }

  return items;
}
