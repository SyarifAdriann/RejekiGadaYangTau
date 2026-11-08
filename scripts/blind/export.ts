import fs from 'node:fs';
import path from 'node:path';
import type { QuestionSource } from '../../src/schema/content';

export interface BlindExportItem {
  question_id: string;
  topic_id: string;
  subtest: string | null;
  scoring_model: string;
  stem: string;
  options: {
    option_id: string;
    text: string;
    figure?: unknown;
  }[];
  stem_figure?: unknown;
}

export function exportBlindQuestions(topicId?: string): string {
  const questionsDir = path.resolve(process.cwd(), 'content', 'questions');
  const blindDir = path.resolve(process.cwd(), 'content', 'qa', 'blind');
  fs.mkdirSync(blindDir, { recursive: true });

  const files = fs.readdirSync(questionsDir).filter((f) => {
    if (!f.endsWith('.json')) return false;
    if (topicId) return f === `${topicId}.json`;
    return true;
  });

  const blindItems: BlindExportItem[] = [];

  for (const file of files) {
    const raw: QuestionSource[] = JSON.parse(
      fs.readFileSync(path.join(questionsDir, file), 'utf-8')
    );
    for (const q of raw) {
      blindItems.push({
        question_id: q.question_id,
        topic_id: q.topic_id,
        subtest: q.subtest,
        scoring_model: q.scoring_model,
        stem: q.stem,
        options: q.options.map((o) => ({
          option_id: o.option_id,
          text: o.text,
          ...(o.figure ? { figure: o.figure } : {}),
        })),
        ...(q.stem_figure ? { stem_figure: q.stem_figure } : {}),
      });
    }
  }

  const exportPath = path.join(blindDir, `blind-${topicId ?? 'all'}.json`);
  fs.writeFileSync(exportPath, JSON.stringify(blindItems, null, 2), 'utf-8');
  console.log(`[blind:export] Berhasil mengekspor ${blindItems.length} butir ke ${exportPath}`);
  return exportPath;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('export.ts')) {
  const argTopic = process.argv[2];
  exportBlindQuestions(argTopic);
}
