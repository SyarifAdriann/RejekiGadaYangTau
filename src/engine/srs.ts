import type { Attempt, SrsItem, ErrorBankItem } from '../schema/user-data';
import type { Clock } from './timer';
import { ANALYTICS_CONFIG } from './analytics-config';

const defaultClock: Clock = {
  now: () => Date.now(),
};

/**
 * Format tanggal kalender lokal YYYY-MM-DD
 */
export function formatLocalDate(timestampMs: number): string {
  const d = new Date(timestampMs);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Menambahkan hari kalender lokal ke tanggal YYYY-MM-DD (AN-09 aman terhadap zona waktu/DST)
 */
export function addDaysToDate(dateStr: string, days: number): string {
  const parts = dateStr.split('-').map(Number);
  const d = new Date(parts[0], parts[1] - 1, parts[2] + days);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Inisialisasi butir SRS baru.
 */
export function createNewSrsItem(
  itemId: string,
  refId: string,
  topicId: string,
  kind: 'question' | 'card' = 'question',
  clock: Clock = defaultClock
): SrsItem {
  const todayStr = formatLocalDate(clock.now());
  return {
    item_id: itemId,
    kind,
    ref_id: refId,
    topic_id: topicId,
    state: 'baru',
    ease_factor: 2.5,
    interval_days: 0,
    repetitions: 0,
    lapses: 0,
    due_date: todayStr,
    last_reviewed_at: null,
    last_grade: null,
    created_at: clock.now(),
    suspended: false,
  };
}

/**
 * SPEC-ANALYTICS §6.3: Pemetaan hasil jawaban ke nilai g (0..3).
 */
export function gradeFromAttempt(
  attempt: Attempt,
  targetSeconds: number
): 0 | 1 | 2 | 3 {
  const targetMs = targetSeconds * 1000;

  // Salah atau kosong
  if (attempt.correct === false || attempt.selected_option_id === null) {
    return 0;
  }

  // TKP dengan skor <= 3
  if (attempt.subtest === 'tkp') {
    if (attempt.score <= 3) return 0;
    if (attempt.score === 4) return 1;
  }

  // Benar tetapi ragu atau lambat (> 1.5 * target)
  if (attempt.doubt || (targetMs > 0 && attempt.time_spent_ms > 1.5 * targetMs)) {
    return 1;
  }

  // Benar, tanpa ragu, waktu cepat (< 0.6 * target)
  if (targetMs > 0 && attempt.time_spent_ms < 0.6 * targetMs) {
    return 3;
  }

  // Benar, sewajarnya
  return 2;
}

/**
 * SPEC-ANALYTICS §6.2: Algoritma SM-2 yang dimodifikasi.
 * Vektor uji R-1 s.d. R-5.
 */
export function reviewSrsItem(
  item: SrsItem,
  grade: 0 | 1 | 2 | 3,
  clock: Clock = defaultClock
): SrsItem {
  const prev = item.interval_days;
  let ease = item.ease_factor;
  let rep = item.repetitions;
  let lapses = item.lapses;
  let interval = prev;
  let state = item.state;

  switch (grade) {
    case 0: // Lagi
      lapses += 1;
      rep = 0;
      ease = Math.max(1.3, Math.round((ease - 0.20) * 100) / 100);
      interval = 1;
      state = 'ulang';
      break;

    case 1: // Sulit
      rep += 1;
      ease = Math.max(1.3, Math.round((ease - 0.15) * 100) / 100);
      if (rep === 1) {
        interval = 1;
      } else {
        interval = Math.max(prev + 1, Math.round(prev * 1.2));
      }
      state = 'belajar';
      break;

    case 2: // Baik
      rep += 1;
      // ease tetap
      if (rep === 1) {
        interval = 1;
      } else if (rep === 2) {
        interval = 3;
      } else {
        interval = Math.max(prev + 1, Math.round(prev * ease));
      }
      state = 'belajar';
      break;

    case 3: // Mudah
      rep += 1;
      ease = Math.min(2.8, Math.round((ease + 0.10) * 100) / 100);
      if (rep === 1) {
        interval = 3;
      } else if (rep === 2) {
        interval = 6;
      } else {
        interval = Math.max(prev + 1, Math.round(prev * ease * 1.3));
      }
      state = 'belajar';
      break;
  }

  // Pemeriksaan status dikuasai: interval >= 21 dan rep >= 4
  if (interval >= 21 && rep >= 4) {
    state = 'dikuasai';
  }

  const todayStr = formatLocalDate(clock.now());
  const dueDate = addDaysToDate(todayStr, interval);

  return {
    ...item,
    ease_factor: ease,
    interval_days: interval,
    repetitions: rep,
    lapses,
    state,
    due_date: dueDate,
    last_reviewed_at: clock.now(),
    last_grade: grade,
  };
}

/**
 * SPEC-ANALYTICS §6.4: Mengambil antrean ulangan jatuh tempo berkuota.
 */
export function getDueSrsQueue(
  items: SrsItem[],
  weaknessMap: Record<string, number> = {},
  maxReviews: number = ANALYTICS_CONFIG.SRS_MAX_REVIEWS_PER_DAY,
  clock: Clock = defaultClock
): SrsItem[] {
  const todayStr = formatLocalDate(clock.now());

  // Butir yang jatuh tempo: due_date <= todayStr dan tidak ditangguhkan
  const dueItems = items.filter((it) => !it.suspended && it.due_date <= todayStr);

  // Urutan: due_date terlama dahulu, lapses terbanyak, lalu weakness topik terbesar
  dueItems.sort((a, b) => {
    if (a.due_date !== b.due_date) {
      return a.due_date.localeCompare(b.due_date);
    }
    if (b.lapses !== a.lapses) {
      return b.lapses - a.lapses;
    }
    const wA = weaknessMap[a.topic_id] ?? 0;
    const wB = weaknessMap[b.topic_id] ?? 0;
    return wB - wA;
  });

  return dueItems.slice(0, maxReviews);
}

/**
 * SPEC-ANALYTICS §3: Mengelola butir Bank Kesalahan (Error Bank).
 */
export function updateErrorBankOnAttempt(
  existingItem: ErrorBankItem | null | undefined,
  attempt: Attempt,
  targetSeconds: number,
  clock: Clock = defaultClock
): ErrorBankItem | null {
  const targetMs = targetSeconds * 1000;
  const isIncorrect =
    attempt.correct === false ||
    attempt.selected_option_id === null ||
    (attempt.subtest === 'tkp' && attempt.score < 5);
  const isDoubt = attempt.doubt;
  const isSlow = targetMs > 0 && attempt.time_spent_ms > ANALYTICS_CONFIG.SLOW_FACTOR * targetMs;
  const isBlank = attempt.selected_option_id === null;

  const reasonsToAdd: Array<'salah' | 'ragu' | 'lambat' | 'kosong'> = [];
  if (isIncorrect) reasonsToAdd.push('salah');
  if (isDoubt) reasonsToAdd.push('ragu');
  if (isSlow) reasonsToAdd.push('lambat');
  if (isBlank) reasonsToAdd.push('kosong');

  // Jika tidak ada alasan masuk, dan belum ada entri sebelumnya, tidak perlu dibuat
  if (reasonsToAdd.length === 0 && !existingItem) {
    return null;
  }

  const now = clock.now();

  if (!existingItem) {
    return {
      question_id: attempt.question_id,
      topic_id: attempt.topic_id,
      subtest: attempt.subtest,
      reasons: reasonsToAdd,
      first_added_at: now,
      last_wrong_at: isIncorrect || isBlank ? now : null,
      wrong_count: isIncorrect ? 1 : 0,
      doubt_count: isDoubt ? 1 : 0,
      slow_count: isSlow ? 1 : 0,
      blank_count: isBlank ? 1 : 0,
      correct_streak: 0,
      status: 'aktif',
      user_note: null,
    };
  }

  // Jika sudah ada sebelumnya
  const updatedReasons = Array.from(new Set([...existingItem.reasons, ...reasonsToAdd]));
  const updatedWrongCount = existingItem.wrong_count + (isIncorrect ? 1 : 0);
  const updatedDoubtCount = existingItem.doubt_count + (isDoubt ? 1 : 0);
  const updatedSlowCount = existingItem.slow_count + (isSlow ? 1 : 0);
  const updatedBlankCount = existingItem.blank_count + (isBlank ? 1 : 0);

  let updatedStreak = existingItem.correct_streak;
  if (isIncorrect || isBlank) {
    updatedStreak = 0;
  } else if (!isDoubt) {
    updatedStreak += 1;
  }

  const updatedLastWrong = isIncorrect || isBlank ? now : existingItem.last_wrong_at;
  let status = existingItem.status;
  if (isIncorrect || isBlank) {
    status = 'aktif';
  }

  return {
    ...existingItem,
    reasons: updatedReasons,
    last_wrong_at: updatedLastWrong,
    wrong_count: updatedWrongCount,
    doubt_count: updatedDoubtCount,
    slow_count: updatedSlowCount,
    blank_count: updatedBlankCount,
    correct_streak: updatedStreak,
    status,
  };
}

/**
 * Aturan AN-05: Butir Bank Kesalahan berstatus 'dikuasai' bila correct_streak >= 3 dan srs.interval_days >= 7.
 */
export function isErrorBankMastered(
  errorItem: ErrorBankItem,
  srsItem?: SrsItem | null
): boolean {
  if (errorItem.correct_streak < 3) return false;
  if (!srsItem) return false;
  return srsItem.interval_days >= 7;
}

