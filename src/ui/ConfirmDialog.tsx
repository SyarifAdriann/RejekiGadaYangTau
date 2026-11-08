import { JSX } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { formatDuration } from '../engine/timer';
import { Button } from './Button';

export interface ConfirmDialogProps {
  isOpen: boolean;
  title?: string;
  answeredCount: number;
  doubtCount: number;
  blankCount: number;
  totalCount: number;
  remainingMs?: number;
  isExamSubmit?: boolean;
  doubtOrBlankIndices?: { index: number; status: 'ragu' | 'kosong' }[];
  onConfirm: () => void;
  onCancel: () => void;
  onJumpToQuestion?: (index: number) => void;
  triggerRef?: { current: HTMLElement | null };
}

export function ConfirmDialog({
  isOpen,
  title = 'Konfirmasi Selesaikan Ujian',
  answeredCount,
  doubtCount,
  blankCount,
  totalCount,
  remainingMs,
  isExamSubmit = true,
  doubtOrBlankIndices = [],
  onConfirm,
  onCancel,
  onJumpToQuestion,
  triggerRef,
}: ConfirmDialogProps): JSX.Element | null {
  const returnBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      // Fokus awal pada "Kembali ke soal" (CT-05)
      setTimeout(() => {
        returnBtnRef.current?.focus();
      }, 50);
    } else {
      // Kembalikan fokus ke elemen pemicu (CT-05)
      triggerRef?.current?.focus();
    }
  }, [isOpen, triggerRef]);

  // Tangani keyboard (CT-05: Esc tidak menutup konfirmasi ujian jika isExamSubmit)
  const handleKeyDown = (e: JSX.TargetedKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      if (isExamSubmit) {
        // Abaikan Esc pada konfirmasi ujian untuk mencegah salah keluar
        e.preventDefault();
        e.stopPropagation();
      } else {
        onCancel();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1050] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onKeyDown={handleKeyDown}
      ref={dialogRef}
    >
      <div className="bg-surface border rounded-xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-scale-up max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="space-y-1 border-b pb-3">
          <h2 id="confirm-dialog-title" className="text-xl font-bold text-text">
            {title}
          </h2>
          {remainingMs !== undefined && (
            <p className="text-xs text-muted flex items-center gap-1">
              <span>⏱️ Sisa waktu ujian saat ini:</span>
              <strong className="font-mono text-primary font-bold">
                {formatDuration(remainingMs)}
              </strong>
            </p>
          )}
        </div>

        {/* Ringkasan Status Soal */}
        <div className="bg-surface-2 p-4 rounded-lg space-y-3">
          <div className="text-sm font-semibold text-text">
            Ringkasan Pengisian ({totalCount} Soal):
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs sm:text-sm">
            <div className="p-2 rounded bg-surface border border-success/30">
              <div className="text-success font-extrabold text-lg sm:text-xl">
                {answeredCount}
              </div>
              <div className="text-muted">Terjawab</div>
            </div>
            <div className="p-2 rounded bg-surface border border-warning/30">
              <div className="text-warning font-extrabold text-lg sm:text-xl">
                {doubtCount}
              </div>
              <div className="text-muted">Ragu-ragu</div>
            </div>
            <div className="p-2 rounded bg-surface border border-border">
              <div className="text-danger font-extrabold text-lg sm:text-xl">
                {blankCount}
              </div>
              <div className="text-muted">Belum Dijawab</div>
            </div>
          </div>
        </div>

        {/* Daftar Nomor Ragu/Kosong yang dapat diklik */}
        {doubtOrBlankIndices.length > 0 && onJumpToQuestion && (
          <div className="space-y-2">
            <p className="text-xs text-muted">
              Periksa kembali soal yang belum terjawab atau masih ditandai ragu:
            </p>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1">
              {doubtOrBlankIndices.map(({ index, status }) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    onJumpToQuestion(index);
                    onCancel();
                  }}
                  className={`px-2 py-1 text-xs rounded border font-mono font-semibold transition-colors ${
                    status === 'ragu'
                      ? 'border-warning bg-warning-bg text-warning-text hover:brightness-95'
                      : 'border-border bg-surface hover:bg-surface-2 text-text'
                  }`}
                  aria-label={`Kembali ke soal nomor ${index + 1} (${status})`}
                >
                  {index + 1} {status === 'ragu' ? '🚩' : '○'}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Peringatan Kritis */}
        <div className="p-3 bg-danger-bg border border-danger/30 rounded-lg text-xs text-danger font-medium leading-relaxed">
          ⚠️ <strong>Setelah dikonfirmasi, jawaban tidak dapat diubah.</strong> Sesi ujian akan ditutup dan nilai dihitung secara permanen.
        </div>

        {/* Aksi */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t">
          <Button
            buttonRef={returnBtnRef}
            variant="outline"
            onClick={onCancel}
            id="btn-confirm-return"
          >
            Kembali ke Soal
          </Button>
          <Button
            variant="danger"
            onClick={onConfirm}
            id="btn-confirm-submit"
          >
            Selesaikan Ujian
          </Button>
        </div>
      </div>
    </div>
  );
}
