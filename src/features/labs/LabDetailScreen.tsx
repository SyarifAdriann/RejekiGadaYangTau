import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import { getLabProgress, saveLabProgress } from '../../data/repositories';
import type { LabSource } from '../../schema/content';
import type { LabProgress } from '../../schema/user-data';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';

export interface LabDetailScreenProps {
  labId: string;
}

export function LabDetailScreen({ labId }: LabDetailScreenProps): JSX.Element {
  const [lab, setLab] = useState<LabSource | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selfScores, setSelfScores] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState<string>('');
  const [attempts, setAttempts] = useState<{ at: number; total_score: number }[]>([]);
  const [showModelAnswer, setShowModelAnswer] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    async function loadLab() {
      try {
        setLoading(true);
        const [loadedLabs, existingProg] = await Promise.all([
          contentClient.getLabs(),
          getLabProgress(labId),
        ]);

        const targetLab = loadedLabs.find((l) => l.lab_id === labId);
        if (!targetLab) {
          throw new Error(`Lab dengan ID "${labId}" tidak ditemukan.`);
        }
        setLab(targetLab);

        if (existingProg) {
          setSelfScores(existingProg.self_scores || {});
          setNotes(existingProg.notes || '');
          setAttempts(existingProg.attempts || []);
        }
      } catch (err) {
        setError((err as Error).message || 'Gagal memuat detail lab.');
      } finally {
        setLoading(false);
      }
    }
    loadLab();
  }, [labId]);

  if (loading) {
    return <div className="p-8 text-center text-muted">Memuat lembar lab praktik...</div>;
  }

  if (error || !lab) {
    return (
      <div className="container-app py-8">
        <div className="card p-6 text-center space-y-4">
          <h2 className="text-xl font-bold text-danger">Lab Tidak Ditemukan</h2>
          <p className="text-sm text-muted">{error || 'Data lab tidak tersedia.'}</p>
          <a href="#/labs" className="btn btn-outline text-xs">
            ← Kembali ke Daftar Lab
          </a>
        </div>
      </div>
    );
  }

  const maxScore = lab.rubric.length * 5;
  const currentTotalScore = lab.rubric.reduce(
    (sum, c) => sum + (selfScores[c.criterion_id] ?? 0),
    0
  );

  const handleScoreChange = (criterionId: string, score: number) => {
    setSelfScores((prev) => ({
      ...prev,
      [criterionId]: score,
    }));
    setSavedSuccess(false);
  };

  const handleSaveProgress = async () => {
    try {
      const now = Date.now();
      const newAttempts = [...attempts, { at: now, total_score: currentTotalScore }];
      const prog: LabProgress = {
        lab_id: labId,
        self_scores: selfScores,
        total_score: currentTotalScore,
        max_score: maxScore,
        notes: notes.trim() ? notes.trim() : null,
        completed_at: now,
        attempts: newAttempts,
      };

      await saveLabProgress(prog);
      setAttempts(newAttempts);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      setError((err as Error).message || 'Gagal menyimpan progres asesmen.');
    }
  };

  return (
    <div className="container-app py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-sm uppercase font-mono text-[10px]">
              {lab.kind.replace('_', ' ')}
            </span>
            <span className="text-xs text-muted">⏱️ Target: {lab.est_minutes} Menit</span>
          </div>
          <h1 className="text-2xl font-bold text-text">{lab.title}</h1>
        </div>
        <a href="#/labs" className="btn btn-outline text-xs">
          ← Kembali ke Daftar Lab
        </a>
      </div>

      {/* Pernyataan Keselamatan & Etika (CS-19, V-31) */}
      {lab.safety_notice && (
        <div
          className="p-4 rounded-xl bg-warning/15 border-l-4 border-warning text-xs space-y-1.5"
          role="alert"
        >
          <div className="font-bold text-warning flex items-center gap-1.5">
            <span>🛡️</span>{' '}
            <strong>Pernyataan Keselamatan & Etika Pengujian Keamanan (UU ITE)</strong>
          </div>
          <p className="text-text leading-relaxed">{lab.safety_notice}</p>
        </div>
      )}

      {/* Skenario & Langkah Kerja */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Skenario Permasalahan">
          <div className="space-y-4 text-xs leading-relaxed text-text">
            <p className="p-3 rounded-lg bg-surface-2 border border-border">{lab.scenario}</p>

            <div>
              <h4 className="font-bold text-sm text-text mb-2">Instruksi Langkah Pengerjaan:</h4>
              <ol className="list-decimal pl-5 space-y-1.5 text-muted">
                {lab.steps.map((st, idx) => (
                  <li key={idx}>
                    <span className="text-text">{st}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h4 className="font-bold text-sm text-text mb-2">
                Luaran (Deliverables) yang Diharapkan:
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-muted">
                {lab.deliverables.map((d, idx) => (
                  <li key={idx}>
                    <span className="text-text">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        {/* Rubrik Penilaian Diri (Self-Assessment) */}
        <Card title={`Rubrik Evaluasi Diri (Skor: ${currentTotalScore} / ${maxScore})`}>
          <div className="space-y-4 text-xs">
            <p className="text-muted text-[11px]">
              Nilai hasil kerjamu secara jujur berdasarkan kriteria rubrik baku di bawah ini (0 =
              Belum, 3 = Parsial/Cukup, 5 = Sesuai Standar Lengkap).
            </p>

            <div className="space-y-3">
              {lab.rubric.map((criterion) => {
                const selectedScore = selfScores[criterion.criterion_id] ?? 0;
                return (
                  <div
                    key={criterion.criterion_id}
                    className="p-3 rounded-lg bg-surface-2 border border-border space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-text">{criterion.label}</span>
                      <span className="badge badge-sm font-mono">{selectedScore} / 5 pt</span>
                    </div>

                    <div className="flex gap-2 pt-1">
                      {[0, 3, 5].map((scoreVal) => (
                        <label
                          key={scoreVal}
                          className={`flex-1 flex items-center justify-center p-1.5 rounded border text-xs cursor-pointer transition ${
                            selectedScore === scoreVal
                              ? 'bg-primary text-white border-primary font-bold'
                              : 'bg-surface border-border text-text hover:bg-surface-3'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`rubric-${criterion.criterion_id}`}
                            value={scoreVal}
                            checked={selectedScore === scoreVal}
                            onChange={() => handleScoreChange(criterion.criterion_id, scoreVal)}
                            className="sr-only"
                          />
                          <span>
                            {scoreVal === 0
                              ? '0 (Belum)'
                              : scoreVal === 3
                                ? '3 (Cukup)'
                                : '5 (Sempurna)'}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <label className="font-semibold block mb-1 text-text">
                Catatan & Temuan Pribadi:
              </label>
              <textarea
                rows={3}
                className="w-full p-2 text-xs border rounded-lg bg-surface text-text border-border"
                placeholder="Tulis kendala teknis, catatan arsitektur, atau solusi yang kamu terapkan..."
                value={notes}
                onInput={(e) => {
                  setNotes((e.target as HTMLTextAreaElement).value);
                  setSavedSuccess(false);
                }}
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <div>
                {savedSuccess && (
                  <span className="text-xs font-semibold text-success">✓ Progres tersimpan!</span>
                )}
              </div>
              <Button variant="primary" onClick={handleSaveProgress}>
                💾 Simpan Asesmen Mandiri
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Contoh Jawaban & Solusi Model (Accordion) */}
      <Card title="Solusi Model & Pembahasan Komprehensif">
        <div className="space-y-3 text-xs">
          <p className="text-muted">
            Buka solusi model untuk mencocokkan pendekatan arsitektur, konfigurasi kode, dan format
            dokumenmu dengan praktik terbaik standar industri dan regulasi pemerintah.
          </p>

          <Button variant="outline" onClick={() => setShowModelAnswer(!showModelAnswer)}>
            {showModelAnswer ? 'Tutup Contoh Solusi' : '👁️ Buka Contoh Jawaban / Solusi Model'}
          </Button>

          {showModelAnswer && (
            <div className="mt-4 p-4 rounded-xl bg-surface-2 border border-border space-y-3 animate-fade-in">
              <h4 className="font-bold text-sm text-text border-b border-border pb-2">
                Solusi Model Resmi:
              </h4>
              <div className="font-mono text-xs text-text whitespace-pre-wrap leading-relaxed bg-surface p-4 rounded-lg border border-border overflow-x-auto">
                {lab.model_answer}
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
