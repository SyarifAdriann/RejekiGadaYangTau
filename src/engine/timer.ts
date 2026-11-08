/**
 * Logika Timer Berbasis Jam Dinding (SPEC-CAT §5, UT-TM-*)
 * Engine murni: tanpa IO, clock disuntikkan, tidak memanggil Date.now() langsung.
 */

export interface Clock {
  now(): number;
}

/**
 * Menghitung sisa waktu dalam milidetik (SC §5.1, UT-TM-01, UT-TM-04, UT-TM-05).
 * Resisten terhadap jam mundur dan lompatan waktu latar belakang.
 */
export function calculateRemainingMs(
  deadlineAt: number | null,
  durationMinutes: number,
  clock: Clock
): number {
  const durationMs = durationMinutes * 60000;
  if (deadlineAt === null) {
    return durationMs;
  }

  const now = clock.now();
  if (now >= deadlineAt) {
    return 0;
  }

  const diff = deadlineAt - now;

  // Anomali jam mundur: clamp ke maksimum durasi (UT-TM-04)
  if (diff > durationMs) {
    return durationMs;
  }

  return Math.max(0, Math.min(diff, durationMs));
}

/**
 * Memformat milidetik menjadi tampilan ramah pengguna (UT-TM-02).
 * Menggunakan Math.ceil(ms / 1000) agar 00:01 tampil utuh sebelum 00:00.
 */
export function formatTimer(remainingMs: number): string {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Memeriksa apakah ujian sudah kedaluwarsa secara otomatis (UT-TM-03, UT-TM-07, UT-TM-08).
 * Hanya kedaluwarsa jika time_policy === 'hard'.
 */
export function isSessionExpired(
  deadlineAt: number | null,
  timePolicy: 'hard' | 'soft' | 'none',
  clock: Clock
): boolean {
  if (timePolicy !== 'hard' || deadlineAt === null) {
    return false;
  }
  return clock.now() >= deadlineAt;
}

/**
 * Ambang pengumuman aksesibilitas pembaca layar (SC-10, UT-TM-09).
 * Hanya mengumumkan pada ambang [30, 10, 5, 1] menit yang lebih kecil dari total durasi.
 */
export const A11Y_ANNOUNCE_THRESHOLDS_MINUTES = [30, 10, 5, 1] as const;

export function getEligibleA11yThresholds(durationMinutes: number): number[] {
  return A11Y_ANNOUNCE_THRESHOLDS_MINUTES.filter((m) => m < durationMinutes);
}

export const formatDuration = formatTimer;

export function shouldAnnounceTime(remainingMs: number, durationMinutes: number = 100): boolean {
  if (remainingMs <= 0) return false;
  const remainingMinutes = Math.floor(remainingMs / 60000);
  const remainingSeconds = Math.floor((remainingMs % 60000) / 1000);
  const eligible = getEligibleA11yThresholds(durationMinutes);
  return remainingSeconds <= 1 && eligible.includes(remainingMinutes);
}
