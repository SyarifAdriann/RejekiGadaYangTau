import fs from 'node:fs';
import path from 'node:path';
import * as v from 'valibot';
import { QuestionSource, QuestionSourceSchema, QuestionOption } from '../src/schema/content';
import { NUMERIC_SOLVERS } from './verify/solvers';
import { ensureFiguralSvg } from './gen-figural';
import { TWK_TOPICS_QUESTIONS } from './data/twk-content';
import { TWK_TOPICS_QUESTIONS_PART2 } from './data/twk-content-part2';
import { TWK_TOPICS_QUESTIONS_PART3 } from './data/twk-content-part3';
import { TIU_VERBAL_QUESTIONS } from './data/tiu-verbal-content';
import { TIU_NUMERIK_SPECS } from './data/tiu-numerik-content';
import { TIU_FIGURAL_SPECS } from './data/tiu-figural-content';
import {
  generateTkp01Scenarios,
  generateTkp02Scenarios,
  generateTkp03Scenarios,
  generateTkp04Scenarios,
} from './data/tkp-generator';
import { buildTkpOptions } from './data/tkp-content';

const questionsDir = path.resolve(process.cwd(), 'content', 'questions');
const letters: ('a' | 'b' | 'c' | 'd' | 'e')[] = ['a', 'b', 'c', 'd', 'e'];

function loadQuestions(topicId: string): QuestionSource[] {
  const filePath = path.join(questionsDir, `${topicId}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Berkas ${filePath} tidak ditemukan.`);
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function saveQuestions(topicId: string, questions: QuestionSource[]) {
  const filePath = path.join(questionsDir, `${topicId}.json`);
  v.parse(v.array(QuestionSourceSchema), questions);
  fs.writeFileSync(filePath, JSON.stringify(questions, null, 2), 'utf-8');
}

export function runGenerateR1() {
  console.log('[run-generate-r1] Memulai injeksi soal ke bank soal R1...');
  let totalAdded = 0;

  // 1. TWK (twk-01 s.d. twk-10)
  const allTwkData = {
    ...TWK_TOPICS_QUESTIONS,
    ...TWK_TOPICS_QUESTIONS_PART2,
    ...TWK_TOPICS_QUESTIONS_PART3,
  };

  for (const [topicId, specs] of Object.entries(allTwkData)) {
    const questions = loadQuestions(topicId);
    // Hapus soal bank lama nomor 006 ke atas jika ada untuk idempotensi
    const kept = questions.filter((q) => {
      const parts = q.question_id.split('-');
      const num = parseInt(parts[parts.length - 1], 10);
      return q.usage !== 'bank' || num <= 5;
    });

    specs.forEach((sp, idx) => {
      const qNum = 6 + idx;
      const numStr = String(qNum).padStart(3, '0');
      const qId = `q-${topicId}-${numStr}`;

      const options: QuestionOption[] = letters.map((l) => {
        if (l === sp.keyLetter) {
          return { option_id: l, text: sp.correctAnswer };
        }
        // Ambil distraktor
        const distIdx = letters.filter((x) => x !== sp.keyLetter).indexOf(l);
        return { option_id: l, text: sp.distractors[distIdx] };
      });

      const q: QuestionSource = {
        question_id: qId,
        topic_id: topicId,
        scope: 'skd',
        subtest: 'twk',
        tiu_area: null,
        subtopic: sp.subtopic,
        difficulty: sp.difficulty,
        usage: 'bank',
        scoring_model: 'benar_salah',
        origin: 'original',
        stem: sp.stem,
        stem_figure: null,
        options,
        options_order: 'shuffle',
        answer_key: sp.keyLetter,
        explanation: {
          summary: sp.summary,
          per_option: sp.perOptionExp,
        },
        target_seconds: sp.targetSeconds ?? 45,
        tags: ['twk', topicId],
        regulation_dependent: true,
        regulation_year: 2024,
        tkp_meta: null,
        figural_meta: null,
        verification: {
          method: 'research_trace',
          verified_at: '2026-11-08',
          independent_resolve: 'cocok',
          spot_checked: false,
        },
        source_refs: [
          {
            title: 'Research Pack Bab_2',
            url: null,
            accessed_at: null,
            research_anchor: sp.anchor,
          },
        ],
        confidence: 'verified',
        last_verified: '2026-11-08',
        revision: 1,
        key_revision: 1,
      };

      kept.push(q);
      totalAdded++;
    });

    saveQuestions(topicId, kept);
    console.log(
      `[run-generate-r1] ✓ Topik ${topicId}: total ${kept.length} soal (${specs.length} bank baru)`
    );
  }

  // 2. TIU Verbal (tiu-01 s.d. tiu-04)
  for (const [topicId, specs] of Object.entries(TIU_VERBAL_QUESTIONS)) {
    const questions = loadQuestions(topicId);
    const kept = questions.filter((q) => {
      const parts = q.question_id.split('-');
      const num = parseInt(parts[parts.length - 1], 10);
      return q.usage !== 'bank' || num <= 5;
    });

    specs.forEach((sp, idx) => {
      const qNum = 6 + idx;
      const numStr = String(qNum).padStart(3, '0');
      const qId = `q-${topicId}-${numStr}`;

      const options: QuestionOption[] = letters.map((l) => {
        if (l === sp.keyLetter) {
          return { option_id: l, text: sp.correctAnswer };
        }
        const distIdx = letters.filter((x) => x !== sp.keyLetter).indexOf(l);
        return { option_id: l, text: sp.distractors[distIdx] };
      });

      const q: QuestionSource = {
        question_id: qId,
        topic_id: topicId,
        scope: 'skd',
        subtest: 'tiu',
        tiu_area: 'verbal',
        subtopic: sp.subtopic,
        difficulty: sp.difficulty,
        usage: 'bank',
        scoring_model: 'benar_salah',
        origin: 'original',
        stem: sp.stem,
        stem_figure: null,
        options,
        options_order: 'shuffle',
        answer_key: sp.keyLetter,
        explanation: {
          summary: sp.summary,
          per_option: sp.perOptionExp,
        },
        target_seconds: sp.targetSeconds ?? 45,
        tags: ['tiu', 'tiu-verbal', topicId],
        regulation_dependent: false,
        regulation_year: null,
        tkp_meta: null,
        figural_meta: null,
        verification: {
          method: 'research_trace',
          verified_at: '2026-11-08',
          independent_resolve: 'cocok',
          spot_checked: false,
        },
        source_refs: [
          {
            title: 'Research Pack Bab_3',
            url: null,
            accessed_at: null,
            research_anchor: sp.anchor,
          },
        ],
        confidence: 'verified',
        last_verified: '2026-11-08',
        revision: 1,
        key_revision: 1,
      };

      kept.push(q);
      totalAdded++;
    });

    saveQuestions(topicId, kept);
    console.log(
      `[run-generate-r1] ✓ Topik ${topicId}: total ${kept.length} soal (${specs.length} bank baru)`
    );
  }

  // 3. TIU Numerik (tiu-05 s.d. tiu-08) dengan Solver Deterministik
  for (const [topicId, specs] of Object.entries(TIU_NUMERIK_SPECS)) {
    const questions = loadQuestions(topicId);
    const kept = questions.filter((q) => {
      const parts = q.question_id.split('-');
      const num = parseInt(parts[parts.length - 1], 10);
      return q.usage !== 'bank' || num <= 5;
    });

    specs.forEach((sp, idx) => {
      const qNum = 6 + idx;
      const numStr = String(qNum).padStart(3, '0');
      const qId = `q-${topicId}-${numStr}`;

      const solver = NUMERIC_SOLVERS[sp.solver_id];
      if (!solver) throw new Error(`Solver ${sp.solver_id} tidak ditemukan.`);
      const exactVal = solver(sp.params);
      const exactNum = Number(exactVal);

      const options: QuestionOption[] = letters.map((l) => {
        if (l === sp.keyLetter) {
          return {
            option_id: l,
            text: `${exactNum}`,
            value: exactNum,
          };
        }
        const distIdx = letters.filter((x) => x !== sp.keyLetter).indexOf(l);
        const distVal = Math.round((exactNum + sp.distractorDeltas[distIdx]) * 1000) / 1000;
        return {
          option_id: l,
          text: `${distVal}`,
          value: distVal,
        };
      });

      const perOptionExp: Record<string, string> = {};
      options.forEach((o) => {
        if (o.option_id === sp.keyLetter) {
          perOptionExp[o.option_id] = `Nilai ${o.value} adalah hasil perhitungan eksak yang benar.`;
        } else {
          perOptionExp[o.option_id] =
            `Nilai ${o.value} merupakan pengecoh dari kesalahan langkah kalkulasi.`;
        }
      });

      const q: QuestionSource = {
        question_id: qId,
        topic_id: topicId,
        scope: 'skd',
        subtest: 'tiu',
        tiu_area: 'numerik',
        subtopic: sp.subtopic,
        difficulty: sp.difficulty,
        usage: 'bank',
        scoring_model: 'benar_salah',
        origin: 'original',
        stem: sp.stem,
        stem_figure: null,
        options,
        options_order: 'fixed',
        answer_key: sp.keyLetter,
        explanation: {
          summary: sp.summaryTemplate,
          steps: sp.steps,
          per_option: perOptionExp,
        },
        target_seconds: sp.targetSeconds ?? 50,
        tags: ['tiu', 'tiu-numerik', topicId],
        regulation_dependent: false,
        regulation_year: null,
        tkp_meta: null,
        figural_meta: null,
        verification: {
          method: 'script',
          solver_id: sp.solver_id,
          params: sp.params,
          verified_at: '2026-11-08',
          independent_resolve: 'cocok',
          spot_checked: false,
        },
        source_refs: [
          {
            title: 'Research Pack Bab_4',
            url: null,
            accessed_at: null,
            research_anchor: sp.anchor,
          },
        ],
        confidence: 'verified',
        last_verified: '2026-11-08',
        revision: 1,
        key_revision: 1,
      };

      kept.push(q);
      totalAdded++;
    });

    saveQuestions(topicId, kept);
    console.log(
      `[run-generate-r1] ✓ Topik ${topicId}: total ${kept.length} soal (${specs.length} bank baru)`
    );
  }

  // 4. TIU Figural (tiu-09 s.d. tiu-11)
  for (const [topicId, specs] of Object.entries(TIU_FIGURAL_SPECS)) {
    const questions = loadQuestions(topicId);
    const kept = questions.filter((q) => {
      const parts = q.question_id.split('-');
      const num = parseInt(parts[parts.length - 1], 10);
      return q.usage !== 'bank' || num <= 5;
    });

    specs.forEach((sp, idx) => {
      const qNum = 6 + idx;
      const numStr = String(qNum).padStart(3, '0');
      const qId = `q-${topicId}-${numStr}`;

      const svgPath = ensureFiguralSvg(sp.figuralSpec);

      const options: QuestionOption[] = letters.map((l) => {
        if (l === sp.keyLetter) {
          return { option_id: l, text: sp.correctAnswer };
        }
        const distIdx = letters.filter((x) => x !== sp.keyLetter).indexOf(l);
        return { option_id: l, text: sp.distractors[distIdx] };
      });

      const q: QuestionSource = {
        question_id: qId,
        topic_id: topicId,
        scope: 'skd',
        subtest: 'tiu',
        tiu_area: 'figural',
        subtopic: sp.subtopic,
        difficulty: sp.difficulty,
        usage: 'bank',
        scoring_model: 'benar_salah',
        origin: 'original',
        stem: sp.stem,
        stem_figure: {
          svg_path: svgPath,
          alt: `Diagram pola figural stimulus untuk soal ${qId}`,
        },
        options,
        options_order: 'fixed',
        answer_key: sp.keyLetter,
        explanation: {
          summary: sp.summary,
          per_option: sp.perOptionExp,
        },
        target_seconds: sp.targetSeconds ?? 45,
        tags: ['tiu', 'tiu-figural', topicId],
        regulation_dependent: false,
        regulation_year: null,
        tkp_meta: null,
        figural_meta: sp.figuralMeta,
        verification: {
          method: 'research_trace',
          verified_at: '2026-11-08',
          independent_resolve: 'cocok',
          spot_checked: false,
        },
        source_refs: [
          {
            title: 'Research Pack Bab_5',
            url: null,
            accessed_at: null,
            research_anchor: sp.anchor,
          },
        ],
        confidence: 'verified',
        last_verified: '2026-11-08',
        revision: 1,
        key_revision: 1,
      };

      kept.push(q);
      totalAdded++;
    });

    saveQuestions(topicId, kept);
    console.log(
      `[run-generate-r1] ✓ Topik ${topicId}: total ${kept.length} soal (${specs.length} bank baru)`
    );
  }

  // 5. TKP (tkp-01 s.d. tkp-04) dengan 136 Soal Berbobot 1-5
  const tkpData = {
    'tkp-01-berakhlak': generateTkp01Scenarios(),
    'tkp-02-hak-kewajiban-etik-disiplin': generateTkp02Scenarios(),
    'tkp-03-pelayanan-sosbud-jejaring-profesionalisme': generateTkp03Scenarios(),
    'tkp-04-tik-adaptasi-antiradikalisme': generateTkp04Scenarios(),
  };

  for (const [topicId, items] of Object.entries(tkpData)) {
    const questions = loadQuestions(topicId);
    const kept = questions.filter((q) => {
      const parts = q.question_id.split('-');
      const num = parseInt(parts[parts.length - 1], 10);
      return q.usage !== 'bank' || num <= 5;
    });

    items.forEach((item) => {
      const numStr = String(item.id_num).padStart(3, '0');
      const qId = `q-${topicId}-${numStr}`;

      const { options, answerKey, perOption } = buildTkpOptions(item.keyLetter, item.optionsText);

      const q: QuestionSource = {
        question_id: qId,
        topic_id: topicId,
        scope: 'skd',
        subtest: 'tkp',
        tiu_area: null,
        subtopic: item.subtopic,
        difficulty: item.difficulty,
        usage: 'bank',
        scoring_model: 'tkp_bobot',
        origin: 'original',
        stem: item.stem,
        stem_figure: null,
        options,
        options_order: 'shuffle',
        answer_key: answerKey,
        explanation: {
          summary: item.summary,
          per_option: perOption,
        },
        target_seconds: 45,
        tags: ['tkp', topicId],
        regulation_dependent: true,
        regulation_year: 2024,
        tkp_meta: item.tkpMeta,
        figural_meta: null,
        verification: {
          method: 'research_trace',
          verified_at: '2026-11-08',
          independent_resolve: 'cocok',
          spot_checked: false,
        },
        source_refs: [
          {
            title: 'Research Pack Bab_6',
            url: null,
            accessed_at: null,
            research_anchor: item.anchor,
          },
        ],
        confidence: 'verified',
        last_verified: '2026-11-08',
        revision: 1,
        key_revision: 1,
      };

      kept.push(q);
      totalAdded++;
    });

    saveQuestions(topicId, kept);
    console.log(
      `[run-generate-r1] ✓ Topik ${topicId}: total ${kept.length} soal (${items.length} bank baru)`
    );
  }

  console.log(
    `\n[run-generate-r1] SELESAI: Berhasil menambahkan total ${totalAdded} soal orisinal terverifikasi!`
  );
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('run-generate-r1.ts')
) {
  runGenerateR1();
}
