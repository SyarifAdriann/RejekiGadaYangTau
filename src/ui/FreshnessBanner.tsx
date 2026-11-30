import { JSX } from 'preact';

export interface FreshnessBannerProps {
  regulationRef?: string;
  lastCheckedDate?: string;
  hasUncertainties?: boolean;
  className?: string;
}

export function FreshnessBanner({
  regulationRef = 'KepmenPANRB No. 321/2024 & PermenPANRB No. 6/2024',
  lastCheckedDate = 'November 2026',
  hasUncertainties = true,
  className = '',
}: FreshnessBannerProps): JSX.Element {
  return (
    <div
      className={`freshness-banner p-3.5 rounded-xl border border-primary/20 bg-primary-soft text-text text-xs space-y-2 ${className}`}
      data-testid="freshness-banner"
      role="region"
      aria-label="Informasi Kesegaran Regulasi"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-bold text-primary">
          <span aria-hidden="true">🏛️</span>
          <span>Dasar Regulasi Resmi: {regulationRef}</span>
        </div>
        <span className="text-[11px] text-muted">
          Pengecekan terakhir: <strong>{lastCheckedDate}</strong>
        </span>
      </div>

      <p className="text-muted leading-relaxed">
        Seluruh materi, format ujian, dan kalkulator ambang batas mengacu pada regulasi pengadaan
        CPNS resmi. Pastikan selalu memantau pengumuman terbaru di portal resmi BKN.
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px]">
        <a
          href="https://sscasn.bkn.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline font-semibold flex items-center gap-1"
        >
          <span>Portal SSCASN BKN</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a
          href="https://www.menpan.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline font-semibold flex items-center gap-1"
        >
          <span>Kementerian PANRB</span>
          <span aria-hidden="true">↗</span>
        </a>
        {hasUncertainties && (
          <a
            href="#/belum-pasti"
            className="text-warning-text hover:underline font-semibold flex items-center gap-1 ml-auto"
          >
            <span>⚠️ Lihat Hal yang Belum Pasti</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        )}
      </div>
    </div>
  );
}
