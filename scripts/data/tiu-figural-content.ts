import type { RawQuestionItem } from './twk-content';
import type { FiguralSpec } from '../gen-figural';

export interface RawFiguralQuestionSpec extends RawQuestionItem {
  figuralSpec: FiguralSpec;
  figuralMeta: {
    pattern_type: string;
    transformations: string[];
    shape_count: number;
    rotation_degrees: number | null;
    reflection_axis: 'horizontal' | 'vertikal' | 'diagonal' | null;
    generator_id: string;
    generator_seed: number;
    rule_count: 1 | 2 | 3;
  };
}

export const TIU_FIGURAL_SPECS: Record<string, RawFiguralQuestionSpec[]> = {
  'tiu-figural-01-transformasi': [
    {
      subtopic: 'rotasi-searah-jarum-jam',
      difficulty: 'mudah',
      keyLetter: 'a',
      stem: 'Perhatikan gambar bentuk geometris berikut. Manakah pilihan yang menunjukkan hasil rotasi 90 derajat searah jarum jam dari gambar stimulus?',
      correctAnswer: 'Bentuk geometris yang mengalami perputaran tepat 90 derajat searah jarum jam dengan orientasi elemen konsisten',
      distractors: [
        'Bentuk geometris yang mengalami pencerminan horizontal terbalik',
        'Bentuk geometris yang mengalami rotasi 180 derajat terbalik',
        'Bentuk geometris yang mengalami pengecilan ukuran skala elemen',
        'Bentuk geometris yang kehilangan elemen titik aksen sudut'
      ],
      summary: 'Rotasi 90 derajat searah jarum jam memindahkan setiap sudut persegi dan titik aksennya ke kuadran berikutnya secara konsisten.',
      perOptionExp: {
        a: 'Pilihan A menunjukkan posisi rotasi 90 derajat searah jarum jam yang tepat.',
        b: 'Pilihan B adalah hasil pencerminan, bukan rotasi.',
        c: 'Pilihan C adalah hasil rotasi 180 derajat.',
        d: 'Pilihan D mengalami distorsi ukuran bentuk.',
        e: 'Pilihan E mengalami penghilangan elemen titik acuan.'
      },
      anchor: 'Bab_5#5.4',
      figuralSpec: {
        id: 'fig-tiu-09-006',
        pattern_type: 'analogi',
        shape: 'square',
        rotation_deg: 90,
        dots_count: 2,
        fill: 'solid'
      },
      figuralMeta: {
        pattern_type: 'rotasi',
        transformations: ['rotasi 90 derajat searah jarum jam'],
        shape_count: 1,
        rotation_degrees: 90,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 301,
        rule_count: 1
      }
    },
    {
      subtopic: 'pencerminan-vertikal',
      difficulty: 'sedang',
      keyLetter: 'c',
      stem: 'Manakah di antara pilihan berikut yang merupakan hasil pencerminan terhadap garis cermin vertikal dari gambar stimulus?',
      correctAnswer: 'Bentuk segitiga dengan posisi titik aksen yang bertukar sisi kiri dan kanan secara simetris',
      distractors: [
        'Bentuk segitiga yang berputar 180 derajat terbalik',
        'Bentuk segitiga yang tidak mengalami perubahan posisi elemen',
        'Bentuk segitiga dengan perubahan arsiran menjadi bergaris miring',
        'Bentuk segitiga yang bertransformasi menjadi bentuk segi empat'
      ],
      summary: 'Pencerminan vertikal menukar posisi elemen kiri ke kanan dan kanan ke kiri sementara posisi atas-bawah tetap.',
      perOptionExp: {
        a: 'Pilihan A mengalami rotasi 180 derajat, bukan refleksi vertikal.',
        b: 'Pilihan B tidak mengalami transformasi refleksi.',
        c: 'Pilihan C mencerminkan pembalikan sumbu vertikal secara simetris sempurna.',
        d: 'Pilihan D mengubah pola arsiran yang tidak diamanatkan stimulus.',
        e: 'Pilihan E mengubah jenis poligon dasar.'
      },
      anchor: 'Bab_5#5.4',
      figuralSpec: {
        id: 'fig-tiu-09-007',
        pattern_type: 'analogi',
        shape: 'triangle',
        rotation_deg: 0,
        dots_count: 3,
        fill: 'none'
      },
      figuralMeta: {
        pattern_type: 'pencerminan',
        transformations: ['pencerminan terhadap sumbu vertikal'],
        shape_count: 1,
        rotation_degrees: null,
        reflection_axis: 'vertikal',
        generator_id: 'gen-figural-v1',
        generator_seed: 302,
        rule_count: 1
      }
    },
    {
      subtopic: 'rotasi-dan-penambahan',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Perhatikan gambar stimulus. Tentukan pilihan gambar yang mengalami rotasi 45 derajat berlawanan arah jarum jam dan bertambah satu titik elemen!',
      correctAnswer: 'Bentuk bintang yang berputar 45 derajat berlawanan jarum jam disertai penambahan satu titik elemen di sisi luar',
      distractors: [
        'Bentuk bintang yang tidak berputar namun jumlah titik berkurang satu',
        'Bentuk bintang yang berputar 90 derajat searah jarum jam tanpa penambahan titik',
        'Bentuk bintang yang mengalami perubahan menjadi bentuk lingkaran utuh',
        'Bentuk bintang yang terbalik 180 derajat dengan titik bergeser ke tengah'
      ],
      summary: 'Kombinasi dua aturan (rule_count = 2): perputaran 45 derajat berlawanan arah jarum jam dan penambahan satu titik elemen.',
      perOptionExp: {
        a: 'Pilihan A tidak memenuhi aturan rotasi dan justru mengurangi elemen.',
        b: 'Pilihan B memenuhi kedua aturan transformasi: rotasi 45 derajat dan penambahan 1 titik.',
        c: 'Pilihan C hanya menerapkan rotasi yang salah arah tanpa penambahan titik.',
        d: 'Pilihan D mengubah bentuk dasar poligon secara tidak sah.',
        e: 'Pilihan E mengalami pergeseran posisi elemen di luar aturan.'
      },
      anchor: 'Bab_5#5.4',
      figuralSpec: {
        id: 'fig-tiu-09-008',
        pattern_type: 'analogi',
        shape: 'star',
        rotation_deg: 315,
        dots_count: 4,
        fill: 'solid'
      },
      figuralMeta: {
        pattern_type: 'kombinasi_rotasi_elemen',
        transformations: ['rotasi 45 derajat berlawanan jarum jam', 'penambahan 1 titik'],
        shape_count: 1,
        rotation_degrees: 315,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 303,
        rule_count: 2
      }
    },
    {
      subtopic: 'inversi-warna-rotasi',
      difficulty: 'sulit',
      keyLetter: 'd',
      stem: 'Pilihlah gambar yang merupakan hasil transformasi inversi warna (dari solid menjadi transparan) disertai rotasi 180 derajat dari gambar stimulus!',
      correctAnswer: 'Bentuk palang (cross) transparan bergaris tepi yang berputar 180 derajat',
      distractors: [
        'Bentuk palang solid yang tidak mengalami rotasi maupun inversi warna',
        'Bentuk palang solid yang hanya berputar 90 derajat searah jarum jam',
        'Bentuk palang transparan yang hanya berputar 45 derajat',
        'Bentuk lingkaran transparan yang kehilangan kedua garis sumbu'
      ],
      summary: 'Aturan transformasi ganda: perubahan isi (inversi warna solid -> none) dan rotasi 180 derajat.',
      perOptionExp: {
        a: 'Pilihan A sama sekali tidak mengalami transformasi.',
        b: 'Pilihan B tidak melakukan inversi warna dan sudut rotasinya salah.',
        c: 'Pilihan C sudut rotasinya tidak mencapai 180 derajat.',
        d: 'Pilihan D memenuhi kedua aturan transformasi secara sempurna.',
        e: 'Pilihan E mengalami perubahan bentuk bentuk dasar.'
      },
      anchor: 'Bab_5#5.4',
      figuralSpec: {
        id: 'fig-tiu-09-009',
        pattern_type: 'analogi',
        shape: 'cross',
        rotation_deg: 180,
        dots_count: 0,
        fill: 'none'
      },
      figuralMeta: {
        pattern_type: 'inversi_dan_rotasi',
        transformations: ['inversi warna isi', 'rotasi 180 derajat'],
        shape_count: 1,
        rotation_degrees: 180,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 304,
        rule_count: 2
      }
    }
  ],

  'tiu-figural-02-serial-atribut': [
    {
      subtopic: 'serial-penambahan-titik',
      difficulty: 'mudah',
      keyLetter: 'b',
      stem: 'Perhatikan serial gambar berikut (berturut-turut memiliki 1, 2, 3 titik). Gambar kelanjutan serial berikutnya yang tepat adalah...',
      correctAnswer: 'Bentuk geometris yang memiliki tepat 4 titik terdistribusi merata di sekeliling lingkaran',
      distractors: [
        'Bentuk geometris yang tetap memiliki 3 titik seperti gambar sebelumnya',
        'Bentuk geometris yang memiliki 5 titik melompati urutan serial',
        'Bentuk geometris yang tidak memiliki titik sama sekali',
        'Bentuk geometris yang mengalami perubahan warna menjadi hitam pekat tanpa titik'
      ],
      summary: 'Serial penambahan aritmetika linear titik: n + 1 pada setiap langkah berikutnya (1, 2, 3, maka berikutnya 4).',
      perOptionExp: {
        a: 'Pilihan A stagnan dan tidak melanjutkan pola penambahan deret.',
        b: 'Pilihan B melanjutkan serial secara tepat dengan jumlah 4 titik.',
        c: 'Pilihan C melompati satu bilangan deret (5 titik).',
        d: 'Pilihan D menghapus seluruh elemen titik deret.',
        e: 'Pilihan E mengubah atribut warna tanpa melanjutkan deret titik.'
      },
      anchor: 'Bab_5#5.5',
      figuralSpec: {
        id: 'fig-tiu-10-006',
        pattern_type: 'serial',
        shape: 'circle',
        rotation_deg: 0,
        dots_count: 4,
        fill: 'none'
      },
      figuralMeta: {
        pattern_type: 'serial_atribut',
        transformations: ['penambahan titik bertahap (+1)'],
        shape_count: 1,
        rotation_degrees: 0,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 305,
        rule_count: 1
      }
    },
    {
      subtopic: 'serial-rotasi-bertahap-45',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Perhatikan serial rotasi bentuk persegi (0 derajat, 45 derajat, 90 derajat, 135 derajat). Tentukan gambar berikutnya pada serial tersebut!',
      correctAnswer: 'Bentuk persegi yang berputar mencapai posisi 180 derajat',
      distractors: [
        'Bentuk persegi yang kembali ke posisi awal 0 derajat',
        'Bentuk persegi yang berputar 270 derajat melompati pola',
        'Bentuk persegi yang mengecil ukurannya hingga setengah skala',
        'Bentuk lingkaran yang menggantikan bentuk persegi'
      ],
      summary: 'Pola rotasi bertahap konstan: +45 derajat pada setiap langkah. Setelah 135 derajat adalah 180 derajat.',
      perOptionExp: {
        a: 'Pilihan A melanjutkan rotasi konstan +45 derajat menjadi 180 derajat.',
        b: 'Pilihan B melompat mundur ke posisi 0 derajat.',
        c: 'Pilihan C melompat terlalu jauh ke 270 derajat.',
        d: 'Pilihan D mengubah skala ukuran yang bukan merupakan pola serial.',
        e: 'Pilihan E mengubah poligon dasar.'
      },
      anchor: 'Bab_5#5.5',
      figuralSpec: {
        id: 'fig-tiu-10-007',
        pattern_type: 'serial',
        shape: 'square',
        rotation_deg: 180,
        dots_count: 1,
        fill: 'solid'
      },
      figuralMeta: {
        pattern_type: 'serial_rotasi',
        transformations: ['rotasi konstan +45 derajat'],
        shape_count: 1,
        rotation_degrees: 180,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 306,
        rule_count: 1
      }
    },
    {
      subtopic: 'serial-tukar-isi-dan-rotasi',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Dalam suatu serial, elemen mengalami perputaran 90 derajat sekaligus bergantian isi (solid, none, solid, none). Gambar ke-5 dari serial tersebut adalah...',
      correctAnswer: 'Bentuk segitiga berputar 360/0 derajat dengan isi kembali menjadi solid',
      distractors: [
        'Bentuk segitiga berputar 270 derajat dengan isi tetap none',
        'Bentuk segitiga berputar 180 derajat dengan isi bergaris miring',
        'Bentuk lingkaran dengan isi none tanpa sudut rotasi',
        'Bentuk persegi transparan dengan dua titik hitam'
      ],
      summary: 'Langkah ke-5: rotasi 4 x 90 = 360/0 derajat, dan isi ganjil (1=solid, 2=none, 3=solid, 4=none, 5=solid).',
      perOptionExp: {
        a: 'Pilihan A salah sudut rotasi dan salah status isi.',
        b: 'Pilihan B jenis isi tidak sesuai pola bergantian biner.',
        c: 'Pilihan C memenuhi kedua aturan serial pada posisi suku ke-5: rotasi 0 derajat dan isi solid.',
        d: 'Pilihan D mengubah bentuk segitiga menjadi lingkaran.',
        e: 'Pilihan E mengubah jenis poligon.'
      },
      anchor: 'Bab_5#5.5',
      figuralSpec: {
        id: 'fig-tiu-10-008',
        pattern_type: 'serial',
        shape: 'triangle',
        rotation_deg: 0,
        dots_count: 0,
        fill: 'solid'
      },
      figuralMeta: {
        pattern_type: 'serial_ganda',
        transformations: ['rotasi 90 derajat', 'alternasi isi biner'],
        shape_count: 1,
        rotation_degrees: 0,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 307,
        rule_count: 2
      }
    },
    {
      subtopic: 'serial-titik-sudut-berkurang',
      difficulty: 'sedang',
      keyLetter: 'e',
      stem: 'Perhatikan serial pengurangan titik sudut (5 titik, 4 titik, 3 titik, 2 titik). Gambar berikutnya yang melengkapi serial adalah...',
      correctAnswer: 'Bentuk geometris dengan tersisa tepat 1 titik aksen',
      distractors: [
        'Bentuk geometris yang kembali memiliki 5 titik penuh',
        'Bentuk geometris yang memiliki 3 titik kembali',
        'Bentuk geometris yang tidak memiliki titik sama sekali',
        'Bentuk geometris dengan 2 titik yang membesar ukurannya'
      ],
      summary: 'Serial pengurangan linear: n - 1 (5, 4, 3, 2, maka berikutnya tersisa 1 titik).',
      perOptionExp: {
        a: 'Pilihan A melompat kembali ke awal tanpa siklus yang jelas.',
        b: 'Pilihan B berlawanan arah dengan tren pengurangan.',
        c: 'Pilihan C melompati angka 1 langsung ke 0.',
        d: 'Pilihan D mempertahankan 2 titik dengan mengubah ukuran.',
        e: 'Pilihan E tepat melanjutkan pengurangan serial menjadi 1 titik.'
      },
      anchor: 'Bab_5#5.5',
      figuralSpec: {
        id: 'fig-tiu-10-009',
        pattern_type: 'serial',
        shape: 'star',
        rotation_deg: 0,
        dots_count: 1,
        fill: 'none'
      },
      figuralMeta: {
        pattern_type: 'serial_pengurangan',
        transformations: ['pengurangan titik bertahap (-1)'],
        shape_count: 1,
        rotation_degrees: 0,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 308,
        rule_count: 1
      }
    }
  ],

  'tiu-figural-03-analogi-matriks-berbeda': [
    {
      subtopic: 'analogi-bentuk-proporsional',
      difficulty: 'mudah',
      keyLetter: 'd',
      stem: 'Bentuk A (lingkaran putih) berubah menjadi Bentuk B (lingkaran hitam berotasi 45 derajat). Jika Bentuk C adalah persegi putih, maka Bentuk D yang analogis adalah...',
      correctAnswer: 'Persegi hitam yang berotasi 45 derajat',
      distractors: [
        'Persegi putih yang tidak berotasi sama sekali',
        'Lingkaran hitam yang berotasi 90 derajat',
        'Segitiga hitam tanpa rotasi sudut',
        'Persegi putih yang berotasi 180 derajat'
      ],
      summary: 'Aturan analogi: A ke B mengalami pengisian warna hitam dan rotasi 45 derajat. Aturan yang sama diterapkan dari C ke D.',
      perOptionExp: {
        a: 'Pilihan A tidak menerapkan transformasi warna maupun rotasi.',
        b: 'Pilihan B mengubah bentuk dasar persegi menjadi lingkaran.',
        c: 'Pilihan C mengubah bentuk menjadi segitiga.',
        d: 'Pilihan D menerapkan kedua aturan analogi pada persegi: warna hitam dan rotasi 45 derajat.',
        e: 'Pilihan E salah warna isi dan salah derajat rotasi.'
      },
      anchor: 'Bab_5#5.6',
      figuralSpec: {
        id: 'fig-tiu-11-006',
        pattern_type: 'analogi',
        shape: 'square',
        rotation_deg: 45,
        dots_count: 0,
        fill: 'solid'
      },
      figuralMeta: {
        pattern_type: 'analogi_bentuk',
        transformations: ['inversi warna ke solid', 'rotasi 45 derajat'],
        shape_count: 1,
        rotation_degrees: 45,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 309,
        rule_count: 2
      }
    },
    {
      subtopic: 'matriks-2x2-atribut',
      difficulty: 'sedang',
      keyLetter: 'a',
      stem: 'Dalam matriks 2x2, baris 1 terdiri atas segitiga kosong dan segitiga dengan 2 titik. Baris 2 terdiri atas lingkaran kosong dan kotak tanda tanya. Gambar pengganti tanda tanya adalah...',
      correctAnswer: 'Lingkaran dengan tepat 2 titik di sekelilingnya',
      distractors: [
        'Segitiga dengan 3 titik di sekelilingnya',
        'Lingkaran kosong tanpa titik apapun',
        'Persegi dengan 2 titik di sekelilingnya',
        'Lingkaran hitam pekat tanpa titik'
      ],
      summary: 'Hubungan horizontal: bentuk pada kolom 2 adalah bentuk pada kolom 1 yang ditambah 2 titik.',
      perOptionExp: {
        a: 'Pilihan A konsisten dengan aturan baris 2: mempertahankan bentuk lingkaran dan menambah 2 titik.',
        b: 'Pilihan B salah bentuk dasar dan salah jumlah titik.',
        c: 'Pilihan C tidak menambahkan 2 titik sesuai aturan kolom 2.',
        d: 'Pilihan D salah bentuk dasar poligon.',
        e: 'Pilihan E mengubah warna isi dan tidak memiliki titik.'
      },
      anchor: 'Bab_5#5.6',
      figuralSpec: {
        id: 'fig-tiu-11-007',
        pattern_type: 'matriks',
        shape: 'circle',
        rotation_deg: 0,
        dots_count: 2,
        fill: 'none'
      },
      figuralMeta: {
        pattern_type: 'matriks_2x2',
        transformations: ['penambahan atribut 2 titik pada kolom kedua'],
        shape_count: 1,
        rotation_degrees: 0,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 310,
        rule_count: 1
      }
    },
    {
      subtopic: 'ketidaksamaan-gambar',
      difficulty: 'sedang',
      keyLetter: 'b',
      stem: 'Di antara lima gambar geometris pilihan di bawah ini, empat di antaranya memiliki sifat simetri lipat horizontal dan vertikal, sedangkan satu gambar TIDAK memilikinya. Pilihlah gambar yang berbeda tersebut!',
      correctAnswer: 'Bentuk segitiga siku-siku asimetris yang tidak memiliki sumbu simetri ganda',
      distractors: [
        'Bentuk persegi sempurna dengan simetri lipat lengkap',
        'Bentuk lingkaran sempurna dengan simetri lipat tak hingga',
        'Bentuk palang (cross) simetris sumbu horizontal dan vertikal',
        'Bentuk bintang beraturan dengan simetri lipat ganda'
      ],
      summary: 'Prinsip ketidaksamaan: mencari anomali bentuk yang tidak memenuhi karakteristik umum kelompok (simetri ganda).',
      perOptionExp: {
        a: 'Persegi memiliki simetri lipat horizontal dan vertikal.',
        b: 'Segitiga siku-siku tidak memiliki simetri lipat ganda, sehingga merupakan gambar yang berbeda (ketidaksamaan).',
        c: 'Lingkaran memiliki simetri lipat sempurna pada semua sumbu.',
        d: 'Palang memiliki simetri lipat horizontal dan vertikal.',
        e: 'Bintang beraturan memiliki sumbu simetri berulang.'
      },
      anchor: 'Bab_5#5.6',
      figuralSpec: {
        id: 'fig-tiu-11-008',
        pattern_type: 'ketidaksamaan',
        shape: 'triangle',
        rotation_deg: 45,
        dots_count: 1,
        fill: 'solid'
      },
      figuralMeta: {
        pattern_type: 'ketidaksamaan',
        transformations: ['asimetri sumbu ganda'],
        shape_count: 1,
        rotation_degrees: 45,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 311,
        rule_count: 1
      }
    },
    {
      subtopic: 'analogi-penukaran-elemen',
      difficulty: 'sulit',
      keyLetter: 'c',
      stem: 'Pada analogi figur: Bentuk A (persegi besar berisi lingkaran kecil hitam) menjadi Bentuk B (lingkaran besar berisi persegi kecil hitam). Jika Bentuk C adalah segitiga besar berisi bintang kecil hitam, maka Bentuk D adalah...',
      correctAnswer: 'Bintang besar yang di dalamnya memuat segitiga kecil hitam',
      distractors: [
        'Segitiga besar yang di dalamnya memuat lingkaran kecil hitam',
        'Bintang besar yang di dalamnya tetap memuat bintang kecil',
        'Persegi besar yang di dalamnya memuat segitiga kecil hitam',
        'Bintang kecil hitam tanpa bentuk pembungkus luar'
      ],
      summary: 'Aturan analogi penukaran hierarki: elemen luar dan elemen dalam bertukar posisi ukuran dan fungsi wadah.',
      perOptionExp: {
        a: 'Pilihan A memasukkan elemen lingkaran yang tidak ada dalam stimulus C.',
        b: 'Pilihan B tidak menukar elemen dalam dengan elemen luar.',
        c: 'Pilihan C menukar secara sempurna: bintang menjadi bentuk luar besar, dan segitiga menjadi elemen dalam kecil hitam.',
        d: 'Pilihan D salah bentuk luar (menggunakan persegi).',
        e: 'Pilihan E menghilangkan bentuk pembungkus luar.'
      },
      anchor: 'Bab_5#5.6',
      figuralSpec: {
        id: 'fig-tiu-11-009',
        pattern_type: 'analogi',
        shape: 'star',
        rotation_deg: 0,
        dots_count: 3,
        fill: 'none'
      },
      figuralMeta: {
        pattern_type: 'analogi_inversi_posisi',
        transformations: ['pertukaran hierarki bentuk luar dan dalam'],
        shape_count: 2,
        rotation_degrees: 0,
        reflection_axis: null,
        generator_id: 'gen-figural-v1',
        generator_seed: 312,
        rule_count: 2
      }
    }
  ]
};

console.log('[tiu-figural-content] Data TIU Figural siap.');
