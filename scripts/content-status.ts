import fs from 'node:fs';
import path from 'node:path';
import type { QuestionSource } from '../src/schema/content';

export interface ContentStats {
  modules: number;
  topics: number;
  questions: {
    total: number;
    eligible_for_exam: number;
    by_subtest: Record<
      string,
      { total: number; bank: number; verified: number; target_mvp: number; target_full: number }
    >;
  };
  flashcards: number;
  plans: number;
  checklists: number;
}

const TARGETS: Record<string, { target_mvp: number; target_full: number }> = {
  twk: { target_mvp: 120, target_full: 200 },
  tiu_verbal: { target_mvp: 60, target_full: 100 },
  tiu_numerik: { target_mvp: 72, target_full: 120 },
  tiu_figural: { target_mvp: 27, target_full: 45 },
  tkp: { target_mvp: 156, target_full: 260 },
  skb_it: { target_mvp: 150, target_full: 252 },
  panduan: { target_mvp: 60, target_full: 100 },
};

export function computeContentStatus(): ContentStats {
  const configDir = path.resolve(process.cwd(), 'content', 'config');
  const questionsDir = path.resolve(process.cwd(), 'content', 'questions');

  let moduleCount = 0;
  let topicCount = 0;

  const modulesFile = path.join(configDir, 'modules.json');
  const topicsFile = path.join(configDir, 'topics.json');

  if (fs.existsSync(modulesFile)) {
    moduleCount = JSON.parse(fs.readFileSync(modulesFile, 'utf-8')).length;
  }
  if (fs.existsSync(topicsFile)) {
    topicCount = JSON.parse(fs.readFileSync(topicsFile, 'utf-8')).length;
  }

  const bySubtest: Record<
    string,
    { total: number; bank: number; verified: number; target_mvp: number; target_full: number }
  > = {};

  for (const [key, tgt] of Object.entries(TARGETS)) {
    bySubtest[key] = {
      total: 0,
      bank: 0,
      verified: 0,
      target_mvp: tgt.target_mvp,
      target_full: tgt.target_full,
    };
  }

  let totalQuestions = 0;
  let totalEligible = 0;

  if (fs.existsSync(questionsDir)) {
    const files = fs.readdirSync(questionsDir).filter((f) => f.endsWith('.json'));

    for (const f of files) {
      const questions: QuestionSource[] = JSON.parse(
        fs.readFileSync(path.join(questionsDir, f), 'utf-8')
      );

      for (const q of questions) {
        totalQuestions++;
        let key = 'panduan';
        if (q.subtest === 'twk') key = 'twk';
        else if (q.subtest === 'tiu') {
          if (q.tiu_area === 'verbal') key = 'tiu_verbal';
          else if (q.tiu_area === 'numerik') key = 'tiu_numerik';
          else if (q.tiu_area === 'figural') key = 'tiu_figural';
        } else if (q.subtest === 'tkp') key = 'tkp';
        else if (q.subtest === 'skb_it') key = 'skb_it';

        if (bySubtest[key]) {
          bySubtest[key].total++;
          if (q.usage === 'bank') bySubtest[key].bank++;
          if (q.confidence === 'verified') bySubtest[key].verified++;
        }

        const isEligible = q.usage === 'bank' && q.confidence === 'verified';
        if (isEligible) {
          totalEligible++;
        }
      }
    }
  }

  // Hitung plan dan checklist
  let planCount = 0;
  const plansDir = path.resolve(process.cwd(), 'content', 'meta', 'plan-templates');
  if (fs.existsSync(plansDir)) {
    planCount = fs.readdirSync(plansDir).filter((f) => f.endsWith('.json')).length;
  }

  let checklistCount = 0;
  const clDir = path.resolve(process.cwd(), 'content', 'meta', 'checklists');
  if (fs.existsSync(clDir)) {
    checklistCount = fs.readdirSync(clDir).filter((f) => f.endsWith('.json')).length;
  }

  const stats: ContentStats = {
    modules: moduleCount,
    topics: topicCount,
    questions: {
      total: totalQuestions,
      eligible_for_exam: totalEligible,
      by_subtest: bySubtest,
    },
    flashcards: 0,
    plans: planCount,
    checklists: checklistCount,
  };

  console.log(
    `[content:status] Total Soal: ${totalQuestions} (${totalEligible} eligible untuk ujian)`
  );
  for (const [k, v] of Object.entries(bySubtest)) {
    console.log(
      `  - ${k.padEnd(12)}: total=${v.total}, bank=${v.bank}, verified=${v.verified} (MVP: ${v.target_mvp}, Full: ${v.target_full})`
    );
  }

  return stats;
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('content-status.ts')
) {
  computeContentStatus();
}
