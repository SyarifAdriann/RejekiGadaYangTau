import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import { getAllFormations, saveFormation, deleteFormation } from '../../data/repositories';
import {
  matchProgramStudy,
  calculateWorksheetScore,
  DEFAULT_WORKSHEET_CRITERIA,
} from '../../engine/formation-matcher';
import type { FormationRecord } from '../../schema/user-data';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';

export function FormationScreen(): JSX.Element {
  const [formations, setFormations] = useState<FormationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userStudyProgram, setUserStudyProgram] = useState('Teknik Informatika');

  // Form modal tambah formasi
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAgency, setNewAgency] = useState('');
  const [newPosition, setNewPosition] = useState('Pranata Komputer Ahli Pertama');
  const [newLocation, setNewLocation] = useState('');
  const [newVacancy, setNewVacancy] = useState(1);
  const [newPrograms, setNewPrograms] = useState(
    'Teknik Informatika, Sistem Informasi, Ilmu Komputer'
  );

  async function loadData() {
    try {
      setLoading(true);
      const data = await getAllFormations();
      setFormations(data);
    } catch (err) {
      setError((err as Error).message || 'Gagal memuat formasi.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const handleLoadSeed = async () => {
    try {
      setLoading(true);
      const meta = await contentClient.getMeta();
      const seedList = (meta['formations-seed'] as FormationRecord[]) || [];
      for (const f of seedList) {
        await saveFormation(f);
      }
      await loadData();
    } catch (err) {
      setError((err as Error).message || 'Gagal memuat data contoh historis.');
      setLoading(false);
    }
  };

  const handleDeleteSeed = async () => {
    try {
      setLoading(true);
      for (const f of formations) {
        if (f.origin === 'seed') {
          await deleteFormation(f.formation_id);
        }
      }
      await loadData();
    } catch (err) {
      setError((err as Error).message || 'Gagal menghapus data contoh.');
      setLoading(false);
    }
  };

  const handleAddFormation = async (e: JSX.TargetedEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newAgency.trim() || !newPosition.trim()) return;

    try {
      const now = Date.now();
      const programs = newPrograms
        .split(',')
        .map((p) => p.trim())
        .filter((p) => p.length > 0);

      const item: FormationRecord = {
        formation_id: `user-formasi-${now}`,
        origin: 'user',
        recruitment_year: new Date().getFullYear(),
        agency_name: newAgency.trim(),
        position_name: newPosition.trim(),
        position_level: 'Ahli Pertama',
        education_level: 'S-1 / D-IV',
        accepted_program_studies: programs,
        minimum_gpa: 3.0,
        age_rule: 'Maksimal 35 tahun',
        special_requirements: [],
        work_unit: 'Pusat Data dan Informasi',
        placement_location: newLocation.trim() || 'Jakarta',
        vacancy_count: Number(newVacancy) || 1,
        job_description: 'Pengelolaan sistem informasi dan infrastruktur TI instansi.',
        selection_stages: ['Administrasi', 'SKD CAT', 'SKB'],
        skb_components: ['CAT SKB'],
        skb_component_weights: [1.0],
        service_commitment: 'Sesuai ketentuan instansi',
        official_announcement_url: null,
        announcement_date: null,
        verified_at: null,
        verification_status: 'belum_terverifikasi',
        weights_profile: null,
        worksheet_scores: {
          kesesuaian_prodi: 80,
          lokasi_penempatan: 70,
          jumlah_formasi: 60,
          jenjang_karir: 75,
          beban_skb: 80,
        },
        personal_notes: null,
        created_at: now,
        updated_at: now,
      };

      await saveFormation(item);
      setShowAddModal(false);
      setNewAgency('');
      setNewLocation('');
      await loadData();
    } catch (err) {
      setError((err as Error).message || 'Gagal menyimpan formasi baru.');
    }
  };

  const handleUpdateScore = async (
    formation: FormationRecord,
    criterionKey: string,
    val: number
  ) => {
    const scores = { ...(formation.worksheet_scores || {}), [criterionKey]: val };
    const updated: FormationRecord = {
      ...formation,
      worksheet_scores: scores,
      updated_at: Date.now(),
    };
    await saveFormation(updated);
    setFormations((prev) =>
      prev.map((f) => (f.formation_id === formation.formation_id ? updated : f))
    );
  };

  const handleDeleteItem = async (id: string) => {
    await deleteFormation(id);
    setFormations((prev) => prev.filter((f) => f.formation_id !== id));
  };

  return (
    <div className="container-app py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">
            Lembar Kerja Pembanding Formasi CPNS (F-08)
          </h1>
          <p className="text-sm text-muted mt-1">
            Bandingkan formasi instansi target, cocokkan kualifikasi jurusan secara otomatis, dan
            hitung bobot prioritas objektif.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleLoadSeed}>
            📥 Muat Contoh Historis
          </Button>
          <Button variant="primary" onClick={() => setShowAddModal(true)}>
            + Tambah Formasi
          </Button>
        </div>
      </div>

      {/* Label Kejujuran Regulasi Formasi (MQ-09, R-04) */}
      <div className="p-4 rounded-xl bg-surface-2 border-l-4 border-primary text-xs space-y-1">
        <div className="font-semibold text-text flex items-center gap-1.5">
          <span>ℹ️</span> <strong>Pernyataan Kejujuran Data Formasi</strong>
        </div>
        <p className="text-muted leading-relaxed">
          Data contoh historis bersumber dari pengumuman seleksi tahun anggaran sebelumnya (Bab 0
          Research Pack). Persyaratan kualifikasi pendidikan, sertifikat, kuota, dan tahapan SKB
          resmi selalu merujuk pada pengumuman resmi instansi di <code>sscasn.bkn.go.id</code> pada
          periode aktif.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-danger/10 border border-danger text-danger text-sm">
          {error}
        </div>
      )}

      {/* Pencocok Program Studi */}
      <Card title="Pencocok Program Studi / Kualifikasi Jurusan">
        <div className="space-y-3 text-xs">
          <p className="text-muted">
            Ketik nama program studi ijazahmu untuk melihat status kecocokan otomatis pada seluruh
            formasi yang tersimpan:
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              className="flex-1 p-2.5 rounded-lg border bg-surface text-text border-border font-medium"
              placeholder="Contoh: Teknik Informatika, S1 Sistem Informasi, Ilmu Komputer..."
              value={userStudyProgram}
              onInput={(e) => setUserStudyProgram((e.target as HTMLInputElement).value)}
            />
          </div>
        </div>
      </Card>

      {/* Daftar & Tabel Pembanding Formasi */}
      {loading ? (
        <div className="p-8 text-center text-muted">Memuat data formasi...</div>
      ) : formations.length === 0 ? (
        <div className="card p-8 text-center space-y-3">
          <p className="text-muted text-sm">Belum ada formasi yang tersimpan.</p>
          <div className="flex justify-center gap-3">
            <Button variant="primary" onClick={handleLoadSeed}>
              Muat Data Contoh Historis
            </Button>
            <Button variant="outline" onClick={() => setShowAddModal(true)}>
              Tambah Formasi Manual
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-text">Formasi Tersimpan ({formations.length})</h2>
            {formations.some((f) => f.origin === 'seed') && (
              <button
                type="button"
                onClick={handleDeleteSeed}
                className="text-xs text-danger hover:underline"
              >
                Hapus Data Contoh Historis
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {formations.map((f) => {
              const matchResult = matchProgramStudy(
                userStudyProgram,
                f.accepted_program_studies || []
              );
              const scores = f.worksheet_scores || {
                kesesuaian_prodi: 70,
                lokasi_penempatan: 70,
                jumlah_formasi: 70,
                jenjang_karir: 70,
                beban_skb: 70,
              };
              const totalWeightedScore = calculateWorksheetScore(
                scores,
                DEFAULT_WORKSHEET_CRITERIA
              );

              return (
                <div
                  key={f.formation_id}
                  className="card p-5 bg-surface border border-border rounded-xl space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="badge badge-sm uppercase text-[10px] font-mono">
                          {f.verification_status.replace('_', ' ')}
                        </span>
                        <h3 className="font-bold text-base text-text mt-1">{f.position_name}</h3>
                        <p className="text-xs text-muted">{f.agency_name}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold font-mono text-primary">
                          {totalWeightedScore.toFixed(1)}
                        </div>
                        <div className="text-[10px] text-muted">Skor Prioritas</div>
                      </div>
                    </div>

                    {/* Status Kecocokan Jurusan */}
                    <div className="pt-2">
                      <div className="text-xs font-semibold text-text mb-1">
                        Status Kualifikasi ({userStudyProgram}):
                      </div>
                      <div
                        className={`p-2.5 rounded-lg text-xs font-medium border ${
                          matchResult.status === 'cocok_persis'
                            ? 'bg-success/10 text-success border-success/30'
                            : matchResult.status === 'perlu_cek_manual'
                              ? 'bg-warning/10 text-warning border-warning/30'
                              : 'bg-danger/10 text-danger border-danger/30'
                        }`}
                      >
                        {matchResult.status === 'cocok_persis' &&
                          '✓ Cocok Persis dengan Kualifikasi'}
                        {matchResult.status === 'perlu_cek_manual' &&
                          '⚠️ Perlu Verifikasi Manual / Rumpun Serumpun'}
                        {matchResult.status === 'tidak_ditemukan' &&
                          '✗ Tidak Ditemukan dalam Kualifikasi'}
                        <div className="text-[11px] opacity-80 mt-0.5">{matchResult.message}</div>
                      </div>
                    </div>

                    {/* Informasi Pokok */}
                    <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-border">
                      <div>
                        <span className="text-muted block text-[10px]">Lokasi Penempatan</span>
                        <span className="font-medium text-text">{f.placement_location ?? '-'}</span>
                      </div>
                      <div>
                        <span className="text-muted block text-[10px]">Alokasi Kuota</span>
                        <span className="font-medium text-text">
                          {f.vacancy_count ?? '-'} Formasi
                        </span>
                      </div>
                    </div>

                    {/* Input Lembar Kerja Pembobotan */}
                    <div className="pt-2 border-t border-border space-y-2">
                      <div className="text-xs font-semibold text-text">
                        Lembar Kerja Pembobotan Mandiri (0–100):
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                        {Object.entries(scores).map(([k, val]) => (
                          <div key={k} className="p-2 rounded bg-surface-2 border border-border">
                            <label className="text-[10px] text-muted block capitalize truncate">
                              {k.replace('_', ' ')}
                            </label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={val}
                              onChange={(e) =>
                                handleUpdateScore(
                                  f,
                                  k,
                                  Number((e.target as HTMLInputElement).value)
                                )
                              }
                              className="w-full p-1 text-xs border rounded bg-surface text-text mt-1 font-mono"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                    <span className="text-muted text-[11px]">
                      Jurusan diterima: {(f.accepted_program_studies || []).join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(f.formation_id)}
                      className="text-danger hover:underline text-xs"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal Tambah Formasi */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-[1050] flex items-center justify-center p-4">
          <div className="card p-6 max-w-lg w-full bg-surface border border-border rounded-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-bold text-lg text-text">Tambah Formasi Target Baru</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-muted hover:text-text font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddFormation} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-text">Nama Instansi *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kementerian Komunikasi dan Digital"
                  value={newAgency}
                  onInput={(e) => setNewAgency((e.target as HTMLInputElement).value)}
                  className="w-full p-2 border rounded-lg bg-surface text-text border-border"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1 text-text">Nama Jabatan *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pranata Komputer Ahli Pertama"
                  value={newPosition}
                  onInput={(e) => setNewPosition((e.target as HTMLInputElement).value)}
                  className="w-full p-2 border rounded-lg bg-surface text-text border-border"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1 text-text">Lokasi</label>
                  <input
                    type="text"
                    placeholder="Contoh: Jakarta"
                    value={newLocation}
                    onInput={(e) => setNewLocation((e.target as HTMLInputElement).value)}
                    className="w-full p-2 border rounded-lg bg-surface text-text border-border"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1 text-text">Jumlah Kuota Formasi</label>
                  <input
                    type="number"
                    min="1"
                    value={newVacancy}
                    onChange={(e) => setNewVacancy(Number((e.target as HTMLInputElement).value))}
                    className="w-full p-2 border rounded-lg bg-surface text-text border-border"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold block mb-1 text-text">
                  Kualifikasi Pendidikan Diterima (Pisahkan koma)
                </label>
                <textarea
                  rows={2}
                  value={newPrograms}
                  onInput={(e) => setNewPrograms((e.target as HTMLTextAreaElement).value)}
                  className="w-full p-2 border rounded-lg bg-surface text-text border-border"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-border">
                <Button variant="outline" onClick={() => setShowAddModal(false)}>
                  Batal
                </Button>
                <Button variant="primary" type="submit">
                  Simpan Formasi
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
