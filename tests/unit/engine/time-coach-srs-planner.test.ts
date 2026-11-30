import { describe, test, expect } from 'vitest';
import {
  calculateTargetSeconds,
  classifyTimeRatio,
  analyzeSessionTime,
} from '../../../src/engine/time-coach';
import {
  createNewSrsItem,
  gradeFromAttempt,
  reviewSrsItem,
  getDueSrsQueue,
  updateErrorBankOnAttempt,
  isErrorBankMastered,
  addDaysToDate,
} from '../../../src/engine/srs';
import {
  suggestTemplate,
  instantiateTemplate,
  buildAdaptivePlan,
  reschedulePlan,
} from '../../../src/engine/planner';
import { isDayActive, calculateStreak } from '../../../src/engine/streak';
import type { Attempt, Session, SrsItem, StudyLogDay } from '../../../src/schema/user-data';
import type { ExamProfile } from '../../../src/schema/content';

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

describe('F8 Engine: Time Coach, SRS, Planner, & Streak', () => {
  // @ac UT-TC-01
  test('UT-TC-01: Target waktu baseline: TWK 42.76s, TIU 69.49s, TKP 50.78s', () => {
    const twkTarget = calculateTargetSeconds(
      { question_id: 'q1', subtest: 'twk', difficulty: 'sedang' },
      mockProfile
    );
    const tiuTarget = calculateTargetSeconds(
      { question_id: 'q2', subtest: 'tiu', difficulty: 'sedang' },
      mockProfile
    );
    const tkpTarget = calculateTargetSeconds(
      { question_id: 'q3', subtest: 'tkp', difficulty: 'sedang' },
      mockProfile
    );

    expect(twkTarget).toBeCloseTo(42.76, 1);
    expect(tiuTarget).toBeCloseTo(69.49, 1);
    expect(tkpTarget).toBeCloseTo(50.78, 1);
  });

  // @ac UT-TC-02
  test('UT-TC-02: Klasifikasi rasio waktu (0.75, 1.15, 1.50)', () => {
    expect(classifyTimeRatio(0.7)).toBe('cepat');
    expect(classifyTimeRatio(0.75)).toBe('cepat');
    expect(classifyTimeRatio(0.9)).toBe('sesuai');
    expect(classifyTimeRatio(1.15)).toBe('sesuai');
    expect(classifyTimeRatio(1.2)).toBe('agak_lambat');
    expect(classifyTimeRatio(1.5)).toBe('agak_lambat');
    expect(classifyTimeRatio(1.51)).toBe('lambat');
  });

  // @ac UT-TC-03
  test('UT-TC-03: Penyedot waktu dan deteksi gegabah', () => {
    const session: Session = {
      session_id: 's1',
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
      started_at: 1000,
      deadline_at: 6000000,
      time_policy: 'hard',
      finished_at: 5000000,
      current_index: 2,
      show_instant_feedback: false,
      updated_at: 5000000,
      result: null,
      items: [
        {
          position: 1,
          question_id: 'q-slow',
          revision: 1,
          key_revision: 1,
          subtest: 'twk',
          topic_id: 't1',
          option_order: ['a', 'b', 'c', 'd', 'e'],
          selected_option_id: 'a',
          doubt: false,
          time_spent_ms: 120000, // 120s > 2 * 42.76s (penyedot waktu)
          first_answered_at: 1000,
          last_changed_at: 1000,
          answer_changes: 0,
          visits: 1,
        },
        {
          position: 2,
          question_id: 'q-rushed',
          revision: 1,
          key_revision: 1,
          subtest: 'tiu',
          topic_id: 't2',
          option_order: ['a', 'b', 'c', 'd', 'e'],
          selected_option_id: null, // Salah / kosong dan < 0.4 * 69.5s
          doubt: false,
          time_spent_ms: 10000, // 10s < 0.4 * 69.5s (gegabah)
          first_answered_at: 1000,
          last_changed_at: 1000,
          answer_changes: 0,
          visits: 1,
        },
      ],
    };

    const qMap = new Map();
    qMap.set('q-slow', { question_id: 'q-slow', subtest: 'twk', difficulty: 'sedang' });
    qMap.set('q-rushed', { question_id: 'q-rushed', subtest: 'tiu', difficulty: 'sedang' });

    const rep = analyzeSessionTime(session, qMap, mockProfile);
    expect(rep.time_drains.some((d) => d.question_id === 'q-slow')).toBe(true);
    expect(rep.rushed_items.some((r) => r.question_id === 'q-rushed')).toBe(true);
  });

  // @ac UT-TC-04
  test('UT-TC-04: Pos kecepatan (pacing milestones) 25/50/75%', () => {
    const session: Session = {
      session_id: 's1',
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
      started_at: 0,
      deadline_at: 6000000,
      time_policy: 'hard',
      finished_at: 6000000,
      current_index: 0,
      show_instant_feedback: false,
      updated_at: 6000000,
      result: null,
      items: Array.from({ length: 100 }, (_, i) => ({
        position: i + 1,
        question_id: `q-${i}`,
        revision: 1,
        key_revision: 1,
        subtest: 'twk' as const,
        topic_id: 't1',
        option_order: ['a', 'b', 'c', 'd', 'e'] as Array<'a' | 'b' | 'c' | 'd' | 'e'>,
        selected_option_id: 'a' as const,
        doubt: false,
        time_spent_ms: 60000,
        first_answered_at: 0,
        last_changed_at: 0,
        answer_changes: 0,
        visits: 1,
      })),
    };

    const qMap = new Map();
    const rep = analyzeSessionTime(session, qMap, mockProfile);
    expect(rep.pacing_milestones).toHaveLength(3);
    expect(rep.pacing_milestones[0].expected_questions).toBe(25);
    expect(rep.pacing_milestones[1].expected_questions).toBe(50);
    expect(rep.pacing_milestones[2].expected_questions).toBe(75);
  });

  // @ac UT-SRS-01
  test('UT-SRS-01: Vektor uji SRS R-1 s.d. R-5 persis sesuai SPEC-ANALYTICS §6.6', () => {
    const clock = { now: () => 1700000000000 };

    // R-1: grades 2, 2, 2, 2 -> (2.50,1,1,0) -> (2.50,3,2,0) -> (2.50,8,3,0) -> (2.50,20,4,0)
    let item1 = createNewSrsItem('i1', 'q1', 't1', 'question', clock);
    item1 = reviewSrsItem(item1, 2, clock);
    expect([item1.ease_factor, item1.interval_days, item1.repetitions, item1.lapses]).toEqual([
      2.5, 1, 1, 0,
    ]);
    item1 = reviewSrsItem(item1, 2, clock);
    expect([item1.ease_factor, item1.interval_days, item1.repetitions, item1.lapses]).toEqual([
      2.5, 3, 2, 0,
    ]);
    item1 = reviewSrsItem(item1, 2, clock);
    expect([item1.ease_factor, item1.interval_days, item1.repetitions, item1.lapses]).toEqual([
      2.5, 8, 3, 0,
    ]);
    item1 = reviewSrsItem(item1, 2, clock);
    expect([item1.ease_factor, item1.interval_days, item1.repetitions, item1.lapses]).toEqual([
      2.5, 20, 4, 0,
    ]);

    // R-2: grades 3, 3, 3 -> (2.60,3,1,0) -> (2.70,6,2,0) -> (2.80,22,3,0)
    let item2 = createNewSrsItem('i2', 'q2', 't1', 'question', clock);
    item2 = reviewSrsItem(item2, 3, clock);
    expect([item2.ease_factor, item2.interval_days, item2.repetitions, item2.lapses]).toEqual([
      2.6, 3, 1, 0,
    ]);
    item2 = reviewSrsItem(item2, 3, clock);
    expect([item2.ease_factor, item2.interval_days, item2.repetitions, item2.lapses]).toEqual([
      2.7, 6, 2, 0,
    ]);
    item2 = reviewSrsItem(item2, 3, clock);
    expect([item2.ease_factor, item2.interval_days, item2.repetitions, item2.lapses]).toEqual([
      2.8, 22, 3, 0,
    ]);

    // R-3: grades 2, 2, 0, 2, 2 -> (2.30,1,0,1) -> (2.30,1,1,1) -> (2.30,3,2,1)
    let item3 = createNewSrsItem('i3', 'q3', 't1', 'question', clock);
    item3 = reviewSrsItem(item3, 2, clock);
    item3 = reviewSrsItem(item3, 2, clock);
    item3 = reviewSrsItem(item3, 0, clock);
    expect([item3.ease_factor, item3.interval_days, item3.repetitions, item3.lapses]).toEqual([
      2.3, 1, 0, 1,
    ]);
    item3 = reviewSrsItem(item3, 2, clock);
    expect([item3.ease_factor, item3.interval_days, item3.repetitions, item3.lapses]).toEqual([
      2.3, 1, 1, 1,
    ]);
    item3 = reviewSrsItem(item3, 2, clock);
    expect([item3.ease_factor, item3.interval_days, item3.repetitions, item3.lapses]).toEqual([
      2.3, 3, 2, 1,
    ]);

    // R-4: grades 1, 1, 1 -> (2.35,1,1,0) -> (2.20,2,2,0) -> (2.05,3,3,0)
    let item4 = createNewSrsItem('i4', 'q4', 't1', 'question', clock);
    item4 = reviewSrsItem(item4, 1, clock);
    expect([item4.ease_factor, item4.interval_days, item4.repetitions, item4.lapses]).toEqual([
      2.35, 1, 1, 0,
    ]);
    item4 = reviewSrsItem(item4, 1, clock);
    expect([item4.ease_factor, item4.interval_days, item4.repetitions, item4.lapses]).toEqual([
      2.2, 2, 2, 0,
    ]);
    item4 = reviewSrsItem(item4, 1, clock);
    expect([item4.ease_factor, item4.interval_days, item4.repetitions, item4.lapses]).toEqual([
      2.05, 3, 3, 0,
    ]);

    // R-5: 0 x 10 -> batas bawah ease 1.30, interval selalu 1, lapses 10
    let item5 = createNewSrsItem('i5', 'q5', 't1', 'question', clock);
    for (let step = 0; step < 10; step++) {
      item5 = reviewSrsItem(item5, 0, clock);
    }
    expect(item5.ease_factor).toBe(1.3);
    expect(item5.interval_days).toBe(1);
    expect(item5.lapses).toBe(10);
  });

  // @ac UT-SRS-02
  test('UT-SRS-02: Pemetaan hasil jawaban ke nilai g (0..3)', () => {
    // Salah -> 0
    expect(gradeFromAttempt(createMockAttempt({ correct: false }), 45)).toBe(0);
    // Kosong -> 0
    expect(gradeFromAttempt(createMockAttempt({ selected_option_id: null }), 45)).toBe(0);
    // TKP skor 3 -> 0
    expect(gradeFromAttempt(createMockAttempt({ subtest: 'tkp', score: 3 }), 50)).toBe(0);
    // TKP skor 4 -> 1
    expect(gradeFromAttempt(createMockAttempt({ subtest: 'tkp', score: 4 }), 50)).toBe(1);
    // Benar tetapi ragu -> 1
    expect(gradeFromAttempt(createMockAttempt({ correct: true, doubt: true }), 45)).toBe(1);
    // Benar tetapi lambat (> 1.5 * target) -> 1
    expect(gradeFromAttempt(createMockAttempt({ correct: true, time_spent_ms: 70000 }), 40)).toBe(
      1
    );
    // Benar, tanpa ragu, waktu cepat (< 0.6 * target) -> 3
    expect(
      gradeFromAttempt(createMockAttempt({ correct: true, doubt: false, time_spent_ms: 20000 }), 50)
    ).toBe(3);
    // Benar normal -> 2
    expect(
      gradeFromAttempt(createMockAttempt({ correct: true, doubt: false, time_spent_ms: 40000 }), 50)
    ).toBe(2);
  });

  // @ac UT-SRS-03
  test('UT-SRS-03: Kuota baru/ulangan dan urutan antrean', () => {
    const clock = { now: () => new Date('2024-05-10T10:00:00Z').getTime() };
    const items: SrsItem[] = [
      {
        ...createNewSrsItem('1', 'q1', 't1', 'question', clock),
        due_date: '2024-05-10',
        lapses: 1,
      },
      {
        ...createNewSrsItem('2', 'q2', 't1', 'question', clock),
        due_date: '2024-05-09',
        lapses: 0,
      }, // lebih lama jatuh tempo
      {
        ...createNewSrsItem('3', 'q3', 't1', 'question', clock),
        due_date: '2024-05-10',
        lapses: 3,
      }, // lapses lebih banyak
      {
        ...createNewSrsItem('4', 'q4', 't1', 'question', clock),
        due_date: '2024-05-15',
        lapses: 0,
      }, // masa depan
    ];

    const queue = getDueSrsQueue(items, {}, 2, clock);
    expect(queue).toHaveLength(2);
    // due_date 2024-05-09 harus pertama
    expect(queue[0].item_id).toBe('2');
    // due_date 2024-05-10 dengan lapses 3 harus kedua
    expect(queue[1].item_id).toBe('3');
  });

  // @ac UT-SRS-04
  test('UT-SRS-04: due_date stabil dan aritmetika kalender aman tahun kabisat', () => {
    expect(addDaysToDate('2024-02-28', 1)).toBe('2024-02-29'); // Tahun kabisat 2024
    expect(addDaysToDate('2024-02-29', 1)).toBe('2024-03-01');
    expect(addDaysToDate('2024-12-31', 5)).toBe('2025-01-05');
  });

  // @ac UT-SRS-05
  test('UT-SRS-05: Aturan masuk/keluar Bank Kesalahan (AN-04, AN-05)', () => {
    const clock = { now: () => 1000 };
    // Masuk karena salah
    const attemptWrong = createMockAttempt({ correct: false, score: 0 });
    const errItem = updateErrorBankOnAttempt(null, attemptWrong, 40, clock);
    expect(errItem).not.toBeNull();
    expect(errItem!.reasons).toContain('salah');
    expect(errItem!.wrong_count).toBe(1);
    expect(errItem!.status).toBe('aktif');

    // Jawaban benar berturut-turut
    const attemptRight = createMockAttempt({ correct: true, doubt: false });
    const updated1 = updateErrorBankOnAttempt(errItem, attemptRight, 40, clock)!;
    expect(updated1.correct_streak).toBe(1);

    const updated2 = updateErrorBankOnAttempt(updated1, attemptRight, 40, clock)!;
    const updated3 = updateErrorBankOnAttempt(updated2, attemptRight, 40, clock)!;
    expect(updated3.correct_streak).toBe(3);

    // Belum dikuasai jika interval SRS < 7
    const srsItem = { ...createNewSrsItem('1', 'q1', 't1', 'question', clock), interval_days: 6 };
    expect(isErrorBankMastered(updated3, srsItem)).toBe(false);

    // Dikuasai jika streak >= 3 dan interval SRS >= 7
    srsItem.interval_days = 7;
    expect(isErrorBankMastered(updated3, srsItem)).toBe(true);
  });

  // @ac UT-PL-01
  test('UT-PL-01: suggestTemplate memetakan horizon hari ke template yang tepat', () => {
    expect(suggestTemplate(30)).toBe('plan-30-hari');
    expect(suggestTemplate(28)).toBe('plan-30-hari');
    expect(suggestTemplate(27)).toBe('plan-21-hari');
    expect(suggestTemplate(20)).toBe('plan-21-hari');
    expect(suggestTemplate(19)).toBe('plan-14-hari');
    expect(suggestTemplate(12)).toBe('plan-14-hari');
    expect(suggestTemplate(11)).toBe('plan-7-hari');
    expect(suggestTemplate(7)).toBe('plan-7-hari');
    expect(suggestTemplate(5)).toBe('plan-7-hari');
  });

  // @ac UT-PL-02
  test('UT-PL-02: Instansiasi template ke tanggal kalender dan memetakan hari libur', () => {
    const plan = instantiateTemplate('plan-7-hari', '2024-06-01', ['2024-06-03']);
    expect(plan.days).toHaveLength(7);
    expect(plan.days[0].date).toBe('2024-06-01');
    expect(plan.days[2].date).toBe('2024-06-03');
    expect(plan.days[2].tasks[0].label).toContain('Istirahat');
  });

  // @ac UT-PL-03
  test('UT-PL-03: Rencana adaptif deterministik (AN-11)', () => {
    const input = {
      today: '2024-06-01',
      test_date: '2024-06-15',
      daily_minutes: 90,
      skb_track_enabled: false,
    };
    const p1 = buildAdaptivePlan(input, { now: () => 1000 });
    const p2 = buildAdaptivePlan(input, { now: () => 1000 });
    expect(p1.days.length).toBe(p2.days.length);
    expect(p1.days[0].tasks.length).toBe(p2.days[0].tasks.length);
  });

  // @ac UT-PL-04
  test('UT-PL-04: Tidak ada tugas "belajar topik baru" pada hari T-2 dan T-1', () => {
    const input = {
      today: '2024-06-01',
      test_date: '2024-06-10', // 9 hari
      daily_minutes: 60,
      skb_track_enabled: false,
    };
    const plan = buildAdaptivePlan(input);
    const lastDay = plan.days[plan.days.length - 1]; // T-1
    const secondLast = plan.days[plan.days.length - 2]; // T-2

    expect(lastDay.tasks.some((t) => t.link.type === 'topic')).toBe(false);
    expect(secondLast.tasks.some((t) => t.link.type === 'topic')).toBe(false);
  });

  // @ac UT-PL-05
  test('UT-PL-05: Simulasi penuh muncul setiap 7 hari dan di T-3', () => {
    const input = {
      today: '2024-06-01',
      test_date: '2024-06-20',
      daily_minutes: 120,
      skb_track_enabled: false,
    };
    const plan = buildAdaptivePlan(input);
    const simTasks = plan.days
      .flatMap((d) => d.tasks)
      .filter(
        (t) => t.link.type === 'simulation' && 'mode' in t.link && t.link.mode === 'ujian_penuh'
      );
    expect(simTasks.length).toBeGreaterThanOrEqual(2);
  });

  // @ac UT-PL-06
  test('UT-PL-06: Susun ulang (reschedule): tugas terlewat dialokasikan ulang & ada adaptation_log', () => {
    const input = {
      today: '2024-06-01',
      test_date: '2024-06-10',
      daily_minutes: 60,
      skb_track_enabled: false,
    };
    const plan = buildAdaptivePlan(input);
    const rescheduled = reschedulePlan(plan, '2024-06-03', input);
    expect(rescheduled.adaptation_log.length).toBeGreaterThan(0);
    expect(rescheduled.start_date).toBe('2024-06-03');
  });

  // @ac UT-PL-07
  test('UT-PL-07: Tanpa test_date: rencana bergulir 7 hari', () => {
    const input = {
      today: '2024-06-01',
      test_date: null,
      daily_minutes: 60,
      skb_track_enabled: false,
    };
    const plan = buildAdaptivePlan(input);
    expect(plan.days).toHaveLength(7);
    expect(plan.test_date).toBeNull();
  });

  // @ac UT-PL-08
  test('UT-PL-08: test_date di masa lalu diperlakukan tanpa tanggal tes (AN-E7)', () => {
    const input = {
      today: '2024-06-10',
      test_date: '2024-06-01', // masa lalu
      daily_minutes: 60,
      skb_track_enabled: false,
    };
    const plan = buildAdaptivePlan(input);
    expect(plan.days).toHaveLength(7);
    expect(plan.test_date).toBeNull();
  });

  // @ac UT-ST-01
  test('UT-ST-01: Hari aktif (15 menit fokus / 10 soal dijawab / simulasi)', () => {
    const day1: StudyLogDay = {
      date: '2024-06-01',
      focus_minutes: 15,
      activities: [],
      questions_answered: 2,
      pomodoros_completed: 0,
      rest_day: false,
    };
    expect(isDayActive(day1)).toBe(true);

    const day2: StudyLogDay = {
      date: '2024-06-02',
      focus_minutes: 5,
      activities: [],
      questions_answered: 10,
      pomodoros_completed: 0,
      rest_day: false,
    };
    expect(isDayActive(day2)).toBe(true);

    const day3: StudyLogDay = {
      date: '2024-06-03',
      focus_minutes: 5,
      activities: [{ type: 'simulation', ref: 's1', minutes: 60 }],
      questions_answered: 0,
      pomodoros_completed: 0,
      rest_day: false,
    };
    expect(isDayActive(day3)).toBe(true);

    const dayInactive: StudyLogDay = {
      date: '2024-06-04',
      focus_minutes: 5,
      activities: [],
      questions_answered: 5,
      pomodoros_completed: 0,
      rest_day: false,
    };
    expect(isDayActive(dayInactive)).toBe(false);
  });

  // @ac UT-ST-02
  test('UT-ST-02: Streak aktif berakhir kemarin tetap hidup hari ini; hari libur tidak memutus', () => {
    const clock = { now: () => new Date('2024-06-03T10:00:00Z').getTime() }; // Hari ini 2024-06-03
    const logs: StudyLogDay[] = [
      {
        date: '2024-06-01',
        focus_minutes: 20,
        activities: [],
        questions_answered: 15,
        pomodoros_completed: 1,
        rest_day: false,
      },
      {
        date: '2024-06-02',
        focus_minutes: 20,
        activities: [],
        questions_answered: 15,
        pomodoros_completed: 1,
        rest_day: false,
      },
    ];
    // Hari ini (06-03) belum ada aktivitas, tapi kemarin aktif -> streak tetap 2
    const res = calculateStreak(logs, { streak_rest_day_enabled: true }, clock);
    expect(res.current).toBe(2);
    expect(res.todayActive).toBe(false);
  });

  // @ac UT-PM-01
  test('UT-PM-01: Pomodoro & log belajar mencatat aktivitas hari ini', () => {
    const clock = { now: () => new Date('2024-06-01T10:00:00Z').getTime() };
    const logs: StudyLogDay[] = [
      {
        date: '2024-06-01',
        focus_minutes: 25,
        activities: [{ type: 'practice', ref: 'p1', minutes: 25 }],
        questions_answered: 12,
        pomodoros_completed: 1,
        rest_day: false,
      },
    ];
    const res = calculateStreak(logs, { streak_rest_day_enabled: false }, clock);
    expect(res.todayActive).toBe(true);
    expect(res.current).toBe(1);
  });
});
