import { describe, it, expect } from 'vitest';
import {
  calcSkd,
  skbQuota,
  rankSkbParticipants,
  calcFinal,
  compareTieBreak,
  CalcValidationError,
} from '../../../src/engine/calculators';
import type { ExamProfile } from '../../../src/schema/content';
import baselineProfileRaw from '../../fixtures/schema-examples/exam-profile.json';

const baselineProfile = baselineProfileRaw as unknown as ExamProfile;
const umumRule = baselineProfile.categories.find((c) => c.formation_category === 'umum')!;

describe('F1 Engine: Kalkulator Seleksi (UT-CAL-*)', () => {
  // @ac F07-AC5
  it('UT-CAL-01: K-01 … K-04 (hitungan benar, ambang batas tepat)', () => {
    // K-01: TIU benar 23 -> TIU = 115
    const k01 = calcSkd({ tiu_correct: 23 }, baselineProfile);
    expect(k01.subtests.tiu.score).toBe(115);

    // K-02: TWK 70, TIU 80, TKP 165, umum -> Tidak memenuhi
    const k02 = calcSkd({ twk_score: 70, tiu_score: 80, tkp_score: 165 }, baselineProfile);
    const k02Umum = k02.categories.find((c) => c.formation_category === 'umum')!;
    expect(k02Umum.met).toBe(false);

    // K-03: TWK 80, TIU 90, TKP 160, umum -> Tidak memenuhi (hanya TKP gagal)
    const k03 = calcSkd({ twk_score: 80, tiu_score: 90, tkp_score: 160 }, baselineProfile);
    const k03Umum = k03.categories.find((c) => c.formation_category === 'umum')!;
    expect(k03Umum.met).toBe(false);

    // K-04: TWK 65, TIU 80, TKP 166, umum -> Memenuhi (batas tepat)
    const k04 = calcSkd({ twk_score: 65, tiu_score: 80, tkp_score: 166 }, baselineProfile);
    const k04Umum = k04.categories.find((c) => c.formation_category === 'umum')!;
    expect(k04Umum.met).toBe(true);
  });

  it('UT-CAL-02: K-09 Kuota SKB (4 / 5 / 10 -> 12 / 15 / 30)', () => {
    expect(skbQuota(4, baselineProfile)).toBe(12);
    expect(skbQuota(5, baselineProfile)).toBe(15);
    expect(skbQuota(10, baselineProfile)).toBe(30);
    expect(() => skbQuota(0, baselineProfile)).toThrow(CalcValidationError);
  });

  it('UT-CAL-03: K-10 … K-12 Nilai Akhir Seleksi', () => {
    // K-10: SKD 380, SKB 420, bobot 0.4/0.6 -> 404.00
    const k10 = calcFinal(380, 420, { skd_weight: 0.4, skb_weight: 0.6 });
    expect(k10.final_score).toBe(404.0);

    // K-11: SKD 350, SKB 400, bobot 0.4/0.6 -> 380.00
    const k11 = calcFinal(350, 400, { skd_weight: 0.4, skb_weight: 0.6 });
    expect(k11.final_score).toBe(380.0);

    // K-12: A(SKD 400, SKB 410) dan B(SKD 380, SKB 430)
    const a = calcFinal(400, 410, { skd_weight: 0.4, skb_weight: 0.6 });
    const b = calcFinal(380, 430, { skd_weight: 0.4, skb_weight: 0.6 });
    expect(a.final_score).toBe(406.0);
    expect(b.final_score).toBe(410.0);
    expect(b.final_score).toBeGreaterThan(a.final_score);
  });

  it('UT-CAL-04: K-13 Pembulatan setengah-naik dan aritmetika berskala', () => {
    // K-13: SKD 333.33 dan SKB 77.77, bobot 0.4/0.6 -> Nilai akhir 179.99
    // (133.332 + 46.662 = 179.994 -> dibulatkan 179.99)
    const k13 = calcFinal(333.33, 77.77, { skd_weight: 0.4, skb_weight: 0.6 });
    expect(k13.final_score).toBe(179.99);
  });

  it('UT-CAL-05: K-14 Urutan tie-break SKD (TKP -> TIU -> TWK)', () => {
    // Tiga peserta total sama 400; TKP 170/165/165; TIU 80/85/80
    // Peserta A: TKP 170, TIU 80, TWK 150 -> Rank 1 (karena TKP tertinggi)
    // Peserta B: TKP 165, TIU 85, TWK 150 -> Rank 2 (TKP 165, TIU 85 > 80)
    // Peserta C: TKP 165, TIU 80, TWK 155 -> Rank 3 (TKP 165, TIU 80)
    const participants = [
      { id: 'C', name: 'Peserta C', twk: 155, tiu: 80, tkp: 165 },
      { id: 'A', name: 'Peserta A', twk: 150, tiu: 80, tkp: 170 },
      { id: 'B', name: 'Peserta B', twk: 150, tiu: 85, tkp: 165 },
    ];

    const res = rankSkbParticipants(participants, 2, umumRule, baselineProfile);
    expect(res.ranked[0].id).toBe('A');
    expect(res.ranked[1].id).toBe('B');
    expect(res.ranked[2].id).toBe('C');
  });

  it('UT-CAL-06: K-15 Seri pada batas peringkat ditandai', () => {
    // Kuota 2 (kebutuhan 1 x 2... Atau bila ratio 3, kuota = 3)
    // Dua peserta identik total/TKP/TIU/TWK pada batas peringkat
    const participants = [
      { id: 'P1', name: 'Peserta 1', twk: 100, tiu: 120, tkp: 180 }, // rank 1
      { id: 'P2', name: 'Peserta 2', twk: 90, tiu: 100, tkp: 170 }, // rank 2
      { id: 'P3A', name: 'Peserta 3A', twk: 80, tiu: 90, tkp: 170 }, // rank 3 (batas kuota 3)
      { id: 'P3B', name: 'Peserta 3B', twk: 80, tiu: 90, tkp: 170 }, // rank 4 (identik dengan 3A)
    ];

    const res = rankSkbParticipants(participants, 1, umumRule, baselineProfile);
    expect(res.quota).toBe(3);
    expect(res.has_tie_at_cutoff).toBe(true);
    const tied = res.ranked.filter((p) => p.is_tied_at_cutoff);
    expect(tied.map((p) => p.id)).toContain('P3A');
    expect(tied.map((p) => p.id)).toContain('P3B');
  });

  it('UT-CAL-07: K-16 Komposit SKB', () => {
    // SKD 400; komponen CAT 80, assessment 70, praktik 90 dengan bobot 0.5/0.25/0.25
    // SKB = 80*0.5 + 70*0.25 + 90*0.25 = 40 + 17.5 + 22.5 = 80.00
    // Final = 400*0.4 + 80*0.6 = 160 + 48 = 208.00
    const components = [
      { code: 'cat', score: 80, weight_in_skb: 0.5 },
      { code: 'assessment', score: 70, weight_in_skb: 0.25 },
      { code: 'praktik', score: 90, weight_in_skb: 0.25 },
    ];
    const res = calcFinal(400, components, { skd_weight: 0.4, skb_weight: 0.6 });
    expect(res.skb_score).toBe(80.0);
    expect(res.final_score).toBe(208.0);
  });

  it('UT-CAL-08: Pemeringkatan menyaring peserta yang tidak memenuhi kategori', () => {
    const participants = [
      { id: 'P_Lulus_1', name: 'Lulus 1', twk: 70, tiu: 90, tkp: 170 }, // Lulus
      { id: 'P_Gagal_TKP', name: 'Gagal TKP', twk: 100, tiu: 120, tkp: 150 }, // Total 370 tinggi tapi TKP 150 < 166
    ];
    const res = rankSkbParticipants(participants, 1, umumRule, baselineProfile);
    expect(res.ranked[0].id).toBe('P_Lulus_1');
    expect(res.ranked[0].passes_category).toBe(true);
    expect(res.ranked[0].in_quota).toBe(true);

    expect(res.ranked[1].id).toBe('P_Gagal_TKP');
    expect(res.ranked[1].passes_category).toBe(false);
    expect(res.ranked[1].in_quota).toBe(false);
  });

  it('UT-CAL-09: Validasi masukan: melebihi batas ditolak', () => {
    expect(() => calcSkd({ twk_correct: 31 }, baselineProfile)).toThrow(CalcValidationError);
    expect(() => calcSkd({ tiu_correct: 36 }, baselineProfile)).toThrow(CalcValidationError);
    expect(() => calcSkd({ tkp_score: 226 }, baselineProfile)).toThrow(CalcValidationError);
    expect(() => calcSkd({ twk_score: -1 }, baselineProfile)).toThrow(CalcValidationError);
    expect(() => calcSkd({ twk_score: 999 }, baselineProfile)).toThrow(CalcValidationError);
    expect(() => calcSkd({ tiu_score: 999 }, baselineProfile)).toThrow(CalcValidationError);
  });

  it('UT-CAL-10: Tie-break nilai akhir (SKD -> TKP -> TIU -> TWK -> IPK -> Usia)', () => {
    const c1 = { skd_cumulative: 400, tkp: 180, tiu: 110, twk: 110, ipk: 3.5, usia_hari: 9000 };
    const c2 = { skd_cumulative: 390, tkp: 185, tiu: 115, twk: 90, ipk: 3.8, usia_hari: 9500 };
    // c1 unggul pada SKD kumulatif
    expect(compareTieBreak(c1, c2)).toBeGreaterThan(0);

    // SKD sama, unggul di TKP
    const c3 = { ...c1, skd_cumulative: 400, tkp: 185 };
    expect(compareTieBreak(c3, c1)).toBeGreaterThan(0);

    // SKD, TKP sama, unggul di IPK
    const c4 = { ...c1, ipk: 3.8 };
    expect(compareTieBreak(c4, c1)).toBeGreaterThan(0);

    // Semua sama kecuali usia
    const c5 = { ...c1, usia_hari: 9500 };
    expect(compareTieBreak(c5, c1)).toBeGreaterThan(0);

    // Identik persis -> return 0
    expect(compareTieBreak(c1, { ...c1 })).toBe(0);
  });

  it('UT-CAL-11: Properti: final monoton terhadap SKD dan SKB', () => {
    const base = calcFinal(350, 80).final_score;
    const higherSkd = calcFinal(351, 80).final_score;
    const higherSkb = calcFinal(350, 81).final_score;

    expect(higherSkd).toBeGreaterThanOrEqual(base);
    expect(higherSkb).toBeGreaterThanOrEqual(base);
  });
});
