/**
 * Data Soal Tambahan SKB IT - Bagian 4 (Memenuhi Target Tier Full)
 * 3 Soal Bank per Topik x 12 Topik = 36 Soal
 */

import type { RawSkbQuestion } from './skb-part1';

export const SKB_PART4_QUESTIONS: Record<string, RawSkbQuestion[]> = {
  // Topik 01: Pemrograman, Algoritma, & Struktur Data (q-skb-01-014 .. 016)
  'skb-it-01-pemrograman-algoritma-struktur-data': [
    {
      question_id: 'q-skb-01-014',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'struktur-data-hash-table',
      difficulty: 'sedang',
      stem: 'Dalam penanganan tabrakan hash (collision resolution) pada Hash Table menggunakan teknik Linear Probing, jika fungsi hash h(k) = k mod 7 menghasilkan indeks yang sudah terisi, apa yang dilakukan algoritma selanjutnya?',
      options: [
        {
          option_id: 'a',
          text: 'Memeriksa slot berikutnya secara sekuensial (indeks + 1) mod 7 hingga menemukan slot kosong',
        },
        {
          option_id: 'b',
          text: 'Membuat linked list baru di slot indeks yang sama untuk menyimpan elemen bertabrakan',
        },
        { option_id: 'c', text: 'Menghitung ulang hash dengan fungsi hash sekunder h2(k)' },
        {
          option_id: 'd',
          text: 'Melakukan rehash seluruh tabel dengan menggandakan kapasitas tabel saat itu juga',
        },
        { option_id: 'e', text: 'Menolak elemen baru dan melempar eksepsi OverflowError' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Linear probing adalah teknik open addressing yang memeriksa sel berikutnya secara berurutan (i + 1, i + 2, ...) modulo kapasitas tabel hingga menemukan sel kosong.',
        per_option: {
          a: 'Benar. Definisi linear probing adalah inspeksi sekuensial modulo ukuran tabel.',
          b: 'Salah. Ini adalah teknik separate chaining, bukan linear probing.',
          c: 'Salah. Ini adalah double hashing.',
          d: 'Salah. Rehash penuh hanya dilakukan bila load factor melewati ambang tertentu.',
          e: 'Salah. Open addressing tetap mencari slot kosong selama tabel belum penuh.',
        },
      },
      sources: [
        { title: 'Introduction to Algorithms (Cormen)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-01-015',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'oop-design-pattern',
      difficulty: 'mudah',
      stem: 'Design pattern manakah yang termasuk dalam kategori Creational Pattern dan bertujuan menjamin bahwa suatu kelas hanya memiliki tepat satu instansiasi tunggal di seluruh daur hidup aplikasi?',
      options: [
        { option_id: 'a', text: 'Observer Pattern' },
        { option_id: 'b', text: 'Singleton Pattern' },
        { option_id: 'c', text: 'Factory Method' },
        { option_id: 'd', text: 'Adapter Pattern' },
        { option_id: 'e', text: 'Strategy Pattern' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Singleton pattern memastikan suatu kelas hanya memiliki satu instance tunggal dan menyediakan titik akses global ke instance tersebut.',
        per_option: {
          a: 'Salah. Observer adalah behavioral pattern untuk notifikasi event antar-objek.',
          b: 'Benar. Singleton adalah creational pattern untuk membatasi instansiasi tepat satu objek tunggal.',
          c: 'Salah. Factory Method membuat objek turunan tanpa mengekspos logika instansiasi langsung.',
          d: 'Salah. Adapter adalah structural pattern untuk menjembatani interface yang tidak kompatibel.',
          e: 'Salah. Strategy adalah behavioral pattern untuk menukar algoritma secara dinamis.',
        },
      },
      sources: [
        {
          title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-01-016',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'algoritma-graf',
      difficulty: 'sulit',
      stem: 'Algoritma manakah yang dirancang untuk menemukan lintasan terpendek dari satu titik awal (single-source shortest path) pada graf berbobot yang MENGANDUNG bobot sisi negatif?',
      options: [
        { option_id: 'a', text: 'Algoritma Dijkstra' },
        { option_id: 'b', text: 'Algoritma Prim' },
        { option_id: 'c', text: 'Algoritma Bellman-Ford' },
        { option_id: 'd', text: 'Algoritma Kruskal' },
        { option_id: 'e', text: 'Algoritma Breadth-First Search (BFS)' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Algoritma Bellman-Ford mampu menangani graf dengan bobot sisi negatif serta dapat mendeteksi siklus negatif (negative weight cycle), sedangkan Dijkstra hanya bekerja pada bobot non-negatif.',
        per_option: {
          a: 'Salah. Dijkstra gagal menghasilkan jalur optimal jika ada bobot negatif.',
          b: 'Salah. Prim adalah algoritma minimum spanning tree, bukan shortest path.',
          c: 'Benar. Bellman-Ford bekerja pada graf dengan bobot negatif dan mendeteksi negative cycle.',
          d: 'Salah. Kruskal adalah algoritma minimum spanning tree.',
          e: 'Salah. BFS standar hanya mencari jarak terpendek pada graf tak berbobot (unweighted).',
        },
      },
      sources: [
        { title: 'Algorithm Design (Kleinberg & Tardos)', url: null, accessed_at: '2026-11-08' },
      ],
    },
  ],

  // Topik 02: Basis Data & SQL (q-skb-02-014 .. 016)
  'skb-it-02-basis-data-sql': [
    {
      question_id: 'q-skb-02-014',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'normalisasi-basis-data',
      difficulty: 'sedang',
      stem: 'Sebuah relasi tabel berada dalam Bentuk Normal Ketiga (3NF) jika memenuhi syarat Bentuk Normal Kedua (2NF) dan...',
      options: [
        {
          option_id: 'a',
          text: 'Semua atribut non-kunci tidak memiliki ketergantungan transitif terhadap primary key',
        },
        {
          option_id: 'b',
          text: 'Semua atribut bernilai atomik dan tidak ada kelompok berulang (repeating groups)',
        },
        {
          option_id: 'c',
          text: 'Tidak ada ketergantungan parsial antara atribut non-kunci terhadap sebagian composite key',
        },
        {
          option_id: 'd',
          text: 'Setiap determinan fungsional merupakan superkey kandidat secara mutlak (BCNF)',
        },
        { option_id: 'e', text: 'Tabel tidak memiliki relasi foreign key ke tabel master lain' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Syarat 3NF adalah memenuhi 2NF dan tidak ada ketergantungan transitif (transitive dependency) di mana atribut non-kunci bergantung pada atribut non-kunci lainnya.',
        per_option: {
          a: 'Benar. Penghapusan ketergantungan transitif adalah kriteria inti 3NF.',
          b: 'Salah. Ini adalah syarat Bentuk Normal Pertama (1NF).',
          c: 'Salah. Ini adalah syarat Bentuk Normal Kedua (2NF).',
          d: 'Salah. Ini adalah syarat Boyce-Codd Normal Form (BCNF).',
          e: 'Salah. Foreign key justru diperlukan untuk menjaga integritas referensial antar tabel ternormalisasi.',
        },
      },
      sources: [
        { title: 'Database System Concepts (Silberschatz)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-02-015',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-window-functions',
      difficulty: 'sulit',
      stem: 'Dalam SQL:2003 window function, apa perbedaan mendasar antara fungsi RANK() dan DENSE_RANK() ketika terdapat baris-baris data dengan nilai pemeringkatan yang bernilai sama (tie)?',
      options: [
        {
          option_id: 'a',
          text: 'RANK() memberikan nomor acak, sedangkan DENSE_RANK() mengurutkan berdasarkan nama kolom',
        },
        {
          option_id: 'b',
          text: 'RANK() melompati nomor urut berikutnya setelah nilai kembar, sedangkan DENSE_RANK() tidak melompati nomor',
        },
        {
          option_id: 'c',
          text: 'DENSE_RANK() hanya bisa digunakan pada kolom bertipe data numerik integer murni',
        },
        {
          option_id: 'd',
          text: 'RANK() memerlukan klausa ORDER BY, sedangkan DENSE_RANK() melarang klausa ORDER BY',
        },
        {
          option_id: 'e',
          text: 'Keduanya menghasilkan luaran yang identik tanpa ada perbedaan algoritma',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Jika ada dua nilai sama di peringkat 1, RANK() akan memberi peringkat 1, 1, lalu melompat ke 3. Sementara DENSE_RANK() memberi 1, 1, lalu melanjutkan ke 2 tanpa jeda lompatan.',
        per_option: {
          a: 'Salah. Pemeringkatan window function deterministik sesuai ORDER BY.',
          b: 'Benar. RANK() meninggalkan celah/gap setelah tie (1,1,3), sedangkan DENSE_RANK() padat tanpa celah (1,1,2).',
          c: 'Salah. Keduanya dapat digunakan pada tipe data apapun yang dapat diurutkan.',
          d: 'Salah. Keduanya memerlukan atau lazim menggunakan klausa ORDER BY di dalam OVER().',
          e: 'Salah. Keduanya memiliki perilaku penanganan celah pemeringkatan yang berbeda.',
        },
      },
      sources: [
        {
          title: 'SQL-99 / SQL-2003 Standard Specifications',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-02-016',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'transaksi-acid',
      difficulty: 'mudah',
      stem: 'Prinsip transaksi basis data manakah dalam akronim ACID yang menjamin bahwa perubahan data yang telah di-COMMIT akan tetap tersimpan secara permanen meskipun terjadi kegagalan daya atau crash sistem sesudahnya?',
      options: [
        { option_id: 'a', text: 'Atomicity' },
        { option_id: 'b', text: 'Consistency' },
        { option_id: 'c', text: 'Durability' },
        { option_id: 'd', text: 'Isolation' },
        { option_id: 'e', text: 'Availability' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Durability (Daya Tahan) memastikan bahwa begitu transaksi berhasil di-commit, seluruh perubahannya dicatat ke media penyimpanan persisten (seperti Write-Ahead Log/WAL) dan tidak akan hilang meski sistem mati tiba-tiba.',
        per_option: {
          a: 'Salah. Atomicity menjamin transaksi bersifat all-or-nothing.',
          b: 'Salah. Consistency menjamin transaksi membawa basis data dari satu status valid ke status valid lainnya.',
          c: 'Benar. Durability menjamin perubahan yang telah di-commit bertahan secara permanen.',
          d: 'Salah. Isolation mengatur agar transaksi konkuren tidak saling mengganggu.',
          e: 'Salah. Availability adalah komponen teorema CAP, bukan pilar transaksi ACID.',
        },
      },
      sources: [
        {
          title: 'Principles of Transaction Processing (Bernstein & Newcomer)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // Topik 03: Rekayasa Perangkat Lunak, Analisis & Desain (q-skb-03-014 .. 016)
  'skb-it-03-rpl-analisis-desain': [
    {
      question_id: 'q-skb-03-014',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'pengujian-perangkat-lunak',
      difficulty: 'sedang',
      stem: 'Dalam teknik Boundary Value Analysis (BVA) untuk pengujian Black-Box, jika sebuah field input formulir web membatasi usia pendaftar antara 18 hingga 35 tahun secara inklusif, nilai uji manakah yang paling tepat mewakili batas bawah dan batas atas valid serta tidak valid?',
      options: [
        { option_id: 'a', text: '17, 18, 19 dan 34, 35, 36' },
        { option_id: 'b', text: '0, 18, 35, dan 100' },
        { option_id: 'c', text: '20, 25, 30' },
        { option_id: 'd', text: '10, 20, 30, 40' },
        { option_id: 'e', text: '-1, 18, 36' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'BVA menguji tepat pada batas (boundary), tepat di bawah batas (boundary - 1), dan tepat di atas batas (boundary + 1). Untuk rentang 18..35, himpunan ujinya adalah 17, 18, 19 dan 34, 35, 36.',
        per_option: {
          a: 'Benar. Kombinasi 17 (invalid bawah), 18 (valid boundary), 19 (valid), serta 34 (valid), 35 (valid boundary), 36 (invalid atas) mewakili BVA 3-titik.',
          b: 'Salah. 0 dan 100 adalah nilai ekstrem jauh, bukan nilai batas ketat.',
          c: 'Salah. Ini adalah uji nilai tengah ekuivalen (Equivalence Partitioning), bukan boundary.',
          d: 'Salah. Ini bukan nilai batas spesifikasi.',
          e: 'Salah. Nilai -1 terlalu jauh dan tidak menguji batas atas.',
        },
      },
      sources: [
        {
          title: 'Software Testing: A Craftsman’s Approach (Jorgensen)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-03-015',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'uml-sequence-diagram',
      difficulty: 'mudah',
      stem: 'Pada Diagram Sekuens (UML Sequence Diagram), garis putus-putus vertikal yang memanjang ke bawah dari setiap objek/aktor yang melambangkan keberadaan objek tersebut selama berjalannya waktu dinamakan...',
      options: [
        { option_id: 'a', text: 'Activation Bar' },
        { option_id: 'b', text: 'Lifeline' },
        { option_id: 'c', text: 'Message Flow' },
        { option_id: 'd', text: 'Execution Occurrence' },
        { option_id: 'e', text: 'Boundary Element' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Lifeline direpresentasikan sebagai garis vertikal putus-putus yang menunjukkan keberadaan atau daur hidup suatu partisipan/objek dalam diagram sekuens.',
        per_option: {
          a: 'Salah. Activation bar adalah kotak tipis pada lifeline yang menunjukkan waktu objek aktif mengeksekusi aksi.',
          b: 'Benar. Lifeline adalah garis putus-putus vertikal representasi waktu hidup objek.',
          c: 'Salah. Message flow adalah panah horizontal penghubung antar lifeline.',
          d: 'Salah. Execution occurrence adalah istilah teknis lain untuk activation bar.',
          e: 'Salah. Boundary element adalah komponen arsitektural analisis.',
        },
      },
      sources: [{ title: 'UML 2.5 Specification (OMG)', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-03-016',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'solid-principles',
      difficulty: 'sulit',
      stem: 'Prinsip "L" dalam panduan desain berorientasi objek SOLID merujuk pada Liskov Substitution Principle (LSP). Apa intisari pernyataan aturan LSP tersebut?',
      options: [
        {
          option_id: 'a',
          text: 'Setiap modul perangkat lunak harus terbuka untuk modifikasi langsung dan tertutup untuk ekstensi',
        },
        {
          option_id: 'b',
          text: 'Objek dari superclass harus dapat digantikan oleh objek dari subclass-nya tanpa mengubah kebenaran logis jalannya program',
        },
        {
          option_id: 'c',
          text: 'Klien tidak boleh dipaksa bergantung pada antarmuka (interface) yang tidak mereka gunakan',
        },
        {
          option_id: 'd',
          text: 'Modul tingkat tinggi harus bergantung langsung pada detail implementasi modul tingkat rendah',
        },
        {
          option_id: 'e',
          text: 'Satu kelas hanya boleh memiliki paling banyak satu atribut publik dan satu metode privat',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Liskov Substitution Principle menyatakan bahwa jika S adalah subtipe dari T, maka objek bertipe T dapat digantikan dengan objek bertipe S tanpa mengubah properti kebenaran program.',
        per_option: {
          a: 'Salah. Open/Closed Principle menyatakan terbuka untuk ekstensi, tertutup untuk modifikasi.',
          b: 'Benar. Subtipe harus dapat menggantikan supertipe tanpa merusak perilaku sistem.',
          c: 'Salah. Ini adalah Interface Segregation Principle (ISP).',
          d: 'Salah. Dependency Inversion Principle (DIP) justru melarang modul tingkat tinggi bergantung pada detail tingkat rendah.',
          e: 'Salah. Ini bukan prinsip rekayasa perangkat lunak yang sah.',
        },
      },
      sources: [
        { title: 'Clean Architecture (Robert C. Martin)', url: null, accessed_at: '2026-11-08' },
      ],
    },
  ],

  // Topik 04: Jaringan Komputer, Infrastruktur & Sistem Operasi (q-skb-04-014 .. 016)
  'skb-it-04-jaringan-os': [
    {
      question_id: 'q-skb-04-014',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'protokol-transport-tcp-udp',
      difficulty: 'mudah',
      stem: 'Proses jabat tangan tiga arah (Three-Way Handshake) pada pembentukan koneksi TCP melibatkan pertukaran paket kendali dengan urutan flag...',
      options: [
        { option_id: 'a', text: 'SYN -> SYN-ACK -> ACK' },
        { option_id: 'b', text: 'ACK -> SYN -> FIN' },
        { option_id: 'c', text: 'RST -> SYN -> ACK' },
        { option_id: 'd', text: 'SYN -> ACK -> FIN' },
        { option_id: 'e', text: 'SYN -> PSH -> URG' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Klien mengirim SYN, server membalas dengan SYN-ACK, dan klien mengonfirmasi dengan ACK sebelum data aplikasi dapat dikirimkan.',
        per_option: {
          a: 'Benar. Urutan 3-way handshake TCP adalah SYN, SYN-ACK, lalu ACK.',
          b: 'Salah. ACK tidak dikirim pertama kali.',
          c: 'Salah. RST dipakai untuk memutus/mereset paksa koneksi abnormal.',
          d: 'Salah. FIN digunakan saat terminasi penutupan koneksi.',
          e: 'Salah. PSH dan URG adalah flag prioritas transmisi payload data.',
        },
      },
      sources: [{ title: 'Computer Networks (Tanenbaum)', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-04-015',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'manajemen-memori-os',
      difficulty: 'sedang',
      stem: 'Fenomena dalam sistem operasi di mana sistem menghabiskan sebagian besar waktu CPU untuk melakukan swapping page bolak-balik antara RAM dan media disk sekunder daripada mengeksekusi instruksi aplikasi disebut...',
      options: [
        { option_id: 'a', text: 'Deadlock' },
        { option_id: 'b', text: 'Thrashing' },
        { option_id: 'c', text: 'Starvation' },
        { option_id: 'd', text: 'Race Condition' },
        { option_id: 'e', text: 'Spooling' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Thrashing terjadi saat memori fisik tidak cukup menampung working set dari proses yang aktif, sehingga OS terus-menerus mengalami page fault dan paging.',
        per_option: {
          a: 'Salah. Deadlock adalah kondisi saling tunggu sumber daya tanpa ada kemajuan.',
          b: 'Benar. Thrashing adalah kondisi sibuk swap/paging akibat overcommitment RAM.',
          c: 'Salah. Starvation terjadi ketika proses tidak pernah mendapat giliran alokasi sumber daya.',
          d: 'Salah. Race condition adalah bug akibat eksekusi konkuren tanpa sinkronisasi.',
          e: 'Salah. Spooling adalah antrean penyimpanan sementara tugas I/O (seperti print spooler).',
        },
      },
      sources: [
        { title: 'Operating System Concepts (Silberschatz)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-04-016',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'routing-protokol',
      difficulty: 'sulit',
      stem: 'Protokol routing dinamis manakah yang menggunakan algoritma Dijkstra (Shortest Path First) dan mengelompokkan router ke dalam area hirarkis seperti Area 0 (Backbone Area)?',
      options: [
        { option_id: 'a', text: 'Routing Information Protocol (RIPv2)' },
        { option_id: 'b', text: 'Border Gateway Protocol (BGP)' },
        { option_id: 'c', text: 'Open Shortest Path First (OSPF)' },
        { option_id: 'd', text: 'Enhanced Interior Gateway Routing Protocol (EIGRP)' },
        { option_id: 'e', text: 'Interior Gateway Routing Protocol (IGRP)' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'OSPF adalah link-state routing protocol yang menjalankan algoritma Dijkstra SPF dan mendesain topologi jaringan berskala besar ke dalam hierarki area dengan Area 0 sebagai inti backbone.',
        per_option: {
          a: 'Salah. RIPv2 adalah distance-vector protocol berbasis hop count (maksimum 15 hop).',
          b: 'Salah. BGP adalah path-vector protocol yang digunakan untuk routing antar Autonomous System (inter-domain).',
          c: 'Benar. OSPF adalah protokol link-state berbasis algoritma Dijkstra dan hierarki Area 0.',
          d: 'Salah. EIGRP adalah hybrid distance-vector yang menggunakan algoritma DUAL.',
          e: 'Salah. IGRP adalah protokol lawas Cisco berpemilik yang sudah usang.',
        },
      },
      sources: [{ title: 'Routing TCP/IP (Jeff Doyle)', url: null, accessed_at: '2026-11-08' }],
    },
  ],

  // Topik 05: Keamanan Siber & Informasi (q-skb-05-014 .. 016)
  'skb-it-05-keamanan-siber': [
    {
      question_id: 'q-skb-05-014',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'kriptografi-asimetris',
      difficulty: 'mudah',
      stem: 'Dalam skema Tanda Tangan Digital (Digital Signature), pengirim menandatangani dokumen hash menggunakan kunci mana untuk menjamin autentisitas dan nirsangkal (non-repudiation)?',
      options: [
        { option_id: 'a', text: 'Kunci privat (private key) milik pengirim' },
        { option_id: 'b', text: 'Kunci publik (public key) milik pengirim' },
        { option_id: 'c', text: 'Kunci publik (public key) milik penerima' },
        { option_id: 'd', text: 'Kunci sesi simetris (session key) yang disepakati bersama' },
        { option_id: 'e', text: 'Kunci root Certificate Authority (CA)' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pengirim mengenkripsi hash dokumen dengan private key miliknya sendiri. Penerima memverifikasi keabsahan tanda tangan menggunakan public key pengirim.',
        per_option: {
          a: 'Benar. Digital signature dibuat menggunakan private key pengirim sehingga hanya pengirim sah yang bisa menghasilkannya.',
          b: 'Salah. Public key pengirim digunakan penerima untuk memverifikasi signature.',
          c: 'Salah. Public key penerima digunakan untuk enkripsi kerahasiaan pesan, bukan tanda tangan digital pengirim.',
          d: 'Salah. Kunci simetris tidak memberikan sifat nirsangkal (non-repudiation).',
          e: 'Salah. Kunci CA menandatangani sertifikat digital X.509, bukan dokumen transaksi pengguna.',
        },
      },
      sources: [
        {
          title: 'Cryptography and Network Security (Stallings)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-05-015',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'owasp-top-10',
      difficulty: 'sedang',
      stem: 'Serangan siber di mana penyerang menyisipkan skrip berbahaya (seperti JavaScript) ke dalam situs web terpercaya sehingga dieksekusi di peramban pengguna lain yang melihat halaman tersebut diklasifikasikan sebagai...',
      options: [
        { option_id: 'a', text: 'SQL Injection (SQLi)' },
        { option_id: 'b', text: 'Cross-Site Scripting (XSS)' },
        { option_id: 'c', text: 'Cross-Site Request Forgery (CSRF)' },
        { option_id: 'd', text: 'Server-Side Request Forgery (SSRF)' },
        { option_id: 'e', text: 'Insecure Direct Object References (IDOR)' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Cross-Site Scripting (XSS) terjadi ketika input pengguna yang tidak disanitasi dirender langsung ke halaman web, memungkinkan injeksi skrip berbahaya pada browser korban.',
        per_option: {
          a: 'Salah. SQL Injection menargetkan basis data di server melalui sintaks SQL.',
          b: 'Benar. XSS mengeksekusi skrip berbahaya di peramban pengguna lain.',
          c: 'Salah. CSRF memaksa pengguna terautentikasi mengirimkan aksi yang tidak diinginkan ke server aplikasi.',
          d: 'Salah. SSRF mengeksploitasi server untuk mengirim permintaan HTTP ke sistem internal.',
          e: 'Salah. IDOR terjadi ketika aplikasi mengekspos referensi objek internal tanpa otorisasi yang memadai.',
        },
      },
      sources: [{ title: 'OWASP Top 10 Security Risks', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-05-016',
      topic_id: 'skb-it-05-keamanan-siber',
      subtopic: 'manajemen-insiden-csirt',
      difficulty: 'sulit',
      stem: 'Berdasarkan standar manajemen insiden keamanan informasi NIST SP 800-61 Rev. 2, apa tahapan yang harus segera dilakukan setelah insiden keamanan berhasil dideteksi dan dianalisis tingkat keparahannya?',
      options: [
        {
          option_id: 'a',
          text: 'Penetapan Lingkup & Penahanan (Containment), Eradikasi, dan Pemulihan (Recovery)',
        },
        {
          option_id: 'b',
          text: 'Evaluasi Pasca Insiden (Post-Incident Activity) dan penulisan laporan penutupan',
        },
        { option_id: 'c', text: 'Penyusunan Kebijakan Kemanan Baru dan pengadaan alat monitoring' },
        {
          option_id: 'd',
          text: 'Menghapus seluruh rekaman log server untuk menghilangkan jejak penyerang',
        },
        {
          option_id: 'e',
          text: 'Menyerahkan penanganan insiden sepenuhnya kepada penyedia cloud pihak ketiga tanpa dokumentasi',
        },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Siklus hidup insiden NIST SP 800-61 terdiri dari: 1) Preparation, 2) Detection & Analysis, 3) Containment, Eradication & Recovery, 4) Post-Incident Activity.',
        per_option: {
          a: 'Benar. Tahap Containment, Eradication, dan Recovery adalah langkah operasional langsung pasca deteksi.',
          b: 'Salah. Post-incident activity dilakukan setelah sistem berhasil dipulihkan secara penuh.',
          c: 'Salah. Penyusunan kebijakan termasuk tahap preparation atau revisi berkelanjutan.',
          d: 'Salah. Menghapus log menghancurkan bukti forensik digital.',
          e: 'Salah. Prosedur CSIRT melarang pengabaian dokumentasi dan pelimpahan tanpa kendali.',
        },
      },
      sources: [
        {
          title: 'NIST SP 800-61 Rev. 2 Computer Security Incident Handling Guide',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // Topik 06: Cloud Computing & Virtualisasi (q-skb-06-014 .. 016)
  'skb-it-06-cloud-virtualisasi': [
    {
      question_id: 'q-skb-06-014',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'model-layanan-cloud',
      difficulty: 'mudah',
      stem: 'Dalam model Shared Responsibility Model pada layanan Infrastructure as a Service (IaaS), tanggung jawab manakah yang menjadi kewajiban mutlak pengguna (konsumen cloud), bukan penyedia cloud?',
      options: [
        {
          option_id: 'a',
          text: 'Pengelolaan keamanan fisik pusat data (data center physical security)',
        },
        {
          option_id: 'b',
          text: 'Patching keamanan sistem operasi tamu (guest OS), aplikasi, dan konfigurasi firewall virtual',
        },
        {
          option_id: 'c',
          text: 'Pemeliharaan perangkat keras server fisik dan kabel jaringan data center',
        },
        { option_id: 'd', text: 'Pembaruan firmware hypervisor fisik infrastruktur' },
        {
          option_id: 'e',
          text: 'Pengelolaan pasokan daya cadangan genset dan pendingin ruangan gedung',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pada IaaS, penyedia bertanggung jawab atas keamanan fisik data center, server, dan hypervisor ("security of the cloud"), sedangkan pengguna bertanggung jawab atas guest OS, konfigurasi jaringan virtual, dan data ("security in the cloud").',
        per_option: {
          a: 'Salah. Keamanan fisik fasilitas data center adalah tanggung jawab mutlak cloud provider.',
          b: 'Benar. Patching OS tamu, aplikasi, dan firewall virtual adalah tanggung jawab pengguna pada model IaaS.',
          c: 'Salah. Pemeliharaan perangkat keras fisik adalah kewajiban provider.',
          d: 'Salah. Hypervisor fisik dikelola oleh cloud provider.',
          e: 'Salah. Infrastruktur kelistrikan dan pendinginan adalah kewajiban provider.',
        },
      },
      sources: [
        {
          title: 'Cloud Security Alliance (CSA) Security Guidance v4.0',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-06-015',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'arsitektur-kontainer',
      difficulty: 'sedang',
      stem: 'Apa perbedaan arsitektural utama antara kontainerisasi (seperti Docker) dibandingkan mesin virtual tradisional (Virtual Machine berbasis Hypervisor)?',
      options: [
        {
          option_id: 'a',
          text: 'Kontainer berbagi kernel sistem operasi host yang sama dan mengisolasi ruang pengguna (user space)',
        },
        {
          option_id: 'b',
          text: 'Kontainer memerlukan sistem operasi tamu (guest OS) lengkap berukuran gigabyte di setiap instansi',
        },
        {
          option_id: 'c',
          text: 'Mesin virtual memiliki waktu booting yang jauh lebih cepat dalam hitungan milidetik',
        },
        {
          option_id: 'd',
          text: 'Kontainer hanya dapat dijalankan di atas perangkat keras bare-metal tanpa sistem operasi',
        },
        {
          option_id: 'e',
          text: 'Mesin virtual tidak menggunakan hypervisor untuk alokasi memori dan CPU',
        },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Kontainer berbagi host OS kernel dan memanfaatkan fitur kernel Linux seperti cgroups dan namespaces untuk isolasi proses, sehingga sangat ringan dan cepat dibandingkan VM yang membawa OS tamu mandiri.',
        per_option: {
          a: 'Benar. Kontainer berbagi kernel host OS sehingga ringan dan efisien.',
          b: 'Salah. VM yang memerlukan guest OS lengkap, bukan kontainer.',
          c: 'Salah. Kontainer-lah yang memiliki waktu boot hitungan milidetik/detik.',
          d: 'Salah. Kontainer berjalan di atas OS host apa pun yang mendukung container engine.',
          e: 'Salah. VM mutlak membutuhkan hypervisor (Type-1 atau Type-2).',
        },
      },
      sources: [
        { title: 'Docker Deep Dive (Nigel Poulton)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-06-016',
      topic_id: 'skb-it-06-cloud-virtualisasi',
      subtopic: 'ketersediaan-tinggi-cloud',
      difficulty: 'sulit',
      stem: 'Dalam perancangan sistem cloud tangguh (disaster recovery), istilah Recovery Time Objective (RTO) mengacu pada...',
      options: [
        {
          option_id: 'a',
          text: 'Jumlah toleransi kehilangan data maksimum yang dapat diterima dalam hitungan satuan waktu',
        },
        {
          option_id: 'b',
          text: 'Target durasi waktu maksimum yang diizinkan untuk memulihkan layanan kembali operasional setelah insiden bencana',
        },
        {
          option_id: 'c',
          text: 'Biaya operasional bulanan yang dikeluarkan untuk menyewa server replikasi data',
        },
        { option_id: 'd', text: 'Frekuensi penjadwalan pencadangan data otomatis per 24 jam' },
        {
          option_id: 'e',
          text: 'Tingkat utilisasi CPU rata-rata pada kluster sebelum autoscaling dipicu',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'RTO adalah target durasi waktu pemulihan sistem sejak insiden terjadi hingga layanan kembali online. RPO (Recovery Point Objective) adalah toleransi batas kehilangan data.',
        per_option: {
          a: 'Salah. Ini adalah definisi Recovery Point Objective (RPO).',
          b: 'Benar. RTO adalah durasi waktu maksimal sistem harus pulih dan berjalan kembali.',
          c: 'Salah. Ini adalah estimasi biaya finansial.',
          d: 'Salah. Ini adalah backup interval.',
          e: 'Salah. Ini adalah metrik auto-scaling threshold.',
        },
      },
      sources: [
        {
          title: 'AWS Well-Architected Framework - Reliability Pillar',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // Topik 07: Data, Business Intelligence, & Machine Learning (q-skb-07-014 .. 016)
  'skb-it-07-data-bi-ml': [
    {
      question_id: 'q-skb-07-014',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'evaluasi-model-ml',
      difficulty: 'sedang',
      stem: 'Pada kasus klasifikasi machine learning dengan dataset yang sangat tidak seimbang (imbalanced data), seperti deteksi transaksi fraud instansi (99,5% sah, 0,5% penipuan), metrik evaluasi manakah yang paling menyesatkan jika digunakan sebagai acuan utama performa model?',
      options: [
        { option_id: 'a', text: 'Akurasi (Accuracy)' },
        { option_id: 'b', text: 'Precision' },
        { option_id: 'c', text: 'Recall (Sensitivitas)' },
        { option_id: 'd', text: 'F1-Score' },
        { option_id: 'e', text: 'Area Under ROC Curve (AUC-ROC)' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Akurasi sangat menyesatkan pada kelas timpang, karena model bodoh yang selalu memprediksi "sah" akan secara otomatis mendapat akurasi 99,5% tanpa pernah mendeteksi satu pun kasus fraud.',
        per_option: {
          a: 'Benar. Accuracy paradox membuat model nir-manfaat tampak berkinerja sempurna pada data imbalanced.',
          b: 'Salah. Precision fokus pada seberapa tepat prediksi kelas positif.',
          c: 'Salah. Recall mengukur persentase kelas positif sebenarnya yang berhasil ditangkap.',
          d: 'Salah. F1-Score menyeimbangkan precision dan recall sehingga tahan terhadap ketimpangan kelas.',
          e: 'Salah. AUC-ROC mengukur kemampuan diskriminasi model lintas ambang probabilitas.',
        },
      },
      sources: [
        {
          title: 'Hands-On Machine Learning with Scikit-Learn (Geron)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-07-015',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'arsitektur-data-warehouse',
      difficulty: 'mudah',
      stem: 'Dalam skema bintang (Star Schema) pada pemodelan dimensional Data Warehouse, tabel yang berada di pusat dan menyimpan metrik numerik transaksi serta foreign key ke tabel pendukung dinamakan...',
      options: [
        { option_id: 'a', text: 'Fact Table' },
        { option_id: 'b', text: 'Dimension Table' },
        { option_id: 'c', text: 'Lookup Table' },
        { option_id: 'd', text: 'Staging Table' },
        { option_id: 'e', text: 'Aggregate View' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Fact table berada di tengah star schema, memuat pengukuran numerik kuantitatif (fakta) dan foreign keys yang merujuk ke tabel dimensi di sekelilingnya.',
        per_option: {
          a: 'Benar. Fact table adalah inti dari pemodelan dimensional yang menyimpan metrik bisnis.',
          b: 'Salah. Dimension table mengelilingi fact table dan menyimpan atribut kontekstual (siapa, kapan, di mana).',
          c: 'Salah. Lookup table adalah tabel referensi kamus data.',
          d: 'Salah. Staging table digunakan sementara selama proses ETL data ingestion.',
          e: 'Salah. Aggregate view adalah objek kueri turunan yang diringkas.',
        },
      },
      sources: [
        {
          title: 'The Data Warehouse Toolkit (Ralph Kimball)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-07-016',
      topic_id: 'skb-it-07-data-bi-ml',
      subtopic: 'overfitting-regularisasi',
      difficulty: 'sulit',
      stem: 'Metode regularisasi manakah dalam regresi linear yang menambahkan penalti berupa jumlah nilai absolut koefisien (penalti L1) sehingga mampu menghasilkan model dengan koefisien nol (sparse model) untuk seleksi fitur otomatis?',
      options: [
        { option_id: 'a', text: 'Ridge Regression (L2)' },
        { option_id: 'b', text: 'Lasso Regression (L1)' },
        { option_id: 'c', text: 'Ordinary Least Squares (OLS)' },
        { option_id: 'd', text: 'Support Vector Machine (SVM)' },
        { option_id: 'e', text: 'K-Means Clustering' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Lasso (Least Absolute Shrinkage and Selection Operator) menggunakan penalti L1 yang memaksa koefisien fitur yang tidak signifikan menjadi tepat nol, berfungsi sekaligus sebagai seleksi fitur otomatis.',
        per_option: {
          a: 'Salah. Ridge menggunakan penalti kuadrat L2 yang mengecilkan koefisien mendekati nol tetapi jarang menjadikannya tepat nol.',
          b: 'Benar. Lasso menggunakan penalti absolut L1 dan menghasilkan model jarang (sparse).',
          c: 'Salah. OLS tidak memiliki komponen penalti regularisasi.',
          d: 'Salah. SVM adalah algoritma pemisah hyperplane margin maksimal.',
          e: 'Salah. K-Means adalah algoritma clustering tanpa supervisi.',
        },
      },
      sources: [
        {
          title: 'The Elements of Statistical Learning (Hastie et al.)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // Topik 08: Manajemen Proyek TI & Tata Kelola (q-skb-08-014 .. 016)
  'skb-it-08-manajemen-proyek-ti': [
    {
      question_id: 'q-skb-08-014',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'scrum-artefak-peran',
      difficulty: 'mudah',
      stem: 'Dalam kerangka kerja Scrum (Agile), siapakah peran yang memiliki akuntabilitas tertinggi untuk memaksimalkan nilai produk hasil kerja tim pengembang dan mengelola Product Backlog secara tunggal?',
      options: [
        { option_id: 'a', text: 'Scrum Master' },
        { option_id: 'b', text: 'Product Owner' },
        { option_id: 'c', text: 'Developers / Tim Teknis' },
        { option_id: 'd', text: 'Project Sponsor' },
        { option_id: 'e', text: 'Quality Assurance Lead' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Product Owner bertanggung jawab memaksimalkan nilai bisnis produk dan menjadi pemilik tunggal yang memprioritaskan item pada Product Backlog.',
        per_option: {
          a: 'Salah. Scrum Master memfasilitasi proses Scrum dan menghilangkan hambatan (impediments).',
          b: 'Benar. Product Owner bertanggung jawab atas nilai produk dan prioritas backlog.',
          c: 'Salah. Tim pengembang bertanggung jawab atas pengerjaan teknis sprint backlog.',
          d: 'Salah. Sponsor adalah pemangku kepentingan eksternal pemberi dana.',
          e: 'Salah. Scrum tidak mengenal hierarki QA lead terpisah dalam tim Scrum.',
        },
      },
      sources: [
        { title: 'The Scrum Guide (Schwaber & Sutherland)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-08-015',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'jalur-kritis-cpm',
      difficulty: 'sedang',
      stem: 'Dalam manajemen proyek menggunakan metode Critical Path Method (CPM), apa konsekuensi langsung jika salah satu aktivitas yang berada pada jalur kritis (critical path) mengalami keterlambatan durasi pelaksanaan?',
      options: [
        {
          option_id: 'a',
          text: 'Total durasi penyelesaian proyek secara keseluruhan akan ikut mengalami keterlambatan secara langsung',
        },
        {
          option_id: 'b',
          text: 'Aktivitas tersebut dapat ditunda menggunakan nilai float (slack) positif tanpa mengubah jadwal akhir',
        },
        {
          option_id: 'c',
          text: 'Anggaran proyek otomatis bertambah dua kali lipat tanpa perlu persetujuan perubahan',
        },
        {
          option_id: 'd',
          text: 'Seluruh aktivitas lain yang tidak di jalur kritis otomatis dibatalkan',
        },
        { option_id: 'e', text: 'Tidak ada pengaruh apa pun terhadap tanggal serah terima proyek' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Jalur kritis adalah rangkaian aktivitas terpanjang dengan total float bernilai nol (zero slack). Keterlambatan apa pun pada aktivitas jalur kritis akan menunda tanggal penyelesaian akhir proyek.',
        per_option: {
          a: 'Benar. Karena float = 0, keterlambatan pada jalur kritis langsung menggeser jadwal akhir proyek.',
          b: 'Salah. Aktivitas jalur kritis memiliki zero float, tidak memiliki float positif.',
          c: 'Salah. Perubahan biaya memerlukan prosedur change request.',
          d: 'Salah. Aktivitas non-kritis tetap berjalan sesuai rencana.',
          e: 'Salah. Tanggal serah terima pasti terdampak mundur.',
        },
      },
      sources: [{ title: 'PMBOK Guide 7th Edition (PMI)', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-08-016',
      topic_id: 'skb-it-08-manajemen-proyek-ti',
      subtopic: 'tata-kelola-cobit-itil',
      difficulty: 'sulit',
      stem: 'Berdasarkan kerangka kerja tata kelola TI COBIT 2019, domain Governance utama yang menjadi ranah dewan pengarah (governing body) untuk mengevaluasi opsi strategis, mengarahkan pimpinan, dan memantau kinerja adalah...',
      options: [
        { option_id: 'a', text: 'EDM (Evaluate, Direct and Monitor)' },
        { option_id: 'b', text: 'APO (Align, Plan and Organize)' },
        { option_id: 'c', text: 'BAI (Build, Acquire and Implement)' },
        { option_id: 'd', text: 'DSS (Deliver, Service and Support)' },
        { option_id: 'e', text: 'MEA (Monitor, Evaluate and Assess)' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'COBIT 2019 membedakan Tata Kelola (Governance) yang memuat domain EDM (Evaluate, Direct, Monitor) dengan Manajemen yang terdiri dari APO, BAI, DSS, dan MEA.',
        per_option: {
          a: 'Benar. EDM adalah satu-satunya domain Governance murni dalam COBIT 2019.',
          b: 'Salah. APO adalah domain manajemen perancangan strategi.',
          c: 'Salah. BAI adalah domain manajemen pembangunan solusi.',
          d: 'Salah. DSS adalah domain manajemen operasional layanan.',
          e: 'Salah. MEA adalah domain manajemen pemantauan internal operasional.',
        },
      },
      sources: [
        {
          title: 'COBIT 2019 Framework: Governance and Management Objectives (ISACA)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // Topik 09: SPBE & Kebijakan Digital Nasional (q-skb-09-014 .. 016)
  'skb-it-09-spbe': [
    {
      question_id: 'q-skb-09-014',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'arsitektur-spbe',
      difficulty: 'sedang',
      stem: 'Sesuai dengan Peraturan Presiden No. 95 Tahun 2018 tentang SPBE, Arsitektur SPBE Nasional disusun ke dalam berapa domain utama tata kelola dan keterpaduan layanan digital pemerintah?',
      options: [
        { option_id: 'a', text: '3 domain (Infrastruktur, Aplikasi, Data)' },
        {
          option_id: 'b',
          text: '6 domain (Proses Bisnis, Data dan Informasi, Layanan SPBE, Aplikasi SPBE, Infrastruktur SPBE, dan Keamanan SPBE)',
        },
        {
          option_id: 'c',
          text: '8 domain (Kepemimpinan, Regulasi, Anggaran, Pegawai, Hardware, Software, Jaringan, Evaluasi)',
        },
        { option_id: 'd', text: '4 domain (Front-Office, Back-Office, Middleware, Database)' },
        {
          option_id: 'e',
          text: '5 domain (Perencanaan, Pengadaan, Penerapan, Audit, Pengakhiran)',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Perpres 95/2018 menetapkan 6 domain Arsitektur SPBE: 1) Domain Proses Bisnis, 2) Domain Data dan Informasi, 3) Domain Layanan SPBE, 4) Domain Aplikasi SPBE, 5) Domain Infrastruktur SPBE, dan 6) Domain Keamanan SPBE.',
        per_option: {
          a: 'Salah. Terlalu sempit dan mengabaikan proses bisnis, layanan, serta keamanan.',
          b: 'Benar. Enam domain Arsitektur SPBE sesuai Pasal 10 Perpres 95/2018.',
          c: 'Salah. Delapan domain bukan klasifikasi resmi Arsitektur SPBE.',
          d: 'Salah. Ini pembagian teknis fungsional aplikasi biasa.',
          e: 'Salah. Ini tahapan siklus proyek, bukan domain arsitektur.',
        },
      },
      sources: [
        { title: 'Perpres No. 95 Tahun 2018 tentang SPBE', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-09-015',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'pusat-data-nasional',
      difficulty: 'mudah',
      stem: 'Fasilitas komputasi dan penyimpanan terpadu yang disediakan oleh Pemerintah Pusat untuk digunakan bersama oleh seluruh instansi pusat dan pemerintah daerah dalam rangka efisiensi belanja TIK dinamakan...',
      options: [
        { option_id: 'a', text: 'Pusat Data Nasional (PDN)' },
        { option_id: 'b', text: 'Sistem Informasi Eksekutif (SIE)' },
        { option_id: 'c', text: 'Portal Single Identity Number' },
        { option_id: 'd', text: 'Jaringan Dokumentasi Hukum Terbuka' },
        { option_id: 'e', text: 'Server Mandiri Organisasi Perangkat Daerah' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Pusat Data Nasional (PDN) adalah infrastruktur SPBE yang digunakan untuk penempatan sistem elektronik dan data bersama instansi pusat dan daerah.',
        per_option: {
          a: 'Benar. Pusat Data Nasional adalah infrastruktur bersama sesuai amanat Perpres 95/2018 dan Perpres 132/2022.',
          b: 'Salah. SIE adalah jenis aplikasi analitik pimpinan.',
          c: 'Salah. SIN adalah konsep nomor pengenal identitas penduduk.',
          d: 'Salah. JDIHN adalah jaringan pustaka dokumentasi produk hukum.',
          e: 'Salah. Pembangunan server mandiri justru dibatasi demi efisiensi dan interoperabilitas terpusat.',
        },
      },
      sources: [
        {
          title: 'Perpres No. 132 Tahun 2022 tentang Arsitektur SPBE Nasional',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-09-016',
      topic_id: 'skb-it-09-spbe',
      subtopic: 'evaluasi-spbe-menpanrb',
      difficulty: 'sulit',
      stem: 'Tingkat kematangan (maturity level) pelaksanaan SPBE dinilai dalam rentang indeks 1 sampai 5. Predikat indeks "Sangat Baik" diberikan kepada instansi yang meraih indeks nilai SPBE sebesar...',
      options: [
        { option_id: 'a', text: '1,80 s.d. 2,59' },
        { option_id: 'b', text: '2,60 s.d. 3,49' },
        { option_id: 'c', text: '3,50 s.d. 4,19' },
        { option_id: 'd', text: '4,20 s.d. 5,00' },
        { option_id: 'e', text: 'Kurang dari 1,80' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Predikat indeks evaluasi SPBE KemenPANRB: Kurang (< 1,80), Cukup (1,80 - 2,59), Baik (2,60 - 3,49), Sangat Baik (3,50 - 4,19), dan Memuaskan (4,20 - 5,00).',
        per_option: {
          a: 'Salah. Predikat untuk rentang 1,80 - 2,59 adalah "Cukup".',
          b: 'Salah. Predikat untuk rentang 2,60 - 3,49 adalah "Baik".',
          c: 'Benar. Rentang indeks 3,50 s.d. 4,19 berpredikat "Sangat Baik".',
          d: 'Salah. Rentang 4,20 s.d. 5,00 berpredikat "Memuaskan".',
          e: 'Salah. Nilai < 1,80 berpredikat "Kurang".',
        },
      },
      sources: [
        {
          title: 'PermenPANRB No. 59 Tahun 2020 tentang Pedoman Evaluasi SPBE',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // Topik 10: Satu Data Indonesia & Interoperabilitas (q-skb-10-014 .. 016)
  'skb-it-10-satu-data-indonesia': [
    {
      question_id: 'q-skb-10-014',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'prinsip-satu-data',
      difficulty: 'mudah',
      stem: 'Berdasarkan Peraturan Presiden No. 39 Tahun 2019 tentang Satu Data Indonesia, manakah yang BUKAN merupakan salah satu dari 4 (empat) Prinsip Satu Data Indonesia?',
      options: [
        { option_id: 'a', text: 'Data yang dihasilkan harus memenuhi Standar Data' },
        { option_id: 'b', text: 'Data yang dihasilkan harus memiliki Metadata' },
        {
          option_id: 'c',
          text: 'Data yang dihasilkan harus memenuhi kaidah Interoperabilitas Data',
        },
        {
          option_id: 'd',
          text: 'Data yang dihasilkan harus menggunakan Kode Referensi dan/atau Data Induk',
        },
        {
          option_id: 'e',
          text: 'Data yang dihasilkan harus dimonitisasi untuk menghasilkan Penerimaan Negara Bukan Pajak (PNBP)',
        },
      ],
      answer_key: 'e',
      explanation: {
        summary:
          'Empat prinsip Satu Data Indonesia (Pasal 5 Perpres 39/2019) adalah: 1) Standar Data, 2) Metadata, 3) Interoperabilitas Data, dan 4) Kode Referensi dan/atau Data Induk.',
        per_option: {
          a: 'Salah. Standar data adalah prinsip sah SDI.',
          b: 'Salah. Metadata adalah prinsip sah SDI.',
          c: 'Salah. Interoperabilitas adalah prinsip sah SDI.',
          d: 'Salah. Kode referensi/data induk adalah prinsip sah SDI.',
          e: 'Benar. SDI ditujukan untuk keterpaduan perencanaan pembangunan negara, bukan monetisasi komersial PNBP.',
        },
      },
      sources: [
        {
          title: 'Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-10-015',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'peran-kelembagaan-sdi',
      difficulty: 'sedang',
      stem: 'Dalam tata kelola kelembagaan Satu Data Indonesia, instansi pemerintah yang menghasilkan data berdasarkan kewenangan sesuai dengan ketentuan peraturan perundang-undangan disebut sebagai...',
      options: [
        { option_id: 'a', text: 'Walidata' },
        { option_id: 'b', text: 'Produsen Data' },
        { option_id: 'c', text: 'Pembina Data' },
        { option_id: 'd', text: 'Sekretariat Forum Data' },
        { option_id: 'e', text: 'Konsumen Data Publik' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Produsen Data adalah unit kerja/instansi yang menghasilkan data. Walidata bertugas mengumpulkan, memeriksa kepatuhan standar, dan mengelola data yang dihasilkan oleh Produsen Data.',
        per_option: {
          a: 'Salah. Walidata memeriksa dan mengelola data dari produsen (misal Diskominfo di daerah).',
          b: 'Benar. Produsen Data adalah instansi pembuat/penghasil data.',
          c: 'Salah. Pembina data membina standar data (BPS untuk statistik, BIG untuk spasial).',
          d: 'Salah. Sekretariat forum mengoordinasikan administrasi forum komunikasi.',
          e: 'Salah. Konsumen data publik adalah pengguna data hilir.',
        },
      },
      sources: [
        {
          title: 'Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-10-016',
      topic_id: 'skb-it-10-satu-data-indonesia',
      subtopic: 'interoperabilitas-data',
      difficulty: 'sulit',
      stem: 'Untuk memenuhi prinsip Interoperabilitas Data dalam SPBE dan Satu Data Indonesia, pertukaran data antar-layanan elektronik pemerintah diwajibkan menggunakan standar antarmuka...',
      options: [
        {
          option_id: 'a',
          text: 'File dokumen terenkripsi biner proprietary yang dibuka manual oleh operator',
        },
        {
          option_id: 'b',
          text: 'Application Programming Interface (API) terbuka dengan format data standar yang dapat dibaca mesin (machine-readable) seperti JSON atau XML',
        },
        {
          option_id: 'c',
          text: 'Pencetakan berkas fisik kertas yang dipindai (scan) menjadi PDF gambar statis',
        },
        { option_id: 'd', text: 'Pengiriman hard disk eksternal fisik melalui kurir resmi dinas' },
        { option_id: 'e', text: 'Penyalinan tabel manual antar monitor operator loket' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Interoperabilitas mensyaratkan data dapat dibagi pakaikan secara otomatis antar sistem melalui API dengan format standar terbaca mesin (machine-readable data exchange).',
        per_option: {
          a: 'Salah. Format tertutup/proprietary menghambat keterpaduan sistem.',
          b: 'Benar. API terbuka dengan format JSON/XML machine-readable adalah standar interoperabilitas SPBE.',
          c: 'Salah. Dokumen pindaian statis tidak terbaca mesin oleh sistem elektronik lain.',
          d: 'Salah. Pengiriman fisik bukan interoperabilitas elektronik real-time.',
          e: 'Salah. Entry manual melanggar otomasi pertukaran data sistemik.',
        },
      },
      sources: [
        {
          title: 'Perpres No. 95 Tahun 2018 & Perpres No. 39 Tahun 2019',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // Topik 11: Regulasi IT, UU ITE, & UU PDP (q-skb-11-014 .. 016)
  'skb-it-11-uu-ite-pdp': [
    {
      question_id: 'q-skb-11-014',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'dasar-pemrosesan-data-pribadi',
      difficulty: 'sedang',
      stem: 'Berdasarkan Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), dasar pemrosesan data pribadi yang paling lazim digunakan dalam penyelenggaraan pelayanan publik oleh instansi pemerintah adalah...',
      options: [
        { option_id: 'a', text: 'Persetujuan komersial yang dibeli dari pihak ketiga' },
        {
          option_id: 'b',
          text: 'Pemenuhan kewajiban hukum dari Pengendali Data Pribadi sesuai dengan ketentuan peraturan perundang-undangan',
        },
        {
          option_id: 'c',
          text: 'Kepentingan pribadi pimpinan instansi tanpa dasar peraturan formal',
        },
        { option_id: 'd', text: 'Pemuatan otomatis di media sosial untuk transparansi mutlak' },
        { option_id: 'e', text: 'Asas praduga bersalah dalam penyelidikan administratif' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pasal 20 UU PDP menyatakan pemrosesan data pribadi didasarkan pada: persetujuan yang sah, pemenuhan kewajiban perjanjian, pemenuhan kewajiban hukum pengendali data, pelindungan kepentingan vital, atau pelaksanaan tugas kewenangan berdasarkan UU.',
        per_option: {
          a: 'Salah. Jual beli persetujuan pihak ketiga dilarang keras.',
          b: 'Benar. Instansi pemerintah memproses data warga atas dasar pemenuhan kewajiban hukum dan wewenang undang-undang.',
          c: 'Salah. Pemrosesan tanpa dasar hukum sah adalah pelanggaran pidana privasi.',
          d: 'Salah. Mempublikasikan data pribadi warga ke medsos melanggar asas kerahasiaan PDP.',
          e: 'Salah. Bukan dasar hukum pemrosesan data.',
        },
      },
      sources: [
        {
          title: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-11-015',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'hak-subjek-data-pribadi',
      difficulty: 'mudah',
      stem: 'Manakah di bawah ini yang merupakan hak konstitusional Subjek Data Pribadi sebagaimana diatur secara tegas dalam Bab IV UU Pelindungan Data Pribadi (UU PDP)?',
      options: [
        {
          option_id: 'a',
          text: 'Hak untuk meminta ganti rugi materiil tanpa batas atas setiap jenis kueri data',
        },
        {
          option_id: 'b',
          text: 'Hak untuk mendapatkan informasi mengenai kejelasan identitas pengendali, dasar kepentingan hukum, dan tujuan permintaan data pribadi',
        },
        {
          option_id: 'c',
          text: 'Hak untuk menghapus data rekam jejak vonis pidana di database pengadilan secara sepihak',
        },
        {
          option_id: 'd',
          text: 'Hak untuk mematikan jaringan telekomunikasi nasional jika datanya dicatat dinas kependudukan',
        },
        {
          option_id: 'e',
          text: 'Hak untuk menjual data pribadi rekan kerja kepada biro riset asing',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pasal 5 UU PDP menjamin hak subjek data untuk mendapatkan informasi mengenai tujuan pemrosesan, akuntabilitas pengendali data, dan kejelasan dasar hukum.',
        per_option: {
          a: 'Salah. Ganti rugi diatur sesuai mekanisme gugatan hukum yang proporsional.',
          b: 'Benar. Hak mendapatkan transparansi informasi pemrosesan dijamin dalam Pasal 5 UU PDP.',
          c: 'Salah. Hak penghapusan dikecualikan untuk kepentingan penegakan hukum dan arsip negara.',
          d: 'Salah. Bukan hak subjek data.',
          e: 'Salah. Menjual data orang lain adalah tindak pidana PDP.',
        },
      },
      sources: [
        {
          title: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-11-016',
      topic_id: 'skb-it-11-uu-ite-pdp',
      subtopic: 'cybercrime-uu-ite',
      difficulty: 'sulit',
      stem: 'Tindakan dengan sengaja dan tanpa hak melakukan intersepsi atau penyadapan atas transmisi informasi elektronik atau dokumen elektronik dalam suatu sistem elektronik publik melanggar ketentuan UU ITE...',
      options: [
        { option_id: 'a', text: 'Pasal 27 ayat (3)' },
        { option_id: 'b', text: 'Pasal 30 ayat (1)' },
        { option_id: 'c', text: 'Pasal 31 ayat (1)' },
        { option_id: 'd', text: 'Pasal 33' },
        { option_id: 'e', text: 'Pasal 35' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Pasal 31 UU ITE mengatur larangan intersepsi/penyadapan tanpa hak terhadap informasi atau dokumen elektronik. Pasal 30 mengatur illegal access, Pasal 33 perusakan sistem, dan Pasal 35 manipulasi data.',
        per_option: {
          a: 'Salah. Pasal 27 mengatur muatan penghinaan/pencemaran nama baik dan kesusilaan.',
          b: 'Salah. Pasal 30 mengatur akses ilegal (illegal access) ke komputer orang lain.',
          c: 'Benar. Pasal 31 ayat (1) mengatur larangan intersepsi atau penyadapan tanpa hak.',
          d: 'Salah. Pasal 33 mengatur tindakan perusakan atau gangguan kinerja sistem (DDoS/defacement).',
          e: 'Salah. Pasal 35 mengatur pemalsuan/manipulasi dokumen elektronik agar dianggap otentik.',
        },
      },
      sources: [
        {
          title: 'UU No. 1 Tahun 2024 tentang Perubahan Kedua UU ITE',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // Topik 12: Tata Kelola, Wawancara Teknis, Portofolio & Praktik Kerja IT (q-skb-12-014 .. 016)
  'skb-it-12-tata-kelola-wawancara-praktik': [
    {
      question_id: 'q-skb-12-014',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'wawancara-star-method',
      difficulty: 'mudah',
      stem: 'Dalam wawancara kompetensi teknis ASN, metode STAR sering digunakan untuk menstrukturkan jawaban kandidat atas pertanyaan berbasis perilaku masa lalu (behavioral questions). Apa kepanjangan dari akronim STAR?',
      options: [
        { option_id: 'a', text: 'Situation, Task, Action, Result' },
        { option_id: 'b', text: 'Strategy, Target, Assessment, Review' },
        { option_id: 'c', text: 'Standard, Technology, Architecture, Reliability' },
        { option_id: 'd', text: 'System, Timing, Approval, Release' },
        { option_id: 'e', text: 'Scrum, Testing, Automation, Regression' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Metode STAR adalah teknik wawancara terstruktur yang terdiri dari Situation (konteks masalah), Task (tanggung jawab kandidat), Action (langkah nyata yang diambil), dan Result (hasil terukur yang dicapai).',
        per_option: {
          a: 'Benar. STAR = Situation, Task, Action, Result.',
          b: 'Salah. Bukan kepanjangan dari metode behavioral STAR.',
          c: 'Salah. Ini terminologi teknis acak.',
          d: 'Salah. Ini istilah deployment rilis software.',
          e: 'Salah. Ini istilah pengujian perangkat lunak.',
        },
      },
      sources: [
        {
          title: 'Behavioral Interviewing Guidelines (OPM / BKN)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-12-015',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'portofolio-kode-git',
      difficulty: 'sedang',
      stem: 'Ketika mempresentasikan proyek sistem informasi pada uji portofolio praktik kerja, praktik terbaik manakah yang menunjukkan profesionalisme dan pemahaman tata kelola rekayasa perangkat lunak modern?',
      options: [
        {
          option_id: 'a',
          text: 'Hanya menunjukkan antarmuka visual tanpa dapat menjelaskan arsitektur database, diagram alur, dan riwayat commit version control',
        },
        {
          option_id: 'b',
          text: 'Menyertakan dokumentasi arsitektur sistem, skema database, instruksi instalasi (README), unit test otomatis, serta penjelasan keputusan teknologi yang diambil',
        },
        {
          option_id: 'c',
          text: 'Menolak memperlihatkan source code karena mengklaim seluruh baris kode adalah hak cipta mutlak pribadi yang rahasia',
        },
        {
          option_id: 'd',
          text: 'Menjelaskan bahwa aplikasi dibuat tanpa pengujian bug karena keterbatasan waktu pembuatan',
        },
        {
          option_id: 'e',
          text: 'Menyalin kode utuh dari internet tanpa mencantumkan referensi dan atribusi lisensi terbuka',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Portofolio IT yang unggul mencakup penjelasan end-to-end: arsitektur, basis data, dokumentasi penggelaran, testing, dan pertimbangan trade-off teknis.',
        per_option: {
          a: 'Salah. Portofolio tanpa pemahaman arsitektur dinilai dangkal oleh asesor teknis.',
          b: 'Benar. Dokumentasi arsitektur, testing, dan transparansi keputusan teknis adalah standar profesionalisme.',
          c: 'Salah. Wawancara portofolio memerlukan verifikasi orisinalitas kode.',
          d: 'Salah. Mengabaikan pengujian menunjukkan kelemahan disiplin rekayasa.',
          e: 'Salah. Plagiarisme kode melanggar etika dan integritas seleksi ASN.',
        },
      },
      sources: [
        { title: 'Pedoman Penilaian Uji Praktik Kerja BKN', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-12-016',
      topic_id: 'skb-it-12-tata-kelola-wawancara-praktik',
      subtopic: 'etika-profesi-it-asn',
      difficulty: 'sulit',
      stem: 'Seorang Pranata Komputer menemukan celah kerentanan keamanan kritis pada aplikasi sistem penggajian instansi saat melakukan uji penetrasi mandiri. Berdasarkan kode etik ASN BerAKHLAK dan standar tata kelola TI, tindakan yang paling tepat adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Mempublikasikan celah tersebut di media sosial pribadi agar pimpinan instansi cepat merespons',
        },
        {
          option_id: 'b',
          text: 'Mengeksploitasi celah tersebut untuk mengubah data gaji pribadi sebagai bukti kelayakan temuan',
        },
        {
          option_id: 'c',
          text: 'Menyusun laporan teknis kerentanan (vulnerability report) secara rahasia dan komprehensif lengkap dengan bukti konsep dan rekomendasi perbaikan, lalu menyerahkannya langsung kepada ketua tim keamanan informasi instansi',
        },
        {
          option_id: 'd',
          text: 'Mengabaikan temuan tersebut karena tugas pengujian aplikasi penggajian bukan merupakan tupoksi divisi kerjanya',
        },
        {
          option_id: 'e',
          text: 'Menjual informasi celah tersebut kepada pihak ketiga untuk memperoleh kompensasi bug bounty komersial',
        },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Etika responsible disclosure mewajibkan pelaporan celah keamanan secara internal, rahasia, dan bertanggung jawab disertai analisis mitigasi tanpa mengeksploitasi data dinas.',
        per_option: {
          a: 'Salah. Menyingkap celah ke publik sebelum ada perbaikan membahayakan keamanan data negara (zero-day risk).',
          b: 'Salah. Mengubah data dinas tanpa izin merupakan tindak pidana kejahatan siber.',
          c: 'Benar. Menyusun laporan kerentanan resmi dan mitigasi perbaikan kepada penanggung jawab keamanan adalah sikap ASN profesional dan akuntabel.',
          d: 'Salah. Mengabaikan bahaya fatal melanggar nilai Loyal dan Kolaboratif.',
          e: 'Salah. Menjual kerentanan data dinas adalah pelanggaran sumpah jabatan dan kejahatan siber.',
        },
      },
      sources: [
        {
          title: 'Kode Etik Jabatan Fungsional Pranata Komputer (BPS & BKN)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],
};
