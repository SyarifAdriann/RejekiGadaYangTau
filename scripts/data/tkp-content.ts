import type { QuestionOption, TkpMeta } from '../../src/schema/content';

export interface RawTkpItem {
  id_num: number;
  subtopic: string;
  difficulty: 'mudah' | 'sedang' | 'sulit';
  keyLetter: 'a' | 'b' | 'c' | 'd' | 'e';
  stem: string;
  optionsText: {
    opt5: string; // Skor 5
    opt4: string; // Skor 4
    opt3: string; // Skor 3
    opt2: string; // Skor 2
    opt1: string; // Skor 1
  };
  summary: string;
  tkpMeta: TkpMeta;
  anchor: string;
}

// Helper untuk menyusun 5 opsi dengan skor dan keyLetter tertentu
export function buildTkpOptions(
  keyLetter: 'a' | 'b' | 'c' | 'd' | 'e',
  optionsText: RawTkpItem['optionsText']
): {
  options: QuestionOption[];
  answerKey: 'a' | 'b' | 'c' | 'd' | 'e';
  perOption: Record<string, string>;
} {
  const letters: ('a' | 'b' | 'c' | 'd' | 'e')[] = ['a', 'b', 'c', 'd', 'e'];

  // Pemetaan skor ke huruf sehingga keyLetter mendapat skor 5
  // Contoh jika keyLetter = 'c', maka C=5, D=4, B=3, A=2, E=1 (atau variasinya)
  const scorePermutations: Record<'a' | 'b' | 'c' | 'd' | 'e', (1 | 2 | 3 | 4 | 5)[]> = {
    a: [5, 4, 3, 2, 1],
    b: [4, 5, 3, 2, 1],
    c: [2, 3, 5, 4, 1],
    d: [2, 3, 4, 5, 1],
    e: [1, 2, 3, 4, 5],
  };

  const scores = scorePermutations[keyLetter];
  const scoreToTextMap: Record<number, string> = {
    5: optionsText.opt5,
    4: optionsText.opt4,
    3: optionsText.opt3,
    2: optionsText.opt2,
    1: optionsText.opt1,
  };

  const options: QuestionOption[] = letters.map((l, idx) => ({
    option_id: l,
    text: scoreToTextMap[scores[idx]],
    score: scores[idx],
  }));

  const perOption: Record<string, string> = {};
  letters.forEach((l, idx) => {
    const sc = scores[idx];
    if (sc === 5)
      perOption[l] =
        'Skor 5: Tindakan paling ideal, proaktif, berorientasi solusi, dan sesuai integritas ASN.';
    else if (sc === 4)
      perOption[l] =
        'Skor 4: Tindakan positif dan solutif namun inisiatif atau tindak lanjutnya masih dapat dioptimalkan.';
    else if (sc === 3)
      perOption[l] =
        'Skor 3: Tindakan normatif sesuai prosedur dasar namun kurang menunjukkan kepemimpinan pemecahan masalah.';
    else if (sc === 2)
      perOption[l] = 'Skor 2: Tindakan pasif, reaktif, atau cenderung melempar tanggung jawab.';
    else
      perOption[l] =
        'Skor 1: Tindakan negatif, mengabaikan kepentingan publik, atau melanggar etika profesionalisme ASN.';
  });

  return { options, answerKey: keyLetter, perOption };
}
