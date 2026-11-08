import { openDB, type IDBPDatabase } from 'idb';
import type {
  Attempt,
  BookmarkRecord,
  ChecklistState,
  ErrorBankItem,
  FormationRecord,
  LabProgress,
  LogEntry,
  NoteRecord,
  PlanRecord,
  ReportRecord,
  Session,
  Settings,
  SrsItem,
  StudyLogDay,
  TopicProgress,
  UserProfile,
  VerificationCheck,
  WeeklyReview,
} from '../schema/user-data';
import type { ExamProfile, InfoEntry, SkbProfile } from '../schema/content';

export const DB_NAME = 'belajar-cpns-it';
export const DB_VERSION = 1;

export interface SessionLockRecord {
  session_id: string;
  tab_id: string;
  acquired_at: number;
  heartbeat_at: number;
}

export interface MetaRecord {
  key: string;
  value: unknown;
}

export interface AppDBSchema {
  meta: {
    key: string;
    value: MetaRecord;
  };
  settings: {
    key: string;
    value: { key: string; value: Settings };
  };
  profile: {
    key: string;
    value: { key: string; value: UserProfile };
  };
  topic_progress: {
    key: string;
    value: TopicProgress;
    indexes: {
      module_id: string;
      status: string;
    };
  };
  sessions: {
    key: string;
    value: Session;
    indexes: {
      mode: string;
      status: string;
      started_at: number;
    };
  };
  attempts: {
    key: [string, string, number];
    value: Attempt;
    indexes: {
      question_id: string;
      topic_id: string;
      answered_at: number;
    };
  };
  srs_items: {
    key: string;
    value: SrsItem;
    indexes: {
      due_date: string;
      kind: string;
      topic_id: string;
    };
  };
  error_bank: {
    key: string;
    value: ErrorBankItem;
    indexes: {
      last_wrong_at: number | null;
      status: string;
    };
  };
  formations: {
    key: string;
    value: FormationRecord;
    indexes: {
      recruitment_year: number | null;
    };
  };
  notes: {
    key: string;
    value: NoteRecord;
    indexes: {
      topic_id: string | null;
    };
  };
  bookmarks: {
    key: [string, string];
    value: BookmarkRecord;
  };
  checklists: {
    key: string;
    value: ChecklistState;
  };
  plans: {
    key: string;
    value: PlanRecord;
    indexes: {
      status: string;
    };
  };
  custom_exam_profiles: {
    key: string;
    value: ExamProfile;
  };
  custom_skb_profiles: {
    key: string;
    value: SkbProfile;
  };
  reports: {
    key: string;
    value: ReportRecord;
    indexes: {
      question_id: string | null;
    };
  };
  info_entries: {
    key: string;
    value: InfoEntry;
  };
  verification_checks: {
    key: string;
    value: VerificationCheck;
  };
  study_log: {
    key: string;
    value: StudyLogDay;
  };
  weekly_reviews: {
    key: string;
    value: WeeklyReview;
  };
  lab_progress: {
    key: string;
    value: LabProgress;
  };
  logs: {
    key: number;
    value: LogEntry;
    indexes: {
      at: number;
    };
  };
  session_locks: {
    key: string;
    value: SessionLockRecord;
  };
}

let dbInstance: IDBPDatabase<AppDBSchema> | null = null;

/**
 * Membuka atau mengembalikan koneksi IndexedDB 'belajar-cpns-it' (DATA-SCHEMA §5, ARCH §8).
 */
export async function getDB(): Promise<IDBPDatabase<AppDBSchema>> {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await openDB<AppDBSchema>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion, _newVersion, _transaction) {
      if (oldVersion < 1) {
        // 5.1 meta
        db.createObjectStore('meta', { keyPath: 'key' });

        // 5.2 settings
        db.createObjectStore('settings', { keyPath: 'key' });

        // 5.3 profile
        db.createObjectStore('profile', { keyPath: 'key' });

        // 5.4 topic_progress
        const tpStore = db.createObjectStore('topic_progress', { keyPath: 'topic_id' });
        tpStore.createIndex('module_id', 'module_id');
        tpStore.createIndex('status', 'status');

        // 5.5 sessions
        const sessStore = db.createObjectStore('sessions', { keyPath: 'session_id' });
        sessStore.createIndex('mode', 'mode');
        sessStore.createIndex('status', 'status');
        sessStore.createIndex('started_at', 'started_at');

        // 5.6 attempts
        const attStore = db.createObjectStore('attempts', {
          keyPath: ['session_id', 'question_id', 'n'],
        });
        attStore.createIndex('question_id', 'question_id');
        attStore.createIndex('topic_id', 'topic_id');
        attStore.createIndex('answered_at', 'answered_at');

        // 5.7 srs_items
        const srsStore = db.createObjectStore('srs_items', { keyPath: 'item_id' });
        srsStore.createIndex('due_date', 'due_date');
        srsStore.createIndex('kind', 'kind');
        srsStore.createIndex('topic_id', 'topic_id');

        // 5.8 error_bank
        const ebStore = db.createObjectStore('error_bank', { keyPath: 'question_id' });
        ebStore.createIndex('last_wrong_at', 'last_wrong_at');
        ebStore.createIndex('status', 'status');

        // 5.9 formations
        const formStore = db.createObjectStore('formations', { keyPath: 'formation_id' });
        formStore.createIndex('recruitment_year', 'recruitment_year');

        // 5.10 notes
        const notesStore = db.createObjectStore('notes', { keyPath: 'note_id' });
        notesStore.createIndex('topic_id', 'topic_id');

        // 5.10 bookmarks
        db.createObjectStore('bookmarks', { keyPath: ['type', 'id'] });

        // 5.10 checklists
        db.createObjectStore('checklists', { keyPath: 'checklist_id' });

        // 5.10 plans
        const plansStore = db.createObjectStore('plans', { keyPath: 'plan_id' });
        plansStore.createIndex('status', 'status');

        // 5.10 custom profiles & reports
        db.createObjectStore('custom_exam_profiles', { keyPath: 'exam_profile_id' });
        db.createObjectStore('custom_skb_profiles', { keyPath: 'skb_profile_id' });

        const repStore = db.createObjectStore('reports', { keyPath: 'report_id' });
        repStore.createIndex('question_id', 'question_id');

        db.createObjectStore('info_entries', { keyPath: 'entry_id' });
        db.createObjectStore('verification_checks', { keyPath: 'item_id' });
        db.createObjectStore('study_log', { keyPath: 'date' });
        db.createObjectStore('weekly_reviews', { keyPath: 'week_start' });
        db.createObjectStore('lab_progress', { keyPath: 'lab_id' });

        // 5.10 logs
        const logStore = db.createObjectStore('logs', { keyPath: 'id', autoIncrement: true });
        logStore.createIndex('at', 'at');

        // Fallback session lock
        db.createObjectStore('session_locks', { keyPath: 'session_id' });
      }
    },
  });

  return dbInstance;
}

/**
 * Menutup koneksi database (berguna untuk pengujian unit dan reset).
 */
export async function closeDB(): Promise<void> {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
