import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getAllSrsItems, saveSrsItem, getSettings } from '../../data/repositories';
import { contentClient } from '../../content-loader/client';
import { reviewSrsItem, getDueSrsQueue } from '../../engine/srs';
import { ContentHtml } from '../../ui/ContentHtml';
import type { SrsItem } from '../../schema/user-data';
import type { QuestionCompiled } from '../../schema/content';

export function FlashcardScreen(): JSX.Element {
  const [loading, setLoading] = useState(true);
  const [dueQueue, setDueQueue] = useState<SrsItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionCompiled | null>(null);
  const [finished, setFinished] = useState(false);
  const [totalReviewed, setTotalReviewed] = useState(0);

  useEffect(() => {
    async function loadSrs() {
      try {
        setLoading(true);
        const [allItems, settings] = await Promise.all([getAllSrsItems(), getSettings()]);

        const queue = getDueSrsQueue(allItems, {}, settings.max_reviews_per_day);
        setDueQueue(queue);

        if (queue.length > 0) {
          await loadQuestionForIndex(queue, 0);
        }
      } catch (err) {
        console.error('Gagal memuat antrean SRS:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSrs();
  }, []);

  async function loadQuestionForIndex(queue: SrsItem[], idx: number) {
    if (idx >= queue.length) {
      setFinished(true);
      return;
    }
    const item = queue[idx];
    setRevealed(false);
    try {
      const questions = await contentClient.getQuestionsForTopic(item.topic_id);
      const q = questions.find((x) => x.question_id === item.ref_id) ?? null;
      setCurrentQuestion(q);
    } catch {
      setCurrentQuestion(null);
    }
  }

  async function handleGrade(grade: 0 | 1 | 2 | 3) {
    if (currentIndex >= dueQueue.length) return;
    const currentItem = dueQueue[currentIndex];
    const updated = reviewSrsItem(currentItem, grade);
    await saveSrsItem(updated);

    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    setTotalReviewed((prev) => prev + 1);

    if (nextIndex < dueQueue.length) {
      await loadQuestionForIndex(dueQueue, nextIndex);
    } else {
      setFinished(true);
    }
  }

  if (loading) {
    return (
      <div className="container-app py-12 text-center text-muted">
        <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4" />
        <p>Memuat kartu ulangan berjarak...</p>
      </div>
    );
  }

  return (
    <div className="container-app py-8 space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text">Ulangan Harian (Spaced Repetition)</h1>
        <p className="text-sm text-muted mt-1">
          Pengulangan berjarak berbasis algoritma SM-2 untuk memperkuat ingatan jangka panjang.
        </p>
      </div>

      {dueQueue.length === 0 || finished ? (
        <div className="p-8 rounded-2xl bg-surface border border-border text-center space-y-4">
          <div className="text-4xl">🎉</div>
          <h2 className="text-lg font-bold text-text">Selesai untuk Hari Ini!</h2>
          <p className="text-xs text-muted max-w-md mx-auto">
            {totalReviewed > 0
              ? `Kamu telah meninjau ${totalReviewed} butir ulangan hari ini. Kartu berikutnya akan dijadwalkan secara otomatis.`
              : 'Tidak ada kartu atau butir soal yang jatuh tempo untuk diulang hari ini.'}
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <a
              href="#/analitik"
              className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold"
            >
              Kembali ke Dasbor
            </a>
            <a
              href="#/latihan"
              className="px-4 py-2 rounded-xl border border-border bg-surface text-text text-xs font-semibold hover:bg-hover"
            >
              Latihan Soal Baru
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Progress */}
          <div className="flex justify-between items-center text-xs text-muted">
            <span>
              Kartu {currentIndex + 1} dari {dueQueue.length}
            </span>
            <span>Jatuh tempo: Hari ini</span>
          </div>
          <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-primary h-full transition-all"
              style={{ width: `${Math.round((currentIndex / dueQueue.length) * 100)}%` }}
            />
          </div>

          {/* Flashcard Box */}
          <div className="p-6 rounded-2xl bg-surface border border-border shadow-sm space-y-6">
            <div className="flex justify-between items-center text-xs text-muted pb-3 border-b border-border">
              <span className="font-semibold text-text uppercase">
                {currentQuestion?.subtest ?? dueQueue[currentIndex].topic_id}
              </span>
              <span className="text-[11px]">
                Interval saat ini: {dueQueue[currentIndex].interval_days} hari
              </span>
            </div>

            {/* Pertanyaan */}
            <div className="text-sm text-text leading-relaxed font-medium">
              {currentQuestion?.stem_html ? (
                <ContentHtml html={currentQuestion.stem_html} />
              ) : (
                <p>Pertanyaan: {dueQueue[currentIndex].ref_id}</p>
              )}
            </div>

            {/* Jawaban & Pembahasan */}
            {revealed ? (
              <div className="p-4 rounded-xl bg-hover border border-border space-y-3 pt-3 animate-fade-in">
                <div className="text-xs font-bold text-success flex items-center gap-1.5">
                  <span>✓ Jawaban & Pembahasan:</span>
                </div>
                {currentQuestion && (
                  <div className="space-y-2 text-xs text-text">
                    <p className="font-semibold">
                      Kunci: {currentQuestion.answer_key?.toUpperCase() ?? 'Kunci Terverifikasi'}
                    </p>
                    {currentQuestion.explanation?.summary_html && (
                      <div className="text-muted leading-relaxed">
                        <ContentHtml html={currentQuestion.explanation.summary_html} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="w-full py-3 rounded-xl bg-primary/10 hover:bg-primary/15 text-primary text-xs font-bold transition"
              >
                Tampilkan Kunci & Pembahasan
              </button>
            )}

            {/* Tombol Nilai SRS (4 Grade Buttons) */}
            {revealed && (
              <div className="space-y-2 pt-2 border-t border-border">
                <p className="text-[11px] text-muted text-center font-medium">
                  Seberapa mudah kamu mengingat butir ini?
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    id="btn-grade-0"
                    onClick={() => handleGrade(0)}
                    className="p-3 rounded-xl bg-danger/10 hover:bg-danger/20 text-danger text-xs font-bold border border-danger/30 transition text-center"
                  >
                    <div>Lagi (0)</div>
                    <div className="text-[10px] font-normal text-danger/80 mt-0.5">1 hari</div>
                  </button>
                  <button
                    type="button"
                    id="btn-grade-1"
                    onClick={() => handleGrade(1)}
                    className="p-3 rounded-xl bg-warning/10 hover:bg-warning/20 text-warning text-xs font-bold border border-warning/30 transition text-center"
                  >
                    <div>Sulit (1)</div>
                    <div className="text-[10px] font-normal text-warning/80 mt-0.5">+1-2 hari</div>
                  </button>
                  <button
                    type="button"
                    id="btn-grade-2"
                    onClick={() => handleGrade(2)}
                    className="p-3 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold border border-primary/30 transition text-center"
                  >
                    <div>Baik (2)</div>
                    <div className="text-[10px] font-normal text-primary/80 mt-0.5">+x hari</div>
                  </button>
                  <button
                    type="button"
                    id="btn-grade-3"
                    onClick={() => handleGrade(3)}
                    className="p-3 rounded-xl bg-success/10 hover:bg-success/20 text-success text-xs font-bold border border-success/30 transition text-center"
                  >
                    <div>Mudah (3)</div>
                    <div className="text-[10px] font-normal text-success/80 mt-0.5">
                      Bonus interval
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
