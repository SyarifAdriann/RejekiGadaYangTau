import { JSX } from 'preact';
import { useState } from 'preact/hooks';
import { useLocation } from 'wouter-preact';
import {
  saveUserProfile,
  setMeta,
  saveSettings,
  getSettings,
  DEFAULT_SETTINGS,
} from '../../data/repositories';
import type { FormationCategory, TargetPosition } from '../../schema/enums';
import { Button } from '../../ui/Button';
import { FormInput } from '../../ui/FormInput';
import { FormSelect } from '../../ui/FormSelect';

export const IT_TARGET_POSITIONS: { id: TargetPosition; label: string }[] = [
  { id: 'pranata_komputer', label: 'Pranata Komputer' },
  { id: 'penata_kelola_sistem_ti', label: 'Penata Kelola Sistem TI' },
  { id: 'manggala_informatika', label: 'Manggala Informatika' },
  { id: 'sandiman', label: 'Sandiman' },
  { id: 'statistisi', label: 'Statistisi' },
  { id: 'belum_tahu', label: 'Belum Tahu / Eksplorasi Dulu' },
];

export const FORMATION_CATEGORIES = [
  { value: 'umum', label: 'Umum' },
  { value: 'cumlaude', label: 'Lulusan Terbaik (Cumlaude)' },
  { value: 'disabilitas', label: 'Penyandang Disabilitas' },
  { value: 'papua', label: 'Putra/Putri Papua' },
  { value: 'daerah_tertinggal', label: 'Putra/Putri Daerah Tertinggal' },
];

export function OnboardingScreen(): JSX.Element {
  const [, navigate] = useLocation();
  const [step, setStep] = useState(1);

  // Form State
  const [targetPositions, setTargetPositions] = useState<TargetPosition[]>(['pranata_komputer']);
  const [targetDate, setTargetDate] = useState<string>('');
  const [dailyMinutes, setDailyMinutes] = useState<number>(60);
  const [formationCategory, setFormationCategory] = useState<string>('umum');

  const completeOnboarding = async (destination = '/belajar') => {
    try {
      await saveUserProfile({
        onboarding_completed_at: Date.now(),
        target_positions: targetPositions,
        skb_track_enabled: true,
        test_date: targetDate || null,
        daily_minutes: dailyMinutes,
        formation_category: formationCategory as FormationCategory,
        degree_program_name: null,
      });

      const curSettings = (await getSettings()) ?? DEFAULT_SETTINGS;
      await saveSettings({
        ...curSettings,
        default_formation_category: formationCategory as FormationCategory,
      });

      await setMeta('first_run_completed', true);
    } catch (e) {
      console.warn('Gagal menyimpan profil onboarding:', e);
    }
    navigate(destination);
  };

  const handleSkip = () => {
    completeOnboarding('/belajar');
  };

  const togglePosition = (posId: TargetPosition) => {
    setTargetPositions((prev) => {
      if (posId === 'belum_tahu') return ['belum_tahu'];
      const filtered = prev.filter((p) => p !== 'belum_tahu');
      if (filtered.includes(posId)) {
        const next = filtered.filter((p) => p !== posId);
        return next.length === 0 ? ['belum_tahu'] : next;
      } else {
        return [...filtered, posId];
      }
    });
  };

  return (
    <div className="onboarding-container card" role="region" aria-label="Alur Onboarding">
      <div className="onboarding-header">
        <span className="text-sm font-medium text-muted">Langkah {step} dari 5</span>
        <button
          type="button"
          onClick={handleSkip}
          className="btn-skip-onboarding"
          aria-label="Lewati onboarding dan mulai belajar"
        >
          Lewati
        </button>
      </div>

      <div className="onboarding-body">
        {step === 1 && (
          <div className="onboarding-step">
            <h1 className="text-2xl font-bold">
              Selamat Datang di Belajar CPNS Mandiri (Jalur IT)
            </h1>
            <p className="mt-3 text-muted">
              Aplikasi pendamping belajar mandiri khusus seleksi CPNS jalur IT (SKD & SKB).
              Dirancang 100% offline-first, tanpa login, dan privasi penuh di perambanmu.
            </p>
            <div className="mt-6 flex justify-end">
              <Button onClick={() => setStep(2)}>Lanjutkan</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="onboarding-step">
            <h1 className="text-2xl font-bold">Pernyataan & Disclaimer Resmi</h1>
            <div className="disclaimer-box mt-4 p-4 border rounded bg-surface">
              <p className="text-sm">
                ⚠️ <strong>Penting untuk diketahui:</strong>
              </p>
              <ul className="text-sm mt-2 space-y-1 list-disc pl-5 text-muted">
                <li>
                  Materi dan soal dalam aplikasi ini adalah instrumen latihan mandiri,{' '}
                  <strong>bukan</strong> soal asli ujian CAT BKN.
                </li>
                <li>
                  Semua simulasi dan ambang batas mengacu pada baseline KepmenPANRB No. 321/2024 dan
                  regulasi aktif terkini.
                </li>
                <li>
                  Ketentuan untuk periode seleksi mendatang dapat disesuaikan oleh Panselnas. Selalu
                  lakukan verifikasi di portal resmi <strong>sscasn.bkn.go.id</strong>.
                </li>
              </ul>
            </div>
            <div className="mt-6 flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                Kembali
              </Button>
              <Button onClick={() => setStep(3)}>Saya Memahami</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="onboarding-step">
            <h1 className="text-2xl font-bold">Pilih Jabatan Target IT</h1>
            <p className="mt-2 text-sm text-muted">
              Pilihan jabatan membantu kami memprioritaskan rekomendasi materi SKB IT yang relevan.
              Kamu dapat memilih lebih dari satu.
            </p>
            <div className="mt-4 space-y-2">
              {IT_TARGET_POSITIONS.map((pos) => {
                const isSelected = targetPositions.includes(pos.id);
                return (
                  <label key={pos.id} className={`choice-item ${isSelected ? 'is-selected' : ''}`}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => togglePosition(pos.id)}
                      className="choice-checkbox"
                    />
                    <span className="choice-label">{pos.label}</span>
                  </label>
                );
              })}
            </div>
            <div className="mt-6 flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                Kembali
              </Button>
              <Button onClick={() => setStep(4)}>Lanjutkan</Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="onboarding-step">
            <h1 className="text-2xl font-bold">Jadwal & Komitmen Belajar</h1>
            <p className="mt-2 text-sm text-muted">
              Tentukan target tanggal ujian jika sudah diumumkan, atau kosongkan untuk belajar dalam{' '}
              <strong>mode tanpa tenggat</strong>.
            </p>
            <div className="mt-4 space-y-4">
              <FormInput
                id="target-exam-date"
                label="Tanggal Tes Target (Opsional)"
                type="date"
                value={targetDate}
                helperText="Biarkan kosong jika jadwal seleksi resmi belum keluar."
                onChange={(e) => setTargetDate((e.target as HTMLInputElement).value)}
              />
              <FormInput
                id="daily-minutes"
                label="Target Belajar Harian (Menit)"
                type="number"
                min={15}
                max={480}
                value={String(dailyMinutes)}
                helperText="Rekomendasi pemula: 60 menit per hari."
                onChange={(e) =>
                  setDailyMinutes(parseInt((e.target as HTMLInputElement).value, 10) || 60)
                }
              />
            </div>
            <div className="mt-6 flex justify-between">
              <Button variant="outline" onClick={() => setStep(3)}>
                Kembali
              </Button>
              <Button onClick={() => setStep(5)}>Lanjutkan</Button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="onboarding-step">
            <h1 className="text-2xl font-bold">Kategori Formasi & Mulai</h1>
            <p className="mt-2 text-sm text-muted">
              Pilih kategori formasi yang kamu lamar untuk simulasi ambang batas kelulusan SKD:
            </p>
            <div className="mt-4">
              <FormSelect
                id="formation-category-select"
                label="Kategori Formasi Seleksi"
                value={formationCategory}
                options={FORMATION_CATEGORIES}
                onChange={(e) => setFormationCategory((e.target as HTMLSelectElement).value)}
              />
            </div>
            <div className="mt-8 border-t pt-4">
              <p className="text-sm font-medium mb-3">Siap untuk memulai? Pilih jalur pertamamu:</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  onClick={() => completeOnboarding('/simulasi')}
                  className="flex-1"
                >
                  Mulai Tes Diagnostik
                </Button>
                <Button
                  variant="outline"
                  onClick={() => completeOnboarding('/belajar')}
                  className="flex-1"
                >
                  Langsung ke Kurikulum
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
