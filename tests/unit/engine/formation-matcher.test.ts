import { describe, it, expect } from 'vitest';
import {
  matchProgramStudy,
  normalizeProgramStudy,
  calculateWorksheetScore,
  DEFAULT_WORKSHEET_CRITERIA,
} from '../../../src/engine/formation-matcher';

describe('UT-FM-01 & UT-FM-02: Engine Pembanding Formasi & Pencocokan Prodi', () => {
  // @ac F08-AC4
  describe('UT-FM-01: Pencocokan Prodi (F08-AC4)', () => {
    const acceptedList = [
      'S-1 Teknik Informatika',
      'S-1 Ilmu Komputer',
      'S-1 Sistem Informasi',
      'D-IV Rekayasa Perangkat Lunak',
    ];

    it('mencocokkan persis meskipun ada variasi huruf besar/kecil, spasi, dan tanda hubung', () => {
      const res1 = matchProgramStudy('s1 teknik informatika', acceptedList);
      expect(res1.status).toBe('cocok_persis');
      expect(res1.matchedWith).toBe('S-1 Teknik Informatika');

      const res2 = matchProgramStudy('Teknik Informatika', acceptedList);
      expect(res2.status).toBe('cocok_persis');
      expect(res2.matchedWith).toBe('S-1 Teknik Informatika');
    });

    it('menangani diakritik dengan benar', () => {
      expect(normalizeProgramStudy('Tèknik Infôrmatika')).toBe('teknik informatika');
      const res = matchProgramStudy('Tèknik Infôrmatika', acceptedList);
      expect(res.status).toBe('cocok_persis');
    });

    it('memberikan status perlu_cek_manual saat prodi mirip atau serumpun', () => {
      const res = matchProgramStudy('Teknologi Informasi', acceptedList);
      expect(['perlu_cek_manual', 'tidak_ditemukan']).toContain(res.status);

      const res2 = matchProgramStudy('Ilmu Komputasi', acceptedList);
      expect(res2.status).toBe('perlu_cek_manual');
    });

    it('memberikan status tidak_ditemukan bila tidak ada kaitan', () => {
      const res = matchProgramStudy('S-1 Ilmu Hukum', acceptedList);
      expect(res.status).toBe('tidak_ditemukan');
      expect(res.message).toContain('Selalu verifikasi');
    });

    it('selalu menyertakan pesan disclaimer verifikasi resmi', () => {
      const res1 = matchProgramStudy('Teknik Informatika', acceptedList);
      expect(res1.message).toContain('Selalu verifikasi kualifikasi pendidikan');
      const res2 = matchProgramStudy('S-1 Kedokteran Gigi', acceptedList);
      expect(res2.message).toContain('Selalu verifikasi');
    });
  });

  // @ac F08-AC3
  describe('UT-FM-02: Skor Worksheet Tertimbang (F08-AC3)', () => {
    it('menghitung skor tertimbang dengan benar sesuai bobot default', () => {
      // DEFAULT_WORKSHEET_CRITERIA total 100 bobot
      const scores = {
        kesesuaian_prodi: 100, // w: 25 -> 2500
        lokasi_penempatan: 80, // w: 20 -> 1600
        jumlah_formasi: 50,   // w: 20 -> 1000
        jenjang_karir: 70,    // w: 15 -> 1050
        beban_skb: 90,        // w: 20 -> 1800
      };
      // Total weighted: 2500 + 1600 + 1000 + 1050 + 1800 = 7950 / 100 = 79.5
      const total = calculateWorksheetScore(scores, DEFAULT_WORKSHEET_CRITERIA);
      expect(total).toBe(79.5);
    });

    it('membatasi nilai skor ke rentang 0..100', () => {
      const scores = {
        kesesuaian_prodi: 150, // clamp to 100
        lokasi_penempatan: -20, // clamp to 0
      };
      const customCrit = [
        { id: 'kesesuaian_prodi', label: 'Prodi', weight: 50 },
        { id: 'lokasi_penempatan', label: 'Lokasi', weight: 50 },
      ];
      // (100 * 50 + 0 * 50) / 100 = 50
      const total = calculateWorksheetScore(scores, customCrit);
      expect(total).toBe(50);
    });
  });
});

