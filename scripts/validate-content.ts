import fs from 'node:fs';
import path from 'node:path';
import * as v from 'valibot';
import {
  ModuleCatalogEntrySchema,
  TopicCatalogEntrySchema,
  QuestionSourceSchema,
} from '../src/schema/content';

export function validateContent() {
  console.log('[content:validate] Memulai validasi konten...');

  // 1. Validasi config modules.json dan topics.json
  const configDir = path.resolve(process.cwd(), 'content', 'config');
  const modulesPath = path.join(configDir, 'modules.json');
  const topicsPath = path.join(configDir, 'topics.json');

  if (fs.existsSync(modulesPath)) {
    const modules = JSON.parse(fs.readFileSync(modulesPath, 'utf-8'));
    v.parse(v.array(ModuleCatalogEntrySchema), modules);
    console.log(`[content:validate] ✓ modules.json valid (${modules.length} modul)`);
  }

  if (fs.existsSync(topicsPath)) {
    const topics = JSON.parse(fs.readFileSync(topicsPath, 'utf-8'));
    v.parse(v.array(TopicCatalogEntrySchema), topics);
    console.log(`[content:validate] ✓ topics.json valid (${topics.length} topik)`);
  }

  // 2. Validasi questions bila ada
  const questionsDir = path.resolve(process.cwd(), 'content', 'questions');
  if (fs.existsSync(questionsDir)) {
    const files = fs.readdirSync(questionsDir).filter((f) => f.endsWith('.json'));
    let totalQuestions = 0;
    for (const file of files) {
      const qPath = path.join(questionsDir, file);
      const questions = JSON.parse(fs.readFileSync(qPath, 'utf-8'));
      v.parse(v.array(QuestionSourceSchema), questions);
      totalQuestions += questions.length;
    }
    console.log(`[content:validate] ✓ ${totalQuestions} soal terverifikasi skema`);
  }

  console.log('[content:validate] Selesai validasi konten: SEMUA LOLOS.');
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('validate-content.ts')
) {
  validateContent();
}
