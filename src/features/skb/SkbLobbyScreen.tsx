import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import { selectSession } from '../../engine/selection';
import { getAllSessions, saveSession } from '../../data/repositories';
import type {
  ExamProfile,
  QuestionIndexEntry,
  SkbProfile,
  TopicCatalogEntry,
} from '../../schema/content';
import type { Session } from '../../schema/user-data';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';

export function SkbLobbyScreen(): JSX.Element {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [skbTopics, setSkbTopics] = useState<TopicCatalogEntry[]>([]);
  const [skbProfiles, setSkbProfiles] = useState<SkbProfile[]>([]);
  const [selectedProfileId, setSelectedProfileId] = useState<string>('skb-it-latihan-placeholder');
  const [examProfile, setExamProfile] = useState<ExamProfile | null>(null);
  const [qindex, setQindex] = useState<QuestionIndexEntry[]>([]);
  const [activeSession, setActiveSession] = useState<Session | null>(null);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [loadedIndex, loadedTopics, config, sessions] = await Promise.all([
          contentClient.getQuestionIndex(),
          contentClient.getTopics(),
          contentClient.getConfig(),
          getAllSessions(),
        ]);

        const topics = (loadedTopics as unknown as TopicCatalogEntry[]).filter(
          (t) => t.scope === 'skb_it'
        );
        setSkbTopics(topics);

        const profiles = (config.skb_profiles as SkbProfile[]) || [];
        setSkbProfiles(profiles);

        const baseline = config.exam_profiles?.[0] || {
          exam_profile_id: 'skd-ta2024',
          kind: 'skd',
          title: 'SKD CPNS',
          valid_year: 2024,
          origin: 'baseline',
          duration_minutes: 100,
          subtests: [],
          categories: [],
          final_score: { skd_weight: 0.4, skb_weight: 0.6, tie_break_order: [] },
        };
        setExamProfile(baseline as ExamProfile);
        setQindex(loadedIndex);

        // Cari sesi SKB yang sedang berjalan
        const running = sessions.find((s) => s.status === 'berjalan' && s.exam_kind === 'skb');
        if (running) {
          setActiveSession(running);
        }
      } catch (err) {
        setError((err as Error).message || 'Gagal memuat modul SKB IT.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleStartSkb = async () => {
    if (!examProfile) return;
    setStarting(true);
    setError(null);

    try {
      const activeSkbProfile =
        skbProfiles.find((p) => p.skb_profile_id === selectedProfileId) ?? skbProfiles[0];

      const catComponent = activeSkbProfile?.components.find((c) => c.kind === 'cat_skb')?.cat;
      const durationMinutes = catComponent?.duration_minutes ?? 60;

      const selectResult = selectSession({
        mode: 'ujian_penuh',
        exam_kind: 'skb',
        pool: qindex,
        exam_profile: examProfile,
        skb_profile: activeSkbProfile,
        rng_seed: Date.now(),
        options_order: 'shuffle',
        avoid_repeat_window: 2,
      });

      const now = Date.now();
      const sessionId = crypto.randomUUID();

      const newSession: Session = {
        session_id: sessionId,
        mode: 'ujian_penuh',
        status: 'berjalan',
        started_at: now,
        deadline_at: now + durationMinutes * 60000,
        finished_at: null,
        finish_reason: null,
        exam_kind: 'skb',
        formation_category: 'umum',
        exam_profile_id: examProfile.exam_profile_id,
        exam_profile_snapshot: examProfile,
        skb_profile_id: activeSkbProfile?.skb_profile_id ?? 'skb-it-latihan-placeholder',
        skb_profile_snapshot: activeSkbProfile ?? null,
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
      setError((err as Error).message || 'Gagal menyiapkan sesi simulasi SKB.');
      setStarting(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-muted">Memuat Modul SKB IT...</div>;
  }

  const activeSkbProfile =
    skbProfiles.find((p) => p.skb_profile_id === selectedProfileId) ?? skbProfiles[0];

  return (
    <div className="container-app py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Modul SKB IT & Simulasi CAT SKB</h1>
          <p className="text-sm text-muted mt-1">
            Persiapan Seleksi Kompetensi Bidang (SKB) Jalur IT: 12 Topik Teknis, 10 Lab Praktik, &
            Simulasi Ujian CAT.
          </p>
        </div>
        <div className="flex gap-2">
          <a href="#/labs" className="btn btn-outline text-xs">
            🧪 10 Lab Praktik
          </a>
          <a href="#/formasi" className="btn btn-outline text-xs">
            🏢 Pembanding Formasi
          </a>
        </div>
      </div>

      {/* Label Kejujuran SKB (MQ-09, R-06, PRD A-07) */}
      <div className="p-4 rounded-xl bg-surface-2 border-l-4 border-primary text-xs space-y-1">
        <div className="font-semibold text-text flex items-center gap-1.5">
          <span>ℹ️</span> <strong>Pernyataan Kejujuran Format SKB</strong>
        </div>
        <p className="text-muted leading-relaxed">
          Format SKB (komponen, durasi, dan bobot) ditentukan oleh instansi masing-masing pembuka
          formasi dan sangat bervariasi. Profil latihan di bawah memakai angka placeholder 50 butir
          / 60 menit dan bobot rancangan latihan aplikasi (asumsi A-07), bukan format resmi
          universal.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-danger/10 border border-danger text-danger text-sm">
          {error}
        </div>
      )}

      {/* Panel Sesi Berjalan */}
      {activeSession && (
        <div className="card p-5 bg-warning/10 border-warning flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-sm text-text">Ada Sesi Simulasi SKB Sedang Berjalan</h3>
            <p className="text-xs text-muted mt-1">
              Kamu memiliki sesi simulasi SKB yang belum diselesaikan. Lanjutkan sesi ini untuk
              mencatat hasil penilaian.
            </p>
          </div>
          <a
            href={`#/simulasi/ujian/${activeSession.session_id}`}
            className="btn btn-primary text-xs"
          >
            Lanjutkan Sesi SKB
          </a>
        </div>
      )}

      {/* Konfigurasi & Mulai Simulasi SKB */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <Card title="Simulasi CAT SKB IT">
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-text">Pilih Profil SKB:</label>
                <select
                  className="input-select w-full p-2 border rounded-lg bg-surface text-text"
                  value={selectedProfileId}
                  onChange={(e) => setSelectedProfileId((e.target as HTMLSelectElement).value)}
                >
                  {skbProfiles.map((p) => (
                    <option key={p.skb_profile_id} value={p.skb_profile_id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              {activeSkbProfile && (
                <div className="p-3 rounded-lg bg-surface-2 border border-border space-y-1.5">
                  <div className="text-[11px] font-semibold text-muted uppercase">
                    Rincian Komponen
                  </div>
                  <ul className="space-y-1">
                    {activeSkbProfile.components.map((c) => (
                      <li key={c.component_id} className="flex justify-between text-text">
                        <span>
                          {c.label} ({c.kind})
                        </span>
                        <span className="font-mono font-semibold">{c.weight_in_skb * 100}%</span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-[11px] text-muted pt-1 border-t border-border">
                    Bobot Akhir: SKD {activeSkbProfile.skd_weight * 100}% + SKB{' '}
                    {activeSkbProfile.skb_weight * 100}%
                  </div>
                </div>
              )}

              <Button
                variant="primary"
                className="w-full"
                onClick={handleStartSkb}
                disabled={starting}
              >
                {starting ? 'Menyiapkan...' : '🚀 Mulai Simulasi CAT SKB (50 Soal)'}
              </Button>
            </div>
          </Card>

          <Card title="Alat Bantu SKB Lainnya">
            <div className="space-y-2 text-xs">
              <a
                href="#/labs"
                className="block p-3 rounded-lg bg-surface-2 border border-border hover:border-primary transition"
              >
                <div className="font-semibold text-text">🧪 10 Lab Praktik IT & Kasus</div>
                <div className="text-muted text-[11px] mt-0.5">
                  Latihan teknis: SQL, subnetting, docker, REST API, Git, hardening, SPBE, SDI, &
                  PDP.
                </div>
              </a>
              <a
                href="#/formasi"
                className="block p-3 rounded-lg bg-surface-2 border border-border hover:border-primary transition"
              >
                <div className="font-semibold text-text">🏢 Lembar Kerja Pembanding Formasi</div>
                <div className="text-muted text-[11px] mt-0.5">
                  Pencocok program studi dan pembobotan kriteria multi-formasi instansi.
                </div>
              </a>
            </div>
          </Card>
        </div>

        {/* Daftar 12 Topik SKB IT */}
        <div className="lg:col-span-2">
          <Card title="12 Topik Pembelajaran SKB IT">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {skbTopics.map((top, idx) => (
                <div
                  key={top.topic_id}
                  className="p-3.5 rounded-xl bg-surface-2 border border-border flex flex-col justify-between space-y-2"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-muted">
                      <span>Topik #{idx + 1}</span>
                      <span className="badge badge-sm">{top.est_minutes} menit</span>
                    </div>
                    <h3 className="font-semibold text-sm text-text mt-1 leading-snug">
                      {top.title}
                    </h3>
                  </div>
                  <div className="pt-2 border-t border-border flex items-center justify-between">
                    <span className="text-[11px] text-muted">26 Butir Soal Terverifikasi</span>
                    <a
                      href={`#/belajar/${top.module_id}/${top.topic_id}`}
                      className="text-xs text-primary font-semibold hover:underline"
                    >
                      Pelajari Topik →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
