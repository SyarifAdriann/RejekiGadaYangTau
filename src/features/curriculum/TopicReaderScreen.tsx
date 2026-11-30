import { JSX } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import type { TopicContent, QuestionCompiled } from '../../schema/content';
import { getTopicProgress, saveTopicProgress } from '../../data/repositories';
import type { TopicProgress } from '../../schema/user-data';
import { ContentHtml } from '../../ui/ContentHtml';
import { ConfidenceBadge } from '../../ui/ConfidenceBadge';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';

export interface TopicReaderScreenProps {
  moduleId: string;
  topicId: string;
}

export function TopicReaderScreen({ moduleId, topicId }: TopicReaderScreenProps): JSX.Element {
  const [topic, setTopic] = useState<TopicContent | null>(null);
  const [workedExamples, setWorkedExamples] = useState<QuestionCompiled[]>([]);
  const [revealedSolutions, setRevealedSolutions] = useState<Set<string>>(new Set());
  const [progress, setProgress] = useState<TopicProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [top, questions, prog] = await Promise.all([
          contentClient.getTopic(topicId),
          contentClient.getQuestionsForTopic(topicId),
          getTopicProgress(topicId),
        ]);
        setTopic(top);
        setProgress(prog);

        // Filter worked examples (komponen 5: 901..909)
        const examples = questions.filter((q) => q.usage === 'example');
        setWorkedExamples(examples);

        // Update progress ke 'sedang_dipelajari' jika sebelumnya 'belum_mulai'
        if (!prog || prog.status === 'belum_mulai') {
          const newProg: TopicProgress = {
            topic_id: topicId,
            module_id: moduleId,
            status: 'sedang_dipelajari',
            last_component: 'intro',
            scroll_anchor: 'top',
            started_at: prog?.started_at ?? Date.now(),
            mastered_at: prog?.mastered_at ?? null,
            skipped_at: prog?.skipped_at ?? null,
            mastery_attempts: prog?.mastery_attempts ?? [],
            best_mastery: prog?.best_mastery ?? null,
            updated_at: Date.now(),
          };
          await saveTopicProgress(newProg);
          setProgress(newProg);
        }
      } catch (err) {
        console.error('Gagal memuat topik:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [moduleId, topicId]);

  const toggleSolution = (qId: string) => {
    setRevealedSolutions((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p>Memuat materi topik...</p>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-xl font-bold">Topik Tidak Ditemukan</h1>
        <p className="mt-2 text-muted">Topik '{topicId}' tidak ditemukan.</p>
        <a href="#/belajar" className="btn btn-primary mt-4 inline-block">
          Kembali
        </a>
      </div>
    );
  }

  return (
    <div className="topic-reader space-y-8 max-w-4xl mx-auto pb-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex items-center gap-2">
          <li>
            <a href="#/belajar" className="hover:underline">
              Kurikulum
            </a>
          </li>
          <li>/</li>
          <li>
            <a href={`#/belajar/${moduleId}`} className="hover:underline">
              {moduleId}
            </a>
          </li>
          <li>/</li>
          <li className="text-text font-medium" aria-current="page">
            {topic.title}
          </li>
        </ol>
      </nav>

      {/* Header Topik */}
      <header className="topic-header space-y-3 border-b pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <ConfidenceBadge level={topic.confidence} />
          <span className="text-xs text-muted">Diperiksa: {topic.last_verified}</span>
          <span className="text-xs text-muted">•</span>
          <span className="text-xs text-muted">Estimasi: {topic.est_minutes} menit</span>
        </div>
        <h1 className="text-3xl font-extrabold text-text">{topic.title}</h1>
        {progress && (
          <div className="text-xs font-medium text-muted">
            Status:{' '}
            <span className="text-primary capitalize">{progress.status.replace('_', ' ')}</span>
            {progress.best_mastery &&
              ` (Skor Terbaik: ${progress.best_mastery.correct}/${progress.best_mastery.of})`}
          </div>
        )}
      </header>

      {/* Komponen 1: Tujuan Belajar */}
      <section className="component-learning-objectives card p-6 bg-surface">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>🎯</span> Tujuan Belajar
        </h2>
        <div className="prose">
          <ContentHtml html={topic.components.learning_objectives} />
        </div>
      </section>

      {/* Komponen 2: Prasyarat */}
      <section className="component-prerequisites card p-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>📋</span> Prasyarat Pengetahuan
        </h2>
        <div className="prose">
          <ContentHtml html={topic.components.prerequisites} />
        </div>
      </section>

      {/* Komponen 3: Penjelasan Dari Nol */}
      <section className="component-explanation card p-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>💡</span> Penjelasan dari Nol
        </h2>
        <div className="prose">
          <ContentHtml html={topic.components.explanation} />
        </div>
      </section>

      {/* Komponen 4: Fakta, Rumus, dan Aturan Kunci */}
      <section className="component-key-facts card p-6 bg-primary-soft">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>🔑</span> Fakta, Rumus, dan Aturan Kunci
        </h2>
        <div className="prose">
          <ContentHtml html={topic.components.key_facts} />
        </div>
      </section>

      {/* Komponen 5: Contoh Soal Berpembahasan (F02-AC7) */}
      <section className="component-worked-examples space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span>📝</span> Contoh Soal Berpembahasan ({workedExamples.length} butir)
        </h2>
        <div className="space-y-4">
          {workedExamples.map((ex, idx) => {
            const isRevealed = revealedSolutions.has(ex.question_id);
            return (
              <Card key={ex.question_id} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase text-muted tracking-wide">
                    Contoh {idx + 1}
                  </span>
                  <span className="text-xs text-muted">ID: {ex.question_id}</span>
                </div>

                <div className="stem-text mb-4 prose">
                  <ContentHtml html={ex.stem_html} />
                </div>

                {/* Opsi Jawaban */}
                <div className="options-list space-y-2 mb-4">
                  {ex.options.map((opt) => (
                    <div
                      key={opt.option_id}
                      className={`p-3 rounded border flex items-start gap-3 ${
                        isRevealed && opt.option_id === ex.answer_key
                          ? 'border-success bg-success-bg font-medium'
                          : 'bg-surface'
                      }`}
                    >
                      <span className="font-bold uppercase text-sm w-5">{opt.option_id}.</span>
                      <div className="text-sm prose flex-1">
                        <ContentHtml html={opt.text_html} />
                      </div>
                      {isRevealed && opt.option_id === ex.answer_key && (
                        <span className="badge badge-success text-xs">Kunci Jawaban</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Tombol Lihat Pembahasan */}
                <div className="mt-4 border-t pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleSolution(ex.question_id)}
                  >
                    {isRevealed ? 'Sembunyikan Pembahasan ▲' : 'Lihat Pembahasan ▼'}
                  </Button>

                  {isRevealed && (
                    <div className="solution-panel mt-4 p-4 rounded bg-surface border">
                      <h4 className="font-bold text-sm text-success mb-2">
                        Kunci: {ex.answer_key.toUpperCase()}
                      </h4>
                      <div className="prose text-sm mb-3">
                        <ContentHtml html={ex.explanation.summary_html} />
                      </div>
                      {ex.explanation.steps_html && ex.explanation.steps_html.length > 0 && (
                        <div className="steps-list mt-2 space-y-1">
                          <p className="font-semibold text-xs text-muted uppercase">
                            Langkah Pengerjaan:
                          </p>
                          <ol className="list-decimal pl-5 text-sm space-y-1">
                            {ex.explanation.steps_html.map((stepHtml, sIdx) => (
                              <li key={sIdx}>
                                <ContentHtml html={stepHtml} />
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Komponen 6: Pola Soal dan Jebakan */}
      <section className="component-traps card p-6 border-danger bg-surface">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2 text-danger">
          <span>⚠️</span> Pola Soal dan Jebakan Khas
        </h2>
        <div className="prose">
          <ContentHtml html={topic.components.traps} />
        </div>
      </section>

      {/* Catatan: Komponen 7 (SPEC bank soal) TIDAK ditampilkan ke pengguna per F02-AC1 */}

      {/* Komponen 8: Kuis Penguasaan (CTA) */}
      <section className="component-mastery-cta card p-6 text-center bg-primary-soft border-primary">
        <h2 className="text-xl font-bold mb-2">Siap Menguji Pemahamanmu?</h2>
        <p className="text-sm text-muted max-w-lg mx-auto mb-4">
          Kerjakan Kuis Penguasaan (5 butir soal). Dapatkan minimal 4 benar (80%) untuk membuka
          topik berikutnya dan menandai materi ini <strong>Dikuasai</strong>.
        </p>
        <a
          href={`#/belajar/${moduleId}/${topicId}/kuis`}
          className="btn btn-primary inline-block px-6 py-3 font-semibold text-base"
        >
          Mulai Kuis Penguasaan (5 Soal) →
        </a>
      </section>

      {/* Komponen 9: Sumber, Tanggal Akses, dan Keyakinan (F02-AC2) */}
      <footer className="component-sources card p-4 text-xs text-muted border">
        <h3 className="font-semibold text-sm text-text mb-1">
          Sumber Referensi & Integritas Konten
        </h3>
        <ul className="space-y-1 list-disc pl-4">
          {topic.components.sources.map((s, idx) => (
            <li key={idx}>
              <span>{s.title}</span>
              {s.research_anchor && <span className="ml-1 text-muted">({s.research_anchor})</span>}
              {s.url && (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 text-primary underline"
                >
                  [Buka Sumber Resmi]
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-muted">
          Terakhir diverifikasi terhadap regulasi resmi: <strong>{topic.last_verified}</strong>.
        </p>
      </footer>
    </div>
  );
}
