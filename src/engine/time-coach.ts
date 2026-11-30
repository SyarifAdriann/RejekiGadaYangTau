import type { Session } from '../schema/user-data';
import type { ExamProfile } from '../schema/content';
import type { SubtestEnum, DifficultyEnum } from '../schema/enums';
import { ANALYTICS_CONFIG } from './analytics-config';

export interface QuestionTimeMeta {
  question_id: string;
  subtest?: (typeof SubtestEnum)[number] | null;
  difficulty?: (typeof DifficultyEnum)[number];
  target_seconds?: number;
}

/**
 * SPEC-ANALYTICS §5.2: Menghitung target detik per butir soal.
 * Memperhitungkan durasi ujian, bobot subtes, dan faktor kesulitan.
 */
export function calculateTargetSeconds(
  question: QuestionTimeMeta,
  profile: ExamProfile,
  config = ANALYTICS_CONFIG
): number {
  if (question.target_seconds && question.target_seconds > 0) {
    return question.target_seconds;
  }

  const durationSec = profile.duration_minutes * 60;
  const twkCount = profile.subtests.find((st) => st.subtest === 'twk')?.question_count ?? 30;
  const tiuCount = profile.subtests.find((st) => st.subtest === 'tiu')?.question_count ?? 35;
  const tkpCount = profile.subtests.find((st) => st.subtest === 'tkp')?.question_count ?? 45;

  const twkWeight = config.SUBTEST_TIME_WEIGHTS.twk;
  const tiuWeight = config.SUBTEST_TIME_WEIGHTS.tiu;
  const tkpWeight = config.SUBTEST_TIME_WEIGHTS.tkp;

  const denominator = twkCount * twkWeight + tiuCount * tiuWeight + tkpCount * tkpWeight;
  const satuan = durationSec / (denominator || 1);

  const subtest = question.subtest || 'tiu';
  const subtestWeight = subtest === 'twk' ? twkWeight : subtest === 'tiu' ? tiuWeight : tkpWeight;

  const targetSubtest = satuan * subtestWeight;

  const diff = question.difficulty || 'sedang';
  const diffFactor = config.DIFFICULTY_FACTORS[diff] ?? 1.0;

  const targetSec = targetSubtest * diffFactor;
  return Math.round(targetSec * 100) / 100;
}

export type TimeRatioLabel = 'cepat' | 'sesuai' | 'agak_lambat' | 'lambat';

/**
 * SPEC-ANALYTICS §5.3: Klasifikasi rasio waktu (0.75, 1.15, 1.50).
 */
export function classifyTimeRatio(ratio: number): TimeRatioLabel {
  if (ratio <= 0.75) return 'cepat';
  if (ratio <= 1.15) return 'sesuai';
  if (ratio <= 1.5) return 'agak_lambat';
  return 'lambat';
}

export interface TimeDrainItem {
  question_id: string;
  position: number;
  subtest: string;
  topic_id: string;
  time_spent_sec: number;
  target_sec: number;
  ratio: number;
}

export interface RushedItem {
  question_id: string;
  position: number;
  subtest: string;
  topic_id: string;
  time_spent_sec: number;
  target_sec: number;
}

export interface PacingMilestone {
  percentage: number; // 25, 50, 75
  expected_time_sec: number;
  expected_questions: number;
  actual_questions: number;
}

export interface SubtestTimeAnalysis {
  subtest: string;
  avg_seconds: number;
  target_seconds: number;
  ratio: number;
  label: TimeRatioLabel;
}

export interface TimeCoachReport {
  overall_avg_sec: number;
  target_avg_sec: number;
  subtests: Record<string, SubtestTimeAnalysis>;
  time_drains: TimeDrainItem[]; // Maksimal 5 penyedot waktu teratas
  rushed_items: RushedItem[]; // Soal salah yang dijawab terlalu cepat
  pacing_milestones: PacingMilestone[];
  strategies: string[];
}

/**
 * SPEC-ANALYTICS §5.3 - 5.5: Analisis waktu pascasimulasi.
 */
export function analyzeSessionTime(
  session: Session,
  questionMap: Map<string, QuestionTimeMeta>,
  profile: ExamProfile,
  config = ANALYTICS_CONFIG
): TimeCoachReport {
  const items = session.items;
  const totalItems = items.length;
  const durationSec = profile.duration_minutes * 60;
  const targetAvgSec = totalItems > 0 ? durationSec / totalItems : 54.54;

  let totalSpentMs = 0;
  const subtestTimes: Record<string, { totalMs: number; count: number; targetSec: number }> = {
    twk: { totalMs: 0, count: 0, targetSec: 0 },
    tiu: { totalMs: 0, count: 0, targetSec: 0 },
    tkp: { totalMs: 0, count: 0, targetSec: 0 },
  };

  const drains: TimeDrainItem[] = [];
  const rushed: RushedItem[] = [];

  for (const it of items) {
    totalSpentMs += it.time_spent_ms;
    const qMeta = questionMap.get(it.question_id) || {
      question_id: it.question_id,
      subtest: it.subtest,
      difficulty: 'sedang',
    };

    const targetSec = calculateTargetSeconds(qMeta, profile, config);
    const timeSpentSec = it.time_spent_ms / 1000;
    const ratio = targetSec > 0 ? timeSpentSec / targetSec : 1;

    const sub = it.subtest || 'tiu';
    if (subtestTimes[sub]) {
      subtestTimes[sub].totalMs += it.time_spent_ms;
      subtestTimes[sub].count += 1;
      subtestTimes[sub].targetSec = targetSec;
    }

    // Penyedot waktu: time_spent_ms > 2.0 * target
    if (ratio > config.SLOW_FACTOR) {
      drains.push({
        question_id: it.question_id,
        position: it.position,
        subtest: sub,
        topic_id: it.topic_id,
        time_spent_sec: Math.round(timeSpentSec * 10) / 10,
        target_sec: targetSec,
        ratio: Math.round(ratio * 100) / 100,
      });
    }

    // Gegabah: salah dan time_spent_ms < FAST_FACTOR * target
    const isIncorrect = it.selected_option_id === null; // Jika kosong atau dinilai salah
    if (isIncorrect && ratio < config.FAST_FACTOR) {
      rushed.push({
        question_id: it.question_id,
        position: it.position,
        subtest: sub,
        topic_id: it.topic_id,
        time_spent_sec: Math.round(timeSpentSec * 10) / 10,
        target_sec: targetSec,
      });
    }
  }

  // Urutkan drains menurun berdasarkan rasio, ambil 5 teratas
  drains.sort((a, b) => b.ratio - a.ratio);
  const topDrains = drains.slice(0, 5);

  const overallAvgSec = totalItems > 0 ? totalSpentMs / 1000 / totalItems : 0;

  const subtestAnalysis: Record<string, SubtestTimeAnalysis> = {};
  for (const [subKey, val] of Object.entries(subtestTimes)) {
    const avgSec = val.count > 0 ? val.totalMs / 1000 / val.count : 0;
    const tgt = val.targetSec || (subKey === 'twk' ? 42.76 : subKey === 'tiu' ? 69.49 : 50.78);
    const ratio = tgt > 0 ? avgSec / tgt : 1;
    subtestAnalysis[subKey] = {
      subtest: subKey,
      avg_seconds: Math.round(avgSec * 10) / 10,
      target_seconds: Math.round(tgt * 10) / 10,
      ratio: Math.round(ratio * 100) / 100,
      label: classifyTimeRatio(ratio),
    };
  }

  // Pos Kecepatan (Pacing Milestones) pada 25%, 50%, 75%
  const milestones: PacingMilestone[] = [0.25, 0.5, 0.75].map((pct) => {
    const expectedTimeSec = pct * durationSec;
    const expectedQuestions = Math.round(pct * totalItems);

    // Hitung soal yang dijawab sebelum expectedTimeSec
    let answeredBefore = 0;
    let accumTimeMs = 0;
    for (const it of items) {
      accumTimeMs += it.time_spent_ms;
      if (accumTimeMs / 1000 <= expectedTimeSec && it.selected_option_id !== null) {
        answeredBefore++;
      }
    }

    return {
      percentage: pct * 100,
      expected_time_sec: expectedTimeSec,
      expected_questions: expectedQuestions,
      actual_questions: answeredBefore,
    };
  });

  // Strategi berdasarkan kondisi
  const strategies: string[] = [];
  if (subtestAnalysis.tiu?.label === 'lambat') {
    const skipAfter = Math.round(1.5 * (subtestAnalysis.tiu.target_seconds || 70));
    strategies.push(
      `Pada TIU numerik, tandai ragu-ragu dan lanjutkan setelah ±${skipAfter} detik; kembali bila waktu tersisa.`
    );
  }
  if (rushed.length >= 3) {
    strategies.push(
      'Banyak jawaban salah diberikan terlalu cepat; baca opsi sampai akhir sebelum menjawab.'
    );
  }
  const blankCount = session.result?.subtest_scores
    ? Object.values(session.result.subtest_scores).reduce((acc, cur) => acc + cur.blank, 0)
    : 0;
  if (blankCount >= 10) {
    strategies.push(
      'Gunakan pos waktu: pada 25/50/75% waktu, targetkan nomor soal tertentu (lihat tabel kecepatan).'
    );
  }
  const tkpThreshold =
    profile.categories.find((c) => c.formation_category === 'umum')?.thresholds.tkp ?? 0;
  if (
    subtestAnalysis.tkp?.label === 'sesuai' &&
    (session.result?.subtest_scores.tkp?.score ?? 0) < tkpThreshold
  ) {
    strategies.push(
      'Waktu sudah cukup; fokus pada logika pilihan: legalitas, kewenangan, kepentingan publik.'
    );
  }

  return {
    overall_avg_sec: Math.round(overallAvgSec * 10) / 10,
    target_avg_sec: Math.round(targetAvgSec * 10) / 10,
    subtests: subtestAnalysis,
    time_drains: topDrains,
    rushed_items: rushed,
    pacing_milestones: milestones,
    strategies,
  };
}
