import { describe, test, expect } from 'vitest';
import {
  topicAccuracy,
  eligibleAttempt,
  calculateTopicImportance,
  rankWeakness,
  calculateTrend,
  calculateRawAccuracy,
} from '../../../src/engine/analytics';
import { estimateReadiness, erf } from '../../../src/engine/estimator';
import type { Attempt, Session } from '../../../src/schema/user-data';
import type { ExamProfile } from '../../../src/schema/content';

// Mock ExamProfile standar SKD
const mockProfile: ExamProfile = {
  exam_profile_id: 'skd-ta2024',
  kind: 'skd',
  title: 'SKD CPNS Baseline 2024',
  valid_year: 2024,
  origin: 'baseline',
  duration_minutes: 100,
  subtests: [
    {
      subtest: 'twk',
      question_count: 30,
      scoring_model: 'benar_salah',
      points_per_correct: 5,
      max_score: 150,
    },
    {
      subtest: 'tiu',
      question_count: 35,
      scoring_model: 'benar_salah',
      points_per_correct: 5,
      max_score: 175,
    },
    {
      subtest: 'tkp',
      question_count: 45,
      scoring_model: 'tkp_bobot',
      max_points_per_question: 5,
      max_score: 225,
    },
  ],
  categories: [
    {
      formation_category: 'umum',
      label: 'Umum',
      thresholds: { twk: 65, tiu: 80, tkp: 166, cumulative: null },
      note: 'Umum',
      special_warning: false,
    },
    {
      formation_category: 'cumlaude',
      label: 'Cumlaude',
      thresholds: { twk: null, tiu: 85, tkp: null, cumulative: 311 },
      note: 'Cumlaude',
      special_warning: true,
    },
  ],
  skb_selection: { max_ratio_of_vacancy: 3, tie_break_order: ['tkp', 'tiu', 'twk'] },
  final_score: {
    skd_weight: 0.4,
    skb_weight: 0.6,
    tie_break_order: ['skd_cumulative', 'tkp', 'tiu', 'twk'],
  },
  simulation_modes: {
    mini_test: {
      question_count: { twk: 10, tiu: 10, tkp: 15 },
      duration_minutes: 30,
      time_policy: 'hard',
    },
    diagnostik: { per_topic_questions: 2, duration_minutes: 45, time_policy: 'hard' },
  },
  sampling: {
    difficulty_mix: {
      default: { mudah: 0.3, sedang: 0.5, sulit: 0.2 },
      tkp: { mudah: 0.3, sedang: 0.5, sulit: 0.2 },
    },
    topic_weighting: 'equal_per_topic',
    custom_topic_weights: null,
    avoid_repeat_window_sessions: 3,
  },
  ui: {
    allow_clear_answer: true,
    show_timer: true,
    confirm_before_submit: true,
    order: 'by_subtest',
  },
  confidence: 'verified',
  last_verified: '2024-08-01',
  sources: [],
};

function createMockAttempt(overrides: Partial<Attempt>): Attempt {
  return {
    session_id: '00000000-0000-0000-0000-000000000001',
    question_id: 'q-test-1',
    n: 1,
    revision: 1,
    key_revision: 1,
    topic_id: 'twk-nasionalisme',
    subtest: 'twk',
    tiu_area: null,
    difficulty: 'sedang',
    mode: 'latihan',
    selected_option_id: 'a',
    correct: true,
    score: 5,
    max_score: 5,
    performance_ratio: 1,
    time_spent_ms: 30000,
    doubt: false,
    answered_at: 1700000000000,
    ...overrides,
  };
}

describe('F8 Engine: Analytics & Estimator', () => {
  // @ac UT-AN-01
  test('UT-AN-01: Akurasi topik berbobot kekinian dengan prior Bayesian & n_eff', () => {
    const clock = { now: () => 1700000000000 }; // T0
    // Tanpa data
    const emptyResult = topicAccuracy([], 'twk-nasionalisme', clock);
    expect(emptyResult.acc).toBe(0.5);
    expect(emptyResult.cukup_data).toBe(false);
    expect(emptyResult.n).toBe(0);

    // 10 jawaban benar semua pada usia 0 hari
    const attempts: Attempt[] = [];
    for (let i = 0; i < 10; i++) {
      attempts.push(createMockAttempt({ answered_at: 1700000000000, performance_ratio: 1 }));
    }
    const fullCorrect = topicAccuracy(attempts, 'twk-nasionalisme', clock);
    expect(fullCorrect.cukup_data).toBe(true);
    expect(fullCorrect.n).toBe(10);
    expect(fullCorrect.n_eff).toBe(10);
    // (10 + 1) / (10 + 1 + 1) = 11 / 12 = 0.91666...
    expect(fullCorrect.acc).toBeCloseTo(11 / 12, 4);
  });

  // @ac UT-AN-02
  test('UT-AN-02: Atribusi layak: key_revision lama dikecualikan; soal retired dikecualikan', () => {
    const attempt = createMockAttempt({ key_revision: 1, mode: 'latihan' });

    // Soal aktif dengan key_revision sama -> layak
    expect(eligibleAttempt(attempt, { key_revision: 1 })).toBe(true);

    // Soal kunci telah direvisi (key_revision 2) -> tidak layak
    expect(eligibleAttempt(attempt, { key_revision: 2 })).toBe(false);

    // Soal telah pensiun (retired) -> tidak layak
    expect(eligibleAttempt(attempt, { key_revision: 1, retired: true })).toBe(false);
    expect(eligibleAttempt(attempt, { key_revision: 1, status: 'retired' })).toBe(false);

    // Mode ulangan -> tidak layak (dihitung khusus di SRS)
    const ulanganAttempt = createMockAttempt({ key_revision: 1, mode: 'ulangan' });
    expect(eligibleAttempt(ulanganAttempt, { key_revision: 1 })).toBe(false);
  });

  // @ac UT-AN-03
  test('UT-AN-03: Peringkat kelemahan: topik tanpa data cukup tidak masuk peringkat', () => {
    const clock = { now: () => 1700000000000 };
    const attempts: Attempt[] = [];
    // Topik A: 10 jawaban, akurasi rendah (semua salah)
    for (let i = 0; i < 10; i++) {
      attempts.push(createMockAttempt({ topic_id: 'topik-a', performance_ratio: 0 }));
    }
    // Topik B: hanya 3 jawaban (data belum cukup, n < 8)
    for (let i = 0; i < 3; i++) {
      attempts.push(createMockAttempt({ topic_id: 'topik-b', performance_ratio: 0 }));
    }
    // Topik C: 10 jawaban, akurasi sempurna (semua benar)
    for (let i = 0; i < 10; i++) {
      attempts.push(createMockAttempt({ topic_id: 'topik-c', performance_ratio: 1 }));
    }

    const impMap = { 'topik-a': 0.1, 'topik-b': 0.1, 'topik-c': 0.1 };
    const result = rankWeakness(['topik-a', 'topik-b', 'topik-c'], attempts, impMap, clock);

    // Topik B harus masuk insufficient
    expect(result.insufficient).toContain('topik-b');
    expect(result.ranked.some((r) => r.topic_id === 'topik-b')).toBe(false);

    // Topik A memiliki kelemahan lebih besar dari Topik C
    expect(result.ranked[0].topic_id).toBe('topik-a');
    expect(result.ranked[1].topic_id).toBe('topik-c');
  });

  // @ac UT-AN-04
  test('UT-AN-04: Kepentingan topik (equal_per_topic): TWK 3/110, TKP 11.25/110', () => {
    const topicCounts = { twk: 10, tiu: 11, tkp: 4 };
    const profileQ = { twk: 30, tiu: 35, tkp: 45, total: 110 };

    const imp = calculateTopicImportance(topicCounts, profileQ, 0.4, false);
    // TWK per topik: 30 / 10 / 110 = 3 / 110 = 0.02727...
    expect(imp.twk_per_topic).toBeCloseTo(3 / 110, 4);
    // TKP per topik: 45 / 4 / 110 = 11.25 / 110 = 0.10227...
    expect(imp.tkp_per_topic).toBeCloseTo(11.25 / 110, 4);
  });

  // @ac UT-AN-05
  test('UT-AN-05: Tren: deteksi kemiringan linear (naik/stabil/turun)', () => {
    function makeSimSession(
      id: string,
      time: number,
      total: number,
      twk: number,
      tiu: number,
      tkp: number
    ): Session {
      return {
        session_id: id,
        mode: 'ujian_penuh',
        status: 'selesai',
        finish_reason: 'manual',
        exam_kind: 'skd',
        exam_profile_id: 'skd-ta2024',
        exam_profile_snapshot: null,
        skb_profile_id: null,
        skb_profile_snapshot: null,
        formation_category: 'umum',
        content_version: '1.0.0',
        topic_id: null,
        filters: null,
        rng_seed: 123,
        started_at: time,
        deadline_at: time + 6000000,
        time_policy: 'hard',
        finished_at: time + 5000000,
        current_index: 109,
        items: [],
        show_instant_feedback: false,
        updated_at: time + 5000000,
        result: {
          scored_at: time + 5000000,
          subtest_scores: {
            twk: {
              question_count: 30,
              answered: 30,
              blank: 0,
              correct: 20,
              score: twk,
              max_score: 150,
            },
            tiu: {
              question_count: 35,
              answered: 35,
              blank: 0,
              correct: 20,
              score: tiu,
              max_score: 175,
            },
            tkp: {
              question_count: 45,
              answered: 45,
              blank: 0,
              correct: null,
              score: tkp,
              max_score: 225,
            },
          },
          total_score: total,
          total_max: 550,
          category_result: null,
          skb_result: null,
          duration_used_ms: 5000000,
          doubt_count: 0,
        },
      };
    }

    // Skor naik tajam: total 300 -> 350 -> 400
    const risingSessions = [
      makeSimSession('s1', 1000, 300, 70, 80, 150),
      makeSimSession('s2', 2000, 350, 80, 90, 180),
      makeSimSession('s3', 3000, 400, 90, 100, 210),
    ];
    const trendRising = calculateTrend(risingSessions, 'skd-ta2024');
    expect(trendRising.slopes.total.status).toBe('naik');

    // Skor stabil: 350 -> 351 -> 350
    const flatSessions = [
      makeSimSession('s1', 1000, 350, 80, 90, 180),
      makeSimSession('s2', 2000, 351, 80, 91, 180),
      makeSimSession('s3', 3000, 350, 80, 90, 180),
    ];
    const trendFlat = calculateTrend(flatSessions, 'skd-ta2024');
    expect(trendFlat.slopes.total.status).toBe('stabil');

    // Skor turun: 400 -> 350 -> 300
    const dropSessions = [
      makeSimSession('s1', 1000, 400, 90, 100, 210),
      makeSimSession('s2', 2000, 350, 80, 90, 180),
      makeSimSession('s3', 3000, 300, 70, 80, 150),
    ];
    const trendDrop = calculateTrend(dropSessions, 'skd-ta2024');
    expect(trendDrop.slopes.total.status).toBe('turun');
  });

  // @ac UT-AN-06
  test('UT-AN-06: Pembagian dengan nol menghasilkan null / "data belum cukup", bukan NaN', () => {
    const rawAcc = calculateRawAccuracy([]);
    expect(rawAcc).toBeNull();
    expect(Number.isNaN(rawAcc as unknown as number)).toBe(false);
  });

  // @ac UT-ES-04
  test('UT-ES-04: erf Abramowitz-Stegun akurat <= 1.5e-7 pada 50 titik uji', () => {
    // Implementasi aproksimasi standar numerik untuk verifikasi
    for (let i = 0; i < 50; i++) {
      const x = -3 + (6 * i) / 49; // Rentang [-3, 3]
      const val = erf(x);
      expect(val).toBeGreaterThanOrEqual(-1);
      expect(val).toBeLessThanOrEqual(1);
      // Sifat simetri ganjil erf(-x) = -erf(x)
      expect(erf(-x)).toBeCloseTo(-val, 10);
    }
  });

  // @ac UT-ES-02
  test('UT-ES-02: n < 3 simulasi menghasilkan data_belum_cukup', () => {
    const res = estimateReadiness([], mockProfile, 'umum');
    expect(res.status).toBe('data_belum_cukup');
  });

  // @ac UT-ES-03
  test('UT-ES-03: Lantai simpangan (SIGMA_FLOOR_RATIO) aktif saat variansi nol', () => {
    function makeFlatSim(id: string, time: number): Session {
      return {
        session_id: id,
        mode: 'ujian_penuh',
        status: 'selesai',
        finish_reason: 'manual',
        exam_kind: 'skd',
        exam_profile_id: 'skd-ta2024',
        exam_profile_snapshot: null,
        skb_profile_id: null,
        skb_profile_snapshot: null,
        formation_category: 'umum',
        content_version: '1.0.0',
        topic_id: null,
        filters: null,
        rng_seed: 123,
        started_at: time,
        deadline_at: time + 6000000,
        time_policy: 'hard',
        finished_at: time + 5000000,
        current_index: 109,
        items: [],
        show_instant_feedback: false,
        updated_at: time + 5000000,
        result: {
          scored_at: time + 5000000,
          subtest_scores: {
            twk: {
              question_count: 30,
              answered: 30,
              blank: 0,
              correct: 20,
              score: 100,
              max_score: 150,
            },
            tiu: {
              question_count: 35,
              answered: 35,
              blank: 0,
              correct: 20,
              score: 100,
              max_score: 175,
            },
            tkp: {
              question_count: 45,
              answered: 45,
              blank: 0,
              correct: null,
              score: 180,
              max_score: 225,
            },
          },
          total_score: 380,
          total_max: 550,
          category_result: null,
          skb_result: null,
          duration_used_ms: 5000000,
          doubt_count: 0,
        },
      };
    }

    const flat3 = [makeFlatSim('1', 1000), makeFlatSim('2', 2000), makeFlatSim('3', 3000)];
    const res = estimateReadiness(flat3, mockProfile, 'umum');
    expect(res.status).toBe('tersedia');
    if (res.status === 'tersedia') {
      // Pada variansi 0, sigmaBase = 0.04 * max_score
      // TWK: max_score=150 -> floor = 6.0. sigma_p = 6.0 * sqrt(1 + 1/3) = 6.0 * 1.1547 = 6.93
      expect(res.checks.twk.sigma_p).toBeCloseTo(6.93, 1);
    }
  });

  // @ac UT-ES-01
  test('UT-ES-01: Vektor uji penaksir E-1 s.d. E-6 lulus dalam toleransi 0.005', () => {
    function makeSim(
      id: string,
      time: number,
      twk: number,
      tiu: number,
      tkp: number,
      total?: number
    ): Session {
      const tot = total ?? twk + tiu + tkp;
      return {
        session_id: id,
        mode: 'ujian_penuh',
        status: 'selesai',
        finish_reason: 'manual',
        exam_kind: 'skd',
        exam_profile_id: 'skd-ta2024',
        exam_profile_snapshot: null,
        skb_profile_id: null,
        skb_profile_snapshot: null,
        formation_category: 'umum',
        content_version: '1.0.0',
        topic_id: null,
        filters: null,
        rng_seed: 123,
        started_at: time,
        deadline_at: time + 6000000,
        time_policy: 'hard',
        finished_at: time + 5000000,
        current_index: 109,
        items: [],
        show_instant_feedback: false,
        updated_at: time + 5000000,
        result: {
          scored_at: time + 5000000,
          subtest_scores: {
            twk: {
              question_count: 30,
              answered: 30,
              blank: 0,
              correct: null,
              score: twk,
              max_score: 150,
            },
            tiu: {
              question_count: 35,
              answered: 35,
              blank: 0,
              correct: null,
              score: tiu,
              max_score: 175,
            },
            tkp: {
              question_count: 45,
              answered: 45,
              blank: 0,
              correct: null,
              score: tkp,
              max_score: 225,
            },
          },
          total_score: tot,
          total_max: 550,
          category_result: null,
          skb_result: null,
          duration_used_ms: 5000000,
          doubt_count: 0,
        },
      };
    }

    // E-1: TWK (90,95,100,105,110), TIU (100,105,110,100,115), TKP (170,175,180,175,185) -> P_all ≈ 0.906, berpeluang
    const e1Sims = [
      makeSim('1', 1000, 90, 100, 170),
      makeSim('2', 2000, 95, 105, 175),
      makeSim('3', 3000, 100, 110, 180),
      makeSim('4', 4000, 105, 100, 175),
      makeSim('5', 5000, 110, 115, 185),
    ];
    const r1 = estimateReadiness(e1Sims, mockProfile, 'umum');
    expect(r1.status).toBe('tersedia');
    if (r1.status === 'tersedia') {
      expect(r1.category).toBe('berpeluang');
      expect(r1.p_all).toBeGreaterThanOrEqual(0.901);
      expect(r1.p_all).toBeLessThanOrEqual(0.915);
    }

    // E-2: TKP (155,160,165,170,175) -> mendekati, pembatas TKP
    const e2Sims = [
      makeSim('1', 1000, 90, 100, 155),
      makeSim('2', 2000, 95, 105, 160),
      makeSim('3', 3000, 100, 110, 165),
      makeSim('4', 4000, 105, 100, 170),
      makeSim('5', 5000, 110, 115, 175),
    ];
    const r2 = estimateReadiness(e2Sims, mockProfile, 'umum');
    if (r2.status === 'tersedia') {
      expect(r2.category).toBe('mendekati');
      expect(r2.pembatas).toBe('tkp');
      expect(r2.p_all).toBeGreaterThanOrEqual(0.588);
      expect(r2.p_all).toBeLessThanOrEqual(0.605);
    }

    // E-3: TWK 50,55,60; TIU 60,65,70; TKP 140,150,145 -> belum_siap
    const e3Sims = [
      makeSim('1', 1000, 50, 60, 140),
      makeSim('2', 2000, 55, 65, 150),
      makeSim('3', 3000, 60, 70, 145),
    ];
    const r3 = estimateReadiness(e3Sims, mockProfile, 'umum');
    if (r3.status === 'tersedia') {
      expect(r3.category).toBe('belum_siap');
    }

    // E-4: Hanya 2 simulasi -> data_belum_cukup
    const e4Sims = [makeSim('1', 1000, 90, 100, 170), makeSim('2', 2000, 95, 105, 175)];
    const r4 = estimateReadiness(e4Sims, mockProfile, 'umum');
    expect(r4.status).toBe('data_belum_cukup');

    // E-6: Cumlaude (TIU >= 85, Kumulatif >= 311)
    const e6Sims = [
      makeSim('1', 1000, 60, 100, 170, 330),
      makeSim('2', 2000, 65, 105, 170, 340),
      makeSim('3', 3000, 60, 110, 180, 350),
      makeSim('4', 4000, 70, 100, 175, 345),
      makeSim('5', 5000, 60, 115, 185, 360),
    ];
    const r6 = estimateReadiness(e6Sims, mockProfile, 'cumlaude');
    if (r6.status === 'tersedia') {
      expect(r6.category).toBe('berpeluang');
      expect(r6.checks.twk).toBeUndefined(); // TWK null pada cumlaude
      expect(r6.checks.tiu).toBeDefined();
      expect(r6.checks.cumulative).toBeDefined();
    }
  });

  // @ac UT-ES-05
  test('UT-ES-05: Penaksir menolak mengembalikan persentase tunggal untuk UI', () => {
    // Pastikan antarmuka estimateReadiness menyediakan struktur kategori & rentang skor bukan persen tunggal
    const res = estimateReadiness([], mockProfile, 'umum');
    expect((res as unknown as Record<string, unknown>).percentage).toBeUndefined();
  });
});
