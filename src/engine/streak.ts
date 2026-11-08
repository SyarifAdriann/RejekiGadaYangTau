import type { StudyLogDay } from '../schema/user-data';
import type { Clock } from './timer';
import { ANALYTICS_CONFIG } from './analytics-config';

const defaultClock: Clock = {
  now: () => Date.now(),
};

/**
 * Format timestamp ke YYYY-MM-DD lokal
 */
export function formatLocalDateStr(timestampMs: number): string {
  const d = new Date(timestampMs);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysStr(dateStr: string, days: number): string {
  const parts = dateStr.split('-').map(Number);
  const d = new Date(parts[0], parts[1] - 1, parts[2] + days);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * SPEC-ANALYTICS §7.1: Aturan AN-10 Hari Aktif
 * Suatu hari kalender lokal aktif bila ada setidaknya satu dari:
 * (a) focus_minutes >= 15
 * (b) questions_answered >= 10
 * (c) satu simulasi selesai
 * (d) satu topik berstatus dikuasai
 */
export function isDayActive(
  dayLog: StudyLogDay | undefined,
  config = ANALYTICS_CONFIG
): boolean {
  if (!dayLog) return false;
  if (dayLog.focus_minutes >= config.STREAK_MIN_FOCUS_MIN) return true;
  if (dayLog.questions_answered >= config.STREAK_MIN_QUESTIONS) return true;
  if (dayLog.activities.some((a) => a.type === 'simulation')) return true;
  if (dayLog.activities.some((a) => a.type === 'topic' && a.ref?.includes('dikuasai'))) return true;
  return false;
}

export interface StreakResult {
  current: number;
  longest: number;
  todayActive: boolean;
}

/**
 * SPEC-ANALYTICS §7.2: Menghitung streak aktif dan rekor terpanjang.
 * Streak = hari aktif berurutan berakhir hari ini atau kemarin.
 * Hari libur (rest_day) tidak menambah dan tidak memutus streak.
 */
export function calculateStreak(
  studyLog: StudyLogDay[],
  settings?: { streak_rest_day_enabled?: boolean },
  clock: Clock = defaultClock
): StreakResult {
  const logMap = new Map<string, StudyLogDay>();
  for (const day of studyLog) {
    logMap.set(day.date, day);
  }

  const todayStr = formatLocalDateStr(clock.now());
  const yesterdayStr = addDaysStr(todayStr, -1);

  const todayLog = logMap.get(todayStr);
  const todayActive = isDayActive(todayLog);

  // Cari streak saat ini
  // Mulai dari today jika aktif, atau yesterday jika today belum aktif
  let currentStreak = 0;
  let checkDate = todayActive ? todayStr : yesterdayStr;

  while (true) {
    const day = logMap.get(checkDate);
    if (!day) break;

    if (isDayActive(day)) {
      currentStreak += 1;
      checkDate = addDaysStr(checkDate, -1);
    } else if (settings?.streak_rest_day_enabled && day.rest_day) {
      // Hari libur tidak menambah dan tidak memutus
      checkDate = addDaysStr(checkDate, -1);
    } else {
      break;
    }
  }

  // Hitung longest streak dari seluruh riwayat
  const sortedDates = Array.from(logMap.keys()).sort();
  let longest = 0;
  let running = 0;
  let prevDate: string | null = null;

  for (const date of sortedDates) {
    const day = logMap.get(date)!;
    const active = isDayActive(day);

    if (active) {
      if (prevDate && addDaysStr(prevDate, 1) === date) {
        running += 1;
      } else if (
        prevDate &&
        settings?.streak_rest_day_enabled &&
        logMap.get(addDaysStr(prevDate, 1))?.rest_day
      ) {
        running += 1;
      } else {
        running = 1;
      }
      longest = Math.max(longest, running);
      prevDate = date;
    } else if (settings?.streak_rest_day_enabled && day.rest_day) {
      // Tidak memutus running streak
      prevDate = date;
    } else {
      running = 0;
      prevDate = null;
    }
  }

  longest = Math.max(longest, currentStreak);

  return {
    current: currentStreak,
    longest,
    todayActive,
  };
}
