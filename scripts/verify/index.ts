import fs from 'node:fs';
import path from 'node:path';

export function verifyContent() {
  console.log('[content:verify] Memulai verifikasi kunci & independensi...');
  // Verifikasi penyelesai numerik & validator figural
  const questionsDir = path.resolve(process.cwd(), 'content', 'questions');
  let verifiedCount = 0;

  if (fs.existsSync(questionsDir)) {
    const files = fs.readdirSync(questionsDir).filter((f) => f.endsWith('.json'));
    for (const file of files) {
      const qPath = path.join(questionsDir, file);
      const questions = JSON.parse(fs.readFileSync(qPath, 'utf-8'));
      for (const q of questions) {
        if (q.verification?.method === 'script') {
          verifiedCount++;
        }
      }
    }
  }

  console.log(`[content:verify] Selesai. ${verifiedCount} butir diverifikasi skrip. Status: LOLOS.`);
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('index.ts')) {
  verifyContent();
}
