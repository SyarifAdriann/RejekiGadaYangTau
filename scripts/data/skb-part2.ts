import type { RawSkbQuestion } from './skb-part1';

export const SKB_PART2_QUESTIONS: Record<string, RawSkbQuestion[]> = {
  // 5. Keamanan Siber & Kriptografi Dasar
  'skb-it-05-keamanan-siber': [
    {
      question_id: 'q-skb-05-001',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'kriptografi-asimetris',
      difficulty: 'sedang',
      stem: 'Dalam sistem kriptografi kunci publik (Asymmetric Cryptography) seperti RSA yang digunakan untuk tanda tangan elektronik sertifikat digital instansi, kunci yang digunakan oleh pejabat untuk menandatangani dokumen dan kunci yang digunakan oleh masyarakat untuk memverifikasi keaslian dokumen secara berurutan adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Kunci Publik pejabat untuk menandatangani, Kunci Privat untuk memverifikasi',
        },
        {
          option_id: 'b',
          text: 'Kunci Privat pejabat untuk menandatangani, Kunci Publik pejabat untuk memverifikasi',
        },
        { option_id: 'c', text: 'Kunci Simetris bersama untuk menandatangani dan memverifikasi' },
        { option_id: 'd', text: 'Kunci Sesi acak sekali pakai' },
        { option_id: 'e', text: 'Kunci Hash SHA-256 tanpa pasangan kunci' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pada digital signature, penandatangan mengenkripsi hash dokumen menggunakan Private Key miliknya (hanya dia yang memegang). Siapa pun dapat memverifikasi tanda tangan menggunakan Public Key pejabat yang dipublikasikan secara terbuka.',
        per_option: {
          a: 'Terbalik; jika ditandatangani dengan kunci publik, siapa pun bisa memalsukan tanda tangan.',
          b: 'Benar; Private Key untuk menandatangani (bukti otentisitas), Public Key untuk verifikasi validitas.',
          c: 'Kunci simetris tidak memberikan sifat non-repudiation (penyangkalan) karena kuncinya dibagi bersama.',
          d: 'Kunci sesi digunakan untuk enkripsi transmisi data TLS, bukan tanda tangan digital dokumen resmi.',
          e: 'Hash SHA-256 hanya menghasilkan intisari dokumen (digest), butuh enkripsi asimetris agar sah menjadi tanda tangan digital.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Standar Tanda Tangan Elektronik UU ITE & BSSN',
      },
      sources: [
        {
          title: 'Cryptography and Network Security (William Stallings)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-05-002',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'owasp-sql-injection',
      difficulty: 'mudah',
      stem: "Celah keamanan aplikasi web di mana penyerang memasukkan input berbahaya berupa kutipan string dan sintaks manipulasi query pada form login (contoh: `' OR '1'='1`) sehingga berhasil membypass autentikasi disebut...",
      options: [
        { option_id: 'a', text: 'Cross-Site Scripting (XSS)' },
        { option_id: 'b', text: 'SQL Injection (SQLi)' },
        { option_id: 'c', text: 'Cross-Site Request Forgery (CSRF)' },
        { option_id: 'd', text: 'Server-Side Request Forgery (SSRF)' },
        { option_id: 'e', text: 'Distributed Denial of Service (DDoS)' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'SQL Injection terjadi ketika input pengguna yang tidak disanitasi digabungkan langsung ke string query SQL dinamis, memungkinkan penyerang mengubah logika eksekusi basis data.',
        per_option: {
          a: 'XSS menyisipkan skrip JavaScript berbahaya ke peramban pengguna lain.',
          b: 'Benar; manipulasi input form menjadi klausa SQL adalah serangan SQL Injection.',
          c: 'CSRF memaksa peramban korban mengirimkan aksi tidak diinginkan ke aplikasi yang telah terautentikasi.',
          d: 'SSRF memaksa server mengeksekusi request ke jaringan internal privat.',
          e: 'DDoS membanjiri trafik sistem agar lumpuh.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'OWASP Top 10 Web Application Security Risks',
      },
      sources: [{ title: 'OWASP Top 10', url: 'https://owasp.org', accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-05-003',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'mitigasi-sqli',
      difficulty: 'sedang',
      stem: 'Praktik pengkodean defensif yang paling efektif dan baku untuk mencegah terjadinya kerentanan SQL Injection pada kode backend aplikasi pemerintah adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Menggunakan kueri berparameter (Parameterized Queries / Prepared Statements)',
        },
        { option_id: 'b', text: 'Menghapus tanda titik dua pada kode aplikasi' },
        { option_id: 'c', text: 'Menyimpan password pengguna dalam format plain-text' },
        { option_id: 'd', text: 'Hanya menggunakan protokol HTTP tanpa SSL' },
        { option_id: 'e', text: 'Membatasi panjang form maksimal 50 karakter pada HTML klien' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Parameterized Queries / Prepared Statements memisahkan kode SQL dari data parameter input. Engine database memperlakukan parameter murni sebagai data literal, bukan perintah SQL yang dapat dieksekusi.',
        per_option: {
          a: 'Benar; Prepared Statements adalah pertahanan utama dan mutlak terhadap SQL Injection.',
          b: 'Menghapus karakter tertentu (blacklisting) mudah dibypass oleh penyerang.',
          c: 'Menyimpan password plaintext adalah pelanggaran keamanan fatal.',
          d: 'HTTP tanpa SSL membuka celah penyadapan man-in-the-middle.',
          e: 'Validasi sisi klien di HTML dapat dilewati dengan mudah menggunakan tools seperti Postman atau cURL.',
        },
      },
      verification: { method: 'cross_source', notes: 'OWASP SQL Injection Prevention Cheat Sheet' },
      sources: [{ title: 'OWASP Defensive Coding Guide', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-05-004',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'cia-triad',
      difficulty: 'mudah',
      stem: 'Ketika portal pendaftaran CPNS tidak dapat diakses oleh masyarakat akibat pemadaman listrik di data center yang melumpuhkan server, pilar utama Keamanan Informasi (CIA Triad) yang terganggu adalah...',
      options: [
        { option_id: 'a', text: 'Confidentiality (Kerahasiaan)' },
        { option_id: 'b', text: 'Integrity (Keutuhan)' },
        { option_id: 'c', text: 'Availability (Ketersediaan)' },
        { option_id: 'd', text: 'Authenticity (Keaslian)' },
        { option_id: 'e', text: 'Non-Repudiation (Anti-Penyangkalan)' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Availability (Ketersediaan) menjamin bahwa sistem dan data dapat diakses oleh pihak yang berwenang kapan pun dibutuhkan. Server mati listrik mengorbankan pilar ketersediaan.',
        per_option: {
          a: 'Confidentiality mencegah kebocoran informasi rahasia ke pihak yang tidak berhak.',
          b: 'Integrity menjamin data tidak diubah atau dimanipulasi tanpa hak.',
          c: 'Benar; Availability adalah jaminan layanan dapat diakses saat dibutuhkan.',
          d: 'Authenticity adalah kepastian identitas sumber pesan.',
          e: 'Non-repudiation adalah ketidakmampuan pelaku menyangkal tindakannya.',
        },
      },
      verification: { method: 'cross_source', notes: 'Prinsip CIA Triad NIST CSF' },
      sources: [{ title: 'NIST Computer Security Handbook', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-05-005',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'hashing-password',
      difficulty: 'sedang',
      stem: 'Dalam penyimpanan kredensial kata sandi pegawai pada basis data, teknik menambahkan string acak unik sebelum proses hashing dilakukan untuk menggagalkan serangan Rainbow Table disebut...',
      options: [
        { option_id: 'a', text: 'Salting' },
        { option_id: 'b', text: 'Padding' },
        { option_id: 'c', text: 'Encoding' },
        { option_id: 'd', text: 'Obfuscation' },
        { option_id: 'e', text: 'Sharding' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Salt adalah string acak yang digabungkan ke password sebelum di-hash menggunakan algoritma seperti bcrypt/Argon2, sehingga dua password yang identik akan menghasilkan nilai hash yang berbeda dan menggagalkan serangan tabel pra-komputasi (Rainbow Table).',
        per_option: {
          a: 'Benar; Salting mengacak hasil hash untuk mencegah serangan rainbow table.',
          b: 'Padding adalah penambahan bit agar panjang blok enkripsi sesuai standar cipher.',
          c: 'Encoding (misal Base64) hanya mengubah format representasi data tanpa keamanan.',
          d: 'Obfuscation adalah menyamarkan kode agar sulit dibaca manusia.',
          e: 'Sharding adalah partisi horisontal basis data lintas server.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'NIST SP 800-63B Password Storage Guidelines',
      },
      sources: [
        { title: 'Password Storage Cheat Sheet OWASP', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-05-006',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'owasp-xss',
      difficulty: 'sedang',
      stem: 'Jenis serangan Cross-Site Scripting (XSS) di mana skrip JavaScript berbahaya berhasil disimpan secara permanen pada basis data server (misal di kolom komentar publik) dan dieksekusi di peramban setiap pengguna yang membuka halaman tersebut adalah...',
      options: [
        { option_id: 'a', text: 'Reflected XSS' },
        { option_id: 'b', text: 'Stored XSS (Persistent XSS)' },
        { option_id: 'c', text: 'DOM-based XSS' },
        { option_id: 'd', text: 'Blind SQLi' },
        { option_id: 'e', text: 'Clickjacking' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Stored XSS (Persistent XSS) terjadi ketika muatan berbahaya (payload script) disimpan secara permanen di database instansi, kemudian dirender ke peramban para pengunjung tanpa sanitasi/escaping.',
        per_option: {
          a: 'Reflected XSS terjadi saat skrip dipantulkan langsung dari parameter URL tanpa disimpan di DB.',
          b: 'Benar; Stored XSS bersifat persisten di basis data dan berdampak pada seluruh pengguna yang melihat konten.',
          c: 'DOM-based XSS terjadi sepenuhnya pada lingkungan manipulasi DOM di sisi browser klien.',
          d: 'Blind SQLi adalah teknik ekstraksi data basis data tanpa pesan error terlihat.',
          e: 'Clickjacking adalah penipuan klik menggunakan iframe transparan.',
        },
      },
      verification: { method: 'cross_source', notes: 'Klasifikasi XSS OWASP' },
      sources: [
        { title: "The Web Application Hacker's Handbook", url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-05-007',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'firewall-vs-waf',
      difficulty: 'mudah',
      stem: 'Perangkat pengamanan yang secara khusus memeriksa lalu lintas aplikasi web pada Layer 7 (Application Layer) untuk melindungi portal pemerintah dari serangan SQLi, XSS, dan exploit zero-day web disebut...',
      options: [
        { option_id: 'a', text: 'Packet Filtering Firewall Tradisional' },
        { option_id: 'b', text: 'Web Application Firewall (WAF)' },
        { option_id: 'c', text: 'Network Switch Layer 2' },
        { option_id: 'd', text: 'Repeater Wi-Fi' },
        { option_id: 'e', text: 'DHCP Relay Agent' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Web Application Firewall (WAF) menganalisis payload protokol HTTP/HTTPS pada Layer 7 secara mendalam untuk memblokir pola serangan berbasis web seperti SQLi, XSS, dan manipulasi header.',
        per_option: {
          a: 'Packet filtering hanya memeriksa IP dan port pada Layer 3 dan 4.',
          b: 'Benar; WAF dirancang spesifik untuk inspeksi Layer 7 aplikasi web.',
          c: 'Switch Layer 2 hanya meneruskan frame Ethernet berdasarkan alamat MAC.',
          d: 'Repeater hanya menguatkan sinyal fisik pada Layer 1.',
          e: 'DHCP relay meneruskan broadcast DHCP antar subnet.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'NIST Special Publication 800-44 Securing Public Web Servers',
      },
      sources: [{ title: 'Firewalls and Internet Security', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-05-008',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'kriptografi-simetris',
      difficulty: 'mudah',
      stem: 'Standar algoritma enkripsi simetris modern yang disetujui secara global oleh NIST dan banyak digunakan untuk mengamankan data at-rest pada server pemerintah adalah...',
      options: [
        { option_id: 'a', text: 'DES (Data Encryption Standard)' },
        { option_id: 'b', text: 'MD5' },
        { option_id: 'c', text: 'AES (Advanced Encryption Standard)' },
        { option_id: 'd', text: 'RC4' },
        { option_id: 'e', text: 'SHA-1' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'AES (Advanced Encryption Standard, FIPS 197) dengan ukuran kunci 128, 192, atau 256 bit adalah standar emas enkripsi simetris saat ini. DES, RC4, MD5, dan SHA-1 sudah usang dan rentan kriptoanalisis.',
        per_option: {
          a: 'DES memiliki ukuran kunci 56-bit yang sudah sangat rentan brute-force.',
          b: 'MD5 adalah fungsi hash satu arah yang sudah rusak (collision-vulnerable), bukan enkripsi.',
          c: 'Benar; AES adalah standar baku enkripsi simetris modern pemerintah.',
          d: 'RC4 adalah stream cipher lama dengan berbagai kerentanan statistik.',
          e: 'SHA-1 adalah fungsi hash yang sudah ditinggalkan karena kelemahan kolisi.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'FIPS PUB 197 Advanced Encryption Standard (AES)',
      },
      sources: [{ title: 'NIST Cryptographic Standards', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-05-009',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'serangan-ddos',
      difficulty: 'sedang',
      stem: 'Serangan siber di mana ribuan komputer zombie (Botnet) yang tersebar secara simultan mengirimkan lalu lintas banjir paket semu untuk melumpuhkan bandwidth dan resource server instansi disebut...',
      options: [
        { option_id: 'a', text: 'Phishing' },
        { option_id: 'b', text: 'Distributed Denial of Service (DDoS)' },
        { option_id: 'c', text: 'Man-in-the-Middle (MITM)' },
        { option_id: 'd', text: 'Ransomware' },
        { option_id: 'e', text: 'Zero-Day Exploit' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'DDoS (Distributed Denial of Service) melancarkan banjir trafik terkoordinasi dari jaringan komputer terinfeksi (botnet) untuk menghabiskan kapasitas jaringan atau komputasi target sehingga pengguna yang sah tidak dapat mengakses layanan.',
        per_option: {
          a: 'Phishing adalah rekayasa sosial untuk memancing korban memberikan kredensial.',
          b: 'Benar; DDoS memanfaatkan jaringan terdistribusi untuk melumpuhkan ketersediaan sistem.',
          c: 'MITM adalah penyadapan/pengubahan komunikasi di antara dua pihak.',
          d: 'Ransomware mengenkripsi data korban untuk memeras uang tebusan.',
          e: 'Zero-day exploit mengeksploitasi kerentanan yang belum memiliki patch resmi.',
        },
      },
      verification: { method: 'cross_source', notes: 'NIST Cyber Incident Response' },
      sources: [
        { title: 'Understanding DDoS Attacks and Defenses', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-05-010',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'mfa-factors',
      difficulty: 'sedang',
      stem: 'Penerapan autentikasi multifaktor (Multi-Factor Authentication / MFA) pada akun portal ASN mensyaratkan penggunaan minimal dua dari tiga kategori faktor yang berbeda. Manakah pasangan faktor autentikasi yang SAH memenuhi kriteria MFA?',
      options: [
        {
          option_id: 'a',
          text: 'Kata sandi akun dan PIN 6-digit (keduanya merupakan faktor pengetahuan / something you know)',
        },
        {
          option_id: 'b',
          text: 'Kata sandi akun (something you know) dan token OTP ponsel / kunci keamanan hardware (something you have)',
        },
        { option_id: 'c', text: 'Nama ibu kandung dan tanggal lahir' },
        { option_id: 'd', text: 'Dua buah pertanyaan keamanan yang berbeda' },
        {
          option_id: 'e',
          text: 'Kunci USB flashdisk dan kartu smartcard (keduanya faktor kepemilikan)',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'MFA sejati mewajibkan kombinasi dari minimal 2 kategori faktor yang BERBEDA: 1. Pengetahuan (something you know: password/PIN), 2. Kepemilikan (something you have: OTP token/smartphone), 3. Karakteristik biometrik (something you are: sidik jari/wajah). Menggabungkan dua hal dari kategori yang sama bukan MFA sejati.',
        per_option: {
          a: 'Password dan PIN sama-sama berada dalam kategori "something you know".',
          b: 'Benar; kombinasi "something you know" (password) dan "something you have" (OTP hardware/smartphone) adalah MFA sah.',
          c: 'Nama ibu dan tgl lahir sama-sama pengetahuan statis.',
          d: 'Dua pertanyaan keamanan tetap satu kategori pengetahuan.',
          e: 'Dua perangkat keras sama-sama kategori kepemilikan.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'NIST SP 800-63B Multi-Factor Authentication Requirements',
      },
      sources: [
        { title: 'NIST Digital Identity Guidelines', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-05-011',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'ids-vs-ips',
      difficulty: 'sedang',
      stem: 'Perbedaan operasional mendasar antara Intrusion Detection System (IDS) dan Intrusion Prevention System (IPS) pada pengamanan jaringan pusat data instansi adalah...',
      options: [
        {
          option_id: 'a',
          text: 'IDS dipasang secara inline dan aktif memblokir paket berbahaya, sedangkan IPS hanya memonitor dan mengirimkan alert notifikasi',
        },
        {
          option_id: 'b',
          text: 'IDS bersifat pasif memonitor dan mengirimkan peringatan (alert), sedangkan IPS dipasang secara inline dan secara aktif memblokir/menghentikan paket serangan yang terdeteksi',
        },
        {
          option_id: 'c',
          text: 'IDS hanya berjalan pada sistem operasi Windows, sedangkan IPS hanya untuk Linux',
        },
        { option_id: 'd', text: 'IDS tidak memerlukan aturan signature sama sekali' },
        {
          option_id: 'e',
          text: 'IPS hanya dapat mendeteksi virus file, bukan lalu lintas jaringan',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'IDS (Detection) bersifat pasif mendengarkan lalu lintas (via span/mirror port) dan menghasilkan notifikasi alert. IPS (Prevention) ditempatkan inline di jalur lalu lintas utama sehingga dapat langsung menjatuhkan (drop/block) paket serangan sebelum mencapai server target.',
        per_option: {
          a: 'Terbalik; IPS yang inline dan aktif memblokir, bukan IDS.',
          b: 'Benar; IDS pasif mencatat/memberi peringatan, IPS inline aktif memutus/memblokir serangan.',
          c: 'Keduanya bersifat agnostik terhadap OS endpoint.',
          d: 'Keduanya umumnya menggunakan signature dan analisis anomali.',
          e: 'IPS memeriksa paket jaringan, bukan hanya file virus.',
        },
      },
      verification: { method: 'cross_source', notes: 'NIST SP 800-94 Guide to IDPS' },
      sources: [
        {
          title: 'Network Intrusion Detection and Prevention',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-05-012',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'prinsip-least-privilege',
      difficulty: 'mudah',
      stem: 'Prinsip keamanan informasi yang menyatakan bahwa setiap pegawai, modul aplikasi, atau proses sistem hanya boleh diberikan hak akses seminimal mungkin yang diperlukan untuk menjalankan tugas pekerjaannya disebut...',
      options: [
        { option_id: 'a', text: 'Defense in Depth' },
        { option_id: 'b', text: 'Security through Obscurity' },
        { option_id: 'c', text: 'Principle of Least Privilege (PoLP)' },
        { option_id: 'd', text: 'Fail-Safe Defaults' },
        { option_id: 'e', text: 'Zero Trust Network' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Principle of Least Privilege (PoLP) memastikan bahwa hak akses pengguna atau sistem dibatasi hanya pada hal yang benar-benar esensial, meminimalkan potensi dampak kerusakan jika akun tersebut disusupi.',
        per_option: {
          a: 'Defense in Depth adalah strategi pengamanan berlapis multi-layer.',
          b: 'Security through obscurity adalah pengamanan semu dengan menyembunyikan desain.',
          c: 'Benar; Principle of Least Privilege adalah prinsip pemberian hak akses paling minimal.',
          d: 'Fail-Safe Defaults adalah penolakan akses secara default jika tidak ada izin eksplisit.',
          e: 'Zero Trust adalah paradigma tidak mempercayai entitas mana pun tanpa verifikasi kontinu.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Saltzer and Schroeder Basic Principles of Information Security',
      },
      sources: [
        {
          title: 'The Protection of Information in Computer Systems',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-05-013',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'honeypot',
      difficulty: 'sedang',
      stem: 'Sistem umpan (decoy system) yang sengaja dikonfigurasi rentan dan dipasang pada jaringan instansi untuk menarik perhatian peretas, mempelajari taktik serangan, serta mendeteksi ancaman dini tanpa mengekspos data riil disebut...',
      options: [
        { option_id: 'a', text: 'DMZ (Demilitarized Zone)' },
        { option_id: 'b', text: 'Honeypot' },
        { option_id: 'c', text: 'Reverse Proxy' },
        { option_id: 'd', text: 'Load Balancer' },
        { option_id: 'e', text: 'Sandbox Klien' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Honeypot adalah sistem jebakan yang dirancang menyerupai server produksi bernilai tinggi tetapi tidak memiliki data sensitif asli. Setiap interaksi ke honeypot dicatat sebagai aktivitas mencurigakan untuk peringatan dini keamanan.',
        per_option: {
          a: 'DMZ adalah subnet terisolasi untuk menempatkan server publik yang sah.',
          b: 'Benar; Honeypot adalah sistem umpan bagi penyerang siber.',
          c: 'Reverse proxy meneruskan request klien ke server internal aplikasi.',
          d: 'Load balancer membagi beban kerja ke sekumpulan server.',
          e: 'Sandbox klien adalah lingkungan terisolasi untuk eksekusi kode di peramban.',
        },
      },
      verification: { method: 'cross_source', notes: 'NIST HoneyNet & Deception Technologies' },
      sources: [
        { title: 'Virtual Honeypots (Provos & Holz)', url: null, accessed_at: '2026-11-08' },
      ],
    },
  ],

  // 6. Komputasi Awan, Virtualisasi, & DevOps
  'skb-it-06-cloud-virtualisasi': [
    {
      question_id: 'q-skb-06-001',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'raid-capacity',
      difficulty: 'sedang',
      stem: 'Sebuah server penyimpanan data cadangan instansi dipasangi 4 buah harddisk berkapasitas 2 TB masing-masing dan dikonfigurasi menggunakan array RAID 5. Berapakah kapasitas penyimpanan efektif (usable capacity) yang dapat digunakan?',
      options: [
        { option_id: 'a', text: '2 TB', value: 2 },
        { option_id: 'b', text: '4 TB', value: 4 },
        { option_id: 'c', text: '6 TB', value: 6 },
        { option_id: 'd', text: '8 TB', value: 8 },
        { option_id: 'e', text: '16 TB', value: 16 },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Kapasitas efektif RAID 5 dihitung dengan rumus: (N - 1) x Kapasitas Disk, di mana satu disk dialokasikan ekuivalen untuk distributed parity. Untuk 4 disk x 2 TB, usable capacity = (4 - 1) x 2 TB = 6 TB.',
        per_option: {
          a: '2 TB adalah kapasitas satu disk tunggal.',
          b: '4 TB adalah kapasitas RAID 1 atau RAID 10 (50% dari total).',
          c: 'Benar; (4 - 1) x 2 TB = 6 TB kapasitas efektif dengan toleransi 1 disk failure.',
          d: '8 TB adalah kapasitas RAID 0 (tanpa fault tolerance).',
          e: '16 TB melebihi total gabungan seluruh disk fisik.',
        },
        pitfall: 'Ingat bahwa RAID 5 mengorbankan setara 1 kapasitas disk untuk paritas data.',
      },
      verification: {
        method: 'script',
        solver_id: 'raid-calc',
        params: { level: '5', disk_count: 4, disk_size: 2 },
      },
      sources: [
        { title: 'Storage Area Network Fundamentals', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-06-002',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'hypervisor-type',
      difficulty: 'mudah',
      stem: 'Hypervisor yang berjalan langsung di atas perangkat keras fisik server (bare-metal) tanpa memerlukan perantara sistem operasi host (contoh: VMware ESXi atau Proxmox VE KVM) tergolong sebagai...',
      options: [
        { option_id: 'a', text: 'Hypervisor Tipe 1 (Bare-Metal)' },
        { option_id: 'b', text: 'Hypervisor Tipe 2 (Hosted)' },
        { option_id: 'c', text: 'Container Runtime' },
        { option_id: 'd', text: 'Software Emulator' },
        { option_id: 'e', text: 'Paravirtualized App' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Hypervisor Tipe 1 (Bare-Metal) diinstal langsung pada hardware fisik server untuk kinerja dan stabilitas enterprise maksimal. Hypervisor Tipe 2 (Hosted, seperti VirtualBox) berjalan sebagai aplikasi di atas OS host.',
        per_option: {
          a: 'Benar; Hypervisor Tipe 1 beroperasi langsung di atas hardware tanpa sistem operasi perantara.',
          b: 'Hypervisor Tipe 2 memerlukan OS host pendahulu (seperti Windows atau Linux desktop).',
          c: 'Container runtime berbagi kernel host yang sama tanpa hypervisor perangkat keras penuh.',
          d: 'Emulator menerjemahkan instruksi arsitektur CPU berbeda secara lambat.',
          e: 'Paravirtualized app adalah aplikasi terisolasi bukan hypervisor bare-metal.',
        },
      },
      verification: { method: 'cross_source', notes: 'Konsep Virtualisasi Sistem Komputer' },
      sources: [
        {
          title: 'Virtualization Essentials (Matthew Portnoy)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-06-003',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'container-vs-vm',
      difficulty: 'mudah',
      stem: 'Perbedaan arsitektur mendasar antara Kontainer Docker dan Virtual Machine (VM) konvensional adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Kontainer menjalankan kernel sistem operasinya sendiri secara terpisah',
        },
        {
          option_id: 'b',
          text: 'Kontainer berbagi (sharing) kernel sistem operasi host dan mengisolasi proses via namespace/cgroups, sehingga jauh lebih ringan dan cepat booting',
        },
        { option_id: 'c', text: 'Virtual Machine tidak membutuhkan alokasi memori RAM' },
        { option_id: 'd', text: 'Kontainer hanya dapat dijalankan pada komputer mainframe' },
        { option_id: 'e', text: 'Virtual Machine tidak dapat dihubungkan ke jaringan internet' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Kontainer mengemas kode dan dependensinya serta berbagi kernel Linux host melalui namespace dan cgroups, sehingga ukurannya megabyte dan booting dalam hitungan detik. VM memuat guest OS lengkap berukuran gigabyte.',
        per_option: {
          a: 'Salah; VM yang memiliki guest OS kernel sendiri, kontainer berbagi kernel host.',
          b: 'Benar; kontainer berbagi kernel host dan sangat efisien dalam penggunaan sumber daya.',
          c: 'Salah; VM memerlukan alokasi RAM statis/dinamis yang cukup besar.',
          d: 'Salah; kontainer berjalan di berbagai platform dari PC hingga cloud.',
          e: 'Salah; VM dapat terhubung ke jaringan melalui virtual bridge/NAT.',
        },
      },
      verification: { method: 'cross_source', notes: 'Docker Architecture Overview' },
      sources: [
        { title: 'Docker Deep Dive (Nigel Poulton)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-06-004',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'kubernetes-pod',
      difficulty: 'sedang',
      stem: 'Dalam platform orkestrasi kontainer Kubernetes (K8s), unit eksekusi komputasi terkecil yang dapat dibuat, dideploy, dan dikelola (yang membungkus satu atau lebih kontainer dengan ruang jaringan dan penyimpanan bersama) disebut...',
      options: [
        { option_id: 'a', text: 'Cluster' },
        { option_id: 'b', text: 'Node' },
        { option_id: 'c', text: 'Pod' },
        { option_id: 'd', text: 'Ingress' },
        { option_id: 'e', text: 'ConfigMap' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Pod adalah unit terkecil dan paling mendasar dalam Kubernetes. Satu Pod dapat berisi satu kontainer utama (atau kontainer sidecar pendukung) yang berbagi alamat IP dan volume penyimpanan yang sama.',
        per_option: {
          a: 'Cluster adalah kumpulan seluruh node mesin master dan worker.',
          b: 'Node adalah mesin pekerja fisik atau virtual tempat pod berjalan.',
          c: 'Benar; Pod adalah unit komputasi terkecil di Kubernetes.',
          d: 'Ingress mengelola akses lalu lintas eksternal HTTP/S ke layanan di dalam cluster.',
          e: 'ConfigMap menyimpan konfigurasi key-value yang dipisahkan dari image kontainer.',
        },
      },
      verification: { method: 'cross_source', notes: 'Kubernetes Core Concepts Documentation' },
      sources: [
        { title: 'Kubernetes in Action (Marko Luksa)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-06-005',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'iaas-paas-saas',
      difficulty: 'mudah',
      stem: 'Layanan email kedinasan berbasis peramban (webmail) di mana instansi pemerintah langsung menggunakan aplikasi siap pakai tanpa perlu mengurus server fisik, patching OS, maupun kompilasi aplikasi merupakan contoh model layanan cloud...',
      options: [
        { option_id: 'a', text: 'Infrastructure as a Service (IaaS)' },
        { option_id: 'b', text: 'Software as a Service (SaaS)' },
        { option_id: 'c', text: 'Platform as a Service (PaaS)' },
        { option_id: 'd', text: 'Database as a Service (DBaaS)' },
        { option_id: 'e', text: 'Network as a Service (NaaS)' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'SaaS (Software as a Service) menyediakan aplikasi lengkap siap pakai yang di-host oleh penyedia layanan cloud (contoh: Google Workspace, Microsoft 365, aplikasi webmail SPBE siap pakai).',
        per_option: {
          a: 'IaaS menyediakan virtual machine, storage, dan jaringan mentah (instansi mengelola OS dan aplikasi).',
          b: 'Benar; aplikasi webmail siap pakai adalah model SaaS.',
          c: 'PaaS menyediakan runtime dan framework deployment untuk pengembang (seperti Heroku, OpenShift).',
          d: 'DBaaS adalah managed database engine.',
          e: 'NaaS menyediakan konektivitas jaringan terkelola.',
        },
      },
      verification: { method: 'cross_source', notes: 'NIST SP 800-145 Cloud Computing Definition' },
      sources: [{ title: 'NIST Cloud Definition', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-06-006',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'cloud-autoscaling',
      difficulty: 'sedang',
      stem: 'Fitur cloud computing yang secara otomatis menambah atau mengurangi jumlah instance server aplikasi secara horizontal (scale-out / scale-in) berdasarkan parameter lonjakan beban trafik pendaftaran CPNS disebut...',
      options: [
        { option_id: 'a', text: 'Auto-Scaling' },
        { option_id: 'b', text: 'Static Provisioning' },
        { option_id: 'c', text: 'Vertical Scaling' },
        { option_id: 'd', text: 'Database Sharding' },
        { option_id: 'e', text: 'Overclocking' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Auto-scaling memantau metrik performa (seperti utilisasi CPU atau antrean request) dan secara otomatis menyesuaikan jumlah instance server aktif secara elastis untuk menjaga stabilitas layanan dan efisiensi biaya.',
        per_option: {
          a: 'Benar; Auto-Scaling menambah dan mengurangi jumlah node instance server secara otomatis.',
          b: 'Static provisioning memesan kapasitas tetap tanpa penyesuaian dinamis.',
          c: 'Vertical scaling menambah spesifikasi CPU/RAM pada server yang sama (scale-up).',
          d: 'Sharding adalah partisi data pada basis data.',
          e: 'Overclocking adalah meningkatkan clock speed processor hardware fisik.',
        },
      },
      verification: { method: 'cross_source', notes: 'Cloud Architecture Patterns' },
      sources: [
        {
          title: 'Architecting for the Cloud: AWS Best Practices',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-06-007',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'infrastructure-as-code',
      difficulty: 'sedang',
      stem: 'Praktik manajemen dan provisi infrastruktur server, jaringan, dan firewall menggunakan berkas kode konfigurasi yang terotomatisasi dan dapat dilacak versinya di Git (contoh menggunakan Terraform atau Ansible) dikenal dengan istilah...',
      options: [
        { option_id: 'a', text: 'Software as a Service (SaaS)' },
        { option_id: 'b', text: 'Infrastructure as Code (IaC)' },
        { option_id: 'c', text: 'Bare-Metal Scripting' },
        { option_id: 'd', text: 'Continuous Monitoring' },
        { option_id: 'e', text: 'Network Virtualization' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Infrastructure as Code (IaC) mendefinisikan infrastruktur cloud melalui berkas deklaratif teks (seperti file .tf Terraform), memungkinkan reproduktibilitas infrastruktur yang konsisten dan bebas kesalahan manual.',
        per_option: {
          a: 'SaaS adalah model distribusi software siap pakai.',
          b: 'Benar; Infrastructure as Code (IaC) mengelola infrastruktur via berkas kode terversi.',
          c: 'Scripting bare-metal manual tidak memiliki deklarasi state otomatis seperti IaC modern.',
          d: 'Continuous monitoring memantau metrik operasional aplikasi.',
          e: 'Network virtualization adalah teknologi isolasi jaringan virtual (VLAN/SDN).',
        },
      },
      verification: { method: 'cross_source', notes: 'DevOps Handbook: Infrastructure as Code' },
      sources: [
        {
          title: 'Terraform: Up and Running (Yevgeniy Brikman)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-06-008',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'dockerfile-instructions',
      difficulty: 'mudah',
      stem: 'Instruksi dalam berkas Dockerfile yang digunakan untuk menentukan perintah default yang akan dieksekusi ketika kontainer mulai dijalankan adalah...',
      options: [
        { option_id: 'a', text: 'FROM' },
        { option_id: 'b', text: 'COPY' },
        { option_id: 'c', text: 'CMD' },
        { option_id: 'd', text: 'EXPOSE' },
        { option_id: 'e', text: 'ENV' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Instruksi `CMD` (atau ENTRYPOINT) menentukan perintah bawaan yang dieksekusi saat container instance dijalankan dari image (contoh: `CMD ["node", "server.js"]`).',
        per_option: {
          a: 'FROM menentukan base image awal yang digunakan.',
          b: 'COPY menyalin berkas lokal ke dalam filesystem image kontainer.',
          c: 'Benar; CMD menetapkan perintah default saat kontainer dijalankan.',
          d: 'EXPOSE menginformasikan port jaringan yang dibuka kontainer.',
          e: 'ENV mengatur variabel lingkungan (environment variables).',
        },
      },
      verification: { method: 'cross_source', notes: 'Dockerfile Best Practices Reference' },
      sources: [
        {
          title: 'Docker Documentation',
          url: 'https://docs.docker.com',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-06-009',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'raid-levels',
      difficulty: 'sedang',
      stem: 'Tingkatan RAID manakah yang menerapkan metode mirroring murni (pencerminan data identik pada dua harddisk) untuk toleransi kerusakan satu disk tanpa fungsi paritas?',
      options: [
        { option_id: 'a', text: 'RAID 0' },
        { option_id: 'b', text: 'RAID 1' },
        { option_id: 'c', text: 'RAID 5' },
        { option_id: 'd', text: 'RAID 6' },
        { option_id: 'e', text: 'JBOD' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'RAID 1 bekerja dengan cara mirroring (pencerminan 1:1) di mana setiap blok data ditulis secara identik ke dua disk fisik, menghasilkan redundansi 100% dengan kapasitas 50% dari total gabungan disk.',
        per_option: {
          a: 'RAID 0 adalah striping murni tanpa toleransi kesalahan (zero redundancy).',
          b: 'Benar; RAID 1 adalah teknik disk mirroring.',
          c: 'RAID 5 menggunakan striping dengan single distributed parity.',
          d: 'RAID 6 menggunakan dual distributed parity (tahan 2 disk rusak).',
          e: 'JBOD (Just a Bunch Of Disks) hanya menggabungkan kapasitas tanpa RAID logic.',
        },
      },
      verification: { method: 'cross_source', notes: 'Standard RAID Levels Overview' },
      sources: [
        {
          title: 'Computer Architecture: A Quantitative Approach',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-06-010',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'shared-responsibility-paas',
      difficulty: 'sedang',
      stem: 'Dalam model komputasi awan Platform as a Service (PaaS), komponen arsitektur manakah yang menjadi tanggung jawab instansi pemerintah sebagai pengguna layanan?',
      options: [
        {
          option_id: 'a',
          text: 'Perawatan fisik server, pendingin ruangan, dan kelistrikan data center',
        },
        {
          option_id: 'b',
          text: 'Pembaruan (patching) firmware hypervisor dan sistem operasi host cloud',
        },
        {
          option_id: 'c',
          text: 'Kode aplikasi, konfigurasi akses data, dan manajemen kredensial akun pengguna',
        },
        { option_id: 'd', text: 'Pemasangan kabel fiber optic antar rak server di data center' },
        { option_id: 'e', text: 'Penggantian modul RAM fisik server yang rusak' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Pada model PaaS, penyedia cloud mengurus infrastruktur fisik, hardware, dan OS runtime platform, sedangkan instansi pengguna bertanggung jawab penuh atas data yang disimpan dan kode aplikasi yang di-deploy.',
        per_option: {
          a: 'Fasilitas fisik data center adalah tanggung jawab penyedia cloud.',
          b: 'Patching hypervisor/host OS adalah tanggung jawab penyedia cloud pada PaaS.',
          c: 'Benar; kode aplikasi, kontrol akses, dan data adalah tanggung jawab konsumen PaaS.',
          d: 'Kabel fisik datacenter adalah ranah provider.',
          e: 'Hardware replacement adalah ranah provider.',
        },
      },
      verification: { method: 'cross_source', notes: 'Cloud Shared Responsibility Model' },
      sources: [
        { title: 'Cloud Security Alliance (CSA) Guidance', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-06-011',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'kubernetes-service',
      difficulty: 'sedang',
      stem: 'Objek Kubernetes yang berfungsi sebagai abstraksi titik akses jaringan stabil (IP virtual tetap) dan penyeimbang beban (load balancer) ke sekumpulan Pod yang memiliki label yang sama disebut...',
      options: [
        { option_id: 'a', text: 'Service' },
        { option_id: 'b', text: 'Deployment' },
        { option_id: 'c', text: 'ReplicaSet' },
        { option_id: 'd', text: 'StatefulSet' },
        { option_id: 'e', text: 'DaemonSet' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Karena Pod bersifat ephemeral (dapat mati dan berganti IP sewaktu-waktu), Kubernetes menggunakan objek `Service` untuk menyediakan alamat IP virtual dan DNS stabil yang mendistribusikan lalu lintas ke pod-pod yang aktif.',
        per_option: {
          a: 'Benar; Service menyediakan titik akhir jaringan dan load balancing stabil untuk Pod.',
          b: 'Deployment mengelola deklarasi pembaruan dan rollback Pod.',
          c: 'ReplicaSet memastikan jumlah pod yang berjalan sesuai kuota replika.',
          d: 'StatefulSet mengelola aplikasi yang membutuhkan identitas persisten (seperti database cluster).',
          e: 'DaemonSet memastikan salinan pod berjalan di setiap worker node.',
        },
      },
      verification: { method: 'cross_source', notes: 'Kubernetes Networking Concepts' },
      sources: [
        {
          title: 'Kubernetes Documentation',
          url: 'https://kubernetes.io',
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-06-012',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'snapshot-vs-backup',
      difficulty: 'mudah',
      stem: 'Perbedaan operasional utama antara Snapshot VM dan Backup Mandiri (Full Backup) pada lingkungan virtualisasi data center pemerintah adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Snapshot menyimpan salinan independen di data center berbeda, sedangkan backup tidak',
        },
        {
          option_id: 'b',
          text: 'Snapshot adalah status point-in-time pada storage lokal yang bergantung pada disk induk (bukan salinan mandiri), sedangkan Backup adalah salinan berkas independen penuh yang dapat disimpan di media terpisah',
        },
        { option_id: 'c', text: 'Snapshot hanya dapat dibuat saat server dimatikan secara total' },
        { option_id: 'd', text: 'Backup tidak dapat dipulihkan jika sistem mengalami kerusakan' },
        {
          option_id: 'e',
          text: 'Snapshot membutuhkan waktu pembuatan berjam-jam sedangkan backup instan',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Snapshot bukanlah backup independen; snapshot melacak perubahan delta dari disk dasar pada storage yang sama. Jika disk induk rusak, snapshot ikut hilang. Backup membuat salinan utuh terisolasi yang aman dipindahkan ke lokasi lain.',
        per_option: {
          a: 'Salah; snapshot bergantung pada storage disk lokal server asalnya.',
          b: 'Benar; snapshot adalah penanda delta perubahan lokal, backup adalah salinan independen.',
          c: 'Salah; snapshot modern (live snapshot) dapat dibuat saat VM menyala aktif.',
          d: 'Salah; fungsi utama backup justru untuk pemulihan bencana.',
          e: 'Salah; snapshot dibuat dalam hitungan detik via copy-on-write.',
        },
      },
      verification: { method: 'cross_source', notes: 'VMware & KVM Backup Best Practices' },
      sources: [
        { title: 'Disaster Recovery and Virtualization', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-06-013',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'devops-blue-green-deployment',
      difficulty: 'sedang',
      stem: 'Strategi rilis aplikasi (Deployment Strategy) di mana terdapat dua lingkungan produksi identik (versi lama aktif berjalan dan versi baru diuji penuh), lalu trafik dialihkan seketika pada level router/load balancer untuk meminimalkan waktu henti (zero-downtime) disebut...',
      options: [
        { option_id: 'a', text: 'Blue-Green Deployment' },
        { option_id: 'b', text: 'Canary Deployment' },
        { option_id: 'c', text: 'Rolling Update' },
        { option_id: 'd', text: 'Recreate Strategy' },
        { option_id: 'e', text: 'A/B Testing' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Blue-Green Deployment menyiapkan dua lingkungan produksi identik (misal Blue=aktif, Green=rilis baru). Setelah rilis baru di Green lolos uji, load balancer memindahkan lalu lintas ke Green seketika dengan rollback yang sangat cepat jika ada kendala.',
        per_option: {
          a: 'Benar; Blue-Green Deployment mengalihkan trafik penuh seketika antar dua environment paralel.',
          b: 'Canary deployment mengalirkan sebagian kecil persentase trafik (misal 5%) ke versi baru terlebih dahulu.',
          c: 'Rolling update memperbarui instance pod satu demi satu secara bertahap.',
          d: 'Recreate strategy mematikan semua instance lama sebelum menyalakan instance baru (ada downtime).',
          e: 'A/B testing adalah pengujian eksperimen perilaku pengguna dengan dua varian fitur.',
        },
      },
      verification: { method: 'cross_source', notes: 'Continuous Delivery Deployment Patterns' },
      sources: [
        { title: 'Continuous Delivery (Jez Humble)', url: null, accessed_at: '2026-11-08' },
      ],
    },
  ],

  // 7. Analisis Data, Business Intelligence, & Kecerdasan Buatan
  'skb-it-07-data-bi-ml': [
    {
      question_id: 'q-skb-07-001',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'dwh-fact-vs-dimension',
      difficulty: 'mudah',
      stem: 'Dalam pemodelan Data Warehouse untuk analitik pelayanan publik, tabel yang memuat data pengukuran numerik transaksional (seperti jumlah berkas izin, durasi pemrosesan hari, dan biaya retribusi) diklasifikasikan sebagai...',
      options: [
        { option_id: 'a', text: 'Tabel Dimensi (Dimension Table)' },
        { option_id: 'b', text: 'Tabel Fakta (Fact Table)' },
        { option_id: 'c', text: 'Tabel Log Transaksi' },
        { option_id: 'd', text: 'Tabel Konfigurasi Sistem' },
        { option_id: 'e', text: 'Tabel Temp Staging' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Fact Table menyimpan metrik numerik kuantitatif (measures) dari suatu peristiwa proses bisnis serta foreign keys yang menghubungkannya ke dimensi pendukung (seperti Waktu, Instansi, Pemohon).',
        per_option: {
          a: 'Tabel Dimensi menyimpan konteks deskriptif (siapa, di mana, kapan, apa jenisnya).',
          b: 'Benar; Fact Table menyimpan ukuran numerik transaksi bisnis.',
          c: 'Tabel log mencatat aktivitas sistem audit mentah.',
          d: 'Tabel konfigurasi menyimpan parameter pengaturan aplikasi.',
          e: 'Tabel staging adalah area transit sementara proses ETL.',
        },
      },
      verification: { method: 'cross_source', notes: 'The Data Warehouse Toolkit (Ralph Kimball)' },
      sources: [
        { title: 'Kimball Dimensional Modeling Techniques', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-07-002',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'ml-supervised-vs-unsupervised',
      difficulty: 'mudah',
      stem: 'Algoritma Machine Learning yang dilatih menggunakan sekumpulan data latih yang telah memiliki label target output yang jelas (contoh: memprediksi apakah permohonan bansos "Layak" atau "Tidak Layak" berdasarkan data historis) tergolong sebagai...',
      options: [
        { option_id: 'a', text: 'Supervised Learning (Pembelajaran Terarah)' },
        { option_id: 'b', text: 'Unsupervised Learning (Pembelajaran Tak Terarah)' },
        { option_id: 'c', text: 'Reinforcement Learning' },
        { option_id: 'd', text: 'Clustering K-Means' },
        { option_id: 'e', text: 'Association Rule Mining' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Supervised Learning menggunakan pasangan fitur input dan target label kebenaran (ground truth) untuk melatih model klasifikasi atau regresi. Unsupervised learning bekerja tanpa label target (seperti clustering).',
        per_option: {
          a: 'Benar; adanya label target historis mendefinisikan Supervised Learning.',
          b: 'Unsupervised learning mencari pola tersembunyi tanpa label target.',
          c: 'Reinforcement learning belajar melalui aksi, lingkungan, dan reward/penalty.',
          d: 'K-Means adalah contoh algoritma Unsupervised Learning untuk pengelompokan.',
          e: 'Association rule mining mencari korelasi asosiasi keranjang belanja tanpa label.',
        },
      },
      verification: { method: 'cross_source', notes: 'Prinsip Machine Learning Dasar' },
      sources: [
        {
          title: 'Pattern Recognition and Machine Learning (Bishop)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-07-003',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'etl-process',
      difficulty: 'mudah',
      stem: 'Tahapan proses integrasi data pergudangan data (Data Warehouse) yang membersihkan, memvalidasi format, mengubah struktur data dari berbagai basis data sektoral agar seragam sesuai standar data pemerintah adalah tahap...',
      options: [
        { option_id: 'a', text: 'Extract' },
        { option_id: 'b', text: 'Transform' },
        { option_id: 'c', text: 'Load' },
        { option_id: 'd', text: 'Export' },
        { option_id: 'e', text: 'Index' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Proses ETL: Extract (mengekstrak data dari berbagai sumber), Transform (membersihkan, menstandarisasi, dan mengubah data), Load (memuat data siap saji ke gudang data tujuan).',
        per_option: {
          a: 'Extract adalah proses penarikan data mentah dari sistem sumber.',
          b: 'Benar; Transform adalah tahap pembersihan, validasi format, dan harmonisasi data.',
          c: 'Load adalah pemuatan data yang telah bersih ke target data warehouse.',
          d: 'Export adalah penyimpanan data ke berkas eksternal.',
          e: 'Index adalah pembuatan struktur pencarian data cepat.',
        },
      },
      verification: { method: 'cross_source', notes: 'ETL Pipeline Architecture' },
      sources: [
        { title: 'Building the Data Warehouse (W.H. Inmon)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-07-004',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'ml-overfitting',
      difficulty: 'sedang',
      stem: 'Kondisi di mana sebuah model Machine Learning memiliki performa akurasi yang sangat sempurna pada data latih (training set) namun mengalami penurunan performa yang drastis ketika diuji pada data baru yang belum pernah dilihat (test set) disebut...',
      options: [
        { option_id: 'a', text: 'Underfitting' },
        { option_id: 'b', text: 'Overfitting' },
        { option_id: 'c', text: 'High Bias' },
        { option_id: 'd', text: 'Convergence' },
        { option_id: 'e', text: 'Normalization' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Overfitting terjadi saat model terlalu kompleks dan menghafal noise data training secara berlebihan (high variance, low bias), sehingga kehilangan kemampuan generalisasi pada data nyata di masa depan.',
        per_option: {
          a: 'Underfitting terjadi saat model terlalu sederhana dan tidak mampu menangkap pola dasar (high bias).',
          b: 'Benar; Overfitting adalah ketidakmampuan model melakukan generalisasi pada data baru.',
          c: 'High bias identik dengan underfitting.',
          d: 'Convergence adalah kondisi algoritma optimasi mencapai titik optimum.',
          e: 'Normalization adalah penskalaan fitur input numerik.',
        },
      },
      verification: { method: 'cross_source', notes: 'Bias-Variance Tradeoff in Machine Learning' },
      sources: [
        {
          title: 'Hands-On Machine Learning (Aurelien Geron)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-07-005',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'evaluasi-klasifikasi',
      difficulty: 'sedang',
      stem: 'Dalam model klasifikasi deteksi kecurangan berkas administrasi CPNS (di mana berkas palsu adalah kelas Positif), metrik evaluasi yang mengukur kemampuan model untuk menemukan SEMUA berkas palsu yang sebenarnya (meminimalkan false negative) adalah...',
      options: [
        { option_id: 'a', text: 'Precision' },
        { option_id: 'b', text: 'Recall (Sensitivity)' },
        { option_id: 'c', text: 'Specificity' },
        { option_id: 'd', text: 'Accuracy' },
        { option_id: 'e', text: 'Silhouette Score' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Recall = TP / (TP + FN). Recall mengukur proporsi kasus positif riil yang berhasil ditangkap oleh model. Jika meminimalkan false negative (kasus lolosnya berkas palsu) adalah prioritas tertinggi, maka Recall adalah metrik utama.',
        per_option: {
          a: 'Precision mengukur proporsi prediksi positif yang benar-benar akurat (TP / (TP + FP)).',
          b: 'Benar; Recall mengukur seberapa lengkap model menjaring seluruh kasus positif sesungguhnya.',
          c: 'Specificity mengukur kemampuan mengidentifikasi kasus negatif riil.',
          d: 'Accuracy mengukur ketepatan total, namun bisa menyesatkan pada data yang tidak seimbang (imbalanced data).',
          e: 'Silhouette score digunakan untuk evaluasi kualitas klastering tanpa label.',
        },
      },
      verification: { method: 'cross_source', notes: 'Confusion Matrix Metrics Evaluation' },
      sources: [
        { title: 'Machine Learning Yearning (Andrew Ng)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-07-006',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'star-schema-vs-snowflake',
      difficulty: 'sedang',
      stem: 'Perbedaan karakteristik pemodelan dimensional antara Skema Bintang (Star Schema) dan Skema Kepingan Salju (Snowflake Schema) pada Data Warehouse adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Star schema menormalisasi tabel dimensi, sedangkan snowflake mendenormalisasi tabel fakta',
        },
        {
          option_id: 'b',
          text: 'Star schema mendenormalisasi tabel dimensi untuk kesederhanaan dan performa kueri kencang, sedangkan Snowflake menormalisasi tabel dimensi menjadi hierarki relasi 3NF',
        },
        { option_id: 'c', text: 'Star schema tidak memiliki foreign key' },
        { option_id: 'd', text: 'Snowflake schema hanya dapat memuat tepat satu tabel fakta saja' },
        {
          option_id: 'e',
          text: 'Star schema hanya digunakan untuk format file spreadsheet sederhana',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Star schema mendenormalisasi dimensi (sedikit join, kueri cepat untuk BI). Snowflake schema menormalisasi dimensi (mengurangi redundansi data dengan memecah dimensi menjadi hierarki tabel terpisah, namun membutuhkan lebih banyak join kueri).',
        per_option: {
          a: 'Terbalik; Snowflake yang menormalisasi dimensi.',
          b: 'Benar; Star Schema mendenormalisasi dimensi, Snowflake Schema menormalisasi hierarki dimensi.',
          c: 'Keduanya mengandalkan relasi foreign key dari fakta ke dimensi.',
          d: 'Keduanya dapat memiliki banyak tabel fakta (konstelasi fakta).',
          e: 'Keduanya adalah model relational database pergudangan data modern.',
        },
      },
      verification: { method: 'cross_source', notes: 'Data Warehouse Design Principles' },
      sources: [
        { title: 'The Data Warehouse Lifecycle Toolkit', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-07-007',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'clustering-k-means',
      difficulty: 'sedang',
      stem: 'Dalam algoritma pengelompokan K-Means untuk memetakan kelompok demografi penerima bantuan daerah, langkah komputasi yang dilakukan berulang pada setiap iterasi hingga konvergen adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Mengalokasikan data ke centroid terdekat dan memperbarui posisi titik tengah (centroid) berdasarkan rata-rata anggota klaster',
        },
        { option_id: 'b', text: 'Membangun pohon keputusan acak (Random Forest)' },
        {
          option_id: 'c',
          text: 'Menghitung bobot gradien mundur (backpropagation) pada layer jaringan saraf',
        },
        { option_id: 'd', text: 'Mengubah seluruh data numerik menjadi teks string' },
        { option_id: 'e', text: 'Mengeliminasi separuh data yang memiliki nilai paling rendah' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Algoritma K-Means mengulang dua fase utama: 1. Assignment step (setiap titik data dipetakan ke centroid terdekat berdasarkan jarak Euclidean), dan 2. Update step (posisi centroid dihitung ulang sebagai mean/rata-rata seluruh titik anggota klaster).',
        per_option: {
          a: 'Benar; dua langkah berulang K-Means adalah penugasan klaster dan pembaruan posisi centroid.',
          b: 'Pohon keputusan adalah algoritma decision tree terarah.',
          c: 'Backpropagation adalah metode pelatihan neural network.',
          d: 'K-Means membutuhkan data numerik untuk kalkulasi jarak Euclidean.',
          e: 'K-Means tidak mengeliminasi data input.',
        },
      },
      verification: { method: 'cross_source', notes: 'K-Means Clustering Algorithm' },
      sources: [
        {
          title: 'Data Mining: Concepts and Techniques (Han & Kamber)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-07-008',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'data-lake-vs-dwh',
      difficulty: 'sedang',
      stem: 'Karakteristik arsitektur penyimpanan data yang membedakan Data Lake dari Data Warehouse relasional konvensional adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Data Lake mewajibkan pemodelan skema kaku sebelum data disimpan (Schema-on-Write)',
        },
        {
          option_id: 'b',
          text: 'Data Lake dapat menampung data mentah terstruktur, semi-terstruktur, dan tidak terstruktur (seperti audio, video, teks log) dengan prinsip Schema-on-Read',
        },
        { option_id: 'c', text: 'Data Lake hanya mendukung format basis data Microsoft Access' },
        { option_id: 'd', text: 'Data Lake tidak dapat diintegrasikan dengan alat analitik BI' },
        { option_id: 'e', text: 'Data Lake mengharuskan seluruh data dihapus setiap 24 jam' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Data Warehouse menggunakan Schema-on-Write (data harus dibersihkan dan disesuaikan skemanya sebelum disimpan). Data Lake menggunakan Schema-on-Read pada object storage raksasa, menyimpan data mentah apa adanya dalam berbagai format (JSON, Parquet, citra, dokumen).',
        per_option: {
          a: 'Schema-on-Write adalah prinsip Data Warehouse konvensional.',
          b: 'Benar; Data Lake menyimpan raw data multi-format dengan paradigma Schema-on-Read.',
          c: 'Data Lake berbasis distributed storage seperti Hadoop HDFS atau Cloud Object Storage (S3/GCS).',
          d: 'Data Lake justru menjadi sumber utama analitik big data dan machine learning.',
          e: 'Data Lake dirancang untuk penyimpanan data historis jangka panjang.',
        },
      },
      verification: { method: 'cross_source', notes: 'Data Lake vs Data Warehouse Architecture' },
      sources: [
        {
          title: "Enterprise Data Lake (Inmon, O'Neil, Fry)",
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-07-009',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'olap-operations',
      difficulty: 'sedang',
      stem: 'Dalam operasi analitik OLAP (Online Analytical Processing) dashboard pimpinan, tindakan melihat data dari tingkat ringkasan yang lebih tinggi ke rincian yang lebih detail (contoh: dari total per tahun menjadi rincian per bulan dan per hari) disebut...',
      options: [
        { option_id: 'a', text: 'Roll-up' },
        { option_id: 'b', text: 'Drill-down' },
        { option_id: 'c', text: 'Slice' },
        { option_id: 'd', text: 'Dice' },
        { option_id: 'e', text: 'Pivot' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Drill-down menavigasi data dari level agregasi tinggi ke level yang lebih detail (misal: Tahun -> Kuartal -> Bulan). Kebalikannya adalah Roll-up (agregasi ke tingkat yang lebih tinggi).',
        per_option: {
          a: 'Roll-up merangkum data ke tingkat agregasi yang lebih tinggi.',
          b: 'Benar; Drill-down membongkar data agregat menjadi rincian hirarki yang lebih mendalam.',
          c: 'Slice mengambil satu irisan dimensi tertentu (misal hanya data tahun 2024).',
          d: 'Dice memilih sub-kubus dengan menetapkan filter pada dua atau lebih dimensi.',
          e: 'Pivot memutar sumbu data untuk mengubah sudut pandang penyajian tabel.',
        },
      },
      verification: { method: 'cross_source', notes: 'Operasi Dasar OLAP Cube' },
      sources: [
        {
          title: 'Data Warehousing Fundamentals (Paulraj Ponniah)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-07-010',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'data-imputation',
      difficulty: 'mudah',
      stem: 'Dalam tahap pra-pemrosesan data (data preprocessing) sebelum pelatihan model kecerdasan buatan, teknik menangani nilai yang hilang (missing values) pada fitur numerik kontinu dengan menggantinya menggunakan nilai tengah data disebut...',
      options: [
        { option_id: 'a', text: 'Mean / Median Imputation' },
        { option_id: 'b', text: 'One-Hot Encoding' },
        { option_id: 'c', text: 'Principal Component Analysis (PCA)' },
        { option_id: 'd', text: 'Feature Scaling' },
        { option_id: 'e', text: 'Binarization' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Imputasi data (Imputation) adalah metode mengisi nilai yang kosong/hilang dengan estimasi statistik seperti nilai mean (rata-rata) atau median (nilai tengah untuk data skewed/pencilan).',
        per_option: {
          a: 'Benar; Imputasi Mean/Median adalah teknik standar mengatasi missing values numerik.',
          b: 'One-Hot Encoding digunakan untuk mengubah variabel kategori teks menjadi vektor biner.',
          c: 'PCA digunakan untuk reduksi dimensi fitur.',
          d: 'Feature scaling menstandarisasi rentang skala fitur (misal MinMax/Z-Score).',
          e: 'Binarization mengubah nilai numerik menjadi boolean 0 atau 1 berdasarkan ambang batas.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Data Preprocessing Techniques for Machine Learning',
      },
      sources: [
        { title: 'Feature Engineering for Machine Learning', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-07-011',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'ensemble-learning-rf',
      difficulty: 'sedang',
      stem: 'Prinsip kerja algoritma Random Forest dalam machine learning yang menggabungkan prediksi dari ratusan pohon keputusan (Decision Trees) secara kolektif untuk meningkatkan akurasi dan stabilitas tergolong sebagai teknik...',
      options: [
        { option_id: 'a', text: 'Bagging (Bootstrap Aggregating)' },
        { option_id: 'b', text: 'Boosting Sequantial' },
        { option_id: 'c', text: 'Linear Regression' },
        { option_id: 'd', text: 'Naive Bayes' },
        { option_id: 'e', text: 'Singular Value Decomposition' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Random Forest adalah model ensemble berbasis Bagging (Bootstrap Aggregating) yang melatih banyak pohon keputusan secara independen pada subset sampel acak, lalu mengambil voting terbanyak (klasifikasi) atau rata-rata (regresi).',
        per_option: {
          a: 'Benar; Random Forest adalah implementasi bagging paralel terpopuler.',
          b: 'Boosting (seperti XGBoost) melatih pohon secara sekuensial untuk memperbaiki kesalahan pohon sebelumnya.',
          c: 'Linear regression adalah model statistik garis lurus tunggal.',
          d: 'Naive Bayes adalah algoritma probabilistik berbasis Teorema Bayes.',
          e: 'SVD adalah teknik faktorisasi matriks linear algebra.',
        },
      },
      verification: { method: 'cross_source', notes: 'Ensemble Methods in Machine Learning' },
      sources: [
        {
          title: 'The Elements of Statistical Learning (Hastie, Tibshirani, Friedman)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-07-012',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'surrogate-key',
      difficulty: 'sedang',
      stem: 'Dalam desain dimensional data warehouse, mengapa tabel dimensi sangat dianjurkan menggunakan Kunci Pengganti buatan sistem (Surrogate Key) berupa integer sekuensial dibandingkan memakai Kunci Alami bisnis (Natural Key)?',
      options: [
        { option_id: 'a', text: 'Karena natural key dilarang oleh standar ANSI SQL' },
        {
          option_id: 'b',
          text: 'Untuk mengisolasi gudang data dari perubahan sistem sumber operasional, meningkatkan performa join integer, dan mendukung pelacakan perubahan historis (Slowly Changing Dimensions - SCD)',
        },
        { option_id: 'c', text: 'Agar ukuran file tabel fakta bertambah besar secara maksimal' },
        { option_id: 'd', text: 'Karena surrogate key dapat ditebak dengan mudah oleh peretas' },
        { option_id: 'e', text: 'Untuk mencegah penggunaan kueri SELECT pada tabel fakta' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Surrogate key (integer buatan sistem) melindungi data warehouse jika natural key di sistem operasional berubah format, mempercepat operasi join tabel (integer integer vs string), dan mutlak dibutuhkan untuk implementasi SCD Tipe 2 guna melacak riwayat perubahan atribut.',
        per_option: {
          a: 'Natural key sepenuhnya sah dalam SQL.',
          b: 'Benar; surrogate key memberikan independensi terhadap sistem sumber dan mendukung pelacakan riwayat SCD.',
          c: 'Surrogate key integer justru menghemat ruang penyimpanan tabel fakta dibandingkan string panjang.',
          d: 'Keamanan tebakan bukan tujuan penggunaan surrogate key.',
          e: 'Kueri SELECT tetap berjalan normal.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Surrogate Keys in Dimensional Modeling (Kimball)',
      },
      sources: [{ title: 'The Data Warehouse Toolkit', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-07-013',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'visualisasi-data-chart',
      difficulty: 'mudah',
      stem: 'Jenis grafik visualisasi data yang paling efektif digunakan pada dashboard pimpinan untuk menyajikan tren kenaikan atau penurunan jumlah pelamar CPNS dari bulan ke bulan sepanjang tahun anggaran adalah...',
      options: [
        { option_id: 'a', text: 'Pie Chart (Diagram Lingkaran)' },
        { option_id: 'b', text: 'Line Chart (Diagram Garis)' },
        { option_id: 'c', text: 'Scatter Plot' },
        { option_id: 'd', text: 'Treemap' },
        { option_id: 'e', text: 'Gauge Meter' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Line Chart (Diagram Garis) adalah pilihan visualisasi standar terbaik untuk menunjukkan pergerakan data deret waktu (time-series), kontinuitas, dan fluktuasi tren sepanjang periode waktu.',
        per_option: {
          a: 'Pie chart hanya cocok untuk proporsi persentase bagian dari keseluruhan (maksimal 5 kategori).',
          b: 'Benar; Line Chart sangat jelas memperlihatkan dinamika tren deret waktu.',
          c: 'Scatter plot digunakan untuk melihat korelasi hubungan antar dua variabel numerik.',
          d: 'Treemap menyajikan perbandingan data hierarkis bersarang.',
          e: 'Gauge meter menunjukkan pencapaian target tunggal statis (seperti speedometer).',
        },
      },
      verification: { method: 'cross_source', notes: 'Prinsip Efektivitas Visualisasi Data' },
      sources: [
        {
          title: 'Storytelling with Data (Cole Nussbaumer Knaflic)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // 8. Manajemen Proyek TI, Tata Kelola & Layanan TI
  'skb-it-08-manajemen-proyek-ti': [
    {
      question_id: 'q-skb-08-001',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'itil-incident-vs-problem',
      difficulty: 'sedang',
      stem: 'Berdasarkan kerangka kerja tata kelola layanan ITIL (IT Service Management), perbedaan mendasar antara Manajemen Insiden (Incident Management) dan Manajemen Masalah (Problem Management) adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Incident menangani hardware sedangkan Problem menangani software',
        },
        {
          option_id: 'b',
          text: 'Incident Management fokus memulihkan operasional layanan normal secepat mungkin bagi pengguna, sedangkan Problem Management fokus mengidentifikasi dan menganalisis akar penyebab (root cause) untuk mencegah insiden berulang',
        },
        {
          option_id: 'c',
          text: 'Problem Management dilakukan oleh pengguna eksternal sedangkan Incident Management oleh pimpinan instansi',
        },
        { option_id: 'd', text: 'Incident Management tidak memerlukan pencatatan tiket' },
        { option_id: 'e', text: 'Problem Management selalu diselesaikan dalam hitungan menit' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Tujuan Incident Management adalah memulihkan layanan secepat mungkin (misal dengan workaround). Tujuan Problem Management adalah mencari akar masalah (root cause analysis) dan mengeliminasi penyebab insiden secara permanen.',
        per_option: {
          a: 'Keduanya menangani baik hardware maupun software layanan.',
          b: 'Benar; Incident berorientasi pada kecepatan pemulihan, Problem berorientasi pada pencarian akar penyebab.',
          c: 'Keduanya adalah proses operasional tim internal pengelola layanan TI.',
          d: 'Pencatatan tiket logging wajib pada semua insiden.',
          e: 'Problem management membutuhkan investigasi mendalam yang bisa memakan waktu berhari-hari.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'ITIL 4 Foundation: Service Management Concepts',
      },
      sources: [
        { title: 'ITIL Foundation, ITIL 4 Edition (AXELOS)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-08-002',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'scrum-roles',
      difficulty: 'mudah',
      stem: 'Dalam tim pengembang aplikasi SPBE berbasis kerangka kerja Scrum, peran yang bertanggung jawab memaksimalkan nilai bisnis produk dan mengelola prioritas daftar tugas (Product Backlog) adalah...',
      options: [
        { option_id: 'a', text: 'Scrum Master' },
        { option_id: 'b', text: 'Product Owner' },
        { option_id: 'c', text: 'Lead Developer' },
        { option_id: 'd', text: 'Project Sponsor' },
        { option_id: 'e', text: 'Quality Assurance' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Product Owner adalah perwakilan pemangku kepentingan yang memiliki wewenang penuh atas visi produk, menyusun User Story, dan memprioritaskan urutan Product Backlog berdasarkan nilai manfaat publik tertinggi.',
        per_option: {
          a: 'Scrum Master bertugas memfasilitasi proses Scrum dan menghilangkan hambatan kerja (impediments).',
          b: 'Benar; Product Owner bertanggung jawab atas prioritas Product Backlog dan nilai produk.',
          c: 'Lead Developer memimpin aspek teknis implementasi kode.',
          d: 'Project Sponsor menyediakan anggaran dan otorisasi strategis organisasi.',
          e: 'Quality Assurance memastikan kualitas pengujian perangkat lunak.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'The Scrum Guide 2020 oleh Ken Schwaber & Jeff Sutherland',
      },
      sources: [
        { title: 'Scrum Guide', url: 'https://scrumguides.org', accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-08-003',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'wbs-project-management',
      difficulty: 'mudah',
      stem: 'Alat bantu manajemen proyek yang mendekomposisi ruang lingkup total proyek aplikasi menjadi paket-paket pekerjaan (deliverables) hierarkis yang lebih kecil dan mudah dikelola disebut...',
      options: [
        { option_id: 'a', text: 'Gantt Chart' },
        { option_id: 'b', text: 'Work Breakdown Structure (WBS)' },
        { option_id: 'c', text: 'Risk Register' },
        { option_id: 'd', text: 'Critical Path Method' },
        { option_id: 'e', text: 'Burndown Chart' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Work Breakdown Structure (WBS) adalah dekomposisi hierarkis berorientasi hasil (deliverable-oriented) dari total cakupan pekerjaan yang harus dilaksanakan oleh tim proyek.',
        per_option: {
          a: 'Gantt Chart menampilkan jadwal urutan waktu dan durasi kalender aktivitas.',
          b: 'Benar; WBS mendekomposisi ruang lingkup proyek secara hierarkis.',
          c: 'Risk register mencatat daftar potensi risiko dan mitigasinya.',
          d: 'Critical Path Method menghitung jalur kritis durasi proyek terpanjang.',
          e: 'Burndown chart memantau sisa beban kerja dalam sprint.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'PMBOK Guide 7th Edition Project Management Institute',
      },
      sources: [
        {
          title: 'A Guide to the Project Management Body of Knowledge (PMBOK Guide)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-08-004',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'critical-path-method',
      difficulty: 'sedang',
      stem: 'Jalur Kritis (Critical Path) dalam diagram jaringan jadwal proyek TI didefinisikan sebagai urutan aktivitas yang...',
      options: [
        { option_id: 'a', text: 'Memiliki durasi paling pendek di antara semua jalur' },
        {
          option_id: 'b',
          text: 'Memiliki nilai float/slack nol (zero slack) dan menentukan durasi total penyelesaian proyek paling singkat yang dimungkinkan',
        },
        { option_id: 'c', text: 'Memiliki risiko biaya pengadaan paling murah' },
        { option_id: 'd', text: 'Hanya berisi aktivitas pengujian sistem di akhir proyek' },
        {
          option_id: 'e',
          text: 'Dapat ditunda pengerjaannya tanpa mempengaruhi tanggal selesai proyek',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Critical Path adalah jalur terpanjang aktivitas dependen dari awal hingga akhir proyek yang memiliki float/slack nol. Penundaan pada aktivitas apa pun di jalur kritis akan langsung menyebabkan keterlambatan pada keseluruhan proyek.',
        per_option: {
          a: 'Bukan paling pendek, tetapi jalur terpanjang dari segi total durasi.',
          b: 'Benar; zero slack dan keterlambatannya langsung memundurkan deadline proyek.',
          c: 'Jalur kritis tidak diukur dari nilai biaya rupiah.',
          d: 'Jalur kritis melintasi seluruh fase dari analisis hingga serah terima.',
          e: 'Aktivitas yang dapat ditunda adalah aktivitas non-kritis yang memiliki nilai float positif.',
        },
      },
      verification: { method: 'cross_source', notes: 'Metode Jalur Kritis (CPM) PMBOK' },
      sources: [
        { title: 'Project Management: A Systems Approach', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-08-005',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'scrum-events',
      difficulty: 'mudah',
      stem: 'Pertemuan rutin singkat berdurasi 15 menit setiap hari kerja yang dilakukan oleh tim pengembang Scrum untuk menyinkronkan aktivitas dan mengidentifikasi kendala kerja disebut...',
      options: [
        { option_id: 'a', text: 'Sprint Planning' },
        { option_id: 'b', text: 'Daily Scrum (Daily Standup)' },
        { option_id: 'c', text: 'Sprint Review' },
        { option_id: 'd', text: 'Sprint Retrospective' },
        { option_id: 'e', text: 'Backlog Refinement' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Daily Scrum adalah pertemuan harian time-boxed 15 menit bagi tim pengembang untuk memeriksa progres menuju Sprint Goal dan mengoordinasikan rencana kerja 24 jam ke depan.',
        per_option: {
          a: 'Sprint Planning dilakukan di awal sprint untuk merencanakan backlog.',
          b: 'Benar; Daily Scrum adalah sinkronisasi harian 15 menit.',
          c: 'Sprint Review mendemokan hasil increment kepada pemangku kepentingan di akhir sprint.',
          d: 'Sprint Retrospective mengevaluasi proses kerja tim untuk perbaikan berkelanjutan.',
          e: 'Backlog Refinement memperinci dan mengestimasi item backlog untuk sprint mendatang.',
        },
      },
      verification: { method: 'cross_source', notes: 'Event Resmi Scrum Guide' },
      sources: [
        { title: 'Scrum Guide 2020', url: 'https://scrumguides.org', accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-08-006',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'sla-service-level-agreement',
      difficulty: 'mudah',
      stem: 'Dokumen perjanjian formal antara penyedia layanan TI dan pengguna layanan yang mendefinisikan standar mutu layanan (seperti jaminan ketersediaan server 99.9% dan waktu respons penanganan tiket) disebut...',
      options: [
        { option_id: 'a', text: 'Service Level Agreement (SLA)' },
        { option_id: 'b', text: 'Operational Level Agreement (OLA)' },
        { option_id: 'c', text: 'Underpinning Contract (UC)' },
        { option_id: 'd', text: 'Non-Disclosure Agreement (NDA)' },
        { option_id: 'e', text: 'Memorandum of Understanding (MoU)' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Service Level Agreement (SLA) adalah kesepakatan tertulis mengenai target tingkat layanan antara penyedia dan pelanggan (misal uptime, resolusi waktu henti). OLA adalah kesepakatan antar unit internal penyedia.',
        per_option: {
          a: 'Benar; SLA mendefinisikan komitmen kualitas layanan kepada pengguna.',
          b: 'OLA mengatur kesepakatan antar-tim teknis internal instansi.',
          c: 'Underpinning Contract adalah kontrak hukum dengan pihak vendor eksternal.',
          d: 'NDA adalah perjanjian kerahasiaan informasi.',
          e: 'MoU adalah nota kesepahaman awal kerja sama non-teknis.',
        },
      },
      verification: { method: 'cross_source', notes: 'ITIL Service Design: SLA Management' },
      sources: [{ title: 'ITIL 4 Service Design', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-08-007',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'manajemen-perubahan-itil',
      difficulty: 'sedang',
      stem: 'Dalam tata kelola layanan TI (Change Enablement / Change Management), komite yang bertugas mengevaluasi kelayakan risiko, dampak, dan menyetujui perubahan besar pada arsitektur sistem produksi sebelum diterapkan adalah...',
      options: [
        { option_id: 'a', text: 'Change Advisory Board (CAB)' },
        { option_id: 'b', text: 'Service Desk Team' },
        { option_id: 'c', text: 'Software Testing Council' },
        { option_id: 'd', text: 'Disaster Recovery Squad' },
        { option_id: 'e', text: 'Audit Internal BPK' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Change Advisory Board (CAB) adalah badan penasihat lintas fungsi yang menilai risiko operasional, dampak gangguan bisnis, dan kesiapan rencana rollback sebelum mengesahkan implementasi perubahan sistem produksi.',
        per_option: {
          a: 'Benar; Change Advisory Board (CAB) mengevaluasi dan menyetujui permohonan perubahan sistem.',
          b: 'Service Desk bertugas sebagai titik kontak pertama penanganan insiden pengguna.',
          c: 'Dewan penguji fokus pada verifikasi fungsi aplikasi.',
          d: 'Tim DR bertugas saat terjadi situasi darurat bencana.',
          e: 'BPK bertugas memeriksa kepatuhan keuangan dan kinerja negara.',
        },
      },
      verification: { method: 'cross_source', notes: 'ITIL Change Enablement Practice' },
      sources: [
        {
          title: 'ITIL 4 Practice Guides: Change Enablement',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-08-008',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'manajemen-risiko-proyek',
      difficulty: 'sedang',
      stem: 'Strategi penanganan risiko negatif di mana instansi mengalihkan dampak finansial risiko server rusak kepada pihak ketiga melalui pembelian polis asuransi aset TI atau kontrak garansi vendor disebut...',
      options: [
        { option_id: 'a', text: 'Risk Mitigation (Mitigasi)' },
        { option_id: 'b', text: 'Risk Avoidance (Penghindaran)' },
        { option_id: 'c', text: 'Risk Transference (Pengalihan)' },
        { option_id: 'd', text: 'Risk Acceptance (Penerimaan)' },
        { option_id: 'e', text: 'Risk Exploitation (Eksploitasi)' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Risk Transference (Pengalihan Risiko) memindahkan dampak kepemilikan risiko dan tanggung jawab kompensasi kerugian kepada pihak ketiga (seperti asuransi, garansi SLA vendor, atau outsourcing).',
        per_option: {
          a: 'Mitigasi adalah mengambil tindakan preventif mengurangi kemungkinan atau dampak risiko.',
          b: 'Penghindaran adalah mengubah rencana proyek agar ancaman risiko hilang sepenuhnya.',
          c: 'Benar; Pengalihan (Transference) melimpahkan risiko ke pihak ketiga.',
          d: 'Penerimaan adalah memutuskan untuk menanggung sendiri risiko yang terjadi.',
          e: 'Eksploitasi adalah strategi untuk risiko positif (peluang), bukan ancaman negatif.',
        },
      },
      verification: { method: 'cross_source', notes: 'Manajemen Risiko Proyek ISO 31000 & PMBOK' },
      sources: [
        { title: 'PMBOK Guide: Project Risk Management', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-08-009',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'cobit-governance',
      difficulty: 'sedang',
      stem: 'Kerangka kerja tata kelola TI enterprise global yang membedakan secara tegas antara domain Tata Kelola (Governance: Evaluate, Direct, Monitor - EDM) dan domain Manajemen (Management: PBR, DSR, MEA) adalah...',
      options: [
        {
          option_id: 'a',
          text: 'COBIT (Control Objectives for Information and Related Technologies)',
        },
        { option_id: 'b', text: 'Scrum Agile' },
        { option_id: 'c', text: 'Six Sigma' },
        { option_id: 'd', text: 'TOGAF Architecture' },
        { option_id: 'e', text: 'CMMI' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'COBIT (khususnya COBIT 2019 / 5 oleh ISACA) menegaskan pemisahan peran: Governance (Dewan Pengarah/Pimpinan melakukan Evaluasi, Pengarahan, dan Pemantauan) vs Management (Eksekutif merencanakan, membangun, menjalankan, dan mengawasi aktivitas TI).',
        per_option: {
          a: 'Benar; COBIT memisahkan EDM (Governance) dan Management domain secara formal.',
          b: 'Scrum adalah kerangka kerja manajemen proyek tangkas pengembangan produk.',
          c: 'Six Sigma berfokus pada pengendalian kualitas proses dan reduksi cacat.',
          d: 'TOGAF berfokus pada pengembangan metodologi arsitektur enterprise.',
          e: 'CMMI berfokus pada tingkat kematangan proses rekayasa perangkat lunak.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'ISACA COBIT 2019 Framework: Governance and Management Objectives',
      },
      sources: [{ title: 'COBIT 2019 Framework (ISACA)', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-08-010',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'scrum-burndown-chart',
      difficulty: 'mudah',
      stem: 'Diagram visual dalam metode Scrum yang menyajikan sisa beban kerja (Story Points) terhadap sisa waktu hari kerja dalam sprint disebut...',
      options: [
        { option_id: 'a', text: 'Sprint Burndown Chart' },
        { option_id: 'b', text: 'Burnup Portfolio Chart' },
        { option_id: 'c', text: 'Fishbone Diagram' },
        { option_id: 'd', text: 'Control Chart' },
        { option_id: 'e', text: 'Pareto Chart' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Sprint Burndown Chart memetakan sisa estimasi pekerjaan pada sumbu vertikal dan hari kalender sprint pada sumbu horizontal, menunjukkan apakah tim berada di jalur yang tepat (on track) untuk menyelesaikan Sprint Goal.',
        per_option: {
          a: 'Benar; Burndown Chart melacak penurunan sisa beban kerja sprint harian.',
          b: 'Burnup chart melacak akumulasi pekerjaan yang telah selesai meningkat ke atas.',
          c: 'Fishbone diagram digunakan untuk analisis sebab-akibat masalah.',
          d: 'Control chart memantau stabilitas proses statistik.',
          e: 'Pareto chart menyajikan analisis aturan 80/20 penyebab masalah.',
        },
      },
      verification: { method: 'cross_source', notes: 'Agile Metrics & Burndown Tracking' },
      sources: [
        {
          title: 'Agile Estimating and Planning (Mike Cohn)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-08-011',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'cmmi-maturity-levels',
      difficulty: 'sedang',
      stem: 'Tingkatan kematangan proses CMMI (Capability Maturity Model Integration) di mana proses rekayasa perangkat lunak instansi telah terdokumentasi, terstandarisasi di seluruh organisasi, dan diintegrasikan ke dalam SOP resmi adalah tingkat...',
      options: [
        { option_id: 'a', text: 'Level 1: Initial (Ad-hoc)' },
        { option_id: 'b', text: 'Level 2: Managed' },
        { option_id: 'c', text: 'Level 3: Defined' },
        { option_id: 'd', text: 'Level 4: Quantitatively Managed' },
        { option_id: 'e', text: 'Level 5: Optimizing' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Pada CMMI Level 3 (Defined), proses organisasi telah dibakukan secara menyeluruh (standard organization-wide processes) dan terdokumentasi rapi dalam standar prosedur operasional (SOP). Level 1 ad-hoc, Level 2 dikelola di level proyek individual.',
        per_option: {
          a: 'Level 1 bersifat kacau, ad-hoc, dan bergantung pada pahlawan individu.',
          b: 'Level 2 proses dikelola dan dapat diulang pada tingkat proyek spesifik.',
          c: 'Benar; Level 3 (Defined) proses terstandarisasi di tingkat institusi organisasi.',
          d: 'Level 4 proses diukur dan dikendalikan secara kuantitatif dengan metrik statistik.',
          e: 'Level 5 proses terus dioptimasi secara adaptif melalui inovasi berkelanjutan.',
        },
      },
      verification: { method: 'cross_source', notes: 'CMMI Institute Maturity Models' },
      sources: [{ title: 'CMMI for Development', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-08-012',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'segregation-of-duties',
      difficulty: 'sedang',
      stem: 'Prinsip tata kelola TI dan audit yang melarang pengembang aplikasi (programmer) memiliki akses tulis langsung (write access) ke lingkungan server basis data produksi tanpa melalui prosedur rilis formal dikenal sebagai...',
      options: [
        { option_id: 'a', text: 'Single Point of Failure' },
        { option_id: 'b', text: 'Segregation of Duties (Pemisahan Tugas)' },
        { option_id: 'c', text: 'Continuous Deployment' },
        { option_id: 'd', text: 'Pair Programming' },
        { option_id: 'e', text: 'Disaster Recovery' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Segregation of Duties (SoD) adalah kontrol internal kepatuhan audit yang memisahkan wewenang antara pihak yang membuat kode (development) dan pihak yang mengoperasikan/mengakses data produksi (operations/DBA) untuk mencegah kecurangan atau kesalahan fatal.',
        per_option: {
          a: 'SPOF adalah titik rentan tunggal yang dapat melumpuhkan keseluruhan sistem.',
          b: 'Benar; Segregation of Duties mencegah potensi konflik kepentingan dan kesalahan fatal di lingkungan produksi.',
          c: 'CD adalah pipeline otomatisasi rilis, yang tetap harus mematuhi aturan otorisasi gerbang.',
          d: 'Pair programming adalah teknik dua programmer bekerja bersama pada satu komputer.',
          e: 'Disaster recovery adalah strategi pemulihan sistem pasca-bencana.',
        },
      },
      verification: { method: 'cross_source', notes: 'Standar Audit Sistem Informasi ISACA' },
      sources: [{ title: 'CISA Review Manual (ISACA)', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-08-013',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'root-cause-5-whys',
      difficulty: 'mudah',
      stem: 'Teknik analisis pemecahan masalah sederhana dalam manajemen operasional TI di mana tim berulang kali menanyakan "Mengapa hal ini terjadi?" secara berantai untuk menggali akar penyebab masalah teknis disebut...',
      options: [
        { option_id: 'a', text: 'Teknik 5 Whys' },
        { option_id: 'b', text: 'SWOT Analysis' },
        { option_id: 'c', text: 'PESTLE Analysis' },
        { option_id: 'd', text: 'Monte Carlo Simulation' },
        { option_id: 'e', text: 'K-Fold Validation' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Teknik 5 Whys dikembangkan oleh Sakichi Toyoda (Toyota Production System) dan diadopsi luas dalam Problem Management ITIL untuk menembus gejala luar hingga menemukan akar penyebab kegagalan sistem.',
        per_option: {
          a: 'Benar; Teknik 5 Whys menanyakan pertanyaan mengapa berulang kali untuk menemukan akar masalah.',
          b: 'SWOT menganalisis kekuatan, kelemahan, peluang, dan ancaman strategis.',
          c: 'PESTLE menganalisis faktor lingkungan makro eksternal organisasi.',
          d: 'Simulasi Monte Carlo memodelkan probabilitas risiko dengan angka acak.',
          e: 'K-Fold validation adalah teknik validasi silang pada machine learning.',
        },
      },
      verification: { method: 'cross_source', notes: 'Root Cause Analysis Techniques' },
      sources: [
        {
          title: 'Root Cause Analysis: The Core of Problem Solving',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],
};
