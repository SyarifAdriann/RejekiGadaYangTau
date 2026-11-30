/**
 * Helper dan utilitas pencarian offline, normalisasi, dan pengelompokan modul (F-16, UT-SRCH-01, UT-SRCH-02).
 */

export interface SearchHitItem {
  id: string;
  title: string;
  snippet?: string;
  scope: string;
  module_id: string;
  module_title?: string;
  topic_id?: string;
  score?: number;
}

export interface GroupedSearchResult {
  module_id: string;
  module_title: string;
  items: SearchHitItem[];
}

/**
 * Normalisasi kueri pencarian: lowercase, hapus tanda baca berlebih dan diakritik (UT-SRCH-01).
 */
export function normalizeSearchQuery(query: string): string {
  if (!query) return '';
  return query
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Ekstraksi cuplikan teks dengan highlight kecocokan kata kunci.
 */
export function highlightSnippet(text: string, query: string, maxLength = 120): string {
  if (!text || !query) return text ? text.slice(0, maxLength) : '';

  const normalizedText = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const terms = normalizeSearchQuery(query)
    .split(/\s+/)
    .filter((t) => t.length > 1);

  if (terms.length === 0) return text.slice(0, maxLength);

  // Cari posisi term pertama
  let firstPos = -1;
  const lowerText = normalizedText.toLowerCase();
  for (const term of terms) {
    const idx = lowerText.indexOf(term);
    if (idx !== -1 && (firstPos === -1 || idx < firstPos)) {
      firstPos = idx;
    }
  }

  if (firstPos === -1) {
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
  }

  const start = Math.max(0, firstPos - 30);
  const end = Math.min(text.length, start + maxLength);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < text.length ? '...' : '';

  return prefix + text.slice(start, end) + suffix;
}

/**
 * Mengelompokkan hasil pencarian berdasarkan module_id (UT-SRCH-02, F16-AC1).
 */
export function groupSearchResultsByModule(
  items: SearchHitItem[],
  moduleTitles: Record<string, string> = {}
): GroupedSearchResult[] {
  const groupsMap = new Map<string, SearchHitItem[]>();

  for (const item of items) {
    const modId = item.module_id || 'lainnya';
    if (!groupsMap.has(modId)) {
      groupsMap.set(modId, []);
    }
    groupsMap.get(modId)!.push(item);
  }

  const result: GroupedSearchResult[] = [];
  for (const [moduleId, groupItems] of groupsMap.entries()) {
    result.push({
      module_id: moduleId,
      module_title: moduleTitles[moduleId] ?? groupItems[0]?.module_title ?? moduleId,
      items: groupItems,
    });
  }

  return result;
}
