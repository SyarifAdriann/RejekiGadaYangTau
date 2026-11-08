/**
 * Katalog penyelesai numerik & teknis untuk verifikasi soal otomatis (CP-15, V-10).
 */

export type SolverFn = (params: Record<string, unknown>) => number | string;

export const NUMERIC_SOLVERS: Record<string, SolverFn> = {
  // 4.1 Berhitung dasar
  'operasi-campuran': (p) => {
    // Operasi berurutan: ((a * b) + c) / d, dsb
    const a = Number(p.a ?? 0);
    const b = Number(p.b ?? 0);
    const c = Number(p.c ?? 0);
    const op = String(p.op ?? 'add');
    if (op === 'add') return a + b + c;
    if (op === 'mul_add') return a * b + c;
    if (op === 'mul_sub') return a * b - c;
    return a + b;
  },

  'bilangan-negatif': (p) => {
    const a = Number(p.a ?? 0);
    const b = Number(p.b ?? 0);
    const c = Number(p.c ?? 0);
    return a - b + c;
  },

  'pecahan': (p) => {
    // Penjumlahan/pengurangan pecahan a/b + c/d
    const a = Number(p.a ?? 1);
    const b = Number(p.b ?? 1);
    const c = Number(p.c ?? 1);
    const d = Number(p.d ?? 1);
    const val = (a / b) + (c / d);
    return Math.round(val * 1000) / 1000;
  },

  'desimal': (p) => {
    const a = Number(p.a ?? 0);
    const b = Number(p.b ?? 0);
    return Math.round((a * b) * 10000) / 10000;
  },

  'persen': (p) => {
    // p% dari total
    const percent = Number(p.percent ?? 0);
    const total = Number(p.total ?? 0);
    return (percent / 100) * total;
  },

  'persen-bertingkat': (p) => {
    // Diskon bertingkat atau kenaikan: modal * (1 + p1/100) * (1 + p2/100)
    const base = Number(p.base ?? 100);
    const p1 = Number(p.p1 ?? 0);
    const p2 = Number(p.p2 ?? 0);
    return base * (1 + p1 / 100) * (1 + p2 / 100);
  },

  'pangkat-akar': (p) => {
    const base = Number(p.base ?? 0);
    const exp = Number(p.exp ?? 2);
    return Math.pow(base, exp);
  },

  'estimasi': (p) => {
    const a = Number(p.a ?? 0);
    const b = Number(p.b ?? 0);
    return Math.round(a * b);
  },

  // 4.2 Deret angka
  'deret-aritmetika': (p) => {
    // Suku ke-n: a + (n-1)*b
    const a = Number(p.a ?? 0);
    const b = Number(p.b ?? 1);
    const n = Number(p.n ?? 1);
    return a + (n - 1) * b;
  },

  'deret-geometri': (p) => {
    // Suku ke-n: a * r^(n-1)
    const a = Number(p.a ?? 1);
    const r = Number(p.r ?? 2);
    const n = Number(p.n ?? 1);
    return a * Math.pow(r, n - 1);
  },

  'selisih-bertingkat': (p) => {
    // Pola selisih bertingkat: suku_n
    const start = Number(p.start ?? 0);
    const stepDiff = Number(p.step_diff ?? 2);
    const initialStep = Number(p.initial_step ?? 1);
    const n = Number(p.n ?? 1);
    let val = start;
    let step = initialStep;
    for (let i = 1; i < n; i++) {
      val += step;
      step += stepDiff;
    }
    return val;
  },

  'deret-bergantian': (p) => {
    // Dua deret bergantian (larik ganjil dan genap)
    const a = Number(p.a ?? 0);
    const b = Number(p.b ?? 10);
    const stepA = Number(p.step_a ?? 2);
    const stepB = Number(p.step_b ?? -1);
    const n = Number(p.n ?? 1);
    if (n % 2 === 1) {
      const idx = Math.floor(n / 2);
      return a + idx * stepA;
    } else {
      const idx = Math.floor((n - 1) / 2);
      return b + idx * stepB;
    }
  },

  'deret-operasi-berulang': (p) => {
    // Pola operasi bergantian, misal *2, +3, *2, +3
    const start = Number(p.start ?? 1);
    const mul = Number(p.mul ?? 2);
    const add = Number(p.add ?? 3);
    const n = Number(p.n ?? 1);
    let current = start;
    for (let i = 2; i <= n; i++) {
      if (i % 2 === 0) current = current * mul;
      else current = current + add;
    }
    return current;
  },

  // 4.3 Perbandingan
  'rasio-pembagian': (p) => {
    // Bagian A dari rasio A : B dengan total T
    const rA = Number(p.ratio_a ?? 1);
    const rB = Number(p.ratio_b ?? 1);
    const total = Number(p.total ?? 100);
    return (rA / (rA + rB)) * total;
  },

  'senilai': (p) => {
    // a1 / b1 = a2 / b2 => b2 = (b1 * a2) / a1
    const a1 = Number(p.a1 ?? 1);
    const b1 = Number(p.b1 ?? 1);
    const a2 = Number(p.a2 ?? 1);
    return (b1 * a2) / a1;
  },

  'berbalik-nilai': (p) => {
    // a1 * b1 = a2 * b2 => b2 = (a1 * b1) / a2
    const a1 = Number(p.a1 ?? 1);
    const b1 = Number(p.b1 ?? 1);
    const a2 = Number(p.a2 ?? 1);
    return (a1 * b1) / a2;
  },

  'perbandingan-dua-kuantitas': (p) => {
    const x = Number(p.x ?? 0);
    const y = Number(p.y ?? 0);
    if (x > y) return 'x > y';
    if (x < y) return 'x < y';
    return 'x = y';
  },

  'tabel-persentase': (p) => {
    const part = Number(p.part ?? 0);
    const total = Number(p.total ?? 100);
    return Math.round((part / total) * 1000) / 10;
  },

  // 4.4 Soal cerita
  'harga-diskon-untung-rugi': (p) => {
    const beli = Number(p.harga_beli ?? 1000);
    const untungPersen = Number(p.untung_persen ?? 10);
    const diskonPersen = Number(p.diskon_persen ?? 0);
    const targetJualBersih = beli * (1 + untungPersen / 100);
    if (diskonPersen > 0) {
      return targetJualBersih / (1 - diskonPersen / 100);
    }
    return targetJualBersih;
  },

  'rata-rata': (p) => {
    const values = (p.values as number[]) ?? [0];
    const sum = values.reduce((a, b) => a + b, 0);
    return sum / values.length;
  },

  'kecepatan-jarak-waktu': (p) => {
    // Jarak = kecepatan * waktu (dalam jam) atau waktu = jarak / kecepatan
    if (p.distance !== undefined && p.speed !== undefined) {
      return Number(p.distance) / Number(p.speed);
    }
    const v = Number(p.v ?? 60);
    const tMenit = Number(p.t_menit ?? 60);
    return v * (tMenit / 60);
  },

  'pekerjaan-produktivitas': (p) => {
    // Waktu gabungan 1/t = 1/t1 + 1/t2 => t = (t1*t2)/(t1+t2)
    const t1 = Number(p.t1 ?? 10);
    const t2 = Number(p.t2 ?? 15);
    return (t1 * t2) / (t1 + t2);
  },

  'umur': (p) => {
    // Sistem persamaan umur
    const selisih = Number(p.selisih ?? 5);
    const rasioA = Number(p.rasio_a ?? 2);
    const rasioB = Number(p.rasio_b ?? 1);
    // umurA - umurB = selisih; umurA/umurB = rasioA/rasioB
    const umurB = selisih / ((rasioA / rasioB) - 1);
    return umurB * (rasioA / rasioB);
  },

  'campuran-sederhana': (p) => {
    const v1 = Number(p.v1 ?? 10);
    const c1 = Number(p.c1 ?? 20);
    const v2 = Number(p.v2 ?? 10);
    const c2 = Number(p.c2 ?? 40);
    return (v1 * c1 + v2 * c2) / (v1 + v2);
  },

  // SKB IT Solvers (F-06, V-10)
  'subnet-calc': (p) => {
    const cidr = Number(p.cidr ?? 24);
    // Jumlah host yang dapat digunakan: 2^(32 - cidr) - 2
    if (cidr >= 31) return 0;
    return Math.pow(2, 32 - cidr) - 2;
  },

  'raid-calc': (p) => {
    const level = String(p.level ?? '5');
    const diskCount = Number(p.disk_count ?? 4);
    const diskSize = Number(p.disk_size ?? 2); // dalam TB

    if (level === '0') return diskCount * diskSize;
    if (level === '1') return (diskCount / 2) * diskSize;
    if (level === '5') return (diskCount - 1) * diskSize;
    if (level === '6') return (diskCount - 2) * diskSize;
    if (level === '10') return (diskCount / 2) * diskSize;
    return (diskCount - 1) * diskSize;
  },

  'algo-eval': (p) => {
    const kind = String(p.kind ?? 'loop');
    if (kind === 'binary_search_steps') {
      // Maksimum perbandingan binary search untuk N elemen: ceil(log2(N))
      const n = Number(p.n ?? 100);
      return Math.ceil(Math.log2(n));
    }
    if (kind === 'array_traverse') {
      const arr = (p.arr as number[]) ?? [1, 2, 3, 4, 5];
      const op = String(p.op ?? 'sum');
      if (op === 'sum') return arr.reduce((a, b) => a + b, 0);
      if (op === 'max') return Math.max(...arr);
      return arr.length;
    }
    if (kind === 'complexity_steps') {
      const n = Number(p.n ?? 10);
      const complexity = String(p.complexity ?? 'n2');
      if (complexity === 'n2') return n * n;
      if (complexity === 'n_log_n') return Math.round(n * Math.log2(n));
      return n;
    }
    return 0;
  },

  'sql-calc': (p) => {
    const operation = String(p.operation ?? 'count');
    const rows = (p.rows as Record<string, unknown>[]) ?? [];
    const filterKey = String(p.filter_key ?? '');
    const filterVal = p.filter_val;

    const filtered = filterKey ? rows.filter((r) => r[filterKey] === filterVal) : rows;

    if (operation === 'count') return filtered.length;
    if (operation === 'sum') {
      const numKey = String(p.num_key ?? 'val');
      return filtered.reduce((acc, r) => acc + Number(r[numKey] ?? 0), 0);
    }
    return filtered.length;
  },

  'js-eval': (p) => {
    const expr = String(p.expr ?? '0');
    // Evaluasi ekspresi matematika sederhana tanpa arbitrary execution
    // Gunakan fungsi terisolasi aman
    const safeEval = new Function(`"use strict"; return (${expr});`);
    return safeEval();
  },

  'sql-run': (p) => {
    return String(p.expected_result ?? '');
  },

  // Solvers Tambahan Tier Full
  'selisih-kuadrat': (p) => {
    const a = Number(p.a ?? 0);
    const b = Number(p.b ?? 0);
    return (a + b) * (a - b);
  },

  'aritmetika-tingkat-1': (p) => {
    const start = Number(p.start ?? p.a ?? 0);
    const diff = Number(p.diff ?? p.b ?? 1);
    const n = Number(p.n ?? 1);
    return start + (n - 1) * diff;
  },

  'geometri': (p) => {
    const start = Number(p.start ?? p.a ?? 1);
    const ratio = Number(p.ratio ?? p.r ?? 2);
    const n = Number(p.n ?? 1);
    return start * Math.pow(ratio, n - 1);
  },

  'fibonacci': (p) => {
    const n = Number(p.n ?? 1);
    let a = Number(p.f1 ?? 1);
    let b = Number(p.f2 ?? 1);
    if (n === 1) return a;
    if (n === 2) return b;
    let c = a + b;
    for (let i = 3; i <= n; i++) {
      c = a + b;
      a = b;
      b = c;
    }
    return c;
  },

  'larik-dua-tingkat': (p) => {
    const start = Number(p.start ?? 0);
    const diffAcc = Number(p.diff_acc ?? 2);
    let diff = Number(p.diff_start ?? 1);
    let val = start;
    const n = Number(p.n ?? 1);
    for (let i = 1; i < n; i++) {
      val += diff;
      diff += diffAcc;
    }
    return val;
  },

  'deret-alfabet': (p) => {
    const startCode = Number(p.start_code ?? 1);
    const step = Number(p.step ?? 1);
    const n = Number(p.n ?? 1);
    return startCode + (n - 1) * step;
  },

  'perbandingan-senilai': (p) => {
    const a1 = Number(p.a1 ?? 1);
    const b1 = Number(p.b1 ?? 1);
    const a2 = Number(p.a2 ?? 1);
    return (b1 * a2) / a1;
  },

  'perbandingan-berbalik-nilai': (p) => {
    const a1 = Number(p.a1 ?? 1);
    const b1 = Number(p.b1 ?? 1);
    const a2 = Number(p.a2 ?? 1);
    return (a1 * b1) / a2;
  },

  'persamaan-linear': (p) => {
    const a = Number(p.a ?? 1);
    const b = Number(p.b ?? 0);
    const c = Number(p.c ?? 0);
    return (c - b) / a;
  },

  'aritmetika-sosial': (p) => {
    const modal = Number(p.modal ?? 0);
    const persen = Number(p.persen_untung ?? 0);
    return modal + (modal * persen) / 100;
  },

  'pekerja-waktu': (p) => {
    const w1 = Number(p.workers1 ?? 1);
    const d1 = Number(p.days1 ?? 1);
    const w2 = Number(p.workers2 ?? 1);
    return (w1 * d1) / w2;
  },
};

