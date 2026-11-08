import type { Session } from '../schema/user-data';
import type { ExamProfile } from '../schema/content';
import type { FormationCategoryEnum } from '../schema/enums';
import { ANALYTICS_CONFIG } from './analytics-config';

/**
 * Aproksimasi erf Abramowitz-Stegun 7.1.26 (galat maksimum <= 1.5e-7).
 * SPEC-ANALYTICS §4.3
 */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x);
  const p = 0.3275911;
  const t = 1 / (1 + p * absX);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const poly = ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t;
  return sign * (1 - poly * Math.exp(-absX * absX));
}

/**
 * Fungsi distribusi kumulatif normal baku Phi(z).
 */
export function normalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export interface CheckStats {
  key: string;
  label: string;
  mu: number;
  sigma_p: number;
  threshold: number;
  delta: number; // mu - threshold
  p_check: number;
  score_range: [number, number]; // [mu - sigma_p, mu + sigma_p]
}

export interface ReadinessAvailable {
  status: 'tersedia';
  category: 'berpeluang' | 'mendekati' | 'belum_siap';
  p_all: number; // Disimpan untuk verifikasi matematis & pengujian
  pembatas: string;
  checks: Record<string, CheckStats>;
  simulations_used: number;
  disclaimer: string;
}

export interface ReadinessInsufficient {
  status: 'data_belum_cukup';
  completed_sims: number;
  required_sims: number;
}

export type ReadinessResult = ReadinessAvailable | ReadinessInsufficient;

/**
 * SPEC-ANALYTICS §4: Penaksir kesiapan lulus passing grade SKD.
 * Menghitung probabilitas per subtes berdasarkan simpangan prediktif.
 * AN-06: Butuh minimal 3 simulasi penuh selesai pada profil yang sama.
 * AN-07: Tidak menampilkan P_all sebagai persentase tunggal kepada pengguna.
 */
export function estimateReadiness(
  sessions: Session[],
  profile: ExamProfile,
  category: typeof FormationCategoryEnum[number] = 'umum',
  config = ANALYTICS_CONFIG
): ReadinessResult {
  // 1. Filter simulasi penuh yang selesai dengan exam_profile_id yang sama
  const matchingSims = sessions
    .filter(
      (s) =>
        s.mode === 'ujian_penuh' &&
        s.status === 'selesai' &&
        s.exam_profile_id === profile.exam_profile_id &&
        s.result !== null
    )
    .sort((a, b) => a.started_at - b.started_at);

  if (matchingSims.length < config.ESTIMATOR_MIN_SIMS) {
    return {
      status: 'data_belum_cukup',
      completed_sims: matchingSims.length,
      required_sims: config.ESTIMATOR_MIN_SIMS,
    };
  }

  // 2. Ambil <= 5 simulasi terbaru
  const recent = matchingSims.slice(-config.ESTIMATOR_MAX_SIMS);
  const n = recent.length;

  // Aturan passing grade untuk kategori formasi
  const catRule = profile.categories.find(
    (r) => r.formation_category === category
  ) || profile.categories[0];

  const checksToPerform: Array<{
    key: 'twk' | 'tiu' | 'tkp' | 'cumulative';
    label: string;
    threshold: number | null;
    maxScore: number;
    extractor: (s: Session) => number;
  }> = [
    {
      key: 'twk',
      label: 'TWK',
      threshold: catRule.thresholds.twk,
      maxScore: profile.subtests.find((st) => st.subtest === 'twk')?.max_score ?? 150,
      extractor: (s) => s.result!.subtest_scores.twk?.score ?? 0,
    },
    {
      key: 'tiu',
      label: 'TIU',
      threshold: catRule.thresholds.tiu,
      maxScore: profile.subtests.find((st) => st.subtest === 'tiu')?.max_score ?? 175,
      extractor: (s) => s.result!.subtest_scores.tiu?.score ?? 0,
    },
    {
      key: 'tkp',
      label: 'TKP',
      threshold: catRule.thresholds.tkp,
      maxScore: profile.subtests.find((st) => st.subtest === 'tkp')?.max_score ?? 225,
      extractor: (s) => s.result!.subtest_scores.tkp?.score ?? 0,
    },
    {
      key: 'cumulative',
      label: 'Nilai Kumulatif',
      threshold: catRule.thresholds.cumulative,
      maxScore: profile.subtests.reduce((acc, st) => acc + st.max_score, 0) || 550,
      extractor: (s) => s.result!.total_score,
    },
  ];

  const checksResult: Record<string, CheckStats> = {};
  let pAll = 1.0;
  let minP = 1.0;
  let pembatasKey = 'twk';

  for (const check of checksToPerform) {
    // Lewati pemeriksaan yang bernilai null pada kategori terpilih (SPEC-CAT §7.3)
    if (check.threshold === null) continue;

    const scores = recent.map(check.extractor);

    // Hitung rata-rata berbobot j = 1..n
    let sumWeight = 0;
    let sumWeightedScore = 0;
    for (let j = 0; j < n; j++) {
      const weight = j + 1;
      sumWeight += weight;
      sumWeightedScore += weight * scores[j];
    }
    const mu = sumWeightedScore / sumWeight;

    // Simpangan baku sampel tak bias (n - 1)
    const unweightedMean = scores.reduce((a, b) => a + b, 0) / n;
    let varianceSum = 0;
    for (const sc of scores) {
      varianceSum += Math.pow(sc - unweightedMean, 2);
    }
    const s = Math.sqrt(varianceSum / (n - 1));

    // Lantai simpangan (SIGMA_FLOOR_RATIO = 4% dari max_score)
    const floor = config.SIGMA_FLOOR_RATIO * check.maxScore;
    const sigmaBase = Math.max(s, floor);

    // Simpangan prediktif: sigma_p = max(s, floor) * sqrt(1 + 1/n)
    const sigmaP = sigmaBase * Math.sqrt(1 + 1 / n);

    // Probabilitas lolos ambang: z = (T - mu) / sigma_p; P = 1 - Phi(z)
    const z = (check.threshold - mu) / sigmaP;
    const pCheck = 1 - normalCdf(z);

    const delta = mu - check.threshold;

    checksResult[check.key] = {
      key: check.key,
      label: check.label,
      mu: Math.round(mu * 100) / 100,
      sigma_p: Math.round(sigmaP * 100) / 100,
      threshold: check.threshold,
      delta: Math.round(delta * 10) / 10,
      p_check: Math.round(pCheck * 10000) / 10000,
      score_range: [
        Math.max(0, Math.round((mu - sigmaP) * 10) / 10),
        Math.min(check.maxScore, Math.round((mu + sigmaP) * 10) / 10),
      ],
    };

    pAll *= pCheck;
    if (pCheck < minP) {
      minP = pCheck;
      pembatasKey = check.key;
    }
  }

  let categoryResult: 'berpeluang' | 'mendekati' | 'belum_siap' = 'belum_siap';
  if (pAll >= config.P_BERPELUANG) {
    categoryResult = 'berpeluang';
  } else if (pAll >= config.P_MENDEKATI) {
    categoryResult = 'mendekati';
  }

  const disclaimer =
    `Perkiraan ini hanya berdasarkan simulasi latihan Anda pada profil ${profile.title} (${profile.valid_year ?? 2024}). ` +
    `Soal latihan bukan soal asli, tingkat kesulitannya tidak dikalibrasi terhadap ujian resmi, dan perkiraan ini tidak memperhitungkan persaingan atau peringkat SKB. Bukan jaminan.`;

  return {
    status: 'tersedia',
    category: categoryResult,
    p_all: Math.round(pAll * 1000) / 1000,
    pembatas: pembatasKey,
    checks: checksResult,
    simulations_used: n,
    disclaimer,
  };
}

