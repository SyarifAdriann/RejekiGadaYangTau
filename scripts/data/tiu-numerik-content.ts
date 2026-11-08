export interface RawNumericQuestionSpec {
  subtopic: string;
  difficulty: 'mudah' | 'sedang' | 'sulit';
  keyLetter: 'a' | 'b' | 'c' | 'd' | 'e';
  stem: string;
  solver_id: string;
  params: Record<string, unknown>;
  distractorDeltas: [number, number, number, number];
  summaryTemplate: string;
  steps: string[];
  anchor: string;
  targetSeconds?: number;
}

export const TIU_NUMERIK_SPECS: Record<string, RawNumericQuestionSpec[]> = {
  'tiu-numerik-01-berhitung-dasar': [
    {
      subtopic: 'operasi-campuran-perkalian',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Berapakah hasil dari (15 x 8) + 30 ?',
      solver_id: 'operasi-campuran',
      params: { a: 15, b: 8, c: 30, op: 'mul_add' },
      distractorDeltas: [-20, 10, -10, 20],
      summaryTemplate: 'Operasi perkalian dikerjakan terlebih dahulu: (15 x 8) = 120, kemudian dijumlahkan dengan 30 menghasilkan 150.',
      steps: [
        'Langkah 1: Selesaikan operasi perkalian: 15 x 8 = 120.',
        'Langkah 2: Tambahkan dengan 30: 120 + 30 = 150.',
        'Langkah 3: Diperoleh jawaban akhir 150.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'operasi-campuran-pengurangan',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Berapakah hasil dari (25 x 6) - 40 ?',
      solver_id: 'operasi-campuran',
      params: { a: 25, b: 6, c: 40, op: 'mul_sub' },
      distractorDeltas: [-20, -10, 10, 20],
      summaryTemplate: 'Operasi perkalian: 25 x 6 = 150. Pengurangan: 150 - 40 = 110.',
      steps: [
        'Langkah 1: Hitung 25 x 6 = 150.',
        'Langkah 2: Kurangkan dengan 40: 150 - 40 = 110.',
        'Langkah 3: Diperoleh nilai 110.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'bilangan-negatif',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Berapakah hasil perhitungan dari -35 - (-50) + 25 ?',
      solver_id: 'bilangan-negatif',
      params: { a: -35, b: -50, c: 25 },
      distractorDeltas: [10, -20, 20, -10],
      summaryTemplate: 'Pengurangan bilangan negatif setara penambahan: -35 + 50 = 15. Lalu 15 + 25 = 40.',
      steps: [
        'Langkah 1: Ubah tanda pengurangan bilangan negatif: -35 - (-50) = -35 + 50 = 15.',
        'Langkah 2: Jumlahkan dengan 25: 15 + 25 = 40.',
        'Langkah 3: Nilai akhir adalah 40.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'pecahan-penjumlahan',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Berapakah nilai desimal dari 3/4 + 1/2 ?',
      solver_id: 'pecahan',
      params: { a: 3, b: 4, c: 1, d: 2 },
      distractorDeltas: [-0.25, -0.5, 0.25, 0.5],
      summaryTemplate: 'Samakan penyebut: 3/4 + 2/4 = 5/4 = 1.25.',
      steps: [
        'Langkah 1: Samakan penyebut pecahan: 3/4 + 2/4.',
        'Langkah 2: Jumlahkan pembilang: 5/4.',
        'Langkah 3: Ubah ke bentuk desimal: 5/4 = 1.25.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'perkalian-desimal',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Berapakah hasil dari perkalian desimal 12.5 x 8 ?',
      solver_id: 'desimal',
      params: { a: 12.5, b: 8 },
      distractorDeltas: [-10, 10, -20, 20],
      summaryTemplate: '12.5 x 8 = 100.',
      steps: [
        'Langkah 1: Hitung 125 x 8 = 1000.',
        'Langkah 2: Letakkan satu angka di belakang koma: 100.0.',
        'Langkah 3: Diperoleh hasil 100.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'persen-dari-nilai',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Berapakah 35% dari 400 ?',
      solver_id: 'persen',
      params: { percent: 35, total: 400 },
      distractorDeltas: [-20, -10, 10, 20],
      summaryTemplate: '35/100 x 400 = 35 x 4 = 140.',
      steps: [
        'Langkah 1: Tulis 35% sebagai 35/100.',
        'Langkah 2: Kalikan dengan 400: (35 x 400) / 100 = 35 x 4.',
        'Langkah 3: Hasil perhitungan adalah 140.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'persen-bertingkat',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Sebuah modal awal sebesar 200 mengalami kenaikan berturut-turut sebesar 10% kemudian 20%. Nilai akhir modal tersebut adalah...',
      solver_id: 'persen-bertingkat',
      params: { base: 200, p1: 10, p2: 20 },
      distractorDeltas: [-24, -14, -4, 16],
      summaryTemplate: 'Nilai akhir = 200 x 1.10 x 1.20 = 220 x 1.20 = 264.',
      steps: [
        'Langkah 1: Kenaikan pertama 10%: 200 x 1.10 = 220.',
        'Langkah 2: Kenaikan kedua 20%: 220 x 1.20 = 264.',
        'Langkah 3: Nilai akhir yang diperoleh adalah 264.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'pangkat-akar',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Berapakah hasil dari 12 kuadrat (12^2) ?',
      solver_id: 'pangkat-akar',
      params: { base: 12, exp: 2 },
      distractorDeltas: [10, -20, 20, -10],
      summaryTemplate: '12 x 12 = 144.',
      steps: [
        'Langkah 1: Kalikan bilangan 12 dengan dirinya sendiri: 12 x 12.',
        'Langkah 2: Diperoleh nilai tepat 144.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'estimasi-perkalian',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Berapakah hasil eksak dari perkalian 49 x 21 ?',
      solver_id: 'estimasi',
      params: { a: 49, b: 21 },
      distractorDeltas: [-20, -9, 9, 20],
      summaryTemplate: '49 x 21 = (50 - 1) x 21 = 1050 - 21 = 1029.',
      steps: [
        'Langkah 1: Gunakan sifat distributif: (50 - 1) x 21.',
        'Langkah 2: Hitung 50 x 21 = 1050 dan 1 x 21 = 21.',
        'Langkah 3: Kurangkan: 1050 - 21 = 1029.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'operasi-campuran-tiga-suku',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Berapakah hasil dari 45 + 55 + 100 ?',
      solver_id: 'operasi-campuran',
      params: { a: 45, b: 55, c: 100, op: 'add' },
      distractorDeltas: [-20, 10, -10, 20],
      summaryTemplate: '(45 + 55) + 100 = 100 + 100 = 200.',
      steps: [
        'Langkah 1: Jumlahkan dua suku pertama: 45 + 55 = 100.',
        'Langkah 2: Jumlahkan dengan suku ketiga: 100 + 100 = 200.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'persen-alokasi-anggaran',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Jika sebuah unit kerja memiliki alokasi pagu sebesar 800 dan 15% di antaranya dialokasikan untuk pemeliharaan jaringan, berapakah nilai pemeliharaan tersebut?',
      solver_id: 'persen',
      params: { percent: 15, total: 800 },
      distractorDeltas: [-20, -10, 10, 20],
      summaryTemplate: '15/100 x 800 = 15 x 8 = 120.',
      steps: [
        'Langkah 1: Tulis persentase dalam bentuk pecahan: 15/100.',
        'Langkah 2: Kalikan: (15 x 800) / 100 = 15 x 8 = 120.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'desimal-perkalian-satuan',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Berapakah hasil dari 4.5 x 16 ?',
      solver_id: 'desimal',
      params: { a: 4.5, b: 16 },
      distractorDeltas: [-12, -8, -4, 8],
      summaryTemplate: '4.5 x 16 = (9/2) x 16 = 9 x 8 = 72.',
      steps: [
        'Langkah 1: Nyatakan 4.5 sebagai 9/2.',
        'Langkah 2: Kalikan dengan 16: (9/2) x 16 = 9 x 8 = 72.'
      ],
      anchor: 'Bab_4#4.2'
    },
    {
      subtopic: 'pangkat-tiga',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Berapakah nilai dari 5 pangkat 3 (5^3) ?',
      solver_id: 'pangkat-akar',
      params: { base: 5, exp: 3 },
      distractorDeltas: [10, -25, 25, -15],
      summaryTemplate: '5 x 5 x 5 = 25 x 5 = 125.',
      steps: [
        'Langkah 1: Hitung 5 x 5 = 25.',
        'Langkah 2: Kalikan kembali dengan 5: 25 x 5 = 125.'
      ],
      anchor: 'Bab_4#4.2'
    }
  ],

  'tiu-numerik-02-deret-angka': [
    {
      subtopic: 'deret-aritmetika-tambah',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Tentukan suku ke-8 dari barisan aritmetika berikut: 7, 12, 17, 22, ...',
      solver_id: 'deret-aritmetika',
      params: { a: 7, b: 5, n: 8 },
      distractorDeltas: [-10, -5, 5, 10],
      summaryTemplate: 'Suku pertama a = 7, beda b = 5. Suku ke-8 = a + 7b = 7 + 7(5) = 7 + 35 = 42.',
      steps: [
        'Langkah 1: Identifikasi suku pertama (a = 7) dan beda (b = 12 - 7 = 5).',
        'Langkah 2: Gunakan rumus suku ke-n: Un = a + (n-1)b.',
        'Langkah 3: Hitung U8 = 7 + (8-1)*5 = 7 + 35 = 42.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-aritmetika-puluhan',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Tentukan suku ke-10 dari barisan: 12, 16, 20, 24, ...',
      solver_id: 'deret-aritmetika',
      params: { a: 12, b: 4, n: 10 },
      distractorDeltas: [4, -4, 8, -8],
      summaryTemplate: 'a = 12, b = 4. U10 = 12 + 9(4) = 12 + 36 = 48.',
      steps: [
        'Langkah 1: a = 12, beda b = 4.',
        'Langkah 2: U10 = 12 + 9 x 4 = 12 + 36 = 48.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-geometri-kali-dua',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Tentukan suku ke-6 dari barisan geometri berikut: 3, 6, 12, 24, ...',
      solver_id: 'deret-geometri',
      params: { a: 3, r: 2, n: 6 },
      distractorDeltas: [-32, 16, -16, 32],
      summaryTemplate: 'a = 3, rasio r = 2. U6 = 3 x 2^(6-1) = 3 x 32 = 96.',
      steps: [
        'Langkah 1: a = 3, rasio r = 6 / 3 = 2.',
        'Langkah 2: U6 = a x r^5 = 3 x 2^5 = 3 x 32 = 96.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-geometri-kali-tiga',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Tentukan suku ke-4 dari barisan: 5, 15, 45, ...',
      solver_id: 'deret-geometri',
      params: { a: 5, r: 3, n: 4 },
      distractorDeltas: [-35, -20, 15, 30],
      summaryTemplate: 'a = 5, r = 3. U4 = 5 x 3^3 = 5 x 27 = 135.',
      steps: [
        'Langkah 1: a = 5, r = 15 / 5 = 3.',
        'Langkah 2: U4 = 5 x 27 = 135.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'selisih-bertingkat-genap',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Tentukan angka berikutnya (suku ke-6) dari barisan: 2, 5, 10, 17, 26, ...',
      solver_id: 'selisih-bertingkat',
      params: { start: 2, initial_step: 3, step_diff: 2, n: 6 },
      distractorDeltas: [-4, -2, 2, 4],
      summaryTemplate: 'Pola selisih: +3, +5, +7, +9, +11. Suku ke-6 = 26 + 11 = 37.',
      steps: [
        'Langkah 1: Cek selisih antarsuku: 5-2=3, 10-5=5, 17-10=7, 26-17=9.',
        'Langkah 2: Selisih bertambah 2 secara konsisten (+3, +5, +7, +9). Selisih berikutnya adalah +11.',
        'Langkah 3: Suku berikutnya = 26 + 11 = 37.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'selisih-bertingkat-tiga',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Tentukan suku ke-5 dari barisan: 4, 6, 11, 19, ...',
      solver_id: 'selisih-bertingkat',
      params: { start: 4, initial_step: 2, step_diff: 3, n: 5 },
      distractorDeltas: [-6, -4, -2, 4],
      summaryTemplate: 'Selisih: +2, +5, +8, +11. Suku ke-5 = 19 + 11 = 30.',
      steps: [
        'Langkah 1: Selisih antarsuku bertingkat: 6-4=2, 11-6=5, 19-11=8 (selisih selalu bertambah 3).',
        'Langkah 2: Selisih berikutnya = 8 + 3 = 11.',
        'Langkah 3: Suku ke-5 = 19 + 11 = 30.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-bergantian-dua-larik',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Perhatikan deret bergantian berikut: 3, 20, 7, 18, 11, 16, ... Tentukan angka ke-7 dari deret tersebut!',
      solver_id: 'deret-bergantian',
      params: { a: 3, b: 20, step_a: 4, step_b: -2, n: 7 },
      distractorDeltas: [2, -2, 4, -4],
      summaryTemplate: 'Larik ganjil (suku 1, 3, 5, 7): 3, 7, 11, ... pola bertambah 4. Suku ke-7 = 11 + 4 = 15.',
      steps: [
        'Langkah 1: Pisahkan deret menjadi dua larik.',
        'Langkah 2: Larik ganjil: 3, 7, 11, ... (+4). Larik genap: 20, 18, 16, ... (-2).',
        'Langkah 3: Suku ke-7 adalah anggota larik ganjil ke-4: 3 + 3(4) = 15.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-bergantian-genap',
      difficulty: 'sulit',
      keyLetter: 'b',
      stem: 'Tentukan suku ke-8 dari deret bergantian berikut: 5, 50, 10, 45, 15, 40, 20, ...',
      solver_id: 'deret-bergantian',
      params: { a: 5, b: 50, step_a: 5, step_b: -5, n: 8 },
      distractorDeltas: [-5, 5, -10, 10],
      summaryTemplate: 'Larik genap (suku 2, 4, 6, 8): 50, 45, 40, ... berkurang 5. Suku ke-8 = 40 - 5 = 35.',
      steps: [
        'Langkah 1: Suku ke-8 adalah anggota larik genap.',
        'Langkah 2: Larik genap: 50, 45, 40, ... (-5).',
        'Langkah 3: Suku ke-8 = 40 - 5 = 35.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-operasi-berganti',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Tentukan suku ke-5 dari barisan yang polanya bergantian dikali 2 lalu ditambah 3: 2, 4, 7, 14, ...',
      solver_id: 'deret-operasi-berulang',
      params: { start: 2, mul: 2, add: 3, n: 5 },
      distractorDeltas: [-3, -1, 3, 5],
      summaryTemplate: 'Pola operasi: 2 x 2 = 4; 4 + 3 = 7; 7 x 2 = 14; 14 + 3 = 17.',
      steps: [
        'Langkah 1: U1 = 2.',
        'Langkah 2: U2 = 2 x 2 = 4. U3 = 4 + 3 = 7. U4 = 7 x 2 = 14.',
        'Langkah 3: U5 = 14 + 3 = 17.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-aritmetika-turun',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Tentukan suku ke-9 dari barisan bilangan berkurang: 100, 93, 86, 79, ...',
      solver_id: 'deret-aritmetika',
      params: { a: 100, b: -7, n: 9 },
      distractorDeltas: [-7, -3, 7, 14],
      summaryTemplate: 'a = 100, b = -7. U9 = 100 + 8(-7) = 100 - 56 = 44.',
      steps: [
        'Langkah 1: Suku pertama a = 100, beda b = -7.',
        'Langkah 2: U9 = 100 + 8 x (-7) = 100 - 56 = 44.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'selisih-bertingkat-enam',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Tentukan suku ke-6 dari deret: 1, 5, 11, 19, 29, ...',
      solver_id: 'selisih-bertingkat',
      params: { start: 1, initial_step: 4, step_diff: 2, n: 6 },
      distractorDeltas: [2, -2, 4, -4],
      summaryTemplate: 'Selisih antarsuku: +4, +6, +8, +10, +12. Suku ke-6 = 29 + 12 = 41.',
      steps: [
        'Langkah 1: Selisih: 5-1=4, 11-5=6, 19-11=8, 29-19=10.',
        'Langkah 2: Selisih bertambah 2. Selisih berikutnya = 10 + 2 = 12.',
        'Langkah 3: Suku ke-6 = 29 + 12 = 41.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-geometri-empat',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Tentukan suku ke-4 dari barisan geometri: 2, 8, 32, ...',
      solver_id: 'deret-geometri',
      params: { a: 2, r: 4, n: 4 },
      distractorDeltas: [-32, -16, 16, 32],
      summaryTemplate: 'a = 2, r = 4. U4 = 2 x 4^3 = 2 x 64 = 128.',
      steps: [
        'Langkah 1: Rasio r = 8 / 2 = 4.',
        'Langkah 2: U4 = 2 x 4^3 = 2 x 64 = 128.'
      ],
      anchor: 'Bab_4#4.3'
    },
    {
      subtopic: 'deret-bergantian-puluhan',
      difficulty: 'sulit',
      keyLetter: 'b',
      stem: 'Tentukan suku ke-6 dari deret bergantian: 10, 100, 20, 90, 30, ...',
      solver_id: 'deret-bergantian',
      params: { a: 10, b: 100, step_a: 10, step_b: -10, n: 6 },
      distractorDeltas: [-10, 10, -20, 20],
      summaryTemplate: 'Larik genap (suku 2, 4, 6): 100, 90, ... (-10). Suku ke-6 = 90 - 10 = 80.',
      steps: [
        'Langkah 1: Suku ke-6 berada pada posisi genap (100, 90, ...).',
        'Langkah 2: Pola larik genap berkurang 10 secara tetap.',
        'Langkah 3: Suku ke-6 = 90 - 10 = 80.'
      ],
      anchor: 'Bab_4#4.3'
    }
  ],

  'tiu-numerik-03-perbandingan-kuantitatif': [
    {
      subtopic: 'rasio-pembagian-tiga-dua',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Jumlah dua bilangan adalah 150. Jika perbandingan kedua bilangan tersebut adalah 3 : 2, berapakah nilai bilangan yang lebih besar?',
      solver_id: 'rasio-pembagian',
      params: { ratio_a: 3, ratio_b: 2, total: 150 },
      distractorDeltas: [-30, -15, 15, 30],
      summaryTemplate: 'Bagian bilangan terbesar = 3 / (3 + 2) x 150 = 3/5 x 150 = 90.',
      steps: [
        'Langkah 1: Total bagian rasio = 3 + 2 = 5 bagian.',
        'Langkah 2: Nilai per bagian = 150 / 5 = 30.',
        'Langkah 3: Nilai bilangan terbesar (3 bagian) = 3 x 30 = 90.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'rasio-pembagian-empat-lima',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Sebuah proyek TI membagi anggaran total 180 juta antara tim pengembang dan tim pengujian dengan rasio 4 : 5. Berapakah anggaran untuk tim pengembang?',
      solver_id: 'rasio-pembagian',
      params: { ratio_a: 4, ratio_b: 5, total: 180 },
      distractorDeltas: [-20, 10, -10, 20],
      summaryTemplate: 'Anggaran tim pengembang = 4 / (4 + 5) x 180 = 4/9 x 180 = 80.',
      steps: [
        'Langkah 1: Total rasio = 4 + 5 = 9.',
        'Langkah 2: Nilai tim pengembang = (4 / 9) x 180 = 80.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'perbandingan-senilai-lima-delapan',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Jika 5 unit workstation membutuhkan alokasi daya listrik sebesar 45 watt, berapakah daya yang dibutuhkan oleh 8 unit workstation yang sejenis?',
      solver_id: 'senilai',
      params: { a1: 5, b1: 45, a2: 8 },
      distractorDeltas: [8, -12, 16, -8],
      summaryTemplate: 'Daya per unit = 45 / 5 = 9 watt. Untuk 8 unit = 8 x 9 = 72 watt.',
      steps: [
        'Langkah 1: Hitung daya per unit workstation: 45 / 5 = 9 watt.',
        'Langkah 2: Kalikan dengan 8 unit: 8 x 9 = 72 watt.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'perbandingan-senilai-belasan',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Sebuah sistem komputasi mampu menyelesaikan pemrosesan 96 berkas dalam waktu 12 menit. Berapa banyak berkas yang dapat diselesaikan dalam waktu 15 menit dengan kecepatan yang sama?',
      solver_id: 'senilai',
      params: { a1: 12, b1: 96, a2: 15 },
      distractorDeltas: [-20, -10, 10, 20],
      summaryTemplate: 'Kecepatan = 96 / 12 = 8 berkas per menit. Dalam 15 menit = 15 x 8 = 120 berkas.',
      steps: [
        'Langkah 1: Kecepatan pemrosesan = 96 / 12 = 8 berkas/menit.',
        'Langkah 2: Dalam 15 menit = 15 x 8 = 120 berkas.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'perbandingan-berbalik-nilai-pekerja',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Sebuah pekerjaan pengujian perangkat lunak dapat diselesaikan oleh 6 orang penguji dalam waktu 20 hari. Jika jumlah penguji ditambah menjadi 8 orang, berapa hari pekerjaan tersebut dapat diselesaikan?',
      solver_id: 'berbalik-nilai',
      params: { a1: 6, b1: 20, a2: 8 },
      distractorDeltas: [-5, -2, 2, 5],
      summaryTemplate: 'Beban kerja = 6 x 20 = 120 orang-hari. Dengan 8 orang = 120 / 8 = 15 hari.',
      steps: [
        'Langkah 1: Perbandingan berbalik nilai: a1 x b1 = a2 x b2.',
        'Langkah 2: 6 x 20 = 8 x b2 => 120 = 8 x b2.',
        'Langkah 3: b2 = 120 / 8 = 15 hari.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'perbandingan-berbalik-nilai-mesin',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Sebanyak 15 unit server dapat memproses migrasi data dalam waktu 24 jam. Jika ditambah sehingga menjadi 18 unit server sejenis, berapa jam waktu migrasi yang dibutuhkan?',
      solver_id: 'berbalik-nilai',
      params: { a1: 15, b1: 24, a2: 18 },
      distractorDeltas: [-4, 4, -8, 8],
      summaryTemplate: 'Total jam-server = 15 x 24 = 360. Dengan 18 server = 360 / 18 = 20 jam.',
      steps: [
        'Langkah 1: 15 x 24 = 18 x t.',
        'Langkah 2: 360 = 18 x t => t = 360 / 18 = 20 jam.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'tabel-persentase-kelulusan',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Dari total 150 pelamar formasi analis sistem, sebanyak 45 orang dinyatakan memenuhi syarat passing grade. Berapakah persentase kelulusan pelamar tersebut?',
      solver_id: 'tabel-persentase',
      params: { part: 45, total: 150 },
      distractorDeltas: [5, -10, 10, -5],
      summaryTemplate: 'Persentase = (45 / 150) x 100% = 30%.',
      steps: [
        'Langkah 1: Hitung perbandingan bagian terhadap total: 45 / 150 = 3/10.',
        'Langkah 2: Ubah ke persentase: (3/10) x 100% = 30%.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'rasio-pembagian-tujuh-tiga',
      difficulty: 'mudah',
      keyLetter: 'e',
      stem: 'Sebanyak 200 unit lisensi perangkat lunak dibagikan kepada Dinas A dan Dinas B dengan rasio 7 : 3. Berapa unit lisensi yang diterima Dinas A?',
      solver_id: 'rasio-pembagian',
      params: { ratio_a: 7, ratio_b: 3, total: 200 },
      distractorDeltas: [-20, -10, -40, 20],
      summaryTemplate: 'Bagian Dinas A = 7 / (7 + 3) x 200 = 7/10 x 200 = 140 unit.',
      steps: [
        'Langkah 1: Total rasio = 7 + 3 = 10 bagian.',
        'Langkah 2: Bagian Dinas A = (7 / 10) x 200 = 140 unit.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'perbandingan-senilai-empat-tujuh',
      difficulty: 'sedang',
      keyLetter: 'd',
      stem: 'Empat unit printer cetak kartu identitas mampu menghasilkan 64 kartu dalam 10 menit. Berapa banyak kartu yang dapat dihasilkan oleh 7 unit printer sejenis dalam waktu yang sama?',
      solver_id: 'senilai',
      params: { a1: 4, b1: 64, a2: 7 },
      distractorDeltas: [-16, -8, 8, 16],
      summaryTemplate: 'Produksi per printer = 64 / 4 = 16 kartu. Untuk 7 printer = 7 x 16 = 112 kartu.',
      steps: [
        'Langkah 1: Produksi per printer = 64 / 4 = 16 kartu.',
        'Langkah 2: Untuk 7 printer = 7 x 16 = 112 kartu.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'perbandingan-berbalik-nilai-sepuluh-dua-puluh-lima',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Sebuah proyek migrasi database dikerjakan oleh 10 programmer dalam waktu 30 hari. Jika pimpinan menginginkan pekerjaan selesai dengan melibatkan 25 programmer, berapa hari waktu yang dibutuhkan?',
      solver_id: 'berbalik-nilai',
      params: { a1: 10, b1: 30, a2: 25 },
      distractorDeltas: [-4, -2, 2, 4],
      summaryTemplate: '10 x 30 = 25 x t => 300 = 25t => t = 12 hari.',
      steps: [
        'Langkah 1: 10 x 30 = 25 x t.',
        'Langkah 2: 300 = 25 x t => t = 12 hari.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'tabel-persentase-dua-ratus-lima-puluh',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Dari 250 tiket aduan kendala teknis yang masuk ke helpdesk, sebanyak 75 tiket terselesaikan dalam waktu kurang dari satu jam. Berapa persentase tiket yang terselesaikan cepat tersebut?',
      solver_id: 'tabel-persentase',
      params: { part: 75, total: 250 },
      distractorDeltas: [-10, 10, -5, 5],
      summaryTemplate: 'Persentase = (75 / 250) x 100% = (3 / 10) x 100% = 30%.',
      steps: [
        'Langkah 1: 75 / 250 = 3/10.',
        'Langkah 2: (3/10) x 100% = 30%.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'perbandingan-senilai-delapan-sebelas',
      difficulty: 'sulit',
      keyLetter: 'a',
      stem: 'Sebanyak 8 router jaringan mampu menangani 120 titik koneksi nirkabel. Berapa banyak titik koneksi yang dapat ditangani oleh 11 router yang berdaya tampung setara?',
      solver_id: 'senilai',
      params: { a1: 8, b1: 120, a2: 11 },
      distractorDeltas: [15, -15, 30, -30],
      summaryTemplate: 'Kapasitas per router = 120 / 8 = 15 titik. Untuk 11 router = 11 x 15 = 165 titik.',
      steps: [
        'Langkah 1: Kapasitas per router = 120 / 8 = 15 titik.',
        'Langkah 2: Untuk 11 router = 11 x 15 = 165 titik.'
      ],
      anchor: 'Bab_4#4.4'
    },
    {
      subtopic: 'perbandingan-berbalik-nilai-dua-belas-dua-puluh',
      difficulty: 'sulit',
      keyLetter: 'e',
      stem: 'Sebuah pekerjaan instalasi kabel fiber optik dapat diselesaikan oleh 12 teknisi dalam 35 hari. Jika ditugaskan 20 teknisi dengan kapasitas setara, berapa hari waktu yang dibutuhkan?',
      solver_id: 'berbalik-nilai',
      params: { a1: 12, b1: 35, a2: 20 },
      distractorDeltas: [-5, -3, -1, 3],
      summaryTemplate: '12 x 35 = 420. Dengan 20 teknisi = 420 / 20 = 21 hari.',
      steps: [
        'Langkah 1: Total beban orang-hari = 12 x 35 = 420.',
        'Langkah 2: Waktu dengan 20 teknisi = 420 / 20 = 21 hari.'
      ],
      anchor: 'Bab_4#4.4'
    }
  ],

  'tiu-numerik-04-soal-cerita': [
    {
      subtopic: 'aritmetika-sosial-keuntungan',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Koperasi instansi membeli perangkat periferal seharga Rp500.000. Jika koperasi menargetkan keuntungan sebesar 20%, berapakah harga jual perangkat tersebut?',
      solver_id: 'harga-diskon-untung-rugi',
      params: { harga_beli: 500000, untung_persen: 20, diskon_persen: 0 },
      distractorDeltas: [-50000, 50000, -100000, 100000],
      summaryTemplate: 'Harga jual = 500.000 + (20% x 500.000) = 500.000 + 100.000 = 600.000.',
      steps: [
        'Langkah 1: Hitung keuntungan: 20% x 500.000 = 100.000.',
        'Langkah 2: Harga jual = Harga beli + Keuntungan = 500.000 + 100.000 = 600.000.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'aritmetika-sosial-laba-dua-puluh-lima',
      difficulty: 'mudah',
      keyLetter: 'c',
      stem: 'Sebuah perangkat periferal dibeli dengan harga Rp400.000 dan dijual kembali dengan keuntungan 25%. Berapakah harga jualnya?',
      solver_id: 'harga-diskon-untung-rugi',
      params: { harga_beli: 400000, untung_persen: 25, diskon_persen: 0 },
      distractorDeltas: [-50000, -25000, 25000, 50000],
      summaryTemplate: 'Harga jual = 400.000 x 1.25 = 500.000.',
      steps: [
        'Langkah 1: Untung = 25% x 400.000 = 100.000.',
        'Langkah 2: Harga jual = 400.000 + 100.000 = 500.000.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'rata-rata-lima-nilai',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Nilai ujian sertifikasi lima peserta diklat IT adalah 80, 85, 90, 75, dan 95. Berapakah nilai rata-rata kelima peserta tersebut?',
      solver_id: 'rata-rata',
      params: { values: [80, 85, 90, 75, 95] },
      distractorDeltas: [5, -5, 10, -10],
      summaryTemplate: 'Total nilai = 80 + 85 + 90 + 75 + 95 = 425. Rata-rata = 425 / 5 = 85.',
      steps: [
        'Langkah 1: Jumlahkan seluruh nilai: 80 + 85 + 90 + 75 + 95 = 425.',
        'Langkah 2: Bagi dengan banyaknya peserta (5): 425 / 5 = 85.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'rata-rata-empat-nilai',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Skor performa kuartalan empat server adalah 70, 78, 82, dan 90. Berapakah skor performa rata-rata keempat server tersebut?',
      solver_id: 'rata-rata',
      params: { values: [70, 78, 82, 90] },
      distractorDeltas: [-4, -2, 2, 4],
      summaryTemplate: 'Total = 70 + 78 + 82 + 90 = 320. Rata-rata = 320 / 4 = 80.',
      steps: [
        'Langkah 1: Total skor = 70 + 78 + 82 + 90 = 320.',
        'Langkah 2: Rata-rata = 320 / 4 = 80.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'kecepatan-jarak-waktu-sembilan-puluh-menit',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Sebuah mobil dinas melaju dengan kecepatan rata-rata 60 km/jam selama 90 menit. Berapakah jarak total yang ditempuh mobil tersebut?',
      solver_id: 'kecepatan-jarak-waktu',
      params: { v: 60, t_menit: 90 },
      distractorDeltas: [-15, 15, -30, 30],
      summaryTemplate: 'Waktu = 90 menit = 1.5 jam. Jarak = 60 km/jam x 1.5 jam = 90 km.',
      steps: [
        'Langkah 1: Konversikan menit ke jam: 90 menit = 1.5 jam.',
        'Langkah 2: Jarak = Kecepatan x Waktu = 60 x 1.5 = 90 km.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'kecepatan-jarak-waktu-empat-puluh-lima-menit',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Seorang kurir dokumen dinas mengendarai sepeda motor dengan kecepatan rata-rata 80 km/jam selama 45 menit. Berapakah jarak yang ditempuh?',
      solver_id: 'kecepatan-jarak-waktu',
      params: { v: 80, t_menit: 45 },
      distractorDeltas: [-10, -5, 5, 10],
      summaryTemplate: 'Waktu = 45 menit = 3/4 jam. Jarak = 80 x 3/4 = 60 km.',
      steps: [
        'Langkah 1: 45 menit = 45/60 jam = 3/4 jam.',
        'Langkah 2: Jarak = 80 x 3/4 = 60 km.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'produktivitas-kerja-gabungan-delapan-hari',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Programmer A dapat menyelesaikan sebuah modul dalam 12 hari, sedangkan Programmer B dapat menyelesaikannya dalam 24 hari. Jika keduanya bekerja bersama-sama, berapa hari modul tersebut akan selesai?',
      solver_id: 'pekerjaan-produktivitas',
      params: { t1: 12, t2: 24 },
      distractorDeltas: [4, -2, 6, -4],
      summaryTemplate: '1/t = 1/12 + 1/24 = 3/24 = 1/8 => t = 8 hari.',
      steps: [
        'Langkah 1: Produktivitas gabungan: 1/12 + 1/24 = 2/24 + 1/24 = 3/24 = 1/8.',
        'Langkah 2: Waktu gabungan t = 8 hari.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'produktivitas-kerja-gabungan-dua-belas-hari',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Mesin pencetak A menyelesaikan pencetakan formulir dalam 20 menit, sedangkan mesin B dalam 30 menit. Jika kedua mesin bekerja bersama, berapa menit waktu yang dibutuhkan?',
      solver_id: 'pekerjaan-produktivitas',
      params: { t1: 20, t2: 30 },
      distractorDeltas: [-4, -2, 3, 5],
      summaryTemplate: '1/t = 1/20 + 1/30 = 5/60 = 1/12 => t = 12 menit.',
      steps: [
        'Langkah 1: 1/20 + 1/30 = 3/60 + 2/60 = 5/60 = 1/12.',
        'Langkah 2: Waktu gabungan t = 12 menit.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'persamaan-umur-lima-tiga',
      difficulty: 'sulit',
      keyLetter: 'b',
      stem: 'Selisih umur kakak dan adik adalah 6 tahun. Jika perbandingan umur kakak dan adik saat ini adalah 5 : 3, berapakah umur kakak?',
      solver_id: 'umur',
      params: { selisih: 6, rasio_a: 5, rasio_b: 3 },
      distractorDeltas: [-3, 3, -6, 6],
      summaryTemplate: 'Selisih rasio = 5 - 3 = 2 bagian = 6 tahun => 1 bagian = 3 tahun. Umur kakak (5 bagian) = 5 x 3 = 15 tahun.',
      steps: [
        'Langkah 1: Selisih rasio = 5 - 3 = 2 bagian.',
        'Langkah 2: 2 bagian = 6 tahun => 1 bagian = 3 tahun.',
        'Langkah 3: Umur kakak = 5 x 3 = 15 tahun.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'persamaan-umur-tiga-satu',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Selisih umur ayah dan anak adalah 8 tahun saat rasio umur mereka 3 : 1 (dalam perumpamaan skenario). Berapakah umur yang lebih tua?',
      solver_id: 'umur',
      params: { selisih: 8, rasio_a: 3, rasio_b: 1 },
      distractorDeltas: [-4, -2, 2, 4],
      summaryTemplate: 'Selisih rasio = 3 - 1 = 2 bagian = 8 => 1 bagian = 4. Nilai umur yang lebih tua = 3 x 4 = 12.',
      steps: [
        'Langkah 1: Selisih rasio = 3 - 1 = 2.',
        'Langkah 2: 1 bagian = 8 / 2 = 4.',
        'Langkah 3: Nilai = 3 x 4 = 12.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'campuran-dua-larutan',
      difficulty: 'sulit',
      keyLetter: 'd',
      stem: 'Sebanyak 20 liter larutan berkonsentrasi 30% dicampur dengan 30 liter larutan berkonsentrasi 40%. Berapakah persentase konsentrasi larutan campuran tersebut?',
      solver_id: 'campuran-sederhana',
      params: { v1: 20, c1: 30, v2: 30, c2: 40 },
      distractorDeltas: [-4, -2, 2, 4],
      summaryTemplate: 'Konsentrasi = (20 x 30 + 30 x 40) / (20 + 30) = (600 + 1200) / 50 = 1800 / 50 = 36%.',
      steps: [
        'Langkah 1: Total zat terlarut = (20 x 30) + (30 x 40) = 600 + 1200 = 1800.',
        'Langkah 2: Total volume = 20 + 30 = 50 liter.',
        'Langkah 3: Konsentrasi campuran = 1800 / 50 = 36%.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'kecepatan-jarak-waktu-delapan-puluh-menit',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Sebuah kendaraan dinas melaju dengan kecepatan 75 km/jam selama 80 menit. Berapakah jarak total yang berhasil ditempuh?',
      solver_id: 'kecepatan-jarak-waktu',
      params: { v: 75, t_menit: 80 },
      distractorDeltas: [10, -10, 20, -20],
      summaryTemplate: '80 menit = 80/60 jam = 4/3 jam. Jarak = 75 x (4/3) = 100 km.',
      steps: [
        'Langkah 1: Konversikan 80 menit = 4/3 jam.',
        'Langkah 2: Jarak = 75 x (4/3) = 100 km.'
      ],
      anchor: 'Bab_4#4.5'
    },
    {
      subtopic: 'produktivitas-kerja-gabungan-sepuluh-hari',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Dua orang staf teknis A dan B bekerja bersama memasang jaringan kabel. Staf A dapat menyelesaikan sendiri dalam 15 jam, staf B dalam 30 jam. Berapa jam waktu penyelesaian jika keduanya bekerja bersama?',
      solver_id: 'pekerjaan-produktivitas',
      params: { t1: 15, t2: 30 },
      distractorDeltas: [-3, -1, 2, 4],
      summaryTemplate: '1/t = 1/15 + 1/30 = 3/30 = 1/10 => t = 10 jam.',
      steps: [
        'Langkah 1: 1/15 + 1/30 = 2/30 + 1/30 = 3/30 = 1/10.',
        'Langkah 2: Waktu gabungan t = 10 jam.'
      ],
      anchor: 'Bab_4#4.5'
    }
  ]
};

console.log('[tiu-numerik-content] Data TIU Numerik siap.');
