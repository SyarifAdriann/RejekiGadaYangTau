import type {
  ExamProfile,
  FormationCategoryRule,
} from '../schema/content';
import type {
  CategoryResult,
  SessionResult,
} from '../schema/user-data';

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigError';
  }
}

/**
 * Memvalidasi kepatuhan ExamProfile terhadap aturan V-27 (DATA-SCHEMA §9, UT-EP-01).
 */
export function validateExamProfile(profile: ExamProfile): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (profile.duration_minutes <= 0) {
    errors.push('Durasi ujian harus lebih besar dari 0 menit.');
  }

  // 1. Validasi skor maksimal per subtes
  for (const st of profile.subtests) {
    const point =
      st.scoring_model === 'benar_salah'
        ? (st.points_per_correct ?? 5)
        : (st.max_points_per_question ?? 5);
    const expectedMax = st.question_count * point;
    if (st.max_score !== expectedMax) {
      errors.push(
        `Subtes ${st.subtest}: max_score (${st.max_score}) tidak sama dengan question_count * poin (${expectedMax}).`
      );
    }
  }

  // 2. Kategori 'umum' wajib ada
  const hasUmum = profile.categories.some((c) => c.formation_category === 'umum');
  if (!hasUmum) {
    errors.push("Profil harus memuat kategori formasi 'umum'.");
  }

  // 3. Bobot SKD + SKB harus bernilai 1.0
  const totalWeight = Math.round((profile.final_score.skd_weight + profile.final_score.skb_weight) * 1000) / 1000;
  if (Math.abs(totalWeight - 1.0) > 0.001) {
    errors.push(`Jumlah bobot SKD dan SKB harus 1.0 (didapat: ${totalWeight}).`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Mengevaluasi pemenuhan ambang batas (passing grade) kategori formasi (SC §7.3, K-02..K-08).
 * Ambang null bermakna tidak ada syarat terpisah untuk subtes tersebut, bukan bebas syarat.
 */
export function evaluateCategory(
  result: Pick<SessionResult, 'subtest_scores' | 'total_score'>,
  rule: FormationCategoryRule
): CategoryResult {
  const checks: CategoryResult['checks'] = [];

  // Evaluasi subtes TWK
  if (rule.thresholds.twk !== null) {
    const score = result.subtest_scores.twk?.score ?? 0;
    checks.push({
      key: 'twk',
      threshold: rule.thresholds.twk,
      value: score,
      pass: score >= rule.thresholds.twk,
    });
  }

  // Evaluasi subtes TIU
  if (rule.thresholds.tiu !== null) {
    const score = result.subtest_scores.tiu?.score ?? 0;
    checks.push({
      key: 'tiu',
      threshold: rule.thresholds.tiu,
      value: score,
      pass: score >= rule.thresholds.tiu,
    });
  }

  // Evaluasi subtes TKP
  if (rule.thresholds.tkp !== null) {
    const score = result.subtest_scores.tkp?.score ?? 0;
    checks.push({
      key: 'tkp',
      threshold: rule.thresholds.tkp,
      value: score,
      pass: score >= rule.thresholds.tkp,
    });
  }

  // Evaluasi nilai kumulatif
  if (rule.thresholds.cumulative !== null) {
    const score = result.total_score;
    checks.push({
      key: 'cumulative',
      threshold: rule.thresholds.cumulative,
      value: score,
      pass: score >= rule.thresholds.cumulative,
    });
  }

  // SC-14: jika checks kosong sama sekali, lempar ConfigError (bukan lulus tanpa syarat)
  if (checks.length === 0) {
    throw new ConfigError(
      `Aturan kategori '${rule.formation_category}' tidak memiliki satupun ambang batas yang ditentukan (SC-14).`
    );
  }

  const met = checks.every((c) => c.pass);

  return {
    formation_category: rule.formation_category,
    met,
    checks,
    special_warning: rule.special_warning,
  };
}

