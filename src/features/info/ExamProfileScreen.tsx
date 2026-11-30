import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import {
  getAllCustomExamProfiles,
  saveCustomExamProfile,
  getSettings,
  saveSettings,
} from '../../data/repositories';
import { validateExamProfile } from '../../engine/exam-profile';
import type { ExamProfile } from '../../schema/content';
import { Button } from '../../ui/Button';
import { FormInput } from '../../ui/FormInput';
import { ProfileBadge } from '../../ui/ProfileBadge';
import { FreshnessBanner } from '../../ui/FreshnessBanner';

export function ExamProfileScreen(): JSX.Element {
  const [baselineProfile, setBaselineProfile] = useState<ExamProfile | null>(null);
  const [activeProfile, setActiveProfile] = useState<ExamProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [savedSuccess, setSavedSuccess] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [config, customs, settings] = await Promise.all([
          contentClient.getConfig(),
          getAllCustomExamProfiles(),
          getSettings(),
        ]);

        const base = config.exam_profiles?.[0] || {
          exam_profile_id: 'skd-ta2024',
          kind: 'skd',
          title: 'SKD CPNS — baseline TA 2024',
          valid_year: 2024,
          origin: 'baseline',
          duration_minutes: 100,
          subtests: [
            {
              subtest: 'twk',
              question_count: 30,
              scoring_model: 'benar_salah',
              points_per_correct: 5,
              max_score: 150,
            },
            {
              subtest: 'tiu',
              question_count: 35,
              scoring_model: 'benar_salah',
              points_per_correct: 5,
              max_score: 175,
            },
            {
              subtest: 'tkp',
              question_count: 45,
              scoring_model: 'tkp_bobot',
              max_points_per_question: 5,
              max_score: 225,
            },
          ],
          categories: [],
          final_score: {
            skd_weight: 0.4,
            skb_weight: 0.6,
            tie_break_order: ['skd_cumulative', 'tkp', 'tiu', 'twk', 'ipk', 'usia_tertinggi'],
          },
        };

        setBaselineProfile(base as ExamProfile);

        const currentActive =
          customs.find((c) => c.exam_profile_id === settings.default_exam_profile_id) || base;
        setActiveProfile(JSON.parse(JSON.stringify(currentActive)));
      } catch (err) {
        console.error('Gagal memuat profil ujian:', err);
      }
    }
    load();
  }, []);

  const handleDuplicateToCustom = () => {
    if (!baselineProfile) return;
    const duplicated: ExamProfile = {
      ...JSON.parse(JSON.stringify(baselineProfile)),
      exam_profile_id: `custom-${Date.now()}`,
      origin: 'user',
      title: 'Kustomisasi Profil SKD (Eksperimen)',
    };
    setActiveProfile(duplicated);
    setIsEditing(true);
    setValidationErrors([]);
  };

  const handleRestoreBaseline = async () => {
    if (!baselineProfile) return;
    const restored = JSON.parse(JSON.stringify(baselineProfile));
    setActiveProfile(restored);
    setIsEditing(false);
    setValidationErrors([]);

    const settings = await getSettings();
    await saveSettings({
      ...settings,
      default_exam_profile_id: baselineProfile.exam_profile_id,
    });
    setSavedSuccess('Profil berhasil dikembalikan ke baseline resmi SKD TA 2024.');
    setTimeout(() => setSavedSuccess(null), 4000);
  };

  const handleSaveCustom = async () => {
    if (!activeProfile) return;
    const validation = validateExamProfile(activeProfile);
    if (!validation.valid) {
      setValidationErrors(validation.errors);
      return;
    }

    setValidationErrors([]);
    await saveCustomExamProfile(activeProfile);

    const settings = await getSettings();
    await saveSettings({
      ...settings,
      default_exam_profile_id: activeProfile.exam_profile_id,
    });

    setIsEditing(false);
    setSavedSuccess('Profil ujian kustom berhasil disimpan dan diaktifkan.');
    setTimeout(() => setSavedSuccess(null), 4000);
  };

  if (!activeProfile) {
    return <div className="p-8 text-center text-muted">Memuat data profil ujian...</div>;
  }

  const isUserCustom = activeProfile.origin === 'user';

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">Info Regulasi &amp; Profil Ujian</h1>
          <p className="text-xs text-muted">
            Format ujian, durasi, komposisi soal, dan passing grade resmi CPNS (KepmenPANRB No.
            321/2024).
          </p>
        </div>
        <ProfileBadge
          profileName={activeProfile.title}
          isBaseline={!isUserCustom}
          year={activeProfile.valid_year}
        />
      </div>

      <FreshnessBanner />

      {savedSuccess && (
        <div className="p-3 bg-success-bg border border-success/30 rounded-lg text-success text-xs font-semibold">
          {savedSuccess}
        </div>
      )}

      {/* Detail Profil Aktif */}
      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
          <div>
            <h2 className="font-bold text-lg text-text">{activeProfile.title}</h2>
            <div className="text-xs text-muted flex items-center gap-2 mt-1">
              <span>
                Tahun Valid: <strong>{activeProfile.valid_year}</strong>
              </span>
              <span>•</span>
              <span>
                Asal: <strong className="capitalize">{activeProfile.origin}</strong>
              </span>
              <span>•</span>
              <span>
                Durasi: <strong>{activeProfile.duration_minutes} Menit</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing && !isUserCustom && (
              <Button
                variant="secondary"
                onClick={handleDuplicateToCustom}
                id="btn-duplicate-profile"
              >
                Duplikasi &amp; Ubah Profil
              </Button>
            )}
            {isUserCustom && !isEditing && (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                Edit Profil Kustom
              </Button>
            )}
            {isUserCustom && (
              <Button variant="outline" onClick={handleRestoreBaseline} id="btn-restore-baseline">
                Kembalikan ke Baseline
              </Button>
            )}
          </div>
        </div>

        {/* Form Edit Jika isEditing */}
        {isEditing ? (
          <div className="space-y-4">
            <FormInput
              id="edit-title"
              label="Nama Profil"
              value={activeProfile.title}
              onChange={(e) =>
                setActiveProfile({ ...activeProfile, title: (e.target as HTMLInputElement).value })
              }
            />

            <FormInput
              id="edit-duration"
              label="Durasi Ujian (Menit)"
              type="number"
              value={activeProfile.duration_minutes}
              min={10}
              max={240}
              onChange={(e) =>
                setActiveProfile({
                  ...activeProfile,
                  duration_minutes: Number((e.target as HTMLInputElement).value),
                })
              }
            />

            <h3 className="font-bold text-sm text-text pt-2 border-t">Jumlah Soal Subtes:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeProfile.subtests.map((st, idx) => (
                <div key={st.subtest} className="p-3 bg-surface-2 rounded-lg border space-y-2">
                  <div className="font-bold text-xs uppercase text-text">{st.subtest}</div>
                  <FormInput
                    id={`subtest-qc-${st.subtest}`}
                    label="Jumlah Soal"
                    type="number"
                    value={st.question_count}
                    min={1}
                    max={100}
                    onChange={(e) => {
                      const count = Number((e.target as HTMLInputElement).value);
                      const point =
                        st.scoring_model === 'benar_salah'
                          ? (st.points_per_correct ?? 5)
                          : (st.max_points_per_question ?? 5);
                      const updated = [...activeProfile.subtests];
                      updated[idx] = { ...st, question_count: count, max_score: count * point };
                      setActiveProfile({ ...activeProfile, subtests: updated });
                    }}
                  />
                  <div className="text-[11px] text-muted">
                    Skor Maksimal: <strong>{st.max_score}</strong>
                  </div>
                </div>
              ))}
            </div>

            {/* Error Validasi Inline (E2E-15) */}
            {validationErrors.length > 0 && (
              <div className="p-3 bg-danger-bg border border-danger/30 rounded-lg text-danger text-xs space-y-1">
                <div className="font-bold">Profil Tidak Valid:</div>
                <ul className="list-disc list-inside">
                  {validationErrors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-3 border-t">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Batal
              </Button>
              <Button variant="primary" onClick={handleSaveCustom} id="btn-save-custom-profile">
                Simpan &amp; Terapkan Profil
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-muted">
              Komposisi Soal &amp; Nilai Maksimal:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activeProfile.subtests.map((st) => (
                <div key={st.subtest} className="p-4 rounded-xl bg-surface-2 border border-border">
                  <div className="font-bold text-sm uppercase text-text">{st.subtest}</div>
                  <div className="text-xl font-bold font-mono text-primary mt-1">
                    {st.question_count} Soal
                  </div>
                  <div className="text-xs text-muted mt-0.5">
                    Skor Maksimal: {st.max_score} Poin
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-surface-2 rounded-lg text-xs text-muted leading-relaxed">
              Sesi ujian yang telah dikerjakan sebelumnya tetap menggunakan snapshot profil saat
              sesi tersebut dibuat (ARCHITECTURE §8.1).
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
