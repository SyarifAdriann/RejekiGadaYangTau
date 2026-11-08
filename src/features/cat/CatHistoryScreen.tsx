import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getAllSessions } from '../../data/repositories';
import { formatDuration } from '../../engine/timer';
import type { Session } from '../../schema/user-data';
import { Button } from '../../ui/Button';

export function CatHistoryScreen(): JSX.Element {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [modeFilter, setModeFilter] = useState<string>('all');

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const all = await getAllSessions();
        // Urutkan terbaru ke terlama
        all.sort((a, b) => (b.started_at || 0) - (a.started_at || 0));
        setSessions(all);
      } catch (err) {
        console.error('Gagal memuat riwayat sesi:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = sessions.filter((s) => {
    if (modeFilter === 'all') return true;
    return s.mode === modeFilter;
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">Riwayat Simulasi &amp; Latihan</h1>
          <p className="text-xs text-muted">
            Daftar seluruh sesi ujian, mini-test, dan latihan yang pernah dikerjakan.
          </p>
        </div>
        <Button variant="outline" onClick={() => (window.location.hash = '#/simulasi')}>
          &larr; Lobi Simulasi
        </Button>
      </div>

      {/* Filter Mode */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {['all', 'ujian_penuh', 'mini_test', 'diagnostik', 'latihan'].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setModeFilter(m)}
            className={`px-3 py-1.5 rounded-lg border font-semibold capitalize ${
              modeFilter === m
                ? 'bg-primary text-white border-primary'
                : 'bg-surface border-border text-muted hover:text-text'
            }`}
          >
            {m === 'all' ? 'Semua Sesi' : m.replace('_', ' ')}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-8 text-center text-muted animate-pulse">Memuat riwayat sesi...</div>
      ) : filtered.length === 0 ? (
        <div className="card p-8 text-center space-y-3">
          <p className="text-sm text-muted">Belum ada sesi simulasi untuk mode ini.</p>
          <Button variant="primary" onClick={() => (window.location.hash = '#/simulasi')}>
            Mulai Simulasi Baru &rarr;
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((s) => {
            const dateStr = s.started_at
              ? new Date(s.started_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : 'Waktu tidak tercatat';

            const durationUsedMs = s.finished_at && s.started_at
              ? Math.max(0, s.finished_at - s.started_at)
              : 0;

            const isPassed = s.result?.category_result?.met;

            return (
              <div
                key={s.session_id}
                className="card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 hover:border-primary transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="badge badge-primary uppercase text-[10px] font-bold">
                      {s.mode.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-muted capitalize">
                      Kategori: <strong>{s.formation_category}</strong>
                    </span>
                    <span className="text-xs text-muted">•</span>
                    <span className="text-xs text-muted">{dateStr}</span>
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    <div className="text-lg font-bold font-mono text-primary">
                      {s.result ? `${s.result.total_score} Poin` : 'Belum Dinilai'}
                    </div>
                    {s.result?.subtest_scores && (
                      <div className="text-xs text-muted">
                        TWK: {s.result.subtest_scores.twk?.score ?? 0} • TIU: {s.result.subtest_scores.tiu?.score ?? 0} • TKP: {s.result.subtest_scores.tkp?.score ?? 0}
                      </div>
                    )}
                    {s.time_policy !== 'none' && durationUsedMs > 0 && (
                      <div className="text-xs text-muted">
                        ⏱️ {formatDuration(durationUsedMs)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {s.status === 'selesai' && s.result?.category_result && (
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded border ${
                        isPassed
                          ? 'bg-success-bg border-success text-success'
                          : 'bg-danger-bg border-danger text-danger'
                      }`}
                    >
                      {isPassed ? '✓ Lulus PG' : '✗ Tidak Lulus'}
                    </span>
                  )}

                  {s.status === 'berjalan' ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => (window.location.hash = `#/simulasi/ujian/${s.session_id}`)}
                    >
                      Lanjutkan &rarr;
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => (window.location.hash = `#/simulasi/hasil/${s.session_id}`)}
                    >
                      Lihat Hasil &rarr;
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
