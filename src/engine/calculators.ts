import type { ExamProfile, FormationCategoryRule } from '../schema/content';
import type { FormationCategory } from '../schema/enums';
import { evaluateCategory } from './exam-profile';

export class CalcValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CalcValidationError';
  }
}

/**
 * Pembulatan setengah-naik (half-up rounding) ke N tempat desimal menggunakan integer arithmetic.
 * Menghindari bug floating point JavaScript (misal 179.994 -> 179.99).
 */
export function roundHalfUp(value: number, decimals: number = 2): number {
  const factor = 10 ** decimals;
  // Tambahkan epsilon mikro untuk memitigasi representasi biner float
  const sign = value < 0 ? -1 : 1;
  const absVal = Math.abs(value);
  return (sign * Math.floor(absVal * factor + 0.5)) / factor;
}

export interface SkdCalcInput {
  twk_correct?: number;
  tiu_correct?: number;
  tkp_score?: number;
  twk_score?: number;
  tiu_score?: number;
}

export interface SkdCalcOutput {
  subtests: {
    twk: { score: number; max_score: number; correct: number | null };
    tiu: { score: number; max_score: number; correct: number | null };
    tkp: { score: number; max_score: number; correct: null };
  };
  total_score: number;
  total_max: number;
  categories: {
    formation_category: FormationCategory;
    met: boolean;
    checks: {
      key: 'twk' | 'tiu' | 'tkp' | 'cumulative';
      threshold: number;
      value: number;
      pass: boolean;
    }[];
    special_warning?: boolean;
  }[];
}

/**
 * Menghitung skor SKD dari input jawaban benar/skor dan mengevaluasi seluruh kategori formasi (SC §10.2).
 */
export function calcSkd(input: SkdCalcInput, profile: ExamProfile): SkdCalcOutput {
  const twkConfig = profile.subtests.find((s) => s.subtest === 'twk');
  const tiuConfig = profile.subtests.find((s) => s.subtest === 'tiu');
  const tkpConfig = profile.subtests.find((s) => s.subtest === 'tkp');

  if (!twkConfig || !tiuConfig || !tkpConfig) {
    throw new CalcValidationError(
      'Profil ujian tidak memiliki konfigurasi lengkap untuk subtes SKD.'
    );
  }

  // Hitung TWK
  let twkScore = 0;
  let twkCorrect: number | null = null;
  if (input.twk_score !== undefined) {
    if (input.twk_score < 0 || input.twk_score > twkConfig.max_score) {
      throw new CalcValidationError(
        `Skor TWK (${input.twk_score}) melebihi batas 0..${twkConfig.max_score}.`
      );
    }
    twkScore = input.twk_score;
    twkCorrect = Math.floor(twkScore / (twkConfig.points_per_correct ?? 5));
  } else if (input.twk_correct !== undefined) {
    if (input.twk_correct < 0 || input.twk_correct > twkConfig.question_count) {
      throw new CalcValidationError(
        `Jumlah benar TWK (${input.twk_correct}) melebihi batas 0..${twkConfig.question_count}.`
      );
    }
    twkCorrect = input.twk_correct;
    twkScore = twkCorrect * (twkConfig.points_per_correct ?? 5);
  }

  // Hitung TIU
  let tiuScore = 0;
  let tiuCorrect: number | null = null;
  if (input.tiu_score !== undefined) {
    if (input.tiu_score < 0 || input.tiu_score > tiuConfig.max_score) {
      throw new CalcValidationError(
        `Skor TIU (${input.tiu_score}) melebihi batas 0..${tiuConfig.max_score}.`
      );
    }
    tiuScore = input.tiu_score;
    tiuCorrect = Math.floor(tiuScore / (tiuConfig.points_per_correct ?? 5));
  } else if (input.tiu_correct !== undefined) {
    if (input.tiu_correct < 0 || input.tiu_correct > tiuConfig.question_count) {
      throw new CalcValidationError(
        `Jumlah benar TIU (${input.tiu_correct}) melebihi batas 0..${tiuConfig.question_count}.`
      );
    }
    tiuCorrect = input.tiu_correct;
    tiuScore = tiuCorrect * (tiuConfig.points_per_correct ?? 5);
  }

  // Hitung TKP
  let tkpScore = 0;
  if (input.tkp_score !== undefined) {
    if (input.tkp_score < 0 || input.tkp_score > tkpConfig.max_score) {
      throw new CalcValidationError(
        `Skor TKP (${input.tkp_score}) melebihi batas 0..${tkpConfig.max_score}.`
      );
    }
    tkpScore = input.tkp_score;
  }

  const totalScore = twkScore + tiuScore + tkpScore;
  const totalMax = twkConfig.max_score + tiuConfig.max_score + tkpConfig.max_score;

  const mockSessionResult = {
    subtest_scores: {
      twk: {
        score: twkScore,
        max_score: twkConfig.max_score,
        question_count: twkConfig.question_count,
        answered: 0,
        blank: 0,
        correct: twkCorrect,
      },
      tiu: {
        score: tiuScore,
        max_score: tiuConfig.max_score,
        question_count: tiuConfig.question_count,
        answered: 0,
        blank: 0,
        correct: tiuCorrect,
      },
      tkp: {
        score: tkpScore,
        max_score: tkpConfig.max_score,
        question_count: tkpConfig.question_count,
        answered: 0,
        blank: 0,
        correct: null,
      },
    },
    total_score: totalScore,
  };

  const categories = profile.categories.map((catRule: FormationCategoryRule) =>
    evaluateCategory(mockSessionResult, catRule)
  );

  return {
    subtests: {
      twk: { score: twkScore, max_score: twkConfig.max_score, correct: twkCorrect },
      tiu: { score: tiuScore, max_score: tiuConfig.max_score, correct: tiuCorrect },
      tkp: { score: tkpScore, max_score: tkpConfig.max_score, correct: null },
    },
    total_score: totalScore,
    total_max: totalMax,
    categories,
  };
}

/**
 * Menghitung kuota peserta SKB (maks 3x kebutuhan jabatan) (SC §10.3, K-09).
 */
export function skbQuota(vacancy: number, profile?: ExamProfile): number {
  if (vacancy <= 0) {
    throw new CalcValidationError('Kebutuhan formasi (vacancy) harus bilangan bulat positif ≥ 1.');
  }
  const ratio = profile?.skb_selection?.max_ratio_of_vacancy ?? 3;
  return vacancy * ratio;
}

export interface CandidateParticipant {
  id: string;
  name: string;
  twk: number;
  tiu: number;
  tkp: number;
  total?: number;
}

export interface RankedParticipant extends CandidateParticipant {
  rank: number;
  total: number;
  passes_category: boolean;
  in_quota: boolean;
  is_tied_at_cutoff: boolean;
}

/**
 * Simulasi pemeringkatan SKD untuk kelulusan ke SKB (SC §10.3, K-14, K-15).
 * Urutan tie-break: Total SKD -> TKP -> TIU -> TWK.
 */
export function rankSkbParticipants(
  participants: CandidateParticipant[],
  vacancy: number,
  categoryRule: FormationCategoryRule,
  profile?: ExamProfile
): {
  ranked: RankedParticipant[];
  quota: number;
  has_tie_at_cutoff: boolean;
} {
  const quota = skbQuota(vacancy, profile);

  // 1. Lengkapi total & evaluasi kategori
  const evaluated = participants.map((p) => {
    const total = p.total ?? p.twk + p.tiu + p.tkp;
    const catResult = evaluateCategory(
      {
        subtest_scores: {
          twk: {
            score: p.twk,
            max_score: 150,
            question_count: 30,
            answered: 30,
            blank: 0,
            correct: null,
          },
          tiu: {
            score: p.tiu,
            max_score: 175,
            question_count: 35,
            answered: 35,
            blank: 0,
            correct: null,
          },
          tkp: {
            score: p.tkp,
            max_score: 225,
            question_count: 45,
            answered: 45,
            blank: 0,
            correct: null,
          },
        },
        total_score: total,
      },
      categoryRule
    );
    return {
      ...p,
      total,
      passes_category: catResult.met,
    };
  });

  // 2. Filter yang memenuhi kategori (SC §10.3 butir 1)
  const passing = evaluated.filter((p) => p.passes_category);
  const failing = evaluated.filter((p) => !p.passes_category);

  // 3. Urutkan peserta passing: Total desc -> TKP desc -> TIU desc -> TWK desc
  passing.sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    if (b.tkp !== a.tkp) return b.tkp - a.tkp;
    if (b.tiu !== a.tiu) return b.tiu - a.tiu;
    return b.twk - a.twk;
  });

  // Urutkan juga failing untuk kerapian daftar di bawah
  failing.sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    if (b.tkp !== a.tkp) return b.tkp - a.tkp;
    if (b.tiu !== a.tiu) return b.tiu - a.tiu;
    return b.twk - a.twk;
  });

  // 4. Deteksi apakah ada nilai seri identik pada batas peringkat (cutoff)
  // Cutoff adalah elemen ke-quota (indeks quota - 1)
  let hasTieAtCutoff = false;
  const cutoffIndex = quota - 1;

  if (passing.length > quota && cutoffIndex >= 0) {
    const cutoffParticipant = passing[cutoffIndex];
    const nextParticipant = passing[cutoffIndex + 1];

    if (
      cutoffParticipant.total === nextParticipant.total &&
      cutoffParticipant.tkp === nextParticipant.tkp &&
      cutoffParticipant.tiu === nextParticipant.tiu &&
      cutoffParticipant.twk === nextParticipant.twk
    ) {
      hasTieAtCutoff = true;
    }
  }

  const ranked: RankedParticipant[] = [];

  // Berikan ranking untuk peserta passing
  passing.forEach((p, idx) => {
    const rank = idx + 1;
    const inQuota = rank <= quota;
    let isTiedAtCutoff = false;

    if (hasTieAtCutoff && cutoffIndex >= 0) {
      const cutoffParticipant = passing[cutoffIndex];
      if (
        p.total === cutoffParticipant.total &&
        p.tkp === cutoffParticipant.tkp &&
        p.tiu === cutoffParticipant.tiu &&
        p.twk === cutoffParticipant.twk
      ) {
        isTiedAtCutoff = true;
      }
    }

    ranked.push({
      ...p,
      rank,
      passes_category: true,
      in_quota: inQuota,
      is_tied_at_cutoff: isTiedAtCutoff,
    });
  });

  // Tambahkan peserta yang tidak lulus PG
  failing.forEach((p, idx) => {
    ranked.push({
      ...p,
      rank: passing.length + idx + 1,
      passes_category: false,
      in_quota: false,
      is_tied_at_cutoff: false,
    });
  });

  return {
    ranked,
    quota,
    has_tie_at_cutoff: hasTieAtCutoff,
  };
}

/**
 * Komponen SKB untuk perhitungan nilai akhir
 */
export interface SkbComponentScore {
  code: string;
  score: number; // Skala 0..100 atau 0..skor_maks
  weight_in_skb: number; // Bobot komponen di dalam SKB (0..1)
}

/**
 * Menghitung nilai akhir seleksi CPNS (40% SKD + 60% SKB) menggunakan aritmetika integer berskala (SC §10.1, SC-21).
 * skd_score: skala asli SKD (0..550) atau skala 0..100?
 * Perhatikan K-10, K-11, K-12, K-13, K-16 pada SPEC-CAT:
 * K-10: SKD 380, SKB 420, bobot 0.4 / 0.6 => Nilai akhir 404.00 (380*0.4 + 420*0.6 = 152 + 252 = 404)
 * K-13: SKD 333.33, SKB 77.77, bobot 0.4 / 0.6 => 179.99 (133.332 + 46.662 = 179.994 -> 179.99)
 * K-16: SKD 400; CAT 80 (0.5), assessment 70 (0.25), praktik 90 (0.25)
 *       SKB = 80*0.5 + 70*0.25 + 90*0.25 = 80.00
 *       Final = 400*0.4 + 80*0.6 = 160 + 48 = 208.00
 */
export function calcFinal(
  skdScore: number,
  skbInput: number | SkbComponentScore[],
  options?: {
    skd_weight?: number;
    skb_weight?: number;
  }
): {
  skd_score: number;
  skb_score: number;
  final_score: number;
  steps: {
    skd_component: number;
    skb_component: number;
  };
} {
  const skdWeight = options?.skd_weight ?? 0.4;
  const skbWeight = options?.skb_weight ?? 0.6;

  // 1. Hitung total nilai SKB
  let skbScore = 0;
  if (typeof skbInput === 'number') {
    skbScore = skbInput;
  } else {
    // Komponen SKB: centi-poin dan basis-point
    let totalSkbCenti = 0;
    for (const comp of skbInput) {
      const compCenti = Math.round(comp.score * 100);
      const weightBp = Math.round(comp.weight_in_skb * 10000);
      totalSkbCenti += (compCenti * weightBp) / 10000;
    }
    skbScore = roundHalfUp(totalSkbCenti / 100, 2);
  }

  // 2. Aritmetika berskala: skor dikali 100, bobot dikali 10.000
  const skdCenti = Math.round(skdScore * 100);
  const skbCenti = Math.round(skbScore * 100);
  const skdBp = Math.round(skdWeight * 10000);
  const skbBp = Math.round(skbWeight * 10000);

  const skdContributionCenti = (skdCenti * skdBp) / 10000;
  const skbContributionCenti = (skbCenti * skbBp) / 10000;

  const finalCentiRaw = (skdContributionCenti + skbContributionCenti) / 100;
  const finalScore = roundHalfUp(finalCentiRaw, 2);

  return {
    skd_score: skdScore,
    skb_score: skbScore,
    final_score: finalScore,
    steps: {
      skd_component: roundHalfUp(skdContributionCenti / 100, 2),
      skb_component: roundHalfUp(skbContributionCenti / 100, 2),
    },
  };
}

export type FinalTieBreakField =
  'skd_cumulative' | 'tkp' | 'tiu' | 'twk' | 'ipk' | 'usia_tertinggi';

export interface FinalTieBreakCandidate {
  skd_cumulative: number;
  tkp: number;
  tiu: number;
  twk: number;
  ipk?: number;
  usia_hari?: number; // umur dalam hari
}

/**
 * Membandingkan 2 kandidat saat nilai akhir sama (SC §10.4, UT-CAL-10).
 * Urutan default: SKD kumulatif -> TKP -> TIU -> TWK -> IPK -> Usia.
 * Mengembalikan > 0 jika a lebih tinggi, < 0 jika b lebih tinggi, 0 jika seri sempurna.
 */
export function compareTieBreak(
  a: FinalTieBreakCandidate,
  b: FinalTieBreakCandidate,
  order: FinalTieBreakField[] = ['skd_cumulative', 'tkp', 'tiu', 'twk', 'ipk', 'usia_tertinggi']
): number {
  for (const field of order) {
    if (field === 'skd_cumulative') {
      if (a.skd_cumulative !== b.skd_cumulative) return a.skd_cumulative - b.skd_cumulative;
    } else if (field === 'tkp') {
      if (a.tkp !== b.tkp) return a.tkp - b.tkp;
    } else if (field === 'tiu') {
      if (a.tiu !== b.tiu) return a.tiu - b.tiu;
    } else if (field === 'twk') {
      if (a.twk !== b.twk) return a.twk - b.twk;
    } else if (field === 'ipk') {
      const ipkA = a.ipk ?? 0;
      const ipkB = b.ipk ?? 0;
      if (ipkA !== ipkB) return ipkA - ipkB;
    } else if (field === 'usia_tertinggi') {
      const usiaA = a.usia_hari ?? 0;
      const usiaB = b.usia_hari ?? 0;
      if (usiaA !== usiaB) return usiaA - usiaB;
    }
  }
  return 0;
}
