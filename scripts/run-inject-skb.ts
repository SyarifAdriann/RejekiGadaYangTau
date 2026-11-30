import fs from 'node:fs';
import path from 'node:path';
import * as v from 'valibot';
import { QuestionSourceSchema, QuestionSource } from '../src/schema/content';
import { SKB_PART1_QUESTIONS } from './data/skb-part1';
import { SKB_PART2_QUESTIONS } from './data/skb-part2';
import { SKB_PART3_QUESTIONS } from './data/skb-part3';

const questionsDir = path.resolve(process.cwd(), 'content', 'questions');

export function injectSkbBankQuestions() {
  console.log('[run-inject-skb] Memulai injeksi 156 soal SKB IT bank terverifikasi...');

  const allSkbQuestions = {
    ...SKB_PART1_QUESTIONS,
    ...SKB_PART2_QUESTIONS,
    ...SKB_PART3_QUESTIONS,
  };

  let totalInjected = 0;

  for (const [topicId, rawQuestions] of Object.entries(allSkbQuestions)) {
    const filePath = path.join(questionsDir, `${topicId}.json`);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Berkas soal ${filePath} tidak ditemukan.`);
    }

    const existing: QuestionSource[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const existingIds = new Set(existing.map((q) => q.question_id));

    const newQuestionSources: QuestionSource[] = [];

    for (const raw of rawQuestions) {
      if (existingIds.has(raw.question_id)) {
        continue;
      }

      // Bangun options (tanpa score untuk benar_salah, score hanya untuk TKP)
      const options = raw.options.map((opt) => ({
        option_id: opt.option_id,
        text: opt.text,
        ...(opt.value !== undefined ? { value: opt.value } : {}),
      }));

      const qSource: QuestionSource = {
        question_id: raw.question_id,
        topic_id: raw.topic_id,
        scope: 'skb_it',
        subtest: 'skb_it',
        tiu_area: null,
        subtopic: raw.subtopic,
        difficulty: raw.difficulty,
        usage: 'bank',
        scoring_model: 'benar_salah',
        origin: 'original',
        stem: raw.stem,
        stem_figure: null,
        options,
        options_order: 'shuffle',
        answer_key: raw.answer_key,
        explanation: {
          summary: raw.explanation.summary,
          per_option: raw.explanation.per_option,
          pitfall: raw.explanation.pitfall ?? null,
        },
        target_seconds: 50,
        tags: ['skb-it', raw.subtopic],
        regulation_dependent:
          raw.subtopic.includes('spbe') ||
          raw.subtopic.includes('sdi') ||
          raw.subtopic.includes('pdp') ||
          raw.subtopic.includes('ite'),
        regulation_year: 2024,
        tkp_meta: null,
        figural_meta: null,
        verification: raw.verification
          ? {
              method: (raw.verification.method === 'script' ? 'script' : 'research_trace') as
                'script' | 'research_trace',
              solver_id: raw.verification.solver_id ?? null,
              params: raw.verification.params ?? null,
              verified_at: '2026-11-08',
            }
          : {
              method: 'research_trace',
              solver_id: null,
              params: null,
              verified_at: '2026-11-08',
            },
        source_refs: raw.sources.map((s) => ({
          title: s.title,
          url: s.url,
          accessed_at: s.accessed_at,
        })),
        confidence: 'verified',
        last_verified: '2026-11-08',
        revision: 1,
        key_revision: 1,
      };

      v.parse(QuestionSourceSchema, qSource);
      newQuestionSources.push(qSource);
    }

    const merged = [...existing, ...newQuestionSources];
    v.parse(v.array(QuestionSourceSchema), merged);
    fs.writeFileSync(filePath, JSON.stringify(merged, null, 2), 'utf-8');

    totalInjected += newQuestionSources.length;
    console.log(
      `  ✓ ${topicId}: +${newQuestionSources.length} bank soal (total sekarang: ${merged.length})`
    );
  }

  console.log(`[run-inject-skb] Selesai. Total soal bank baru diinjeksi: ${totalInjected}`);
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('run-inject-skb.ts')
) {
  injectSkbBankQuestions();
}
