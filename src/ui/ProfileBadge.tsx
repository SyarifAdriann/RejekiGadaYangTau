import { JSX } from 'preact';

export interface ProfileBadgeProps {
  profileName?: string;
  isBaseline?: boolean;
  year?: number | string;
  className?: string;
  showDetails?: boolean;
}

export function ProfileBadge({
  profileName = 'SKD TA 2024',
  isBaseline = true,
  year = 2024,
  className = '',
  showDetails = false,
}: ProfileBadgeProps): JSX.Element {
  return (
    <aside
      className={`profile-badge inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-lg border text-xs bg-surface-2 border-border text-muted font-medium ${className}`}
      data-testid="profile-badge"
      aria-label={`Profil ujian: ${profileName} ${isBaseline ? '(baseline)' : ''}`}
    >
      <span className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-primary inline-block" aria-hidden="true" />
        <span className="text-text font-semibold">Profil:</span>
        <span className="text-text font-bold">{profileName}</span>
        {isBaseline && (
          <span className="badge badge-primary text-[10px] uppercase font-bold py-0 px-1.5">
            Baseline
          </span>
        )}
      </span>

      <span className="text-muted hidden sm:inline" aria-hidden="true">
        •
      </span>

      <span className="text-[11px] text-muted">
        Bukan jaminan berlaku {Number(year) + 2}/{Number(year) + 3}
      </span>

      {showDetails && (
        <a
          href="#/profil"
          className="text-primary hover:underline font-semibold ml-auto text-[11px]"
        >
          Info Regulasi &amp; Ubah &rarr;
        </a>
      )}
    </aside>
  );
}

