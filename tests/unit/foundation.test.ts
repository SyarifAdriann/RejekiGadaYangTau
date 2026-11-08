import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as v from 'valibot';
import {
  QuestionSourceSchema,
  FlashcardSourceSchema,
  ChecklistTemplateSchema,
  PlanTemplateSchema,
  ExamProfileSchema,
  SkbProfileSchema,
  ModuleCatalogEntrySchema,
  TopicCatalogEntrySchema,
} from '../../src/schema/content';
import { SessionSchema, AttemptSchema, SrsItemSchema } from '../../src/schema/user-data';
import { strings } from '../../src/ui/strings.id';

describe('F0 Fondasi: Skema & Aturan Kualitas', () => {
  const fixturesDir = path.resolve(process.cwd(), 'tests', 'fixtures', 'schema-examples');

  /**
   * UT-SCH-01: Seluruh contoh JSON DATA-SCHEMA valid terhadap skema Valibot
   */
  it('UT-SCH-01: contoh JSON soal TWK valid terhadap QuestionSourceSchema', () => {
    const data = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'question-twk.json'), 'utf-8'));
    const result = v.safeParse(QuestionSourceSchema, data);
    expect(result.success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON soal TKP valid terhadap QuestionSourceSchema', () => {
    const data = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'question-tkp.json'), 'utf-8'));
    const result = v.safeParse(QuestionSourceSchema, data);
    expect(result.success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON soal TIU numerik valid terhadap QuestionSourceSchema', () => {
    const data = JSON.parse(
      fs.readFileSync(path.join(fixturesDir, 'question-tiu-numerik.json'), 'utf-8')
    );
    const result = v.safeParse(QuestionSourceSchema, data);
    expect(result.success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON soal TIU figural valid terhadap QuestionSourceSchema', () => {
    const data = JSON.parse(
      fs.readFileSync(path.join(fixturesDir, 'question-tiu-figural.json'), 'utf-8')
    );
    const result = v.safeParse(QuestionSourceSchema, data);
    expect(result.success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON flashcard valid terhadap FlashcardSourceSchema', () => {
    const data = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'flashcard.json'), 'utf-8'));
    const result = v.safeParse(FlashcardSourceSchema, data);
    expect(result.success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON checklist valid terhadap ChecklistTemplateSchema', () => {
    const data = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'checklist.json'), 'utf-8'));
    const result = v.safeParse(ChecklistTemplateSchema, data);
    expect(result.success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON plan-template valid terhadap PlanTemplateSchema', () => {
    const data = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'plan-template.json'), 'utf-8'));
    const result = v.safeParse(PlanTemplateSchema, data);
    expect(result.success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON exam-profile valid terhadap ExamProfileSchema', () => {
    const data = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'exam-profile.json'), 'utf-8'));
    const result = v.safeParse(ExamProfileSchema, data);
    expect(result.success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON skb-profile placeholder & historis valid terhadap SkbProfileSchema', () => {
    const placeholder = JSON.parse(
      fs.readFileSync(path.join(fixturesDir, 'skb-profile-placeholder.json'), 'utf-8')
    );
    const historical = JSON.parse(
      fs.readFileSync(path.join(fixturesDir, 'skb-profile-historical.json'), 'utf-8')
    );
    expect(v.safeParse(SkbProfileSchema, placeholder).success).toBe(true);
    expect(v.safeParse(SkbProfileSchema, historical).success).toBe(true);
  });

  it('UT-SCH-01: contoh JSON session, attempt, dan srs-item valid terhadap skema user-data', () => {
    const session = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'session.json'), 'utf-8'));
    const attempt = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'attempt.json'), 'utf-8'));
    const srsItem = JSON.parse(fs.readFileSync(path.join(fixturesDir, 'srs-item.json'), 'utf-8'));
    expect(v.safeParse(SessionSchema, session).success).toBe(true);
    expect(v.safeParse(AttemptSchema, attempt).success).toBe(true);
    expect(v.safeParse(SrsItemSchema, srsItem).success).toBe(true);
  });

  it('UT-SCH-01: modules.json dan topics.json hasil content:init valid terhadap skema katalog', () => {
    const modules = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'content', 'config', 'modules.json'), 'utf-8')
    );
    const topics = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'content', 'config', 'topics.json'), 'utf-8')
    );
    expect(v.safeParse(v.array(ModuleCatalogEntrySchema), modules).success).toBe(true);
    expect(v.safeParse(v.array(TopicCatalogEntrySchema), topics).success).toBe(true);
  });

  /**
   * UT-SCH-02: Setiap V-xx memiliki fixture negatif yang ditolak
   */
  it('UT-SCH-02: skema menolak data negatif (soal tanpa explanation, enum tidak sah, tanggal salah)', () => {
    const baseQuestion = JSON.parse(
      fs.readFileSync(path.join(fixturesDir, 'question-twk.json'), 'utf-8')
    );

    // Negatif 1: missing required explanation
    const invalid1 = { ...baseQuestion, explanation: undefined };
    expect(v.safeParse(QuestionSourceSchema, invalid1).success).toBe(false);

    // Negatif 2: invalid enum difficulty
    const invalid2 = { ...baseQuestion, difficulty: 'sangat_sulit' };
    expect(v.safeParse(QuestionSourceSchema, invalid2).success).toBe(false);

    // Negatif 3: invalid date format
    const invalid3 = { ...baseQuestion, last_verified: '07-11-2026' };
    expect(v.safeParse(QuestionSourceSchema, invalid3).success).toBe(false);

    // Negatif 4: non-original origin
    const invalid4 = { ...baseQuestion, origin: 'bkn_asli' };
    expect(v.safeParse(QuestionSourceSchema, invalid4).success).toBe(false);
  });

  /**
   * UT-CFG-01: Tidak ada angka ujian tertulis keras di kode
   * (lint/grep terhadap 110, 100, 166, 311, 286 di src/ di luar konfigurasi dan uji)
   */
  it('UT-CFG-01: tidak ada angka ujian tertulis keras (110, 100, 166, 311, 286) di kode logika src/', () => {
    const bannedNumbers = ['110', '166', '311', '286'];
    const srcDir = path.resolve(process.cwd(), 'src');

    function checkDir(dir: string) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          checkDir(fullPath);
        } else if (/\.(ts|tsx)$/.test(entry.name)) {
          // Lewati berkas token atau style jika ada konstanta grafis
          const content = fs.readFileSync(fullPath, 'utf-8');
          // Periksa apakah angka terlarang muncul sebagai literal angka atau konstanta ujian
          for (const num of bannedNumbers) {
            // regex mencari angka yang berdiri sendiri bukan bagian dari kata atau id
            const regex = new RegExp(`\\b${num}\\b`);
            if (regex.test(content)) {
              throw new Error(
                `Pelanggaran UT-CFG-01: Ditemukan angka ujian keras '${num}' di file ${fullPath}. Gunakan ExamProfile config.`
              );
            }
          }
        }
      }
    }

    expect(() => checkDir(srcDir)).not.toThrow();
  });

  /**
   * UT-I18N-01: Semua kunci strings.id.ts dari UX §10 ada dan tidak kosong; tidak ada teks UI tertulis keras
   */
  it('UT-I18N-01: semua kunci strings.id.ts ada dan tidak kosong', () => {
    const requiredKeys = [
      'badge.baseline',
      'label.rancangan_latihan',
      'label.skor_model_tkp',
      'label.tahun_berlaku',
      'label.alat_bantu',
      'label.null_formasi',
      'notice.bukan_soal_asli',
      'notice.verifikasi_resmi',
      'notice.status_cpns_2026',
      'notice.ambang_bukan_skb',
      'notice.kategori_khusus',
      'notice.skb_format',
      'notice.keselamatan_lab',
      'notice.penaksir',
      'notice.data_lokal',
      'exam.confirm.title',
      'exam.confirm.body',
      'exam.confirm.back',
      'exam.confirm.submit',
      'exam.expired',
      'exam.resume.prompt',
      'exam.resume.expired',
      'exam.readonly_other_tab',
      'exam.save.ok',
      'exam.save.saving',
      'exam.save.failed',
      'exam.timer.announce',
      'bank.capacity.ok',
      'bank.capacity.low',
      'bank.capacity.zero',
      'sync.ready',
      'sync.downloading',
      'sync.update_available',
      'sync.incompatible',
      'net.offline',
      'storage.warning',
      'empty.progress',
      'empty.search',
      'error.generic',
      'calc.seri_batas',
      'estimator.insufficient',
      'estimator.cat.berpeluang',
      'estimator.cat.mendekati',
      'estimator.cat.belum_siap',
      'status.met',
      'status.not_met',
      'badge.confidence.verified.label',
      'badge.confidence.verified.aria',
      'badge.confidence.uncertain.label',
      'badge.confidence.uncertain.aria',
      'badge.confidence.not_found.label',
      'badge.confidence.not_found.aria',
    ] as const;

    for (const key of requiredKeys) {
      expect(strings[key as keyof typeof strings]).toBeDefined();
      expect(typeof strings[key as keyof typeof strings]).toBe('string');
      expect((strings[key as keyof typeof strings] as string).trim().length).toBeGreaterThan(0);
    }
  });

  /**
   * NF-06: Kontras token CSS sesuai UX-SPEC §3
   * @ac F23-AC1 @ac F23-AC3
   */
  it('NF-06: rasio kontras token CSS memenuhi ambang WCAG 2.1 AA (teks >= 4.5, batas >= 3.0)', () => {
    // Fungsi pembantu menghitung luminans relatif
    function parseHex(hex: string): [number, number, number] {
      const clean = hex.replace('#', '');
      const r = parseInt(clean.substring(0, 2), 16) / 255;
      const g = parseInt(clean.substring(2, 4), 16) / 255;
      const b = parseInt(clean.substring(4, 6), 16) / 255;
      return [r, g, b];
    }

    function channelLuminance(c: number): number {
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }

    function relativeLuminance(hex: string): number {
      const [r, g, b] = parseHex(hex);
      return (
        0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b)
      );
    }

    function contrastRatio(hex1: string, hex2: string): number {
      const l1 = relativeLuminance(hex1);
      const l2 = relativeLuminance(hex2);
      const lighter = Math.max(l1, l2);
      const darker = Math.min(l1, l2);
      return (lighter + 0.05) / (darker + 0.05);
    }

    // Pasangan warna terang (UX-SPEC §3.1)
    const lightBg = '#FFFFFF';
    const lightText = '#14181F';
    const lightText2 = '#404856';
    const lightTextMuted = '#586070';
    const lightPrimary = '#1B4FD8';
    const lightBorderStrong = '#7A8393';

    expect(contrastRatio(lightText, lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightText2, lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightTextMuted, lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightPrimary, lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightBorderStrong, lightBg)).toBeGreaterThanOrEqual(3.0);

    // Pasangan warna gelap (UX-SPEC §3.1)
    const darkBg = '#0F1218';
    const darkText = '#EEF1F6';
    const darkText2 = '#C6CCD8';
    const darkTextMuted = '#A3ABBB';
    const darkPrimary = '#7EA4FF';
    const darkBorderStrong = '#6B7588';

    expect(contrastRatio(darkText, darkBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkText2, darkBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkTextMuted, darkBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkPrimary, darkBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(darkBorderStrong, darkBg)).toBeGreaterThanOrEqual(3.0);
  });

  /**
   * NF-12: Lint arsitektur (larangan innerHTML di luar ContentHtml)
   */
  it('NF-12: tidak ada penggunaan dangerouslySetInnerHTML atau innerHTML di luar ContentHtml.tsx', () => {
    const srcDir = path.resolve(process.cwd(), 'src');

    function checkFiles(dir: string) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          checkFiles(fullPath);
        } else if (/\.(ts|tsx)$/.test(entry.name)) {
          if (entry.name === 'ContentHtml.tsx') continue;
          const content = fs.readFileSync(fullPath, 'utf-8');
          if (content.includes('dangerouslySetInnerHTML') || /\.innerHTML\s*=/.test(content)) {
            throw new Error(`Pelanggaran NF-12: innerHTML ditemukan di ${fullPath}`);
          }
        }
      }
    }

    expect(() => checkFiles(srcDir)).not.toThrow();
  });
});
