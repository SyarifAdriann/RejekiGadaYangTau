import fs from 'node:fs';
import path from 'node:path';

export function contentStatus() {
  console.log('[content:status] Menghitung status konten...');
  const configDir = path.resolve(process.cwd(), 'content', 'config');
  const modulesFile = path.join(configDir, 'modules.json');
  const topicsFile = path.join(configDir, 'topics.json');

  let moduleCount = 0;
  let topicCount = 0;

  if (fs.existsSync(modulesFile)) {
    moduleCount = JSON.parse(fs.readFileSync(modulesFile, 'utf-8')).length;
  }
  if (fs.existsSync(topicsFile)) {
    topicCount = JSON.parse(fs.readFileSync(topicsFile, 'utf-8')).length;
  }

  const status = {
    modules: moduleCount,
    topics: topicCount,
    timestamp: new Date().toISOString(),
  };

  console.log(`[content:status] Modul: ${moduleCount}, Topik: ${topicCount}`);
  return status;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('content-status.ts')) {
  contentStatus();
}
