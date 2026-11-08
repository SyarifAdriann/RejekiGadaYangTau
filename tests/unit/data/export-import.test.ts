import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  getDB,
  closeDB,
  saveSettings,
  saveUserProfile,
  saveTopicProgress,
  saveSession,
  saveReport,
  getAllReports,
  exportUserData,
  importUserData,
  exportReports,
  ImportError,
} from '../../../src/data';
import type {
  Session,
  ReportRecord,
  TopicProgress,
  UserProfile,
} from '../../../src/schema/user-data';

const SESS_UUID_1 = '11111111-1111-4111-8111-111111111111';
const SESS_UUID_2 = '22222222-2222-4222-8222-222222222222';
const REPORT_UUID_1 = '33333333-3333-4333-8333-333333333333';

function makeValidSession(overrides?: Partial<Session>): Session {
  return {
    session_id: SESS_UUID_1,
    mode: 'kuis_penguasaan',
    status: 'selesai',
    finish_reason: 'manual',
    exam_kind: null,
    exam_profile_id: null,
    exam_profile_snapshot: null,
    skb_profile_id: null,
    skb_profile_snapshot: null,
    formation_category: null,
    content_version: '2026.11.08',
    topic_id: 'twk-01-pancasila',
    filters: null,
    rng_seed: 42,
    started_at: 1000,
    deadline_at: null,
    time_policy: 'none',
    finished_at: 1300,
    current_index: 1,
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
        time_spent_ms: 30000,
        first_answered_at: 1030,
        last_changed_at: 1030,
        answer_changes: 0,
        visits: 1,
      },
    ],
    result: null,
    show_instant_feedback: false,
    updated_at: 1300,
    ...overrides,
  };
}

describe('Export and Import (UT-EX-01..07)', () => {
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

  it('UT-EX-06: Berkas ekspor tidak memuat konten kursus atau meta internal (F22-AC5)', async () => {
    const exported = await exportUserData();
    expect(exported.export_version).toBe(1);
    expect(exported.app_version).toBe('0.1.0');
    expect(exported.data).toBeDefined();

    const rawExported = exported as unknown as Record<string, unknown>;
    expect(rawExported.modules).toBeUndefined();
    expect(rawExported.topics).toBeUndefined();
    expect(rawExported.questions).toBeUndefined();
    expect(rawExported.active_manifest).toBeUndefined();
  });

  it('UT-EX-01: Ekspor -> hapus -> impor (replace) menghasilkan keadaan identik (F22-AC6)', async () => {
    await saveSettings({
      theme: 'dark',
      font_scale: 'besar',
      reduce_motion: 'on',
      mastery_threshold: { correct: 4, of: 5 },
      default_formation_category: 'cumlaude',
      default_exam_profile_id: 'skd-ta2024',
      default_skb_profile_id: 'skb-it-latihan-placeholder',
      hide_estimator: true,
      exclude_reported_questions: true,
      instant_feedback_default: false,
      show_timer_in_practice: true,
      search_include_questions: true,
      export_reminder_days: 14,
      sound_enabled: true,
      pomodoro: {
        focus_minutes: 30,
        short_break_minutes: 5,
        long_break_minutes: 20,
        cycles_before_long: 4,
      },
      new_srs_per_day: 15,
      max_reviews_per_day: 80,
      streak_rest_day_enabled: false,
      persist_requested: true,
    });

    const userProfile: UserProfile = {
      onboarding_completed_at: 1700000000000,
      target_positions: ['pranata_komputer'],
      skb_track_enabled: true,
      test_date: '2026-11-20',
      daily_minutes: 90,
      formation_category: 'cumlaude',
      degree_program_name: 'Sistem Informasi',
    };
    await saveUserProfile(userProfile);

    const topicProgress: TopicProgress = {
      topic_id: 'twk-01-pancasila',
      module_id: 'twk',
      status: 'dikuasai',
      last_component: 'kuis',
      scroll_anchor: 'section-3',
      started_at: 1700000000000,
      mastered_at: 1700005000000,
      skipped_at: null,
      mastery_attempts: [
        {
          session_id: SESS_UUID_1,
          correct: 5,
          of: 5,
          at: 1700005000000,
        },
      ],
      best_mastery: { correct: 5, of: 5 },
      updated_at: 1700005000000,
    };
    await saveTopicProgress(topicProgress);

    const session = makeValidSession();
    await saveSession(session);

    // Ekspor
    const backup = await exportUserData();

    // Kosongkan database
    const db = await getDB();
    const storeNames = Array.from(db.objectStoreNames);
    const tx = db.transaction(storeNames, 'readwrite');
    for (const name of storeNames) {
      if (name !== 'meta') {
        await tx.objectStore(name).clear();
      }
    }
    await tx.done;

    // Impor kembali mode replace
    const result = await importUserData(backup, 'replace');
    expect(result.status).toBe('success');

    // Verifikasi identitas data
    const restoredBackup = await exportUserData();
    expect(restoredBackup.data.settings?.theme).toBe('dark');
    expect(restoredBackup.data.settings?.font_scale).toBe('besar');
    expect(restoredBackup.data.profile?.degree_program_name).toBe('Sistem Informasi');
    expect(restoredBackup.data.topic_progress).toHaveLength(1);
    expect(restoredBackup.data.topic_progress[0].status).toBe('dikuasai');
    expect(restoredBackup.data.sessions).toHaveLength(1);
    expect(restoredBackup.data.sessions[0].session_id).toBe(SESS_UUID_1);
  });

  it('UT-EX-02: Impor menolak berkas tidak valid tanpa mengubah data', async () => {
    await saveSettings({
      theme: 'light',
      font_scale: 'normal',
      reduce_motion: 'system',
      mastery_threshold: { correct: 4, of: 5 },
      default_formation_category: 'umum',
      default_exam_profile_id: 'skd-ta2024',
      default_skb_profile_id: 'skb-it-latihan-placeholder',
      hide_estimator: false,
      exclude_reported_questions: false,
      instant_feedback_default: true,
      show_timer_in_practice: false,
      search_include_questions: false,
      export_reminder_days: 7,
      sound_enabled: false,
      pomodoro: {
        focus_minutes: 25,
        short_break_minutes: 5,
        long_break_minutes: 15,
        cycles_before_long: 4,
      },
      new_srs_per_day: 20,
      max_reviews_per_day: 100,
      streak_rest_day_enabled: true,
      persist_requested: false,
    });

    const invalidFile = {
      export_version: 1,
      app_version: '0.1.0',
    };

    await expect(importUserData(invalidFile, 'merge')).rejects.toThrow(ImportError);

    const current = await exportUserData();
    expect(current.data.settings?.theme).toBe('light');
  });

  it('UT-EX-05: export_version lebih tinggi ditolak dengan pesan perbarui aplikasi (V-43)', async () => {
    const futureFile = {
      export_version: 99,
      app_version: '99.0.0',
      data_schema_version: 1,
      content_version: '2027.01.01',
      exported_at: new Date().toISOString(),
      device_id: '11111111-1111-4111-8111-111111111111',
      includes_logs: false,
      data: {
        settings: null,
        profile: null,
        topic_progress: [],
        sessions: [],
        attempts: [],
        srs_items: [],
        error_bank: [],
        notes: [],
        bookmarks: [],
        checklists: [],
        plans: [],
        custom_exam_profiles: [],
        custom_skb_profiles: [],
        formations: [],
        reports: [],
        info_entries: [],
        verification_checks: [],
        study_log: [],
        weekly_reviews: [],
        lab_progress: [],
      },
    };

    await expect(importUserData(futureFile, 'merge')).rejects.toThrow(/perbarui aplikasi/i);
  });

  it('UT-EX-07: Validator impor V-41 dan V-42', async () => {
    const session1 = makeValidSession({ session_id: SESS_UUID_1 });
    const session2Duplicate = makeValidSession({ session_id: SESS_UUID_1 });

    const duplicateSessionsFile = {
      export_version: 1,
      app_version: '0.1.0',
      data_schema_version: 1,
      content_version: '2026.11.08',
      exported_at: new Date().toISOString(),
      device_id: '11111111-1111-4111-8111-111111111111',
      includes_logs: false,
      data: {
        settings: null,
        profile: null,
        topic_progress: [],
        sessions: [session1, session2Duplicate],
        attempts: [],
        srs_items: [],
        error_bank: [],
        notes: [],
        bookmarks: [],
        checklists: [],
        plans: [],
        custom_exam_profiles: [],
        custom_skb_profiles: [],
        formations: [],
        reports: [],
        info_entries: [],
        verification_checks: [],
        study_log: [],
        weekly_reviews: [],
        lab_progress: [],
      },
    };

    await expect(importUserData(duplicateSessionsFile, 'merge')).rejects.toThrow(/V-42/);

    // V-41: Sesi berjalan mode ujian_penuh (simulasi) tanpa exam_profile_snapshot
    const invalidSimFile = {
      ...duplicateSessionsFile,
      data: {
        ...duplicateSessionsFile.data,
        sessions: [
          makeValidSession({
            session_id: SESS_UUID_2,
            mode: 'ujian_penuh',
            status: 'berjalan',
            exam_kind: 'skd',
            exam_profile_id: 'skd-ta2024',
            exam_profile_snapshot: null, // Melanggar V-41!
            finish_reason: null,
            finished_at: null,
          }),
        ],
      },
    };

    await expect(importUserData(invalidSimFile, 'merge')).rejects.toThrow(/V-41/);
  });

  it('UT-EX-03 & UT-EX-04: Aturan gabung per store dan sesi berjalan diubah jadi dibatalkan', async () => {
    await saveTopicProgress({
      topic_id: 'twk-01-pancasila',
      module_id: 'twk',
      status: 'sedang_dipelajari',
      last_component: 'baca',
      scroll_anchor: null,
      started_at: 1000,
      mastered_at: null,
      skipped_at: null,
      mastery_attempts: [
        {
          session_id: SESS_UUID_1,
          correct: 3,
          of: 5,
          at: 1000,
        },
      ],
      best_mastery: { correct: 3, of: 5 },
      updated_at: 1000,
    });

    const mergeFile = {
      export_version: 1,
      app_version: '0.1.0',
      data_schema_version: 1,
      content_version: '2026.11.08',
      exported_at: new Date().toISOString(),
      device_id: '22222222-2222-4222-8222-222222222222',
      includes_logs: false,
      data: {
        settings: null,
        profile: null,
        topic_progress: [
          {
            topic_id: 'twk-01-pancasila',
            module_id: 'twk',
            status: 'dikuasai' as const, // Status lebih tinggi (dikuasai > sedang_dipelajari)
            last_component: 'kuis',
            scroll_anchor: null,
            started_at: 900,
            mastered_at: 2000,
            skipped_at: null,
            mastery_attempts: [
              {
                session_id: SESS_UUID_2,
                correct: 5,
                of: 5,
                at: 2000,
              },
            ],
            best_mastery: { correct: 5, of: 5 },
            updated_at: 2000,
          },
        ],
        sessions: [
          makeValidSession({
            session_id: SESS_UUID_2,
            mode: 'latihan',
            status: 'berjalan', // UT-EX-04: Sesi berjalan harus diubah jadi 'dibatalkan'
            finish_reason: null,
            finished_at: null,
          }),
        ],
        attempts: [],
        srs_items: [],
        error_bank: [],
        notes: [],
        bookmarks: [],
        checklists: [],
        plans: [],
        custom_exam_profiles: [],
        custom_skb_profiles: [],
        formations: [],
        reports: [],
        info_entries: [],
        verification_checks: [],
        study_log: [],
        weekly_reviews: [],
        lab_progress: [],
      },
    };

    await importUserData(mergeFile, 'merge');

    const current = await exportUserData();

    const tp = current.data.topic_progress.find((t) => t.topic_id === 'twk-01-pancasila');
    expect(tp?.status).toBe('dikuasai');
    expect(tp?.mastery_attempts).toHaveLength(2);

    const sess = current.data.sessions.find((s) => s.session_id === SESS_UUID_2);
    expect(sess?.status).toBe('dibatalkan');
    expect(sess?.finish_reason).toBe('dibatalkan');
  });

  it('F20-AC2 & F20-AC4: exportReports mengekspor laporan dan memperbarui status menjadi diekspor', async () => {
    const report: ReportRecord = {
      report_id: REPORT_UUID_1,
      question_id: 'twk-001',
      topic_id: 'twk-01-pancasila',
      target: 'soal',
      anchor: null,
      content_version: '2026.11.08',
      revision: 1,
      reason: 'kunci_salah',
      note: 'Pilihan B seharusnya Pancasila',
      created_at: 1000,
      status: 'baru',
    };
    await saveReport(report);

    const exported = await exportReports();
    expect(exported.export_version).toBe(1);
    expect(exported.reports).toHaveLength(1);
    expect(exported.reports[0].report_id).toBe(REPORT_UUID_1);

    // Status di database harus diperbarui menjadi 'diekspor'
    const all = await getAllReports();
    expect(all[0].status).toBe('diekspor');
  });
});
