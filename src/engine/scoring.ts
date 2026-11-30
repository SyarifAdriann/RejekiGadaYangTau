import type { OptionId, ScoringModel, Subtest } from '../schema/enums';
import type { Session, SessionResult } from '../schema/user-data';
import { evaluateCategory } from './exam-profile';

export interface ScorableQuestion {
  scoring_model: ScoringModel;
  answer_key: OptionId;
  options: readonly {
    option_id: OptionId;
    score?: number;
    text?: string;
    text_html?: string;
  }[];
}

export interface ItemScoreResult {
  score: number;
  max_score: number;
  correct: boolean | null;
  performance_ratio: number;
  blank: boolean;
}

/**
 * Menilai satu butir soal berdasarkan model penilaian (SC §7.1).
 * Fungsi murni, deterministik, tanpa IO.
 */
export function scoreItem(
  selectedOptionId: OptionId | null,
  question: ScorableQuestion,
  config?: { points_per_correct?: number; max_points_per_question?: number }
): ItemScoreResult {
  const pointsPerCorrect = config?.points_per_correct ?? 5;
  const maxPointsPerQuestion = config?.max_points_per_question ?? 5;

  if (selectedOptionId === null) {
    const maxScore =
      question.scoring_model === 'benar_salah' ? pointsPerCorrect : maxPointsPerQuestion;
    return {
      score: 0,
      max_score: maxScore,
      correct: null,
      performance_ratio: 0,
      blank: true,
    };
  }

  if (question.scoring_model === 'benar_salah') {
    const isCorrect = selectedOptionId === question.answer_key;
    const score = isCorrect ? pointsPerCorrect : 0;
    return {
      score: Math.max(0, score),
      max_score: pointsPerCorrect,
      correct: isCorrect,
      performance_ratio: isCorrect ? 1 : 0,
      blank: false,
    };
  }

  // Model TKP bobot: skor 1..5 per opsi
  const chosen = question.options.find((opt) => opt.option_id === selectedOptionId);
  const score = chosen?.score ?? 0;
  const maxScore = maxPointsPerQuestion;
  const isBest = score === maxScore;

  return {
    score: Math.max(0, score),
    max_score: maxScore,
    correct: isBest,
    performance_ratio: maxScore > 0 ? Math.max(0, Math.min(1, score / maxScore)) : 0,
    blank: false,
  };
}

/**
 * Menilai seluruh sesi ujian dan menghasilkan SessionResult (SC §7.1, SC-18).
 * Idempoten: penilaian berulang pada data yang sama menghasilkan keluaran yang sama persis.
 */
export function scoreSession(
  session: Pick<
    Session,
    | 'items'
    | 'started_at'
    | 'deadline_at'
    | 'finished_at'
    | 'mode'
    | 'formation_category'
    | 'exam_profile_snapshot'
    | 'exam_kind'
    | 'skb_profile_snapshot'
  >,
  questionsMap: Record<string, ScorableQuestion & { subtest?: Subtest | null }>,
  clock: { now(): number }
): SessionResult {
  const scoredAt = clock.now();
  const subtestMap: Record<
    string,
    {
      question_count: number;
      answered: number;
      blank: number;
      correct_count: number;
      score: number;
      max_score: number;
      is_tkp: boolean;
    }
  > = {};

  let totalScore = 0;
  let totalMax = 0;
  let doubtCount = 0;

  for (const item of session.items) {
    if (item.doubt) doubtCount++;

    const q = questionsMap[item.question_id];
    const subtest = (item.subtest ?? q?.subtest ?? 'twk') as Subtest;

    if (!subtestMap[subtest]) {
      const isTkp = subtest === 'tkp';
      subtestMap[subtest] = {
        question_count: 0,
        answered: 0,
        blank: 0,
        correct_count: 0,
        score: 0,
        max_score: 0,
        is_tkp: isTkp,
      };
    }

    const st = subtestMap[subtest];
    st.question_count++;

    // Ambil konfigurasi poin dari snapshot profil jika ada
    let pointsPerCorrect = 5;
    let maxPointsPerQuestion = 5;
    if (session.exam_profile_snapshot) {
      const cfg = session.exam_profile_snapshot.subtests.find((s) => s.subtest === subtest);
      if (cfg) {
        if (cfg.points_per_correct != null) pointsPerCorrect = cfg.points_per_correct;
        if (cfg.max_points_per_question != null) maxPointsPerQuestion = cfg.max_points_per_question;
      }
    }

    if (!q) {
      // Jika data soal tidak ditemukan (edge case)
      st.blank++;
      st.max_score += st.is_tkp ? maxPointsPerQuestion : pointsPerCorrect;
      totalMax += st.is_tkp ? maxPointsPerQuestion : pointsPerCorrect;
      continue;
    }

    const itemResult = scoreItem(item.selected_option_id, q, {
      points_per_correct: pointsPerCorrect,
      max_points_per_question: maxPointsPerQuestion,
    });

    st.score += itemResult.score;
    st.max_score += itemResult.max_score;
    totalScore += itemResult.score;
    totalMax += itemResult.max_score;

    if (itemResult.blank) {
      st.blank++;
    } else {
      st.answered++;
      if (itemResult.correct === true) {
        st.correct_count++;
      }
    }
  }

  const subtestScores: SessionResult['subtest_scores'] = {};
  for (const [stKey, val] of Object.entries(subtestMap)) {
    subtestScores[stKey as Subtest] = {
      question_count: val.question_count,
      answered: val.answered,
      blank: val.blank,
      correct: val.is_tkp ? null : val.correct_count,
      score: val.score,
      max_score: val.max_score,
    };
  }

  // Durasi penggunaan waktu
  const finishTime = session.finished_at ?? scoredAt;
  const durationUsedMs = Math.max(0, finishTime - session.started_at);

  const initialResult: SessionResult = {
    scored_at: scoredAt,
    subtest_scores: subtestScores,
    total_score: totalScore,
    total_max: totalMax,
    category_result: null,
    skb_result: null,
    duration_used_ms: durationUsedMs,
    doubt_count: doubtCount,
  };

  // Evaluasi passing grade kategori jika mode simulasi penuh dengan snapshot profil
  if (
    session.mode === 'ujian_penuh' &&
    session.exam_profile_snapshot &&
    session.formation_category
  ) {
    const categoryRule = session.exam_profile_snapshot.categories.find(
      (c) => c.formation_category === session.formation_category
    );
    if (categoryRule) {
      initialResult.category_result = evaluateCategory(initialResult, categoryRule);
    }
  }

  // Hitung skb_result untuk simulasi SKB
  if (session.exam_kind === 'skb') {
    const totalQuestions = session.items.length;
    let correct = 0;
    for (const item of session.items) {
      const q = questionsMap[item.question_id];
      if (q && item.selected_option_id === q.answer_key) {
        correct++;
      }
    }
    const scaleMax =
      session.skb_profile_snapshot?.components.find(
        (c: { kind: string; cat?: { score_scale_max?: number } }) => c.kind === 'cat_skb'
      )?.cat?.score_scale_max ?? 100;
    const score100 =
      totalQuestions > 0 ? Math.round((correct / totalQuestions) * scaleMax * 100) / 100 : 0;
    initialResult.skb_result = {
      score_100: score100,
      correct,
      total: totalQuestions,
    };
  }

  return initialResult;
}
