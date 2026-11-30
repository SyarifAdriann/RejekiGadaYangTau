import type { Difficulty, ExamKind, OptionId, SessionMode, Subtest } from '../schema/enums';
import type { ExamProfile, QuestionIndexEntry, SkbProfile } from '../schema/content';
import type { PracticeFilters, Session, SessionItem } from '../schema/user-data';
import { createRng, deriveSeed, shuffleWithRng } from './rng';

export class BankInsufficientError extends Error {
  public details: {
    subtest: Subtest;
    topic_id?: string;
    difficulty?: Difficulty;
    have: number;
    need: number;
  }[];

  constructor(
    message: string,
    details: {
      subtest: Subtest;
      topic_id?: string;
      difficulty?: Difficulty;
      have: number;
      need: number;
    }[]
  ) {
    super(message);
    this.name = 'BankInsufficientError';
    this.details = details;
  }
}

export interface SelectionWarning {
  code: 'REDISTRIBUTED' | 'REPEATED' | 'POOL_LESS_THAN_REQUESTED';
  message: string;
  topic_id?: string;
  from?: Difficulty;
  to?: Difficulty;
  count?: number;
}

export interface SelectSessionParams {
  mode: SessionMode;
  pool: QuestionIndexEntry[];
  exam_profile: ExamProfile;
  skb_profile?: SkbProfile | null;
  exam_kind?: ExamKind;
  rng_seed: number;
  history_sessions?: Session[];
  practice_filters?: PracticeFilters | null;
  topic_id?: string | null;
  mastery_quiz_ids?: string[];
  exclude_reported_ids?: string[];
  options_order?: 'shuffle' | 'fixed';
  ui_order?: 'by_subtest' | 'shuffled';
  avoid_repeat_window?: number;
}

export interface SelectSessionResult {
  items: SessionItem[];
  warnings: SelectionWarning[];
}

/**
 * Memilih soal secara deterministik untuk sesi CAT (SPEC-CAT §3, UT-SEL-*).
 */
export function selectSession(params: SelectSessionParams): SelectSessionResult {
  const {
    mode,
    pool,
    exam_profile,
    skb_profile,
    exam_kind = 'skd',
    rng_seed,
    history_sessions = [],
    practice_filters,
    topic_id,
    mastery_quiz_ids = [],
    exclude_reported_ids = [],
    options_order = 'shuffle',
    ui_order = 'by_subtest',
    avoid_repeat_window = 2,
  } = params;

  const rng = createRng(rng_seed);
  const warnings: SelectionWarning[] = [];

  // 1. Filter dasar kolam eligible (SC-01, UT-SEL-06, UT-SEL-13)
  const excludedSet = new Set(exclude_reported_ids);
  const eligiblePool = pool.filter((q) => {
    if (excludedSet.has(q.question_id)) return false;
    // Status 'uncertain' tidak boleh masuk ujian/simulasi (SC-01)
    if (q.confidence === 'uncertain') return false;
    return true;
  });

  // Himpun riwayat kemunculan soal (avoid_repeat_window)
  const recentSessionIds = history_sessions
    .slice(-avoid_repeat_window)
    .flatMap((s) => s.items.map((it) => it.question_id));
  const recentSeenSet = new Set(recentSessionIds);

  // Himpun frekuensi attempt global
  const attemptCountMap = new Map<string, number>();
  for (const s of history_sessions) {
    for (const it of s.items) {
      attemptCountMap.set(it.question_id, (attemptCountMap.get(it.question_id) ?? 0) + 1);
    }
  }

  // Helper pemilih opsi berbenih
  function buildOptionOrder(qSeed: number, optOrder: 'shuffle' | 'fixed'): OptionId[] {
    const baseOptions: OptionId[] = ['a', 'b', 'c', 'd', 'e'];
    if (optOrder === 'fixed') {
      return baseOptions;
    }
    const qRng = createRng(qSeed);
    return shuffleWithRng(baseOptions, qRng);
  }

  // --- MODE KUIS PENGUASAAN ---
  if (mode === 'kuis_penguasaan') {
    let candidateQuestions = eligiblePool.filter(
      (q) => q.usage === 'mastery' && (topic_id ? q.topic_id === topic_id : true)
    );
    if (mastery_quiz_ids.length > 0) {
      candidateQuestions = eligiblePool.filter((q) => mastery_quiz_ids.includes(q.question_id));
    }

    if (candidateQuestions.length < 5) {
      // Jika soal mastery kurang, sertakan bank soal topik tersebut
      const additional = eligiblePool.filter(
        (q) =>
          q.topic_id === topic_id &&
          !candidateQuestions.some((c) => c.question_id === q.question_id)
      );
      candidateQuestions = [...candidateQuestions, ...additional];
    }

    const shuffledCandidates = shuffleWithRng(candidateQuestions, rng).slice(0, 5);

    const items: SessionItem[] = shuffledCandidates.map((q, idx) => {
      const qSeed = deriveSeed(rng_seed, q.question_id);
      return {
        position: idx + 1,
        question_id: q.question_id,
        revision: q.revision,
        key_revision: q.key_revision,
        subtest: q.subtest,
        topic_id: q.topic_id,
        option_order: buildOptionOrder(qSeed, options_order),
        selected_option_id: null,
        doubt: false,
        time_spent_ms: 0,
        first_answered_at: null,
        last_changed_at: null,
        answer_changes: 0,
        visits: 0,
      };
    });

    return { items, warnings };
  }

  // --- MODE LATIHAN ---
  if (mode === 'latihan') {
    let candidatePool = eligiblePool.filter((q) => q.usage === 'bank' || q.usage === 'example');

    if (practice_filters) {
      if (practice_filters.subtests.length > 0) {
        candidatePool = candidatePool.filter(
          (q) => q.subtest && practice_filters.subtests.includes(q.subtest)
        );
      }
      if (practice_filters.difficulties.length > 0) {
        candidatePool = candidatePool.filter((q) =>
          practice_filters.difficulties.includes(q.difficulty)
        );
      }
    }
    if (topic_id) {
      candidatePool = candidatePool.filter((q) => q.topic_id === topic_id);
    }

    const requestedCount = practice_filters?.question_count ?? 10;
    if (candidatePool.length < requestedCount) {
      warnings.push({
        code: 'POOL_LESS_THAN_REQUESTED',
        message: `Hanya ${candidatePool.length} soal tersedia (diminta ${requestedCount}).`,
        count: candidatePool.length,
      });
    }

    const selectedQuestions = shuffleWithRng(candidatePool, rng).slice(0, requestedCount);
    const items: SessionItem[] = selectedQuestions.map((q, idx) => {
      const qSeed = deriveSeed(rng_seed, q.question_id);
      return {
        position: idx + 1,
        question_id: q.question_id,
        revision: q.revision,
        key_revision: q.key_revision,
        subtest: q.subtest,
        topic_id: q.topic_id,
        option_order: buildOptionOrder(qSeed, options_order),
        selected_option_id: null,
        doubt: false,
        time_spent_ms: 0,
        first_answered_at: null,
        last_changed_at: null,
        answer_changes: 0,
        visits: 0,
      };
    });

    return { items, warnings };
  }

  // --- MODE DIAGNOSTIK (SPEC-CAT §3.5) ---
  if (mode === 'diagnostik') {
    const bankPool = eligiblePool.filter((q) => q.usage === 'bank' && q.scope === 'skd');
    // Ambil seluruh topik SKD unik
    const topicIds = Array.from(new Set(bankPool.map((q) => q.topic_id))).sort();

    const selectedQuestions: QuestionIndexEntry[] = [];

    topicIds.forEach((tId, tIdx) => {
      const topicPool = bankPool.filter((q) => q.topic_id === tId);
      // Soal 1: sedang
      let q1 = topicPool.find(
        (q) => q.difficulty === 'sedang' && !recentSeenSet.has(q.question_id)
      );
      if (!q1) q1 = topicPool.find((q) => q.difficulty === 'sedang');
      if (!q1) q1 = topicPool[0];

      // Soal 2: bergantian mudah (genap) / sulit (ganjil)
      const targetDiff: Difficulty = tIdx % 2 === 0 ? 'mudah' : 'sulit';
      const fallbackDiff: Difficulty = targetDiff === 'mudah' ? 'sulit' : 'mudah';

      let q2 = topicPool.find(
        (q) =>
          q.question_id !== q1?.question_id &&
          q.difficulty === targetDiff &&
          !recentSeenSet.has(q.question_id)
      );
      if (!q2) {
        q2 = topicPool.find(
          (q) => q.question_id !== q1?.question_id && q.difficulty === fallbackDiff
        );
      }
      if (!q2) {
        q2 = topicPool.find((q) => q.question_id !== q1?.question_id);
      }

      if (q1) selectedQuestions.push(q1);
      if (q2) selectedQuestions.push(q2);
    });

    const items: SessionItem[] = selectedQuestions.map((q, idx) => {
      const qSeed = deriveSeed(rng_seed, q.question_id);
      return {
        position: idx + 1,
        question_id: q.question_id,
        revision: q.revision,
        key_revision: q.key_revision,
        subtest: q.subtest,
        topic_id: q.topic_id,
        option_order: buildOptionOrder(qSeed, options_order),
        selected_option_id: null,
        doubt: false,
        time_spent_ms: 0,
        first_answered_at: null,
        last_changed_at: null,
        answer_changes: 0,
        visits: 0,
      };
    });

    return { items, warnings };
  }

  // --- MODE UJIAN PENUH (SKD / SKB) / MINI TEST ---
  const subtestConfigs: { subtest: Subtest; question_count: number }[] = [];

  const isSkbExam = exam_kind === 'skb';

  if (isSkbExam) {
    const catComp = skb_profile?.components.find((c) => c.kind === 'cat_skb');
    const count = catComp?.cat?.question_count ?? 100;
    subtestConfigs.push({ subtest: 'skb_it', question_count: count });
  } else if (mode === 'ujian_penuh') {
    for (const st of exam_profile.subtests) {
      subtestConfigs.push({ subtest: st.subtest, question_count: st.question_count });
    }
  } else if (mode === 'mini_test') {
    const miniCounts = exam_profile.simulation_modes.mini_test.question_count;
    for (const st of exam_profile.subtests) {
      subtestConfigs.push({
        subtest: st.subtest,
        question_count: miniCounts[st.subtest] ?? Math.round(st.question_count / 5),
      });
    }
  }

  // Kumpulan butir terpilih
  const allSelected: QuestionIndexEntry[] = [];

  for (const stConfig of subtestConfigs) {
    const subtest = stConfig.subtest;
    const needCount = stConfig.question_count;

    // Filter soal bank untuk subtes ini
    const stPool = eligiblePool.filter((q) => {
      if (isSkbExam) {
        return q.scope === 'skb_it';
      }
      return q.usage === 'bank' && q.scope === 'skd' && q.subtest === subtest;
    });

    if (stPool.length < needCount) {
      throw new BankInsufficientError(
        `Kapasitas kolam soal tidak mencukupi untuk subtes ${subtest}. Diperlukan ${needCount}, tersedia ${stPool.length}.`,
        [{ subtest, have: stPool.length, need: needCount }]
      );
    }

    // Topik-topik pada subtes ini
    const topicList = Array.from(new Set(stPool.map((q) => q.topic_id))).sort();
    const diffMix =
      subtest === 'tkp'
        ? exam_profile.sampling.difficulty_mix.tkp
        : exam_profile.sampling.difficulty_mix.default;

    // Bobot topik: equal_per_topic
    const topicWeight = 1 / Math.max(1, topicList.length);

    // Hitung target sel pecahan
    interface TargetCell {
      topic_id: string;
      difficulty: Difficulty;
      targetFloat: number;
      allocated: number;
      fraction: number;
      available: QuestionIndexEntry[];
    }

    const cells: TargetCell[] = [];
    for (const tId of topicList) {
      for (const diff of ['mudah', 'sedang', 'sulit'] as const) {
        const mix = diffMix[diff];
        const targetFloat = needCount * topicWeight * mix;
        const available = stPool.filter((q) => q.topic_id === tId && q.difficulty === diff);
        cells.push({
          topic_id: tId,
          difficulty: diff,
          targetFloat,
          allocated: Math.floor(targetFloat),
          fraction: targetFloat - Math.floor(targetFloat),
          available,
        });
      }
    }

    // Largest Remainder Method
    const allocatedTotal = cells.reduce((sum, c) => sum + c.allocated, 0);
    let remainder = needCount - allocatedTotal;

    // Urutkan berdasarkan fraction terbesar, seri diputus secara deterministik dengan rng
    cells.sort((a, b) => {
      const diff = b.fraction - a.fraction;
      if (Math.abs(diff) > 0.000001) return diff;
      return rng() - 0.5;
    });

    for (const cell of cells) {
      if (remainder <= 0) break;
      cell.allocated += 1;
      remainder--;
    }

    // Batasi dan redistribusikan jika melebihi kapasitas cell
    for (const cell of cells) {
      if (cell.allocated > cell.available.length) {
        const excess = cell.allocated - cell.available.length;
        cell.allocated = cell.available.length;

        // Cari sel lain dalam topik yang sama (kesulitan terdekat)
        const otherCells = cells.filter(
          (c) => c.topic_id === cell.topic_id && c.difficulty !== cell.difficulty
        );
        let redistributed = false;
        for (const oc of otherCells) {
          const room = oc.available.length - oc.allocated;
          if (room >= excess) {
            oc.allocated += excess;
            warnings.push({
              code: 'REDISTRIBUTED',
              message: `Redistribusi kesulitan pada topik ${cell.topic_id} dari ${cell.difficulty} ke ${oc.difficulty}.`,
              topic_id: cell.topic_id,
              from: cell.difficulty,
              to: oc.difficulty,
            });
            redistributed = true;
            break;
          }
        }

        if (!redistributed) {
          // Redistribusi lintas topik dalam subtes yang sama
          for (const anyCell of cells) {
            const room = anyCell.available.length - anyCell.allocated;
            if (room >= excess) {
              anyCell.allocated += excess;
              warnings.push({
                code: 'REDISTRIBUTED',
                message: `Redistribusi lintas topik dari ${cell.topic_id} ke ${anyCell.topic_id}.`,
                topic_id: cell.topic_id,
                from: cell.difficulty,
                to: anyCell.difficulty,
              });
              redistributed = true;
              break;
            }
          }
        }
      }
    }

    // Periksa apakah total alokasi akhir tepat needCount
    const finalAllocated = cells.reduce((sum, c) => sum + c.allocated, 0);
    if (finalAllocated < needCount) {
      // Coba penuhi dari sisa pool yang belum teralokasi
      let stillNeed = needCount - finalAllocated;
      for (const cell of cells) {
        if (stillNeed <= 0) break;
        const room = cell.available.length - cell.allocated;
        if (room > 0) {
          const take = Math.min(room, stillNeed);
          cell.allocated += take;
          stillNeed -= take;
        }
      }
    }

    // Ambil soal dari tiap cell berdasarkan prioritas freshness
    const subtestSelected: QuestionIndexEntry[] = [];

    for (const cell of cells) {
      if (cell.allocated <= 0) continue;

      const fresh = cell.available.filter((q) => !recentSeenSet.has(q.question_id));
      const repeated = cell.available.filter((q) => recentSeenSet.has(q.question_id));

      const sortFn = (a: QuestionIndexEntry, b: QuestionIndexEntry) => {
        const attA = attemptCountMap.get(a.question_id) ?? 0;
        const attB = attemptCountMap.get(b.question_id) ?? 0;
        if (attA !== attB) return attA - attB;
        return rng() - 0.5;
      };

      const sortedFresh = shuffleWithRng(fresh, rng).sort(sortFn);
      const sortedRepeated = shuffleWithRng(repeated, rng).sort(sortFn);

      const toTake = [...sortedFresh, ...sortedRepeated].slice(0, cell.allocated);

      const repeatedCount = toTake.filter((q) => recentSeenSet.has(q.question_id)).length;
      if (repeatedCount > 0) {
        warnings.push({
          code: 'REPEATED',
          message: `${repeatedCount} soal berulang dipakai pada topik ${cell.topic_id}.`,
          count: repeatedCount,
          topic_id: cell.topic_id,
        });
      }

      subtestSelected.push(...toTake);
    }

    // Di dalam subtes, acak urutan soal lintas topik
    const randomizedSubtestItems = shuffleWithRng(subtestSelected, rng);
    allSelected.push(...randomizedSubtestItems);
  }

  // Urutan akhir soal di UI
  let finalQuestions = allSelected;
  if (ui_order === 'shuffled') {
    finalQuestions = shuffleWithRng(allSelected, rng);
  }

  const items: SessionItem[] = finalQuestions.map((q, idx) => {
    const qSeed = deriveSeed(rng_seed, q.question_id);
    return {
      position: idx + 1,
      question_id: q.question_id,
      revision: q.revision,
      key_revision: q.key_revision,
      subtest: q.subtest,
      topic_id: q.topic_id,
      option_order: buildOptionOrder(qSeed, options_order),
      selected_option_id: null,
      doubt: false,
      time_spent_ms: 0,
      first_answered_at: null,
      last_changed_at: null,
      answer_changes: 0,
      visits: 0,
    };
  });

  return { items, warnings };
}
