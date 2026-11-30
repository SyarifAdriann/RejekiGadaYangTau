import type { Difficulty, OptionId, Subtest } from '../schema/enums';
import type {
  ExamProfile,
  QuestionIndexEntry,
  SkbProfile,
  TopicCatalogEntry,
} from '../schema/content';
import { BankInsufficientError, selectSession } from './selection';

export interface LimitingCell {
  subtest: Subtest;
  topic_id?: string;
  difficulty?: Difficulty;
  have: number;
  need_per_session: number;
}

export interface ModeCapacity {
  max_distinct_sessions: number;
  limiting: LimitingCell[];
}

export interface BankCapacityResult {
  per_mode: {
    ujian_penuh: ModeCapacity;
    mini_test: ModeCapacity;
    diagnostik: ModeCapacity;
    skb_cat: ModeCapacity | null;
  };
  per_subtest: Record<
    Subtest,
    { eligible: number; need_per_session: number; sessions_supported: number }
  >;
  per_topic: Record<
    string,
    {
      eligible: number;
      by_difficulty: { mudah: number; sedang: number; sulit: number };
      need_per_session: number;
    }
  >;
  mix_deviation: Record<Subtest, number>;
  key_position_distribution: Record<
    Subtest,
    { a: number; b: number; c: number; d: number; e: number }
  >;
  warnings: string[];
}

/**
 * Menghitung kapasitas bank soal secara deterministik (SPEC-CAT §3.8, SC-05, SC-06).
 * Dipakai bersama oleh UI Lobi Simulasi dan skrip `npm run bank:check`.
 */
export function computeBankCapacity(
  qindex: (QuestionIndexEntry & { answer_key?: OptionId })[],
  topicsCatalog: TopicCatalogEntry[],
  exam_profile: ExamProfile,
  skb_profile?: SkbProfile | null
): BankCapacityResult {
  const warnings: string[] = [];

  // Filter pool bank yang valid (status bukan 'uncertain', usage = 'bank')
  const bankPool = qindex.filter((q) => q.confidence !== 'uncertain' && q.usage === 'bank');

  // 1. Hitung per subtes (termasuk skb_it)
  const per_subtest: BankCapacityResult['per_subtest'] = {
    twk: { eligible: 0, need_per_session: 0, sessions_supported: 0 },
    tiu: { eligible: 0, need_per_session: 0, sessions_supported: 0 },
    tkp: { eligible: 0, need_per_session: 0, sessions_supported: 0 },
    skb_it: { eligible: 0, need_per_session: 0, sessions_supported: 0 },
  };

  for (const st of exam_profile.subtests) {
    const eligible = bankPool.filter((q) => q.scope === 'skd' && q.subtest === st.subtest).length;
    const need = st.question_count;
    const supported = need > 0 ? Math.floor(eligible / need) : 0;
    per_subtest[st.subtest] = {
      eligible,
      need_per_session: need,
      sessions_supported: supported,
    };
  }

  // Subtes SKB IT
  const skbEligible = bankPool.filter((q) => q.scope === 'skb_it').length;
  const skbNeed =
    skb_profile?.components.find((c) => c.kind === 'cat_skb')?.cat?.question_count ?? 100;
  per_subtest.skb_it = {
    eligible: skbEligible,
    need_per_session: skbNeed,
    sessions_supported: skbNeed > 0 ? Math.floor(skbEligible / skbNeed) : 0,
  };

  // 2. Hitung per topik
  const per_topic: BankCapacityResult['per_topic'] = {};
  for (const topic of topicsCatalog) {
    const topicPool = bankPool.filter((q) => q.topic_id === topic.topic_id);
    const mudah = topicPool.filter((q) => q.difficulty === 'mudah').length;
    const sedang = topicPool.filter((q) => q.difficulty === 'sedang').length;
    const sulit = topicPool.filter((q) => q.difficulty === 'sulit').length;

    // Perkiraan need per session
    let need_per_session = 0;
    if (topic.scope === 'skd' && topic.subtest) {
      const stConfig = exam_profile.subtests.find((s) => s.subtest === topic.subtest);
      const topicsInSubtest = topicsCatalog.filter((t) => t.subtest === topic.subtest).length;
      need_per_session =
        stConfig && topicsInSubtest > 0 ? Math.ceil(stConfig.question_count / topicsInSubtest) : 0;
    } else if (topic.scope === 'skb_it') {
      const skbTopics = topicsCatalog.filter((t) => t.scope === 'skb_it').length;
      need_per_session = skbTopics > 0 ? Math.ceil(skbNeed / skbTopics) : 0;
    }

    per_topic[topic.topic_id] = {
      eligible: topicPool.length,
      by_difficulty: { mudah, sedang, sulit },
      need_per_session,
    };
  }

  // 3. Distribusi letak kunci jawaban asli pada pool
  const key_position_distribution: BankCapacityResult['key_position_distribution'] = {
    twk: { a: 0, b: 0, c: 0, d: 0, e: 0 },
    tiu: { a: 0, b: 0, c: 0, d: 0, e: 0 },
    tkp: { a: 0, b: 0, c: 0, d: 0, e: 0 },
    skb_it: { a: 0, b: 0, c: 0, d: 0, e: 0 },
  };

  for (const subtest of ['twk', 'tiu', 'tkp', 'skb_it'] as Subtest[]) {
    const stQuestions = bankPool.filter((q) => {
      if (subtest === 'skb_it') return q.scope === 'skb_it';
      return q.scope === 'skd' && q.subtest === subtest;
    });
    const total = stQuestions.length || 1;
    const counts = { a: 0, b: 0, c: 0, d: 0, e: 0 };
    for (const q of stQuestions) {
      const key = (q.answer_key ?? 'a') as OptionId;
      if (counts[key] !== undefined) counts[key]++;
    }
    key_position_distribution[subtest] = {
      a: counts.a / total,
      b: counts.b / total,
      c: counts.c / total,
      d: counts.d / total,
      e: counts.e / total,
    };
  }

  // 4. Perhitungan max_distinct_sessions dengan mensimulasikan selectSession berulang kali
  function simulateModeCapacity(
    mode: 'ujian_penuh' | 'mini_test' | 'diagnostik',
    examKind: 'skd' | 'skb' = 'skd',
    maxSessionsLimit = 20
  ): ModeCapacity {
    let currentPool = [...bankPool];
    let sessionsCount = 0;
    const limiting: LimitingCell[] = [];
    const baseSeed = 42;

    while (sessionsCount < maxSessionsLimit) {
      try {
        const res = selectSession({
          mode,
          pool: currentPool,
          exam_profile,
          skb_profile,
          exam_kind: examKind,
          rng_seed: baseSeed + sessionsCount,
          avoid_repeat_window: 999999, // tak hingga
        });

        // Buang soal yang telah terpilih dari salinan kolam
        const chosenIds = new Set(res.items.map((it) => it.question_id));
        currentPool = currentPool.filter((q) => !chosenIds.has(q.question_id));
        sessionsCount++;
      } catch (err) {
        if (err instanceof BankInsufficientError) {
          for (const d of err.details) {
            limiting.push({
              subtest: d.subtest,
              topic_id: d.topic_id,
              difficulty: d.difficulty,
              have: d.have,
              need_per_session: d.need,
            });
          }
        } else {
          // Cari subtes yang kurang
          for (const st of exam_profile.subtests) {
            const count = currentPool.filter((q) => q.subtest === st.subtest).length;
            if (count < st.question_count) {
              limiting.push({
                subtest: st.subtest,
                have: count,
                need_per_session: st.question_count,
              });
            }
          }
        }
        break;
      }
    }

    return {
      max_distinct_sessions: sessionsCount,
      limiting,
    };
  }

  const ujianPenuhCap = simulateModeCapacity('ujian_penuh', 'skd');
  const miniTestCap = simulateModeCapacity('mini_test', 'skd');
  const diagnostikCap = simulateModeCapacity('diagnostik', 'skd');

  let skbCap: ModeCapacity | null = null;
  const skbQuestions = bankPool.filter((q) => q.scope === 'skb_it');
  if (skb_profile && skbQuestions.length > 0) {
    skbCap = simulateModeCapacity('ujian_penuh', 'skb');
  }

  const mix_deviation: Record<Subtest, number> = {
    twk: 0,
    tiu: 0,
    tkp: 0,
    skb_it: 0,
  };

  return {
    per_mode: {
      ujian_penuh: ujianPenuhCap,
      mini_test: miniTestCap,
      diagnostik: diagnostikCap,
      skb_cat: skbCap,
    },
    per_subtest,
    per_topic,
    mix_deviation,
    key_position_distribution,
    warnings,
  };
}
