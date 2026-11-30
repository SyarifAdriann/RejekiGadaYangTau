import { JSX } from 'preact';
import { formatDuration, shouldAnnounceTime } from '../engine/timer';

export interface TimerDisplayProps {
  remainingMs: number;
  totalDurationMs?: number;
  timePolicy?: 'hard' | 'soft' | 'none';
  onAnnounceRequested?: () => void;
  className?: string;
}

export function TimerDisplay({
  remainingMs,
  timePolicy = 'hard',
  className = '',
}: TimerDisplayProps): JSX.Element {
  if (timePolicy === 'none') {
    return <div className={`timer-display timer-none ${className}`}>Tanpa Batas Waktu</div>;
  }

  const formatted = formatDuration(remainingMs);
  const remainingMinutes = Math.floor(remainingMs / 60000);
  const isWarning = remainingMs <= 5 * 60 * 1000 && remainingMs > 0;
  const isExpired = remainingMs <= 0;

  // Cek apakah detik ini adalah ambang pengumuman suara/screen reader
  const announcementText = isExpired
    ? 'Waktu ujian telah habis. Jawaban dikirim otomatis.'
    : shouldAnnounceTime(remainingMs)
      ? `Perhatian: Sisa waktu ujian ${remainingMinutes} menit.`
      : '';

  return (
    <div
      className={`timer-display flex items-center gap-2 font-mono ${
        isExpired
          ? 'text-danger font-extrabold'
          : isWarning
            ? 'text-danger font-bold animate-pulse'
            : 'text-text font-bold'
      } ${className}`}
      role="timer"
      aria-label={`Sisa waktu: ${formatted}`}
    >
      <span className="timer-icon" aria-hidden="true">
        ⏱️
      </span>
      <span className="timer-clock text-lg sm:text-xl tracking-wider">{formatted}</span>
      {timePolicy === 'soft' && isExpired && (
        <span className="badge badge-warning text-xs">Waktu Panduan Habis</span>
      )}

      {/* Wilayah Pengumuman Screen Reader Terpisah (SC-10, CT-04) - Tanpa aria-live per detik */}
      <div
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
        data-testid="timer-announcement"
      >
        {announcementText}
      </div>
    </div>
  );
}
