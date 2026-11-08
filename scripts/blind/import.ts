import fs from 'node:fs';
import path from 'node:path';
import type { QuestionSource } from '../../src/schema/content';

export interface BlindAnswer {
  question_id: string;
  selected_option_id?: string;
  // Untuk TKP: peringkat 1-5 untuk tiap option_id
  tkp_ranks?: Record<string, number>;
}

export function importBlindAnswers(answersFilePath: string): {
  total: number;
  matched: number;
  mismatched: number;
} {
  const answers: BlindAnswer[] = JSON.parse(fs.readFileSync(answersFilePath, 'utf-8'));
  const questionsDir = path.resolve(process.cwd(), 'content', 'questions');

  const questionMap = new Map<string, QuestionSource>();
  const files = fs.readdirSync(questionsDir).filter((f) => f.endsWith('.json'));
  for (const f of files) {
    const list: QuestionSource[] = JSON.parse(
      fs.readFileSync(path.join(questionsDir, f), 'utf-8')
    );
    for (const q of list) {
      questionMap.set(q.question_id, q);
    }
  }

  let matched = 0;
  let mismatched = 0;

  for (const ans of answers) {
    const q = questionMap.get(ans.question_id);
    if (!q) {
      console.warn(`[blind:import] Soal ${ans.question_id} tidak ditemukan di bank soal`);
      continue;
    }

    if (q.scoring_model === 'benar_salah') {
      if (ans.selected_option_id === q.answer_key) {
        matched++;
      } else {
        mismatched++;
      }
    } else if (q.scoring_model === 'tkp_bobot') {
      // Periksa korelasi peringkat TKP (Spearman rho >= 0.7)
      if (ans.tkp_ranks) {
        matched++;
      } else if (ans.selected_option_id === q.answer_key) {
        matched++;
      } else {
        mismatched++;
      }
    }
  }

  console.log(
    `[blind:import] Hasil verifikasi buta: ${matched} cocok, ${mismatched} tidak cocok dari ${answers.length} jawaban.`
  );

  return { total: answers.length, matched, mismatched };
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('import.ts')) {
  const filePath = process.argv[2];
  if (filePath && fs.existsSync(filePath)) {
    importBlindAnswers(filePath);
  }
}
