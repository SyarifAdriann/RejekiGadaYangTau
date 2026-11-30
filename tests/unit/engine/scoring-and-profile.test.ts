import { describe, it, expect } from 'vitest';
import { scoreItem, scoreSession } from '../../../src/engine/scoring';
import {
  validateExamProfile,
  evaluateCategory,
  ConfigError,
} from '../../../src/engine/exam-profile';
import { createRng } from '../../../src/engine/rng';
import type {
  ExamProfile,
  FormationCategoryRule,
  QuestionCompiled,
} from '../../../src/schema/content';
import type { Session, SessionItem, SessionResult } from '../../../src/schema/user-data';
import type { OptionId, Subtest } from '../../../src/schema/enums';
import baselineProfileRaw from '../../fixtures/schema-examples/exam-profile.json';

const baselineProfile = baselineProfileRaw as unknown as ExamProfile;

function makeScore(score: number, maxScore = 150): SessionResult['subtest_scores'][Subtest] {
  return {
    score,
    max_score: maxScore,
    question_count: 30,
    answered: 30,
    blank: 0,
    correct: null,
  };
}

describe('F1 Engine: Skoring dan Profil Ujian (UT-SC-*, UT-EP-*)', () => {
  // @ac F05-AC8
  it('UT-SC-01: Skor benar_salah (benar=5, salah=0, kosong=0)', () => {
    const q = {
      scoring_model: 'benar_salah' as const,
      answer_key: 'b' as const,
      options: [
        { option_id: 'a' as const, text_html: 'A' },
        { option_id: 'b' as const, text_html: 'B' },
      ],
    };

    const resCorrect = scoreItem('b', q);
    expect(resCorrect.score).toBe(5);
    expect(resCorrect.correct).toBe(true);
    expect(resCorrect.blank).toBe(false);

    const resWrong = scoreItem('a', q);
    expect(resWrong.score).toBe(0);
    expect(resWrong.correct).toBe(false);
    expect(resWrong.blank).toBe(false);

    const resBlank = scoreItem(null, q);
    expect(resBlank.score).toBe(0);
    expect(resBlank.correct).toBe(null);
    expect(resBlank.blank).toBe(true);
  });

  it('UT-SC-02: TKP: skor = skor opsi terpilih; kosong=0', () => {
    const qTkp = {
      scoring_model: 'tkp_bobot' as const,
      answer_key: 'e' as const,
      options: [
        { option_id: 'a' as const, score: 1 as const, text_html: 'A' },
        { option_id: 'b' as const, score: 2 as const, text_html: 'B' },
        { option_id: 'c' as const, score: 3 as const, text_html: 'C' },
        { option_id: 'd' as const, score: 4 as const, text_html: 'D' },
        { option_id: 'e' as const, score: 5 as const, text_html: 'E' },
      ],
    };

    expect(scoreItem('a', qTkp).score).toBe(1);
    expect(scoreItem('c', qTkp).score).toBe(3);
    expect(scoreItem('e', qTkp).score).toBe(5);
    expect(scoreItem(null, qTkp).score).toBe(0);
    expect(scoreItem(null, qTkp).blank).toBe(true);
  });

  it('UT-SC-03: Properti: tidak ada skor negatif pada 1.000 kombinasi acak berbenih (R-02)', () => {
    const rng = createRng(12345);
    const optionsList: (OptionId | null)[] = ['a', 'b', 'c', 'd', 'e', null];

    for (let i = 0; i < 1000; i++) {
      const isTkp = rng() > 0.5;
      const chosenOpt = optionsList[Math.floor(rng() * optionsList.length)];

      if (isTkp) {
        const qTkp = {
          scoring_model: 'tkp_bobot' as const,
          answer_key: 'e' as const,
          options: [
            { option_id: 'a' as const, score: 1 as const, text_html: 'A' },
            { option_id: 'b' as const, score: 2 as const, text_html: 'B' },
            { option_id: 'c' as const, score: 3 as const, text_html: 'C' },
            { option_id: 'd' as const, score: 4 as const, text_html: 'D' },
            { option_id: 'e' as const, score: 5 as const, text_html: 'E' },
          ],
        };
        const res = scoreItem(chosenOpt, qTkp);
        expect(res.score).toBeGreaterThanOrEqual(0);
        expect(res.performance_ratio).toBeGreaterThanOrEqual(0);
        expect(res.performance_ratio).toBeLessThanOrEqual(1);
      } else {
        const key = (['a', 'b', 'c', 'd', 'e'] as const)[Math.floor(rng() * 5)];
        const qBs = {
          scoring_model: 'benar_salah' as const,
          answer_key: key,
          options: (['a', 'b', 'c', 'd', 'e'] as const).map((opt) => ({
            option_id: opt,
            text_html: opt,
          })),
        };
        const res = scoreItem(chosenOpt, qBs);
        expect(res.score).toBeGreaterThanOrEqual(0);
        expect(res.performance_ratio).toBeGreaterThanOrEqual(0);
        expect(res.performance_ratio).toBeLessThanOrEqual(1);
      }
    }
  });

  it('UT-SC-04: Vektor skoring sesi S-01 … S-07', () => {
    const clock = { now: () => 1700000000000 };

    // S-01: TWK: 30 butir, 20 benar, 5 salah, 5 kosong -> skor 100, max 150, answered 25, blank 5
    const itemsS1: SessionItem[] = [];
    const questionsMapS1: Record<
      string,
      Pick<QuestionCompiled, 'scoring_model' | 'answer_key' | 'options' | 'subtest'>
    > = {};

    for (let i = 1; i <= 30; i++) {
      const qId = `q-twk-${i}`;
      questionsMapS1[qId] = {
        scoring_model: 'benar_salah',
        answer_key: 'a',
        options: [
          { option_id: 'a', text_html: 'A' },
          { option_id: 'b', text_html: 'B' },
        ],
        subtest: 'twk',
      };

      let selected: OptionId | null = null;
      if (i <= 20)
        selected = 'a'; // benar
      else if (i <= 25)
        selected = 'b'; // salah
      else selected = null; // kosong

      itemsS1.push({
        position: i,
        question_id: qId,
        revision: 1,
        key_revision: 1,
        subtest: 'twk',
        topic_id: 'twk-01',
        option_order: ['a', 'b'],
        selected_option_id: selected,
        doubt: false,
        time_spent_ms: 1000,
        first_answered_at: selected ? clock.now() : null,
        last_changed_at: selected ? clock.now() : null,
        answer_changes: 0,
        visits: 1,
      });
    }

    const sessionS1: Partial<Session> = {
      mode: 'ujian_penuh',
      items: itemsS1,
      started_at: clock.now() - 3600000,
      deadline_at: clock.now(),
      finished_at: clock.now(),
      exam_profile_snapshot: baselineProfile,
      formation_category: 'umum',
    };

    const resS1 = scoreSession(sessionS1 as Session, questionsMapS1, clock);
    expect(resS1.subtest_scores.twk!.score).toBe(100);
    expect(resS1.subtest_scores.twk!.max_score).toBe(150);
    expect(resS1.subtest_scores.twk!.answered).toBe(25);
    expect(resS1.subtest_scores.twk!.blank).toBe(5);
    expect(resS1.subtest_scores.twk!.correct).toBe(20);

    // S-02: TKP: 45 butir (20x5, 15x4, 5x3, 3x2, 2 kosong) -> skor 181
    const itemsS2: SessionItem[] = [];
    const questionsMapS2: Record<
      string,
      Pick<QuestionCompiled, 'scoring_model' | 'answer_key' | 'options' | 'subtest'>
    > = {};

    for (let i = 1; i <= 45; i++) {
      const qId = `q-tkp-${i}`;
      questionsMapS2[qId] = {
        scoring_model: 'tkp_bobot',
        answer_key: 'e',
        options: [
          { option_id: 'a', score: 1, text_html: 'A' },
          { option_id: 'b', score: 2, text_html: 'B' },
          { option_id: 'c', score: 3, text_html: 'C' },
          { option_id: 'd', score: 4, text_html: 'D' },
          { option_id: 'e', score: 5, text_html: 'E' },
        ],
        subtest: 'tkp',
      };

      let selected: OptionId | null = null;
      if (i <= 20)
        selected = 'e'; // skor 5 (20 x 5 = 100)
      else if (i <= 35)
        selected = 'd'; // skor 4 (15 x 4 = 60)
      else if (i <= 40)
        selected = 'c'; // skor 3 (5 x 3 = 15)
      else if (i <= 43)
        selected = 'b'; // skor 2 (3 x 2 = 6)
      else selected = null; // kosong (2)

      itemsS2.push({
        position: i,
        question_id: qId,
        revision: 1,
        key_revision: 1,
        subtest: 'tkp',
        topic_id: 'tkp-01',
        option_order: ['a', 'b', 'c', 'd', 'e'],
        selected_option_id: selected,
        doubt: false,
        time_spent_ms: 1000,
        first_answered_at: selected ? clock.now() : null,
        last_changed_at: selected ? clock.now() : null,
        answer_changes: 0,
        visits: 1,
      });
    }

    const sessionS2: Partial<Session> = {
      mode: 'ujian_penuh',
      items: itemsS2,
      started_at: clock.now() - 3600000,
      deadline_at: clock.now(),
      finished_at: clock.now(),
      exam_profile_snapshot: baselineProfile,
      formation_category: 'umum',
    };

    const resS2 = scoreSession(sessionS2 as Session, questionsMapS2, clock);
    expect(resS2.subtest_scores.tkp!.score).toBe(181);
    expect(resS2.subtest_scores.tkp!.correct).toBe(null); // TKP correct is null

    // S-03: Semua kosong -> 0
    const itemsS3: SessionItem[] = [itemsS1[0], itemsS2[0]].map((it, idx) => ({
      ...it,
      position: idx + 1,
      selected_option_id: null,
    }));
    const resS3 = scoreSession(
      {
        mode: 'ujian_penuh',
        items: itemsS3,
        started_at: clock.now() - 1000,
        deadline_at: clock.now(),
        finished_at: clock.now(),
        exam_profile_snapshot: baselineProfile,
      } as unknown as Session,
      { ...questionsMapS1, ...questionsMapS2 },
      clock
    );
    expect(resS3.total_score).toBe(0);
    expect(resS3.total_score).toBeGreaterThanOrEqual(0);
  });

  it('UT-SC-05: Penilaian idempoten', () => {
    const clock = { now: () => 1700000000000 };
    const q = {
      scoring_model: 'benar_salah' as const,
      answer_key: 'a' as const,
      options: [{ option_id: 'a' as const }],
    };
    const session: Partial<Session> = {
      mode: 'ujian_penuh',
      items: [
        {
          position: 1,
          question_id: 'q1',
          revision: 1,
          key_revision: 1,
          subtest: 'twk',
          topic_id: 'twk-01',
          option_order: ['a'],
          selected_option_id: 'a',
          doubt: false,
          time_spent_ms: 1000,
          first_answered_at: clock.now(),
          last_changed_at: clock.now(),
          answer_changes: 0,
          visits: 1,
        },
      ],
      started_at: clock.now() - 1000,
      deadline_at: clock.now(),
      finished_at: clock.now(),
      exam_profile_snapshot: baselineProfile,
    };
    const map = { q1: { ...q, subtest: 'twk' as const } };

    const res1 = scoreSession(session as Session, map, clock);
    const res2 = scoreSession(session as Session, map, clock);
    expect(res1).toEqual(res2);
  });

  it('UT-SC-07: performance_ratio (benar_salah 1/0; TKP skor/5; kosong 0)', () => {
    const qBs = {
      scoring_model: 'benar_salah' as const,
      answer_key: 'a' as const,
      options: [{ option_id: 'a' as const }],
    };
    expect(scoreItem('a', qBs).performance_ratio).toBe(1);
    expect(scoreItem('b', qBs).performance_ratio).toBe(0);
    expect(scoreItem(null, qBs).performance_ratio).toBe(0);

    const qTkp = {
      scoring_model: 'tkp_bobot' as const,
      answer_key: 'e' as const,
      options: [
        { option_id: 'a' as const, score: 1 as const },
        { option_id: 'b' as const, score: 2 as const },
        { option_id: 'c' as const, score: 3 as const },
        { option_id: 'd' as const, score: 4 as const },
        { option_id: 'e' as const, score: 5 as const },
      ],
    };
    expect(scoreItem('a', qTkp).performance_ratio).toBe(0.2);
    expect(scoreItem('c', qTkp).performance_ratio).toBe(0.6);
    expect(scoreItem('e', qTkp).performance_ratio).toBe(1);
    expect(scoreItem(null, qTkp).performance_ratio).toBe(0);
  });

  it('UT-EP-01: validateExamProfile menerima baseline dan menolak profil melanggar V-27', () => {
    const validRes = validateExamProfile(baselineProfile);
    expect(validRes.valid).toBe(true);
    expect(validRes.errors).toHaveLength(0);

    // Profil dengan max_score tidak cocok dengan question_count * point
    const invalidProfile = JSON.parse(JSON.stringify(baselineProfile));
    invalidProfile.subtests[0].max_score = 999;
    const invRes1 = validateExamProfile(invalidProfile);
    expect(invRes1.valid).toBe(false);

    // Profil tanpa kategori 'umum'
    const noUmumProfile = JSON.parse(JSON.stringify(baselineProfile));
    noUmumProfile.categories = (noUmumProfile.categories as FormationCategoryRule[]).filter(
      (c) => c.formation_category !== 'umum'
    );
    const invRes2 = validateExamProfile(noUmumProfile);
    expect(invRes2.valid).toBe(false);

    // Profil dengan durasi <= 0
    const zeroDurProfile = JSON.parse(JSON.stringify(baselineProfile));
    zeroDurProfile.duration_minutes = 0;
    const invRes3 = validateExamProfile(zeroDurProfile);
    expect(invRes3.valid).toBe(false);

    // Profil dengan bobot SKD + SKB != 1.0
    const wrongWeightProfile = JSON.parse(JSON.stringify(baselineProfile));
    wrongWeightProfile.final_score.skd_weight = 0.5;
    wrongWeightProfile.final_score.skb_weight = 0.6; // total 1.1
    const invRes4 = validateExamProfile(wrongWeightProfile);
    expect(invRes4.valid).toBe(false);
  });

  it('UT-EP-02: evaluateCategory K-02 … K-08', () => {
    const umumRule = baselineProfile.categories.find((c) => c.formation_category === 'umum')!;
    const cumlaudeRule = baselineProfile.categories.find(
      (c) => c.formation_category === 'cumlaude'
    )!;
    const disabilitasRule = baselineProfile.categories.find(
      (c) => c.formation_category === 'disabilitas'
    )!;
    const papuaRule = baselineProfile.categories.find((c) => c.formation_category === 'papua')!;

    // K-02: TWK 70, TIU 80, TKP 165, kategori umum -> Tidak memenuhi (TKP 165 < 166; TWK dan TIU lulus)
    const k02 = evaluateCategory(
      {
        subtest_scores: {
          twk: makeScore(70, 150),
          tiu: makeScore(80, 175),
          tkp: makeScore(165, 225),
        },
        total_score: 315,
      },
      umumRule
    );
    expect(k02.met).toBe(false);
    expect(k02.checks.find((c) => c.key === 'tkp')?.pass).toBe(false);
    expect(k02.checks.find((c) => c.key === 'twk')?.pass).toBe(true);
    expect(k02.checks.find((c) => c.key === 'tiu')?.pass).toBe(true);

    // K-03: TWK 80, TIU 90, TKP 160, umum -> Tidak memenuhi (hanya TKP gagal)
    const k03 = evaluateCategory(
      {
        subtest_scores: {
          twk: makeScore(80, 150),
          tiu: makeScore(90, 175),
          tkp: makeScore(160, 225),
        },
        total_score: 330,
      },
      umumRule
    );
    expect(k03.met).toBe(false);

    // K-04: TWK 65, TIU 80, TKP 166, umum -> Memenuhi (batas tepat)
    const k04 = evaluateCategory(
      {
        subtest_scores: {
          twk: makeScore(65, 150),
          tiu: makeScore(80, 175),
          tkp: makeScore(166, 225),
        },
        total_score: 311,
      },
      umumRule
    );
    expect(k04.met).toBe(true);

    // K-05: TWK 60, TIU 85, TKP 170 (total 315), cumlaude -> Memenuhi (TIU >= 85 dan total >= 311)
    const k05 = evaluateCategory(
      {
        subtest_scores: {
          twk: makeScore(60, 150),
          tiu: makeScore(85, 175),
          tkp: makeScore(170, 225),
        },
        total_score: 315,
      },
      cumlaudeRule
    );
    expect(k05.met).toBe(true);

    // K-06: TWK 100, TIU 84, TKP 230 (total 414), cumlaude -> Tidak memenuhi (TIU 84 < 85)
    const k06 = evaluateCategory(
      {
        subtest_scores: {
          twk: makeScore(100, 150),
          tiu: makeScore(84, 175),
          tkp: makeScore(230, 225),
        },
        total_score: 414,
      },
      cumlaudeRule
    );
    expect(k06.met).toBe(false);

    // K-07: TWK 20, TIU 60, TKP 206 (total 286), disabilitas -> Memenuhi (TIU >= 60 dan total >= 286)
    const k07 = evaluateCategory(
      {
        subtest_scores: {
          twk: makeScore(20, 150),
          tiu: makeScore(60, 175),
          tkp: makeScore(206, 225),
        },
        total_score: 286,
      },
      disabilitasRule
    );
    expect(k07.met).toBe(true);

    // K-08: TWK 100, TIU 59, TKP 200 (total 359), papua -> Tidak memenuhi (TIU 59 < 60)
    const k08 = evaluateCategory(
      {
        subtest_scores: {
          twk: makeScore(100, 150),
          tiu: makeScore(59, 175),
          tkp: makeScore(200, 225),
        },
        total_score: 359,
      },
      papuaRule
    );
    expect(k08.met).toBe(false);
  });

  it('UT-EP-03: Ambang null tidak dievaluasi, kumulatif tetap dievaluasi (K-05, K-07)', () => {
    const cumlaudeRule = baselineProfile.categories.find(
      (c) => c.formation_category === 'cumlaude'
    )!;
    // TWK & TKP adalah null pada cumlaude
    expect(cumlaudeRule.thresholds.twk).toBeNull();
    expect(cumlaudeRule.thresholds.tkp).toBeNull();

    const res = evaluateCategory(
      {
        subtest_scores: {
          twk: makeScore(0, 150),
          tiu: makeScore(85, 175),
          tkp: makeScore(226, 225),
        },
        total_score: 311,
      },
      cumlaudeRule
    );
    // checks hanya memuat tiu dan cumulative
    expect(res.checks.map((c) => c.key)).toEqual(['tiu', 'cumulative']);
    expect(res.met).toBe(true);
  });

  it('UT-EP-04: checks kosong => ConfigError, bukan lulus (SC-14)', () => {
    const brokenRule: FormationCategoryRule = {
      formation_category: 'umum',
      label: 'Broken',
      thresholds: { twk: null, tiu: null, tkp: null, cumulative: null },
      note: 'rusak',
      special_warning: false,
    };

    expect(() =>
      evaluateCategory(
        {
          subtest_scores: {
            twk: makeScore(100, 150),
            tiu: makeScore(100, 175),
            tkp: makeScore(100, 225),
          },
          total_score: 300,
        },
        brokenRule
      )
    ).toThrow(ConfigError);
  });

  it('UT-EP-05: Hasil kategori hanya untuk ujian_penuh SKD (SC-16)', () => {
    const clock = { now: () => 1700000000000 };
    const miniSession: Partial<Session> = {
      mode: 'mini_test',
      items: [],
      started_at: clock.now(),
      finished_at: clock.now(),
      exam_profile_snapshot: baselineProfile,
      formation_category: 'umum',
    };

    const res = scoreSession(miniSession as Session, {}, clock);
    expect(res.category_result).toBeNull();
  });
});
