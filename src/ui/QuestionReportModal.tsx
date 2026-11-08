import { JSX } from 'preact';
import { useState } from 'preact/hooks';
import type { ReportReason } from '../schema/enums';
import { Button } from './Button';
import { FormSelect } from './FormSelect';

export interface QuestionReportModalProps {
  isOpen: boolean;
  questionId: string;
  topicId?: string;
  revision?: number;
  contentVersion?: string;
  onClose: () => void;
  onSubmit: (report: {
    reason: ReportReason;
    note: string;
    target: 'soal' | 'pembahasan' | 'materi';
  }) => Promise<void> | void;
}

export function QuestionReportModal({
  isOpen,
  questionId,
  onClose,
  onSubmit,
}: QuestionReportModalProps): JSX.Element | null {
  const [reason, setReason] = useState<ReportReason>('kunci_salah');
  const [target, setTarget] = useState<'soal' | 'pembahasan' | 'materi'>('soal');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: JSX.TargetedEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!note.trim()) {
      setError('Mohon berikan rincian kekeliruan.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({ reason, note: note.trim(), target });
      onClose();
    } catch (err) {
      setError((err as Error).message || 'Gagal menyimpan laporan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="bg-surface border rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-scale-up">
        <div className="flex items-center justify-between border-b pb-3">
          <h2 id="report-modal-title" className="text-lg font-bold text-text flex items-center gap-2">
            <span>⚠️</span> Laporkan Soal
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-muted hover:text-text text-lg p-1"
            aria-label="Tutup"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-muted">
            ID Soal: <code className="font-mono text-primary font-bold">{questionId}</code>
          </p>

          <FormSelect
            id="report-target"
            label="Bagian yang Bermasalah"
            value={target}
            options={[
              { label: 'Teks Soal / Opsi', value: 'soal' },
              { label: 'Kunci / Pembahasan', value: 'pembahasan' },
              { label: 'Materi / Teori Terkait', value: 'materi' },
            ]}
            onChange={(e) =>
              setTarget((e.target as HTMLSelectElement).value as 'soal' | 'pembahasan' | 'materi')
            }
          />

          <FormSelect
            id="report-reason"
            label="Jenis Masalah"
            value={reason}
            options={[
              { label: 'Kunci Jawaban Salah', value: 'kunci_salah' },
              { label: 'Soal Ambigu / Opsi Ganda', value: 'ambigu' },
              { label: 'Kesalahan Ketik (Typo) / Format', value: 'typo' },
              { label: 'Fakta Regulasi Kedaluwarsa', value: 'fakta_kedaluwarsa' },
              { label: 'Lainnya', value: 'lainnya' },
            ]}
            onChange={(e) =>
              setReason((e.target as HTMLSelectElement).value as ReportReason)
            }
          />

          <div className="space-y-1">
            <label htmlFor="report-note" className="block text-xs font-semibold text-text">
              Rincian Kekeliruan &amp; Bukti <span className="text-danger">*</span>
            </label>
            <textarea
              id="report-note"
              value={note}
              onInput={(e) => setNote((e.target as HTMLTextAreaElement).value)}
              placeholder="Jelaskan alasan atau referensi aturan yang benar..."
              rows={4}
              required
              className="w-full text-sm p-3 rounded-lg border bg-surface text-text focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {error && <p className="text-xs text-danger font-medium">{error}</p>}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={submitting}
            >
              Batal
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={submitting}
            >
              {submitting ? 'Menyimpan...' : 'Kirim Laporan'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
