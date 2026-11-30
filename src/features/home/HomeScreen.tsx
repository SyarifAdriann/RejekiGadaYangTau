import { JSX } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { getUserProfile, getAllTopicProgress } from '../../data/repositories';
import type { UserProfile, TopicProgress } from '../../schema/user-data';
import { Card } from '../../ui/Card';

export function HomeScreen(): JSX.Element {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [masteredCount, setMasteredCount] = useState(0);
  const [lastProgress, setLastProgress] = useState<TopicProgress | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const prof = await getUserProfile();
        setProfile(prof);

        const progresses = await getAllTopicProgress();
        const mastered = progresses.filter((p) => p.status === 'dikuasai').length;
        setMasteredCount(mastered);

        if (progresses.length > 0) {
          const sorted = [...progresses].sort((a, b) => (b.updated_at || 0) - (a.updated_at || 0));
          setLastProgress(sorted[0]);
        }
      } catch (err) {
        console.warn('Gagal memuat data beranda:', err);
      }
    }
    load();
  }, []);

  return (
    <div className="home-screen space-y-6 max-w-4xl mx-auto pb-12">
      {/* Banner Utama */}
      <div className="hero-banner p-6 rounded-lg bg-primary text-white">
        <span className="text-xs uppercase tracking-wider font-semibold opacity-90">
          Belajar CPNS Mandiri • Jalur IT
        </span>
        <h1 className="text-3xl font-extrabold mt-1">
          {profile ? `Halo, Calon ASN IT!` : 'Persiapan Lengkap Seleksi CPNS IT'}
        </h1>
        <p className="mt-2 text-sm opacity-90 max-w-xl">
          Kuasai materi SKD (TWK, TIU, TKP) dan SKB IT dengan materi dari nol, kuis penguasaan
          terstruktur, dan simulasi CAT BKN.
        </p>

        {profile?.target_positions && profile.target_positions.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs font-medium">Target Formasi:</span>
            {profile.target_positions.map((p) => (
              <span key={p} className="badge bg-white/20 text-white text-xs px-2 py-0.5 rounded">
                {p.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Kartu Lanjutkan Belajar */}
      {lastProgress && (
        <Card className="p-5 border-primary bg-primary-soft">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-primary uppercase">
                Lanjutkan Belajar Terakhir
              </span>
              <h2 className="text-lg font-bold mt-1">{lastProgress.topic_id}</h2>
              <p className="text-xs text-muted">
                Status: <strong className="capitalize">{lastProgress.status}</strong>
              </p>
            </div>
            <a
              href={`#/belajar/${lastProgress.module_id}/${lastProgress.topic_id}`}
              className="btn btn-primary font-semibold"
            >
              Lanjutkan →
            </a>
          </div>
        </Card>
      )}

      {/* Grid Pintasan Utama */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">📖</span>
            <div>
              <h2 className="font-bold text-base">Kurikulum Terstruktur</h2>
              <span className="text-xs text-muted">12 Modul • 48 Topik</span>
            </div>
          </div>
          <p className="text-xs text-muted mb-4">
            Materi konsep dari nol, fakta rumus kunci, dan kuis penguasaan untuk membuka bab
            berikutnya.
          </p>
          <a href="#/belajar" className="text-sm font-semibold text-primary hover:underline">
            Buka Kurikulum →
          </a>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">✏️</span>
            <div>
              <h2 className="font-bold text-base">Mesin Latihan Mandiri</h2>
              <span className="text-xs text-muted">Filter Subtes & Pembahasan Instan</span>
            </div>
          </div>
          <p className="text-xs text-muted mb-4">
            Latihan terarah per subtes atau campuran dengan pencatatan waktu dan pembahasan
            komprehensif.
          </p>
          <a href="#/latihan" className="text-sm font-semibold text-primary hover:underline">
            Mulai Latihan →
          </a>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">⏱️</span>
            <div>
              <h2 className="font-bold text-base">Simulasi CAT SKD</h2>
              <span className="text-xs text-muted">Format Standar CAT BKN</span>
            </div>
          </div>
          <p className="text-xs text-muted mb-4">
            Tryout ujian nyata dengan autosubmit, sistem navigasi CAT, dan evaluasi passing grade
            resmi.
          </p>
          <a href="#/simulasi" className="text-sm font-semibold text-primary hover:underline">
            Lobi Simulasi →
          </a>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">📋</span>
            <div>
              <h2 className="font-bold text-base">Panduan & Administrasi</h2>
              <span className="text-xs text-muted">Checklist Berkas & Anti-Penipuan</span>
            </div>
          </div>
          <p className="text-xs text-muted mb-4">
            Alur pendaftaran SSCASN, checklist berkas administrasi dan hari-H, serta panduan ASN
            pasca-lulus.
          </p>
          <a href="#/panduan" className="text-sm font-semibold text-primary hover:underline">
            Buka Panduan →
          </a>
        </Card>
      </div>

      {/* Ringkasan Statistik */}
      <section className="stats-card card p-5 bg-surface">
        <h2 className="text-base font-bold mb-3">Statistik Belajar Pribadi</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 bg-white rounded border">
            <span className="text-2xl font-extrabold text-primary">{masteredCount} / 48</span>
            <span className="text-xs text-muted block mt-1">Topik Dikuasai</span>
          </div>
          <div className="p-3 bg-white rounded border">
            <span className="text-2xl font-extrabold text-success">624</span>
            <span className="text-xs text-muted block mt-1">Butir Soal Siap</span>
          </div>
          <div className="p-3 bg-white rounded border">
            <span className="text-2xl font-extrabold text-info">100%</span>
            <span className="text-xs text-muted block mt-1">Offline-First</span>
          </div>
          <div className="p-3 bg-white rounded border">
            <span className="text-2xl font-extrabold text-text">0</span>
            <span className="text-xs text-muted block mt-1">Data Keluar</span>
          </div>
        </div>
      </section>
    </div>
  );
}
