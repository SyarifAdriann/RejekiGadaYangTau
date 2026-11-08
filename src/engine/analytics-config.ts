/**
 * Konstanta analitik terpusat (SPEC-ANALYTICS §1.1).
 * Seluruh konstanta rancangan diekspos sebagai konfigurasi dan dapat dikalibrasi.
 */

export const ANALYTICS_CONFIG = {
  HALF_LIFE_DAYS: 14,
  PRIOR_ALPHA: 1,
  PRIOR_BETA: 1,
  N_MIN_TOPIC: 8,
  ESTIMATOR_MIN_SIMS: 3,
  ESTIMATOR_MAX_SIMS: 5,
  SIGMA_FLOOR_RATIO: 0.04,
  P_BERPELUANG: 0.75,
  P_MENDEKATI: 0.40,
  STREAK_MIN_FOCUS_MIN: 15,
  STREAK_MIN_QUESTIONS: 10,
  SRS_NEW_PER_DAY: 20,
  SRS_MAX_REVIEWS_PER_DAY: 100,
  SLOW_FACTOR: 2.0,
  FAST_FACTOR: 0.4,
  SUBTEST_TIME_WEIGHTS: {
    twk: 0.80,
    tiu: 1.30,
    tkp: 0.95,
  },
  DIFFICULTY_FACTORS: {
    mudah: 0.80,
    sedang: 1.00,
    sulit: 1.25,
  },
} as const;

export type AnalyticsConfig = typeof ANALYTICS_CONFIG;

