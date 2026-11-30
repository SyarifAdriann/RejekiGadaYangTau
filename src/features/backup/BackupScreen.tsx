import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getMeta, setMeta } from '../../data/repositories';
import { exportUserData, importUserData, ImportError } from '../../data/export-import';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Modal';

interface StorageInfo {
  usage: number;
  quota: number;
  percentage: number;
  isPersisted: boolean;
}

interface ImportPreviewData {
  export_version: number;
  data_schema_version: number;
  content_version: string;
  exported_at: string;
  sessionsCount: number;
  topicsCount: number;
  bookmarksCount: number;
  notesCount: number;
  reportsCount: number;
  json: unknown;
}

export function BackupScreen(): JSX.Element {
  const [storageInfo, setStorageInfo] = useState<StorageInfo | null>(null);
  const [lastExportAt, setLastExportAt] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportSuccessMsg, setExportSuccessMsg] = useState<string | null>(null);

  // Impor states
  const [importPreview, setImportPreview] = useState<ImportPreviewData | null>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccessMsg, setImportSuccessMsg] = useState<string | null>(null);
  const [isReplaceConfirmOpen, setIsReplaceConfirmOpen] = useState(false);

  useEffect(() => {
    loadStorageAndMeta();
  }, []);

  async function loadStorageAndMeta() {
    try {
      const last = await getMeta<number | null>('last_export_at', null);
      setLastExportAt(last);

      if ('storage' in navigator && 'estimate' in navigator.storage) {
        const estimate = await navigator.storage.estimate();
        const usage = estimate.usage ?? 0;
        const quota = estimate.quota ?? 0;
        const percentage = quota > 0 ? Math.round((usage / quota) * 1000) / 10 : 0;
        let isPersisted = false;
        if ('persisted' in navigator.storage) {
          isPersisted = await navigator.storage.persisted();
        }
        setStorageInfo({ usage, quota, percentage, isPersisted });
      }
    } catch (e) {
      console.warn('Gagal memuat status penyimpanan:', e);
    }
  }

  const handleRequestPersistence = async () => {
    if ('storage' in navigator && 'persist' in navigator.storage) {
      try {
        const granted = await navigator.storage.persist();
        if (storageInfo) {
          setStorageInfo({ ...storageInfo, isPersisted: granted });
        }
      } catch (e) {
        console.warn('Gagal meminta penyimpanan persisten:', e);
      }
    }
  };

  const handleExportData = async () => {
    setExporting(true);
    setExportSuccessMsg(null);
    try {
      const data = await exportUserData();
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      const filename = `cpns-backup-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}.json`;

      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      const nowMs = Date.now();
      await setMeta('last_export_at', nowMs);
      setLastExportAt(nowMs);
      setExportSuccessMsg(`Berkas cadangan "${filename}" berhasil diunduh.`);
    } catch (err) {
      alert('Gagal mengekspor data: ' + ((err as Error).message || String(err)));
    } finally {
      setExporting(false);
    }
  };

  const handleFileChange = async (e: JSX.TargetedEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    setImportError(null);
    setImportSuccessMsg(null);
    setImportPreview(null);

    if (!file) {
      return;
    }

    try {
      const text = await file.text();
      const json = JSON.parse(text);

      if (!json || typeof json !== 'object' || !json.data) {
        throw new Error(
          'Berkas bukan format cadangan Belajar CPNS yang sah (properti data tidak ditemukan).'
        );
      }

      setImportPreview({
        export_version: json.export_version,
        data_schema_version: json.data_schema_version,
        content_version: json.content_version,
        exported_at: json.exported_at
          ? new Date(json.exported_at).toLocaleString('id-ID')
          : 'Tidak diketahui',
        sessionsCount: json.data?.sessions?.length ?? 0,
        topicsCount: json.data?.topic_progress?.length ?? 0,
        bookmarksCount: json.data?.bookmarks?.length ?? 0,
        notesCount: json.data?.notes?.length ?? 0,
        reportsCount: json.data?.reports?.length ?? 0,
        json,
      });
    } catch (err) {
      setImportError((err as Error).message || 'Gagal membaca berkas cadangan JSON.');
    }
  };

  const executeImport = async () => {
    if (!importPreview?.json) return;
    setImporting(true);
    setImportError(null);
    setImportSuccessMsg(null);

    try {
      await importUserData(importPreview.json, importMode);
      setImportSuccessMsg(
        importMode === 'merge'
          ? 'Data berhasil digabungkan dengan progres yang ada di perangkat kamu.'
          : 'Seluruh data berhasil dipulihkan dari cadangan.'
      );
      setImportPreview(null);
      await loadStorageAndMeta();
    } catch (err) {
      if (err instanceof ImportError) {
        setImportError(`Gagal impor (Validasi Ditolak): ${err.message}`);
      } else {
        setImportError((err as Error).message || 'Terjadi kesalahan saat memulihkan data.');
      }
    } finally {
      setImporting(false);
      setIsReplaceConfirmOpen(false);
    }
  };

  const handleTriggerImport = () => {
    if (importMode === 'replace') {
      setIsReplaceConfirmOpen(true);
    } else {
      executeImport();
    }
  };

  // Hitung berapa hari sejak ekspor terakhir
  const daysSinceLastExport = lastExportAt
    ? Math.floor((Date.now() - lastExportAt) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-text">Cadangan & Pemulihan Data</h1>
        <p className="text-sm text-muted">
          Aplikasi ini berjalan 100% di browser kamu tanpa server database. Cadangkan progres
          belajarmu secara berkala atau pindahkan ke perangkat lain.
        </p>
      </div>

      {/* Pengingat Ekspor Berkala (F22-AC4) */}
      {(daysSinceLastExport === null || daysSinceLastExport >= 7) && (
        <div
          className="card p-5 bg-warning-bg/40 border-warning border-2 rounded-xl flex items-start gap-4"
          id="export-reminder-card"
        >
          <span className="text-2xl" aria-hidden="true">
            💡
          </span>
          <div className="space-y-1">
            <h2 className="font-bold text-base text-text">
              {daysSinceLastExport === null
                ? 'Kamu belum pernah mencadangkan data'
                : `Sudah ${daysSinceLastExport} hari sejak cadangan terakhir`}
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Safari, iOS, atau browser lain terkadang membersihkan data situs yang jarang dibuka.
              Simpan cadangan ke berkas lokal untuk menghindari kehilangan riwayat pengerjaan soal
              dan simulasi.
            </p>
            <div className="pt-2">
              <Button
                size="sm"
                variant="primary"
                onClick={handleExportData}
                loading={exporting}
                id="btn-quick-export"
              >
                Cadangkan Sekarang &darr;
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Status Penyimpanan Perangkat (ARCH §8.4) */}
      <div className="card p-6 space-y-4" id="storage-status-card">
        <h2 className="font-bold text-lg text-text border-b pb-2 flex items-center justify-between">
          <span>💾 Status Penyimpanan Lokal</span>
          {storageInfo?.isPersisted ? (
            <span className="badge badge-success text-xs font-semibold">Persisten Aktif</span>
          ) : (
            <span className="badge badge-warning text-xs font-semibold">Penyimpanan Standar</span>
          )}
        </h2>

        {storageInfo ? (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 rounded-lg bg-surface-2 border border-border">
                <span className="text-muted">Terpakai</span>
                <div
                  className="font-bold text-base text-text font-mono mt-0.5"
                  id="storage-usage-text"
                >
                  {(storageInfo.usage / (1024 * 1024)).toFixed(2)} MB
                </div>
              </div>
              <div className="p-3 rounded-lg bg-surface-2 border border-border">
                <span className="text-muted">Kapasitas Maksimal</span>
                <div className="font-bold text-base text-text font-mono mt-0.5">
                  {(storageInfo.quota / (1024 * 1024)).toFixed(0)} MB
                </div>
              </div>
              <div className="p-3 rounded-lg bg-surface-2 border border-border">
                <span className="text-muted">Persentase Kuota</span>
                <div className="font-bold text-base text-primary font-mono mt-0.5">
                  {storageInfo.percentage}%
                </div>
              </div>
            </div>

            {!storageInfo.isPersisted && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs text-muted">
                  Aktifkan perlindungan penyimpanan agar browser tidak menghapus data otomatis saat
                  penyimpanan menipis.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleRequestPersistence}
                  id="btn-request-persistence"
                >
                  Minta Perlindungan Persisten
                </Button>
              </div>
            )}
          </div>
        ) : (
          <p className="text-xs text-muted">Memeriksa kuota penyimpanan...</p>
        )}
      </div>

      {/* Bagian Ekspor Data */}
      <div className="card p-6 space-y-4">
        <div className="border-b pb-2">
          <h2 className="font-bold text-lg text-text">Ekspor Data (Cadangkan)</h2>
          <p className="text-xs text-muted mt-0.5">
            Unduh seluruh riwayat belajar, sesi ujian, skor simulasi, catatan, dan pengaturan ke
            satu berkas JSON.
          </p>
        </div>

        {exportSuccessMsg && (
          <div
            className="p-3 rounded-lg bg-success-bg border border-success/30 text-success text-xs font-semibold"
            id="export-success-message"
          >
            ✓ {exportSuccessMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-muted">
            Terakhir diekspor:{' '}
            <strong className="text-text font-semibold">
              {lastExportAt ? new Date(lastExportAt).toLocaleString('id-ID') : 'Belum pernah'}
            </strong>
          </div>

          <Button
            variant="primary"
            onClick={handleExportData}
            disabled={exporting}
            loading={exporting}
            id="btn-export-backup"
          >
            Unduh Berkas Cadangan (.json) &darr;
          </Button>
        </div>
      </div>

      {/* Bagian Impor Data */}
      <div className="card p-6 space-y-4">
        <div className="border-b pb-2">
          <h2 className="font-bold text-lg text-text">Impor Data (Pulihkan / Pindah Perangkat)</h2>
          <p className="text-xs text-muted mt-0.5">
            Pulihkan progres dari berkas cadangan JSON yang sebelumnya kamu unduh.
          </p>
        </div>

        {importError && (
          <div
            className="p-4 rounded-lg bg-danger-bg border border-danger/30 text-danger text-xs font-semibold leading-relaxed"
            id="import-error-message"
          >
            ⛔ {importError}
          </div>
        )}

        {importSuccessMsg && (
          <div
            className="p-4 rounded-lg bg-success-bg border border-success/30 text-success text-xs font-semibold"
            id="import-success-message"
          >
            ✓ {importSuccessMsg}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label htmlFor="input-import-file" className="block text-xs font-bold text-text mb-1">
              Pilih Berkas Cadangan JSON:
            </label>
            <input
              type="file"
              id="input-import-file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="block w-full text-xs text-muted file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-hover cursor-pointer border border-border rounded-lg p-2 bg-surface-2"
            />
          </div>

          {importPreview && (
            <div
              className="p-4 rounded-xl border border-border bg-surface-2 space-y-4"
              id="import-preview-box"
            >
              <h3 className="font-bold text-sm text-text">Ringkasan Isi Berkas Cadangan:</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2 bg-surface rounded border border-border">
                  <span className="text-muted">Total Sesi</span>
                  <div className="font-bold text-text">{importPreview.sessionsCount} Sesi</div>
                </div>
                <div className="p-2 bg-surface rounded border border-border">
                  <span className="text-muted">Topik Dibaca</span>
                  <div className="font-bold text-text">{importPreview.topicsCount} Topik</div>
                </div>
                <div className="p-2 bg-surface rounded border border-border">
                  <span className="text-muted">Catatan & Marka</span>
                  <div className="font-bold text-text">
                    {importPreview.notesCount + importPreview.bookmarksCount} Butir
                  </div>
                </div>
                <div className="p-2 bg-surface rounded border border-border">
                  <span className="text-muted">Laporan Soal</span>
                  <div className="font-bold text-text">{importPreview.reportsCount} Laporan</div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-border">
                <span className="block text-xs font-bold text-text">
                  Pilih Metode Impor (F22-AC3):
                </span>
                <div className="space-y-2">
                  <label className="flex items-start gap-2 cursor-pointer text-xs">
                    <input
                      type="radio"
                      name="importMode"
                      value="merge"
                      checked={importMode === 'merge'}
                      onChange={() => setImportMode('merge')}
                      className="mt-0.5"
                      id="radio-mode-merge"
                    />
                    <div>
                      <strong className="text-text">Gabungkan (Merge) — Direkomendasikan</strong>
                      <p className="text-muted">
                        Menambahkan sesi dan progres baru tanpa menghapus data lokal yang sudah ada
                        di perangkat ini.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-2 cursor-pointer text-xs">
                    <input
                      type="radio"
                      name="importMode"
                      value="replace"
                      checked={importMode === 'replace'}
                      onChange={() => setImportMode('replace')}
                      className="mt-0.5"
                      id="radio-mode-replace"
                    />
                    <div>
                      <strong className="text-danger">Ganti Semua (Replace)</strong>
                      <p className="text-muted">
                        Mengosongkan seluruh data lokal di perangkat ini dan menggantinya dengan isi
                        berkas cadangan.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant={importMode === 'replace' ? 'danger' : 'primary'}
                  onClick={handleTriggerImport}
                  loading={importing}
                  disabled={importing}
                  id="btn-confirm-import"
                >
                  {importMode === 'replace'
                    ? 'Lanjutkan & Ganti Semua Data'
                    : 'Mulai Penggabungan Data'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dialog Konfirmasi Replace (F22-AC3) */}
      <Modal
        isOpen={isReplaceConfirmOpen}
        title="Konfirmasi Ganti Semua Data"
        onClose={() => setIsReplaceConfirmOpen(false)}
      >
        <div className="space-y-4">
          <p className="text-xs text-muted leading-relaxed">
            Tindakan ini akan <strong>menghapus seluruh data progres</strong> dan riwayat simulasi
            di perangkat ini dan menggantinya dengan data dari berkas cadangan. Tindakan ini tidak
            dapat dibatalkan.
          </p>
          <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t">
            <Button variant="outline" size="sm" onClick={() => setIsReplaceConfirmOpen(false)}>
              Batal
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={executeImport}
              id="btn-confirm-replace-execute"
            >
              Ya, Ganti Semua Data
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
