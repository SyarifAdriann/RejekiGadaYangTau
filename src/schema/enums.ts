/**
 * Enums dan konstanta bersama (DATA-SCHEMA §2, PRD §12.4).
 * Sumber tunggal. Dilarang menambah nilai tanpa memperbarui dokumen.
 */

export const SubtestEnum = ['twk', 'tiu', 'tkp', 'skb_it'] as const;
export type Subtest = (typeof SubtestEnum)[number];

export const TiuAreaEnum = ['verbal', 'numerik', 'figural'] as const;
export type TiuArea = (typeof TiuAreaEnum)[number];

export const QuestionScopeEnum = ['skd', 'skb_it', 'panduan'] as const;
export type QuestionScope = (typeof QuestionScopeEnum)[number];

export const DifficultyEnum = ['mudah', 'sedang', 'sulit'] as const;
export type Difficulty = (typeof DifficultyEnum)[number];

export const ScoringModelEnum = ['benar_salah', 'tkp_bobot'] as const;
export type ScoringModel = (typeof ScoringModelEnum)[number];

export const ConfidenceEnum = ['verified', 'uncertain', 'not_found'] as const;
export type Confidence = (typeof ConfidenceEnum)[number];

export const SessionModeEnum = [
  'latihan',
  'ujian_penuh',
  'mini_test',
  'diagnostik',
  'kuis_penguasaan',
  'ulangan',
] as const;
export type SessionMode = (typeof SessionModeEnum)[number];

export const NavStatusEnum = ['terjawab', 'ragu', 'kosong'] as const;
export type NavStatus = (typeof NavStatusEnum)[number];

export const TopicStatusEnum = [
  'belum_mulai',
  'sedang_dipelajari',
  'dikuasai',
  'dilewati',
] as const;
export type TopicStatus = (typeof TopicStatusEnum)[number];

export const QuestionOriginEnum = ['original'] as const;
export type QuestionOrigin = (typeof QuestionOriginEnum)[number];

export const QuestionUsageEnum = ['bank', 'mastery', 'example'] as const;
export type QuestionUsage = (typeof QuestionUsageEnum)[number];

export const FormationCategoryEnum = [
  'umum',
  'kalimantan',
  'cumlaude',
  'diaspora',
  'disabilitas',
  'papua',
  'daerah_tertinggal',
] as const;
export type FormationCategory = (typeof FormationCategoryEnum)[number];

export const ReportReasonEnum = [
  'kunci_salah',
  'ambigu',
  'typo',
  'fakta_kedaluwarsa',
  'lainnya',
] as const;
export type ReportReason = (typeof ReportReasonEnum)[number];

export const OptionIdEnum = ['a', 'b', 'c', 'd', 'e'] as const;
export type OptionId = (typeof OptionIdEnum)[number];

export const SessionStatusEnum = ['berjalan', 'selesai', 'dibatalkan'] as const;
export type SessionStatus = (typeof SessionStatusEnum)[number];

export const FinishReasonEnum = [
  'manual',
  'autosubmit_waktu_habis',
  'autosubmit_saat_dibuka',
  'dibatalkan',
] as const;
export type FinishReason = (typeof FinishReasonEnum)[number];

export const ExamKindEnum = ['skd', 'skb'] as const;
export type ExamKind = (typeof ExamKindEnum)[number];

export const ProfileOriginEnum = ['baseline', 'historical_example', 'placeholder', 'user'] as const;
export type ProfileOrigin = (typeof ProfileOriginEnum)[number];

export const TargetPositionEnum = [
  'pranata_komputer',
  'penata_kelola_sistem_ti',
  'statistisi',
  'sandiman',
  'manggala_informatika',
  'belum_tahu',
] as const;
export type TargetPosition = (typeof TargetPositionEnum)[number];

export const SkbComponentKindEnum = [
  'cat_skb',
  'praktik',
  'wawancara',
  'assessment',
  'lainnya',
] as const;
export type SkbComponentKind = (typeof SkbComponentKindEnum)[number];

export const VerificationMethodEnum = [
  'script',
  'blind_resolve',
  'manual',
  'research_trace',
] as const;
export type VerificationMethod = (typeof VerificationMethodEnum)[number];

export const FlashcardKindEnum = ['fakta', 'rumus', 'istilah', 'konsep'] as const;
export type FlashcardKind = (typeof FlashcardKindEnum)[number];

export const ChecklistKindEnum = ['dokumen', 'hari_h', 'verifikasi', 'lainnya'] as const;
export type ChecklistKind = (typeof ChecklistKindEnum)[number];

export const InfoStatusEnum = ['resmi_terverifikasi', 'belum_terverifikasi'] as const;
export type InfoStatus = (typeof InfoStatusEnum)[number];

export const UncertaintyKindEnum = ['belum_pasti', 'verifikasi_pengguna'] as const;
export type UncertaintyKind = (typeof UncertaintyKindEnum)[number];

export const UncertaintyNeedEnum = [
  'administrasi',
  'format_ujian',
  'skb',
  'regulasi_ti',
  'lainnya',
] as const;
export type UncertaintyNeed = (typeof UncertaintyNeedEnum)[number];

export const LabKindEnum = ['mini_lab', 'mini_case'] as const;
export type LabKind = (typeof LabKindEnum)[number];

export const ThemeSettingEnum = ['system', 'light', 'dark'] as const;
export type ThemeSetting = (typeof ThemeSettingEnum)[number];
