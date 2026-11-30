import { JSX } from 'preact';
import { useEffect, useState, useRef } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import type { QuestionCompiled } from '../../schema/content';
import {
  getSession,
  saveSession,
  saveAttempt,
  isBookmarked as checkIsBookmarked,
  toggleBookmark,
} from '../../data/repositories';
import type { Session, Attempt } from '../../schema/user-data';
import type { OptionId } from '../../schema/enums';
import { ContentHtml } from '../../ui/ContentHtml';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { FigureImage } from '../../ui/FigureImage';
import { LabelChip } from '../../ui/LabelChip';

export interface PracticeSessionScreenProps {
  sessionId: string;
}

export function PracticeSessionScreen({ sessionId }: PracticeSessionScreenProps): JSX.Element {
  const [session, setSession] = useState<Session | null>(null);
  const [questions, setQuestions] = useState<QuestionCompiled[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isBookmarkedState, setIsBookmarkedState] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  const timerRef = useRef<number>(Date.now());

  useEffect(() => {
    async function load() {
      try {
        const ses = await getSession(sessionId);
        if (!ses || !ses.items || ses.items.length === 0) {
          setLoading(false);
          return;
        }
        setSession(ses);
        setCurrentIndex(ses.current_index || 0);

        // Kumpulkan topic_id unik dari items
        const neededTopics = new Set<string>();
        for (const it of ses.items) {
          neededTopics.add(it.topic_id);
        }

        const topicQuestionsMap = new Map<string, QuestionCompiled[]>();
        for (const tId of neededTopics) {
          const tQuestions = await contentClient.getQuestionsForTopic(tId);
          topicQuestionsMap.set(tId, tQuestions);
        }

        const loadedQuestions: QuestionCompiled[] = [];
        for (const it of ses.items) {
          const list = topicQuestionsMap.get(it.topic_id);
          const found = list?.find((q) => q.question_id === it.question_id);
          if (found) loadedQuestions.push(found);
        }

        setQuestions(loadedQuestions);

        if (ses.status === 'selesai') {
          setIsFinished(true);
        }
      } catch (err) {
        console.error('Gagal memuat sesi latihan:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [sessionId]);

  // Periksa status bookmark pada pergantian soal
  useEffect(() => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    timerRef.current = Date.now();
    checkIsBookmarked('question', currentQ.question_id)
      .then((bm) => setIsBookmarkedState(bm))
      .catch(() => {});
  }, [currentIndex, questions]);

  const handleSelectOption = async (optId: string) => {
    if (!session || isFinished) return;
    const currentQ = questions[currentIndex];
    const curItem = session.items[currentIndex];
    if (!currentQ || !curItem) return;

    const elapsedMs = Math.max(1000, Date.now() - timerRef.current);
    timerRef.current = Date.now();

    const updatedItems = [...session.items];
    const updatedItem = {
      ...curItem,
      time_spent_ms: curItem.time_spent_ms + elapsedMs,
      selected_option_id: optId as OptionId,
      first_answered_at: curItem.first_answered_at ?? Date.now(),
      last_changed_at: Date.now(),
      answer_changes:
        curItem.selected_option_id !== optId ? curItem.answer_changes + 1 : curItem.answer_changes,
      visits: curItem.visits + 1,
    };
    updatedItems[currentIndex] = updatedItem;

    const nextSession: Session = {
      ...session,
      items: updatedItems,
      current_index: currentIndex,
      updated_at: Date.now(),
    };

    setSession(nextSession);
    await saveSession(nextSession);

    // Simpan attempt
    const isTkp = currentQ.scoring_model === 'tkp_bobot';
    const opt = currentQ.options.find((o) => o.option_id === optId);
    const score = isTkp ? (opt?.score ?? 1) : optId === currentQ.answer_key ? 5 : 0;
    const isCorrect = isTkp ? score === 5 : optId === currentQ.answer_key;
    const maxScore = 5;

    const attempt: Attempt = {
      session_id: session.session_id,
      question_id: currentQ.question_id,
      n: 1,
      revision: currentQ.revision,
      key_revision: currentQ.key_revision,
      topic_id: currentQ.topic_id,
      subtest: currentQ.subtest,
      tiu_area: currentQ.tiu_area ?? null,
      difficulty: currentQ.difficulty,
      mode: 'latihan',
      selected_option_id: optId as OptionId,
      correct: isCorrect,
      score,
      max_score: maxScore,
      performance_ratio: score / maxScore,
      time_spent_ms: updatedItem.time_spent_ms,
      doubt: updatedItem.doubt,
      answered_at: Date.now(),
    };
    await saveAttempt(attempt);
  };

  const handleToggleBookmark = async () => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    const nextState = await toggleBookmark('question', currentQ.question_id);
    setIsBookmarkedState(nextState);
  };

  const handleFinish = async () => {
    if (!session) return;
    const nextSession: Session = {
      ...session,
      status: 'selesai',
      finish_reason: 'manual',
      finished_at: Date.now(),
      updated_at: Date.now(),
    };
    setSession(nextSession);
    setIsFinished(true);
    await saveSession(nextSession);
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p>Memuat soal latihan...</p>
      </div>
    );
  }

  if (!session || questions.length === 0) {
    return (
      <div className="p-8 text-center card">
        <h1 className="text-xl font-bold">Sesi Tidak Ditemukan</h1>
        <p className="mt-2 text-muted">Sesi latihan tidak valid atau kosong.</p>
        <a href="#/latihan" className="btn btn-primary mt-4 inline-block">
          Kembali
        </a>
      </div>
    );
  }

  // Tampilan ringkasan setelah selesai
  if (isFinished) {
    let totalScore = 0;
    let correctCount = 0;
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      const item = session.items[i];
      const ans = item?.selected_option_id;
      if (q.scoring_model === 'tkp_bobot') {
        const opt = q.options.find((o) => o.option_id === ans);
        const sc = opt?.score ?? 0;
        totalScore += sc;
        if (sc === 5) correctCount++;
      } else {
        if (ans === q.answer_key) {
          correctCount++;
          totalScore += 5;
        }
      }
    }

    const accuracy = Math.round((correctCount / questions.length) * 100);

    return (
      <div className="practice-finish-container max-w-2xl mx-auto space-y-6 pb-12">
        <Card className="p-6 text-center border-primary bg-primary-soft">
          <span className="text-4xl" role="img" aria-label="bendera finish">
            🏁
          </span>
          <h1 className="text-2xl font-bold mt-2">Sesi Latihan Selesai!</h1>
          <p className="text-base text-muted mt-1">Ringkasan hasil performa latihan mandirimu:</p>

          <div className="grid grid-cols-3 gap-3 my-6">
            <div className="p-3 bg-white rounded border">
              <span className="text-xs text-muted block">Benar / Sempurna</span>
              <span className="text-xl font-bold text-success">
                {correctCount} / {questions.length}
              </span>
            </div>
            <div className="p-3 bg-white rounded border">
              <span className="text-xs text-muted block">Akurasi</span>
              <span className="text-xl font-bold text-primary">{accuracy}%</span>
            </div>
            <div className="p-3 bg-white rounded border">
              <span className="text-xs text-muted block">Total Skor</span>
              <span className="text-xl font-bold text-text">{totalScore}</span>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <Button onClick={() => setIsFinished(false)} variant="outline">
              Tinjau Soal & Pembahasan
            </Button>
            <a href="#/latihan" className="btn btn-primary">
              Latihan Soal Lain
            </a>
          </div>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const curItem = session.items[currentIndex];
  const userAns = curItem?.selected_option_id;
  const hasAnswered = Boolean(userAns);
  const isTkp = currentQ.scoring_model === 'tkp_bobot';

  return (
    <div className="practice-session max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-2">
          <a href="#/latihan" className="text-sm text-muted hover:text-text">
            ← Selesai Nanti
          </a>
          <span className="text-muted">•</span>
          <Badge variant="primary">
            Soal {currentIndex + 1} dari {questions.length}
          </Badge>
          <span className="text-xs text-muted uppercase">({currentQ.subtest})</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowExplanation((prev) => !prev)}
            aria-label={
              showExplanation ? 'Matikan pembahasan langsung' : 'Aktifkan pembahasan langsung'
            }
            className={`btn btn-sm text-xs ${showExplanation ? 'btn-primary' : 'btn-outline'}`}
          >
            {showExplanation ? '💡 Pembahasan: ON' : '💡 Pembahasan: OFF'}
          </button>
          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-label={isBookmarkedState ? 'Hapus bookmark' : 'Simpan bookmark'}
            className="btn btn-sm btn-outline text-xs"
          >
            {isBookmarkedState ? '★ Tersimpan' : '☆ Bookmark'}
          </button>
          <Button variant="danger" size="sm" onClick={handleFinish}>
            Akhiri Latihan
          </Button>
        </div>
      </div>

      {/* Navigasi Nomor Soal */}
      <div className="flex gap-1.5 overflow-x-auto pb-2">
        {questions.map((q, idx) => {
          const item = session.items[idx];
          const ans = item?.selected_option_id;
          const isCurr = idx === currentIndex;
          return (
            <button
              key={q.question_id}
              type="button"
              onClick={() => {
                setCurrentIndex(idx);
                setSession((prev) => (prev ? { ...prev, current_index: idx } : null));
              }}
              className={`w-8 h-8 rounded text-xs font-bold shrink-0 ${
                isCurr
                  ? 'btn-primary'
                  : ans
                    ? 'bg-primary-soft text-primary border border-primary'
                    : 'bg-surface border'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Konten Soal */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4 text-xs text-muted">
          <span>
            Tingkat: <strong className="capitalize">{currentQ.difficulty}</strong>
          </span>
          <span>ID: {currentQ.question_id}</span>
        </div>

        {/* Stem Soal */}
        <div className="stem-text text-base prose mb-4">
          <ContentHtml html={currentQ.stem_html} />
        </div>

        {/* Gambar / Diagram Figural (CT-13) */}
        {currentQ.stem_figure && (
          <div className="mb-4">
            <FigureImage src={currentQ.stem_figure.svg_path} alt={currentQ.stem_figure.alt} />
          </div>
        )}

        {/* Pilihan Opsi */}
        <div
          className="options-list space-y-3"
          role="radiogroup"
          aria-label={`Pilihan jawaban nomor ${currentIndex + 1}`}
        >
          {currentQ.options.map((opt) => {
            const isSelected = userAns === opt.option_id;
            let optClass = 'bg-white border hover:bg-surface';

            if (hasAnswered && showExplanation) {
              if (isTkp) {
                if (isSelected) optClass = 'border-primary bg-primary-soft font-semibold';
              } else {
                if (opt.option_id === currentQ.answer_key) {
                  optClass = 'border-success bg-success-bg font-semibold';
                } else if (isSelected) {
                  optClass = 'border-danger bg-danger-bg font-semibold';
                }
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
                onClick={() => handleSelectOption(opt.option_id)}
                className={`w-full text-left p-4 rounded flex items-start gap-3 transition-colors ${optClass}`}
              >
                <span className="font-bold uppercase text-sm w-6">{opt.option_id}.</span>
                <div className="text-sm flex-1 prose">
                  <ContentHtml html={opt.text_html} />
                </div>

                {hasAnswered && showExplanation && isTkp && opt.score && (
                  <span
                    className={`badge ${opt.score === 5 ? 'badge-success' : 'badge-default'} text-xs`}
                  >
                    Skor: {opt.score}
                  </span>
                )}
                {hasAnswered &&
                  showExplanation &&
                  !isTkp &&
                  opt.option_id === currentQ.answer_key && (
                    <span className="badge badge-success text-xs">Kunci Benar</span>
                  )}
              </button>
            );
          })}
        </div>

        {/* Pembahasan Langsung (F04-AC3, CT-15) */}
        {hasAnswered && showExplanation && (
          <div className="discussion-panel mt-6 p-4 rounded bg-surface border">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-sm text-text">Pembahasan Soal</h4>
              {isTkp ? (
                <LabelChip kind="tkp_model" />
              ) : (
                <span className="text-sm font-bold text-success">
                  Kunci: {currentQ.answer_key?.toUpperCase()}
                </span>
              )}
            </div>

            <div className="prose text-sm mb-3">
              <ContentHtml html={currentQ.explanation.summary_html} />
            </div>

            {currentQ.explanation.steps_html && currentQ.explanation.steps_html.length > 0 && (
              <div className="steps mt-3 border-t pt-2">
                <span className="text-xs font-semibold text-muted block mb-1">
                  Langkah Penyelesaian:
                </span>
                <ol className="list-decimal pl-5 text-xs space-y-1 text-muted">
                  {currentQ.explanation.steps_html.map((sHtml, idx) => (
                    <li key={idx}>
                      <ContentHtml html={sHtml} />
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Navigasi Bawah */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((prev) => prev - 1)}
        >
          ← Sebelumnya
        </Button>

        {currentIndex === questions.length - 1 ? (
          <Button variant="primary" onClick={handleFinish}>
            Selesaikan Latihan 🏁
          </Button>
        ) : (
          <Button variant="primary" onClick={() => setCurrentIndex((prev) => prev + 1)}>
            Berikutnya →
          </Button>
        )}
      </div>
    </div>
  );
}
