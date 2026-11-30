import { JSX } from 'preact';
import type { SessionItem } from '../schema/user-data';

export interface NavGridProps {
  items: SessionItem[];
  currentIndex: number;
  onNavigate: (index: number) => void;
  className?: string;
  id?: string;
}

export function NavGrid({
  items,
  currentIndex,
  onNavigate,
  className = '',
  id = 'cat-nav-grid',
}: NavGridProps): JSX.Element {
  let answeredCount = 0;
  let doubtCount = 0;
  let blankCount = 0;

  for (const it of items) {
    if (it.doubt) {
      doubtCount++;
    } else if (it.selected_option_id !== null) {
      answeredCount++;
    } else {
      blankCount++;
    }
  }

  return (
    <nav
      id={id}
      className={`nav-grid-container card p-4 space-y-4 ${className}`}
      aria-label="Panel Navigasi Nomor Soal"
    >
      <div className="flex items-center justify-between text-xs border-b pb-2">
        <span className="font-bold text-sm">Nomor Soal ({items.length})</span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-success">
            <span className="w-2.5 h-2.5 rounded-full bg-success inline-block" aria-hidden="true" />
            Terjawab: <strong>{answeredCount}</strong>
          </span>
          <span className="flex items-center gap-1 text-warning">
            <span className="w-2.5 h-2.5 rounded-full bg-warning inline-block" aria-hidden="true" />
            Ragu: <strong>{doubtCount}</strong>
          </span>
          <span className="flex items-center gap-1 text-muted">
            <span
              className="w-2.5 h-2.5 rounded-full bg-muted-bg border inline-block"
              aria-hidden="true"
            />
            Kosong: <strong>{blankCount}</strong>
          </span>
        </div>
      </div>

      <div
        className="grid grid-cols-5 sm:grid-cols-10 gap-2 max-h-[360px] overflow-y-auto p-1"
        role="group"
        aria-label="Daftar nomor soal ujian"
      >
        {items.map((it, idx) => {
          const isCurrent = idx === currentIndex;
          const isDoubt = it.doubt;
          const isAnswered = it.selected_option_id !== null;

          let statusText = 'kosong';
          let statusIcon = '';
          let btnClass = 'bg-surface border text-text hover:bg-surface-2';

          if (isDoubt) {
            statusText = isAnswered ? 'ragu-ragu dan terjawab' : 'ragu-ragu belum dijawab';
            statusIcon = '🚩';
            btnClass = 'bg-warning-bg border-warning text-text font-bold';
          } else if (isAnswered) {
            statusText = 'terjawab';
            statusIcon = '✓';
            btnClass = 'bg-primary-soft border-primary text-primary font-bold';
          }

          if (isCurrent) {
            btnClass += ' ring-2 ring-primary ring-offset-2 border-primary';
          }

          const label = `Soal nomor ${idx + 1}: ${statusText}`;

          return (
            <button
              key={it.question_id || idx}
              type="button"
              onClick={() => onNavigate(idx)}
              aria-current={isCurrent ? 'true' : undefined}
              aria-label={label}
              className={`h-10 w-full rounded flex flex-col items-center justify-center text-xs transition-all relative ${btnClass}`}
            >
              <span className="font-bold leading-none">{idx + 1}</span>
              {statusIcon && (
                <span className="text-[10px] leading-none mt-0.5" aria-hidden="true">
                  {statusIcon}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
