import { JSX } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import type { QuestionCompiled } from '../../schema/content';
import { getTopicProgress, saveTopicProgress } from '../../data/repositories';
import type { TopicProgress } from '../../schema/user-data';
import { ContentHtml } from '../../ui/ContentHtml';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';

export interface MasteryQuizScreenProps {
  moduleId: string;
  topicId: string;
}

export function MasteryQuizScreen({ moduleId, topicId }: MasteryQuizScreenProps): JSX.Element {
  const [questions, setQuestions] = useState<QuestionCompiled[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const allQuestions = await contentClient.getQuestionsForTopic(topicId);
        // Ambil 5 butir soal kuis penguasaan (usage === 'mastery')
        const masteryQuestions = allQuestions.filter((q) => q.usage === 'mastery').slice(0, 5);
        setQuestions(masteryQuestions);
      } catch (err) {
        console.error('Gagal memuat kuis penguasaan:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [topicId]);

  const handleSelectOption = (qId: string, optId: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleSubmit = async () => {
    let correctCount = 0;
    for (const q of questions) {
      const selected = answers[q.question_id];
      if (q.scoring_model === 'tkp_bobot') {
        const opt = q.options.find((o) => o.option_id === selected);
        if (opt && opt.score === 5) {
          correctCount++;
        }
      } else {
        if (selected === q.answer_key) {
          correctCount++;
        }
      }
    }

    const isPass = correctCount >= 4;
    setScore(correctCount);
    setPassed(isPass);
    setIsSubmitted(true);

    try {
      const existing = await getTopicProgress(topicId);
      const prevBest = existing?.best_mastery?.correct ?? 0;
      const newBestCorrect = Math.max(prevBest, correctCount);

      const updated: TopicProgress = {
        topic_id: topicId,
        module_id: moduleId,
        status: isPass
          ? 'dikuasai'
          : existing?.status === 'dikuasai'
            ? 'dikuasai'
            : 'sedang_dipelajari',
        last_component: 'mastery_quiz',
        scroll_anchor: 'quiz',
        started_at: existing?.started_at ?? Date.now(),
        mastered_at: isPass
          ? (existing?.mastered_at ?? Date.now())
          : (existing?.mastered_at ?? null),
        skipped_at: existing?.skipped_at ?? null,
        mastery_attempts: [
          ...(existing?.mastery_attempts ?? []),
          {
            session_id: 'quiz-' + Date.now(),
            correct: correctCount,
            of: questions.length,
            at: Date.now(),
          },
        ],
        best_mastery: { correct: newBestCorrect, of: questions.length },
        updated_at: Date.now(),
      };
      await saveTopicProgress(updated);
    } catch (err) {
      console.warn('Gagal menyimpan hasil kuis penguasaan:', err);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setIsSubmitted(false);
    setCurrentIndex(0);
    setScore(0);
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p>Mempersiapkan kuis penguasaan...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="p-8 text-center card">
        <h1 className="text-xl font-bold">Kuis Belum Tersedia</h1>
        <p className="mt-2 text-muted">Soal kuis penguasaan untuk topik ini sedang disiapkan.</p>
        <a href={`#/belajar/${moduleId}/${topicId}`} className="btn btn-primary mt-4 inline-block">
          Kembali ke Materi
        </a>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const selectedOpt = answers[currentQ.question_id];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="mastery-quiz-container max-w-3xl mx-auto space-y-6 pb-12">
      {/* Header Kuis */}
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <span className="text-xs uppercase text-muted font-bold">Kuis Penguasaan</span>
          <h1 className="text-xl font-bold">Uji Pemahaman Topik (5 Soal)</h1>
        </div>
        <a href={`#/belajar/${moduleId}/${topicId}`} className="text-sm text-muted hover:text-text">
          ✕ Keluar
        </a>
      </div>

      {/* Tampilan Hasil Kuis (Setelah Submit) */}
      {isSubmitted && (
        <Card
          className={`p-6 text-center ${passed ? 'border-success bg-success-bg' : 'border-warning bg-warning-bg'}`}
        >
          <span className="text-4xl">{passed ? '🎉' : '📚'}</span>
          <h2 className="text-2xl font-bold mt-2">
            {passed ? 'Selamat! Kamu Menguasai Topik Ini' : 'Belum Memenuhi Ambang Penguasaan'}
          </h2>
          <p className="text-lg mt-1 font-semibold">
            Skor Kamu: {score} dari {questions.length} benar ({(score / questions.length) * 100}%)
          </p>
          <p className="text-sm text-muted mt-1">
            {passed
              ? 'Topik ini telah ditandai Dikuasai dan prasyarat topik berikutnya telah dibuka.'
              : 'Ambang kelulusan penguasaan adalah minimal 4 dari 5 benar (80%). Pelajari kembali pembahasan di bawah dan coba lagi.'}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            {!passed && (
              <Button onClick={handleRetry} variant="primary">
                Coba Lagi Kuis
              </Button>
            )}
            <a href={`#/belajar/${moduleId}/${topicId}`} className="btn btn-outline">
              Kembali ke Materi Topik
            </a>
            <a href="#/belajar" className="btn btn-secondary">
              Ke Kurikulum Utama
            </a>
          </div>
        </Card>
      )}

      {/* Navigasi Nomor Soal */}
      <div className="quiz-question-nav flex items-center justify-between p-3 rounded bg-surface border">
        <span className="text-sm font-semibold">
          Soal {currentIndex + 1} dari {questions.length}
        </span>
        <div className="flex gap-2">
          {questions.map((q, idx) => {
            const isAnswered = Boolean(answers[q.question_id]);
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q.question_id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Buka soal nomor ${idx + 1}`}
                className={`w-8 h-8 rounded text-xs font-bold transition-colors ${
                  isCurrent
                    ? 'btn-primary'
                    : isAnswered
                      ? 'bg-primary-soft text-primary border border-primary'
                      : 'bg-surface border'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Soal Aktif */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Badge variant="default">Butir {currentIndex + 1}</Badge>
          <span className="text-xs text-muted">ID: {currentQ.question_id}</span>
        </div>

        <div className="stem-content text-base mb-6 prose">
          <ContentHtml html={currentQ.stem_html} />
        </div>

        {/* Opsi Jawaban (E2E-33: Jangan tampilkan kunci di DOM sebelum submit) */}
        <div
          className="options-group space-y-3"
          role="radiogroup"
          aria-label={`Pilihan jawaban soal ${currentIndex + 1}`}
        >
          {currentQ.options.map((opt) => {
            const isSelected = selectedOpt === opt.option_id;
            let optClass = 'bg-white border hover:bg-surface';

            if (isSubmitted) {
              if (opt.option_id === currentQ.answer_key) {
                optClass = 'border-success bg-success-bg font-semibold';
              } else if (isSelected) {
                optClass = 'border-danger bg-danger-bg font-semibold';
              }
            } else if (isSelected) {
              optClass = 'border-primary bg-primary-soft font-semibold';
            }

            return (
              <button
                key={opt.option_id}
                type="button"
                role="radio"
                aria-checked={isSelected ? 'true' : 'false'}
                disabled={isSubmitted}
                onClick={() => handleSelectOption(currentQ.question_id, opt.option_id)}
                className={`w-full text-left p-4 rounded flex items-start gap-3 transition-colors ${optClass}`}
              >
                <span className="font-bold uppercase text-sm w-6">{opt.option_id}.</span>
                <div className="text-sm flex-1 prose">
                  <ContentHtml html={opt.text_html} />
                </div>
                {isSubmitted && opt.option_id === currentQ.answer_key && (
                  <span className="badge badge-success text-xs">Kunci</span>
                )}
                {isSubmitted && isSelected && opt.option_id !== currentQ.answer_key && (
                  <span className="badge badge-danger text-xs">Jawabanmu</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Pembahasan Instan Setelah Submit */}
        {isSubmitted && (
          <div className="solution-box mt-6 p-4 rounded bg-surface border">
            <h4 className="font-bold text-sm text-text mb-2">
              Kunci Jawaban: <span className="text-success uppercase">{currentQ.answer_key}</span>
            </h4>
            <div className="prose text-sm">
              <ContentHtml html={currentQ.explanation.summary_html} />
            </div>
            {currentQ.explanation.per_option_html && (
              <div className="mt-3 border-t pt-2 space-y-1">
                <span className="text-xs font-semibold text-muted">Penjelasan Tiap Opsi:</span>
                {Object.entries(currentQ.explanation.per_option_html).map(([optKey, textHtml]) => (
                  <div key={optKey} className="text-xs text-muted">
                    <strong>{optKey.toUpperCase()}:</strong>{' '}
                    <ContentHtml html={textHtml} tag="span" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Tombol Navigasi Bawah */}
      <div className="flex items-center justify-between pt-2">
        <Button
          variant="outline"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((prev) => prev - 1)}
        >
          ← Sebelumnya
        </Button>

        {!isSubmitted ? (
          currentIndex === questions.length - 1 ? (
            <Button
              variant="primary"
              disabled={answeredCount < questions.length}
              onClick={handleSubmit}
            >
              Kirim Jawaban ({answeredCount}/{questions.length})
            </Button>
          ) : (
            <Button variant="primary" onClick={() => setCurrentIndex((prev) => prev + 1)}>
              Berikutnya →
            </Button>
          )
        ) : (
          currentIndex < questions.length - 1 && (
            <Button variant="primary" onClick={() => setCurrentIndex((prev) => prev + 1)}>
              Lihat Soal Berikutnya →
            </Button>
          )
        )}
      </div>
    </div>
  );
}
