import { describe, it, expect } from 'vitest';
import { reduce, SessionActionError } from '../../../src/engine/cat-session';
import type { Session, SessionItem } from '../../../src/schema/user-data';
import type { OptionId } from '../../../src/schema/enums';
import type { ExamProfile } from '../../../src/schema/content';
import baselineProfileRaw from '../../fixtures/schema-examples/exam-profile.json';

const baselineProfile = baselineProfileRaw as unknown as ExamProfile;

function createMockSession(overrides?: Partial<Session>): Session {
  const items: SessionItem[] = [
    {
      position: 1,
      question_id: 'q-twk-01',
      revision: 1,
      key_revision: 1,
      subtest: 'twk',
      topic_id: 'twk-01',
      option_order: ['a', 'b', 'c', 'd', 'e'],
      selected_option_id: null,
      doubt: false,
      time_spent_ms: 0,
      first_answered_at: null,
      last_changed_at: null,
      answer_changes: 0,
      visits: 1,
    },
    {
      position: 2,
      question_id: 'q-twk-02',
      revision: 1,
      key_revision: 1,
      subtest: 'twk',
      topic_id: 'twk-01',
      option_order: ['a', 'b', 'c', 'd', 'e'],
      selected_option_id: null,
      doubt: false,
      time_spent_ms: 0,
      first_answered_at: null,
      last_changed_at: null,
      answer_changes: 0,
      visits: 0,
    },
    {
      position: 3,
      question_id: 'q-tiu-01',
      revision: 1,
      key_revision: 1,
      subtest: 'tiu',
      topic_id: 'tiu-01',
      option_order: ['a', 'b', 'c', 'd', 'e'],
      selected_option_id: null,
      doubt: false,
      time_spent_ms: 0,
      first_answered_at: null,
      last_changed_at: null,
      answer_changes: 0,
      visits: 0,
    },
  ];

  return {
    session_id: '550e8400-e29b-41d4-a716-446655440000',
    mode: 'ujian_penuh',
    status: 'berjalan',
    finish_reason: null,
    exam_kind: 'skd',
    exam_profile_id: 'skd-ta2024',
    exam_profile_snapshot: baselineProfile,
    skb_profile_id: null,
    skb_profile_snapshot: null,
    formation_category: 'umum',
    content_version: '1.0.0',
    topic_id: null,
    filters: null,
    rng_seed: 42,
    started_at: 1000000,
    deadline_at: 1000000 + 100 * 60000,
    time_policy: 'hard',
    finished_at: null,
    current_index: 0,
    items,
    result: null,
    show_instant_feedback: false,
    updated_at: 1000000,
    ...overrides,
  };
}

describe('F1 Engine: CAT State Machine Reducer (UT-CAT-*)', () => {
  const clock = { now: () => 1005000 };

  it('UT-CAT-01: START menghasilkan sesi dengan deadline_at dan current_index = 0', () => {
    const unstarted = createMockSession({
      status: 'berjalan', // status awal
      deadline_at: null,
      started_at: 0,
    });
    const res = reduce(unstarted, { type: 'START' }, clock);
    expect(res.state.status).toBe('berjalan');
    expect(res.state.started_at).toBe(1005000);
    expect(res.state.deadline_at).toBe(1005000 + 100 * 60000);
    expect(res.state.current_index).toBe(0);
    expect(res.effects).toContainEqual({ type: 'WRITE_SESSION' });
  });

  it('UT-CAT-02: SELECT_OPTION menyimpan jawaban, menaikkan answer_changes hanya saat berubah (S-04)', () => {
    let state = createMockSession();

    // 1. Pilih opsi 'a' pertama kali
    let res = reduce(
      state,
      { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'a' } },
      clock
    );
    state = res.state;
    expect(state.items[0].selected_option_id).toBe('a');
    expect(state.items[0].answer_changes).toBe(0); // Jawaban pertama bukan 'perubahan'
    expect(state.items[0].first_answered_at).toBe(clock.now());

    // 2. Pilih lagi 'a' (sama) -> answer_changes tetap 0
    res = reduce(state, { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'a' } }, clock);
    state = res.state;
    expect(state.items[0].answer_changes).toBe(0);

    // 3. Ubah ke 'b' -> answer_changes = 1
    res = reduce(state, { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'b' } }, clock);
    state = res.state;
    expect(state.items[0].selected_option_id).toBe('b');
    expect(state.items[0].answer_changes).toBe(1);

    // S-04: Ubah lagi hingga total 4 perubahan (5 kali memilih)
    res = reduce(state, { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'c' } }, clock);
    res = reduce(
      res.state,
      { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'd' } },
      clock
    );
    res = reduce(
      res.state,
      { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'e' } },
      clock
    );
    expect(res.state.items[0].answer_changes).toBe(4);
    expect(res.state.items[0].selected_option_id).toBe('e');

    // Menolak opsi di luar option_order (SC-08)
    expect(() =>
      reduce(
        state,
        { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'z' as unknown as OptionId } },
        clock
      )
    ).toThrow(SessionActionError);
  });

  it('UT-CAT-03: TOGGLE_DOUBT tidak menghapus jawaban', () => {
    const state = createMockSession();
    state.items[0].selected_option_id = 'a';
    state.items[0].doubt = false;

    // Toggle on
    let res = reduce(state, { type: 'TOGGLE_DOUBT', payload: { index: 0 } }, clock);
    expect(res.state.items[0].doubt).toBe(true);
    expect(res.state.items[0].selected_option_id).toBe('a');

    // Toggle off
    res = reduce(res.state, { type: 'TOGGLE_DOUBT', payload: { index: 0 } }, clock);
    expect(res.state.items[0].doubt).toBe(false);
    expect(res.state.items[0].selected_option_id).toBe('a');
  });

  it('UT-CAT-04: CLEAR_ANSWER ditolak pada simulasi resmi, diizinkan pada latihan', () => {
    // Mode ujian_penuh (default)
    const examSession = createMockSession({ mode: 'ujian_penuh' });
    examSession.items[0].selected_option_id = 'b';
    expect(() =>
      reduce(examSession, { type: 'CLEAR_ANSWER', payload: { index: 0 } }, clock)
    ).toThrow(SessionActionError);

    // Mode latihan
    const practiceSession = createMockSession({ mode: 'latihan' });
    practiceSession.items[0].selected_option_id = 'b';
    const res = reduce(practiceSession, { type: 'CLEAR_ANSWER', payload: { index: 0 } }, clock);
    expect(res.state.items[0].selected_option_id).toBeNull();
  });

  it('UT-CAT-05: NAVIGATE dibatasi 0..N-1 dan tidak melingkar (SC-08)', () => {
    const state = createMockSession(); // 3 items (index 0, 1, 2)
    state.current_index = 0;

    // Mundur dari 0 -> tetap 0 (tidak melingkar)
    let res = reduce(state, { type: 'NAVIGATE', payload: { to: 'prev' } }, clock);
    expect(res.state.current_index).toBe(0);

    // Maju ke 1
    res = reduce(state, { type: 'NAVIGATE', payload: { to: 'next' } }, clock);
    expect(res.state.current_index).toBe(1);
    expect(res.state.items[1].visits).toBe(1);

    // Langsung lompat ke 2
    res = reduce(res.state, { type: 'NAVIGATE', payload: { to: 2 } }, clock);
    expect(res.state.current_index).toBe(2);

    // Maju dari 2 -> tetap 2 (tidak melingkar)
    res = reduce(res.state, { type: 'NAVIGATE', payload: { to: 'next' } }, clock);
    expect(res.state.current_index).toBe(2);

    // Lompat ke indeks > 2 -> di-clamp ke 2
    res = reduce(res.state, { type: 'NAVIGATE', payload: { to: 99 } }, clock);
    expect(res.state.current_index).toBe(2);
  });

  it('UT-CAT-06: CONFIRM_SUBMIT -> selesai dengan finish_reason = manual', () => {
    const state = createMockSession();
    const res = reduce(state, { type: 'CONFIRM_SUBMIT' }, clock);
    expect(res.state.status).toBe('selesai');
    expect(res.state.finish_reason).toBe('manual');
    expect(res.effects).toContainEqual({ type: 'SCORE_AND_FINISH', finish_reason: 'manual' });
  });

  it('UT-CAT-07: EXPIRE menutup dialog dan autosubmit (E-06)', () => {
    const state = createMockSession();
    const res = reduce(state, { type: 'EXPIRE' }, clock);
    expect(res.state.status).toBe('selesai');
    expect(res.state.finish_reason).toBe('autosubmit_waktu_habis');
    expect(res.effects).toContainEqual({
      type: 'SCORE_AND_FINISH',
      finish_reason: 'autosubmit_waktu_habis',
    });
  });

  it('UT-CAT-08: RESTORE sebelum / sesudah tenggat (E-01, E-03)', () => {
    const state = createMockSession();
    const deadline = state.deadline_at!;

    // E-01: Dibuka sebelum tenggat -> status tetap berjalan
    const resBefore = reduce(state, { type: 'RESTORE', payload: { now: deadline - 1000 } }, clock);
    expect(resBefore.state.status).toBe('berjalan');
    expect(resBefore.effects).toHaveLength(0);

    // E-03: Dibuka setelah tenggat -> selesai dengan finish_reason = autosubmit_saat_dibuka
    const resAfter = reduce(state, { type: 'RESTORE', payload: { now: deadline + 5000 } }, clock);
    expect(resAfter.state.status).toBe('selesai');
    expect(resAfter.state.finish_reason).toBe('autosubmit_saat_dibuka');
    expect(resAfter.effects).toContainEqual({
      type: 'SCORE_AND_FINISH',
      finish_reason: 'autosubmit_saat_dibuka',
    });
  });

  it('UT-CAT-09: Invarian: sesi selesai bersifat terminal', () => {
    const finishedState = createMockSession({
      status: 'selesai',
      finish_reason: 'manual',
    });

    const res = reduce(
      finishedState,
      { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'c' } },
      clock
    );
    // Tidak ada perubahan pada state dan tidak ada efek
    expect(res.state).toEqual(finishedState);
    expect(res.effects).toHaveLength(0);
  });

  it('UT-CAT-10: ABANDON ditolak pada ujian_penuh/mini_test/SKB', () => {
    const fullExam = createMockSession({ mode: 'ujian_penuh' });
    expect(() => reduce(fullExam, { type: 'ABANDON' }, clock)).toThrow(SessionActionError);

    const miniExam = createMockSession({ mode: 'mini_test' });
    expect(() => reduce(miniExam, { type: 'ABANDON' }, clock)).toThrow(SessionActionError);

    // Diizinkan pada latihan
    const practice = createMockSession({ mode: 'latihan' });
    const res = reduce(practice, { type: 'ABANDON' }, clock);
    expect(res.state.status).toBe('dibatalkan');
    expect(res.state.finish_reason).toBe('dibatalkan');
  });

  it('UT-CAT-12: Reducer murni: aksi sama + keadaan sama => hasil sama persis', () => {
    const state = createMockSession();
    const action = {
      type: 'SELECT_OPTION' as const,
      payload: { index: 1, option_id: 'b' as const },
    };

    const r1 = reduce(state, action, clock);
    const r2 = reduce(state, action, clock);
    expect(r1).toEqual(r2);
  });

  it('UT-CAT-13: Efek WRITE_SESSION dihasilkan pada setiap aksi pengubah state', () => {
    const state = createMockSession();

    expect(
      reduce(state, { type: 'SELECT_OPTION', payload: { index: 0, option_id: 'a' } }, clock).effects
    ).toContainEqual({ type: 'WRITE_SESSION' });

    expect(
      reduce(state, { type: 'TOGGLE_DOUBT', payload: { index: 0 } }, clock).effects
    ).toContainEqual({ type: 'WRITE_SESSION' });

    expect(
      reduce(state, { type: 'NAVIGATE', payload: { to: 'next' } }, clock).effects
    ).toContainEqual({ type: 'WRITE_SESSION' });

    expect(reduce(state, { type: 'CONFIRM_SUBMIT' }, clock).effects).toContainEqual({
      type: 'WRITE_SESSION',
    });

    // OPEN_CONFIRM dan CANCEL_CONFIRM no-op pada persistent state
    const openRes = reduce(state, { type: 'OPEN_CONFIRM' }, clock);
    expect(openRes.state).toEqual(state);
    expect(openRes.effects).toHaveLength(0);

    const cancelRes = reduce(state, { type: 'CANCEL_CONFIRM' }, clock);
    expect(cancelRes.state).toEqual(state);
    expect(cancelRes.effects).toHaveLength(0);

    // TICK sebelum deadline -> no-op
    const tickNormal = reduce(
      state,
      { type: 'TICK', payload: { now: state.deadline_at! - 1000 } },
      clock
    );
    expect(tickNormal.state.status).toBe('berjalan');
    expect(tickNormal.effects).toHaveLength(0);

    // TICK saat melewati deadline -> expire autosubmit
    const tickExpired = reduce(
      state,
      { type: 'TICK', payload: { now: state.deadline_at! + 100 } },
      clock
    );
    expect(tickExpired.state.status).toBe('selesai');
    expect(tickExpired.state.finish_reason).toBe('autosubmit_waktu_habis');
    expect(tickExpired.effects).toContainEqual({
      type: 'SCORE_AND_FINISH',
      finish_reason: 'autosubmit_waktu_habis',
    });
  });
});
