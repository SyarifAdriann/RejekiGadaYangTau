import * as v from 'valibot';
import {
  DifficultyEnum,
  ExamKindEnum,
  FinishReasonEnum,
  FormationCategoryEnum,
  OptionIdEnum,
  ReportReasonEnum,
  SessionModeEnum,
  SessionStatusEnum,
  SubtestEnum,
  TargetPositionEnum,
  ThemeSettingEnum,
  TiuAreaEnum,
  TopicStatusEnum,
} from './enums';
import { DateISOSchema, DateTimeISOSchema, EpochMsSchema, UuidSchema } from './common';
import { ExamProfileSchema, InfoEntrySchema, PlanLinkSchema, SkbProfileSchema } from './content';

/* 5.1 Meta */
export const MetaRecordSchema = v.object({
  key: v.string(),
  value: v.any(),
});
export type MetaRecord = v.InferOutput<typeof MetaRecordSchema>;

/* 5.2 Settings */
export const SettingsSchema = v.object({
  theme: v.picklist(ThemeSettingEnum),
  font_scale: v.picklist(['kecil', 'normal', 'besar', 'sangat_besar']),
  reduce_motion: v.picklist(['system', 'on', 'off']),
  mastery_threshold: v.object({
    correct: v.pipe(v.number(), v.integer(), v.minValue(1)),
    of: v.pipe(v.number(), v.integer(), v.minValue(1)),
  }),
  default_formation_category: v.picklist(FormationCategoryEnum),
  default_exam_profile_id: v.string(),
  default_skb_profile_id: v.string(),
  hide_estimator: v.boolean(),
  exclude_reported_questions: v.boolean(),
  instant_feedback_default: v.boolean(),
  show_timer_in_practice: v.boolean(),
  search_include_questions: v.boolean(),
  export_reminder_days: v.pipe(v.number(), v.integer(), v.minValue(1)),
  sound_enabled: v.boolean(),
  pomodoro: v.object({
    focus_minutes: v.pipe(v.number(), v.integer(), v.minValue(1)),
    short_break_minutes: v.pipe(v.number(), v.integer(), v.minValue(1)),
    long_break_minutes: v.pipe(v.number(), v.integer(), v.minValue(1)),
    cycles_before_long: v.pipe(v.number(), v.integer(), v.minValue(1)),
  }),
  new_srs_per_day: v.pipe(v.number(), v.integer(), v.minValue(0)),
  max_reviews_per_day: v.pipe(v.number(), v.integer(), v.minValue(0)),
  streak_rest_day_enabled: v.boolean(),
  persist_requested: v.boolean(),
});
export type Settings = v.InferOutput<typeof SettingsSchema>;

/* 5.3 Profile */
export const UserProfileSchema = v.object({
  onboarding_completed_at: v.nullable(EpochMsSchema),
  target_positions: v.array(v.picklist(TargetPositionEnum)),
  skb_track_enabled: v.boolean(),
  test_date: v.nullable(DateISOSchema),
  daily_minutes: v.pipe(v.number(), v.integer(), v.minValue(1)),
  formation_category: v.picklist(FormationCategoryEnum),
  degree_program_name: v.nullable(v.string()),
});
export type UserProfile = v.InferOutput<typeof UserProfileSchema>;

/* 5.4 Topic Progress */
export const TopicProgressSchema = v.object({
  topic_id: v.string(),
  module_id: v.string(),
  status: v.picklist(TopicStatusEnum),
  last_component: v.nullable(v.string()),
  scroll_anchor: v.nullable(v.string()),
  started_at: v.nullable(EpochMsSchema),
  mastered_at: v.nullable(EpochMsSchema),
  skipped_at: v.nullable(EpochMsSchema),
  mastery_attempts: v.array(
    v.object({
      session_id: v.string(),
      correct: v.pipe(v.number(), v.integer()),
      of: v.pipe(v.number(), v.integer()),
      at: EpochMsSchema,
    })
  ),
  best_mastery: v.nullable(
    v.object({
      correct: v.pipe(v.number(), v.integer()),
      of: v.pipe(v.number(), v.integer()),
    })
  ),
  updated_at: EpochMsSchema,
});
export type TopicProgress = v.InferOutput<typeof TopicProgressSchema>;

/* 5.5 Sessions */
export const PracticeFiltersSchema = v.object({
  difficulties: v.array(v.picklist(DifficultyEnum)),
  subtests: v.array(v.picklist(SubtestEnum)),
  only: v.picklist(['semua', 'salah', 'ragu', 'belum_dikerjakan']),
  question_count: v.pipe(v.number(), v.integer(), v.minValue(1)),
});
export type PracticeFilters = v.InferOutput<typeof PracticeFiltersSchema>;

export const SessionItemSchema = v.object({
  position: v.pipe(v.number(), v.integer(), v.minValue(1)),
  question_id: v.string(),
  revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
  key_revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
  subtest: v.nullable(v.picklist(SubtestEnum)),
  topic_id: v.string(),
  option_order: v.array(v.picklist(OptionIdEnum)),
  selected_option_id: v.nullable(v.picklist(OptionIdEnum)),
  doubt: v.boolean(),
  time_spent_ms: v.pipe(v.number(), v.integer(), v.minValue(0)),
  first_answered_at: v.nullable(EpochMsSchema),
  last_changed_at: v.nullable(EpochMsSchema),
  answer_changes: v.pipe(v.number(), v.integer(), v.minValue(0)),
  visits: v.pipe(v.number(), v.integer(), v.minValue(0)),
});
export type SessionItem = v.InferOutput<typeof SessionItemSchema>;

export const CategoryResultSchema = v.object({
  formation_category: v.picklist(FormationCategoryEnum),
  met: v.boolean(),
  checks: v.array(
    v.object({
      key: v.picklist(['twk', 'tiu', 'tkp', 'cumulative']),
      threshold: v.number(),
      value: v.number(),
      pass: v.boolean(),
    })
  ),
  special_warning: v.boolean(),
});
export type CategoryResult = v.InferOutput<typeof CategoryResultSchema>;

export const SessionResultSchema = v.object({
  scored_at: EpochMsSchema,
  subtest_scores: v.record(
    v.picklist(SubtestEnum),
    v.object({
      question_count: v.number(),
      answered: v.number(),
      blank: v.number(),
      correct: v.nullable(v.number()),
      score: v.number(),
      max_score: v.number(),
    })
  ),
  total_score: v.number(),
  total_max: v.number(),
  category_result: v.nullable(CategoryResultSchema),
  skb_result: v.nullable(
    v.object({
      score_100: v.number(),
      correct: v.number(),
      total: v.number(),
    })
  ),
  duration_used_ms: v.number(),
  doubt_count: v.number(),
});
export type SessionResult = v.InferOutput<typeof SessionResultSchema>;

export const SessionSchema = v.object({
  session_id: UuidSchema,
  mode: v.picklist(SessionModeEnum),
  status: v.picklist(SessionStatusEnum),
  finish_reason: v.nullable(v.picklist(FinishReasonEnum)),
  exam_kind: v.nullable(v.picklist(ExamKindEnum)),
  exam_profile_id: v.nullable(v.string()),
  exam_profile_snapshot: v.nullable(ExamProfileSchema),
  skb_profile_id: v.nullable(v.string()),
  skb_profile_snapshot: v.nullable(SkbProfileSchema),
  formation_category: v.nullable(v.picklist(FormationCategoryEnum)),
  content_version: v.string(),
  topic_id: v.nullable(v.string()),
  filters: v.nullable(PracticeFiltersSchema),
  rng_seed: v.number(),
  started_at: EpochMsSchema,
  deadline_at: v.nullable(EpochMsSchema),
  time_policy: v.picklist(['hard', 'soft', 'none']),
  finished_at: v.nullable(EpochMsSchema),
  current_index: v.pipe(v.number(), v.integer(), v.minValue(0)),
  items: v.array(SessionItemSchema),
  result: v.nullable(SessionResultSchema),
  show_instant_feedback: v.boolean(),
  updated_at: EpochMsSchema,
});
export type Session = v.InferOutput<typeof SessionSchema>;

/* 5.6 Attempts */
export const AttemptSchema = v.object({
  session_id: UuidSchema,
  question_id: v.string(),
  n: v.pipe(v.number(), v.integer(), v.minValue(1)),
  revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
  key_revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
  topic_id: v.string(),
  subtest: v.nullable(v.picklist(SubtestEnum)),
  tiu_area: v.nullable(v.picklist(TiuAreaEnum)),
  difficulty: v.picklist(DifficultyEnum),
  mode: v.picklist(SessionModeEnum),
  selected_option_id: v.nullable(v.picklist(OptionIdEnum)),
  correct: v.nullable(v.boolean()),
  score: v.number(),
  max_score: v.number(),
  performance_ratio: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  time_spent_ms: v.pipe(v.number(), v.integer(), v.minValue(0)),
  doubt: v.boolean(),
  answered_at: EpochMsSchema,
});
export type Attempt = v.InferOutput<typeof AttemptSchema>;

/* 5.7 SRS Items */
export const SrsItemSchema = v.object({
  item_id: v.string(),
  kind: v.picklist(['question', 'card']),
  ref_id: v.string(),
  topic_id: v.string(),
  state: v.picklist(['baru', 'belajar', 'ulang', 'dikuasai']),
  ease_factor: v.pipe(v.number(), v.minValue(1.3), v.maxValue(2.8)),
  interval_days: v.pipe(v.number(), v.integer(), v.minValue(0)),
  repetitions: v.pipe(v.number(), v.integer(), v.minValue(0)),
  lapses: v.pipe(v.number(), v.integer(), v.minValue(0)),
  due_date: DateISOSchema,
  last_reviewed_at: v.nullable(EpochMsSchema),
  last_grade: v.nullable(v.picklist([0, 1, 2, 3])),
  created_at: EpochMsSchema,
  suspended: v.boolean(),
});
export type SrsItem = v.InferOutput<typeof SrsItemSchema>;

/* 5.8 Error Bank */
export const ErrorBankItemSchema = v.object({
  question_id: v.string(),
  topic_id: v.string(),
  subtest: v.nullable(v.picklist(SubtestEnum)),
  reasons: v.array(v.picklist(['salah', 'ragu', 'lambat', 'kosong'])),
  first_added_at: EpochMsSchema,
  last_wrong_at: v.nullable(EpochMsSchema),
  wrong_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
  doubt_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
  slow_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
  blank_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
  correct_streak: v.pipe(v.number(), v.integer(), v.minValue(0)),
  status: v.picklist(['aktif', 'dikuasai']),
  user_note: v.nullable(v.string()),
});
export type ErrorBankItem = v.InferOutput<typeof ErrorBankItemSchema>;

/* 5.9 Formations */
export const FormationRecordSchema = v.object({
  formation_id: v.string(),
  origin: v.picklist(['seed', 'user']),
  recruitment_year: v.nullable(v.number()),
  agency_name: v.nullable(v.string()),
  position_name: v.nullable(v.string()),
  position_level: v.nullable(v.string()),
  education_level: v.nullable(v.string()),
  accepted_program_studies: v.nullable(v.array(v.string())),
  minimum_gpa: v.nullable(v.number()),
  age_rule: v.nullable(v.string()),
  special_requirements: v.nullable(v.array(v.string())),
  work_unit: v.nullable(v.string()),
  placement_location: v.nullable(v.string()),
  vacancy_count: v.nullable(v.number()),
  job_description: v.nullable(v.string()),
  selection_stages: v.nullable(v.array(v.string())),
  skb_components: v.nullable(v.array(v.string())),
  skb_component_weights: v.nullable(v.array(v.number())),
  service_commitment: v.nullable(v.string()),
  official_announcement_url: v.nullable(v.string()),
  announcement_date: v.nullable(DateISOSchema),
  verified_at: v.nullable(DateISOSchema),
  verification_status: v.picklist(['terverifikasi', 'belum_terverifikasi', 'contoh_historis']),
  weights_profile: v.nullable(v.record(v.string(), v.number())),
  worksheet_scores: v.nullable(v.record(v.string(), v.number())),
  personal_notes: v.nullable(v.string()),
  created_at: EpochMsSchema,
  updated_at: EpochMsSchema,
});
export type FormationRecord = v.InferOutput<typeof FormationRecordSchema>;

/* 5.10 Other Stores */
export const NoteRecordSchema = v.object({
  note_id: UuidSchema,
  topic_id: v.nullable(v.string()),
  question_id: v.nullable(v.string()),
  text: v.string(),
  created_at: EpochMsSchema,
  updated_at: EpochMsSchema,
});
export type NoteRecord = v.InferOutput<typeof NoteRecordSchema>;

export const BookmarkRecordSchema = v.object({
  type: v.picklist(['topic', 'question', 'card', 'glossary']),
  id: v.string(),
  created_at: EpochMsSchema,
});
export type BookmarkRecord = v.InferOutput<typeof BookmarkRecordSchema>;

export const ChecklistStateSchema = v.object({
  checklist_id: v.string(),
  checked: v.record(v.string(), v.boolean()),
  user_items: v.array(
    v.object({
      item_id: UuidSchema,
      text: v.string(),
      checked: v.boolean(),
    })
  ),
  hidden_items: v.array(v.string()),
  updated_at: EpochMsSchema,
});
export type ChecklistState = v.InferOutput<typeof ChecklistStateSchema>;

export const VerificationCheckSchema = v.object({
  item_id: v.string(),
  checked: v.boolean(),
  checked_at: v.nullable(EpochMsSchema),
});
export type VerificationCheck = v.InferOutput<typeof VerificationCheckSchema>;

export const ReportRecordSchema = v.object({
  report_id: UuidSchema,
  question_id: v.nullable(v.string()),
  topic_id: v.nullable(v.string()),
  target: v.picklist(['soal', 'pembahasan', 'materi']),
  anchor: v.nullable(v.string()),
  content_version: v.string(),
  revision: v.nullable(v.number()),
  reason: v.picklist(ReportReasonEnum),
  note: v.string(),
  created_at: EpochMsSchema,
  status: v.picklist(['baru', 'diekspor']),
});
export type ReportRecord = v.InferOutput<typeof ReportRecordSchema>;

export const StudyLogDaySchema = v.object({
  date: DateISOSchema,
  focus_minutes: v.pipe(v.number(), v.minValue(0)),
  activities: v.array(
    v.object({
      type: v.picklist(['topic', 'practice', 'simulation', 'review', 'lab', 'flashcard']),
      ref: v.nullable(v.string()),
      minutes: v.pipe(v.number(), v.minValue(0)),
    })
  ),
  questions_answered: v.pipe(v.number(), v.integer(), v.minValue(0)),
  pomodoros_completed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  rest_day: v.boolean(),
});
export type StudyLogDay = v.InferOutput<typeof StudyLogDaySchema>;

export const WeeklyReviewSchema = v.object({
  week_start: DateISOSchema,
  auto: v.object({
    accuracy: v.record(
      v.picklist(['twk', 'tiu_verbal', 'tiu_numerik', 'tiu_figural', 'tkp']),
      v.nullable(v.number())
    ),
    avg_seconds_per_question: v.nullable(v.number()),
    blank_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
  manual: v.object({
    coding_exercises_done: v.nullable(v.number()),
    sql_queries_ok: v.nullable(v.number()),
    it_mini_cases_done: v.nullable(v.number()),
    avg_sleep_hours: v.nullable(v.number()),
    next_week_focus: v.nullable(v.string()),
  }),
  actions: v.record(v.string(), v.string()),
  updated_at: EpochMsSchema,
});
export type WeeklyReview = v.InferOutput<typeof WeeklyReviewSchema>;

export const PlanRecordSchema = v.object({
  plan_id: UuidSchema,
  kind: v.picklist(['template', 'adaptif']),
  plan_template_id: v.nullable(v.string()),
  start_date: DateISOSchema,
  test_date: v.nullable(DateISOSchema),
  status: v.picklist(['aktif', 'selesai', 'diganti']),
  days: v.array(
    v.object({
      date: DateISOSchema,
      day: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      tasks: v.array(
        v.object({
          task_id: v.string(),
          label: v.string(),
          track: v.picklist(['skd', 'skb_it', 'umum']),
          est_minutes: v.pipe(v.number(), v.minValue(1)),
          link: PlanLinkSchema,
          done: v.boolean(),
          done_at: v.nullable(EpochMsSchema),
        })
      ),
    })
  ),
  adaptation_log: v.array(
    v.object({
      at: EpochMsSchema,
      reason: v.string(),
      summary: v.string(),
    })
  ),
  created_at: EpochMsSchema,
  updated_at: EpochMsSchema,
});
export type PlanRecord = v.InferOutput<typeof PlanRecordSchema>;

export const LabProgressSchema = v.object({
  lab_id: v.string(),
  self_scores: v.record(v.string(), v.number()),
  total_score: v.number(),
  max_score: v.number(),
  notes: v.nullable(v.string()),
  completed_at: v.nullable(EpochMsSchema),
  attempts: v.array(
    v.object({
      at: EpochMsSchema,
      total_score: v.number(),
    })
  ),
});
export type LabProgress = v.InferOutput<typeof LabProgressSchema>;

export const LogEntrySchema = v.object({
  id: v.optional(v.number()),
  at: EpochMsSchema,
  level: v.picklist(['info', 'warn', 'error']),
  code: v.string(),
  message: v.string(),
});
export type LogEntry = v.InferOutput<typeof LogEntrySchema>;

/* 7. Export/Import */
export const ExportFileSchema = v.object({
  export_version: v.pipe(v.number(), v.integer(), v.minValue(1)),
  app_version: v.string(),
  data_schema_version: v.pipe(v.number(), v.integer(), v.minValue(1)),
  content_version: v.string(),
  exported_at: DateTimeISOSchema,
  device_id: UuidSchema,
  includes_logs: v.boolean(),
  data: v.object({
    settings: v.nullable(SettingsSchema),
    profile: v.nullable(UserProfileSchema),
    topic_progress: v.array(TopicProgressSchema),
    sessions: v.array(SessionSchema),
    attempts: v.array(AttemptSchema),
    srs_items: v.array(SrsItemSchema),
    error_bank: v.array(ErrorBankItemSchema),
    notes: v.array(NoteRecordSchema),
    bookmarks: v.array(BookmarkRecordSchema),
    checklists: v.array(ChecklistStateSchema),
    plans: v.array(PlanRecordSchema),
    custom_exam_profiles: v.array(ExamProfileSchema),
    custom_skb_profiles: v.array(SkbProfileSchema),
    formations: v.array(FormationRecordSchema),
    reports: v.array(ReportRecordSchema),
    info_entries: v.array(InfoEntrySchema),
    verification_checks: v.array(VerificationCheckSchema),
    study_log: v.array(StudyLogDaySchema),
    weekly_reviews: v.array(WeeklyReviewSchema),
    lab_progress: v.array(LabProgressSchema),
    logs: v.optional(v.array(LogEntrySchema)),
  }),
});
export type ExportFile = v.InferOutput<typeof ExportFileSchema>;
