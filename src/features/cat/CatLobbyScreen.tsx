import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import { computeBankCapacity, BankCapacityResult } from '../../engine/bank-capacity';
import { selectSession } from '../../engine/selection';
import { getAllSessions, saveSession } from '../../data/repositories';
import type { ExamProfile, QuestionIndexEntry, TopicCatalogEntry } from '../../schema/content';
import type { FormationCategory, SessionMode } from '../../schema/enums';
import type { Session } from '../../schema/user-data';
import { Button } from '../../ui/Button';
import { ProfileBadge } from '../../ui/ProfileBadge';
import { FormSelect } from '../../ui/FormSelect';
import { FreshnessBanner } from '../../ui/FreshnessBanner';

export function CatLobbyScreen(): JSX.Element {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qindex, setQindex] = useState<QuestionIndexEntry[]>([]);
  const [examProfile, setExamProfile] = useState<ExamProfile | null>(null);
  const [capacity, setCapacity] = useState<BankCapacityResult | null>(null);
  const [activeSession, setActiveSession] = useState<Session | null>(null);

  // Opsi Pengguna
  const [mode, setMode] = useState<SessionMode>('ujian_penuh');
  const [category, setCategory] = useState<FormationCategory>('umum');
  const [optionsOrder, setOptionsOrder] = useState<'shuffle' | 'fixed'>('shuffle');
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        setLoading(true);
        const [loadedIndex, loadedTopics, config, sessions] = await Promise.all([
          contentClient.getQuestionIndex(),
          contentClient.getTopics(),
          contentClient.getConfig(),
          getAllSessions(),
        ]);

        const profile = config.exam_profiles?.[0] || {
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

        setQindex(loadedIndex);
        setExamProfile(profile as ExamProfile);

        // Hitung kapasitas bank bersama (SC-05)
        const cap = computeBankCapacity(
          loadedIndex,
          loadedTopics as unknown as TopicCatalogEntry[],
          profile as ExamProfile
        );
        setCapacity(cap);

        // Cari sesi aktif yang sedang berjalan (SC-11)
        const running = sessions.find(
          (s) =>
            s.status === 'berjalan' && ['ujian_penuh', 'mini_test', 'diagnostik'].includes(s.mode)
        );
        if (running) {
          setActiveSession(running);
        }
      } catch (err) {
        setError((err as Error).message || 'Gagal memuat bank soal dan profil ujian.');
      } finally {
        setLoading(false);
      }
    }

    init();
  }, []);

  const handleStartExam = async () => {
    if (!examProfile || !capacity) return;

    setStarting(true);
    setError(null);

    try {
      // Periksa apakah kapasitas mencukupi untuk mode terpilih (SC-06)
      const modeCap =
        mode === 'ujian_penuh'
          ? capacity.per_mode.ujian_penuh
          : mode === 'mini_test'
            ? capacity.per_mode.mini_test
            : capacity.per_mode.diagnostik;

      if (modeCap.max_distinct_sessions === 0) {
        throw new Error(
          'Kapasitas bank soal tidak mencukupi untuk memulai simulasi pada mode ini.'
        );
      }

      // Seleksi butir soal deterministik (SPEC-CAT §3)
      const selectResult = selectSession({
        mode,
        pool: qindex,
        exam_profile: examProfile,
        rng_seed: Date.now(),
        options_order: optionsOrder,
        ui_order: 'by_subtest',
        avoid_repeat_window: 2,
      });

      const now = Date.now();
      const durationMs = examProfile.duration_minutes * 60000;
      const sessionId = crypto.randomUUID();

      const newSession: Session = {
        session_id: sessionId,
        mode,
        status: 'berjalan',
        started_at: now,
        deadline_at: now + durationMs,
        finished_at: null,
        finish_reason: null,
        exam_kind: 'skd',
        formation_category: category,
        exam_profile_id: examProfile.exam_profile_id,
        exam_profile_snapshot: examProfile,
        skb_profile_id: null,
        skb_profile_snapshot: null,
        content_version: '1.0.0',
        topic_id: null,
        filters: null,
        rng_seed: Date.now(),
        current_index: 0,
        time_policy: 'hard',
        items: selectResult.items,
        result: null,
        show_instant_feedback: false,
        updated_at: now,
      };

      await saveSession(newSession);
      window.location.hash = `#/simulasi/ujian/${sessionId}`;
    } catch (err) {
      setError((err as Error).message || 'Gagal menyiapkan sesi simulasi CAT.');
      setStarting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-muted animate-pulse">
        Memeriksa kesiapan bank soal dan profil ujian...
      </div>
    );
  }

  // Tentukan apakah mode yang dipilih kekurangan soal
  const currentModeCap =
    mode === 'ujian_penuh'
      ? capacity?.per_mode.ujian_penuh
      : mode === 'mini_test'
        ? capacity?.per_mode.mini_test
        : capacity?.per_mode.diagnostik;

  const isBankInsufficient = !currentModeCap || currentModeCap.max_distinct_sessions === 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header & Freshness */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-text">Simulasi CAT SKD CPNS</h1>
          <ProfileBadge profileName="SKD TA 2024" isBaseline={true} year={2024} showDetails />
        </div>
        <p className="text-sm text-muted">
          Simulasi terstruktur CAT BKN dengan penghitung waktu akurat, evaluasi passing grade
          otomatis, dan navigasi standar ujian.
        </p>
      </div>

      <FreshnessBanner />

      {/* Deteksi Sesi Berjalan (SC-11) */}
      {activeSession && (
        <div className="card p-5 bg-warning-bg/40 border-warning border-2 rounded-xl space-y-3 animate-fade-in">
          <div className="flex items-start gap-3">
            <span className="text-2xl" aria-hidden="true">
              ⚠️
            </span>
            <div className="space-y-1">
              <h2 className="font-bold text-base text-text">Sesi Simulasi Sedang Berjalan</h2>
              <p className="text-xs text-muted">
                Kamu memiliki sesi simulasi <strong>{activeSession.mode}</strong> (
                {activeSession.items.length} soal) yang belum selesai.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {Date.now() < (activeSession.deadline_at ?? 0) ? (
              <Button
                variant="primary"
                onClick={() => {
                  window.location.hash = `#/simulasi/ujian/${activeSession.session_id}`;
                }}
                id="btn-resume-session"
              >
                Lanjutkan Sesi Berjalan &rarr;
              </Button>
            ) : (
              <Button
                variant="danger"
                onClick={() => {
                  window.location.hash = `#/simulasi/ujian/${activeSession.session_id}`;
                }}
                id="btn-auto-grade-expired"
              >
                Batas Waktu Habis — Lihat Hasil &rarr;
              </Button>
            )}
            <a
              href="#/simulasi/riwayat"
              className="text-xs text-primary hover:underline font-semibold"
            >
              Lihat Riwayat Sesi
            </a>
          </div>
        </div>
      )}

      {/* Ringkasan Kesiapan Bank Soal (SC-06) */}
      {capacity && (
        <div className="card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
            <h2 className="font-bold text-base text-text flex items-center gap-2">
              <span>📊 Kesiapan Bank Soal</span>
            </h2>
            <span
              className={`badge text-xs font-semibold ${
                capacity.per_mode.ujian_penuh.max_distinct_sessions > 0
                  ? 'badge-primary'
                  : 'badge-danger'
              }`}
            >
              {capacity.per_mode.ujian_penuh.max_distinct_sessions > 0
                ? `Siap ${capacity.per_mode.ujian_penuh.max_distinct_sessions} Simulasi Penuh`
                : 'Kapasitas Belum Mencukupi'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
            <div className="p-3 rounded-lg bg-surface-2 border border-border">
              <div className="font-bold text-base text-text">
                {capacity.per_mode.ujian_penuh.max_distinct_sessions} Paket
              </div>
              <div className="text-muted mt-0.5">Simulasi Penuh Format Lengkap</div>
            </div>
            <div className="p-3 rounded-lg bg-surface-2 border border-border">
              <div className="font-bold text-base text-text">
                {capacity.per_mode.mini_test.max_distinct_sessions} Paket
              </div>
              <div className="text-muted mt-0.5">Mini-Test (35 Soal)</div>
            </div>
            <div className="p-3 rounded-lg bg-surface-2 border border-border">
              <div className="font-bold text-base text-text">
                {capacity.per_mode.diagnostik.max_distinct_sessions} Paket
              </div>
              <div className="text-muted mt-0.5">Diagnostik Awal (50 Soal)</div>
            </div>
          </div>

          <p className="text-xs text-muted">
            Bank siap untuk <strong>{capacity.per_mode.ujian_penuh.max_distinct_sessions}</strong>{' '}
            simulasi penuh tanpa soal berulang.
          </p>
        </div>
      )}

      {/* Form Konfigurasi Simulasi Baru */}
      <div className="card p-6 space-y-6">
        <h2 className="font-bold text-lg text-text border-b pb-3">Mulai Simulasi Baru</h2>

        {error && (
          <div className="p-4 rounded-lg bg-danger-bg border border-danger/30 text-danger text-xs font-semibold">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormSelect
            id="simulation-mode"
            label="Pilih Mode Simulasi"
            value={mode}
            options={[
              { label: 'Ujian Penuh SKD (Standar CAT BKN)', value: 'ujian_penuh' },
              { label: 'Mini-Test Cepat (35 Soal / 30 Menit)', value: 'mini_test' },
              { label: 'Diagnostik 25 Topik (50 Soal / 50 Menit)', value: 'diagnostik' },
            ]}
            onChange={(e) => setMode((e.target as HTMLSelectElement).value as SessionMode)}
          />

          <FormSelect
            id="formation-category"
            label="Kategori Formasi Target"
            value={category}
            options={
              examProfile && examProfile.categories.length > 0
                ? examProfile.categories.map((c) => ({
                    label: c.label,
                    value: c.formation_category,
                  }))
                : [
                    { label: 'Umum', value: 'umum' },
                    { label: 'Lulusan Terbaik / Cumlaude', value: 'cumlaude' },
                    { label: 'Penyandang Disabilitas', value: 'disabilitas' },
                    { label: 'Putra/Putri Papua', value: 'papua' },
                    { label: 'Putra/Putri Daerah Tertinggal', value: 'daerah_tertinggal' },
                    { label: 'Diaspora', value: 'diaspora' },
                    { label: 'Putra/Putri Kalimantan', value: 'kalimantan' },
                  ]
            }
            onChange={(e) =>
              setCategory((e.target as HTMLSelectElement).value as FormationCategory)
            }
          />

          <FormSelect
            id="options-order"
            label="Pengacakan Pilihan Jawaban"
            value={optionsOrder}
            options={[
              { label: 'Acak Opsi (Standar CAT BKN)', value: 'shuffle' },
              { label: 'Sesuai Urutan Sumber', value: 'fixed' },
            ]}
            onChange={(e) =>
              setOptionsOrder((e.target as HTMLSelectElement).value as 'shuffle' | 'fixed')
            }
          />
        </div>

        {/* Peringatan jika kapasitas 0 (SC-06) */}
        {isBankInsufficient && (
          <div className="p-4 rounded-lg bg-danger-bg border border-danger/30 space-y-2">
            <div className="font-bold text-sm text-danger flex items-center gap-2">
              <span>⛔ Kapasitas Bank Belum Mencukupi untuk Mode Ini</span>
            </div>
            <p className="text-xs text-danger leading-relaxed">
              Jumlah soal terverifikasi yang memenuhi kriteria masih kurang dari kebutuhan paket
              simulasi. Rincian sel pembatas:
            </p>
            <ul className="text-xs text-danger list-disc list-inside space-y-1">
              {currentModeCap?.limiting.map((cell, idx) => (
                <li key={idx}>
                  Subtes <strong>{cell.subtest.toUpperCase()}</strong>: tersedia {cell.have} butir,
                  dibutuhkan {cell.need_per_session} butir.
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t">
          <a
            href="#/simulasi/riwayat"
            className="text-sm text-primary hover:underline font-semibold"
          >
            &larr; Riwayat Simulasi
          </a>

          <Button
            variant="primary"
            size="lg"
            onClick={handleStartExam}
            disabled={starting || isBankInsufficient}
            loading={starting}
            id="btn-start-simulation"
          >
            Mulai Simulasi CAT &rarr;
          </Button>
        </div>
      </div>
    </div>
  );
}
