/**
 * Engine pencocokan program studi dan kalkulasi worksheet formasi CPNS (F-08, UT-FM-01, UT-FM-02).
 */

export type MatchStatus = 'cocok_persis' | 'perlu_cek_manual' | 'tidak_ditemukan';

export interface ProgramStudyMatchResult {
  status: MatchStatus;
  matchedWith?: string;
  message: string;
}

/**
 * Normalisasi teks: huruf kecil, hapus diakritik/tanda baca berlebih, hilangkan spasi ganda.
 */
export function normalizeProgramStudy(input: string): string {
  if (!input) return '';
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // hapus diakritik
    .toLowerCase()
    .replace(/[/\-_,.]+/g, ' ') // ganti tanda baca dengan spasi
    .replace(/\bs[\s-]?1\b/g, 's1') // satukan s-1 / s 1 jadi s1
    .replace(/\bd[\s-]?4\b/g, 'd4') // satukan d-4 jadi d4
    .replace(/\bd[\s-]?3\b/g, 'd3') // satukan d-3 jadi d3
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Mencocokkan prodi ijazah pengguna terhadap daftar accepted_program_studies formasi.
 * Mengembalikan:
 * - 'cocok_persis': jika nama persis cocok setelah normalisasi.
 * - 'perlu_cek_manual': jika ada kemiripan token/kata kunci atau akronim.
 * - 'tidak_ditemukan': jika tidak ada kesamaan signifikan.
 */
export function matchProgramStudy(input: string, acceptedList: string[]): ProgramStudyMatchResult {
  const DISCLAIMER =
    'Selalu verifikasi kualifikasi pendidikan pada pengumuman resmi instansi bersangkutan.';

  if (!input || !acceptedList || acceptedList.length === 0) {
    return {
      status: 'tidak_ditemukan',
      message: `Prodi tidak ditemukan dalam daftar kualifikasi. ${DISCLAIMER}`,
    };
  }

  const normalizedInput = normalizeProgramStudy(input);
  if (!normalizedInput) {
    return {
      status: 'tidak_ditemukan',
      message: `Prodi tidak ditemukan dalam daftar kualifikasi. ${DISCLAIMER}`,
    };
  }

  // 1. Cek cocok persis
  for (const accepted of acceptedList) {
    const normAccepted = normalizeProgramStudy(accepted);
    if (normAccepted === normalizedInput) {
      return {
        status: 'cocok_persis',
        matchedWith: accepted,
        message: `Kualifikasi prodi cocok persis dengan "${accepted}". ${DISCLAIMER}`,
      };
    }
  }

  // 2. Cek cocok persis tanpa prefix jenjang (misal input: 'Teknik Informatika', accepted: 'S1 Teknik Informatika')
  const stripDegree = (s: string) => s.replace(/\b(s1|d4|d3|sarjana|diploma)\b/g, '').trim();
  const inputNoDegree = stripDegree(normalizedInput);

  for (const accepted of acceptedList) {
    const acceptedNoDegree = stripDegree(normalizeProgramStudy(accepted));
    if (inputNoDegree && acceptedNoDegree && inputNoDegree === acceptedNoDegree) {
      return {
        status: 'cocok_persis',
        matchedWith: accepted,
        message: `Kualifikasi prodi cocok persis (bidang studi) dengan "${accepted}". ${DISCLAIMER}`,
      };
    }
  }

  // 3. Cek perlu cek manual (token overlap / kemiripan sebagian)
  const GENERIC_PREFIXES = new Set([
    'ilmu',
    'teknik',
    'rekayasa',
    'sains',
    'manajemen',
    'pendidikan',
    'ahli',
    'terapan',
  ]);
  const inputTokens = inputNoDegree.split(/\s+/).filter((t) => t.length > 2);
  let bestManualMatch: string | undefined;

  for (const accepted of acceptedList) {
    const acceptedNorm = normalizeProgramStudy(accepted);
    // Cek apakah accepted memuat input atau input memuat accepted
    if (acceptedNorm.includes(inputNoDegree) || normalizedInput.includes(acceptedNorm)) {
      bestManualMatch = accepted;
      break;
    }

    // Cek token overlap & stem/prefix overlap (panjang >= 5 karakter, mis. 'komput' untuk komputasi/komputer)
    const acceptedTokens = stripDegree(acceptedNorm)
      .split(/\s+/)
      .filter((t) => t.length > 2);
    const acceptedSet = new Set(acceptedTokens);

    // Cek kata identik
    let commonCount = 0;
    let hasSubstantive = false;

    for (const inTok of inputTokens) {
      if (acceptedSet.has(inTok)) {
        commonCount++;
        if (!GENERIC_PREFIXES.has(inTok)) {
          hasSubstantive = true;
        }
      } else {
        // Cek stem prefix >= 5 karakter (misal komput -> komputasi & komputer)
        for (const accTok of acceptedTokens) {
          if (inTok.length >= 5 && accTok.length >= 5) {
            const prefixLen = Math.min(inTok.length, accTok.length);
            const prefix = inTok.slice(0, Math.min(prefixLen, 6));
            if (accTok.startsWith(prefix) && !GENERIC_PREFIXES.has(prefix)) {
              commonCount++;
              hasSubstantive = true;
              break;
            }
          }
        }
      }
    }

    if (hasSubstantive && commonCount >= 1) {
      bestManualMatch = accepted;
      break;
    }
  }

  if (bestManualMatch) {
    return {
      status: 'perlu_cek_manual',
      matchedWith: bestManualMatch,
      message: `Ditemukan kemiripan dengan "${bestManualMatch}", perlu cek manual apakah serumpun. ${DISCLAIMER}`,
    };
  }

  return {
    status: 'tidak_ditemukan',
    message: `Prodi tidak ditemukan dalam daftar kualifikasi formasi ini. ${DISCLAIMER}`,
  };
}

/**
 * Kriteria worksheet perbandingan formasi (Bab 1 §1.3.15).
 */
export interface WorksheetCriteria {
  id: string;
  label: string;
  weight: number; // 0..100 (total bobot biasanya 100)
}

export const DEFAULT_WORKSHEET_CRITERIA: WorksheetCriteria[] = [
  { id: 'kesesuaian_prodi', label: 'Kesesuaian Prodi & Minat', weight: 25 },
  { id: 'lokasi_penempatan', label: 'Lokasi & Biaya Hidup', weight: 20 },
  { id: 'jumlah_formasi', label: 'Jumlah Formasi / Peluang', weight: 20 },
  { id: 'jenjang_karir', label: 'Jenjang Karir & Remunerasi', weight: 15 },
  { id: 'beban_skb', label: 'Kesiapan Hadapi SKB Instansi', weight: 20 },
];

/**
 * Menghitung skor tertimbang worksheet formasi (UT-FM-02).
 * Skor per kriteria rentang 0..100.
 * Skor akhir adalah weighted average 0..100 dibulatkan 2 desimal.
 */
export function calculateWorksheetScore(
  scores: Record<string, number>,
  criteria: WorksheetCriteria[] = DEFAULT_WORKSHEET_CRITERIA
): number {
  let totalWeight = 0;
  let weightedSum = 0;

  for (const crit of criteria) {
    const w = crit.weight;
    const s = scores[crit.id] ?? 0;
    // Pastikan s dalam 0..100
    const clampedS = Math.max(0, Math.min(100, s));
    totalWeight += w;
    weightedSum += clampedS * w;
  }

  if (totalWeight <= 0) return 0;
  return Math.round((weightedSum / totalWeight) * 100) / 100;
}
