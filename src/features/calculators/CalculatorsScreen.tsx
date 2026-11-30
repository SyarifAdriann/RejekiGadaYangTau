import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import {
  calcSkd,
  calcFinal,
  skbQuota,
  rankSkbParticipants,
  CandidateParticipant,
} from '../../engine/calculators';
import type { ExamProfile, FormationCategoryRule } from '../../schema/content';
import { FormInput } from '../../ui/FormInput';
import { FormSelect } from '../../ui/FormSelect';
import { Tabs } from '../../ui/Tabs';
import { ProfileBadge } from '../../ui/ProfileBadge';

export function CalculatorsScreen(): JSX.Element {
  const [activeTab, setActiveTab] = useState('skd');
  const [examProfile, setExamProfile] = useState<ExamProfile | null>(null);

  // Tab 1: SKD Calculator States
  const [twkScore, setTwkScore] = useState<number>(65);
  const [tiuScore, setTiuScore] = useState<number>(80);
  const [tkpScore, setTkpScore] = useState<number>(170);
  const [selectedCategory, setSelectedCategory] = useState<string>('umum');

  // Tab 2: SKB Ranking & Quota States
  const [vacancy, setVacancy] = useState<number>(4);
  const [candidates] = useState<CandidateParticipant[]>([
    { id: 'c1', name: 'Kamu (Skor Simulasi)', twk: 75, tiu: 95, tkp: 180 },
    { id: 'c2', name: 'Peserta Budi', twk: 80, tiu: 100, tkp: 175 },
    { id: 'c3', name: 'Peserta Siti', twk: 70, tiu: 85, tkp: 190 },
    { id: 'c4', name: 'Peserta Agus', twk: 65, tiu: 80, tkp: 170 },
    { id: 'c5', name: 'Peserta Rina', twk: 90, tiu: 105, tkp: 195 },
  ]);

  // Tab 3: Final Score States
  const [finalSkdInput, setFinalSkdInput] = useState<number>(380);
  const [finalSkbInput, setFinalSkbInput] = useState<number>(420);
  const [skdWeight, setSkdWeight] = useState<number>(0.4);
  const [skbWeight, setSkbWeight] = useState<number>(0.6);

  useEffect(() => {
    // Baca parameter URL query jika ada (misal dari layar hasil)
    const hash = window.location.hash;
    const qIndex = hash.indexOf('?');
    if (qIndex !== -1) {
      const params = new URLSearchParams(hash.slice(qIndex));
      const twk = params.get('twk');
      const tiu = params.get('tiu');
      const tkp = params.get('tkp');
      if (twk) setTwkScore(Number(twk));
      if (tiu) setTiuScore(Number(tiu));
      if (tkp) setTkpScore(Number(tkp));
    }

    async function loadConfig() {
      try {
        const config = await contentClient.getConfig();
        if (config.exam_profiles?.[0]) {
          setExamProfile(config.exam_profiles[0]);
        }
      } catch (err) {
        console.warn('Gagal memuat profil ujian untuk kalkulator:', err);
      }
    }
    loadConfig();
  }, []);

  if (!examProfile) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto pb-12 p-4">
        <h1 className="text-2xl font-bold text-text">Kalkulator Seleksi CPNS</h1>
        <p className="text-muted text-sm">Memuat profil ujian dan aturan regulasi...</p>
      </div>
    );
  }

  const activeProfile = examProfile;

  // 1. Hitung Hasil SKD
  let skdResult: ReturnType<typeof calcSkd> | null = null;
  let skdError: string | null = null;
  try {
    skdResult = calcSkd(
      { twk_score: twkScore, tiu_score: tiuScore, tkp_score: tkpScore },
      activeProfile
    );
  } catch (err) {
    skdError = (err as Error).message;
  }

  // 2. Hitung Kuota dan Pemeringkatan SKB
  const currentCategoryRule: FormationCategoryRule =
    activeProfile.categories.find((c) => c.formation_category === selectedCategory) ||
    activeProfile.categories[0];

  const quota = skbQuota(vacancy, activeProfile);
  const rankingResult = rankSkbParticipants(
    candidates,
    vacancy,
    currentCategoryRule,
    activeProfile
  );

  // 3. Hitung Integrasi Nilai Akhir
  const finalCalcResult = calcFinal(finalSkdInput, finalSkbInput, {
    skd_weight: skdWeight,
    skb_weight: skbWeight,
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">Kalkulator Seleksi CPNS</h1>
          <p className="text-xs text-muted">
            Hitung passing grade, simulasi kuota SKB, dan integrasi nilai akhir 40% SKD + 60% SKB
            dengan aritmetika integer presisi.
          </p>
        </div>
        <ProfileBadge profileName="SKD TA 2024" isBaseline={true} year={2024} showDetails />
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onSelect={setActiveTab}
        tabs={[
          { id: 'skd', label: '1. Passing Grade SKD' },
          { id: 'skb_ranking', label: '2. Kuota & Peringkat SKB' },
          { id: 'final_score', label: '3. Nilai Akhir 40:60' },
        ]}
      />

      {/* TAB 1: PASSING GRADE SKD */}
      {activeTab === 'skd' && (
        <div
          className="space-y-6 animate-fade-in"
          id="tabpanel-skd"
          role="tabpanel"
          aria-labelledby="tab-btn-skd"
        >
          <div className="card p-6 space-y-4">
            <h2 className="font-bold text-base text-text border-b pb-2">
              Masukkan Skor / Jumlah Benar Subtes SKD
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormInput
                id="input-twk-score"
                label="Skor TWK (Maks. 150)"
                type="number"
                value={twkScore}
                min={0}
                max={150}
                step={5}
                onChange={(e) => setTwkScore(Number((e.target as HTMLInputElement).value))}
              />
              <FormInput
                id="input-tiu-score"
                label="Skor TIU (Maks. 175)"
                type="number"
                value={tiuScore}
                min={0}
                max={175}
                step={5}
                onChange={(e) => setTiuScore(Number((e.target as HTMLInputElement).value))}
              />
              <FormInput
                id="input-tkp-score"
                label="Skor TKP (Maks. 225)"
                type="number"
                value={tkpScore}
                min={0}
                max={225}
                step={1}
                onChange={(e) => setTkpScore(Number((e.target as HTMLInputElement).value))}
              />
            </div>

            {skdError && (
              <div className="p-3 bg-danger-bg border border-danger/30 text-danger text-xs font-semibold rounded-lg">
                {skdError}
              </div>
            )}
          </div>

          {skdResult && (
            <div className="card p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                <div>
                  <span className="text-xs text-muted uppercase font-bold">Total Skor SKD</span>
                  <div
                    className="text-3xl font-extrabold text-primary font-mono"
                    id="calc-total-score"
                  >
                    {skdResult.total_score}{' '}
                    <span className="text-sm font-normal text-muted">/ {skdResult.total_max}</span>
                  </div>
                </div>
                <div className="text-right text-xs text-muted">
                  TWK: {twkScore} • TIU: {tiuScore} • TKP: {tkpScore}
                </div>
              </div>

              {/* Evaluasi Seluruh Kategori Formasi Sekaligus (SC §10.2) */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-text">
                  Evaluasi Ambang Batas Berdasarkan Kategori Formasi:
                </h3>

                <div className="space-y-3">
                  {skdResult.categories.map((cat) => (
                    <div
                      key={cat.formation_category}
                      className={`p-4 rounded-xl border space-y-2 ${
                        cat.met
                          ? 'border-success/40 bg-success-bg/20'
                          : 'border-danger/30 bg-danger-bg/20'
                      }`}
                      data-category={cat.formation_category}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-sm capitalize text-text">
                          Kategori: {cat.formation_category}
                        </span>
                        <span
                          className={`badge text-xs font-bold ${
                            cat.met ? 'badge-primary' : 'badge-danger'
                          }`}
                        >
                          {cat.met ? '✓ Memenuhi Ambang Batas' : '✗ Tidak Memenuhi'}
                        </span>
                      </div>

                      {/* Detail Checks */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1">
                        {cat.checks.map((chk, idx) => (
                          <div key={idx} className="p-2 rounded bg-surface border border-border">
                            <div className="text-muted uppercase text-[10px] font-bold">
                              {chk.key === 'cumulative' ? 'Kumulatif' : chk.key}
                            </div>
                            <div className="font-mono font-bold text-sm mt-0.5">
                              {chk.value}{' '}
                              <span className="text-[10px] text-muted font-normal">
                                (&ge;{chk.threshold})
                              </span>
                            </div>
                            <div
                              className={`text-[11px] font-bold mt-0.5 ${chk.pass ? 'text-success' : 'text-danger'}`}
                            >
                              {chk.pass ? '✓ Lulus' : '✗ Kurang'}
                            </div>
                          </div>
                        ))}
                      </div>

                      {cat.special_warning && (
                        <p className="text-[11px] text-warning-text font-medium pt-1">
                          ⚠️ Baca definisi dan syarat kategori ini pada keputusan tahunan. Tanda
                          &quot;—&quot; bukan izin mengabaikan ketentuan lain.
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-surface-2 rounded-lg text-xs text-muted leading-relaxed">
                ℹ️ Memenuhi ambang batas belum menjamin kelulusan ke tahap SKB. Peserta wajib masuk
                dalam kuota peringkat maksimal 3 &times; jumlah kebutuhan jabatan.
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: KUOTA & PEMERINGKATAN SKB */}
      {activeTab === 'skb_ranking' && (
        <div
          className="space-y-6 animate-fade-in"
          id="tabpanel-skb_ranking"
          role="tabpanel"
          aria-labelledby="tab-btn-skb_ranking"
        >
          <div className="card p-6 space-y-4">
            <h2 className="font-bold text-base text-text border-b pb-2">
              Aturan Kuota SKB (3 &times; Kebutuhan Formasi)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                id="input-vacancy"
                label="Jumlah Kebutuhan Formasi (Kebutuhan)"
                type="number"
                value={vacancy}
                min={1}
                max={100}
                onChange={(e) =>
                  setVacancy(Math.max(1, Number((e.target as HTMLInputElement).value)))
                }
              />

              <FormSelect
                id="select-ranking-category"
                label="Kategori Formasi Seleksi"
                value={selectedCategory}
                options={
                  activeProfile.categories.length > 0
                    ? activeProfile.categories.map((c) => ({
                        label: `${c.label}`,
                        value: c.formation_category,
                      }))
                    : [{ label: 'Umum', value: 'umum' }]
                }
                onChange={(e) => setSelectedCategory((e.target as HTMLSelectElement).value)}
              />
            </div>

            <div className="p-3 bg-primary-soft rounded-lg text-xs font-semibold text-primary">
              Batas Peserta Berhak Ikut SKB: <strong>{quota} Peserta</strong> ({vacancy} kebutuhan
              &times; 3)
            </div>
          </div>

          {/* Tabel Pemeringkatan */}
          <div className="card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <h3 className="font-bold text-sm text-text">
                Simulasi Pemeringkatan Peserta Hipotetis
              </h3>
              <span className="text-xs text-muted">
                Aturan Tie-Break: Total &rarr; TKP &rarr; TIU &rarr; TWK
              </span>
            </div>

            {/* Peringatan Nilai Seri di Batas Cutoff (SC §10.3) */}
            {rankingResult.has_tie_at_cutoff && (
              <div
                className="p-3 bg-warning-bg border border-warning rounded-lg text-xs font-bold text-warning-text"
                id="warning-tied-at-cutoff"
              >
                ⚠️ Seri pada batas peringkat; aturan lanjutan tidak ada pada Research Pack—periksa
                ketentuan resmi.
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b text-muted uppercase">
                    <th className="py-2 px-3">Peringkat</th>
                    <th className="py-2 px-3">Nama Peserta</th>
                    <th className="py-2 px-3">TWK</th>
                    <th className="py-2 px-3">TIU</th>
                    <th className="py-2 px-3">TKP</th>
                    <th className="py-2 px-3">Total SKD</th>
                    <th className="py-2 px-3">Status PG</th>
                    <th className="py-2 px-3">Hak Ikut SKB</th>
                  </tr>
                </thead>
                <tbody>
                  {rankingResult.ranked.map((p) => (
                    <tr
                      key={p.id}
                      className={`border-b transition-colors ${
                        p.in_quota ? 'bg-success-bg/20 font-medium' : 'opacity-70'
                      }`}
                    >
                      <td className="py-2.5 px-3 font-mono font-bold">#{p.rank}</td>
                      <td className="py-2.5 px-3">{p.name}</td>
                      <td className="py-2.5 px-3 font-mono">{p.twk}</td>
                      <td className="py-2.5 px-3 font-mono">{p.tiu}</td>
                      <td className="py-2.5 px-3 font-mono">{p.tkp}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-primary">{p.total}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`font-bold ${p.passes_category ? 'text-success' : 'text-danger'}`}
                        >
                          {p.passes_category ? 'Lulus PG' : 'Gagal PG'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`badge text-[10px] uppercase font-bold ${
                            p.in_quota ? 'badge-primary' : 'badge-muted'
                          }`}
                        >
                          {p.in_quota ? 'Masuk Kuota SKB' : 'Gugur Kuota'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NILAI AKHIR (40% SKD + 60% SKB) */}
      {activeTab === 'final_score' && (
        <div
          className="space-y-6 animate-fade-in"
          id="tabpanel-final_score"
          role="tabpanel"
          aria-labelledby="tab-btn-final_score"
        >
          <div className="card p-6 space-y-4">
            <h2 className="font-bold text-base text-text border-b pb-2">
              Kalkulator Integrasi Nilai Akhir (PermenPANRB No. 6/2024)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                id="input-final-skd"
                label="Nilai SKD (Skala 0..550)"
                type="number"
                value={finalSkdInput}
                step={0.01}
                onChange={(e) => setFinalSkdInput(Number((e.target as HTMLInputElement).value))}
              />
              <FormInput
                id="input-final-skb"
                label="Nilai SKB (Skala 0..500 atau 0..100)"
                type="number"
                value={finalSkbInput}
                step={0.01}
                onChange={(e) => setFinalSkbInput(Number((e.target as HTMLInputElement).value))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <FormInput
                id="input-skd-weight"
                label="Bobot SKD (Standar: 0.4)"
                type="number"
                step={0.05}
                min={0}
                max={1}
                value={skdWeight}
                onChange={(e) => {
                  const w = Number((e.target as HTMLInputElement).value);
                  setSkdWeight(w);
                  setSkbWeight(Math.round((1 - w) * 100) / 100);
                }}
              />
              <FormInput
                id="input-skb-weight"
                label="Bobot SKB (Standar: 0.6)"
                type="number"
                step={0.05}
                min={0}
                max={1}
                value={skbWeight}
                onChange={(e) => {
                  const w = Number((e.target as HTMLInputElement).value);
                  setSkbWeight(w);
                  setSkdWeight(Math.round((1 - w) * 100) / 100);
                }}
              />
            </div>
          </div>

          {/* Hasil Perhitungan Integer Berskala */}
          <div className="card p-6 space-y-4">
            <h3 className="font-bold text-sm text-text border-b pb-2">
              Hasil Integrasi Nilai Akhir
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-surface-2 border border-border">
                <div className="text-xs text-muted">Komponen SKD (40%)</div>
                <div className="text-xl font-bold font-mono text-text mt-1">
                  {finalCalcResult.steps.skd_component.toFixed(2)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-surface-2 border border-border">
                <div className="text-xs text-muted">Komponen SKB (60%)</div>
                <div className="text-xl font-bold font-mono text-text mt-1">
                  {finalCalcResult.steps.skb_component.toFixed(2)}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-primary-soft border border-primary">
                <div className="text-xs text-primary font-bold">Nilai Akhir Total</div>
                <div
                  className="text-2xl font-extrabold font-mono text-primary mt-1"
                  id="final-score-output"
                >
                  {finalCalcResult.final_score.toFixed(2)}
                </div>
              </div>
            </div>

            <p className="text-xs text-muted leading-relaxed pt-2">
              Perhitungan menggunakan aritmetika bilangan bulat berskala (centi-poin &amp; basis
              poin 10.000) dengan pembulatan setengah-naik ke 2 desimal sesuai standar resmi BKN.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
