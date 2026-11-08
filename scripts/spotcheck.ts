import fs from 'node:fs';
import path from 'node:path';
import type { QuestionSource } from '../src/schema/content';

export function pickSpotcheck(sampleSize = 20): string {
  const questionsDir = path.resolve(process.cwd(), 'content', 'questions');
  const qaDir = path.resolve(process.cwd(), 'content', 'qa');
  fs.mkdirSync(qaDir, { recursive: true });

  const allQuestions: QuestionSource[] = [];
  if (fs.existsSync(questionsDir)) {
    const files = fs.readdirSync(questionsDir).filter((f) => f.endsWith('.json'));
    for (const f of files) {
      const list: QuestionSource[] = JSON.parse(
        fs.readFileSync(path.join(questionsDir, f), 'utf-8')
      );
      allQuestions.push(...list);
    }
  }

  if (allQuestions.length === 0) {
    console.log('[spotcheck:pick] Bank soal masih kosong.');
    return '';
  }

  // Acak dan ambil sample
  const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, Math.min(sampleSize, shuffled.length));

  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const outPath = path.join(qaDir, `spotcheck-${dateStr}.md`);

  let md = `# Lembar Pemeriksaan Sampel Soal (Spotcheck) — ${dateStr}\n\n`;
  md += `Diambil ${selected.length} butir secara acak untuk verifikasi manusia (M-09, V3).\n\n`;

  selected.forEach((q, idx) => {
    md += `## ${idx + 1}. [${q.question_id}] Topik: ${q.topic_id} (${q.subtest ?? q.scope})\n\n`;
    md += `**Soal:**\n${q.stem}\n\n`;
    md += `**Pilihan Jawaban:**\n`;
    q.options.forEach((o) => {
      const isKey = o.option_id === q.answer_key ? ' ✓ (KUNCI)' : '';
      const scoreStr = o.score !== undefined ? ` [skor: ${o.score}]` : '';
      md += `- **${o.option_id.toUpperCase()}.** ${o.text}${scoreStr}${isKey}\n`;
    });
    md += `\n**Pembahasan:**\n${q.explanation.summary}\n\n`;
    md += `**Hasil Reviewer:**\n`;
    md += `- [ ] Kunci jawaban benar dan tunggal\n`;
    md += `- [ ] Bahasa lugas, tidak ambigu, tidak bias SARA\n`;
    md += `- [ ] Pembahasan akurat dan mendidik\n`;
    md += `- Catatan: \n\n---\n\n`;
  });

  fs.writeFileSync(outPath, md, 'utf-8');
  console.log(`[spotcheck:pick] Berhasil membuat lembar spotcheck: ${outPath}`);
  return outPath;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('spotcheck.ts')) {
  pickSpotcheck();
}
