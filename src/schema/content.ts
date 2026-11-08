import * as v from 'valibot';
import {
  ConfidenceEnum,
  DifficultyEnum,
  FlashcardKindEnum,
  InfoStatusEnum,
  LabKindEnum,
  OptionIdEnum,
  ProfileOriginEnum,
  QuestionOriginEnum,
  QuestionScopeEnum,
  QuestionUsageEnum,
  ScoringModelEnum,
  SkbComponentKindEnum,
  SubtestEnum,
  TiuAreaEnum,
  UncertaintyKindEnum,
  UncertaintyNeedEnum,
  VerificationMethodEnum,
} from './enums';
import { DateISOSchema, DateTimeISOSchema, FigureRefSchema, SourceRefSchema } from './common';

/* 4.1 Modul dan Katalog Topik */
export const ModuleCatalogEntrySchema = v.object({
  module_id: v.string(),
  title: v.string(),
  description: v.string(),
  order: v.pipe(v.number(), v.integer(), v.minValue(1)),
  scope: v.picklist(QuestionScopeEnum),
  subtests: v.array(v.picklist(SubtestEnum)),
  source_chapter: v.string(),
  source_file: v.string(),
});
export type ModuleCatalogEntry = v.InferOutput<typeof ModuleCatalogEntrySchema>;

export const TopicCatalogEntrySchema = v.object({
  topic_id: v.string(),
  module_id: v.string(),
  title: v.string(),
  order: v.pipe(v.number(), v.integer(), v.minValue(1)),
  scope: v.picklist(QuestionScopeEnum),
  subtest: v.nullable(v.picklist(SubtestEnum)),
  tiu_area: v.nullable(v.picklist(TiuAreaEnum)),
  prerequisites: v.array(v.string()),
  est_minutes: v.pipe(v.number(), v.minValue(1)),
  source_chapter: v.string(),
  source_section: v.string(),
  question_targets: v.object({
    total: v.pipe(v.number(), v.integer(), v.minValue(0)),
    min_mvp: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
});
export type TopicCatalogEntry = v.InferOutput<typeof TopicCatalogEntrySchema>;

/* 4.2 Topik */
export const ExtraSectionSchema = v.object({
  extra_id: v.string(),
  title: v.string(),
  html: v.string(),
  kind: v.picklist(['strategi', 'logika_skor', 'peta', 'template', 'studi_kasus', 'lainnya']),
});
export type ExtraSection = v.InferOutput<typeof ExtraSectionSchema>;

export const TopicContentSchema = v.object({
  topic_id: v.string(),
  module_id: v.string(),
  title: v.string(),
  order: v.pipe(v.number(), v.integer(), v.minValue(1)),
  scope: v.picklist(QuestionScopeEnum),
  subtest: v.nullable(v.picklist(SubtestEnum)),
  tiu_area: v.nullable(v.picklist(TiuAreaEnum)),
  est_minutes: v.pipe(v.number(), v.minValue(1)),
  prerequisites: v.array(v.string()),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  components: v.object({
    learning_objectives: v.string(),
    prerequisites: v.string(),
    explanation: v.string(),
    key_facts: v.string(),
    worked_example_ids: v.array(v.string()),
    traps: v.string(),
    mastery_quiz_ids: v.array(v.string()),
    sources: v.array(SourceRefSchema),
  }),
  extras: v.array(ExtraSectionSchema),
  glossary_term_ids: v.array(v.string()),
  uncertainty_ids: v.array(v.string()),
  source_chapter: v.string(),
  source_section: v.string(),
});
export type TopicContent = v.InferOutput<typeof TopicContentSchema>;

/* 4.3 Halaman Modul */
export const ModuleContentSchema = v.object({
  module_id: v.string(),
  title: v.string(),
  intro_html: v.string(),
  extras: v.array(ExtraSectionSchema),
  sources: v.array(SourceRefSchema),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  uncertainty_ids: v.array(v.string()),
});
export type ModuleContent = v.InferOutput<typeof ModuleContentSchema>;

/* 4.4 Soal */
export const QuestionOptionSchema = v.object({
  option_id: v.picklist(OptionIdEnum),
  text: v.string(),
  figure: v.optional(v.nullable(FigureRefSchema)),
  score: v.optional(v.picklist([1, 2, 3, 4, 5])),
  value: v.optional(v.nullable(v.union([v.number(), v.string()]))),
});
export type QuestionOption = v.InferOutput<typeof QuestionOptionSchema>;

export const ExplanationSchema = v.object({
  summary: v.string(),
  steps: v.optional(v.array(v.string())),
  per_option: v.record(v.picklist(OptionIdEnum), v.string()),
  pitfall: v.optional(v.nullable(v.string())),
});
export type Explanation = v.InferOutput<typeof ExplanationSchema>;

export const TkpMetaSchema = v.object({
  competency: v.picklist([
    'berakhlak',
    'pelayanan_publik',
    'profesionalisme_konflik_kepentingan',
    'sosial_budaya_kolaborasi',
    'tik_keamanan_antiradikalisme',
  ]),
  stakeholder: v.string(),
  risk_level: v.picklist(['rendah', 'sedang', 'tinggi']),
  authority_boundary: v.string(),
  best_action: v.string(),
  why_other_options_weaker: v.string(),
  source_year: v.nullable(v.number()),
});
export type TkpMeta = v.InferOutput<typeof TkpMetaSchema>;

export const FiguralMetaSchema = v.object({
  pattern_type: v.string(),
  transformations: v.array(v.string()),
  shape_count: v.pipe(v.number(), v.integer(), v.minValue(1)),
  rotation_degrees: v.nullable(v.number()),
  reflection_axis: v.nullable(v.picklist(['horizontal', 'vertikal', 'diagonal'])),
  generator_id: v.string(),
  generator_seed: v.number(),
  rule_count: v.picklist([1, 2, 3]),
});
export type FiguralMeta = v.InferOutput<typeof FiguralMetaSchema>;

export const QuestionVerificationSchema = v.object({
  method: v.picklist(VerificationMethodEnum),
  solver_id: v.optional(v.nullable(v.string())),
  params: v.optional(v.nullable(v.record(v.string(), v.any()))),
  verified_at: DateISOSchema,
  independent_resolve: v.optional(v.picklist(['cocok', 'tidak_cocok', 'belum'])),
  spot_checked: v.optional(v.boolean()),
});
export type QuestionVerification = v.InferOutput<typeof QuestionVerificationSchema>;

export const QuestionSourceSchema = v.object({
  question_id: v.string(),
  topic_id: v.string(),
  scope: v.picklist(QuestionScopeEnum),
  subtest: v.nullable(v.picklist(SubtestEnum)),
  tiu_area: v.nullable(v.picklist(TiuAreaEnum)),
  subtopic: v.string(),
  difficulty: v.picklist(DifficultyEnum),
  usage: v.picklist(QuestionUsageEnum),
  scoring_model: v.picklist(ScoringModelEnum),
  origin: v.picklist(QuestionOriginEnum),
  stem: v.string(),
  stem_figure: v.optional(v.nullable(FigureRefSchema)),
  options: v.array(QuestionOptionSchema),
  options_order: v.picklist(['shuffle', 'fixed']),
  answer_key: v.picklist(OptionIdEnum),
  explanation: ExplanationSchema,
  target_seconds: v.optional(v.nullable(v.number())),
  tags: v.array(v.string()),
  regulation_dependent: v.boolean(),
  regulation_year: v.optional(v.nullable(v.number())),
  tkp_meta: v.optional(v.nullable(TkpMetaSchema)),
  figural_meta: v.optional(v.nullable(FiguralMetaSchema)),
  verification: QuestionVerificationSchema,
  source_refs: v.array(SourceRefSchema),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
  key_revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
});
export type QuestionSource = v.InferOutput<typeof QuestionSourceSchema>;

export const QuestionCompiledSchema = v.object({
  question_id: v.string(),
  topic_id: v.string(),
  scope: v.picklist(QuestionScopeEnum),
  subtest: v.nullable(v.picklist(SubtestEnum)),
  tiu_area: v.nullable(v.picklist(TiuAreaEnum)),
  subtopic: v.string(),
  difficulty: v.picklist(DifficultyEnum),
  usage: v.picklist(QuestionUsageEnum),
  scoring_model: v.picklist(ScoringModelEnum),
  origin: v.picklist(QuestionOriginEnum),
  stem_html: v.string(),
  stem_figure: v.optional(v.nullable(FigureRefSchema)),
  figure_url: v.optional(v.nullable(v.string())),
  options: v.array(
    v.object({
      option_id: v.picklist(OptionIdEnum),
      text_html: v.string(),
      figure: v.optional(v.nullable(FigureRefSchema)),
      figure_url: v.optional(v.nullable(v.string())),
      score: v.optional(v.picklist([1, 2, 3, 4, 5])),
      value: v.optional(v.nullable(v.union([v.number(), v.string()]))),
    })
  ),
  options_order: v.picklist(['shuffle', 'fixed']),
  answer_key: v.picklist(OptionIdEnum),
  explanation: v.object({
    summary_html: v.string(),
    steps_html: v.optional(v.array(v.string())),
    per_option_html: v.record(v.picklist(OptionIdEnum), v.string()),
    pitfall_html: v.optional(v.nullable(v.string())),
  }),
  target_seconds: v.optional(v.nullable(v.number())),
  tags: v.array(v.string()),
  regulation_dependent: v.boolean(),
  regulation_year: v.optional(v.nullable(v.number())),
  tkp_meta: v.optional(v.nullable(TkpMetaSchema)),
  figural_meta: v.optional(v.nullable(FiguralMetaSchema)),
  verification: QuestionVerificationSchema,
  source_refs: v.array(SourceRefSchema),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
  key_revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
});
export type QuestionCompiled = v.InferOutput<typeof QuestionCompiledSchema>;

export const QuestionIndexEntrySchema = v.object({
  question_id: v.string(),
  topic_id: v.string(),
  module_id: v.string(),
  scope: v.picklist(QuestionScopeEnum),
  subtest: v.nullable(v.picklist(SubtestEnum)),
  tiu_area: v.nullable(v.picklist(TiuAreaEnum)),
  subtopic: v.string(),
  difficulty: v.picklist(DifficultyEnum),
  usage: v.picklist(QuestionUsageEnum),
  scoring_model: v.picklist(ScoringModelEnum),
  option_count: v.pipe(v.number(), v.integer()),
  revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
  key_revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
  confidence: v.picklist(ConfidenceEnum),
  eligible_for_exam: v.boolean(),
  target_seconds: v.nullable(v.number()),
  chunk: v.string(),
});
export type QuestionIndexEntry = v.InferOutput<typeof QuestionIndexEntrySchema>;

/* 4.5 Flashcard */
export const FlashcardSourceSchema = v.object({
  card_id: v.string(),
  topic_id: v.string(),
  kind: v.picklist(FlashcardKindEnum),
  front: v.string(),
  back: v.string(),
  source_anchor: v.string(),
  regulation_dependent: v.boolean(),
  regulation_year: v.optional(v.nullable(v.number())),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  source_refs: v.array(SourceRefSchema),
  revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
});
export type FlashcardSource = v.InferOutput<typeof FlashcardSourceSchema>;

export const FlashcardCompiledSchema = v.object({
  card_id: v.string(),
  topic_id: v.string(),
  kind: v.picklist(FlashcardKindEnum),
  front_html: v.string(),
  back_html: v.string(),
  source_anchor: v.string(),
  regulation_dependent: v.boolean(),
  regulation_year: v.optional(v.nullable(v.number())),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  source_refs: v.array(SourceRefSchema),
  revision: v.pipe(v.number(), v.integer(), v.minValue(1)),
});
export type FlashcardCompiled = v.InferOutput<typeof FlashcardCompiledSchema>;

/* 4.6 Glosarium dan FAQ */
export const GlossaryEntrySchema = v.object({
  term_id: v.string(),
  term: v.string(),
  aliases: v.array(v.string()),
  definition: v.string(),
  related_topic_ids: v.array(v.string()),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  sources: v.array(SourceRefSchema),
});
export type GlossaryEntry = v.InferOutput<typeof GlossaryEntrySchema>;

export const FaqEntrySchema = v.object({
  faq_id: v.string(),
  question: v.string(),
  answer: v.string(),
  topic_ids: v.array(v.string()),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  sources: v.array(SourceRefSchema),
});
export type FaqEntry = v.InferOutput<typeof FaqEntrySchema>;

/* 4.7 Checklist */
export const ChecklistItemSchema = v.object({
  item_id: v.string(),
  text: v.string(),
  note: v.optional(v.nullable(v.string())),
  group: v.optional(v.nullable(v.string())),
  confidence: v.optional(v.picklist(ConfidenceEnum)),
});
export type ChecklistItem = v.InferOutput<typeof ChecklistItemSchema>;

export const ChecklistTemplateSchema = v.object({
  checklist_id: v.string(),
  kind: v.picklist(['dokumen', 'hari_h', 'verifikasi', 'lainnya']),
  title: v.string(),
  warning_text: v.string(),
  items: v.array(ChecklistItemSchema),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  sources: v.array(SourceRefSchema),
});
export type ChecklistTemplate = v.InferOutput<typeof ChecklistTemplateSchema>;

/* 4.8 Template Rencana Belajar */
export const PlanLinkSchema = v.union([
  v.object({ type: v.literal('topic'), topic_id: v.string() }),
  v.object({
    type: v.literal('practice'),
    subtest: v.picklist(SubtestEnum),
    topic_id: v.optional(v.string()),
    question_count: v.pipe(v.number(), v.integer(), v.minValue(1)),
  }),
  v.object({
    type: v.literal('simulation'),
    mode: v.picklist(['ujian_penuh', 'mini_test', 'diagnostik']),
  }),
  v.object({ type: v.literal('lab'), lab_id: v.string() }),
  v.object({
    type: v.literal('review'),
    kind: v.picklist(['bank_kesalahan', 'ulangan', 'kartu']),
  }),
  v.object({ type: v.literal('guide'), route: v.string() }),
]);
export type PlanLink = v.InferOutput<typeof PlanLinkSchema>;

export const PlanTaskSchema = v.object({
  task_id: v.string(),
  label: v.string(),
  track: v.picklist(['skd', 'skb_it', 'umum']),
  est_minutes: v.pipe(v.number(), v.minValue(1)),
  link: PlanLinkSchema,
});
export type PlanTask = v.InferOutput<typeof PlanTaskSchema>;

export const PlanDaySchema = v.object({
  day: v.pipe(v.number(), v.integer(), v.minValue(1)),
  focus: v.string(),
  tasks: v.array(PlanTaskSchema),
});
export type PlanDay = v.InferOutput<typeof PlanDaySchema>;

export const PlanTemplateSchema = v.object({
  plan_template_id: v.string(),
  title: v.string(),
  days_total: v.picklist([7, 14, 21, 30]),
  level: v.picklist(['intensif', 'pemantapan', 'fondasi', 'komprehensif']),
  description: v.string(),
  rest_days: v.array(v.pipe(v.number(), v.integer(), v.minValue(1))),
  days: v.array(PlanDaySchema),
  authored: v.picklist(['research', 'expanded']),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  sources: v.array(SourceRefSchema),
});
export type PlanTemplate = v.InferOutput<typeof PlanTemplateSchema>;

/* 4.9 Lab Praktik SKB IT */
export const RubricCriterionSchema = v.object({
  criterion_id: v.string(),
  label: v.string(),
  max_points: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
  descriptors: v.array(
    v.object({
      points: v.pipe(v.number(), v.integer(), v.minValue(0)),
      text: v.string(),
    })
  ),
});
export type RubricCriterion = v.InferOutput<typeof RubricCriterionSchema>;

export const LabSourceSchema = v.object({
  lab_id: v.string(),
  kind: v.picklist(LabKindEnum),
  topic_id: v.string(),
  title: v.string(),
  scenario: v.string(),
  steps: v.array(v.string()),
  deliverables: v.array(v.string()),
  est_minutes: v.pipe(v.number(), v.minValue(1)),
  rubric: v.array(RubricCriterionSchema),
  model_answer: v.string(),
  safety_notice: v.nullable(v.string()),
  authored_for_app: v.boolean(),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  sources: v.array(SourceRefSchema),
});
export type LabSource = v.InferOutput<typeof LabSourceSchema>;

/* 4.10 Butir Ketidakpastian */
export const UncertaintyItemSchema = v.object({
  uncertainty_id: v.string(),
  kind: v.picklist(UncertaintyKindEnum),
  module_id: v.string(),
  topic_id: v.nullable(v.string()),
  text: v.string(),
  needs: v.array(v.picklist(UncertaintyNeedEnum)),
  confidence: v.nullable(v.picklist(ConfidenceEnum)),
  source_anchor: v.string(),
});
export type UncertaintyItem = v.InferOutput<typeof UncertaintyItemSchema>;

/* 4.11 Info Terkini */
export const InfoEntrySchema = v.object({
  entry_id: v.string(),
  origin: v.picklist(['seed', 'user']),
  title: v.string(),
  summary: v.string(),
  effective_date: v.nullable(DateISOSchema),
  source_url: v.nullable(v.string()),
  updated_at: v.nullable(v.number()),
  seed_date: v.optional(v.nullable(DateISOSchema)),
  status: v.picklist(InfoStatusEnum),
});
export type InfoEntry = v.InferOutput<typeof InfoEntrySchema>;

/* 4.12 Profil Ujian */
export const ExamSubtestConfigSchema = v.object({
  subtest: v.picklist(['twk', 'tiu', 'tkp']),
  question_count: v.pipe(v.number(), v.integer(), v.minValue(1)),
  scoring_model: v.picklist(ScoringModelEnum),
  points_per_correct: v.optional(v.number()),
  max_points_per_question: v.optional(v.number()),
  max_score: v.pipe(v.number(), v.minValue(1)),
});
export type ExamSubtestConfig = v.InferOutput<typeof ExamSubtestConfigSchema>;

export const FormationCategoryRuleSchema = v.object({
  formation_category: v.picklist([
    'umum',
    'kalimantan',
    'cumlaude',
    'diaspora',
    'disabilitas',
    'papua',
    'daerah_tertinggal',
  ]),
  label: v.string(),
  thresholds: v.object({
    twk: v.nullable(v.number()),
    tiu: v.nullable(v.number()),
    tkp: v.nullable(v.number()),
    cumulative: v.nullable(v.number()),
  }),
  note: v.string(),
  special_warning: v.boolean(),
});
export type FormationCategoryRule = v.InferOutput<typeof FormationCategoryRuleSchema>;

export const ExamProfileSchema = v.object({
  exam_profile_id: v.string(),
  kind: v.literal('skd'),
  title: v.string(),
  valid_year: v.pipe(v.number(), v.integer()),
  origin: v.picklist(ProfileOriginEnum),
  duration_minutes: v.pipe(v.number(), v.integer(), v.minValue(1)),
  subtests: v.array(ExamSubtestConfigSchema),
  categories: v.array(FormationCategoryRuleSchema),
  skb_selection: v.object({
    max_ratio_of_vacancy: v.pipe(v.number(), v.minValue(1)),
    tie_break_order: v.array(v.picklist(['tkp', 'tiu', 'twk'])),
  }),
  final_score: v.object({
    skd_weight: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    skb_weight: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    tie_break_order: v.array(
      v.picklist(['skd_cumulative', 'tkp', 'tiu', 'twk', 'ipk', 'usia_tertinggi'])
    ),
  }),
  simulation_modes: v.object({
    mini_test: v.object({
      question_count: v.object({
        twk: v.number(),
        tiu: v.number(),
        tkp: v.number(),
      }),
      duration_minutes: v.number(),
      time_policy: v.picklist(['hard', 'soft']),
    }),
    diagnostik: v.object({
      per_topic_questions: v.number(),
      duration_minutes: v.number(),
      time_policy: v.picklist(['hard', 'soft']),
    }),
  }),
  sampling: v.object({
    difficulty_mix: v.object({
      default: v.object({ mudah: v.number(), sedang: v.number(), sulit: v.number() }),
      tkp: v.object({ mudah: v.number(), sedang: v.number(), sulit: v.number() }),
    }),
    topic_weighting: v.picklist(['equal_per_topic', 'proportional_to_pool', 'custom']),
    custom_topic_weights: v.nullable(v.record(v.string(), v.number())),
    avoid_repeat_window_sessions: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
  ui: v.object({
    allow_clear_answer: v.boolean(),
    show_timer: v.boolean(),
    confirm_before_submit: v.boolean(),
    order: v.picklist(['by_subtest', 'shuffled']),
  }),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  sources: v.array(SourceRefSchema),
});
export type ExamProfile = v.InferOutput<typeof ExamProfileSchema>;

/* 4.13 Profil SKB */
export const SkbComponentSchema = v.object({
  component_id: v.string(),
  kind: v.picklist(SkbComponentKindEnum),
  label: v.string(),
  weight_in_skb: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  cat: v.optional(
    v.object({
      question_count: v.pipe(v.number(), v.integer(), v.minValue(1)),
      duration_minutes: v.pipe(v.number(), v.integer(), v.minValue(1)),
      score_scale_max: v.number(),
      topic_filter: v.nullable(v.array(v.string())),
    })
  ),
});
export type SkbComponent = v.InferOutput<typeof SkbComponentSchema>;

export const SkbProfileSchema = v.object({
  skb_profile_id: v.string(),
  title: v.string(),
  origin: v.picklist(ProfileOriginEnum),
  skd_weight: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  skb_weight: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  components: v.array(SkbComponentSchema),
  year_label: v.string(),
  disclaimer: v.string(),
  confidence: v.picklist(ConfidenceEnum),
  last_verified: DateISOSchema,
  sources: v.array(SourceRefSchema),
});
export type SkbProfile = v.InferOutput<typeof SkbProfileSchema>;

/* 4.14 Manifest Konten */
export const ManifestFileSchema = v.object({
  path: v.string(),
  bytes: v.pipe(v.number(), v.integer(), v.minValue(0)),
  sha256: v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/, 'sha256 harus 64 digit hex')),
  kind: v.picklist([
    'topics',
    'modules',
    'questions',
    'qindex',
    'flashcards',
    'meta',
    'config',
    'search',
    'figural',
  ]),
  module_id: v.optional(v.string()),
  topic_id: v.optional(v.string()),
});
export type ManifestFile = v.InferOutput<typeof ManifestFileSchema>;

export const ContentManifestSchema = v.object({
  content_version: v.string(),
  content_schema_version: v.pipe(v.number(), v.integer(), v.minValue(1)),
  min_app_version: v.string(),
  built_at: DateTimeISOSchema,
  files: v.array(ManifestFileSchema),
  counts: v.object({
    modules: v.number(),
    topics: v.number(),
    questions: v.object({
      skd_twk: v.number(),
      skd_tiu_verbal: v.number(),
      skd_tiu_numerik: v.number(),
      skd_tiu_figural: v.number(),
      skd_tkp: v.number(),
      skb_it: v.number(),
      panduan: v.number(),
    }),
    flashcards: v.number(),
    labs: v.number(),
  }),
  retired_ids: v.array(v.string()),
});
export type ContentManifest = v.InferOutput<typeof ContentManifestSchema>;

/* Position Topic Map */
export const PositionTopicMapSchema = v.record(
  v.string(),
  v.object({
    title: v.string(),
    core_topic_ids: v.array(v.string()),
    secondary_topic_ids: v.array(v.string()),
  })
);
export type PositionTopicMap = v.InferOutput<typeof PositionTopicMapSchema>;

/* Retired IDs */
export const RetiredIdsSchema = v.array(v.string());
export type RetiredIds = v.InferOutput<typeof RetiredIdsSchema>;
