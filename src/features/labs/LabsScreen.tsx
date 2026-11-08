import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import { getAllLabProgress } from '../../data/repositories';
import type { LabSource } from '../../schema/content';
import type { LabProgress } from '../../schema/user-data';
import { Card } from '../../ui/Card';

export function LabsScreen(): JSX.Element {
  const [labs, setLabs] = useState<LabSource[]>([]);
  const [progressMap, setProgressMap] = useState<Map<string, LabProgress>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [loadedLabs, allProgress] = await Promise.all([
          contentClient.getLabs(),
          getAllLabProgress(),
        ]);
        setLabs(loadedLabs);

        const map = new Map<string, LabProgress>();
        for (const p of allProgress) {
          map.set(p.lab_id, p);
        }
        setProgressMap(map);
      } catch (err) {
        setError((err as Error).message || 'Gagal memuat daftar lab praktik.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-muted">Memuat 10 Lab Praktik IT...</div>;
  }

  const miniLabs = labs.filter((l) => l.kind === 'mini_lab');
  const miniCases = labs.filter((l) => l.kind === 'mini_case');

  return (
    <div className="container-app py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">10 Lab Praktik IT & Studi Kasus SKB</h1>
          <p className="text-sm text-muted mt-1">
            Praktik teknis langsung untuk memperkuat kesiapan ujian praktik kerja dan wawancara teknis SKB CPNS Jalur IT.
          </p>
        </div>
        <a href="#/skb" className="btn btn-outline text-xs">
          ← Kembali ke Modul SKB
        </a>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-danger/10 border border-danger text-danger text-sm">
          {error}
        </div>
      )}

      {/* 6 Mini-Labs */}
      <Card title="6 Mini-Lab Teknis (Bab 9 §9.8)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          {miniLabs.map((lab) => {
            const prog = progressMap.get(lab.lab_id);
            const isDone = prog && prog.total_score > 0;
            return (
              <div
                key={lab.lab_id}
                className="p-4 rounded-xl bg-surface-2 border border-border flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="badge badge-sm uppercase text-[10px] font-mono">
                      {lab.kind.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-muted">⏱️ {lab.est_minutes} menit</span>
                  </div>
                  <h3 className="font-bold text-sm text-text leading-snug">{lab.title}</h3>
                  <p className="text-xs text-muted line-clamp-2">{lab.scenario}</p>
                </div>

                {lab.safety_notice && (
                  <div className="text-[11px] p-2 rounded bg-warning/10 text-warning border border-warning/20">
                    ⚠️ <em>Memerlukan lingkungan sandbox aman.</em>
                  </div>
                )}

                <div className="pt-2 border-t border-border flex items-center justify-between">
                  <div>
                    {isDone ? (
                      <span className="text-xs font-semibold text-primary">
                        ✓ Skor: {prog.total_score}/{prog.max_score}
                      </span>
                    ) : (
                      <span className="text-xs text-muted">Belum dikerjakan</span>
                    )}
                  </div>
                  <a
                    href={`#/labs/${lab.lab_id}`}
                    className="btn btn-primary text-xs py-1.5 px-3"
                  >
                    Buka Lab →
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* 4 Mini-Cases */}
      <Card title="4 Studi Kasus Tata Kelola & Regulasi (Bab 10 §10.8)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          {miniCases.map((lab) => {
            const prog = progressMap.get(lab.lab_id);
            const isDone = prog && prog.total_score > 0;
            return (
              <div
                key={lab.lab_id}
                className="p-4 rounded-xl bg-surface-2 border border-border flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="badge badge-sm uppercase text-[10px] font-mono">
                      {lab.kind.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-muted">⏱️ {lab.est_minutes} menit</span>
                  </div>
                  <h3 className="font-bold text-sm text-text leading-snug">{lab.title}</h3>
                  <p className="text-xs text-muted line-clamp-2">{lab.scenario}</p>
                </div>

                {lab.safety_notice && (
                  <div className="text-[11px] p-2 rounded bg-warning/10 text-warning border border-warning/20">
                    ⚠️ <em>Memerlukan lingkungan sandbox aman.</em>
                  </div>
                )}

                <div className="pt-2 border-t border-border flex items-center justify-between">
                  <div>
                    {isDone ? (
                      <span className="text-xs font-semibold text-primary">
                        ✓ Skor: {prog.total_score}/{prog.max_score}
                      </span>
                    ) : (
                      <span className="text-xs text-muted">Belum dikerjakan</span>
                    )}
                  </div>
                  <a
                    href={`#/labs/${lab.lab_id}`}
                    className="btn btn-primary text-xs py-1.5 px-3"
                  >
                    Buka Kasus →
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

