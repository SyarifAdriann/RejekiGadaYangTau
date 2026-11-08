import { JSX } from 'preact';
import type { OptionId } from '../schema/enums';

export interface OptionButtonProps {
  id?: string;
  optionKey: OptionId;
  text: string;
  selected: boolean;
  disabled?: boolean;
  onSelect: (key: OptionId) => void;
  status?: 'none' | 'correct' | 'wrong' | 'best_score';
  scoreLabel?: string;
  className?: string;
}

export function OptionButton({
  id,
  optionKey,
  text,
  selected,
  disabled = false,
  onSelect,
  status = 'none',
  scoreLabel,
  className = '',
}: OptionButtonProps): JSX.Element {
  let statusBadge: JSX.Element | null = null;
  let statusClasses = 'border-border bg-surface hover:bg-surface-2 text-text';

  if (status === 'correct') {
    statusClasses = 'border-success bg-success-bg text-success font-semibold';
    statusBadge = (
      <span className="flex items-center gap-1 text-xs font-bold text-success ml-auto">
        <span aria-hidden="true">✓</span> Benar
      </span>
    );
  } else if (status === 'wrong') {
    statusClasses = 'border-danger bg-danger-bg text-danger font-semibold';
    statusBadge = (
      <span className="flex items-center gap-1 text-xs font-bold text-danger ml-auto">
        <span aria-hidden="true">✗</span> Salah
      </span>
    );
  } else if (status === 'best_score') {
    statusClasses = 'border-primary bg-primary-soft text-primary font-semibold';
    statusBadge = (
      <span className="flex items-center gap-1 text-xs font-bold text-primary ml-auto">
        <span aria-hidden="true">★</span> Skor Tertinggi
      </span>
    );
  } else if (selected) {
    statusClasses = 'border-primary bg-primary-soft text-primary font-semibold ring-2 ring-primary';
  }

  const handleKeyDown = (e: JSX.TargetedKeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      onSelect(optionKey);
    }
  };

  return (
    <button
      id={id}
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      onClick={() => onSelect(optionKey)}
      onKeyDown={handleKeyDown}
      className={`option-button w-full text-left p-3 sm:p-4 rounded-lg border transition-all flex items-start gap-3 min-h-[44px] ${statusClasses} ${className}`}
    >
      {/* Radio Circle Indicator */}
      <div
        className={`w-5 h-5 rounded-full border flex-shrink-0 flex items-center justify-center mt-0.5 transition-colors ${
          selected
            ? 'border-primary bg-primary text-white'
            : 'border-muted bg-surface'
        }`}
        aria-hidden="true"
      >
        {selected && (
          <div className="w-2 h-2 rounded-full bg-surface" />
        )}
      </div>

      {/* Option Key Label (A, B, C, D, E) */}
      <span className="font-bold text-sm w-4 flex-shrink-0 text-text">
        {optionKey}.
      </span>

      {/* Option Content Text */}
      <div className="flex-1 text-sm leading-relaxed text-text">
        {text}
        {scoreLabel && (
          <span className="block mt-1 text-xs text-muted font-normal">
            {scoreLabel}
          </span>
        )}
      </div>

      {/* Status Badge (Correct / Wrong) */}
      {statusBadge}
    </button>
  );
}

