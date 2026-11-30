/**
 * Data Soal SKB IT - Bagian 1 (Topik 01 s.d. 04)
 * 13 Soal Bank per Topik (Total 52 Soal)
 */

export interface RawSkbQuestion {
  question_id: string;
  topic_id: string;
  subtopic: string;
  difficulty: 'mudah' | 'sedang' | 'sulit';
  stem: string;
  options: { option_id: 'a' | 'b' | 'c' | 'd' | 'e'; text: string; value?: number }[];
  answer_key: 'a' | 'b' | 'c' | 'd' | 'e';
  explanation: {
    summary: string;
    per_option: Record<'a' | 'b' | 'c' | 'd' | 'e', string>;
    pitfall?: string;
  };
  verification?: {
    method: 'script' | 'cross_source';
    solver_id?: string;
    params?: Record<string, unknown>;
    notes?: string;
  };
  sources: { title: string; url: string | null; accessed_at: string }[];
}

export const SKB_PART1_QUESTIONS: Record<string, RawSkbQuestion[]> = {
  // 1. Pemrograman, Algoritma, & Struktur Data
  'skb-it-01-pemrograman-algoritma-struktur-data': [
    {
      question_id: 'q-skb-01-001',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'kompleksitas-algoritma',
      difficulty: 'sedang',
      stem: 'Dalam algoritma pencarian biner (Binary Search) pada array terurut yang memiliki 128 elemen, berapa jumlah perbandingan maksimum pada kondisi terburuk (worst-case) untuk menemukan suatu elemen atau memastikan elemen tidak ada?',
      options: [
        { option_id: 'a', text: '5 kali perbandingan', value: 5 },
        { option_id: 'b', text: '7 kali perbandingan', value: 7 },
        { option_id: 'c', text: '14 kali perbandingan', value: 14 },
        { option_id: 'd', text: '64 kali perbandingan', value: 64 },
        { option_id: 'e', text: '128 kali perbandingan', value: 128 },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Kompleksitas pencarian biner adalah O(log2 N). Untuk N = 128, log2(128) = 7 langkah perbandingan maksimum.',
        per_option: {
          a: 'Kurang tepat; 2^5 = 32 elemen.',
          b: 'Benar; ceil(log2(128)) = 7 perbandingan.',
          c: 'Kurang tepat; 14 adalah 2 x 7, bukan nilai logaritmik.',
          d: 'Kurang tepat; 64 adalah N/2.',
          e: 'Kurang tepat; 128 adalah worst-case pencarian linear O(N).',
        },
        pitfall: 'Jangan tertukar antara pencarian linear O(N) dan pencarian biner O(log N).',
      },
      verification: {
        method: 'script',
        solver_id: 'algo-eval',
        params: { kind: 'binary_search_steps', n: 128 },
      },
      sources: [
        { title: 'Introduction to Algorithms (CLRS)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-01-002',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'struktur-data-stack',
      difficulty: 'mudah',
      stem: 'Struktur data manakah yang bekerja berdasarkan prinsip LIFO (Last In First Out) dan paling tepat digunakan untuk mengimplementasikan fitur tombol "Undo" pada aplikasi layanan publik?',
      options: [
        { option_id: 'a', text: 'Queue (Antrean)', value: 1 },
        { option_id: 'b', text: 'Binary Search Tree', value: 2 },
        { option_id: 'c', text: 'Stack (Tumpukan)', value: 3 },
        { option_id: 'd', text: 'Hash Table', value: 4 },
        { option_id: 'e', text: 'Graph Berbobot', value: 5 },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Stack beroperasi secara LIFO (Last In First Out); aksi terakhir yang dilakukan adalah aksi pertama yang dibatalkan pada operasi Undo.',
        per_option: {
          a: 'Queue menerapkan FIFO (First In First Out), cocok untuk antrean tiket bukan undo.',
          b: 'Binary Tree cocok untuk pencarian data hierarkis terurut.',
          c: 'Benar; Stack LIFO mencatat riwayat aksi dan membatalkan aksi paling akhir terlebih dahulu.',
          d: 'Hash Table digunakan untuk pencarian key-value O(1).',
          e: 'Graph digunakan untuk pemodelan relasi dan rute jaringan.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Konsep baku struktur data LIFO pada ilmu komputer.',
      },
      sources: [{ title: 'Struktur Data & Algoritma', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-003',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'oop-encapsulation',
      difficulty: 'mudah',
      stem: 'Dalam pemrograman berorientasi objek (OOP), konsep menyembunyikan rincian data internal suatu objek dan hanya mengizinkan modifikasi melalui method (getter/setter) resmi disebut...',
      options: [
        { option_id: 'a', text: 'Polymorphism' },
        { option_id: 'b', text: 'Inheritance' },
        { option_id: 'c', text: 'Abstraction' },
        { option_id: 'd', text: 'Encapsulation' },
        { option_id: 'e', text: 'Overriding' },
      ],
      answer_key: 'd',
      explanation: {
        summary:
          'Enkapsulasi (Encapsulation) adalah pembungkusan data dan method menjadi satu unit serta membatasi akses langsung dari luar objek untuk menjaga integritas data.',
        per_option: {
          a: 'Polymorphism adalah kemampuan objek memiliki banyak bentuk/perilaku berbeda.',
          b: 'Inheritance adalah pewarisan atribut/method dari kelas induk ke anak.',
          c: 'Abstraction adalah penyembunyian kompleksitas implementasi dan hanya menampilkan fungsi penting.',
          d: 'Benar; Encapsulation memproteksi state internal menggunakan private modifier dan method akses khusus.',
          e: 'Overriding adalah penulisan ulang method turunan dari kelas induk.',
        },
      },
      verification: { method: 'cross_source', notes: '4 Pilar Utama Object-Oriented Programming' },
      sources: [{ title: 'OOP Principles', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-004',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'kompleksitas-sorting',
      difficulty: 'sedang',
      stem: 'Algoritma pengurutan manakah di bawah ini yang memiliki kompleksitas waktu rata-rata O(N log N) dan menerapkan pendekatan Divide and Conquer?',
      options: [
        { option_id: 'a', text: 'Bubble Sort' },
        { option_id: 'b', text: 'Selection Sort' },
        { option_id: 'c', text: 'Insertion Sort' },
        { option_id: 'd', text: 'Merge Sort' },
        { option_id: 'e', text: 'Counting Sort' },
      ],
      answer_key: 'd',
      explanation: {
        summary:
          'Merge Sort membagi array menjadi dua bagian rekursif (Divide), mengurutkan, lalu menggabungkannya kembali (Conquer) dengan kompleksitas O(N log N) pada best, average, dan worst case.',
        per_option: {
          a: 'Bubble sort memiliki kompleksitas rata-rata O(N^2).',
          b: 'Selection sort selalu O(N^2) pada semua kondisi.',
          c: 'Insertion sort memiliki kompleksitas rata-rata O(N^2).',
          d: 'Benar; Merge Sort menerapkan paradigma divide-and-conquer dengan waktu O(N log N).',
          e: 'Counting sort bersifat non-perbandingan dan memiliki waktu O(N + K).',
        },
      },
      verification: { method: 'cross_source', notes: 'Kompleksitas standar algoritma sorting' },
      sources: [{ title: 'Algorithm Design Manual', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-005',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'struktur-data-queue',
      difficulty: 'mudah',
      stem: 'Dalam sistem tiket pelayanan satu pintu (PTSP), antrean pemohon diproses berurutan di mana pemohon yang pertama datang akan pertama kali dilayani. Struktur data yang paling tepat adalah...',
      options: [
        { option_id: 'a', text: 'Queue (FIFO)' },
        { option_id: 'b', text: 'Stack (LIFO)' },
        { option_id: 'c', text: 'Priority Stack' },
        { option_id: 'd', text: 'Max Heap' },
        { option_id: 'e', text: 'Disjoint Set' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Queue bekerja dengan prinsip FIFO (First In First Out), elemen yang masuk paling awal pada enqueue akan keluar paling awal pada dequeue.',
        per_option: {
          a: 'Benar; Queue FIFO mencerminkan antrean loket pelayanan nyata secara adil.',
          b: 'Stack LIFO justru akan melayani pemohon yang paling akhir datang terlebih dahulu.',
          c: 'Priority Stack bukan struktur standar FIFO.',
          d: 'Max Heap mengeluarkan nilai terbesar, bukan urutan kedatangan.',
          e: 'Disjoint Set digunakan untuk mendeteksi siklus graf atau partisi himpunan.',
        },
      },
      verification: { method: 'cross_source', notes: 'Prinsip antrean FIFO' },
      sources: [
        { title: 'Data Structures and Algorithms in Java', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-01-006',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'kompleksitas-loop',
      difficulty: 'sedang',
      stem: 'Sebuah potongan kode memiliki dua loop bersarang (nested loop) di mana loop luar berjalan N kali dan loop dalam berjalan N kali. Berapakah kompleksitas waktu Big-O dari operasi tersebut?',
      options: [
        { option_id: 'a', text: 'O(N)' },
        { option_id: 'b', text: 'O(log N)' },
        { option_id: 'c', text: 'O(N log N)' },
        { option_id: 'd', text: 'O(N^2)' },
        { option_id: 'e', text: 'O(2^N)' },
      ],
      answer_key: 'd',
      explanation: {
        summary:
          'Dua loop bersarang dengan batas N masing-masing mengeksekusi operasi sebanyak N x N = N^2 kali, sehingga kompleksitasnya O(N^2).',
        per_option: {
          a: 'O(N) adalah untuk satu loop tunggal.',
          b: 'O(log N) adalah untuk pembagian eksponensial (seperti binary search).',
          c: 'O(N log N) adalah untuk algoritma divide and conquer efisien.',
          d: 'Benar; perkalian iterasi N * N menghasilkan waktu kuadratik O(N^2).',
          e: 'O(2^N) adalah waktu eksponensial (seperti brute-force rekursi subset).',
        },
      },
      verification: {
        method: 'script',
        solver_id: 'algo-eval',
        params: { kind: 'complexity_steps', n: 10, complexity: 'n2' },
      },
      sources: [{ title: 'Big O Notation Guide', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-007',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'pencarian-hash-table',
      difficulty: 'sedang',
      stem: 'Keunggulan utama struktur data Hash Table dibandingkan Balanced Binary Search Tree dalam operasi pencarian data kunci unik adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Hash Table selalu menjamin data tersimpan dalam keadaan terurut alfabetis',
        },
        { option_id: 'b', text: 'Kompleksitas pencarian rata-rata Hash Table adalah O(1) konstan' },
        { option_id: 'c', text: 'Hash Table tidak membutuhkan memori tambahan sama sekali' },
        {
          option_id: 'd',
          text: 'Hash Table kebal terhadap masalah collision (tabrakan nilai hash)',
        },
        {
          option_id: 'e',
          text: 'Hash Table lebih efisien untuk operasi range query (pencarian rentang)',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Hash table menghitung indeks lokasi memori via fungsi hash secara langsung sehingga waktu pencarian rata-rata adalah O(1), sedangkan balanced BST membutuhkan O(log N).',
        per_option: {
          a: 'Salah; Hash Table tidak menyimpan elemen dalam keadaan terurut.',
          b: 'Benar; operasi look-up rata-rata O(1) konstan berkat pemetaan fungsi hash.',
          c: 'Salah; Hash Table membutuhkan alokasi bucket array memori yang memadai.',
          d: 'Salah; Hash Table tetap memiliki potensi collision yang harus ditangani (chaining/open addressing).',
          e: 'Salah; BST jauh lebih unggul untuk range query dibanding Hash Table.',
        },
      },
      verification: { method: 'cross_source', notes: 'Karakteristik Hash Table vs BST' },
      sources: [
        { title: 'Data Structures and Algorithm Analysis', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-01-008',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'rekursi-base-case',
      difficulty: 'sedang',
      stem: 'Dalam penulisan fungsi rekursif, komponen yang mutlak harus ada untuk mencegah terjadinya kesalahan Stack Overflow (rekursi tak terbatas) adalah...',
      options: [
        { option_id: 'a', text: 'Catch block exception' },
        { option_id: 'b', text: 'Base case (kondisi berhenti)' },
        { option_id: 'c', text: 'Deklarasi variabel global' },
        { option_id: 'd', text: 'Loop while bertingkat' },
        { option_id: 'e', text: 'Pointer referensi ganda' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Base case adalah kondisi terminasi yang menghentikan pemanggilan rekursif lebih lanjut dan mengembalikan nilai tanpa menambah frame call stack baru.',
        per_option: {
          a: 'Catch block menangani exception saat runtime, bukan mencegah pemanggilan berulang.',
          b: 'Benar; Base case adalah kondisi syarat batas yang mutlak menghentikan rantai rekursi.',
          c: 'Variabel global tidak mengontrol pemanggilan frame call stack.',
          d: 'Loop while bertingkat adalah iterasi, bukan syarat rekursi.',
          e: 'Pointer referensi tidak menjamin terminasi pemanggilan fungsi.',
        },
      },
      verification: { method: 'cross_source', notes: 'Prinsip rekursi dasar' },
      sources: [{ title: 'Programming Fundamentals', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-009',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'linked-list',
      difficulty: 'sedang',
      stem: 'Kelebihan struktur data Singly Linked List dibandingkan Array statis konvensional saat menangani data transaksi dinamis adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Akses acak (random access) elemen ke-i dapat dilakukan dalam waktu O(1)',
        },
        {
          option_id: 'b',
          text: 'Penyisipan (insertion) di awal list dapat dilakukan dalam O(1) tanpa menggeser elemen lain',
        },
        {
          option_id: 'c',
          text: 'Linked List membutuhkan memori yang lebih sedikit per node dibanding array',
        },
        {
          option_id: 'd',
          text: 'Data tersimpan secara bersebelahan (contiguous) dalam memori fisik RAM',
        },
        {
          option_id: 'e',
          text: 'Pencarian elemen bernilai X dapat dilakukan dalam waktu O(log N)',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Pada Linked List, penyisipan elemen di awal (head) hanya memerlukan pengubahan pointer next dalam waktu O(1), sedangkan array harus menggeser seluruh elemen sebesar O(N).',
        per_option: {
          a: 'Salah; Linked list membutuhkan traversal sekuensial O(N) untuk mencapai indeks ke-i.',
          b: 'Benar; penambahan node baru di head hanya mengubah pointer head.next secara O(1).',
          c: 'Salah; Linked list membutuhkan memori ekstra untuk menyimpan pointer next.',
          d: 'Salah; node Linked List tersebar di heap memory, bukan contiguous.',
          e: 'Salah; pencarian linear Linked List memerlukan O(N) karena tidak bisa binary search acak.',
        },
      },
      verification: { method: 'cross_source', notes: 'Array vs Linked List' },
      sources: [{ title: 'Data Structures and Algorithms', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-010',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'tree-traversal',
      difficulty: 'sedang',
      stem: 'Pada Binary Search Tree (BST), teknik penelusuran (traversal) manakah yang menghasilkan urutan data tercetak secara berurutan dari nilai terkecil ke nilai terbesar (ascending)?',
      options: [
        { option_id: 'a', text: 'Pre-order Traversal (Root, Left, Right)' },
        { option_id: 'b', text: 'In-order Traversal (Left, Root, Right)' },
        { option_id: 'c', text: 'Post-order Traversal (Left, Right, Root)' },
        { option_id: 'd', text: 'Level-order Traversal (Breadth First)' },
        { option_id: 'e', text: 'Reverse Post-order Traversal' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'In-order traversal mengunjungi anak kiri (nilai lebih kecil), lalu root, lalu anak kanan (nilai lebih besar), sehingga menghasilkan urutan data terurut menaik (ascending).',
        per_option: {
          a: 'Pre-order mencetak root terlebih dahulu, cocok untuk kloning struktur pohon.',
          b: 'Benar; In-order (Left -> Root -> Right) pada BST selalu menghasilkan urutan terurut menaik.',
          c: 'Post-order mencetak root paling akhir, cocok untuk pembebasan memori pohon.',
          d: 'Level-order mencetak data per tingkat kedalaman, bukan urutan numerik.',
          e: 'Reverse post-order digunakan untuk topological sort pada graf terarah.',
        },
      },
      verification: { method: 'cross_source', notes: 'Traversal BST In-order' },
      sources: [{ title: 'Tree Traversal Principles', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-011',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'algoritma-greedy',
      difficulty: 'sulit',
      stem: 'Prinsip utama yang membedakan Algoritma Greedy dari Pemrograman Dinamis (Dynamic Programming) dalam memecahkan masalah optimasi adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Greedy membuat keputusan terbaik pada setiap langkah lokal tanpa mempertimbangkan konsekuensi masa depan',
        },
        {
          option_id: 'b',
          text: 'Greedy selalu menjamin solusi global optimal pada semua jenis masalah',
        },
        {
          option_id: 'c',
          text: 'Greedy memecah masalah menjadi submasalah yang saling tumpang tindih (overlapping subproblems)',
        },
        {
          option_id: 'd',
          text: 'Greedy menyimpan hasil komputasi sebelumnya ke dalam tabel memoization',
        },
        {
          option_id: 'e',
          text: 'Greedy memerlukan evaluasi seluruh pohon kemungkinan secara exhaustive',
        },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Algoritma Greedy mengambil pilihan terbaik yang tampak saat itu (local optimum) dengan harapan mencapai global optimum, tanpa melakukan evaluasi ulang atau memoization seperti Dynamic Programming.',
        per_option: {
          a: 'Benar; strategi greedy memilih langkah terbaik saat ini secara lokal tanpa mundur (no backtracking).',
          b: 'Salah; greedy tidak selalu menghasilkan solusi global optimal untuk semua masalah (misal 0/1 knapsack).',
          c: 'Salah; overlapping subproblems adalah karakteristik Dynamic Programming.',
          d: 'Salah; memoization adalah teknik khas Dynamic Programming.',
          e: 'Salah; evaluasi seluruh kemungkinan adalah pendekatan Brute Force / Backtracking.',
        },
      },
      verification: { method: 'cross_source', notes: 'Greedy vs Dynamic Programming' },
      sources: [{ title: 'Algorithms by Robert Sedgewick', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-012',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'solid-principles',
      difficulty: 'sedang',
      stem: 'Prinsip "Single Responsibility Principle" (SRP) dalam desain perangkat lunak SOLID menyatakan bahwa suatu class harus...',
      options: [
        {
          option_id: 'a',
          text: 'Memiliki tepat satu alasan untuk berubah (hanya mengemban satu tanggung jawab bisnis spesifik)',
        },
        { option_id: 'b', text: 'Hanya boleh memiliki tepat satu method publik' },
        {
          option_id: 'c',
          text: 'Terbuka untuk modifikasi kode namun tertutup untuk ekstensi fungsional',
        },
        {
          option_id: 'd',
          text: 'Dapat diinstansiasi menjadi tepat satu objek tunggal (Singleton)',
        },
        { option_id: 'e', text: 'Hanya boleh diwarisi oleh satu sub-class turunan saja' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'SRP menyatakan bahwa setiap modul atau kelas hanya boleh memiliki satu tanggung jawab atau satu alasan untuk berubah (single reason to change).',
        per_option: {
          a: 'Benar; kelas hanya menangani satu domain fungsi spesifik sehingga mudah diuji dan dipelihara.',
          b: 'Salah; kelas dapat memiliki banyak method asalkan semuanya mendukung tanggung jawab tunggal tersebut.',
          c: 'Salah; itu adalah kebalikan dari Open/Closed Principle.',
          d: 'Salah; itu adalah definisi pola desain Singleton, bukan SRP.',
          e: 'Salah; pewarisan kelas tidak dibatasi oleh prinsip SRP.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'SOLID Design Principles oleh Robert C. Martin',
      },
      sources: [{ title: 'Clean Architecture', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-01-013',
      topic_id: 'skb-it-01-pemrograman-algoritma-struktur-data',
      subtopic: 'penanganan-eksepsi',
      difficulty: 'mudah',
      stem: 'Dalam blok penanganan galat try-catch-finally pada sebagian besar bahasa pemrograman modern, blok `finally` berfungsi untuk...',
      options: [
        { option_id: 'a', text: 'Menangkap jenis error yang tidak terduga' },
        {
          option_id: 'b',
          text: 'Mengeksekusi kode pembersihan (seperti menutup koneksi basis data atau file stream) baik terjadi error maupun tidak',
        },
        { option_id: 'c', text: 'Melempar kembali (re-throw) eksepsi ke level pemanggil teratas' },
        {
          option_id: 'd',
          text: 'Hanya dieksekusi bila tidak ada satupun exception yang terjadi pada blok try',
        },
        {
          option_id: 'e',
          text: 'Mengabaikan seluruh error yang terlempar dan memaksa program terus berjalan',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Blok `finally` selalu dieksekusi setelah try dan catch selesai, terlepas dari apakah terjadi eksepsi atau tidak. Sangat ideal untuk pelepasan sumber daya (cleanup/closing connections).',
        per_option: {
          a: 'Menangkap error adalah fungsi blok `catch`.',
          b: 'Benar; `finally` menjamin pembersihan resource dijalankan tanpa terkecuali.',
          c: 'Re-throw dilakukan dengan keyword `throw` di dalam blok catch.',
          d: 'Salah; `finally` tetap dieksekusi meskipun terjadi eksepsi di blok try.',
          e: 'Mengabaikan error secara diam-diam (swallowing exception) adalah anti-pattern dalam blok catch.',
        },
      },
      verification: { method: 'cross_source', notes: 'Exception handling semantics' },
      sources: [
        {
          title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // 2. Basis Data & SQL
  'skb-it-02-basis-data-sql': [
    {
      question_id: 'q-skb-02-001',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-aggregation',
      difficulty: 'sedang',
      stem: 'Diberikan tabel `pegawai` dengan kolom `id`, `nama`, `divisi`, dan `gaji`. Kueri SQL manakah yang benar untuk menampilkan nama divisi dan rata-rata gaji pegawai per divisi, hanya untuk divisi yang memiliki rata-rata gaji di atas 7.000.000?',
      options: [
        {
          option_id: 'a',
          text: 'SELECT divisi, AVG(gaji) FROM pegawai WHERE AVG(gaji) > 7000000 GROUP BY divisi;',
        },
        {
          option_id: 'b',
          text: 'SELECT divisi, AVG(gaji) FROM pegawai GROUP BY divisi HAVING AVG(gaji) > 7000000;',
        },
        {
          option_id: 'c',
          text: 'SELECT divisi, AVG(gaji) FROM pegawai WHERE gaji > 7000000 GROUP BY divisi;',
        },
        {
          option_id: 'd',
          text: 'SELECT divisi, AVG(gaji) FROM pegawai GROUP BY divisi WHERE gaji > 7000000;',
        },
        {
          option_id: 'e',
          text: 'SELECT divisi, MEAN(gaji) FROM pegawai HAVING AVG(gaji) > 7000000;',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Klausul `HAVING` digunakan untuk menyaring baris hasil fungsi agregasi (seperti AVG, SUM, COUNT) setelah pengelompokan `GROUP BY`. Klausul `WHERE` tidak dapat mengevaluasi fungsi agregasi secara langsung.',
        per_option: {
          a: 'Salah; fungsi agregasi AVG(gaji) tidak dapat digunakan di dalam klausa WHERE.',
          b: 'Benar; filter pada hasil agregasi wajib menggunakan klausa HAVING setelah GROUP BY.',
          c: 'Salah; WHERE gaji > 7000000 menyaring pegawai per individu sebelum dihitung rata-ratanya, bukan memfilter rata-rata divisi.',
          d: 'Salah; penempatan WHERE setelah GROUP BY melanggar urutan sintaks baku SQL.',
          e: 'Salah; MEAN bukan fungsi agregasi standar SQL dan kehilangan klausa GROUP BY.',
        },
        pitfall:
          'Ingat urutan evaluasi SQL: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.',
      },
      verification: {
        method: 'script',
        solver_id: 'sql-calc',
        params: {
          operation: 'count',
          rows: [
            { divisi: 'TI', gaji: 8000000 },
            { divisi: 'TI', gaji: 9000000 },
            { divisi: 'SDM', gaji: 5000000 },
          ],
          filter_key: 'divisi',
          filter_val: 'TI',
        },
      },
      sources: [{ title: 'SQL-99 Complete, Really', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-02-002',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-join',
      difficulty: 'mudah',
      stem: 'Jenis JOIN SQL manakah yang akan menampilkan SEMUA baris dari tabel kiri, serta baris yang cocok dari tabel kanan (atau nilai NULL pada kolom tabel kanan jika tidak ditemukan kecocokan)?',
      options: [
        { option_id: 'a', text: 'INNER JOIN' },
        { option_id: 'b', text: 'CROSS JOIN' },
        { option_id: 'c', text: 'LEFT OUTER JOIN' },
        { option_id: 'd', text: 'RIGHT OUTER JOIN' },
        { option_id: 'e', text: 'FULL JOIN' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'LEFT JOIN (atau LEFT OUTER JOIN) mengembalikan seluruh baris dari tabel kiri, dipasangkan dengan baris dari tabel kanan bila kunci cocok, atau diisi NULL jika tidak ada pasangan.',
        per_option: {
          a: 'INNER JOIN hanya mengembalikan baris yang memiliki pasangan cocok di kedua tabel.',
          b: 'CROSS JOIN menghasilkan produk kartesian (perkalian silang) seluruh baris.',
          c: 'Benar; LEFT JOIN mempertahankan semua record tabel kiri.',
          d: 'RIGHT JOIN mempertahankan semua record tabel kanan.',
          e: 'FULL JOIN mempertahankan semua record dari kedua tabel.',
        },
      },
      verification: { method: 'cross_source', notes: 'Standar Relational Algebra & SQL JOIN' },
      sources: [
        { title: 'Database System Concepts (Silberschatz)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-02-003',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'normalisasi-basis-data',
      difficulty: 'sedang',
      stem: 'Sebuah tabel relasional dikatakan telah memenuhi Bentuk Normal Kedua (2NF) apabila telah memenuhi 1NF dan...',
      options: [
        { option_id: 'a', text: 'Tidak memiliki atribut multi-nilai atau komposit' },
        {
          option_id: 'b',
          text: 'Tidak ada ketergantungan parsial (seluruh atribut non-kunci bergantung penuh pada Primary Key komposit)',
        },
        { option_id: 'c', text: 'Tidak memiliki ketergantungan transitif antar-atribut non-kunci' },
        { option_id: 'd', text: 'Setiap determinan fungsional merupakan candidate key (BCNF)' },
        { option_id: 'e', text: 'Telah memiliki foreign key ke seluruh tabel referensi' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Bentuk Normal Kedua (2NF) mensyaratkan tabel sudah 1NF dan tidak ada ketergantungan fungsional parsial (partial dependency), di mana semua atribut non-prime harus bergantung sepenuhnya pada keseluruhan primary key.',
        per_option: {
          a: 'Tidak ada nilai komposit/multinilai adalah syarat 1NF.',
          b: 'Benar; 2NF menghilangkan partial functional dependency.',
          c: 'Menghilangkan ketergantungan transitif adalah syarat 3NF.',
          d: 'Determinan adalah candidate key adalah syarat Boyce-Codd Normal Form (BCNF).',
          e: 'Foreign key bukan syarat formal definisi bentuk normalisasi kedua.',
        },
      },
      verification: { method: 'cross_source', notes: 'Teori Normalisasi Basis Data E.F. Codd' },
      sources: [
        {
          title: 'Fundamentals of Database Systems (Elmasri & Navathe)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-02-004',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'acid-properties',
      difficulty: 'mudah',
      stem: 'Prinsip transaksi basis data ACID yang menjamin bahwa serangkaian operasi pembaruan data harus dieksekusi seluruhnya atau dibatalkan sama sekali (all-or-nothing) disebut...',
      options: [
        { option_id: 'a', text: 'Atomicity' },
        { option_id: 'b', text: 'Consistency' },
        { option_id: 'c', text: 'Isolation' },
        { option_id: 'd', text: 'Durability' },
        { option_id: 'e', text: 'Concurrency' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Atomicity memastikan transaksi bersifat atomic: jika satu operasi gagal di tengah jalan, seluruh perubahan akan di-rollback ke kondisi awal sebelum transaksi dimulai.',
        per_option: {
          a: 'Benar; Atomicity adalah sifat all-or-nothing transaksi DBMS.',
          b: 'Consistency memastikan data beralih dari satu status valid ke status valid lainnya sesuai aturan constraint.',
          c: 'Isolation memastikan transaksi konkuren tidak saling mengganggu sebelum commit.',
          d: 'Durability menjamin data yang telah di-commit tersimpan permanen bahkan bila terjadi mati listrik.',
          e: 'Concurrency adalah konsep eksekusi multi-transaksi simultan.',
        },
      },
      verification: { method: 'cross_source', notes: 'ACID Properties in Database Management' },
      sources: [
        {
          title: 'Database Management Systems (Ramakrishnan)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-02-005',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'indexing-b-tree',
      difficulty: 'sedang',
      stem: 'Pemberian Indeks (B-Tree Index) pada kolom `nik` di tabel `warga` instansi akan meningkatkan performa kueri SELECT secara signifikan, namun konsekuensi kompromi (trade-off) yang timbul adalah...',
      options: [
        {
          option_id: 'a',
          text: 'Ukuran memori/disk bertambah dan waktu operasi INSERT/UPDATE/DELETE menjadi sedikit lebih lambat',
        },
        { option_id: 'b', text: 'Tabel tidak dapat lagi memiliki primary key atau foreign key' },
        {
          option_id: 'c',
          text: 'Data di dalam tabel otomatis terkunci secara permanen menjadi read-only',
        },
        { option_id: 'd', text: 'Kueri dengan klausa WHERE tidak dapat lagi dieksekusi' },
        { option_id: 'e', text: 'Nilai pada kolom `nik` tidak boleh lagi berupa angka unik' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Indeks mempercepat pencarian data (SELECT), tetapi setiap kali ada penambahan atau pengubahan baris (INSERT/UPDATE/DELETE), DBMS harus memperbarui struktur pohon indeks B-Tree yang membutuhkan ruang penyimpanan tambahan dan waktu pemrosesan ekstra.',
        per_option: {
          a: 'Benar; trade-off indeks adalah biaya penyimpanan dan overhead waktu modifikasi data (DML).',
          b: 'Salah; primary key justru otomatis dibuatkan indeks unik.',
          c: 'Salah; tabel tetap dapat dimodifikasi seperti biasa.',
          d: 'Salah; indeks justru dimanfaatkan secara optimal oleh klausa WHERE.',
          e: 'Salah; indeks mendukung nilai unik maupun non-unik.',
        },
      },
      verification: { method: 'cross_source', notes: 'Prinsip Optimasi Indeks Basis Data' },
      sources: [{ title: 'High Performance MySQL', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-02-006',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-subquery',
      difficulty: 'sedang',
      stem: 'Kueri yang berada di dalam kueri SQL lain (Subquery) dan dievaluasi berulang kali untuk setiap baris yang diproses oleh outer query disebut...',
      options: [
        { option_id: 'a', text: 'Scalar Subquery' },
        { option_id: 'b', text: 'Correlated Subquery' },
        { option_id: 'c', text: 'Independent Subquery' },
        { option_id: 'd', text: 'Inline View' },
        { option_id: 'e', text: 'Common Table Expression (CTE)' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Correlated subquery merujuk ke kolom dari tabel outer query, sehingga subquery harus dievaluasi ulang untuk setiap baris yang diperiksa oleh outer query.',
        per_option: {
          a: 'Scalar subquery mengembalikan tepat satu nilai baris dan kolom.',
          b: 'Benar; correlated subquery bergantung pada nilai baris tabel luar pada setiap iterasi.',
          c: 'Independent subquery hanya dieksekusi sekali sebelum kueri utama berjalan.',
          d: 'Inline view adalah subquery di klausa FROM.',
          e: 'CTE adalah subquery terdefinisi dengan klausa WITH.',
        },
      },
      verification: { method: 'cross_source', notes: 'Jenis Subquery SQL' },
      sources: [{ title: 'SQL Antipatterns', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-02-007',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'normalisasi-3nf',
      difficulty: 'sedang',
      stem: 'Tabel `transaksi_layanan` memiliki atribut: (id_transaksi [PK], tgl, id_pegawai, nama_pegawai, jabatan_pegawai). Mengapa skema ini melanggar Bentuk Normal Ketiga (3NF)?',
      options: [
        { option_id: 'a', text: 'Karena terdapat atribut bernilai jamak (multivalued)' },
        {
          option_id: 'b',
          text: 'Karena nama_pegawai dan jabatan_pegawai memiliki ketergantungan transitif pada id_pegawai, bukan primary key id_transaksi secara langsung',
        },
        { option_id: 'c', text: 'Karena tabel tidak memiliki kolom berformat tanggal yang valid' },
        { option_id: 'd', text: 'Karena primary key terdiri atas dua kolom komposit' },
        { option_id: 'e', text: 'Karena tidak ada indeks foreign key pada kolom tgl' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Ketergantungan transitif terjadi ketika id_transaksi -> id_pegawai, dan id_pegawai -> nama_pegawai. Atribut non-key menentukan atribut non-key lainnya, melanggar 3NF.',
        per_option: {
          a: 'Bukan pelanggaran 1NF, karena tidak ada kolom array/multinilai.',
          b: 'Benar; terdapat transitive dependency: id_transaksi -> id_pegawai -> nama_pegawai. Solusinya pisahkan data pegawai ke tabel `pegawai`.',
          c: 'Tipe data kolom bukan kriteria normalisasi relasional.',
          d: 'Primary key tabel ini tunggal (id_transaksi).',
          e: 'Keberadaan indeks bukan syarat pemenuhan bentuk normalisasi.',
        },
      },
      verification: { method: 'cross_source', notes: 'Ketergantungan Transitif 3NF' },
      sources: [
        { title: 'Database Design for Mere Mortals', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-02-008',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-ddl-dml',
      difficulty: 'mudah',
      stem: 'Perintah SQL manakah di bawah ini yang tergolong dalam Data Definition Language (DDL)?',
      options: [
        { option_id: 'a', text: 'INSERT INTO' },
        { option_id: 'b', text: 'UPDATE' },
        { option_id: 'c', text: 'ALTER TABLE' },
        { option_id: 'd', text: 'DELETE FROM' },
        { option_id: 'e', text: 'SELECT' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'DDL (Data Definition Language) digunakan untuk mendefinisikan dan memodifikasi struktur skema basis data (CREATE, ALTER, DROP, TRUNCATE). INSERT, UPDATE, DELETE adalah DML.',
        per_option: {
          a: 'INSERT INTO adalah DML (Data Manipulation Language).',
          b: 'UPDATE adalah DML.',
          c: 'Benar; ALTER TABLE memodifikasi struktur skema tabel (DDL).',
          d: 'DELETE FROM adalah DML.',
          e: 'SELECT adalah DQL (Data Query Language) atau bagian dari DML.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Klasifikasi perintah SQL: DDL, DML, DCL, TCL',
      },
      sources: [{ title: 'SQL Standard Reference', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-02-009',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-transaction-isolation',
      difficulty: 'sulit',
      stem: 'Masalah konkurensi di mana sebuah transaksi membaca data yang telah diubah oleh transaksi lain namun perubahan tersebut BELUM di-commit (dan berpotensi di-rollback) disebut...',
      options: [
        { option_id: 'a', text: 'Dirty Read' },
        { option_id: 'b', text: 'Non-repeatable Read' },
        { option_id: 'c', text: 'Phantom Read' },
        { option_id: 'd', text: 'Lost Update' },
        { option_id: 'e', text: 'Deadlock' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Dirty Read terjadi pada level isolasi Read Uncommitted ketika transaksi T1 membaca perubahan baris dari T2 yang belum permanen/commit.',
        per_option: {
          a: 'Benar; Dirty Read adalah pembacaan uncommitted data yang rentan tidak konsisten.',
          b: 'Non-repeatable read terjadi saat baris yang sama dibaca dua kali dengan hasil berbeda karena transaksi lain telah melakukan commit update.',
          c: 'Phantom read terjadi saat kueri rentang baris (range) menghasilkan jumlah baris bertambah karena transaksi lain melakukan commit insert.',
          d: 'Lost update terjadi saat dua transaksi menimpa data yang sama tanpa penguncian memadai.',
          e: 'Deadlock adalah situasi saling tunggu antar dua transaksi yang memegang kunci.',
        },
      },
      verification: { method: 'cross_source', notes: 'Tingkat Isolasi ANSI SQL' },
      sources: [
        {
          title: 'Transaction Processing: Concepts and Techniques',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-02-010',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-constraint',
      difficulty: 'mudah',
      stem: 'Constraint SQL manakah yang menjamin integritas referensial antar dua tabel dan mencegah penghapusan data induk yang masih memiliki relasi data anak?',
      options: [
        { option_id: 'a', text: 'PRIMARY KEY' },
        { option_id: 'b', text: 'UNIQUE' },
        { option_id: 'c', text: 'FOREIGN KEY' },
        { option_id: 'd', text: 'CHECK' },
        { option_id: 'e', text: 'DEFAULT' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'FOREIGN KEY (kunci tamu) menegakkan aturan integritas referensial, memastikan bahwa nilai kolom di tabel anak harus merujuk ke nilai sah di tabel induk.',
        per_option: {
          a: 'PRIMARY KEY mengidentifikasi keunikan baris di tabel itu sendiri.',
          b: 'UNIQUE mencegah duplikasi nilai tanpa membentuk integritas referensial antar-tabel.',
          c: 'Benar; FOREIGN KEY menjaga hubungan logis dan integritas relasi antar-tabel.',
          d: 'CHECK memvalidasi rentang nilai pada kolom tertentu.',
          e: 'DEFAULT menyediakan nilai baku jika input kosong.',
        },
      },
      verification: { method: 'cross_source', notes: 'Constraint Basis Data Relasional' },
      sources: [{ title: 'Database System Concepts', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-02-011',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'nosql-vs-rdbms',
      difficulty: 'sedang',
      stem: 'Kapan instansi pemerintah paling tepat memilih basis data NoSQL berorientasi dokumen (seperti MongoDB) daripada RDBMS relasional konvensional?',
      options: [
        {
          option_id: 'a',
          text: 'Ketika sistem mengelola transaksi perbankan/keuangan APBD yang membutuhkan transaksi ACID ketat',
        },
        {
          option_id: 'b',
          text: 'Ketika skema data bersifat dinamis, tidak terstruktur/semi-terstruktur dengan volume payload JSON fleksibel',
        },
        {
          option_id: 'c',
          text: 'Ketika seluruh tabel memiliki relasi foreign key komposit yang sangat kompleks',
        },
        {
          option_id: 'd',
          text: 'Ketika sistem memerlukan pelaporan kueri join multi-tabel 3NF secara intensif',
        },
        {
          option_id: 'e',
          text: 'Ketika ukuran total data sangat kecil dan hanya diakses oleh satu pengguna',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'NoSQL Document Store sangat optimal untuk data semi-terstruktur, schema-less / dynamic schema, log audit berformat JSON, atau katalog dokumen yang strukturnya terus berkembang tanpa perlu migrasi skema tabel DDL terus menerus.',
        per_option: {
          a: 'Transaksi keuangan ketat mewajibkan RDBMS dengan dukungan ACID murni.',
          b: 'Benar; dokumen JSON fleksibel dan skema polimorfik adalah use case utama Document NoSQL.',
          c: 'Relasi foreign key kompleks paling efisien dimodelkan dalam RDBMS atau Graph DB.',
          d: 'Kueri join multi-tabel kompleks adalah keunggulan utama RDBMS relasional.',
          e: 'Ukuran data kecil dengan single user cukup menggunakan SQLite.',
        },
      },
      verification: { method: 'cross_source', notes: 'Karakteristik NoSQL vs RDBMS' },
      sources: [
        {
          title: 'Designing Data-Intensive Applications (Martin Kleppmann)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-02-012',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-view',
      difficulty: 'mudah',
      stem: 'Tujuan utama pembuatan VIEW dalam arsitektur basis data relasional layanan instansi adalah...',
      options: [
        { option_id: 'a', text: 'Menggantikan fungsi primary key pada tabel fisik' },
        {
          option_id: 'b',
          text: 'Menyederhanakan kueri kompleks dan menyembunyikan kolom sensitif dari pengguna tertentu sebagai lapisan keamanan',
        },
        {
          option_id: 'c',
          text: 'Menyimpan salinan fisik data ganda secara terpisah untuk mempercepat harddisk',
        },
        { option_id: 'd', text: 'Menghilangkan keharusan melakukan backup basis data' },
        {
          option_id: 'e',
          text: 'Mengubah struktur tabel fisik menjadi format file teks spreadsheet',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'VIEW adalah tabel virtual berbasis hasil kueri SELECT. VIEW menyederhanakan akses kueri rumit bagi pengembang dan membatasi akses (misal menyembunyikan kolom password/gaji dari pengguna umum).',
        per_option: {
          a: 'VIEW tidak menggantikan primary key fisik.',
          b: 'Benar; VIEW menyajikan abstraksi logika dan kontrol keamanan akses data kolom terbatas.',
          c: 'VIEW standar bersifat virtual (tidak menyimpan data fisik ganda, kecuali Materialized View).',
          d: 'VIEW tidak menghilangkan kebutuhan backup.',
          e: 'VIEW tidak mengubah tabel fisik menjadi format spreadsheet.',
        },
      },
      verification: { method: 'cross_source', notes: 'Fungsi Database Views' },
      sources: [{ title: 'SQL Reference Guide', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-02-013',
      topic_id: 'skb-it-02-basis-data-sql',
      subtopic: 'sql-truncate-vs-delete',
      difficulty: 'sedang',
      stem: 'Perbedaan mendasar antara perintah `TRUNCATE TABLE` dan `DELETE FROM` tanpa klausa WHERE dalam basis data SQL adalah...',
      options: [
        {
          option_id: 'a',
          text: 'TRUNCATE adalah operasi DDL yang me-reset identitas tabel dan tidak mencatat penghapusan per-baris di log transaksi, sehingga jauh lebih cepat',
        },
        {
          option_id: 'b',
          text: 'DELETE menghapus struktur skema tabel sedangkan TRUNCATE hanya mengosongkan data',
        },
        {
          option_id: 'c',
          text: 'TRUNCATE dapat menggunakan klausa WHERE untuk menyaring baris tertentu',
        },
        {
          option_id: 'd',
          text: 'DELETE mengeksekusi otomatis commit tanpa dapat dibatalkan oleh rollback',
        },
        {
          option_id: 'e',
          text: 'TRUNCATE memicu (trigger) eksekusi ON DELETE pada setiap baris anak',
        },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'TRUNCATE merupakan operasi DDL yang mendealokasikan halaman penyimpanan data secara keseluruhan (cepat dan me-reset auto-increment). DELETE merupakan DML yang memeriksa dan menghapus baris satu per satu dengan pencatatan log lengkap.',
        per_option: {
          a: 'Benar; TRUNCATE adalah DDL cepat yang me-reset halaman tabel tanpa baris per baris logging.',
          b: 'Salah; menghapus skema tabel adalah perintah DROP TABLE.',
          c: 'Salah; TRUNCATE tidak mendukung klausa WHERE.',
          d: 'Salah; DELETE berada dalam kontrol transaksi DML dan dapat di-rollback.',
          e: 'Salah; TRUNCATE umumnya tidak mengeksekusi row-level delete triggers.',
        },
      },
      verification: { method: 'cross_source', notes: 'TRUNCATE vs DELETE dalam SQL RDBMS' },
      sources: [
        {
          title: 'PostgreSQL & MySQL Administration Manuals',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // 3. Rekayasa Perangkat Lunak, Analisis & Desain Sistem
  'skb-it-03-rpl-analisis-desain': [
    {
      question_id: 'q-skb-03-001',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'sdlc-waterfall-vs-agile',
      difficulty: 'mudah',
      stem: 'Kapan model pengembangan perangkat lunak Waterfall (klasik sekuensial) paling tepat diterapkan dibandingkan model Agile pada proyek pengadaan sistem informasi pemerintah?',
      options: [
        { option_id: 'a', text: 'Ketika kebutuhan sistem sangat dinamis dan belum jelas di awal' },
        { option_id: 'b', text: 'Ketika instansi menginginkan perilisan prototype setiap 2 pekan' },
        {
          option_id: 'c',
          text: 'Ketika persyaratan dan regulasi sistem sudah sangat jelas, terkunci baku, dan jarang berubah',
        },
        {
          option_id: 'd',
          text: 'Ketika pengguna akhir ingin terlibat aktif menguji kode setiap hari',
        },
        {
          option_id: 'e',
          text: 'Ketika arsitektur sistem belum pernah dibuat sebelumnya (risiko teknologi tinggi)',
        },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Model Waterfall berjalan linier bertahap (analisis -> desain -> koding -> testing -> deployment), sangat cocok untuk proyek dengan kebutuhan dan regulasi yang sudah stabil, terdokumentasi lengkap, dan tidak banyak berubah.',
        per_option: {
          a: 'Kebutuhan dinamis membutuhkan pendekatan adaptif Agile.',
          b: 'Rilis inkremental berkala adalah karakteristik Agile/Scrum.',
          c: 'Benar; Waterfall unggul saat requirement terdefinisi matang dan regulasi telah terkunci.',
          d: 'Keterlibatan harian pengguna adalah ciri Agile.',
          e: 'Risiko teknologi tinggi membutuhkan prototyping atau spiral model.',
        },
      },
      verification: { method: 'cross_source', notes: 'SDLC Methodologies Comparison' },
      sources: [
        {
          title: "Software Engineering: A Practitioner's Approach (Pressman)",
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-03-002',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'uml-use-case',
      difficulty: 'sedang',
      stem: 'Dalam diagram UML Use Case, relasi `<<include>>` antar dua use case menunjukkan bahwa...',
      options: [
        {
          option_id: 'a',
          text: 'Use case target hanya dijalankan pada kondisi tertentu (opsional)',
        },
        {
          option_id: 'b',
          text: 'Use case sumber selalu dan wajib mengeksekusi perilaku use case target sebagai bagian dari alurnya',
        },
        {
          option_id: 'c',
          text: 'Use case target merupakan kelas turunan (inheritance) dari use case sumber',
        },
        {
          option_id: 'd',
          text: 'Aktor luar memiliki hubungan komunikasi langsung dengan use case target',
        },
        { option_id: 'e', text: 'Use case target memicu pembatalan otomatis use case sumber' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Relasi <<include>> menandakan dependensi wajib (mandatory), di mana use case dasar selalu memanggil fungsi use case yang di-include (contoh: "Cetak Dokumen" selalu include "Validasi Login"). Berbeda dengan <<extend>> yang bersifat opsional.',
        per_option: {
          a: 'Perilaku opsional kondisional adalah relasi <<extend>>.',
          b: 'Benar; <<include>> adalah ketergantungan wajib di mana use case yang di-include pasti dieksekusi.',
          c: 'Pewarisan antar use case menggunakan generalisasi, bukan include.',
          d: 'Include menunjukkan relasi internal antar use case, bukan interaksi aktor.',
          e: 'Tidak ada makna pembatalan dalam relasi include.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'UML 2.5 Specification Object Management Group',
      },
      sources: [{ title: 'UML Distilled (Martin Fowler)', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-03-003',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'pengujian-perangkat-lunak',
      difficulty: 'mudah',
      stem: 'Tahapan pengujian perangkat lunak yang dilakukan bersama pengguna akhir (stakeholder instansi) untuk memastikan sistem telah memenuhi proses bisnis kedinasan sebelum diserahterimakan disebut...',
      options: [
        { option_id: 'a', text: 'Unit Testing' },
        { option_id: 'b', text: 'Integration Testing' },
        { option_id: 'c', text: 'User Acceptance Testing (UAT)' },
        { option_id: 'd', text: 'Stress Testing' },
        { option_id: 'e', text: 'Static Code Analysis' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'UAT (User Acceptance Testing) adalah fase uji penerimaan akhir di mana pengguna memvalidasi kesesuaian alur kerja aplikasi dengan kebutuhan nyata sebelum status Go-Live.',
        per_option: {
          a: 'Unit Testing dilakukan oleh developer untuk menguji fungsi/modul individual terkecil.',
          b: 'Integration Testing menguji interaksi antarmuka antarkomponen perangkat lunak.',
          c: 'Benar; UAT adalah pengujian resmi oleh pengguna bisnis untuk persetujuan serah terima.',
          d: 'Stress Testing menguji ketahanan sistem di bawah beban trafik ekstrem.',
          e: 'Static Analysis memeriksa kode tanpa mengeksekusinya.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Standar Pengujian Perangkat Lunak ISO/IEC/IEEE 29119',
      },
      sources: [{ title: 'Software Testing Techniques', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-03-004',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'design-pattern-singleton',
      difficulty: 'sedang',
      stem: 'Pola desain (Design Pattern) manakah yang paling tepat digunakan untuk mengelola koneksi pool basis data sehingga hanya ada satu instansiasi pengelola koneksi di seluruh siklus hidup aplikasi?',
      options: [
        { option_id: 'a', text: 'Factory Method' },
        { option_id: 'b', text: 'Singleton Pattern' },
        { option_id: 'c', text: 'Observer Pattern' },
        { option_id: 'd', text: 'Adapter Pattern' },
        { option_id: 'e', text: 'Strategy Pattern' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Singleton Pattern memastikan bahwa sebuah class hanya memiliki satu instansiasi objek dan menyediakan titik akses global ke instansiasi tersebut, sangat cocok untuk resource coordinator seperti connection pool atau logger.',
        per_option: {
          a: 'Factory Method membuat objek tanpa mengekspos logika instansiasi langsung.',
          b: 'Benar; Singleton menjamin hanya satu instance objek yang ada dalam runtime memori.',
          c: 'Observer Pattern mendefinisikan mekanisme langganan (pub-sub) untuk notifikasi event.',
          d: 'Adapter Pattern menjembatani dua antarmuka (interface) yang tidak kompatibel.',
          e: 'Strategy Pattern memungkinkan pemilihan algoritma secara dinamis pada saat runtime.',
        },
      },
      verification: { method: 'cross_source', notes: 'Design Patterns Gang of Four (GoF)' },
      sources: [
        {
          title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-03-005',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'rest-api-verbs',
      difficulty: 'mudah',
      stem: 'Dalam perancangan RESTful API arsitektur layanan pemerintah, metode HTTP yang paling tepat digunakan untuk memperbarui sebagian (partial update) data profil pegawai tanpa menimpa seluruh atribut adalah...',
      options: [
        { option_id: 'a', text: 'GET' },
        { option_id: 'b', text: 'POST' },
        { option_id: 'c', text: 'PUT' },
        { option_id: 'd', text: 'PATCH' },
        { option_id: 'e', text: 'DELETE' },
      ],
      answer_key: 'd',
      explanation: {
        summary:
          'PATCH digunakan untuk modifikasi parsial pada resource yang ada. PUT digunakan untuk penggantian total (complete replacement) resource. POST digunakan untuk pembuatan resource baru.',
        per_option: {
          a: 'GET hanya digunakan untuk membaca data (safe & idempotent).',
          b: 'POST digunakan untuk pembuatan data baru (create).',
          c: 'PUT digunakan untuk menimpa seluruh representasi resource secara utuh.',
          d: 'Benar; PATCH adalah standar HTTP RFC 5789 untuk pembaruan sebagian data.',
          e: 'DELETE digunakan untuk menghapus resource.',
        },
      },
      verification: { method: 'cross_source', notes: 'RFC 5789 PATCH Method for HTTP' },
      sources: [{ title: 'RESTful Web Services', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-03-006',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'ci-cd-pipeline',
      difficulty: 'sedang',
      stem: 'Tujuan utama penerapan Continuous Integration (CI) dalam siklus pengembangan perangkat lunak tim IT instansi adalah...',
      options: [
        { option_id: 'a', text: 'Menghilangkan peran penguji manual dan jaminan mutu (QA)' },
        {
          option_id: 'b',
          text: 'Mengintegrasikan perubahan kode ke repositori bersama secara rutin serta menjalankan build dan automated test dini untuk mendeteksi konflik',
        },
        { option_id: 'c', text: 'Mencegah pengembang lain melihat kode sumber rekan kerjanya' },
        {
          option_id: 'd',
          text: 'Mengunggah kode otomatis langsung ke server produksi tanpa pengujian',
        },
        {
          option_id: 'e',
          text: 'Mengubah bahasa pemrograman aplikasi secara otomatis setiap malam',
        },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'CI mewajibkan developer menggabungkan kode ke cabang utama secara berkala, di mana setiap merge otomatis memicu proses build dan uji otomatis untuk mendeteksi kesalahan integrasi sedini mungkin.',
        per_option: {
          a: 'CI melengkapi QA, bukan menghilangkan peran QA.',
          b: 'Benar; CI memverifikasi integrasi kode secara otomatis dan kontinu.',
          c: 'CI justru meningkatkan transparansi repositori bersama.',
          d: 'Deployment otomatis ke server produksi adalah ranah Continuous Deployment (CD) setelah lolos uji.',
          e: 'CI tidak mengubah bahasa pemrograman.',
        },
      },
      verification: { method: 'cross_source', notes: 'Prinsip DevOps & CI/CD' },
      sources: [
        { title: 'Continuous Delivery (Humble & Farley)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-03-007',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'cohesion-coupling',
      difficulty: 'sedang',
      stem: 'Prinsip arsitektur perangkat lunak yang baik selalu menganjurkan perancangan modul dengan karakteristik...',
      options: [
        { option_id: 'a', text: 'High Coupling dan Low Cohesion' },
        { option_id: 'b', text: 'High Cohesion dan Low Coupling' },
        { option_id: 'c', text: 'Low Cohesion dan Low Coupling' },
        { option_id: 'd', text: 'High Cohesion dan High Coupling' },
        { option_id: 'e', text: 'Zero Coupling dan Zero Cohesion' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'High Cohesion berarti fungsi-fungsi dalam satu modul memiliki fokus tanggung jawab yang erat dan terpadu. Low Coupling berarti dependensi keterikatan antar-modul minimal sehingga perubahan pada satu modul tidak merusak modul lain.',
        per_option: {
          a: 'High coupling dan low cohesion adalah anti-pattern yang menghasilkan spaghetti code.',
          b: 'Benar; High Cohesion dan Low Coupling adalah standar emas modularitas rekayasa perangkat lunak.',
          c: 'Low cohesion membuat modul menjadi tidak fokus.',
          d: 'High coupling membuat sistem sangat rentan terhadap perubahan modul lain.',
          e: 'Zero coupling tidak realistis karena modul harus tetap dapat berkolaborasi.',
        },
      },
      verification: { method: 'cross_source', notes: 'Modularitas Perangkat Lunak' },
      sources: [
        { title: 'Software Engineering (Ian Sommerville)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-03-008',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'microservices-vs-monolith',
      difficulty: 'sedang',
      stem: 'Tantangan arsitektural utama yang dihadapi saat mengadopsi arsitektur Microservices dibandingkan Monolithic pada sistem pemerintahan adalah...',
      options: [
        { option_id: 'a', text: 'Aplikasi microservices tidak dapat dihubungkan ke internet' },
        {
          option_id: 'b',
          text: 'Meningkatnya kompleksitas jaringan, konsistensi data terdistribusi (transaksi lintas service), dan pemantauan (observability)',
        },
        {
          option_id: 'c',
          text: 'Microservices melarang penggunaan basis data terpisah antar-layanan',
        },
        {
          option_id: 'd',
          text: 'Microservices mengharuskan seluruh service ditulis dalam bahasa pemrograman yang sama',
        },
        { option_id: 'e', text: 'Microservices tidak mendukung penggunaan kontainer Docker' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Microservices memecah aplikasi menjadi layanan independen, yang membawa kompleksitas overhead jaringan, latensi komunikasi RPC/REST, distributed tracing, serta pengelolaan konsistensi data (Saga pattern/eventual consistency).',
        per_option: {
          a: 'Microservices dapat diakses melalui internet melalui API Gateway.',
          b: 'Benar; manajemen sistem terdistribusi, komunikasi jaringan, dan konsistensi data jauh lebih kompleks.',
          c: 'Salah; prinsip database-per-service justru sangat dianjurkan dalam microservices.',
          d: 'Salah; microservices bersifat polyglot (dapat menggunakan bahasa berbeda per service).',
          e: 'Salah; kontainer adalah teknologi pendukung utama microservices.',
        },
      },
      verification: { method: 'cross_source', notes: 'Microservices Patterns (Chris Richardson)' },
      sources: [
        { title: 'Building Microservices (Sam Newman)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-03-009',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'kebutuhan-fungsional',
      difficulty: 'mudah',
      stem: 'Manakah pernyataan di bawah ini yang paling tepat diklasifikasikan sebagai Kebutuhan Non-Fungsional (Non-Functional Requirement)?',
      options: [
        {
          option_id: 'a',
          text: 'Sistem harus memungkinkan warga mengunduh surat izin dalam format PDF',
        },
        {
          option_id: 'b',
          text: 'Sistem harus mengirimkan notifikasi SMS saat permohonan disetujui',
        },
        {
          option_id: 'c',
          text: 'Sistem harus mampu melayani 1.000 permintaan konkuren dengan waktu respons maksimal 2 detik (kriteria kinerja)',
        },
        {
          option_id: 'd',
          text: 'Sistem harus memiliki tombol untuk mencetak laporan berkala pegawai',
        },
        { option_id: 'e', text: 'Sistem harus menyediakan formulir input data NIK dan nomor KK' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Kebutuhan fungsional mendefinisikan apa yang dilakukan sistem (fitur/layanan). Kebutuhan non-fungsional mendefinisikan atribut kualitas sistem (seperti performa, ketersediaan, keamanan, dan skalabilitas).',
        per_option: {
          a: 'Fitur download PDF adalah kebutuhan fungsional.',
          b: 'Pengiriman SMS notifikasi adalah kebutuhan fungsional.',
          c: 'Benar; kriteria throughput dan latensi respon adalah kebutuhan non-fungsional aspek performa.',
          d: 'Fitur cetak laporan adalah kebutuhan fungsional.',
          e: 'Formulir input adalah kebutuhan fungsional.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'Klasifikasi Rekayasa Kebutuhan ISO/IEC/IEEE 29148',
      },
      sources: [{ title: 'Requirements Engineering', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-03-010',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'regression-testing',
      difficulty: 'mudah',
      stem: 'Pengujian yang dilakukan setelah adanya perbaikan bug atau penambahan fitur baru untuk memastikan bahwa kode yang telah ada sebelumnya tidak mengalami kerusakan/regresi disebut...',
      options: [
        { option_id: 'a', text: 'Smoke Testing' },
        { option_id: 'b', text: 'Regression Testing' },
        { option_id: 'c', text: 'Load Testing' },
        { option_id: 'd', text: 'Penetration Testing' },
        { option_id: 'e', text: 'Alpha Testing' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Regression Testing menguji kembali fungsionalitas yang ada untuk memastikan perubahan kode terbaru tidak menimbulkan cacat atau merusak fitur yang sebelumnya telah bekerja dengan baik.',
        per_option: {
          a: 'Smoke testing adalah verifikasi build awal sederhana sebelum uji mendalam.',
          b: 'Benar; Regression testing mencegah regresi cacat pada fitur lama.',
          c: 'Load testing menguji kapasitas beban trafik.',
          d: 'Penetration testing menguji keamanan eksploitasi celah kerentanan.',
          e: 'Alpha testing adalah pengujian awal internal oleh pengembang/karyawan.',
        },
      },
      verification: { method: 'cross_source', notes: 'Prinsip Regression Testing' },
      sources: [
        { title: 'The Art of Software Testing (Myers)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-03-011',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'dfd-level',
      difficulty: 'sedang',
      stem: 'Dalam diagram alir data (Data Flow Diagram / DFD), diagram tingkat tertinggi yang menggambarkan keseluruhan batas sistem dengan dunia luar hanya dalam satu proses tunggal dan entitas luar disebut...',
      options: [
        { option_id: 'a', text: 'Diagram Konteks (DFD Level 0)' },
        { option_id: 'b', text: 'DFD Level 1' },
        { option_id: 'c', text: 'DFD Level 2 Dekomposisi' },
        { option_id: 'd', text: 'Entity Relationship Diagram' },
        { option_id: 'e', text: 'State Transition Diagram' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Diagram Konteks (sering disebut DFD Level 0) memandang sistem sebagai satu proses utama tunggal yang berinteraksi langsung dengan terminator/entitas eksternal tanpa menampilkan data store internal.',
        per_option: {
          a: 'Benar; Diagram Konteks adalah abstraksi level tertinggi batas sistem dengan entitas eksternal.',
          b: 'DFD Level 1 memecah proses utama menjadi subproses fungsional penting.',
          c: 'DFD Level 2 mendekomposisi subproses spesifik menjadi rincian lebih detail.',
          d: 'ERD adalah diagram pemodelan data relasional, bukan aliran proses.',
          e: 'State Transition menggambarkan perubahan status siklus hidup objek.',
        },
      },
      verification: { method: 'cross_source', notes: 'Analisis Terstruktur Yourdon/DeMarco DFD' },
      sources: [
        {
          title: 'Systems Analysis and Design (Kendall & Kendall)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-03-012',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'openapi-swagger',
      difficulty: 'mudah',
      stem: 'Standar spesifikasi antarmuka yang paling umum digunakan untuk mendokumentasikan REST API mesin-terbaca (machine-readable) secara terstandar di lingkungan SPBE adalah...',
      options: [
        { option_id: 'a', text: 'WSDL (Web Services Description Language)' },
        { option_id: 'b', text: 'OpenAPI Specification (OAS / Swagger)' },
        { option_id: 'c', text: 'SOAP XML Envelope' },
        { option_id: 'd', text: 'DTD (Document Type Definition)' },
        { option_id: 'e', text: 'YAML Docker Compose' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'OpenAPI Specification (dahulu Swagger) adalah standar industri berbasis JSON/YAML untuk mendeskripsikan endpoint, request parameter, skema request/response body, dan autentikasi RESTful API modern.',
        per_option: {
          a: 'WSDL adalah standar lawas berbasis XML untuk web service SOAP.',
          b: 'Benar; OpenAPI Specification adalah standar de facto dokumentasi REST API.',
          c: 'SOAP Envelope adalah format protokol pesan XML legacy.',
          d: 'DTD digunakan untuk validasi dokumen XML lama.',
          e: 'Docker Compose adalah konfigurasi orkestrasi multi-kontainer, bukan dokumentasi API.',
        },
      },
      verification: { method: 'cross_source', notes: 'OpenAPI Initiative Specification' },
      sources: [{ title: 'OpenAPI Specification v3.1', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-03-013',
      topic_id: 'skb-it-03-rpl-analisis-desain',
      subtopic: 'design-pattern-mvc',
      difficulty: 'mudah',
      stem: 'Dalam pola arsitektur Model-View-Controller (MVC) aplikasi web dinas, komponen yang bertanggung jawab memproses input pengguna, mengeksekusi aturan bisnis, dan memperbarui model data adalah...',
      options: [
        { option_id: 'a', text: 'Model' },
        { option_id: 'b', text: 'View' },
        { option_id: 'c', text: 'Controller' },
        { option_id: 'd', text: 'Router' },
        { option_id: 'e', text: 'Template Engine' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'Controller bertindak sebagai perantara yang menerima request/input dari View/Router, menginstruksikan Model untuk pemrosesan logika data, dan memilih View mana yang akan dirender kembali ke pengguna.',
        per_option: {
          a: 'Model mengelola representasi data dan persistensi basis data.',
          b: 'View mengelola antarmuka pengguna visual dan penyajian output.',
          c: 'Benar; Controller bertugas mengorkestrasi logika alur kerja antara request dan model.',
          d: 'Router bertugas memetakan URL ke controller terkait.',
          e: 'Template engine adalah alat bantu View untuk merender HTML dinamis.',
        },
      },
      verification: { method: 'cross_source', notes: 'Arsitektur Perangkat Lunak MVC' },
      sources: [
        {
          title: 'Patterns of Enterprise Application Architecture',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],

  // 4. Jaringan Komputer & Sistem Operasi
  'skb-it-04-jaringan-os': [
    {
      question_id: 'q-skb-04-001',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'subnetting-cidr',
      difficulty: 'sedang',
      stem: 'Sebuah kantor dinas dialokasikan blok alamat IPv4 dengan subnet mask /26 (contoh: 192.168.1.0/26). Berapakah jumlah alamat IP host valid yang dapat digunakan oleh komputer pegawai pada subnet tersebut?',
      options: [
        { option_id: 'a', text: '30 host', value: 30 },
        { option_id: 'b', text: '62 host', value: 62 },
        { option_id: 'c', text: '64 host', value: 64 },
        { option_id: 'd', text: '126 host', value: 126 },
        { option_id: 'e', text: '254 host', value: 254 },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Dengan prefix /26, jumlah bit host yang tersisa adalah 32 - 26 = 6 bit. Total alamat adalah 2^6 = 64 alamat. Dua alamat dicadangkan untuk Network Address dan Broadcast Address, sehingga host yang dapat digunakan adalah 64 - 2 = 62 host.',
        per_option: {
          a: '30 host adalah kapasitas subnet /27 (2^5 - 2).',
          b: 'Benar; 2^(32 - 26) - 2 = 64 - 2 = 62 host valid.',
          c: '64 adalah total alamat IP termasuk network dan broadcast.',
          d: '126 host adalah kapasitas subnet /25 (2^7 - 2).',
          e: '254 host adalah kapasitas subnet /24 (2^8 - 2).',
        },
        pitfall:
          'Jangan lupa mengurangi 2 alamat: network address (IP paling awal) dan broadcast address (IP paling akhir).',
      },
      verification: {
        method: 'script',
        solver_id: 'subnet-calc',
        params: { cidr: 26 },
      },
      sources: [{ title: 'Computer Networks (Tanenbaum)', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-04-002',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'osi-layer',
      difficulty: 'mudah',
      stem: 'Protokol DNS, HTTP, dan SSH beroperasi pada lapisan (layer) manakah dalam model 7 Layer OSI?',
      options: [
        { option_id: 'a', text: 'Transport Layer' },
        { option_id: 'b', text: 'Network Layer' },
        { option_id: 'c', text: 'Data Link Layer' },
        { option_id: 'd', text: 'Application Layer' },
        { option_id: 'e', text: 'Session Layer' },
      ],
      answer_key: 'd',
      explanation: {
        summary:
          'Layer 7 (Application Layer) adalah lapisan teratas yang berinteraksi langsung dengan aplikasi pengguna; protokol seperti DNS, HTTP/HTTPS, FTP, SMTP, dan SSH berada pada layer ini.',
        per_option: {
          a: 'Transport Layer mencakup protokol TCP dan UDP.',
          b: 'Network Layer mencakup protokol IP, ICMP, dan routing.',
          c: 'Data Link mencakup Ethernet, MAC addressing, dan PPP.',
          d: 'Benar; DNS, HTTP, dan SSH adalah Application Layer protocols.',
          e: 'Session Layer mengelola dialog dan sesi komunikasi.',
        },
      },
      verification: { method: 'cross_source', notes: 'Standar OSI 7 Layer Model' },
      sources: [
        {
          title: 'Computer Networking: A Top-Down Approach (Kurose & Ross)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-04-003',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'linux-permissions',
      difficulty: 'sedang',
      stem: 'Perintah Linux `chmod 750 script_backup.sh` akan memberikan hak akses (permission) pada berkas tersebut berupa...',
      options: [
        {
          option_id: 'a',
          text: 'Owner: Read, Write, Execute (rwx); Group: Read, Execute (r-x); Others: Tidak ada hak akses (---)',
        },
        {
          option_id: 'b',
          text: 'Owner: Read, Write (rw-); Group: Read, Write (rw-); Others: Execute (--x)',
        },
        {
          option_id: 'c',
          text: 'Owner: Read only (r--); Group: Read, Write, Execute (rwx); Others: Read only (r--)',
        },
        {
          option_id: 'd',
          text: 'Owner: Read, Execute (r-x); Group: Read only (r--); Others: Read, Write (rw-)',
        },
        { option_id: 'e', text: 'Seluruh pengguna mendapatkan hak penuh Read, Write, Execute' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'Nilai oktal izin Linux: r=4, w=2, x=1. Digit 1 (7 = 4+2+1: rwx untuk Owner). Digit 2 (5 = 4+0+1: r-x untuk Group). Digit 3 (0: --- tanpa hak akses untuk Others).',
        per_option: {
          a: 'Benar; 7 (rwx) untuk owner, 5 (r-x) untuk grup, 0 (---) untuk others.',
          b: 'Salah; 661 bukan 750.',
          c: 'Salah; 474 bukan 750.',
          d: 'Salah; 546 bukan 750.',
          e: 'Hak penuh ke semua pengguna adalah chmod 777.',
        },
      },
      verification: { method: 'cross_source', notes: 'Linux File Permissions (POSIX)' },
      sources: [
        {
          title: 'UNIX and Linux System Administration Handbook',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-04-004',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'tcp-vs-udp',
      difficulty: 'mudah',
      stem: 'Karakteristik utama protokol Transport Layer TCP dibandingkan UDP yang menjadikannya pilihan utama untuk transmisi dokumen resmi kedinasan adalah...',
      options: [
        { option_id: 'a', text: 'TCP bersifat connectionless dan tidak memerlukan handshake awal' },
        {
          option_id: 'b',
          text: 'TCP menjamin pengiriman paket data andal (reliable), terurut (in-order), dan bebas kesalahan melalui mekanisme acknowledgment dan retransmisi',
        },
        {
          option_id: 'c',
          text: 'TCP memiliki header yang jauh lebih ringan dan latensi lebih rendah daripada UDP',
        },
        {
          option_id: 'd',
          text: 'TCP menggunakan protokol broadcast untuk mengirimkan data ke semua host sekaligus',
        },
        { option_id: 'e', text: 'TCP tidak memerlukan IP address untuk pengalamatan paket' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'TCP (Transmission Control Protocol) bersifat connection-oriented dengan 3-way handshake, memberikan jaminan data delivery terurut, acknowledgment (ACK), dan retransmission jika paket rusak/hilang.',
        per_option: {
          a: 'Connectionless adalah sifat protokol UDP.',
          b: 'Benar; TCP menjamin keutuhan dan keterurutan transmisi berkas dokumen dinas.',
          c: 'UDP memiliki header lebih ringan (8 byte vs 20 byte) dan latensi lebih rendah.',
          d: 'TCP bersifat unicast point-to-point, bukan broadcast.',
          e: 'Semua protokol Transport Layer membutuhkan IP address pada Network Layer.',
        },
      },
      verification: { method: 'cross_source', notes: 'RFC 793 Transmission Control Protocol' },
      sources: [
        { title: 'TCP/IP Illustrated (W. Richard Stevens)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-04-005',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'deadlock-conditions',
      difficulty: 'sulit',
      stem: 'Dalam sistem operasi, kebuntuan proses (Deadlock) hanya dapat terjadi jika empat kondisi Coffman terpenuhi secara simultan. Manakah yang BUKAN merupakan salah satu dari empat kondisi Coffman tersebut?',
      options: [
        { option_id: 'a', text: 'Mutual Exclusion' },
        { option_id: 'b', text: 'Hold and Wait' },
        { option_id: 'c', text: 'No Preemption' },
        { option_id: 'd', text: 'Circular Wait' },
        { option_id: 'e', text: 'Dynamic Relocation' },
      ],
      answer_key: 'e',
      explanation: {
        summary:
          'Empat kondisi Coffman penyebab Deadlock adalah: 1. Mutual Exclusion, 2. Hold and Wait, 3. No Preemption, dan 4. Circular Wait. Dynamic Relocation adalah teknik manajemen memori fisik ke logika, bukan kondisi deadlock.',
        per_option: {
          a: 'Mutual exclusion adalah kondisi Coffman (resource non-shareable).',
          b: 'Hold and wait adalah kondisi Coffman (proses memegang resource sambil meminta yang lain).',
          c: 'No preemption adalah kondisi Coffman (resource tidak bisa dicabut paksa).',
          d: 'Circular wait adalah kondisi Coffman (rantai siklis ketergantungan resource).',
          e: 'Benar; Dynamic Relocation bukan kondisi penyebab deadlock.',
        },
      },
      verification: { method: 'cross_source', notes: 'Coffman Conditions for Deadlock (1971)' },
      sources: [
        {
          title: 'Operating System Concepts (Silberschatz, Galvin, Gagne)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
    {
      question_id: 'q-skb-04-006',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'dhcp-dora',
      difficulty: 'mudah',
      stem: 'Urutan tahapan komunikasi protokol DHCP yang benar saat sebuah komputer pegawai meminta konfigurasi IP address otomatis ke server adalah...',
      options: [
        { option_id: 'a', text: 'Discover -> Offer -> Request -> Acknowledge (DORA)' },
        { option_id: 'b', text: 'Offer -> Discover -> Acknowledge -> Request' },
        { option_id: 'c', text: 'Request -> Acknowledge -> Discover -> Offer' },
        { option_id: 'd', text: 'Broadcast -> Unicast -> Multicast -> Anycast' },
        { option_id: 'e', text: 'Handshake -> Syn -> Ack -> Fin' },
      ],
      answer_key: 'a',
      explanation: {
        summary:
          'DHCP menggunakan 4 langkah DORA: 1. DHCP Discover (klien mencari server), 2. DHCP Offer (server menawarkan IP), 3. DHCP Request (klien meminta IP tersebut), 4. DHCP ACK (server mengonfirmasi alokasi).',
        per_option: {
          a: 'Benar; urutan baku DORA (Discover -> Offer -> Request -> Acknowledge).',
          b: 'Salah; server tidak dapat menawarkan sebelum klien melakukan Discover.',
          c: 'Salah; request diajukan setelah klien menerima offer.',
          d: 'Salah; itu adalah jenis pengiriman paket jaringan.',
          e: 'Salah; itu adalah terminasi koneksi TCP.',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'RFC 2131 Dynamic Host Configuration Protocol',
      },
      sources: [{ title: 'DHCP Protocol Specification', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-04-007',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'virtual-memory-paging',
      difficulty: 'sedang',
      stem: 'Fenomena di mana sistem operasi menghabiskan sebagian besar waktunya hanya untuk memindahkan halaman memori bolak-balik antara RAM fisik dan Swap Disk (sehingga utilisasi CPU anjlok dan sistem menjadi sangat tidak responsif) disebut...',
      options: [
        { option_id: 'a', text: 'Fragmentation' },
        { option_id: 'b', text: 'Thrashing' },
        { option_id: 'c', text: 'Segmentation Fault' },
        { option_id: 'd', text: 'Context Switching' },
        { option_id: 'e', text: 'Starvation' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'Thrashing terjadi saat memori virtual kekurangan RAM fisik yang cukup untuk memuat working set proses aktif, menyebabkan page fault tinggi berkelanjutan dan I/O swap konstan yang melumpuhkan sistem.',
        per_option: {
          a: 'Fragmentation adalah ruang memori terpecah yang tidak dapat dialokasikan.',
          b: 'Benar; Thrashing adalah kondisi degradasi parah akibat swapping memori berlebih.',
          c: 'Segmentation Fault terjadi ketika program mencoba mengakses memori ilegal.',
          d: 'Context switching adalah pergantian eksekusi proses oleh penjadwal CPU.',
          e: 'Starvation adalah kondisi proses tidak pernah mendapatkan giliran CPU.',
        },
      },
      verification: { method: 'cross_source', notes: 'Virtual Memory Paging Concepts' },
      sources: [
        { title: 'Modern Operating Systems (Tanenbaum)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-04-008',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'dns-records',
      difficulty: 'mudah',
      stem: 'Tipe DNS Record manakah yang digunakan untuk memetakan nama domain ke alamat IPv4 server (contoh: `portal.instansi.go.id` diarahkan ke `103.12.34.56`)?',
      options: [
        { option_id: 'a', text: 'AAAA Record' },
        { option_id: 'b', text: 'CNAME Record' },
        { option_id: 'c', text: 'A Record' },
        { option_id: 'd', text: 'MX Record' },
        { option_id: 'e', text: 'PTR Record' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'A Record (Address Record) memetakan nama domain ke alamat IPv4 (32-bit). AAAA Record memetakan ke IPv6 (128-bit). CNAME memetakan alias domain ke domain kanonikal.',
        per_option: {
          a: 'AAAA Record memetakan domain ke alamat IPv6.',
          b: 'CNAME memetakan nama alias domain ke nama domain lain.',
          c: 'Benar; A Record memetakan domain langsung ke alamat IPv4.',
          d: 'MX Record menentukan server mail penerima email.',
          e: 'PTR Record memetakan IP address kembali ke nama domain (reverse DNS).',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'RFC 1035 Domain Names Concepts and Facilities',
      },
      sources: [{ title: "DNS and BIND (O'Reilly)", url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-04-009',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'vlan-trunking',
      difficulty: 'sedang',
      stem: 'Standar protokol industri IEEE yang digunakan untuk menambahkan tag penanda VLAN ID (VLAN tagging) pada frame Ethernet yang melewati sambungan Trunk antar-switch adalah...',
      options: [
        { option_id: 'a', text: 'IEEE 802.11ax' },
        { option_id: 'b', text: 'IEEE 802.1Q' },
        { option_id: 'c', text: 'IEEE 802.3af' },
        { option_id: 'd', text: 'IEEE 802.1X' },
        { option_id: 'e', text: 'IEEE 802.1D' },
      ],
      answer_key: 'b',
      explanation: {
        summary:
          'IEEE 802.1Q (dot1q) adalah standar universal VLAN tagging yang menyisipkan tag 4-byte (memuat VLAN ID 1-4094) ke dalam frame Ethernet agar switch penerima mengetahui segmen VLAN asalnya.',
        per_option: {
          a: 'IEEE 802.11ax adalah standar Wi-Fi 6 nirkabel.',
          b: 'Benar; IEEE 802.1Q adalah standar universal enkapsulasi trunking VLAN.',
          c: 'IEEE 802.3af adalah standar Power over Ethernet (PoE).',
          d: 'IEEE 802.1X adalah standar autentikasi port jaringan (Network Access Control).',
          e: 'IEEE 802.1D adalah standar Spanning Tree Protocol (STP).',
        },
      },
      verification: {
        method: 'cross_source',
        notes: 'IEEE 802.1Q Virtual Bridged Local Area Networks',
      },
      sources: [
        { title: 'CCNA 200-301 Official Cert Guide', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-04-010',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'subnet-broadcast',
      difficulty: 'sedang',
      stem: 'Pada subnet IPv4 `192.168.10.0/24`, alamat manakah yang merupakan alamat broadcast jaringan yang tidak boleh diberikan sebagai IP komputer pegawai?',
      options: [
        { option_id: 'a', text: '192.168.10.0' },
        { option_id: 'b', text: '192.168.10.1' },
        { option_id: 'c', text: '192.168.10.100' },
        { option_id: 'd', text: '192.168.10.254' },
        { option_id: 'e', text: '192.168.10.255' },
      ],
      answer_key: 'e',
      explanation: {
        summary:
          'Pada subnet /24 (netmask 255.255.255.0), alamat terakhir (seluruh bit host bernilai 1) adalah 192.168.10.255 yang dicadangkan sebagai Broadcast Address. Alamat pertama .0 adalah Network Address.',
        per_option: {
          a: '192.168.10.0 adalah Network Address subnet.',
          b: '192.168.10.1 adalah IP host valid pertama (umumnya untuk default gateway).',
          c: '192.168.10.100 adalah IP host valid.',
          d: '192.168.10.254 adalah IP host valid terakhir.',
          e: 'Benar; 192.168.10.255 adalah broadcast address jaringan.',
        },
      },
      verification: { method: 'cross_source', notes: 'Alamat khusus IPv4 RFC 791' },
      sources: [{ title: 'TCP/IP Network Administration', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-04-011',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'linux-systemd',
      difficulty: 'mudah',
      stem: 'Perintah sistem operasi Linux Ubuntu/Debian yang digunakan untuk memastikan sebuah layanan daemon (misal nginx) otomatis berjalan ketika server dinyalakan (booting) adalah...',
      options: [
        { option_id: 'a', text: 'systemctl start nginx' },
        { option_id: 'b', text: 'systemctl status nginx' },
        { option_id: 'c', text: 'systemctl enable nginx' },
        { option_id: 'd', text: 'systemctl restart nginx' },
        { option_id: 'e', text: 'systemctl reload nginx' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          '`systemctl enable` membuat symlink layanan ke target runlevel/booting systemd sehingga layanan otomatis aktif setiap kali server menyala. `start` hanya menjalankan layanan pada sesi berjalan saat ini.',
        per_option: {
          a: 'start hanya menjalankan layanan sekarang tanpa menjamin auto-start saat reboot.',
          b: 'status memeriksa kondisi layanan apakah active/running atau dead.',
          c: 'Benar; enable mengaktifkan auto-start layanan pada saat booting.',
          d: 'restart mematikan lalu menyalakan ulang layanan.',
          e: 'reload membaca ulang berkas konfigurasi tanpa memutus koneksi aktif.',
        },
      },
      verification: { method: 'cross_source', notes: 'Systemd Administration Manual' },
      sources: [{ title: 'Linux Administration Handbook', url: null, accessed_at: '2026-11-08' }],
    },
    {
      question_id: 'q-skb-04-012',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'routing-distance-vector-vs-link-state',
      difficulty: 'sulit',
      stem: 'Protokol routing dinamis interior manakah yang mengadopsi algoritma Link-State (Dijkstra SPF) dan paling umum digunakan pada arsitektur Jaringan Intra Pemerintah skala besar?',
      options: [
        { option_id: 'a', text: 'RIPv2 (Routing Information Protocol)' },
        { option_id: 'b', text: 'BGP (Border Gateway Protocol)' },
        { option_id: 'c', text: 'OSPF (Open Shortest Path First)' },
        { option_id: 'd', text: 'EGP (Exterior Gateway Protocol)' },
        { option_id: 'e', text: 'IGRP (Interior Gateway Routing Protocol)' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'OSPF adalah protokol routing interior berbasis Link-State yang menghitung rute terbaik menggunakan algoritma Shortest Path First (SPF) Dijkstra. RIP berbasis Distance Vector (Bellman-Ford), dan BGP berbasis Path Vector.',
        per_option: {
          a: 'RIPv2 adalah Distance Vector berbasis hop count (maksimal 15 hop).',
          b: 'BGP adalah Exterior Gateway Protocol (Path Vector) untuk antardomain ISP.',
          c: 'Benar; OSPF adalah standar Link-State IGP untuk jaringan enterprise/pemerintah.',
          d: 'EGP adalah pendahulu BGP yang sudah usang.',
          e: 'IGRP adalah protokol lawas proprietary Cisco.',
        },
      },
      verification: { method: 'cross_source', notes: 'RFC 2328 OSPF Version 2' },
      sources: [
        { title: 'Routing TCP/IP Volume 1 (Jeff Doyle)', url: null, accessed_at: '2026-11-08' },
      ],
    },
    {
      question_id: 'q-skb-04-013',
      topic_id: 'skb-it-04-jaringan-os',
      subtopic: 'linux-kill-signal',
      difficulty: 'sedang',
      stem: 'Sinyal Linux (Signal) manakah yang dikirimkan oleh administrator untuk memaksa penghentian langsung suatu proses yang hang (unresponsive) tanpa memberi kesempatan proses menangkap atau mengabaikan sinyal tersebut?',
      options: [
        { option_id: 'a', text: 'SIGTERM (sinyal 15)' },
        { option_id: 'b', text: 'SIGINT (sinyal 2)' },
        { option_id: 'c', text: 'SIGKILL (sinyal 9)' },
        { option_id: 'd', text: 'SIGHUP (sinyal 1)' },
        { option_id: 'e', text: 'SIGSTOP (sinyal 19)' },
      ],
      answer_key: 'c',
      explanation: {
        summary:
          'SIGKILL (sinyal 9) langsung ditangani oleh kernel OS untuk mematikan proses seketika dan tidak dapat ditangkap (catch), diblokir, atau diabaikan oleh program.',
        per_option: {
          a: 'SIGTERM (15) meminta proses berhenti secara anggun (graceful), namun bisa diabaikan jika proses macet.',
          b: 'SIGINT (2) dikirimkan melalui Ctrl+C dari terminal.',
          c: 'Benar; SIGKILL (9) menghentikan proses paksa tanpa kompromi.',
          d: 'SIGHUP (1) memberitahukan disconnect terminal atau memicu reload konfigurasi.',
          e: 'SIGSTOP (19) menjeda eksekusi proses tanpa mematikannya.',
        },
      },
      verification: { method: 'cross_source', notes: 'POSIX Signals Manual' },
      sources: [
        {
          title: 'The Linux Programming Interface (Michael Kerrisk)',
          url: null,
          accessed_at: '2026-11-08',
        },
      ],
    },
  ],
};
