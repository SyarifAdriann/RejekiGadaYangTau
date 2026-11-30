import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import {
  getAllSessions,
  getAllAttempts,
  getAllTopicProgress,
  getSettings,
  getUserProfile,
  getDueSrsItems,
} from '../../data/repositories';
import { contentClient } from '../../content-loader/client';
import {
  rankWeakness,
  calculateTrend,
  calculateTopicImportance,
  WeaknessRow,
  TrendSeries,
} from '../../engine/analytics';
import { estimateReadiness, ReadinessResult } from '../../engine/estimator';
import { analyzeSessionTime, TimeCoachReport } from '../../engine/time-coach';
import { formatLocalDateStr } from '../../engine/streak';
import type {
  Session,
  Attempt,
  TopicProgress,
  Settings,
  UserProfile,
} from '../../schema/user-data';
import type { ExamProfile } from '../../schema/content';

export function AnalyticsDashboard(): JSX.Element {
  const [loading, setLoading] = useState(true);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [_attempts, setAttempts] = useState<Attempt[]>([]);
  const [progressList, setProgressList] = useState<TopicProgress[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [examProfile, setExamProfile] = useState<ExamProfile | null>(null);
  const [dueSrsCount, setDueSrsCount] = useState(0);

  const [weaknessData, setWeaknessData] = useState<{
    ranked: WeaknessRow[];
    insufficient: string[];
  }>({
    ranked: [],
    insufficient: [],
  });
  const [trendData, setTrendData] = useState<TrendSeries | null>(null);
  const [readiness, setReadiness] = useState<ReadinessResult | null>(null);
  const [timeReport, setTimeReport] = useState<TimeCoachReport | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [sess, atts, progs, sets, uProf] = await Promise.all([
          getAllSessions(),
          getAllAttempts(),
          getAllTopicProgress(),
          getSettings(),
          getUserProfile(),
        ]);

        setSessions(sess);
        setAttempts(atts);
        setProgressList(progs);
        setSettings(sets);
        setProfile(uProf);

        const todayStr = formatLocalDateStr(Date.now());
        const dueItems = await getDueSrsItems(todayStr);
        setDueSrsCount(dueItems.length);

        // Muat profil ujian default
        const cfg = await contentClient.getConfig();
        const activeProfile =
          cfg.exam_profiles?.find((p) => p.exam_profile_id === sets.default_exam_profile_id) ??
          cfg.exam_profiles?.[0] ??
          null;
        setExamProfile(activeProfile);

        if (activeProfile) {
          // Analitik Kelemahan
          const meta = await contentClient.getMeta();
          const topicCatalog =
            (meta.topics as Array<{ topic_id: string; subtests: string[] }>) || [];
          const topicIds = topicCatalog.map((t) => t.topic_id);

          const impMap = calculateTopicImportance(
            { twk: 10, tiu: 11, tkp: 4 },
            {
              twk: activeProfile.subtests.find((s) => s.subtest === 'twk')?.question_count ?? 30,
              tiu: activeProfile.subtests.find((s) => s.subtest === 'tiu')?.question_count ?? 35,
              tkp: activeProfile.subtests.find((s) => s.subtest === 'tkp')?.question_count ?? 45,
              total: activeProfile.subtests.reduce((acc, s) => acc + s.question_count, 0),
            }
          );
          const mappedImp: Record<string, number> = {};
          for (const t of topicCatalog) {
            const sub = t.subtests?.[0] || 'twk';
            mappedImp[t.topic_id] = impMap[`${sub}_per_topic`] ?? 0.05;
          }

          const wRank = rankWeakness(topicIds, atts, mappedImp);
          setWeaknessData(wRank);

          // Tren Simulasi
          const tSeries = calculateTrend(sess, activeProfile.exam_profile_id);
          setTrendData(tSeries);

          // Penaksir Kesiapan
          const rResult = estimateReadiness(
            sess,
            activeProfile,
            uProf?.formation_category ?? 'umum'
          );
          setReadiness(rResult);

          // Pelatih Waktu dari simulasi terakhir
          const latestSim = sess
            .filter((s) => s.mode === 'ujian_penuh' && s.status === 'selesai' && s.items.length > 0)
            .sort((a, b) => b.started_at - a.started_at)[0];

          if (latestSim) {
            const qMap = new Map();
            const rep = analyzeSessionTime(latestSim, qMap, activeProfile);
            setTimeReport(rep);
          }
        }
      } catch (err) {
        console.error('Gagal memuat analitik:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="container-app py-12 text-center text-muted">
        <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4" />
        <p>Memuat dasbor analitik dan kemajuan...</p>
      </div>
    );
  }

  // Hitung metrik kurikulum
  const totalTopics = progressList.length || 48;
  const masteredCount = progressList.filter((p) => p.status === 'dikuasai').length;
  const skippedCount = progressList.filter((p) => p.status === 'dilewati').length;
  const masteredPct = Math.round((masteredCount / totalTopics) * 100);
  const masteredAndSkippedPct = Math.round(((masteredCount + skippedCount) / totalTopics) * 100);

  const completedSims = sessions.filter((s) => s.mode === 'ujian_penuh' && s.status === 'selesai');

  return (
    <div className="container-app py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Dasbor Analitik & Kemajuan</h1>
          <p className="text-sm text-muted mt-1">
            Evaluasi menyeluruh akurasi, tren skor, manajemen waktu, dan kesiapan seleksi CPNS.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="#/flashcard"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:opacity-95 shadow transition"
          >
            <span>🃏 Ulangan Hari Ini</span>
            {dueSrsCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-white font-bold text-[11px]">
                {dueSrsCount}
              </span>
            )}
          </a>
          <a
            href="#/rencana"
            className="px-4 py-2 rounded-xl border border-border bg-surface text-text text-xs font-semibold hover:bg-hover transition"
          >
            📅 Rencana Belajar
          </a>
        </div>
      </div>

      {/* Grid Ringkasan Atas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Kartu Kurikulum (F09-AC1) */}
        <div className="p-5 rounded-2xl bg-surface border border-border space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>PROGRES KURIKULUM</span>
            <span>
              {masteredCount} / {totalTopics} Topik
            </span>
          </div>
          <div className="text-2xl font-extrabold text-text">
            {masteredPct}% <span className="text-xs font-normal text-muted">dikuasai</span>
          </div>
          <div className="w-full bg-border rounded-full h-2 overflow-hidden flex">
            <div
              className="bg-success h-full transition-all"
              style={{ width: `${masteredPct}%` }}
            />
            <div
              className="bg-primary/40 h-full transition-all"
              style={{ width: `${Math.round((skippedCount / totalTopics) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-muted pt-1 border-t border-border/50">
            <span>
              Dikuasai murni: <strong className="text-text">{masteredPct}%</strong>
            </span>
            <span>
              Dikuasai + dilewati: <strong className="text-text">{masteredAndSkippedPct}%</strong>
            </span>
          </div>
        </div>

        {/* Kartu Riwayat Simulasi (F09-AC2) */}
        <div className="p-5 rounded-2xl bg-surface border border-border space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>SIMULASI CPNS SELESAI</span>
            <span>Profil TA {examProfile?.valid_year ?? 2024}</span>
          </div>
          <div className="text-2xl font-extrabold text-text">
            {completedSims.length}{' '}
            <span className="text-xs font-normal text-muted">sesi penuh</span>
          </div>
          <p className="text-xs text-muted">
            {completedSims.length > 0
              ? `Skor terakhir: ${completedSims[completedSims.length - 1].result?.total_score ?? '-'} / 550`
              : 'Belum ada simulasi penuh yang diselesaikan.'}
          </p>
          <div className="pt-1 border-t border-border/50">
            <a href="#/simulasi" className="text-xs font-semibold text-primary hover:underline">
              Buka Lobi Simulasi CAT →
            </a>
          </div>
        </div>

        {/* Kartu Pelatih Waktu Singkat (F-11) */}
        <div className="p-5 rounded-2xl bg-surface border border-border space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>RATA-RATA WAKTU SOAL</span>
            <span>Target: 54.5 dtk</span>
          </div>
          <div className="text-2xl font-extrabold text-text">
            {timeReport ? `${timeReport.overall_avg_sec}s` : '—'}
            <span className="text-xs font-normal text-muted"> / butir</span>
          </div>
          <p className="text-xs text-muted">
            {timeReport
              ? `Penyedot waktu: ${timeReport.time_drains.length} soal > 2x target`
              : 'Selesaikan simulasi CAT untuk analisis kecepatan.'}
          </p>
          <div className="pt-1 border-t border-border/50">
            <a
              href="#/bank-kesalahan"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Kelola Bank Kesalahan →
            </a>
          </div>
        </div>
      </div>

      {/* Kartu Penaksir Kesiapan (F-10) */}
      {!settings?.hide_estimator && (
        <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-text flex items-center gap-2">
                <span>🎯 Penaksir Kesiapan Lulus Ambang (F-10)</span>
              </h2>
              <p className="text-xs text-muted">
                Dihitung dari simpangan prediktif 3–5 simulasi penuh terakhir pada kategori{' '}
                <strong>{profile?.formation_category ?? 'umum'}</strong>.
              </p>
            </div>
            {readiness?.status === 'tersedia' && (
              <div
                className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${
                  readiness.category === 'berpeluang'
                    ? 'bg-success/15 text-success border border-success/30'
                    : readiness.category === 'mendekati'
                      ? 'bg-warning/15 text-warning border border-warning/30'
                      : 'bg-danger/15 text-danger border border-danger/30'
                }`}
              >
                <span>
                  {readiness.category === 'berpeluang'
                    ? '✓ Berpeluang'
                    : readiness.category === 'mendekati'
                      ? '⚡ Mendekati'
                      : '⏳ Belum Siap'}
                </span>
              </div>
            )}
          </div>

          {/* Kondisi Data Belum Cukup */}
          {readiness?.status === 'data_belum_cukup' ? (
            <div className="p-4 rounded-xl bg-hover border border-border text-center space-y-2">
              <p className="text-sm font-semibold text-text">Data Belum Cukup untuk Penaksir</p>
              <p className="text-xs text-muted max-w-lg mx-auto">
                Dibutuhkan minimal <strong>3 simulasi CAT SKD penuh</strong> yang selesai pada
                profil ujian yang sama agar estimasi probabilitas memiliki dasar statistik yang
                andal.
              </p>
              <div className="pt-2">
                <a
                  href="#/simulasi"
                  className="inline-block px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold"
                >
                  Mulai Simulasi Sekarang
                </a>
              </div>
            </div>
          ) : readiness?.status === 'tersedia' ? (
            <div className="space-y-4">
              {/* Rincian Subtes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {Object.values(readiness.checks).map((chk) => (
                  <div
                    key={chk.key}
                    className="p-3 rounded-xl bg-background border border-border space-y-1"
                  >
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-text">{chk.label}</span>
                      <span className="text-muted">Ambang: {chk.threshold}</span>
                    </div>
                    <div className="text-lg font-bold text-text">
                      {chk.mu}{' '}
                      <span
                        className={`text-xs font-semibold ${
                          chk.delta >= 0 ? 'text-success' : 'text-danger'
                        }`}
                      >
                        ({chk.delta >= 0 ? `+${chk.delta}` : chk.delta})
                      </span>
                    </div>
                    <div className="text-[11px] text-muted">
                      Rentang prediksi: {chk.score_range[0]} – {chk.score_range[1]}
                    </div>
                  </div>
                ))}
              </div>

              {readiness.pembatas && (
                <p className="text-xs text-muted">
                  Subtes pembatas utama:{' '}
                  <strong className="text-text uppercase">{readiness.pembatas}</strong> (membutuhkan
                  perhatian paling mendesak).
                </p>
              )}
            </div>
          ) : null}

          {/* Pernyataan Batasan Wajib (MQ-09, F10-AC3) */}
          <div
            id="honesty-label-estimator"
            className="p-3 rounded-xl bg-primary/5 border border-primary/20 text-xs text-muted space-y-1"
          >
            <p className="font-semibold text-primary">Pernyataan Batasan & Kejujuran:</p>
            <p>
              {readiness?.status === 'tersedia'
                ? readiness.disclaimer
                : `Perkiraan ini hanya berdasarkan simulasi latihan Anda pada profil ${
                    examProfile?.title ?? 'SKD'
                  }. Soal latihan bukan soal asli, tingkat kesulitannya tidak dikalibrasi terhadap ujian resmi, dan perkiraan ini tidak memperhitungkan persaingan atau peringkat SKB. Bukan jaminan kelulusan.`}
            </p>
          </div>
        </div>
      )}

      {/* Grid 2 Kolom: Topik Terlemah & Tren Skor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Topik Terlemah (F09-AC4) */}
        <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
          <h2 className="text-lg font-bold text-text flex items-center justify-between">
            <span>⚠️ 5 Topik Terlemah Prioritas Belajar</span>
            <span className="text-xs font-normal text-muted">Skor Kelemahan</span>
          </h2>

          {weaknessData.ranked.length === 0 ? (
            <div className="p-6 text-center text-xs text-muted border border-dashed border-border rounded-xl">
              Belum ada topik dengan cukup data (minimal 8 butir soal latihan per topik).
            </div>
          ) : (
            <div className="space-y-3">
              {weaknessData.ranked.slice(0, 5).map((w, idx) => (
                <div
                  key={w.topic_id}
                  className="p-3 rounded-xl bg-background border border-border flex items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-text flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-danger/10 text-danger flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <span>{w.topic_id}</span>
                    </div>
                    <div className="text-[11px] text-muted flex gap-3">
                      <span>Akurasi: {Math.round(w.acc * 100)}%</span>
                      <span>Dijawab: {w.n} soal</span>
                      <span>Rata-rata: {Math.round(w.avg_time_ms / 1000)}s</span>
                    </div>
                  </div>
                  <a
                    href={`#/latihan?topic=${w.topic_id}`}
                    className="px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-semibold text-primary hover:bg-hover transition whitespace-nowrap"
                  >
                    Latih Topik
                  </a>
                </div>
              ))}
            </div>
          )}

          {weaknessData.insufficient.length > 0 && (
            <p className="text-[11px] text-muted">
              {weaknessData.insufficient.length} topik masih kekurangan data latihan untuk
              diperingkat secara adil.
            </p>
          )}
        </div>

        {/* Tren Skor Simulasi (F09-AC3) */}
        <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-text">📈 Tren Skor Simulasi</h2>
            {trendData && (
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  trendData.slopes.total.status === 'naik'
                    ? 'bg-success/15 text-success'
                    : trendData.slopes.total.status === 'turun'
                      ? 'bg-danger/15 text-danger'
                      : 'bg-muted/15 text-muted'
                }`}
              >
                Arah: {trendData.slopes.total.status.toUpperCase()}
              </span>
            )}
          </div>

          {!trendData || trendData.points.length === 0 ? (
            <div className="p-6 text-center text-xs text-muted border border-dashed border-border rounded-xl">
              Belum ada riwayat simulasi penuh untuk menghitung grafik tren.
            </div>
          ) : (
            <div className="space-y-3">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-border text-muted">
                      <th className="py-2">Sesi</th>
                      <th className="py-2">TWK</th>
                      <th className="py-2">TIU</th>
                      <th className="py-2">TKP</th>
                      <th className="py-2 font-bold text-text">Total</th>
                      <th className="py-2">MA (3)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {trendData.points.slice(-5).map((pt, i) => {
                      const ma = trendData.moving_averages.find(
                        (m) => m.session_id === pt.session_id
                      )?.ma3;
                      return (
                        <tr key={pt.session_id} className="hover:bg-hover/50">
                          <td className="py-2 font-mono text-[11px] text-muted">#{i + 1}</td>
                          <td className="py-2">{pt.twk_score}</td>
                          <td className="py-2">{pt.tiu_score}</td>
                          <td className="py-2">{pt.tkp_score}</td>
                          <td className="py-2 font-bold text-text">{pt.total_score}</td>
                          <td className="py-2 text-muted">{ma ?? '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/50 text-[11px] text-muted text-center">
                <div>
                  TWK: <strong className="text-text">{trendData.slopes.twk.status}</strong>
                </div>
                <div>
                  TIU: <strong className="text-text">{trendData.slopes.tiu.status}</strong>
                </div>
                <div>
                  TKP: <strong className="text-text">{trendData.slopes.tkp.status}</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
