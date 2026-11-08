import { JSX } from 'preact';

export interface LabelChipProps {
  kind: 'tkp_model' | 'latihan_design';
  className?: string;
}

export function LabelChip({ kind, className = '' }: LabelChipProps): JSX.Element {
  let text = 'Skor model latihan';
  let badgeClass = 'chip-warning';

  if (kind === 'latihan_design') {
    text = 'Rancangan latihan';
    badgeClass = 'chip-info';
  }

  return (
    <span
      className={`label-chip ${badgeClass} ${className}`.trim()}
      title={
        kind === 'tkp_model'
          ? 'Skor 1-5 berdasarkan model latihan; CAT resmi BKN dapat memiliki kunci berbeda.'
          : 'Format dan komposisi dirancang untuk latihan mandiri.'
      }
    >
      <span aria-hidden="true">ℹ️ </span>
      {text}
    </span>
  );
}

