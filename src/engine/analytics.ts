import type { Attempt, Session } from '../schema/user-data';
import type { Clock } from './timer';
import { ANALYTICS_CONFIG } from './analytics-config';

const defaultClock: Clock = {
  now: () => Date.now(),
};

export interface QuestionActiveMeta {
  key_revision: number;
  status?: string;
  retired?: boolean;
}

/**
 * Aturan AN-01: Memeriksa apakah Attempt layak diperhitungkan dalam analitik akurasi & kelemahan.
 */
export function eligibleAttempt(
  attempt: Attempt,
  question: QuestionActiveMeta | null | undefined
): boolean {
  if (!question) return false;
  if (question.retired || question.status === 'retired') return false;
  if (attempt.key_revision < question.key_revision) return false;
  const eligibleModes = ['latihan', 'ujian_penuh', 'mini_test', 'diagnostik', 'kuis_penguasaan'];
  if (!eligibleModes.includes(attempt.mode)) return false;
  return true;
}

export interface TopicAccuracyResult {
  acc: number;
  n: number;
  n_eff: number;
  cukup_data: boolean;
  raw_acc: number | null;
}

/**
 * SPEC-ANALYTICS §2.2: Akurasi topik dihaluskan (smoothed) dengan prior bayesian dan bobot kekinian.
 */
export function topicAccuracy(
  attempts: Attempt[],
  topicId: string,
  clock: Clock = defaultClock,
  config = ANALYTICS_CONFIG
): TopicAccuracyResult {
  const topicAttempts = attempts.filter((a) => a.topic_id === topicId);
  const n = topicAttempts.length;

  if (n === 0) {
    return {
      acc: 0.5,
      n: 0,
      n_eff: 0,
      cukup_data: false,
      raw_acc: null,
    };
  }

  const now = clock.now();
  let weightedSum = 0;
  let nEff = 0;
  let rawSum = 0;

  for (const a of topicAttempts) {
    const ageDays = Math.max(0, Math.floor((now - a.answered_at) / (86400 * 1000)));
    const weight = Math.pow(0.5, ageDays / config.HALF_LIFE_DAYS);
    const p = Math.max(0, Math.min(1, a.performance_ratio));
    weightedSum += weight * p;
    nEff += weight;
    rawSum += p;
  }

  const acc = (weightedSum + config.PRIOR_ALPHA) / (nEff + config.PRIOR_ALPHA + config.PRIOR_BETA);
  const cukupData = n >= config.N_MIN_TOPIC;
  const rawAcc = rawSum / n;

  return {
    acc,
    n,
    n_eff: nEff,
    cukup_data: cukupData,
    raw_acc: rawAcc,
  };
}

/**
 * SPEC-ANALYTICS §2.3: Akurasi mentah tanpa prior & tanpa bobot usia.
 */
export function calculateRawAccuracy(attempts: Attempt[]): number | null {
  if (attempts.length === 0) return null;
  const sum = attempts.reduce((acc, a) => acc + Math.max(0, Math.min(1, a.performance_ratio)), 0);
  return sum / attempts.length;
}

/**
 * SPEC-ANALYTICS §2.5: Menghitung porsi kepentingan topik terhadap nilai akhir.
 * Bobot standar equal_per_topic dihitung proporsional dari konfigurasi profil.
 */
export function calculateTopicImportance(
  topicCounts: { twk: number; tiu: number; tkp: number; skb?: number },
  profileQuestions: { twk: number; tiu: number; tkp: number; total: number },
  skdWeight = 0.4,
  skbTrackEnabled = false
): Record<string, number> {
  const result: Record<string, number> = {};
  const totalQ = profileQuestions.total > 0 ? profileQuestions.total : 1;

  const twkShare = topicCounts.twk > 0 ? profileQuestions.twk / topicCounts.twk / totalQ : 0;
  const tiuShare = topicCounts.tiu > 0 ? profileQuestions.tiu / topicCounts.tiu / totalQ : 0;
  const tkpShare = topicCounts.tkp > 0 ? profileQuestions.tkp / topicCounts.tkp / totalQ : 0;

  const baseScale = skbTrackEnabled ? skdWeight : 1.0;

  // Nilai kepentingan SKD per topik
  result['twk_per_topic'] = baseScale * twkShare;
  result['tiu_per_topic'] = baseScale * tiuShare;
  result['tkp_per_topic'] = baseScale * tkpShare;

  return result;
}

export interface WeaknessRow {
  topic_id: string;
  acc: number;
  n: number;
  n_eff: number;
  weakness: number;
  importance: number;
  avg_time_ms: number;
}

export interface RankWeaknessResult {
  ranked: WeaknessRow[];
  insufficient: string[];
}

/**
 * SPEC-ANALYTICS §2.6: Skor kelemahan dan peringkat topik.
 * AN-02 & AN-03: Topik yang cukup data diperingkat menurut weakness_t = (1 - acc_t) * imp_t.
 * Topik yang belum cukup data dipisahkan ke insufficient.
 */
export function rankWeakness(
  topicIds: string[],
  attempts: Attempt[],
  importanceMap: Record<string, number>,
  clock: Clock = defaultClock,
  config = ANALYTICS_CONFIG
): RankWeaknessResult {
  const ranked: WeaknessRow[] = [];
  const insufficient: string[] = [];

  for (const tid of topicIds) {
    const accResult = topicAccuracy(attempts, tid, clock, config);
    const imp = importanceMap[tid] ?? 1 / (topicIds.length || 1);

    if (!accResult.cukup_data) {
      insufficient.push(tid);
    } else {
      const weakness = (1 - accResult.acc) * imp;
      const topicAttempts = attempts.filter((a) => a.topic_id === tid);
      const totalTime = topicAttempts.reduce((acc, a) => acc + a.time_spent_ms, 0);
      const avgTime = topicAttempts.length > 0 ? totalTime / topicAttempts.length : 0;

      ranked.push({
        topic_id: tid,
        acc: accResult.acc,
        n: accResult.n,
        n_eff: accResult.n_eff,
        weakness,
        importance: imp,
        avg_time_ms: avgTime,
      });
    }
  }

  // Urutkan menurun berdasarkan skor kelemahan (terlemah paling atas)
  ranked.sort((a, b) => b.weakness - a.weakness);

  return { ranked, insufficient };
}

export interface TrendPoint {
  session_id: string;
  started_at: number;
  total_score: number;
  twk_score: number;
  tiu_score: number;
  tkp_score: number;
}

export interface TrendSlope {
  slope: number;
  status: 'naik' | 'stabil' | 'turun';
}

export interface TrendSeries {
  points: TrendPoint[];
  moving_averages: Array<{ session_id: string; ma3: number }>;
  slopes: {
    total: TrendSlope;
    twk: TrendSlope;
    tiu: TrendSlope;
    tkp: TrendSlope;
  };
}

/**
 * SPEC-ANALYTICS §2.7: Analisis tren simulasi penuh dengan profil yang sama.
 */
export function calculateTrend(sessions: Session[], profileId: string): TrendSeries {
  // Hanya simulasi penuh yang selesai dengan profil ujian yang sama
  const filtered = sessions
    .filter(
      (s) =>
        s.mode === 'ujian_penuh' &&
        s.status === 'selesai' &&
        s.exam_profile_id === profileId &&
        s.result !== null
    )
    .sort((a, b) => a.started_at - b.started_at);

  const points: TrendPoint[] = filtered.map((s) => ({
    session_id: s.session_id,
    started_at: s.started_at,
    total_score: s.result!.total_score,
    twk_score: s.result!.subtest_scores.twk?.score ?? 0,
    tiu_score: s.result!.subtest_scores.tiu?.score ?? 0,
    tkp_score: s.result!.subtest_scores.tkp?.score ?? 0,
  }));

  // Rerata bergerak jendela 3
  const moving_averages: Array<{ session_id: string; ma3: number }> = [];
  for (let i = 0; i < points.length; i++) {
    if (i < 2) {
      moving_averages.push({ session_id: points[i].session_id, ma3: points[i].total_score });
    } else {
      const avg =
        (points[i - 2].total_score + points[i - 1].total_score + points[i].total_score) / 3;
      moving_averages.push({ session_id: points[i].session_id, ma3: Math.round(avg * 10) / 10 });
    }
  }

  // Regresi linier kuadrat terkecil atas <= 5 simulasi terakhir (butuh >= 3 titik)
  const lastSims = points.slice(-5);
  function calcLinearSlope(scores: number[], maxScore: number): TrendSlope {
    const n = scores.length;
    if (n < 3) {
      return { slope: 0, status: 'stabil' };
    }
    // x = 1..n
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;
    for (let i = 0; i < n; i++) {
      const x = i + 1;
      const y = scores[i];
      sumX += x;
      sumY += y;
      sumXY += x * y;
      sumX2 += x * x;
    }
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    // Ambang batas: +- 1% dari max_score per simulasi
    const threshold = 0.01 * maxScore;
    let status: 'naik' | 'stabil' | 'turun' = 'stabil';
    if (slope > threshold) status = 'naik';
    else if (slope < -threshold) status = 'turun';

    return { slope: Math.round(slope * 100) / 100, status };
  }

  return {
    points,
    moving_averages,
    slopes: {
      total: calcLinearSlope(
        lastSims.map((p) => p.total_score),
        550
      ),
      twk: calcLinearSlope(
        lastSims.map((p) => p.twk_score),
        150
      ),
      tiu: calcLinearSlope(
        lastSims.map((p) => p.tiu_score),
        175
      ),
      tkp: calcLinearSlope(
        lastSims.map((p) => p.tkp_score),
        225
      ),
    },
  };
}
