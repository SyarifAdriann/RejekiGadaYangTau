import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import MiniSearch from 'minisearch';
import * as v from 'valibot';
import {
  ModuleContentSchema,
  TopicContentSchema,
  QuestionCompiledSchema,
  QuestionIndexEntrySchema,
  ContentManifestSchema,
  type ModuleContent,
  type TopicContent,
  type QuestionCompiled,
  type QuestionIndexEntry,
  type QuestionSource,
  type TopicCatalogEntry,
  type ModuleCatalogEntry,
  type ContentManifest,
  type ManifestFile,
  type LabSource,
} from '../src/schema/content';

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
});

export function renderMarkdown(source: string): string {
  if (!source) return '';
  const rawHtml = md.render(source);
  return sanitizeHtml(rawHtml, {
    allowedTags: [
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'p',
      'a',
      'b',
      'i',
      'strong',
      'em',
      'strike',
      'code',
      'pre',
      'ul',
      'ol',
      'li',
      'blockquote',
      'table',
      'thead',
      'tbody',
      'tr',
      'th',
      'td',
      'img',
      'span',
      'div',
      'hr',
      'br',
    ],
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'width', 'height'],
      '*': ['class', 'id'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'data'],
  });
}

function parseFrontmatterAndBody(fileContent: string): {
  frontmatter: Record<string, unknown>;
  body: string;
} {
  const trimmed = fileContent.trim();
  if (!trimmed.startsWith('---')) {
    return { frontmatter: {}, body: trimmed };
  }
  const endIdx = trimmed.indexOf('---', 3);
  if (endIdx === -1) {
    return { frontmatter: {}, body: trimmed };
  }
  const yamlText = trimmed.slice(3, endIdx).trim();
  const body = trimmed.slice(endIdx + 3).trim();

  const frontmatter: Record<string, unknown> = {};
  for (const line of yamlText.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx > 0) {
      const key = line.slice(0, colonIdx).trim();
      const valStr = line.slice(colonIdx + 1).trim();
      try {
        frontmatter[key] = JSON.parse(valStr);
      } catch {
        frontmatter[key] = valStr.replace(/^["']|["']$/g, '');
      }
    }
  }
  return { frontmatter, body };
}

function parseMarkdownSections(markdown: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const lines = markdown.split('\n');
  let currentSection = '__intro__';
  let currentLines: string[] = [];

  for (const line of lines) {
    const headingMatch = line.match(/^##\s+(.+)$/);
    if (headingMatch) {
      sections[currentSection.toLowerCase().trim()] = currentLines.join('\n').trim();
      currentSection = headingMatch[1].trim();
      currentLines = [];
    } else {
      currentLines.push(line);
    }
  }
  sections[currentSection.toLowerCase().trim()] = currentLines.join('\n').trim();
  return sections;
}

export function buildContent() {
  console.log(
    '[content:build] Memulai build konten lengkap (kompilasi, validasi, indeks MiniSearch, dan manifest)...'
  );

  const rootDir = process.cwd();
  const contentDir = path.resolve(rootDir, 'content');
  const configDir = path.join(contentDir, 'config');
  const metaDir = path.join(contentDir, 'meta');
  const modulesDir = path.join(contentDir, 'modules');
  const topicsDir = path.join(contentDir, 'topics');
  const questionsDir = path.join(contentDir, 'questions');
  const figuralDir = path.join(contentDir, 'figural');

  // Folder output
  const publicContentDir = path.resolve(rootDir, 'public', 'content');
  const distContentDir = path.resolve(rootDir, 'dist', 'content');

  const publicCDir = path.join(publicContentDir, 'c');
  const distCDir = path.join(distContentDir, 'c');

  // Bersihkan chunk lama agar tidak menumpuk
  if (fs.existsSync(publicCDir)) fs.rmSync(publicCDir, { recursive: true, force: true });
  if (fs.existsSync(distCDir)) fs.rmSync(distCDir, { recursive: true, force: true });

  fs.mkdirSync(publicCDir, { recursive: true });
  fs.mkdirSync(distCDir, { recursive: true });

  const manifestFiles: ManifestFile[] = [];

  // Helper untuk menyimpan chunk ber-hash ke public/content dan dist/content
  function writeChunkFile(
    filename: string,
    contentBuffer: Buffer | string,
    kind: ManifestFile['kind'],
    extra?: { module_id?: string; topic_id?: string }
  ): { hash8: string; relPath: string } {
    const buffer = Buffer.isBuffer(contentBuffer)
      ? contentBuffer
      : Buffer.from(contentBuffer, 'utf-8');
    const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
    const hash8 = sha256.slice(0, 8);
    const chunkFileName = `${hash8}.${filename}`;
    const relPath = `c/${chunkFileName}`;

    fs.writeFileSync(path.join(publicCDir, chunkFileName), buffer);
    fs.writeFileSync(path.join(distCDir, chunkFileName), buffer);

    manifestFiles.push({
      path: relPath,
      bytes: buffer.length,
      sha256,
      kind,
      ...(extra?.module_id ? { module_id: extra.module_id } : {}),
      ...(extra?.topic_id ? { topic_id: extra.topic_id } : {}),
    });

    return { hash8, relPath };
  }

  // 1. Muat modules.json dan topics.json
  const modulesCatalog: ModuleCatalogEntry[] = JSON.parse(
    fs.readFileSync(path.join(configDir, 'modules.json'), 'utf-8')
  );
  const topicsCatalog: TopicCatalogEntry[] = JSON.parse(
    fs.readFileSync(path.join(configDir, 'topics.json'), 'utf-8')
  );

  const topicToModule = new Map<string, string>();
  for (const t of topicsCatalog) {
    topicToModule.set(t.topic_id, t.module_id);
  }

  // 2. Kompilasi Modul (ModuleContent)
  const compiledModules: ModuleContent[] = [];
  for (const mod of modulesCatalog) {
    const modFilePath = path.join(modulesDir, `${mod.module_id}.md`);
    let introHtml = '';
    if (fs.existsSync(modFilePath)) {
      const raw = fs.readFileSync(modFilePath, 'utf-8');
      const { body } = parseFrontmatterAndBody(raw);
      introHtml = renderMarkdown(body);
    } else {
      introHtml = renderMarkdown(`> ${mod.description}`);
    }

    const modContent: ModuleContent = {
      module_id: mod.module_id,
      title: mod.title,
      intro_html: introHtml,
      extras: [],
      sources: [
        {
          title: `Research Pack ${mod.source_chapter}`,
          url: null,
          accessed_at: null,
          research_anchor: mod.source_chapter,
        },
      ],
      confidence: 'verified',
      last_verified: '2026-11-06',
      uncertainty_ids: [],
    };
    v.parse(ModuleContentSchema, modContent);
    compiledModules.push(modContent);

    // Tulis chunk modul individual
    writeChunkFile(`module.${mod.module_id}.json`, JSON.stringify(modContent), 'modules', {
      module_id: mod.module_id,
    });
  }

  // Tulis chunk seluruh katalog modul
  writeChunkFile('modules.json', JSON.stringify(compiledModules), 'modules');

  // 3. Kompilasi Topik (TopicContent)
  const compiledTopics: TopicContent[] = [];
  for (const top of topicsCatalog) {
    const topicFilePath = path.join(topicsDir, top.module_id, `${top.topic_id}.md`);
    let sections: Record<string, string> = {};
    let frontmatter: Record<string, unknown> = {};

    if (fs.existsSync(topicFilePath)) {
      const raw = fs.readFileSync(topicFilePath, 'utf-8');
      const parsed = parseFrontmatterAndBody(raw);
      frontmatter = parsed.frontmatter;
      sections = parseMarkdownSections(parsed.body);
    }

    const workedExampleIds = (frontmatter.worked_example_ids as string[]) || [
      `q-${top.topic_id}-901`,
      `q-${top.topic_id}-902`,
      `q-${top.topic_id}-903`,
    ];
    const masteryQuizIds = (frontmatter.mastery_quiz_ids as string[]) || [
      `q-${top.topic_id}-911`,
      `q-${top.topic_id}-912`,
      `q-${top.topic_id}-913`,
      `q-${top.topic_id}-914`,
      `q-${top.topic_id}-915`,
    ];

    const topicContent: TopicContent = {
      topic_id: top.topic_id,
      module_id: top.module_id,
      title: top.title,
      order: top.order,
      scope: top.scope,
      subtest: top.subtest,
      tiu_area: top.tiu_area,
      est_minutes: top.est_minutes,
      prerequisites: top.prerequisites,
      confidence: 'verified',
      last_verified: '2026-11-06',
      components: {
        learning_objectives: renderMarkdown(
          sections['tujuan belajar'] || `Memahami prinsip dasar ${top.title}`
        ),
        prerequisites: renderMarkdown(sections['prasyarat'] || 'Tidak ada prasyarat khusus.'),
        explanation: renderMarkdown(
          sections['penjelasan dari nol'] || `Materi komprehensif untuk ${top.title}.`
        ),
        key_facts: renderMarkdown(
          sections['fakta, rumus, dan aturan kunci'] || `Fakta kunci terkait ${top.title}.`
        ),
        worked_example_ids: workedExampleIds,
        traps: renderMarkdown(
          sections['pola soal dan jebakan'] || 'Waspadai opsi pengecoh dan generalisasi.'
        ),
        mastery_quiz_ids: masteryQuizIds,
        sources: [
          {
            title: `Research Pack ${top.source_chapter}`,
            url: null,
            accessed_at: null,
            research_anchor: `${top.source_chapter}#${top.source_section}`,
          },
        ],
      },
      extras: [],
      glossary_term_ids: [],
      uncertainty_ids: [],
      source_chapter: top.source_chapter,
      source_section: top.source_section,
    };

    v.parse(TopicContentSchema, topicContent);
    compiledTopics.push(topicContent);

    // Tulis chunk topik individual
    writeChunkFile(`topic.${top.topic_id}.json`, JSON.stringify(topicContent), 'topics', {
      module_id: top.module_id,
      topic_id: top.topic_id,
    });
  }

  // Tulis chunk seluruh katalog topik
  writeChunkFile('topics.json', JSON.stringify(compiledTopics), 'topics');

  // 4. Kompilasi Soal (QuestionCompiled) dan Indeks Soal (QuestionIndexEntry)
  const allQuestionSources: QuestionSource[] = [];
  if (fs.existsSync(questionsDir)) {
    for (const f of fs.readdirSync(questionsDir).filter((x) => x.endsWith('.json'))) {
      const list: QuestionSource[] = JSON.parse(
        fs.readFileSync(path.join(questionsDir, f), 'utf-8')
      );
      allQuestionSources.push(...list);
    }
  }

  // Kelompokkan per topic_id
  const questionsByTopic = new Map<string, QuestionSource[]>();
  for (const q of allQuestionSources) {
    const list = questionsByTopic.get(q.topic_id) || [];
    list.push(q);
    questionsByTopic.set(q.topic_id, list);
  }

  const qindexEntries: QuestionIndexEntry[] = [];
  const questionCounts = {
    skd_twk: 0,
    skd_tiu_verbal: 0,
    skd_tiu_numerik: 0,
    skd_tiu_figural: 0,
    skd_tkp: 0,
    skb_it: 0,
    panduan: 0,
  };

  for (const [topicId, qSources] of questionsByTopic.entries()) {
    const compiledQuestions: QuestionCompiled[] = [];

    for (const q of qSources) {
      // Hitung counts
      if (q.subtest === 'twk') questionCounts.skd_twk++;
      else if (q.subtest === 'tiu') {
        if (q.tiu_area === 'verbal') questionCounts.skd_tiu_verbal++;
        else if (q.tiu_area === 'numerik') questionCounts.skd_tiu_numerik++;
        else if (q.tiu_area === 'figural') questionCounts.skd_tiu_figural++;
      } else if (q.subtest === 'tkp') questionCounts.skd_tkp++;
      else if (q.subtest === 'skb_it') questionCounts.skb_it++;
      else questionCounts.panduan++;

      const compiled: QuestionCompiled = {
        question_id: q.question_id,
        topic_id: q.topic_id,
        scope: q.scope,
        subtest: q.subtest,
        tiu_area: q.tiu_area,
        subtopic: q.subtopic,
        difficulty: q.difficulty,
        usage: q.usage,
        scoring_model: q.scoring_model,
        origin: q.origin,
        stem_html: renderMarkdown(q.stem),
        stem_figure: q.stem_figure ?? null,
        figure_url: q.stem_figure ? q.stem_figure.svg_path : null,
        options: q.options.map((opt) => ({
          option_id: opt.option_id,
          text_html: renderMarkdown(opt.text),
          figure: opt.figure ?? null,
          figure_url: opt.figure ? opt.figure.svg_path : null,
          score: opt.score,
          value: opt.value ?? null,
        })),
        options_order: q.options_order,
        answer_key: q.answer_key,
        explanation: {
          summary_html: renderMarkdown(q.explanation.summary),
          steps_html: q.explanation.steps
            ? q.explanation.steps.map((s) => renderMarkdown(s))
            : undefined,
          per_option_html: Object.fromEntries(
            Object.entries(q.explanation.per_option).map(([optId, text]) => [
              optId,
              renderMarkdown(text),
            ])
          ),
          pitfall_html: q.explanation.pitfall ? renderMarkdown(q.explanation.pitfall) : null,
        },
        target_seconds: q.target_seconds ?? null,
        tags: q.tags,
        regulation_dependent: q.regulation_dependent,
        regulation_year: q.regulation_year ?? null,
        tkp_meta: q.tkp_meta ?? null,
        figural_meta: q.figural_meta ?? null,
        verification: q.verification,
        source_refs: q.source_refs,
        confidence: q.confidence,
        last_verified: q.last_verified,
        revision: q.revision,
        key_revision: q.key_revision,
      };

      v.parse(QuestionCompiledSchema, compiled);
      compiledQuestions.push(compiled);
    }

    // Tulis chunk soal untuk topic_id ini
    const { relPath } = writeChunkFile(
      `questions.${topicId}.json`,
      JSON.stringify(compiledQuestions),
      'questions',
      { topic_id: topicId, module_id: topicToModule.get(topicId) }
    );

    // Buat index entry untuk masing-masing soal
    for (const q of compiledQuestions) {
      const entry: QuestionIndexEntry = {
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
        chunk: relPath,
      };
      v.parse(QuestionIndexEntrySchema, entry);
      qindexEntries.push(entry);
    }
  }

  // Tulis qindex.json
  writeChunkFile('qindex.json', JSON.stringify(qindexEntries), 'qindex');

  // 5. Salin dan Index SVG Figural
  if (fs.existsSync(figuralDir)) {
    for (const svgFile of fs.readdirSync(figuralDir).filter((x) => x.endsWith('.svg'))) {
      const svgBuffer = fs.readFileSync(path.join(figuralDir, svgFile));
      writeChunkFile(svgFile, svgBuffer, 'figural');
    }
  }

  // 6. Kompilasi Meta
  const metaObject: Record<string, unknown> = {};
  for (const metaName of [
    'glossary.json',
    'faq.json',
    'info-seed.json',
    'formations-seed.json',
    'retired-ids.json',
  ]) {
    const metaPath = path.join(metaDir, metaName);
    if (fs.existsSync(metaPath)) {
      metaObject[metaName.replace('.json', '')] = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
    }
  }

  const checklistsDir = path.join(metaDir, 'checklists');
  if (fs.existsSync(checklistsDir)) {
    const checklists: unknown[] = [];
    for (const f of fs.readdirSync(checklistsDir).filter((x) => x.endsWith('.json'))) {
      checklists.push(JSON.parse(fs.readFileSync(path.join(checklistsDir, f), 'utf-8')));
    }
    metaObject.checklists = checklists;
  }

  const plansDir = path.join(metaDir, 'plan-templates');
  if (fs.existsSync(plansDir)) {
    const plans: unknown[] = [];
    for (const f of fs.readdirSync(plansDir).filter((x) => x.endsWith('.json'))) {
      plans.push(JSON.parse(fs.readFileSync(path.join(plansDir, f), 'utf-8')));
    }
    metaObject.plans = plans;
  }

  writeChunkFile('meta.json', JSON.stringify(metaObject), 'meta');

  // 7. Kompilasi Config
  const configObject: Record<string, unknown> = {};
  const examProfilesDir = path.join(configDir, 'exam-profiles');
  if (fs.existsSync(examProfilesDir)) {
    const profiles: unknown[] = [];
    for (const f of fs.readdirSync(examProfilesDir).filter((x) => x.endsWith('.json'))) {
      profiles.push(JSON.parse(fs.readFileSync(path.join(examProfilesDir, f), 'utf-8')));
    }
    configObject.exam_profiles = profiles;
  }

  const skbProfilesDir = path.join(configDir, 'skb-profiles');
  if (fs.existsSync(skbProfilesDir)) {
    const skbProfiles: unknown[] = [];
    for (const f of fs.readdirSync(skbProfilesDir).filter((x) => x.endsWith('.json'))) {
      skbProfiles.push(JSON.parse(fs.readFileSync(path.join(skbProfilesDir, f), 'utf-8')));
    }
    configObject.skb_profiles = skbProfiles;
  }

  const posMapPath = path.join(configDir, 'position-topic-map.json');
  if (fs.existsSync(posMapPath)) {
    configObject.position_topic_map = JSON.parse(fs.readFileSync(posMapPath, 'utf-8'));
  }

  writeChunkFile('config.json', JSON.stringify(configObject), 'config');

  // 7b. Labs SKB IT (F-06, Bab 9 & 10)
  let compiledLabs: LabSource[] = [];
  const labsSourcePath = path.join(contentDir, 'labs', 'labs.json');
  if (fs.existsSync(labsSourcePath)) {
    compiledLabs = JSON.parse(fs.readFileSync(labsSourcePath, 'utf-8'));
    writeChunkFile('labs.json', JSON.stringify(compiledLabs, null, 2), 'meta');
  }

  // 8. Pembentukan Index MiniSearch (Offline Pre-built)
  const miniSearch = new MiniSearch({
    fields: ['title', 'text'],
    storeFields: ['title', 'module_id', 'topic_id', 'kind'],
    searchOptions: {
      prefix: true,
      fuzzy: 0.2,
    },
  });

  const searchDocs: {
    id: string;
    title: string;
    text: string;
    module_id?: string;
    topic_id?: string;
    kind: string;
  }[] = [];

  // Index Topik
  for (const top of compiledTopics) {
    searchDocs.push({
      id: `top-${top.topic_id}`,
      title: top.title,
      text: `${top.title} ${top.components.explanation} ${top.components.key_facts} ${top.components.traps}`,
      module_id: top.module_id,
      topic_id: top.topic_id,
      kind: 'topik',
    });
  }

  // Index Glosarium
  if (Array.isArray(metaObject.glossary)) {
    for (const g of metaObject.glossary as {
      term_id: string;
      term: string;
      definition: string;
    }[]) {
      searchDocs.push({
        id: `glossary-${g.term_id}`,
        title: g.term,
        text: `${g.term} ${g.definition}`,
        kind: 'glosarium',
      });
    }
  }

  // Index FAQ
  if (Array.isArray(metaObject.faq)) {
    for (const f of metaObject.faq as { faq_id: string; question: string; answer: string }[]) {
      searchDocs.push({
        id: `faq-${f.faq_id}`,
        title: f.question,
        text: `${f.question} ${f.answer}`,
        kind: 'faq',
      });
    }
  }

  // Index Labs
  for (const lab of compiledLabs) {
    searchDocs.push({
      id: `lab-${lab.lab_id}`,
      title: lab.title,
      text: `${lab.title} ${lab.scenario} ${lab.steps.join(' ')} ${lab.deliverables.join(' ')}`,
      topic_id: lab.topic_id,
      kind: 'lab',
    });
  }

  miniSearch.addAll(searchDocs);
  const serializedSearch = JSON.stringify(miniSearch.toJSON());
  writeChunkFile('search.json', serializedSearch, 'search');

  // 9. Kompilasi Manifest
  let retiredIds: string[] = [];
  const retiredPath = path.join(metaDir, 'retired-ids.json');
  if (fs.existsSync(retiredPath)) {
    retiredIds = JSON.parse(fs.readFileSync(retiredPath, 'utf-8'));
  }

  const manifest: ContentManifest = {
    content_version: `2026.11.08+${crypto.randomBytes(4).toString('hex')}`,
    content_schema_version: 1,
    min_app_version: '0.1.0',
    built_at: new Date().toISOString(),
    files: manifestFiles,
    counts: {
      modules: compiledModules.length,
      topics: compiledTopics.length,
      questions: questionCounts,
      flashcards: 0,
      labs: compiledLabs.length,
    },
    retired_ids: retiredIds,
  };

  v.parse(ContentManifestSchema, manifest);

  const manifestStr = JSON.stringify(manifest, null, 2);
  fs.writeFileSync(path.join(publicContentDir, 'manifest.json'), manifestStr, 'utf-8');
  fs.writeFileSync(path.join(distContentDir, 'manifest.json'), manifestStr, 'utf-8');

  console.log(`[content:build] ✓ Berhasil kompilasi ${manifestFiles.length} berkas chunk.`);
  console.log(
    `[content:build] ✓ Berhasil menulis manifest.json (${compiledModules.length} modul, ${compiledTopics.length} topik, ${allQuestionSources.length} butir soal).`
  );
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('build-content.ts')
) {
  buildContent();
}
