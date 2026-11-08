import { JSX } from 'preact';
import type { OptionId, Subtest, Difficulty, ScoringModel } from '../schema/enums';
import { OptionButton } from './OptionButton';
import { FigureImage } from './FigureImage';
import { LabelChip } from './LabelChip';
import { ContentHtml } from './ContentHtml';

export interface QuestionCardOption {
  option_id: OptionId;
  text_html: string;
  score?: number;
  why_wrong?: string;
}

export interface QuestionCardItem {
  question_id: string;
  subtest?: Subtest | null;
  topic_id?: string;
  difficulty?: Difficulty;
  stem_html: string;
  options: QuestionCardOption[];
  answer_key?: OptionId | null;
  explanation?: {
    summary?: string;
    steps?: string[];
    per_option?: Record<string, string>;
    pitfall?: string | null;
  } | null;
  figure_url?: string | null;
  stem_figure?: { svg_path: string; alt: string } | null;
  scoring_model?: ScoringModel;
}

export interface QuestionCardProps {
  question: QuestionCardItem;
  selectedOptionId: OptionId | null;
  doubt?: boolean;
  mode: 'exam' | 'practice' | 'review';
  showFeedback?: boolean; // Khusus mode latihan setelah memilih
  allowClearAnswer?: boolean;
  onSelectOption: (optionId: OptionId) => void;
  onToggleDoubt?: () => void;
  onClearAnswer?: () => void;
  onReport?: () => void;
  onBookmark?: () => void;
  isBookmarked?: boolean;
  index?: number;
  total?: number;
  className?: string;
}

export function QuestionCard({
  question,
  selectedOptionId,
  doubt = false,
  mode,
  showFeedback = false,
  allowClearAnswer = false,
  onSelectOption,
  onToggleDoubt,
  onClearAnswer,
  onReport,
  onBookmark,
  isBookmarked = false,
  index,
  total,
  className = '',
}: QuestionCardProps): JSX.Element {
  const isExam = mode === 'exam';
  const isReview = mode === 'review';
  const isPracticeFeedback = mode === 'practice' && showFeedback;
  const showExplanations = isReview || isPracticeFeedback;

  return (
    <div
      className={`question-card card p-4 sm:p-6 space-y-6 ${className}`}
      data-testid="question-card"
      data-mode={mode}
    >
      {/* Header Nomor dan Kontrol Soal */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
        <div className="flex items-center gap-2">
          {index !== undefined && (
            <span className="font-bold text-base text-text">
              Soal {index + 1} {total ? `dari ${total}` : ''}
            </span>
          )}
          {question.subtest && (
            <span className="badge badge-outline text-xs uppercase font-semibold">
              {question.subtest}
            </span>
          )}
          {showExplanations && question.difficulty && (
            <span className="badge badge-muted text-xs capitalize">
              {question.difficulty}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Tombol Ragu-ragu (tersedia pada ujian dan latihan) */}
          {onToggleDoubt && (
            <button
              type="button"
              onClick={onToggleDoubt}
              className={`px-3 py-1.5 rounded text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
                doubt
                  ? 'bg-warning-bg border-warning text-warning-text'
                  : 'bg-surface border-border text-muted hover:text-text'
              }`}
              aria-pressed={doubt}
              id="btn-toggle-doubt"
            >
              <span aria-hidden="true">🚩</span>
              <span>{doubt ? 'Tandai Ragu (Aktif)' : 'Ragu-ragu'}</span>
            </button>
          )}

          {/* Tombol Hapus Jawaban (hanya bila diizinkan) */}
          {allowClearAnswer && selectedOptionId !== null && onClearAnswer && (
            <button
              type="button"
              onClick={onClearAnswer}
              className="px-2.5 py-1.5 rounded text-xs border border-border text-muted hover:text-danger hover:border-danger transition-colors"
              id="btn-clear-answer"
            >
              Hapus Jawaban
            </button>
          )}

          {/* Tombol Bookmark */}
          {onBookmark && (
            <button
              type="button"
              onClick={onBookmark}
              className={`p-1.5 rounded border text-xs transition-colors ${
                isBookmarked
                  ? 'bg-primary-soft border-primary text-primary'
                  : 'bg-surface border-border text-muted hover:text-text'
              }`}
              aria-label={isBookmarked ? 'Hapus bookmark' : 'Simpan bookmark'}
              title={isBookmarked ? 'Tersimpan di bookmark' : 'Simpan soal ini'}
            >
              {isBookmarked ? '★' : '☆'}
            </button>
          )}

          {/* Tombol Laporkan Soal */}
          {onReport && (
            <button
              type="button"
              onClick={onReport}
              className="p-1.5 rounded border border-border text-xs text-muted hover:text-danger hover:border-danger transition-colors"
              aria-label="Laporkan kekeliruan soal"
              title="Laporkan kekeliruan soal"
            >
              ⚠️
            </button>
          )}
        </div>
      </div>

      {/* Gambar Soal (Jika Ada) */}
      {(question.figure_url || question.stem_figure) && (
        <div className="my-2">
          <FigureImage
            src={question.figure_url || question.stem_figure?.svg_path || ''}
            alt={question.stem_figure?.alt || 'Diagram soal'}
          />
        </div>
      )}

      {/* Narasi/Teks Soal */}
      <div className="question-prompt text-base sm:text-lg leading-relaxed text-text font-normal">
        <ContentHtml html={question.stem_html} />
      </div>

      {/* Daftar Opsi Pilihan Jawaban */}
      <div
        className="space-y-3"
        role="radiogroup"
        aria-label="Pilihan jawaban"
      >
        {question.options.map((opt) => {
          const isSelected = selectedOptionId === opt.option_id;
          let status: 'none' | 'correct' | 'wrong' | 'best_score' = 'none';
          let scoreLabel: string | undefined = undefined;

          // CT-12: Pada mode ujian, status dan kunci TIDAK PERNAH dihitung atau dirender ke DOM
          if (showExplanations) {
            if (question.scoring_model === 'benar_salah') {
              if (opt.option_id === question.answer_key) {
                status = 'correct';
              } else if (isSelected) {
                status = 'wrong';
              }
            } else if (question.scoring_model === 'tkp_bobot') {
              if (opt.score !== undefined) {
                scoreLabel = `Skor: ${opt.score} poin`;
                if (opt.score === 5) {
                  status = 'best_score';
                }
              }
            }
          }

          const whyWrong =
            opt.why_wrong ||
            (question.explanation?.per_option
              ? question.explanation.per_option[opt.option_id]
              : undefined);

          return (
            <div key={opt.option_id} className="space-y-1">
              <OptionButton
                id={`option-${opt.option_id}`}
                optionKey={opt.option_id}
                text={opt.text_html.replace(/<[^>]+>/g, '')}
                selected={isSelected}
                disabled={isExam ? false : showFeedback}
                status={status}
                scoreLabel={scoreLabel}
                onSelect={(id) => onSelectOption(id)}
              />

              {/* Penjelasan mengapa opsi ini salah (jika ada pada mode review) */}
              {showExplanations && whyWrong && isSelected && status === 'wrong' && (
                <div className="text-xs text-danger bg-danger-bg p-2 rounded ml-8">
                  <strong>Kenapa salah:</strong> {whyWrong}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* CT-12: KUNCI & PEMBAHASAN STRICTLY DIHILANGKAN DARI DOM SAAT MODE UJIAN */}
      {showExplanations && (
        <div className="solution-box mt-6 p-4 rounded-xl bg-surface-2 border border-border space-y-3 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
            <h3 className="font-bold text-sm text-text flex items-center gap-2">
              <span>💡 Pembahasan Lengkap</span>
              {question.answer_key && (
                <span className="badge badge-primary text-xs font-mono">
                  Kunci: {question.answer_key}
                </span>
              )}
            </h3>

            {/* CT-15: LabelChip Skor model latihan untuk TKP */}
            {question.subtest === 'tkp' && (
              <LabelChip kind="tkp_model" />
            )}
          </div>

          <div className="text-sm leading-relaxed text-text space-y-2">
            {question.explanation?.summary && (
              <ContentHtml html={question.explanation.summary} />
            )}
            {question.explanation?.steps && question.explanation.steps.length > 0 && (
              <ol className="list-decimal list-inside space-y-1 text-xs">
                {question.explanation.steps.map((st, i) => (
                  <li key={i}>{st}</li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
