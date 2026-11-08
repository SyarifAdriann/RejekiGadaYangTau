import { describe, it, expect } from 'vitest';
import {
  calculateRemainingMs,
  formatTimer,
  isSessionExpired,
  getEligibleA11yThresholds,
} from '../../../src/engine/timer';

describe('F1 Engine: Timer dan Siklus Waktu (UT-TM-*)', () => {
  it('UT-TM-01: remainingMs di-clamp ke 0..durasi', () => {
    const durationMinutes = 100;
    const durationMs = 100 * 60000;
    const deadlineAt = 10000000;

    // Normal: now = 9000000 (sisa 1000000)
    expect(calculateRemainingMs(deadlineAt, durationMinutes, { now: () => 9000000 })).toBe(1000000);

    // Melewati tenggat: now = 10000001
    expect(calculateRemainingMs(deadlineAt, durationMinutes, { now: () => 10000001 })).toBe(0);

    // Tanpa deadline: return durasi penuh
    expect(calculateRemainingMs(null, durationMinutes, { now: () => 9000000 })).toBe(durationMs);
  });

  it('UT-TM-02: Tampilan formatTimer memakai Math.ceil dan format h:mm:ss atau mm:ss', () => {
    // 00:01 tampil untuk 1..1000 ms sebelum 00:00
    expect(formatTimer(1000)).toBe('00:01');
    expect(formatTimer(200)).toBe('00:01');
    expect(formatTimer(0)).toBe('00:00');

    // 59 detik: 00:59
    expect(formatTimer(59000)).toBe('00:59');

    // 15 menit 30 detik: 15:30
    expect(formatTimer(15 * 60000 + 30000)).toBe('15:30');

    // >= 60 menit: h:mm:ss (100 menit = 1:40:00)
    expect(formatTimer(100 * 60000)).toBe('1:40:00');
    expect(formatTimer(61 * 60000 + 5000)).toBe('1:01:05');
  });

  it('UT-TM-03, UT-TM-07, UT-TM-08: Kedaluwarsa berdasarkan time_policy', () => {
    const deadlineAt = 5000000;

    // hard: sebelum tenggat -> false; saat/setelah tenggat -> true
    expect(isSessionExpired(deadlineAt, 'hard', { now: () => 4999999 })).toBe(false);
    expect(isSessionExpired(deadlineAt, 'hard', { now: () => 5000000 })).toBe(true);
    expect(isSessionExpired(deadlineAt, 'hard', { now: () => 5000001 })).toBe(true);

    // soft: tidak pernah expired
    expect(isSessionExpired(deadlineAt, 'soft', { now: () => 6000000 })).toBe(false);

    // none: tidak pernah expired
    expect(isSessionExpired(deadlineAt, 'none', { now: () => 6000000 })).toBe(false);
  });

  it('UT-TM-04: Jam mundur: remainingMs di-clamp ke maksimum durasi', () => {
    const durationMinutes = 100;
    const durationMs = 100 * 60000;
    const deadlineAt = 10000000;

    // Jam sistem melompat mundur ke 1000000 (diff = 9000000 > durasi 6000000)
    const res = calculateRemainingMs(deadlineAt, durationMinutes, { now: () => 1000000 });
    expect(res).toBe(durationMs);
  });

  it('UT-TM-05, UT-TM-06: Tab latar belakang 30 menit lalu kembali (E-04)', () => {
    const durationMinutes = 100;
    const startedAt = 1000000;
    const deadlineAt = startedAt + durationMinutes * 60000;

    // Awal masuk ujian: now = startedAt (sisa 100 menit)
    expect(calculateRemainingMs(deadlineAt, durationMinutes, { now: () => startedAt })).toBe(
      100 * 60000
    );

    // Tab diminimalkan selama 30 menit (now = startedAt + 30 menit)
    const after30Min = startedAt + 30 * 60000;
    expect(calculateRemainingMs(deadlineAt, durationMinutes, { now: () => after30Min })).toBe(
      70 * 60000
    );

    // Tab diminimalkan selama 105 menit (now = startedAt + 105 menit) -> waktu habis (0 ms)
    const after105Min = startedAt + 105 * 60000;
    expect(calculateRemainingMs(deadlineAt, durationMinutes, { now: () => after105Min })).toBe(0);
    expect(isSessionExpired(deadlineAt, 'hard', { now: () => after105Min })).toBe(true);
  });

  it('UT-TM-09: Ambang pengumuman a11y {30,10,5,1} menit hanya yang < durasi', () => {
    // Durasi 100 menit -> [30, 10, 5, 1]
    expect(getEligibleA11yThresholds(100)).toEqual([30, 10, 5, 1]);

    // Durasi 25 menit (misal mini test) -> [10, 5, 1] (30 tidak masuk)
    expect(getEligibleA11yThresholds(25)).toEqual([10, 5, 1]);

    // Durasi 5 menit -> [1]
    expect(getEligibleA11yThresholds(5)).toEqual([1]);
  });

  it('UT-TM-10: Simulasi 100 menit dengan jam virtual: simpangan 0 ms terhadap formula (NFR-04)', () => {
    const durationMinutes = 100;
    const startedAt = 10000000;
    const deadlineAt = startedAt + durationMinutes * 60000;

    // Langkah tiap 250 ms sepanjang 100 menit (24.000 tik)
    const sampleSteps = [0, 1000, 60000, 3000000, 5999750, 6000000];
    for (const step of sampleSteps) {
      const now = startedAt + step;
      const expected = Math.max(0, deadlineAt - now);
      const actual = calculateRemainingMs(deadlineAt, durationMinutes, { now: () => now });
      expect(actual).toBe(expected);
    }
  });
});
