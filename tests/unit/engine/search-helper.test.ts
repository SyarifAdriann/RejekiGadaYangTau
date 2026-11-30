import { describe, it, expect } from 'vitest';
import {
  normalizeSearchQuery,
  highlightSnippet,
  groupSearchResultsByModule,
  SearchHitItem,
} from '../../../src/engine/search-helper';

describe('UT-SRCH-01 & UT-SRCH-02: Search Helper & Normalisasi', () => {
  // @ac F16-AC2
  describe('UT-SRCH-01: Normalisasi kueri pencarian (F16-AC2)', () => {
    it('mengubah huruf besar menjadi huruf kecil dan membuang diakritik', () => {
      expect(normalizeSearchQuery('Pancasila')).toBe('pancasila');
      expect(normalizeSearchQuery('Kèbijakan Pûblik')).toBe('kebijakan publik');
    });

    it('membersihkan simbol karakter aneh dan spasi berlebih', () => {
      expect(normalizeSearchQuery('  algoritma &   pemrograman!  ')).toBe('algoritma pemrograman');
    });

    it('menghasilkan snippet dengan highlight yang relevan', () => {
      const text =
        'Sistem Pemerintahan Berbasis Elektronik atau SPBE bertujuan mewujudkan tata kelola pemerintahan yang bersih.';
      const snippet = highlightSnippet(text, 'SPBE tata kelola', 50);
      expect(snippet.toLowerCase()).toContain('spbe');
    });
  });

  // @ac F16-AC1
  describe('UT-SRCH-02: Pengelompokan hasil per modul (F16-AC1)', () => {
    it('mengelompokkan daftar hit berdasarkan module_id dengan judul modul yang sesuai', () => {
      const items: SearchHitItem[] = [
        { id: '1', title: 'Soal 1', module_id: 'mod-twk', scope: 'skd' },
        { id: '2', title: 'Topik 2', module_id: 'mod-twk', scope: 'skd' },
        { id: '3', title: 'Lab 1', module_id: 'mod-skb', scope: 'skb_it' },
      ];

      const moduleTitles = {
        'mod-twk': 'Tes Wawasan Kebangsaan',
        'mod-skb': 'Kompetensi Bidang IT',
      };

      const grouped = groupSearchResultsByModule(items, moduleTitles);
      expect(grouped).toHaveLength(2);
      expect(grouped[0].module_id).toBe('mod-twk');
      expect(grouped[0].module_title).toBe('Tes Wawasan Kebangsaan');
      expect(grouped[0].items).toHaveLength(2);

      expect(grouped[1].module_id).toBe('mod-skb');
      expect(grouped[1].module_title).toBe('Kompetensi Bidang IT');
      expect(grouped[1].items).toHaveLength(1);
    });
  });
});
