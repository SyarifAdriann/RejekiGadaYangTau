import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export function buildContent() {
  console.log('[content:build] Memulai build konten...');
  const distContentDir = path.resolve(process.cwd(), 'dist', 'content');
  const cDir = path.join(distContentDir, 'c');
  fs.mkdirSync(cDir, { recursive: true });

  const configDir = path.resolve(process.cwd(), 'content', 'config');
  const modulesPath = path.join(configDir, 'modules.json');
  const topicsPath = path.join(configDir, 'topics.json');

  const files: { path: string; bytes: number; sha256: string; kind: 'config' | 'modules' | 'topics' }[] = [];

  if (fs.existsSync(modulesPath)) {
    const content = fs.readFileSync(modulesPath);
    const sha = crypto.createHash('sha256').update(content).digest('hex');
    const hash8 = sha.slice(0, 8);
    const dest = path.join(cDir, `${hash8}.modules.json`);
    fs.writeFileSync(dest, content);
    files.push({
      path: `c/${hash8}.modules.json`,
      bytes: content.length,
      sha256: sha,
      kind: 'modules',
    });
  }

  if (fs.existsSync(topicsPath)) {
    const content = fs.readFileSync(topicsPath);
    const sha = crypto.createHash('sha256').update(content).digest('hex');
    const hash8 = sha.slice(0, 8);
    const dest = path.join(cDir, `${hash8}.topics.json`);
    fs.writeFileSync(dest, content);
    files.push({
      path: `c/${hash8}.topics.json`,
      bytes: content.length,
      sha256: sha,
      kind: 'topics',
    });
  }

  const manifest = {
    content_version: `2026.11.08+${crypto.randomBytes(4).toString('hex')}`,
    content_schema_version: 1,
    min_app_version: '0.1.0',
    built_at: new Date().toISOString(),
    files,
    counts: {
      modules: 12,
      topics: 48,
      questions: {
        skd_twk: 0,
        skd_tiu_verbal: 0,
        skd_tiu_numerik: 0,
        skd_tiu_figural: 0,
        skd_tkp: 0,
        skb_it: 0,
        panduan: 0,
      },
      flashcards: 0,
      labs: 0,
    },
    retired_ids: [],
  };

  fs.writeFileSync(
    path.join(distContentDir, 'manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf-8'
  );

  console.log(`[content:build] Berhasil membuat artefak konten dan manifest.json`);
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('build-content.ts')) {
  buildContent();
}
