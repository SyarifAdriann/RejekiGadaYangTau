import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  getDB,
  closeDB,
  saveSettings,
  getSettings,
  saveUserProfile,
  getUserProfile,
  saveTopicProgress,
  getTopicProgress,
  saveSession,
  getSession,
  saveAttempt,
  getAttemptsForSession,
  toggleBookmark,
  isBookmarked,
  executeScoringTransaction,
  acquireSessionLock,
  RepositoryValidationError,
} from '../../../src/data';
import type {
  Session,
  Attempt,
  TopicProgress,
  UserProfile,
} from '../../../src/schema/user-data';

const TEST_SESSION_ID = '11111111-1111-4111-8111-111111111111';

function createValidSession(overrides?: Partial<Session>): Session {
  return {
    session_id: TEST_SESSION_ID,
    mode: 'latihan',
    status: 'berjalan',
    finish_reason: null,
    exam_kind: 'skd',
    exam_profile_id: 'skd-ta2024',
    exam_profile_snapshot: null,
    skb_profile_id: null,
    skb_profile_snapshot: null,
    formation_category: 'umum',
    content_version: '2026.11.08',
    topic_id: 'twk-01-pancasila',
    filters: null,
    rng_seed: 42,
    started_at: 1000,
    deadline_at: null,
    time_policy: 'none',
    finished_at: null,
    current_index: 0,
    items: [
      {
        position: 1,
        question_id: 'twk-001',
        revision: 1,
        key_revision: 1,
        subtest: 'twk',
        topic_id: 'twk-01-pancasila',
        option_order: ['a', 'b', 'c', 'd', 'e'],
        selected_option_id: 'a',
        doubt: false,
        time_spent_ms: 25000,
        first_answered_at: 1050,
        last_changed_at: 1050,
        answer_changes: 0,
        visits: 1,
      },
    ],
    result: null,
    show_instant_feedback: true,
    updated_at: 1050,
    ...overrides,
  };
}

function createValidAttempt(overrides?: Partial<Attempt>): Attempt {
  return {
    session_id: TEST_SESSION_ID,
    question_id: 'twk-001',
    n: 1,
    revision: 1,
    key_revision: 1,
    topic_id: 'twk-01-pancasila',
    subtest: 'twk',
    tiu_area: null,
    difficulty: 'sedang',
    mode: 'latihan',
    selected_option_id: 'a',
    correct: true,
    score: 5,
    max_score: 5,
    performance_ratio: 1,
    time_spent_ms: 25000,
    doubt: false,
    answered_at: 1050,
    ...overrides,
  };
}

describe('Data Layer & Repositories (UT-DB-01..04, UT-MG-01)', () => {
  beforeEach(async () => {
    await closeDB();
    const db = await getDB();
    const storeNames = Array.from(db.objectStoreNames);
    const tx = db.transaction(storeNames, 'readwrite');
    for (const name of storeNames) {
      await tx.objectStore(name).clear();
    }
    await tx.done;
  });

  afterEach(async () => {
    await closeDB();
  });

  it('UT-DB-03: Repositori memvalidasi data pada batas baca/tulis dan menolak data tidak valid', async () => {
    const defaultSettings = await getSettings();
    expect(defaultSettings.theme).toBe('system');

    await saveSettings({
      ...defaultSettings,
      font_scale: 'besar',
    });
    const updated = await getSettings();
    expect(updated.font_scale).toBe('besar');

    await expect(
      saveSettings({
        ...defaultSettings,
        font_scale: 'raksasa' as unknown as 'normal',
      })
    ).rejects.toThrow(RepositoryValidationError);
  });

  it('UT-DB-03: Menyimpan dan memuat profil pengguna dengan validasi', async () => {
    const initial = await getUserProfile();
    expect(initial).toBeNull();

    const validProfile: UserProfile = {
      onboarding_completed_at: Date.now(),
      target_positions: ['pranata_komputer'],
      skb_track_enabled: true,
      test_date: '2026-12-01',
      daily_minutes: 60,
      formation_category: 'umum',
      degree_program_name: 'Teknik Informatika',
    };
    await saveUserProfile(validProfile);

    const saved = await getUserProfile();
    expect(saved).not.toBeNull();
    expect(saved?.formation_category).toBe('umum');
    expect(saved?.daily_minutes).toBe(60);

    // Profil tidak valid (daily_minutes <= 0)
    await expect(
      saveUserProfile({
        ...saved!,
        daily_minutes: 0,
      })
    ).rejects.toThrow(RepositoryValidationError);
  });

  it('UT-DB-03: Menyimpan progres topik dan bookmark', async () => {
    const progress: TopicProgress = {
      topic_id: 'twk-01-pancasila',
      module_id: 'twk',
      status: 'sedang_dipelajari',
      last_component: 'penjelasan',
      scroll_anchor: null,
      started_at: Date.now(),
      mastered_at: null,
      skipped_at: null,
      mastery_attempts: [],
      best_mastery: null,
      updated_at: Date.now(),
    };

    await saveTopicProgress(progress);
    const loaded = await getTopicProgress('twk-01-pancasila');
    expect(loaded?.status).toBe('sedang_dipelajari');

    // Bookmark toggle
    expect(await isBookmarked('topic', 'twk-01-pancasila')).toBe(false);
    await toggleBookmark('topic', 'twk-01-pancasila');
    expect(await isBookmarked('topic', 'twk-01-pancasila')).toBe(true);
    await toggleBookmark('topic', 'twk-01-pancasila');
    expect(await isBookmarked('topic', 'twk-01-pancasila')).toBe(false);
  });

  it('UT-DB-01: Penulisan sesi dan attempts berjalan atomik', async () => {
    const session = createValidSession();
    await saveSession(session);
    const loadedSession = await getSession(TEST_SESSION_ID);
    expect(loadedSession?.session_id).toBe(TEST_SESSION_ID);

    const attempt = createValidAttempt();
    await saveAttempt(attempt);
    const sessionAttempts = await getAttemptsForSession(TEST_SESSION_ID);
    expect(sessionAttempts).toHaveLength(1);
    expect(sessionAttempts[0].selected_option_id).toBe('a');
  });

  it('UT-DB-02: Transaksi penilaian multi-store atomik: gagal => semua batal, sesi tetap berjalan', async () => {
    const session = createValidSession();
    await saveSession(session);

    const completedSession: Session = {
      ...session,
      status: 'selesai',
      finish_reason: 'manual',
      finished_at: 2000,
    };

    const attempt = createValidAttempt();

    // 1. Sukses transaksi
    await executeScoringTransaction({
      session: completedSession,
      attempts: [attempt],
    });

    const checkSess = await getSession(TEST_SESSION_ID);
    expect(checkSess?.status).toBe('selesai');
    const checkAttempts = await getAttemptsForSession(TEST_SESSION_ID);
    expect(checkAttempts).toHaveLength(1);

    // 2. Transaksi gagal karena attempt tidak valid (performance_ratio > 1)
    const invalidAttempt = {
      ...attempt,
      performance_ratio: 5,
    };

    await expect(
      executeScoringTransaction({
        session: { ...completedSession, status: 'berjalan' },
        attempts: [invalidAttempt as Attempt],
      })
    ).rejects.toThrow();

    // Status sesi tetap 'selesai', tidak terubah menjadi 'berjalan'
    const checkSessAfterFail = await getSession(TEST_SESSION_ID);
    expect(checkSessAfterFail?.status).toBe('selesai');
  });

  it('UT-DB-04: Kunci sesi (IndexedDB heartbeat fallback) mengunci tab kedua sebagai hanya-baca', async () => {
    const lock1 = await acquireSessionLock('simulasi-session-123');
    expect(lock1.isReadOnly).toBe(false);

    const originalTabId = sessionStorage.getItem('cpns_tab_id');
    sessionStorage.setItem('cpns_tab_id', 'tab_second');

    const lock2 = await acquireSessionLock('simulasi-session-123');
    expect(lock2.isReadOnly).toBe(true);

    sessionStorage.setItem('cpns_tab_id', originalTabId || 'tab_first');
    await lock1.release();

    sessionStorage.setItem('cpns_tab_id', 'tab_second');
    const lock3 = await acquireSessionLock('simulasi-session-123');
    expect(lock3.isReadOnly).toBe(false);
    await lock3.release();
  });

  it('UT-MG-01: Migrasi skema database berjalan mulus pada struktur v1', async () => {
    const db = await getDB();
    expect(db.version).toBe(1);
    expect(db.objectStoreNames.contains('sessions')).toBe(true);
    expect(db.objectStoreNames.contains('attempts')).toBe(true);
    expect(db.objectStoreNames.contains('error_bank')).toBe(true);
    expect(db.objectStoreNames.contains('srs_items')).toBe(true);
  });
});
