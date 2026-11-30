import * as v from 'valibot';
import { getDB } from './db';
import {
  AttemptSchema,
  ErrorBankItemSchema,
  FormationRecordSchema,
  NoteRecordSchema,
  PlanRecordSchema,
  ReportRecordSchema,
  SessionSchema,
  SettingsSchema,
  SrsItemSchema,
  StudyLogDaySchema,
  TopicProgressSchema,
  UserProfileSchema,
  type Attempt,
  type BookmarkRecord,
  type ChecklistState,
  type ErrorBankItem,
  type FormationRecord,
  type LabProgress,
  type NoteRecord,
  type PlanRecord,
  type ReportRecord,
  type Session,
  type Settings,
  type SrsItem,
  type StudyLogDay,
  type TopicProgress,
  type UserProfile,
  type VerificationCheck,
  type WeeklyReview,
} from '../schema/user-data';
import type { ExamProfile, InfoEntry, SkbProfile } from '../schema/content';

export class RepositoryValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RepositoryValidationError';
  }
}

// 5.1 Meta Repository
export async function getMeta<T>(key: string, defaultValue: T): Promise<T> {
  const db = await getDB();
  const record = await db.get('meta', key);
  return record ? (record.value as T) : defaultValue;
}

export async function setMeta<T>(key: string, value: T): Promise<void> {
  const db = await getDB();
  await db.put('meta', { key, value });
}

// 5.2 Settings Repository
export const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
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
};

export async function getSettings(): Promise<Settings> {
  const db = await getDB();
  const entry = await db.get('settings', 'app');
  if (!entry) {
    return DEFAULT_SETTINGS;
  }
  return entry.value;
}

export async function saveSettings(settings: Settings): Promise<void> {
  const parsed = v.safeParse(SettingsSchema, settings);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi settings gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('settings', { key: 'app', value: parsed.output });
}

// 5.3 UserProfile Repository
export const DEFAULT_PROFILE: UserProfile = {
  onboarding_completed_at: null,
  target_positions: ['belum_tahu'],
  skb_track_enabled: false,
  test_date: null,
  daily_minutes: 60,
  formation_category: 'umum',
  degree_program_name: null,
};

export async function getUserProfile(): Promise<UserProfile | null> {
  const db = await getDB();
  const entry = await db.get('profile', 'me');
  if (!entry) {
    return null;
  }
  return entry.value;
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  const parsed = v.safeParse(UserProfileSchema, profile);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi profile gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('profile', { key: 'me', value: parsed.output });
}

export const getProfile = getUserProfile;
export const saveProfile = saveUserProfile;

// 5.4 Topic Progress Repository
export async function getTopicProgress(topicId: string): Promise<TopicProgress | null> {
  const db = await getDB();
  const res = await db.get('topic_progress', topicId);
  return res ?? null;
}

export async function getAllTopicProgress(): Promise<TopicProgress[]> {
  const db = await getDB();
  return db.getAll('topic_progress');
}

export async function saveTopicProgress(progress: TopicProgress): Promise<void> {
  const parsed = v.safeParse(TopicProgressSchema, progress);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi topic_progress gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('topic_progress', parsed.output);
}

// 5.5 Sessions Repository
export async function getSession(sessionId: string): Promise<Session | null> {
  const db = await getDB();
  const res = await db.get('sessions', sessionId);
  return res ?? null;
}

export async function getAllSessions(): Promise<Session[]> {
  const db = await getDB();
  return db.getAll('sessions');
}

export async function saveSession(session: Session): Promise<void> {
  const parsed = v.safeParse(SessionSchema, session);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi session gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('sessions', parsed.output);
}

export async function deleteSession(sessionId: string): Promise<void> {
  const db = await getDB();
  await db.delete('sessions', sessionId);
}

// 5.6 Attempts Repository
export async function addAttempts(attempts: Attempt[]): Promise<void> {
  for (const att of attempts) {
    const parsed = v.safeParse(AttemptSchema, att);
    if (!parsed.success) {
      throw new RepositoryValidationError(
        `Validasi attempt gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
      );
    }
  }

  const db = await getDB();
  const tx = db.transaction('attempts', 'readwrite');
  for (const att of attempts) {
    await tx.store.put(att);
  }
  await tx.done;
}

export async function saveAttempt(attempt: Attempt): Promise<void> {
  return addAttempts([attempt]);
}

export async function getAttemptsForSession(sessionId: string): Promise<Attempt[]> {
  const db = await getDB();
  const all = await db.getAll('attempts');
  return all.filter((a) => a.session_id === sessionId);
}

export async function getAttemptsByQuestion(questionId: string): Promise<Attempt[]> {
  const db = await getDB();
  return db.getAllFromIndex('attempts', 'question_id', questionId);
}

export async function getAttemptsByTopic(topicId: string): Promise<Attempt[]> {
  const db = await getDB();
  return db.getAllFromIndex('attempts', 'topic_id', topicId);
}

export async function getAllAttempts(): Promise<Attempt[]> {
  const db = await getDB();
  return db.getAll('attempts');
}

// 5.7 SRS Items Repository
export async function getSrsItem(itemId: string): Promise<SrsItem | null> {
  const db = await getDB();
  const res = await db.get('srs_items', itemId);
  return res ?? null;
}

export async function getAllSrsItems(): Promise<SrsItem[]> {
  const db = await getDB();
  return db.getAll('srs_items');
}

export async function getDueSrsItems(todayDateISO: string): Promise<SrsItem[]> {
  const db = await getDB();
  const all = await db.getAll('srs_items');
  return all.filter((it) => !it.suspended && it.due_date <= todayDateISO);
}

export async function saveSrsItem(item: SrsItem): Promise<void> {
  const parsed = v.safeParse(SrsItemSchema, item);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi srs_item gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('srs_items', parsed.output);
}

// 5.8 Error Bank Repository
export async function getErrorBankItem(questionId: string): Promise<ErrorBankItem | null> {
  const db = await getDB();
  const res = await db.get('error_bank', questionId);
  return res ?? null;
}

export async function getAllErrorBankItems(): Promise<ErrorBankItem[]> {
  const db = await getDB();
  return db.getAll('error_bank');
}

export async function saveErrorBankItem(item: ErrorBankItem): Promise<void> {
  const parsed = v.safeParse(ErrorBankItemSchema, item);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi error_bank gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('error_bank', parsed.output);
}

// 5.9 Formations Repository
export async function getAllFormations(): Promise<FormationRecord[]> {
  const db = await getDB();
  return db.getAll('formations');
}

export async function saveFormation(formation: FormationRecord): Promise<void> {
  const parsed = v.safeParse(FormationRecordSchema, formation);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi formation gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('formations', parsed.output);
}

export async function deleteFormation(formationId: string): Promise<void> {
  const db = await getDB();
  await db.delete('formations', formationId);
}

// 5.10 Notes Repository
export async function getNotesByTopic(topicId: string): Promise<NoteRecord[]> {
  const db = await getDB();
  return db.getAllFromIndex('notes', 'topic_id', topicId);
}

export async function getAllNotes(): Promise<NoteRecord[]> {
  const db = await getDB();
  return db.getAll('notes');
}

export async function saveNote(note: NoteRecord): Promise<void> {
  const parsed = v.safeParse(NoteRecordSchema, note);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi note gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('notes', parsed.output);
}

export async function deleteNote(noteId: string): Promise<void> {
  const db = await getDB();
  await db.delete('notes', noteId);
}

// 5.10 Bookmarks Repository
export async function isBookmarked(type: BookmarkRecord['type'], id: string): Promise<boolean> {
  const db = await getDB();
  const res = await db.get('bookmarks', [type, id]);
  return !!res;
}

export async function toggleBookmark(type: BookmarkRecord['type'], id: string): Promise<boolean> {
  const db = await getDB();
  const existing = await db.get('bookmarks', [type, id]);
  if (existing) {
    await db.delete('bookmarks', [type, id]);
    return false;
  }
  await db.put('bookmarks', { type, id, created_at: Date.now() });
  return true;
}

export async function getAllBookmarks(): Promise<BookmarkRecord[]> {
  const db = await getDB();
  return db.getAll('bookmarks');
}

// 5.10 Checklists Repository
export async function getChecklist(checklistId: string): Promise<ChecklistState | null> {
  const db = await getDB();
  const res = await db.get('checklists', checklistId);
  return res ?? null;
}

export async function getAllChecklists(): Promise<ChecklistState[]> {
  const db = await getDB();
  return db.getAll('checklists');
}

export async function saveChecklist(checklist: ChecklistState): Promise<void> {
  const db = await getDB();
  await db.put('checklists', checklist);
}

// 5.10 Plans Repository
export async function getActivePlan(): Promise<PlanRecord | null> {
  const db = await getDB();
  const all = await db.getAll('plans');
  return all.find((p) => p.status === 'aktif') ?? null;
}

export async function getAllPlans(): Promise<PlanRecord[]> {
  const db = await getDB();
  return db.getAll('plans');
}

export async function savePlan(plan: PlanRecord): Promise<void> {
  const parsed = v.safeParse(PlanRecordSchema, plan);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi plan gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('plans', parsed.output);
}

// 5.10 Reports Repository
export async function getAllReports(): Promise<ReportRecord[]> {
  const db = await getDB();
  return db.getAll('reports');
}

export async function saveReport(report: ReportRecord): Promise<void> {
  const parsed = v.safeParse(ReportRecordSchema, report);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi report gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('reports', parsed.output);
}

// 5.10 Study Log Repository
export async function getStudyLog(date: string): Promise<StudyLogDay | null> {
  const db = await getDB();
  const res = await db.get('study_log', date);
  return res ?? null;
}

export async function getAllStudyLogs(): Promise<StudyLogDay[]> {
  const db = await getDB();
  return db.getAll('study_log');
}

export async function saveStudyLog(day: StudyLogDay): Promise<void> {
  const parsed = v.safeParse(StudyLogDaySchema, day);
  if (!parsed.success) {
    throw new RepositoryValidationError(
      `Validasi study_log gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
    );
  }
  const db = await getDB();
  await db.put('study_log', parsed.output);
}

// 5.10 Weekly Reviews Repository
export async function getAllWeeklyReviews(): Promise<WeeklyReview[]> {
  const db = await getDB();
  return db.getAll('weekly_reviews');
}

export async function saveWeeklyReview(review: WeeklyReview): Promise<void> {
  const db = await getDB();
  await db.put('weekly_reviews', review);
}

// 5.10 Lab Progress Repository
export async function getLabProgress(labId: string): Promise<LabProgress | null> {
  const db = await getDB();
  const res = await db.get('lab_progress', labId);
  return res ?? null;
}

export async function getAllLabProgress(): Promise<LabProgress[]> {
  const db = await getDB();
  return db.getAll('lab_progress');
}

export async function saveLabProgress(progress: LabProgress): Promise<void> {
  const db = await getDB();
  await db.put('lab_progress', progress);
}

// Custom profiles
export async function getAllCustomExamProfiles(): Promise<ExamProfile[]> {
  const db = await getDB();
  return db.getAll('custom_exam_profiles');
}

export async function saveCustomExamProfile(profile: ExamProfile): Promise<void> {
  const db = await getDB();
  await db.put('custom_exam_profiles', profile);
}

export async function getAllCustomSkbProfiles(): Promise<SkbProfile[]> {
  const db = await getDB();
  return db.getAll('custom_skb_profiles');
}

export async function saveCustomSkbProfile(profile: SkbProfile): Promise<void> {
  const db = await getDB();
  await db.put('custom_skb_profiles', profile);
}

// Info entries & verification checks
export async function getAllInfoEntries(): Promise<InfoEntry[]> {
  const db = await getDB();
  return db.getAll('info_entries');
}

export async function saveInfoEntry(entry: InfoEntry): Promise<void> {
  const db = await getDB();
  await db.put('info_entries', entry);
}

export async function getAllVerificationChecks(): Promise<VerificationCheck[]> {
  const db = await getDB();
  return db.getAll('verification_checks');
}

export async function saveVerificationCheck(check: VerificationCheck): Promise<void> {
  const db = await getDB();
  await db.put('verification_checks', check);
}

/**
 * Transaksi penilaian multi-store atomik (ARCH §8.3, UT-DB-02).
 * Jika ada kegagalan, seluruh perubahan dibatalkan dan sesi tetap 'berjalan'.
 */
export async function executeScoringTransaction(params: {
  session: Session;
  attempts: Attempt[];
  errorBankUpdates?: ErrorBankItem[];
  srsUpdates?: SrsItem[];
  topicProgressUpdates?: TopicProgress[];
  studyLogUpdate?: StudyLogDay;
}): Promise<void> {
  const {
    session,
    attempts,
    errorBankUpdates = [],
    srsUpdates = [],
    topicProgressUpdates = [],
    studyLogUpdate,
  } = params;

  // Validasi semua masukan sebelum memulai transaksi
  const parsedSession = v.safeParse(SessionSchema, session);
  if (!parsedSession.success) {
    throw new RepositoryValidationError(
      `Validasi session pada transaksi gagal: ${parsedSession.issues.map((i) => i.message).join(', ')}`
    );
  }

  for (const att of attempts) {
    const parsed = v.safeParse(AttemptSchema, att);
    if (!parsed.success) {
      throw new RepositoryValidationError(
        `Validasi attempt pada transaksi gagal: ${parsed.issues.map((i) => i.message).join(', ')}`
      );
    }
  }

  const db = await getDB();
  const tx = db.transaction(
    ['sessions', 'attempts', 'error_bank', 'srs_items', 'topic_progress', 'study_log'],
    'readwrite'
  );

  try {
    // 1. Tulis sesi selesai
    await tx.objectStore('sessions').put(parsedSession.output);

    // 2. Tulis attempts
    for (const att of attempts) {
      await tx.objectStore('attempts').put(att);
    }

    // 3. Tulis error_bank updates
    for (const eb of errorBankUpdates) {
      await tx.objectStore('error_bank').put(eb);
    }

    // 4. Tulis srs updates
    for (const srs of srsUpdates) {
      await tx.objectStore('srs_items').put(srs);
    }

    // 5. Tulis topic_progress updates
    for (const tp of topicProgressUpdates) {
      await tx.objectStore('topic_progress').put(tp);
    }

    // 6. Tulis study_log update
    if (studyLogUpdate) {
      await tx.objectStore('study_log').put(studyLogUpdate);
    }

    await tx.done;
  } catch (err) {
    // Transaksi IDB otomatis dibatalkan jika ada exception tak tertangani
    tx.abort();
    throw err;
  }
}
