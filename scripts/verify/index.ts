import fs from 'node:fs';
import path from 'node:path';
import { NUMERIC_SOLVERS } from './solvers';
import type { QuestionSource } from '../../src/schema/content';

export interface VerificationLogEntry {
  question_id: string;
  topic_id: string;
  method: string;
  solver_id?: string;
  status: 'passed' | 'failed';
  error?: string;
}

export function verifyContent(): { total: number; passed: number; failed: number } {
  console.log('[content:verify] Memulai verifikasi kunci & independensi...');
  const questionsDir = path.resolve(process.cwd(), 'content', 'questions');
  const qaDir = path.resolve(process.cwd(), 'content', 'qa');
  fs.mkdirSync(qaDir, { recursive: true });

  const logEntries: VerificationLogEntry[] = [];
  let totalChecked = 0;
  let passedCount = 0;
  let failedCount = 0;

  if (fs.existsSync(questionsDir)) {
    const files = fs.readdirSync(questionsDir).filter((f) => f.endsWith('.json'));

    for (const file of files) {
      const qPath = path.join(questionsDir, file);
      const questions: QuestionSource[] = JSON.parse(fs.readFileSync(qPath, 'utf-8'));

      for (const q of questions) {
        if (q.verification && q.verification.method === 'script') {
          totalChecked++;
          const solverId = q.verification.solver_id;

          if (!solverId || !NUMERIC_SOLVERS[solverId]) {
            failedCount++;
            logEntries.push({
              question_id: q.question_id,
              topic_id: q.topic_id,
              method: 'script',
              solver_id: solverId ?? undefined,
              status: 'failed',
              error: `solver_id '${solverId}' tidak terdaftar di katalog solvers`,
            });
            continue;
          }

          try {
            const solver = NUMERIC_SOLVERS[solverId];
            const computedAnswer = solver(q.verification.params ?? {});
            const correctOpt = q.options.find((o) => o.option_id === q.answer_key);

            if (!correctOpt) {
              throw new Error(`answer_key '${q.answer_key}' tidak ditemukan di options`);
            }

            // Periksa konsistensi nilai numerik bila ada
            if (correctOpt.value !== undefined) {
              const expectedVal = Number(correctOpt.value);
              const actualVal = Number(computedAnswer);

              // Toleransi desimal ringan
              if (Math.abs(expectedVal - actualVal) > 0.001) {
                throw new Error(
                  `Hasil solver (${actualVal}) tidak cocok dengan opsi kunci '${q.answer_key}' (${expectedVal})`
                );
              }
            }

            passedCount++;
            logEntries.push({
              question_id: q.question_id,
              topic_id: q.topic_id,
              method: 'script',
              solver_id: solverId ?? undefined,
              status: 'passed',
            });
          } catch (err: unknown) {
            failedCount++;
            logEntries.push({
              question_id: q.question_id,
              topic_id: q.topic_id,
              method: 'script',
              solver_id: solverId ?? undefined,
              status: 'failed',
              error: (err as Error).message,
            });
          }
        }
      }
    }
  }

  const logPath = path.join(qaDir, 'verification-log.json');
  fs.writeFileSync(logPath, JSON.stringify(logEntries, null, 2), 'utf-8');

  console.log(
    `[content:verify] Selesai. ${totalChecked} soal diverifikasi (${passedCount} lolos, ${failedCount} gagal).`
  );

  if (failedCount > 0) {
    throw new Error(
      `[content:verify] ${failedCount} soal gagal diverifikasi skrip! Lihat ${logPath}`
    );
  }

  return { total: totalChecked, passed: passedCount, failed: failedCount };
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('index.ts')) {
  verifyContent();
}
