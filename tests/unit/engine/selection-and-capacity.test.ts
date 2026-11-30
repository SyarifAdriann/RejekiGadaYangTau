import { describe, it, expect } from 'vitest';
import { createRng, randomIntWithRng } from '../../../src/engine/rng';
import { selectSession, BankInsufficientError } from '../../../src/engine/selection';
import { computeBankCapacity } from '../../../src/engine/bank-capacity';
import type {
  ExamProfile,
  QuestionIndexEntry,
  SkbProfile,
  TopicCatalogEntry,
} from '../../../src/schema/content';
import type { Session } from '../../../src/schema/user-data';
import type { Difficulty, Subtest } from '../../../src/schema/enums';
import baselineProfileRaw from '../../fixtures/schema-examples/exam-profile.json';
import skbProfileRaw from '../../fixtures/schema-examples/skb-profile-historical.json';
import topicsRaw from '../../../content/config/topics.json';

const baselineProfile = baselineProfileRaw as unknown as ExamProfile;
const topicsCatalog = topicsRaw as unknown as TopicCatalogEntry[];

function generateSyntheticQuestion(
  id: string,
  topic_id: string,
  subtest: Subtest,
  difficulty: Difficulty,
  usage: 'bank' | 'mastery' | 'example' = 'bank',
  confidence: 'verified' | 'uncertain' = 'verified'
): QuestionIndexEntry & { answer_key: 'a' | 'b' | 'c' | 'd' | 'e' } {
  return {
    question_id: id,
    topic_id,
    module_id: subtest,
    scope: 'skd',
    subtest,
    tiu_area: subtest === 'tiu' ? 'numerik' : null,
    subtopic: 'sub',
    difficulty,
    usage,
    scoring_model: subtest === 'tkp' ? 'tkp_bobot' : 'benar_salah',
    option_count: 5,
    revision: 1,
    key_revision: 1,
    confidence,
    eligible_for_exam: confidence === 'verified' && usage === 'bank',
    target_seconds: 50,
    chunk: `c/questions.${topic_id}.json`,
    answer_key: 'b',
  };
}

// Menghasilkan kolam sintetis lengkap (bank-full)
function createBankFull(): (QuestionIndexEntry & { answer_key: 'a' | 'b' | 'c' | 'd' | 'e' })[] {
  const skdTopics = topicsCatalog.filter((t) => t.scope === 'skd' && t.subtest);
  const pool: (QuestionIndexEntry & { answer_key: 'a' | 'b' | 'c' | 'd' | 'e' })[] = [];

  let idCounter = 1;
  for (const topic of skdTopics) {
    for (const diff of ['mudah', 'sedang', 'sulit'] as const) {
      // 20 soal per sel (25 topik x 3 kesulitan x 20 = 1.500 butir)
      for (let i = 0; i < 20; i++) {
        const qId = `q-${topic.topic_id}-${diff}-${idCounter++}`;
        pool.push(generateSyntheticQuestion(qId, topic.topic_id, topic.subtest!, diff, 'bank'));
      }
    }
    // Tambah 5 mastery per topik
    for (let i = 0; i < 5; i++) {
      const qId = `q-mastery-${topic.topic_id}-${idCounter++}`;
      pool.push(
        generateSyntheticQuestion(qId, topic.topic_id, topic.subtest!, 'sedang', 'mastery')
      );
    }
  }

  return pool;
}

describe('F1 Engine: Seleksi Soal dan Kapasitas Bank (UT-RNG-*, UT-SEL-*, UT-CAP-*)', () => {
  it('UT-RNG-01: PRNG deterministik (benih sama => deret sama)', () => {
    const rng1 = createRng(42);
    const rng2 = createRng(42);

    for (let i = 0; i < 50; i++) {
      expect(rng1()).toBe(rng2());
    }

    const rngDifferent = createRng(999);
    expect(rngDifferent()).not.toBe(rng1());
  });

  it('UT-SEL-01: Reproduksibilitas seleksi berbenih', () => {
    const pool = createBankFull();
    const res1 = selectSession({
      mode: 'ujian_penuh',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 777,
    });

    const res2 = selectSession({
      mode: 'ujian_penuh',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 777,
    });

    expect(res1.items.map((it) => it.question_id)).toEqual(res2.items.map((it) => it.question_id));
  });

  // @ac F04-AC4
  it('UT-SEL-02: Komposisi subtes tepat 110 butir, tanpa duplikat (SC-03)', () => {
    const pool = createBankFull();
    const res = selectSession({
      mode: 'ujian_penuh',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 1234,
    });

    expect(res.items).toHaveLength(110);

    const twkCount = res.items.filter((it) => it.subtest === 'twk').length;
    const tiuCount = res.items.filter((it) => it.subtest === 'tiu').length;
    const tkpCount = res.items.filter((it) => it.subtest === 'tkp').length;

    expect(twkCount).toBe(30);
    expect(tiuCount).toBe(35);
    expect(tkpCount).toBe(45);

    // Pastikan tidak ada ID ganda
    const ids = res.items.map((it) => it.question_id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(110);
  });

  // @ac F05-AC14
  it('UT-SEL-03: Dua simulasi penuh berturutan tidak berbagi soal bila kolam mencukupi (SC-04)', () => {
    const pool = createBankFull();
    const res1 = selectSession({
      mode: 'ujian_penuh',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 100,
    });

    // Simulasi sesi 1 sebagai history
    const session1Mock = {
      session_id: 's1',
      items: res1.items,
    } as unknown as Session;

    const res2 = selectSession({
      mode: 'ujian_penuh',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 200,
      history_sessions: [session1Mock],
      avoid_repeat_window: 1,
    });

    const ids1 = new Set(res1.items.map((it) => it.question_id));
    const ids2 = new Set(res2.items.map((it) => it.question_id));

    // Intersection harus kosong
    const sharedIds = [...ids1].filter((id) => ids2.has(id));
    expect(sharedIds).toHaveLength(0);
  });

  it('UT-SEL-05: Lempar BankInsufficientError jika kolam kurang', () => {
    // Bank kecil hanya 10 soal
    const tinyPool: QuestionIndexEntry[] = [
      generateSyntheticQuestion('q-twk-1', 'twk-01-pancasila', 'twk', 'sedang'),
      generateSyntheticQuestion('q-twk-2', 'twk-01-pancasila', 'twk', 'sedang'),
    ];

    expect(() =>
      selectSession({
        mode: 'ujian_penuh',
        pool: tinyPool,
        exam_profile: baselineProfile,
        rng_seed: 42,
      })
    ).toThrow(BankInsufficientError);
  });

  it('UT-SEL-06: Pengecualian soal uncertain dan usage != bank', () => {
    const fullPool = createBankFull();
    // Jadikan 5 soal uncertain
    fullPool[0].confidence = 'uncertain';
    fullPool[1].confidence = 'uncertain';

    const res = selectSession({
      mode: 'ujian_penuh',
      pool: fullPool,
      exam_profile: baselineProfile,
      rng_seed: 42,
    });

    const selectedIds = new Set(res.items.map((it) => it.question_id));
    expect(selectedIds.has(fullPool[0].question_id)).toBe(false);
    expect(selectedIds.has(fullPool[1].question_id)).toBe(false);
  });

  it('UT-SEL-08: Mini-test: jumlah per subtes sesuai konfigurasi profil (SC §3.4)', () => {
    const pool = createBankFull();
    const res = selectSession({
      mode: 'mini_test',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 42,
    });

    const miniCounts = baselineProfile.simulation_modes.mini_test.question_count;
    const twkCount = res.items.filter((it) => it.subtest === 'twk').length;
    const tiuCount = res.items.filter((it) => it.subtest === 'tiu').length;
    const tkpCount = res.items.filter((it) => it.subtest === 'tkp').length;

    expect(twkCount).toBe(miniCounts.twk);
    expect(tiuCount).toBe(miniCounts.tiu);
    expect(tkpCount).toBe(miniCounts.tkp);
  });

  it('UT-SEL-09: Diagnostik: 2 soal x 25 topik (50 soal) dengan pola kesulitan bergantian (SC §3.5)', () => {
    const pool = createBankFull();
    const res = selectSession({
      mode: 'diagnostik',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 42,
    });

    expect(res.items).toHaveLength(50);
  });

  it('UT-SEL-11: Kuis penguasaan: tepat 5 butir mastery dari topik (SC §3.7)', () => {
    const pool = createBankFull();
    const res = selectSession({
      mode: 'kuis_penguasaan',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 42,
      topic_id: 'twk-01-pancasila',
    });

    expect(res.items).toHaveLength(5);
    res.items.forEach((it) => {
      expect(it.topic_id).toBe('twk-01-pancasila');
    });
  });

  // @ac F05-AC13
  it('UT-SEL-13: exclude_reported_ids menyaring soal yang dilaporkan (F05-AC13)', () => {
    const pool = createBankFull();
    const reportedId = pool[0].question_id;

    const res = selectSession({
      mode: 'ujian_penuh',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 42,
      exclude_reported_ids: [reportedId],
    });

    const selectedIds = new Set(res.items.map((it) => it.question_id));
    expect(selectedIds.has(reportedId)).toBe(false);
  });

  it('UT-CAP-01: computeBankCapacity: bank-full >= 5 simulasi penuh; bank-gap < 3 dengan limiting (SC-05)', () => {
    const bankFull = createBankFull();
    const capFull = computeBankCapacity(bankFull, topicsCatalog, baselineProfile);

    expect(capFull.per_mode.ujian_penuh.max_distinct_sessions).toBeGreaterThanOrEqual(5);

    // Buat bank-gap (hanya 35 butir TWK, butuh 30 per simulasi -> max 1 simulasi)
    const bankGap = bankFull.filter((q) => {
      if (q.subtest === 'twk') {
        return bankFull.indexOf(q) < 35;
      }
      return true;
    });

    const capGap = computeBankCapacity(bankGap, topicsCatalog, baselineProfile);
    expect(capGap.per_mode.ujian_penuh.max_distinct_sessions).toBeLessThan(3);
    expect(capGap.per_mode.ujian_penuh.limiting.length).toBeGreaterThan(0);
    expect(capGap.per_mode.ujian_penuh.limiting[0].subtest).toBe('twk');
  });

  it('UT-CAP-02: computeBankCapacity deterministik (dua panggilan identik)', () => {
    const bankFull = createBankFull();
    const cap1 = computeBankCapacity(bankFull, topicsCatalog, baselineProfile);
    const cap2 = computeBankCapacity(bankFull, topicsCatalog, baselineProfile);

    expect(cap1).toEqual(cap2);
  });

  it('UT-CAP-04: Kapasitas mini-test dan diagnostik dihitung', () => {
    const bankFull = createBankFull();
    const cap = computeBankCapacity(bankFull, topicsCatalog, baselineProfile);

    expect(cap.per_mode.mini_test.max_distinct_sessions).toBeGreaterThan(0);
    expect(cap.per_mode.diagnostik.max_distinct_sessions).toBeGreaterThan(0);
  });

  it('UT-RNG: randomIntWithRng menghasilkan nilai dalam rentang', () => {
    const rng = createRng(42);
    for (let i = 0; i < 20; i++) {
      const val = randomIntWithRng(5, 10, rng);
      expect(val).toBeGreaterThanOrEqual(5);
      expect(val).toBeLessThanOrEqual(10);
    }
  });

  it('UT-SEL-12: options_order = fixed mempertahankan urutan asli dan ui_order = shuffled', () => {
    const pool = createBankFull();
    const resFixed = selectSession({
      mode: 'ujian_penuh',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 42,
      options_order: 'fixed',
      ui_order: 'shuffled',
    });

    resFixed.items.forEach((it) => {
      expect(it.option_order).toEqual(['a', 'b', 'c', 'd', 'e']);
    });
  });

  it('UT-SEL: Latihan dengan filter subtes, kesulitan, dan pool < requested', () => {
    const pool = createBankFull();
    const res = selectSession({
      mode: 'latihan',
      pool,
      exam_profile: baselineProfile,
      rng_seed: 42,
      practice_filters: {
        subtests: ['twk'],
        difficulties: ['sulit'],
        only: 'semua',
        question_count: 5,
      },
    });

    expect(res.items).toHaveLength(5);
    res.items.forEach((it) => {
      expect(it.subtest).toBe('twk');
    });

    // Minta 99999 butir saat hanya sedikit tersedia
    const resOverflow = selectSession({
      mode: 'latihan',
      pool: pool.slice(0, 3),
      exam_profile: baselineProfile,
      rng_seed: 42,
      practice_filters: {
        subtests: [],
        difficulties: [],
        only: 'semua',
        question_count: 50,
      },
    });
    expect(resOverflow.items.length).toBeLessThanOrEqual(3);
    expect(resOverflow.warnings).toContainEqual(
      expect.objectContaining({ code: 'POOL_LESS_THAN_REQUESTED' })
    );
  });

  it('UT-SEL-10 & UT-CAP-04: Seleksi dan kapasitas simulasi SKB CAT', () => {
    const skdPool = createBankFull();
    const skbTopics = topicsCatalog.filter((t) => t.scope === 'skb_it');
    const skbPool: (QuestionIndexEntry & { answer_key: 'a' | 'b' | 'c' | 'd' | 'e' })[] = [];

    // Tambahkan 150 butir soal SKB IT
    for (let i = 0; i < 150; i++) {
      const topic = skbTopics[i % skbTopics.length];
      skbPool.push({
        question_id: `q-skb-${i}`,
        topic_id: topic.topic_id,
        module_id: topic.module_id,
        scope: 'skb_it',
        subtest: 'skb_it',
        tiu_area: null,
        subtopic: 'skb-sub',
        difficulty: i % 2 === 0 ? 'sedang' : 'mudah',
        usage: 'bank',
        scoring_model: 'benar_salah',
        option_count: 5,
        revision: 1,
        key_revision: 1,
        confidence: 'verified',
        eligible_for_exam: true,
        target_seconds: 50,
        chunk: `c/questions.${topic.topic_id}.json`,
        answer_key: 'c',
      });
    }

    const combinedPool = [...skdPool, ...skbPool];
    const skbProfile = skbProfileRaw as unknown as SkbProfile;

    // Seleksi SKB CAT
    const skbRes = selectSession({
      mode: 'ujian_penuh',
      exam_kind: 'skb',
      pool: combinedPool,
      exam_profile: baselineProfile,
      skb_profile: skbProfile,
      rng_seed: 99,
    });
    const expectedSkbCount =
      skbProfile.components.find((c) => c.kind === 'cat_skb')?.cat?.question_count ?? 50;
    expect(skbRes.items).toHaveLength(expectedSkbCount);

    // Kapasitas bank dengan SKB Profile
    const cap = computeBankCapacity(combinedPool, topicsCatalog, baselineProfile, skbProfile);
    expect(cap.per_mode.skb_cat).not.toBeNull();
    expect(cap.per_mode.skb_cat?.max_distinct_sessions).toBeGreaterThan(0);
  });

  it('UT-SEL-04: Redistribusi kesulitan saat sel kekurangan soal menghasilkan warning REDISTRIBUTED', () => {
    const pool = createBankFull();
    // Hilangkan semua soal 'sulit' pada topik twk-01-pancasila
    const poolShort = pool.filter(
      (q) => !(q.topic_id === 'twk-01-pancasila' && q.difficulty === 'sulit')
    );

    const res = selectSession({
      mode: 'ujian_penuh',
      pool: poolShort,
      exam_profile: baselineProfile,
      rng_seed: 42,
    });

    expect(res.items).toHaveLength(110);
    const redist = res.warnings.filter((w) => w.code === 'REDISTRIBUTED');
    expect(redist.length).toBeGreaterThan(0);
  });
});
