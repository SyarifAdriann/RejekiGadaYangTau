import fs from 'node:fs';
import path from 'node:path';
import * as v from 'valibot';
import {
  ModuleCatalogEntrySchema,
  TopicCatalogEntrySchema,
  QuestionSourceSchema,
  ExamProfileSchema,
  SkbProfileSchema,
  GlossaryEntrySchema,
  FaqEntrySchema,
  ChecklistTemplateSchema,
  PlanTemplateSchema,
  InfoEntrySchema,
  RetiredIdsSchema,
  LabSourceSchema,
  type QuestionSource,
  type TopicCatalogEntry,
  type ModuleCatalogEntry,
} from '../src/schema/content';
import { FormationRecordSchema } from '../src/schema/user-data';
import { NUMERIC_SOLVERS } from './verify/solvers';

export interface ValidationIssue {
  ruleId: string;
  severity: 'E' | 'W';
  message: string;
  file?: string;
  id?: string;
}

export function validateContent(): { errors: ValidationIssue[]; warnings: ValidationIssue[] } {
  console.log('[content:validate] Memulai validasi konten lengkap (V-01..V-34)...');
  const issues: ValidationIssue[] = [];

  const contentDir = path.resolve(process.cwd(), 'content');
  const configDir = path.join(contentDir, 'config');
  const metaDir = path.join(contentDir, 'meta');
  const questionsDir = path.join(contentDir, 'questions');
  const topicsDir = path.join(contentDir, 'topics');
  const researchDir = path.resolve(process.cwd(), 'research');

  // V-02: Retired IDs
  const retiredIdsPath = path.join(metaDir, 'retired-ids.json');
  let retiredIds: Set<string> = new Set();
  if (fs.existsSync(retiredIdsPath)) {
    try {
      const parsed = v.parse(
        RetiredIdsSchema,
        JSON.parse(fs.readFileSync(retiredIdsPath, 'utf-8'))
      );
      retiredIds = new Set(parsed);
    } catch (e) {
      issues.push({ ruleId: 'V-01', severity: 'E', message: `retired-ids.json tidak valid: ${e}` });
    }
  }

  // 1. Validasi Modul & Topik Katalog (V-01, V-21)
  const modulesPath = path.join(configDir, 'modules.json');
  const topicsPath = path.join(configDir, 'topics.json');
  let modules: ModuleCatalogEntry[] = [];
  let topics: TopicCatalogEntry[] = [];
  const topicMap = new Map<string, TopicCatalogEntry>();

  if (fs.existsSync(modulesPath)) {
    try {
      modules = v.parse(
        v.array(ModuleCatalogEntrySchema),
        JSON.parse(fs.readFileSync(modulesPath, 'utf-8'))
      );
      console.log(`[content:validate] ✓ modules.json valid (${modules.length} modul)`);
    } catch (e) {
      issues.push({
        ruleId: 'V-01',
        severity: 'E',
        message: `modules.json gagal validasi skema: ${e}`,
      });
    }
  } else {
    issues.push({ ruleId: 'V-01', severity: 'E', message: 'modules.json tidak ditemukan' });
  }

  if (fs.existsSync(topicsPath)) {
    try {
      topics = v.parse(
        v.array(TopicCatalogEntrySchema),
        JSON.parse(fs.readFileSync(topicsPath, 'utf-8'))
      );
      for (const t of topics) {
        topicMap.set(t.topic_id, t);
      }
      console.log(`[content:validate] ✓ topics.json valid (${topics.length} topik)`);
    } catch (e) {
      issues.push({
        ruleId: 'V-01',
        severity: 'E',
        message: `topics.json gagal validasi skema: ${e}`,
      });
    }
  } else {
    issues.push({ ruleId: 'V-01', severity: 'E', message: 'topics.json tidak ditemukan' });
  }

  // V-21: Memastikan seluruh 48 topik memiliki entri
  if (topics.length !== 48) {
    issues.push({
      ruleId: 'V-21',
      severity: 'E',
      message: `Jumlah topik pada topics.json (${topics.length}) tidak sama dengan 48 target PRD §6.2`,
    });
  }

  // 2. Validasi Profil Ujian & SKB (V-27, V-28)
  const examProfilesDir = path.join(configDir, 'exam-profiles');
  if (fs.existsSync(examProfilesDir)) {
    for (const f of fs.readdirSync(examProfilesDir).filter((x) => x.endsWith('.json'))) {
      try {
        const ep = v.parse(
          ExamProfileSchema,
          JSON.parse(fs.readFileSync(path.join(examProfilesDir, f), 'utf-8'))
        );
        // V-27 checks
        for (const s of ep.subtests) {
          const points = s.points_per_correct ?? s.max_points_per_question ?? 5;
          const expectedMax = s.question_count * points;
          if (s.max_score !== expectedMax) {
            issues.push({
              ruleId: 'V-27',
              severity: 'E',
              message: `Profil ${ep.exam_profile_id}: subtes ${s.subtest} max_score (${s.max_score}) != ${s.question_count} * ${points} (${expectedMax})`,
            });
          }
        }
        if (ep.final_score) {
          const weightSum = ep.final_score.skd_weight + ep.final_score.skb_weight;
          if (Math.abs(weightSum - 1.0) > 0.001) {
            issues.push({
              ruleId: 'V-27',
              severity: 'E',
              message: `Profil ${ep.exam_profile_id}: skd_weight + skb_weight (${weightSum}) != 1.0`,
            });
          }
        }
        const hasUmum = ep.categories.some((c) => c.formation_category === 'umum');
        if (!hasUmum) {
          issues.push({
            ruleId: 'V-27',
            severity: 'E',
            message: `Profil ${ep.exam_profile_id}: Kategori 'umum' tidak ditemukan`,
          });
        }
      } catch (e) {
        issues.push({
          ruleId: 'V-27',
          severity: 'E',
          message: `Profil ujian ${f} tidak valid: ${e}`,
        });
      }
    }
  }

  const skbProfilesDir = path.join(configDir, 'skb-profiles');
  if (fs.existsSync(skbProfilesDir)) {
    for (const f of fs.readdirSync(skbProfilesDir).filter((x) => x.endsWith('.json'))) {
      try {
        const sp = v.parse(
          SkbProfileSchema,
          JSON.parse(fs.readFileSync(path.join(skbProfilesDir, f), 'utf-8'))
        );
        // V-28 checks: sum weight_in_skb = 1
        const weightSum = sp.components.reduce((acc, c) => acc + c.weight_in_skb, 0);
        if (Math.abs(weightSum - 1.0) > 0.001) {
          issues.push({
            ruleId: 'V-28',
            severity: 'E',
            message: `Profil SKB ${sp.skb_profile_id}: total weight_in_skb (${weightSum}) != 1.0`,
          });
        }
        if (Math.abs(sp.skd_weight + sp.skb_weight - 1.0) > 0.001) {
          issues.push({
            ruleId: 'V-28',
            severity: 'E',
            message: `Profil SKB ${sp.skb_profile_id}: skd_weight + skb_weight != 1.0`,
          });
        }
      } catch (e) {
        issues.push({
          ruleId: 'V-28',
          severity: 'E',
          message: `Profil SKB ${f} tidak valid: ${e}`,
        });
      }
    }
  }

  // 3. Validasi Meta (Glosarium, FAQ, Checklists, Plans, Info, Formations)
  const glossaryPath = path.join(metaDir, 'glossary.json');
  if (fs.existsSync(glossaryPath)) {
    try {
      const entries = v.parse(
        v.array(GlossaryEntrySchema),
        JSON.parse(fs.readFileSync(glossaryPath, 'utf-8'))
      );
      const seenGlossary = new Set<string>();
      for (const g of entries) {
        if (seenGlossary.has(g.term_id)) {
          issues.push({
            ruleId: 'V-25',
            severity: 'E',
            message: `Duplikasi term_id glosarium: ${g.term_id}`,
          });
        }
        seenGlossary.add(g.term_id);
      }
    } catch (e) {
      issues.push({ ruleId: 'V-25', severity: 'E', message: `glossary.json tidak valid: ${e}` });
    }
  }

  const faqPath = path.join(metaDir, 'faq.json');
  if (fs.existsSync(faqPath)) {
    try {
      const entries = v.parse(
        v.array(FaqEntrySchema),
        JSON.parse(fs.readFileSync(faqPath, 'utf-8'))
      );
      const seenFaq = new Set<string>();
      for (const f of entries) {
        if (seenFaq.has(f.faq_id)) {
          issues.push({ ruleId: 'V-25', severity: 'E', message: `Duplikasi faq_id: ${f.faq_id}` });
        }
        seenFaq.add(f.faq_id);
      }
    } catch (e) {
      issues.push({ ruleId: 'V-25', severity: 'E', message: `faq.json tidak valid: ${e}` });
    }
  }

  const checklistsDir = path.join(metaDir, 'checklists');
  if (fs.existsSync(checklistsDir)) {
    for (const f of fs.readdirSync(checklistsDir).filter((x) => x.endsWith('.json'))) {
      try {
        const cl = v.parse(
          ChecklistTemplateSchema,
          JSON.parse(fs.readFileSync(path.join(checklistsDir, f), 'utf-8'))
        );
        if (!cl.warning_text || cl.warning_text.trim() === '') {
          issues.push({
            ruleId: 'V-26',
            severity: 'E',
            message: `Checklist ${cl.checklist_id}: warning_text kosong`,
          });
        }
        const seenItems = new Set<string>();
        for (const it of cl.items) {
          if (seenItems.has(it.item_id)) {
            issues.push({
              ruleId: 'V-26',
              severity: 'E',
              message: `Checklist ${cl.checklist_id}: Duplikasi item_id ${it.item_id}`,
            });
          }
          seenItems.add(it.item_id);
        }
      } catch (e) {
        issues.push({ ruleId: 'V-26', severity: 'E', message: `Checklist ${f} tidak valid: ${e}` });
      }
    }
  }

  const plansDir = path.join(metaDir, 'plan-templates');
  if (fs.existsSync(plansDir)) {
    for (const f of fs.readdirSync(plansDir).filter((x) => x.endsWith('.json'))) {
      try {
        const pt = v.parse(
          PlanTemplateSchema,
          JSON.parse(fs.readFileSync(path.join(plansDir, f), 'utf-8'))
        );
        // V-30: days.length == days_total
        if (pt.days.length !== pt.days_total) {
          issues.push({
            ruleId: 'V-30',
            severity: 'E',
            message: `Plan ${pt.plan_template_id}: days.length (${pt.days.length}) != days_total (${pt.days_total})`,
          });
        }
        const seenTaskIds = new Set<string>();
        for (const d of pt.days) {
          for (const t of d.tasks) {
            if (seenTaskIds.has(t.task_id)) {
              issues.push({
                ruleId: 'V-30',
                severity: 'E',
                message: `Plan ${pt.plan_template_id}: Duplikasi task_id ${t.task_id}`,
              });
            }
            seenTaskIds.add(t.task_id);
          }
        }
      } catch (e) {
        issues.push({
          ruleId: 'V-30',
          severity: 'E',
          message: `Plan template ${f} tidak valid: ${e}`,
        });
      }
    }
  }

  const infoSeedPath = path.join(metaDir, 'info-seed.json');
  if (fs.existsSync(infoSeedPath)) {
    try {
      v.parse(v.array(InfoEntrySchema), JSON.parse(fs.readFileSync(infoSeedPath, 'utf-8')));
    } catch (e) {
      issues.push({ ruleId: 'V-01', severity: 'E', message: `info-seed.json tidak valid: ${e}` });
    }
  }

  const formationsSeedPath = path.join(metaDir, 'formations-seed.json');
  if (fs.existsSync(formationsSeedPath)) {
    try {
      v.parse(
        v.array(FormationRecordSchema),
        JSON.parse(fs.readFileSync(formationsSeedPath, 'utf-8'))
      );
    } catch (e) {
      issues.push({
        ruleId: 'V-01',
        severity: 'E',
        message: `formations-seed.json tidak valid: ${e}`,
      });
    }
  }

  // 4. Validasi Soal (V-01..V-19, V-29, V-34)
  const allQuestionIds = new Set<string>();
  const stemMap = new Map<string, string>(); // stem -> question_id for duplicate check within subtest
  const forbiddenOptionPatterns = [
    /semua\s+(jawaban\s+)?(di\s+atas|benar)/i,
    /tidak\s+ada\s+(jawaban\s+)?yang\s+benar/i,
    /kecuali\s+[a-e]/i,
    /^[a-e]\s+dan\s+[a-e]\s+benar/i,
  ];

  if (fs.existsSync(questionsDir)) {
    const qFiles = fs.readdirSync(questionsDir).filter((x) => x.endsWith('.json'));

    for (const file of qFiles) {
      let questions: QuestionSource[] = [];
      try {
        questions = v.parse(
          v.array(QuestionSourceSchema),
          JSON.parse(fs.readFileSync(path.join(questionsDir, file), 'utf-8'))
        );
      } catch (e) {
        issues.push({
          ruleId: 'V-01',
          severity: 'E',
          message: `File soal ${file} gagal skema: ${e}`,
        });
        continue;
      }

      for (const q of questions) {
        // V-02: ID Unik & Tidak di retired-ids
        if (allQuestionIds.has(q.question_id)) {
          issues.push({
            ruleId: 'V-02',
            severity: 'E',
            message: `Duplikasi question_id: ${q.question_id}`,
          });
        }
        allQuestionIds.add(q.question_id);

        if (retiredIds.has(q.question_id)) {
          issues.push({
            ruleId: 'V-02',
            severity: 'E',
            message: `Soal memakai ID yang telah dipensiunkan: ${q.question_id}`,
          });
        }

        // V-03: topic_id ada di katalog, scope & subtest konsisten
        const topicCat = topicMap.get(q.topic_id);
        if (!topicCat) {
          issues.push({
            ruleId: 'V-03',
            severity: 'E',
            message: `Soal ${q.question_id}: topic_id '${q.topic_id}' tidak ada di topics.json`,
          });
        } else {
          if (q.scope !== topicCat.scope) {
            issues.push({
              ruleId: 'V-03',
              severity: 'E',
              message: `Soal ${q.question_id}: scope '${q.scope}' != topik '${topicCat.scope}'`,
            });
          }
          if (q.subtest !== topicCat.subtest) {
            issues.push({
              ruleId: 'V-03',
              severity: 'E',
              message: `Soal ${q.question_id}: subtest '${q.subtest}' != topik '${topicCat.subtest}'`,
            });
          }
        }

        // V-04: tiu_area non-null iff subtest = 'tiu'
        if (q.subtest === 'tiu' && !q.tiu_area) {
          issues.push({
            ruleId: 'V-04',
            severity: 'E',
            message: `Soal ${q.question_id}: tiu_area wajib diisi untuk subtest tiu`,
          });
        }
        if (q.subtest !== 'tiu' && q.tiu_area) {
          issues.push({
            ruleId: 'V-04',
            severity: 'E',
            message: `Soal ${q.question_id}: tiu_area hanya boleh terisi untuk subtest tiu`,
          });
        }
        if (q.scope === 'panduan' && q.subtest !== null) {
          issues.push({
            ruleId: 'V-04',
            severity: 'E',
            message: `Soal ${q.question_id}: subtest harus null untuk scope panduan`,
          });
        }

        // V-05: origin = 'original'
        if (q.origin !== 'original') {
          issues.push({
            ruleId: 'V-05',
            severity: 'E',
            message: `Soal ${q.question_id}: origin harus 'original', dapat '${q.origin}'`,
          });
        }

        // V-06: Blok penomoran: bank 001-899, example 900-909, mastery 910-919
        const idParts = q.question_id.split('-');
        const numPart = parseInt(idParts[idParts.length - 1], 10);
        if (!isNaN(numPart)) {
          if (q.usage === 'bank' && (numPart < 1 || numPart > 899)) {
            issues.push({
              ruleId: 'V-06',
              severity: 'E',
              message: `Soal bank ${q.question_id} di luar blok nomor 001-899`,
            });
          } else if (q.usage === 'example' && (numPart < 900 || numPart > 909)) {
            issues.push({
              ruleId: 'V-06',
              severity: 'E',
              message: `Soal example ${q.question_id} di luar blok nomor 900-909`,
            });
          } else if (q.usage === 'mastery' && (numPart < 910 || numPart > 919)) {
            issues.push({
              ruleId: 'V-06',
              severity: 'E',
              message: `Soal mastery ${q.question_id} di luar blok nomor 910-919`,
            });
          }
        }

        // V-07: Jumlah opsi 4-5 (atau 5 untuk tkp_bobot), berurutan tanpa lompat
        if (q.scoring_model === 'tkp_bobot') {
          if (q.options.length !== 5) {
            issues.push({
              ruleId: 'V-07',
              severity: 'E',
              message: `Soal TKP ${q.question_id}: harus memiliki tepat 5 opsi`,
            });
          }
        } else {
          if (q.options.length < 4 || q.options.length > 5) {
            issues.push({
              ruleId: 'V-07',
              severity: 'E',
              message: `Soal ${q.question_id}: jumlah opsi harus 4-5`,
            });
          }
        }
        const expectedOrder = ['a', 'b', 'c', 'd', 'e'].slice(0, q.options.length);
        const actualOrder = q.options.map((o) => o.option_id);
        if (expectedOrder.join(',') !== actualOrder.join(',')) {
          issues.push({
            ruleId: 'V-07',
            severity: 'E',
            message: `Soal ${q.question_id}: urutan option_id tidak berurutan (${actualOrder.join(',')})`,
          });
        }

        // V-08: answer_key ada di options; tkp_bobot: skor permutasi 1-5, answer_key bernilai 5
        const keyOpt = q.options.find((o) => o.option_id === q.answer_key);
        if (!keyOpt) {
          issues.push({
            ruleId: 'V-08',
            severity: 'E',
            message: `Soal ${q.question_id}: answer_key '${q.answer_key}' tidak ada di opsi`,
          });
        }
        if (q.scoring_model === 'tkp_bobot') {
          const scores = q.options.map((o) => o.score).sort();
          if (scores.join(',') !== '1,2,3,4,5') {
            issues.push({
              ruleId: 'V-08',
              severity: 'E',
              message: `Soal TKP ${q.question_id}: skor bukan permutasi 1-5 (${scores.join(',')})`,
            });
          }
          if (keyOpt && keyOpt.score !== 5) {
            issues.push({
              ruleId: 'V-08',
              severity: 'E',
              message: `Soal TKP ${q.question_id}: answer_key harus bernilai skor 5`,
            });
          }
        }

        // V-09: explanation.summary tidak kosong; per_option memuat semua option_id
        if (!q.explanation.summary || q.explanation.summary.trim() === '') {
          issues.push({
            ruleId: 'V-09',
            severity: 'E',
            message: `Soal ${q.question_id}: explanation.summary kosong`,
          });
        }
        if (q.explanation.per_option) {
          for (const opt of q.options) {
            const perOpt = q.explanation.per_option[opt.option_id];
            if (!perOpt || perOpt.trim() === '') {
              issues.push({
                ruleId: 'V-09',
                severity: 'E',
                message: `Soal ${q.question_id}: per_option untuk '${opt.option_id}' kosong`,
              });
            }
          }
        }

        // V-10: tiu_area = 'numerik' => explanation.steps tidak kosong & verification.method = 'script' dengan solver_id terdaftar
        if (q.tiu_area === 'numerik') {
          if (!q.explanation.steps || q.explanation.steps.length === 0) {
            issues.push({
              ruleId: 'V-10',
              severity: 'E',
              message: `Soal numerik ${q.question_id}: explanation.steps wajib terisi`,
            });
          }
          if (!q.verification || q.verification.method !== 'script' || !q.verification.solver_id) {
            issues.push({
              ruleId: 'V-10',
              severity: 'E',
              message: `Soal numerik ${q.question_id}: verification.method wajib 'script' dengan solver_id`,
            });
          } else if (!NUMERIC_SOLVERS[q.verification.solver_id]) {
            issues.push({
              ruleId: 'V-10',
              severity: 'E',
              message: `Soal numerik ${q.question_id}: solver_id '${q.verification.solver_id}' tidak dikenal`,
            });
          }
        }

        // V-11: tiu_area = 'figural'
        if (q.tiu_area === 'figural') {
          if (!q.figural_meta) {
            issues.push({
              ruleId: 'V-11',
              severity: 'E',
              message: `Soal figural ${q.question_id}: figural_meta wajib ada`,
            });
          }
        }

        // V-12: subtest = 'tkp' => tkp_meta lengkap
        if (q.subtest === 'tkp') {
          if (
            !q.tkp_meta ||
            !q.tkp_meta.competency ||
            !q.tkp_meta.best_action ||
            !q.tkp_meta.why_other_options_weaker ||
            !q.tkp_meta.stakeholder ||
            !q.tkp_meta.risk_level ||
            !q.tkp_meta.authority_boundary
          ) {
            issues.push({
              ruleId: 'V-12',
              severity: 'E',
              message: `Soal TKP ${q.question_id}: tkp_meta tidak lengkap`,
            });
          }
        }

        // V-13: Larangan teks opsi yang merujuk opsi lain
        for (const opt of q.options) {
          for (const pattern of forbiddenOptionPatterns) {
            if (pattern.test(opt.text)) {
              issues.push({
                ruleId: 'V-13',
                severity: 'E',
                message: `Soal ${q.question_id}: Opsi '${opt.option_id}' merujuk opsi lain ("${opt.text}")`,
              });
            }
          }
        }

        // V-14: regulation_dependent = true => regulation_year terisi, source_refs >= 1, confidence != 'not_found'
        if (q.regulation_dependent) {
          if (!q.regulation_year) {
            issues.push({
              ruleId: 'V-14',
              severity: 'E',
              message: `Soal regulasi ${q.question_id}: regulation_year wajib diisi`,
            });
          }
          if (!q.source_refs || q.source_refs.length === 0) {
            issues.push({
              ruleId: 'V-14',
              severity: 'E',
              message: `Soal regulasi ${q.question_id}: source_refs minimal 1`,
            });
          }
          if (q.confidence === 'not_found') {
            issues.push({
              ruleId: 'V-14',
              severity: 'E',
              message: `Soal regulasi ${q.question_id}: confidence tidak boleh 'not_found'`,
            });
          }
        }

        // V-17: key_revision <= revision
        if (q.key_revision > q.revision) {
          issues.push({
            ruleId: 'V-17',
            severity: 'E',
            message: `Soal ${q.question_id}: key_revision (${q.key_revision}) > revision (${q.revision})`,
          });
        }

        // V-18: Duplikat stem pada subtes yang sama
        const subtestKey = `${q.subtest ?? 'panduan'}:${q.stem.trim().toLowerCase()}`;
        if (stemMap.has(subtestKey)) {
          issues.push({
            ruleId: 'V-18',
            severity: 'E',
            message: `Duplikasi teks stem pada subtes '${q.subtest}': soal ${q.question_id} sama dengan ${stemMap.get(subtestKey)}`,
          });
        } else {
          stemMap.set(subtestKey, q.question_id);
        }

        // V-19: stem tidak memuat tag HTML terlarang
        if (/<script|onclick|onload|onerror|javascript:/i.test(q.stem)) {
          issues.push({
            ruleId: 'V-19',
            severity: 'E',
            message: `Soal ${q.question_id}: stem mengandung tag script/handler terlarang`,
          });
        }

        // V-29: eligible_for_exam diturunkan saat kompilasi
        if (
          'eligible_for_exam' in q &&
          (q as { eligible_for_exam?: boolean }).eligible_for_exam !== undefined
        ) {
          const expectedEligible =
            q.usage === 'bank' &&
            q.confidence === 'verified' &&
            (q.scope === 'skd' || q.scope === 'skb_it');
          if ((q as { eligible_for_exam?: boolean }).eligible_for_exam !== expectedEligible) {
            issues.push({
              ruleId: 'V-29',
              severity: 'E',
              message: `Soal ${q.question_id}: eligible_for_exam (${(q as { eligible_for_exam?: boolean }).eligible_for_exam}) tidak konsisten dengan usage='${q.usage}' dan confidence='${q.confidence}' (ekspektasi: ${expectedEligible})`,
            });
          }
        }

        // V-34: research_anchor ada di /research
        if (q.source_refs) {
          for (const ref of q.source_refs) {
            if (ref.research_anchor) {
              const [chapterFile] = ref.research_anchor.split('#');
              const anchorFile = path.join(researchDir, `${chapterFile}.md`);
              if (!fs.existsSync(anchorFile)) {
                // Cari apakah ada berkas yang diawali nama chapter itu
                const researchFiles = fs.readdirSync(researchDir);
                const matched = researchFiles.some((rf) => rf.startsWith(chapterFile));
                if (!matched) {
                  issues.push({
                    ruleId: 'V-34',
                    severity: 'W',
                    message: `Soal ${q.question_id}: research_anchor file '${chapterFile}' tidak ditemukan di /research`,
                  });
                }
              }
            }
          }
        }
      }
    }
  }

  // 5. Validasi Halaman Modul & Topik (V-20, V-21)
  if (topics.length > 0) {
    for (const t of topics) {
      const topicFile = path.join(topicsDir, t.module_id, `${t.topic_id}.md`);
      if (!fs.existsSync(topicFile)) {
        issues.push({
          ruleId: 'V-21',
          severity: 'E',
          message: `Berkas materi topik belum ada: ${topicFile}`,
        });
      } else {
        // V-20: Tepat sembilan H2 baku berurutan
        const content = fs.readFileSync(topicFile, 'utf-8');
        const h2Matches = Array.from(content.matchAll(/^##\s+(.+)$/gm)).map((m) => m[1].trim());

        const expectedH2 = [
          'Tujuan belajar',
          'Prasyarat',
          'Penjelasan dari nol',
          'Fakta, rumus, dan aturan kunci',
          'Contoh soal berpembahasan',
          'Pola soal dan jebakan',
          'SPEC bank soal',
          'Kuis penguasaan',
          'Sumber dan keyakinan',
        ];

        // Periksa 9 H2 pertama
        let matchIndex = 0;
        for (const exp of expectedH2) {
          const foundIdx = h2Matches.indexOf(exp, matchIndex);
          if (foundIdx === -1) {
            issues.push({
              ruleId: 'V-20',
              severity: 'E',
              message: `Topik ${t.topic_id}: Heading H2 baku '## ${exp}' tidak ditemukan dalam urutan sembilan H2`,
            });
          } else {
            matchIndex = foundIdx + 1;
          }
        }
      }
    }
  }

  // 6. Validasi Lab Praktik SKB IT (V-31, CS-19)
  const labsPath = path.join(contentDir, 'labs', 'labs.json');
  if (fs.existsSync(labsPath)) {
    try {
      const labsRaw = JSON.parse(fs.readFileSync(labsPath, 'utf-8'));
      const parsedLabs = v.parse(v.array(LabSourceSchema), labsRaw);
      for (const lab of parsedLabs) {
        // CS-19: Rubrik minimal 2 kriteria
        if (!lab.rubric || lab.rubric.length < 2) {
          issues.push({
            ruleId: 'V-31',
            severity: 'E',
            message: `Lab ${lab.lab_id}: Rubrik harus memiliki minimal 2 kriteria evaluasi (ditemukan ${lab.rubric?.length ?? 0})`,
            id: lab.lab_id,
          });
        }
        // CS-19 / V-31: safety_notice untuk lab keamanan
        const isSecurity =
          lab.topic_id.includes('keamanan') ||
          lab.scenario.toLowerCase().includes('ancaman') ||
          lab.scenario.toLowerCase().includes('insiden');
        if (isSecurity && (!lab.safety_notice || lab.safety_notice.trim() === '')) {
          issues.push({
            ruleId: 'V-31',
            severity: 'E',
            message: `Lab ${lab.lab_id}: Lab bertema keamanan/insiden wajib menyertakan safety_notice (R-12)`,
            id: lab.lab_id,
          });
        }
      }
    } catch (e) {
      issues.push({
        ruleId: 'V-31',
        severity: 'E',
        message: `Berkas labs.json tidak valid menurut LabSourceSchema: ${e}`,
      });
    }
  }

  const errors = issues.filter((i) => i.severity === 'E');
  const warnings = issues.filter((i) => i.severity === 'W');

  console.log(
    `[content:validate] Selesai validasi: ${errors.length} galat, ${warnings.length} peringatan.`
  );
  for (const err of errors.slice(0, 10)) {
    console.error(`  [${err.ruleId}] ERROR: ${err.message}`);
  }
  if (errors.length > 10) {
    console.error(`  ...dan ${errors.length - 10} galat lainnya.`);
  }

  if (errors.length > 0) {
    throw new Error(
      `[content:validate] Ditemukan ${errors.length} pelanggaran aturan validasi konten!`
    );
  }

  return { errors, warnings };
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('validate-content.ts')
) {
  validateContent();
}
