import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getAllReports, getSettings, saveSettings } from '../../data/repositories';
import type { ReportRecord, Settings } from '../../schema/user-data';
import { Button } from '../../ui/Button';

export function ReportsScreen(): JSX.Element {
  const [reports, setReports] = useState<ReportRecord[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [reps, sets] = await Promise.all([getAllReports(), getSettings()]);
        reps.sort((a, b) => b.created_at - a.created_at);
        setReports(reps);
        setSettings(sets);
      } catch (err) {
        console.error('Gagal memuat laporan:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleToggleExclude = async () => {
    if (!settings) return;
    const updated = {
      ...settings,
      exclude_reported_questions: !settings.exclude_reported_questions,
    };
    setSettings(updated);
    await saveSettings(updated);
  };

  const handleExportJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(reports, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `cpns-reports-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">Laporan Kekeliruan Soal</h1>
          <p className="text-xs text-muted">
            Daftar soal atau kunci yang kamu laporkan selama simulasi dan latihan mandiri.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {reports.length > 0 && (
            <Button variant="outline" onClick={handleExportJSON} id="btn-export-reports">
              📥 Ekspor JSON Laporan
            </Button>
          )}
          <Button variant="primary" onClick={() => (window.location.hash = '#/simulasi')}>
            Lobi Simulasi &rarr;
          </Button>
        </div>
      </div>

      {/* Opsi Kecualikan Soal Dilaporkan (F05-AC13, E2E-23) */}
      {settings && (
        <div className="card p-4 flex items-center justify-between gap-4 bg-surface-2 border border-border">
          <div className="space-y-0.5">
            <span className="font-bold text-sm text-text">Kecualikan Soal Dilaporkan</span>
            <p className="text-xs text-muted">
              Soal yang telah kamu laporkan tidak akan dimunculkan kembali saat latihan atau
              simulasi baru.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.exclude_reported_questions}
              onChange={handleToggleExclude}
              className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
              id="checkbox-exclude-reported"
            />
          </label>
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-muted animate-pulse">Memuat laporan...</div>
      ) : reports.length === 0 ? (
        <div className="card p-8 text-center space-y-3">
          <span className="text-3xl" aria-hidden="true">
            🎉
          </span>
          <p className="text-sm font-semibold text-text">Belum Ada Laporan Kekeliruan</p>
          <p className="text-xs text-muted">
            Jika kamu menemukan soal ambigu, typo, atau kunci yang tidak tepat saat latihan, klik
            ikon ⚠️ untuk mencatatnya di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((rep) => {
            const dateStr = new Date(rep.created_at).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div key={rep.report_id} className="card p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
                  <div className="flex items-center gap-2">
                    <span className="badge badge-warning text-[10px] uppercase font-bold">
                      {rep.reason.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-muted">
                      ID Soal:{' '}
                      <strong className="font-mono text-primary">
                        {rep.question_id || 'Umum'}
                      </strong>
                    </span>
                  </div>
                  <span className="text-xs text-muted">{dateStr}</span>
                </div>

                <div className="text-xs text-text space-y-1">
                  <div className="text-muted font-medium">Catatan Kekeliruan:</div>
                  <p className="bg-surface-2 p-3 rounded-lg leading-relaxed">{rep.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
