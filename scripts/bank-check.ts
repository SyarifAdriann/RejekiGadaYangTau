import fs from 'node:fs';
import path from 'node:path';
import { computeBankCapacity } from '../src/engine/bank-capacity';
import type {
  ExamProfile,
  QuestionSource,
  SkbProfile,
  TopicCatalogEntry,
} from '../src/schema/content';

export interface Gap {
  gap_id: string;
  kind:
    | 'jumlah_topik'
    | 'sel_simulasi'
    | 'subtopik'
    | 'verifikasi'
    | 'duplikat'
    | 'kesegaran'
    | 'recheck'
    | 'letak_kunci'
    | 'lainnya';
  topic_id?: string;
  subtest?: 'twk' | 'tiu' | 'tkp' | 'skb_it';
  difficulty?: 'mudah' | 'sedang' | 'sulit';
  subtopic?: string;
  have: number;
  need: number;
  reason: string;
  priority: 1 | 2 | 3;
  how_to_fix: string;
}

export interface GapsReport {
  generated_at: string;
  tier: 'r1' | 'full';
  pass: boolean;
  summary: { gap_count: number; total_questions_needed: number };
  gaps: Gap[];
}

export function checkBankReadiness(options?: { tier?: 'r1' | 'full'; strictFreshness?: boolean }): {
  pass: boolean;
  report: GapsReport;
} {
  const args = process.argv.slice(2);
  const tier =
    options?.tier ??
    (args.includes('--tier') ? (args[args.indexOf('--tier') + 1] as 'r1' | 'full') : 'r1');
  const strictFreshness = options?.strictFreshness ?? args.includes('--strict-freshness');

  console.log(`\n======================================================`);
  console.log(`PEMERIKSA KESIAPAN BANK (BANK:CHECK - CONTENT-PIPELINE §8)`);
  console.log(`Tier: ${tier} | Strict Freshness: ${strictFreshness}`);
  console.log(`======================================================\n`);

  const qaDir = path.resolve(process.cwd(), 'content', 'qa');
  const questionsDir = path.resolve(process.cwd(), 'content', 'questions');
  const configDir = path.resolve(process.cwd(), 'content', 'config');
  fs.mkdirSync(qaDir, { recursive: true });

  const gaps: Gap[] = [];
  const requiredCapacity = tier === 'full' ? 5 : 3;

  // 1. Cek rekaman kesegaran resmi (C-13)
  const recheckPath = path.join(qaDir, 'freshness-recheck.json');
  if (!fs.existsSync(recheckPath)) {
    gaps.push({
      gap_id: 'g-recheck-missing',
      kind: 'recheck',
      have: 0,
      need: 1,
      reason: 'Berkas content/qa/freshness-recheck.json belum ada.',
      priority: 2,
      how_to_fix:
        'Jalankan prosedur cek ulang ke sumber resmi sesuai CONTENT-PIPELINE §8.6 dan buat rekaman.',
    });
  } else {
    try {
      const recheck = JSON.parse(fs.readFileSync(recheckPath, 'utf-8'));
      const checkedDate = new Date(recheck.checked_at).getTime();
      const now = Date.now();
      const diffDays = (now - checkedDate) / (1000 * 60 * 60 * 24);
      const maxDays = tier === 'full' ? 14 : 30;

      if (diffDays > maxDays) {
        gaps.push({
          gap_id: 'g-recheck-stale',
          kind: 'recheck',
          have: Math.floor(diffDays),
          need: maxDays,
          reason: `Rekaman kesegaran (${Math.floor(diffDays)} hari) melewati batas ${maxDays} hari.`,
          priority: 2,
          how_to_fix:
            'Periksa ulang ke sscasn.bkn.go.id dan perbarui tanggal checked_at pada freshness-recheck.json.',
        });
      }
      if (recheck.result === 'ada_perubahan') {
        gaps.push({
          gap_id: 'g-recheck-change-unresolved',
          kind: 'recheck',
          have: 0,
          need: 1,
          reason: 'Terdapat perubahan regulasi resmi yang belum ditangani.',
          priority: 1,
          how_to_fix:
            'Tangani perubahan dengan profil baru dan revisi soal terdampak sesuai CONTENT-PIPELINE §8.6.',
        });
      }
    } catch {
      gaps.push({
        gap_id: 'g-recheck-invalid',
        kind: 'recheck',
        have: 0,
        need: 1,
        reason: 'Berkas freshness-recheck.json rusak/tidak dapat dibaca.',
        priority: 2,
        how_to_fix: 'Perbaiki format JSON pada freshness-recheck.json.',
      });
    }
  }

  // 2. Muat profil SKD, profil SKB, dan soal
  const profilePath = path.join(configDir, 'exam-profiles', 'skd-ta2024.json');
  let examProfile: ExamProfile | null = null;
  if (fs.existsSync(profilePath)) {
    examProfile = JSON.parse(fs.readFileSync(profilePath, 'utf-8'));
  }

  const skbProfilePath = path.join(configDir, 'skb-profiles', 'skb-it-latihan-placeholder.json');
  let skbProfile: SkbProfile | null = null;
  if (fs.existsSync(skbProfilePath)) {
    skbProfile = JSON.parse(fs.readFileSync(skbProfilePath, 'utf-8'));
  }

  const allQuestions: QuestionSource[] = [];
  if (fs.existsSync(questionsDir)) {
    const qFiles = fs.readdirSync(questionsDir).filter((f) => f.endsWith('.json'));
    for (const file of qFiles) {
      const list: QuestionSource[] = JSON.parse(
        fs.readFileSync(path.join(questionsDir, file), 'utf-8')
      );
      allQuestions.push(...list);
    }
  }

  const topicsPath = path.join(configDir, 'topics.json');
  const topicsCatalog: TopicCatalogEntry[] = fs.existsSync(topicsPath)
    ? JSON.parse(fs.readFileSync(topicsPath, 'utf-8'))
    : [];

  const topicToModule = new Map<string, string>();
  for (const t of topicsCatalog) {
    topicToModule.set(t.topic_id, t.module_id);
  }

  // Bangun qindex
  const qindex = allQuestions.map((q) => ({
    question_id: q.question_id,
    topic_id: q.topic_id,
    module_id: topicToModule.get(q.topic_id) ?? '',
    scope: q.scope,
    subtest: q.subtest,
    tiu_area: q.tiu_area,
    subtopic: q.subtopic,
    difficulty: q.difficulty,
    usage: q.usage,
    scoring_model: q.scoring_model,
    option_count: q.options.length,
    revision: q.revision,
    key_revision: q.key_revision,
    confidence: q.confidence,
    eligible_for_exam: q.usage === 'bank' && q.confidence === 'verified',
    target_seconds: q.target_seconds ?? null,
    chunk: `${q.topic_id}.json`,
    answer_key: q.answer_key,
  }));

  const eligibleQuestions = qindex.filter((q) => q.eligible_for_exam);

  // 3. Hitung kapasitas bank jika profil tersedia
  if (examProfile) {
    const capacityReport = computeBankCapacity(
      eligibleQuestions,
      topicsCatalog,
      examProfile,
      skbProfile
    );
    const distinctSessions = capacityReport.per_mode.ujian_penuh.max_distinct_sessions;
    console.log(
      `[bank:check] Kapasitas simulasi SKD penuh: ${distinctSessions} sesi (Target: ${requiredCapacity})`
    );
    console.log(
      `[bank:check] Kapasitas mini test: ${capacityReport.per_mode.mini_test.max_distinct_sessions} sesi`
    );
    console.log(
      `[bank:check] Kapasitas diagnostik: ${capacityReport.per_mode.diagnostik.max_distinct_sessions} sesi`
    );

    if (skbProfile && capacityReport.per_mode.skb_cat) {
      const skbSessions = capacityReport.per_mode.skb_cat.max_distinct_sessions;
      console.log(`[bank:check] Kapasitas simulasi SKB CAT: ${skbSessions} sesi (Target: 3)`);
      if (skbSessions < 3) {
        gaps.push({
          gap_id: 'g-cap-skb-cat',
          kind: 'sel_simulasi',
          subtest: 'skb_it',
          have: skbSessions,
          need: 3 - skbSessions,
          reason: `Kapasitas simulasi SKB CAT (${skbSessions}) kurang dari target (3 sesi).`,
          priority: 1,
          how_to_fix: 'Tambahkan soal bank SKB IT terverifikasi.',
        });
      }
    }

    if (distinctSessions < requiredCapacity) {
      const limitings = capacityReport.per_mode.ujian_penuh.limiting;
      for (const limiting of limitings) {
        gaps.push({
          gap_id: `g-cap-${limiting.subtest}-${limiting.difficulty ?? 'total'}`,
          kind: 'sel_simulasi',
          subtest: limiting.subtest as 'twk' | 'tiu' | 'tkp' | 'skb_it',
          difficulty: limiting.difficulty,
          have: limiting.have,
          need: Math.max(1, limiting.need_per_session * requiredCapacity - limiting.have),
          reason: `Kapasitas simulasi (${distinctSessions}) kurang dari target (${requiredCapacity}). Sel pembatas: ${limiting.subtest} (${limiting.difficulty ?? 'total'}).`,
          priority: 1,
          how_to_fix: `Tambahkan soal orisinal terverifikasi untuk subtes ${limiting.subtest} kesulitan ${limiting.difficulty ?? 'sesuai kisi-kisi'} sesuai CONTENT-PIPELINE §5.`,
        });
      }
    }

    const miniTarget = tier === 'full' ? 5 : 3;
    if (capacityReport.per_mode.mini_test.max_distinct_sessions < miniTarget) {
      gaps.push({
        gap_id: 'g-cap-mini-test',
        kind: 'sel_simulasi',
        have: capacityReport.per_mode.mini_test.max_distinct_sessions,
        need: miniTarget - capacityReport.per_mode.mini_test.max_distinct_sessions,
        reason: `Kapasitas mini test (${capacityReport.per_mode.mini_test.max_distinct_sessions}) kurang dari target (${miniTarget}).`,
        priority: 2,
        how_to_fix: 'Tambahkan soal bank eligible untuk memenuhi kebutuhan mini test.',
      });
    }

    const diagTarget = tier === 'full' ? 3 : 2;
    if (capacityReport.per_mode.diagnostik.max_distinct_sessions < diagTarget) {
      gaps.push({
        gap_id: 'g-cap-diagnostik',
        kind: 'sel_simulasi',
        have: capacityReport.per_mode.diagnostik.max_distinct_sessions,
        need: diagTarget - capacityReport.per_mode.diagnostik.max_distinct_sessions,
        reason: `Kapasitas diagnostik (${capacityReport.per_mode.diagnostik.max_distinct_sessions}) kurang dari target (${diagTarget}).`,
        priority: 2,
        how_to_fix: 'Tambahkan soal bank eligible dengan variasi kesulitan pada tiap topik.',
      });
    }
  }

  // 4. Periksa kuota minimum per topik (C-01)
  for (const topic of topicsCatalog) {
    if (topic.scope === 'skd' || (tier === 'full' && topic.scope === 'skb_it')) {
      const topicBank = eligibleQuestions.filter((q) => q.topic_id === topic.topic_id);
      const targetCount =
        tier === 'full' ? topic.question_targets.total : topic.question_targets.min_mvp;
      if (topicBank.length < targetCount) {
        gaps.push({
          gap_id: `g-topik-${topic.topic_id}`,
          kind: 'jumlah_topik',
          topic_id: topic.topic_id,
          subtest: (topic.subtest as 'twk' | 'tiu' | 'tkp' | 'skb_it' | null) ?? undefined,
          have: topicBank.length,
          need: targetCount - topicBank.length,
          reason: `Jumlah soal eligible pada topik ${topic.topic_id} (${topicBank.length}) kurang dari target tier ${tier} (${targetCount}).`,
          priority: 1,
          how_to_fix: `Tambahkan ${targetCount - topicBank.length} soal orisinal terverifikasi pada topik ${topic.topic_id}.`,
        });
      }
    }
  }

  // 4. Periksa kesegaran ketat bila diminta (C-12)
  if (strictFreshness) {
    const now = Date.now();
    for (const q of allQuestions) {
      if (q.regulation_dependent) {
        const lastVerif = new Date(q.last_verified).getTime();
        const days = (now - lastVerif) / (1000 * 60 * 60 * 24);
        if (days > 180) {
          gaps.push({
            gap_id: `g-fresh-${q.question_id}`,
            kind: 'kesegaran',
            topic_id: q.topic_id,
            have: Math.floor(days),
            need: 180,
            reason: `Soal ${q.question_id} (${q.topic_id}) bergantung regulasi tetapi belum diperiksa dalam 180 hari (${Math.floor(days)} hari).`,
            priority: 2,
            how_to_fix:
              'Periksa kesesuaian soal dengan regulasi aktif terbaru dan perbarui tanggal last_verified.',
          });
        }
      }
    }
  }

  // 5. Cek soal uncertain di dalam kolam bank (C-09)
  for (const q of allQuestions) {
    if (q.usage === 'bank' && q.confidence === 'uncertain') {
      gaps.push({
        gap_id: `g-uncertain-${q.question_id}`,
        kind: 'verifikasi',
        topic_id: q.topic_id,
        have: 0,
        need: 1,
        reason: `Soal ${q.question_id} berstatus uncertain di dalam bank.`,
        priority: 1,
        how_to_fix: 'Lakukan verifikasi independen hingga verified atau ubah usage ke non-bank.',
      });
    }
  }

  const pass = gaps.length === 0;

  const totalQuestionsNeeded = gaps.reduce((acc, g) => acc + (g.need > 0 ? g.need : 1), 0);
  const gapsReport: GapsReport = {
    generated_at: new Date().toISOString(),
    tier,
    pass,
    summary: {
      gap_count: gaps.length,
      total_questions_needed: totalQuestionsNeeded,
    },
    gaps,
  };

  // Simpan gaps.json dan bank-readiness.json/md
  fs.writeFileSync(path.join(qaDir, 'gaps.json'), JSON.stringify(gapsReport, null, 2), 'utf-8');
  fs.writeFileSync(
    path.join(qaDir, 'bank-readiness.json'),
    JSON.stringify(
      {
        tier,
        strict_freshness: strictFreshness,
        pass,
        checked_at: gapsReport.generated_at,
        eligible_questions_count: eligibleQuestions.length,
        summary: gapsReport.summary,
      },
      null,
      2
    ),
    'utf-8'
  );

  let mdReport = `# Laporan Kesiapan Bank Soal (Bank Readiness Report)\n\n`;
  mdReport += `- **Tanggal:** ${gapsReport.generated_at}\n`;
  mdReport += `- **Tier:** ${tier}\n`;
  mdReport += `- **Status:** ${pass ? '✓ LOLOS' : '❌ BELUM LOLOS'}\n`;
  mdReport += `- **Total Soal Eligible SKD:** ${eligibleQuestions.length}\n`;
  mdReport += `- **Jumlah Kesenjangan (Gaps):** ${gaps.length}\n\n`;

  if (gaps.length > 0) {
    mdReport += `## Daftar Kesenjangan yang Wajib Diperbaiki\n\n`;
    mdReport += `| Prioritas | Jenis | Topik/Subtes | Kebutuhan | Alasan | Solusi |\n`;
    mdReport += `|---|---|---|---|---|---|\n`;
    for (const g of gaps) {
      mdReport += `| P${g.priority} | ${g.kind} | ${g.topic_id ?? g.subtest ?? '-'} | +${g.need} | ${g.reason} | ${g.how_to_fix} |\n`;
    }
  }

  fs.writeFileSync(path.join(qaDir, 'bank-readiness.md'), mdReport, 'utf-8');

  if (pass) {
    console.log(`[bank:check] HASIL: LOLOS SEMUA KRITERIA KESIAPAN BANK.`);
  } else {
    console.log(
      `[bank:check] HASIL: GAGAL (${gaps.length} gaps ditemukan). Lihat content/qa/gaps.json`
    );
  }

  return { pass, report: gapsReport };
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('bank-check.ts')) {
  const result = checkBankReadiness();
  if (!result.pass) {
    process.exit(1);
  }
}
