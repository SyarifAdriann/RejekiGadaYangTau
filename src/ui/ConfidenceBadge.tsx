import { JSX } from 'preact';

export interface ConfidenceBadgeProps {
  level: 'verified' | 'draft' | 'needs_review' | 'uncertain' | 'not_found';
  className?: string;
}

export function ConfidenceBadge({ level, className = '' }: ConfidenceBadgeProps): JSX.Element {
  let label = 'Terverifikasi';
  let icon = '✓';
  let badgeClass = 'badge-verified';

  if (level === 'draft' || level === 'needs_review') {
    label = 'Dalam Peninjauan';
    icon = '⚠️';
    badgeClass = 'badge-draft';
  } else if (level === 'uncertain' || level === 'not_found') {
    label = 'Belum Pasti';
    icon = '❌';
    badgeClass = 'badge-uncertain';
  }

  return (
    <span
      role="status"
      aria-label={`Status keyakinan: ${label}`}
      className={`confidence-badge ${badgeClass} ${className}`.trim()}
    >
      <span aria-hidden="true" className="confidence-icon">
        {icon}
      </span>
      <span className="confidence-label">{label}</span>
    </span>
  );
}
