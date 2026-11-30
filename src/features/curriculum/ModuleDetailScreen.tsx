import { JSX } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import type { ModuleContent, TopicContent } from '../../schema/content';
import { ContentHtml } from '../../ui/ContentHtml';
import { Badge } from '../../ui/Badge';
import { Card } from '../../ui/Card';

export interface ModuleDetailScreenProps {
  moduleId: string;
}

export function ModuleDetailScreen({ moduleId }: ModuleDetailScreenProps): JSX.Element {
  const [moduleData, setModuleData] = useState<ModuleContent | null>(null);
  const [topics, setTopics] = useState<TopicContent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [mod, allTopics] = await Promise.all([
          contentClient.getModule(moduleId),
          contentClient.getTopics(),
        ]);
        setModuleData(mod);
        setTopics(allTopics.filter((t) => t.module_id === moduleId));
      } catch (e) {
        console.error('Gagal memuat detail modul:', e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [moduleId]);

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p>Memuat modul...</p>
      </div>
    );
  }

  if (!moduleData) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-xl font-bold">Modul Tidak Ditemukan</h1>
        <p className="mt-2 text-muted">Modul dengan ID '{moduleId}' tidak tersedia.</p>
        <a href="#/belajar" className="btn btn-primary mt-4 inline-block">
          Kembali ke Kurikulum
        </a>
      </div>
    );
  }

  return (
    <div className="module-detail-container space-y-6">
      <div className="breadcrumb text-sm text-muted">
        <a href="#/belajar" className="hover:underline">
          Kurikulum
        </a>
        <span className="mx-2">/</span>
        <span className="text-text font-medium">{moduleData.title}</span>
      </div>

      <div className="module-header card p-6">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="primary">Modul {moduleData.module_id}</Badge>
          <Badge variant="default">Sumber: {moduleData.sources[0]?.title ?? 'Research Pack'}</Badge>
        </div>
        <h1 className="text-2xl font-bold">{moduleData.title}</h1>
        <div className="mt-4 prose">
          <ContentHtml html={moduleData.intro_html} />
        </div>
      </div>

      {/* Topik dalam modul */}
      <section className="topics-section space-y-3">
        <h2 className="text-lg font-bold">Topik Pembelajaran ({topics.length} topik)</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {topics.map((t, idx) => (
            <Card key={t.topic_id} className="p-4">
              <span className="text-xs text-muted font-medium">Topik {idx + 1}</span>
              <h3 className="font-semibold text-base mt-1">
                <a
                  href={`#/belajar/${moduleData.module_id}/${t.topic_id}`}
                  className="hover:text-primary"
                >
                  {t.title}
                </a>
              </h3>
              <p className="text-xs text-muted mt-2">
                ⏱️ {t.est_minutes} menit estimasi baca & kuis
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* F02-AC8: Hal yang Belum Pasti & Yang Perlu Diverifikasi Pengguna */}
      <section className="uncertainty-section card p-6 bg-surface border-warning">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span aria-hidden="true">⚠️</span>
          Hal yang Belum Pasti & Perlu Diverifikasi (F02-AC8)
        </h2>
        <p className="text-sm text-muted mt-1">
          Berdasarkan catatan regulasi dan riset CPNS, perhatikan butir penting berikut:
        </p>
        <ul className="mt-3 space-y-2 text-sm list-disc pl-5 text-muted">
          <li>
            <strong>Ambang Batas & Kuota:</strong> Ketentuan resmi kelulusan mengacu pada
            KepmenPANRB No. 321/2024. Regulasi formasi khusus dan passing grade periode seleksi baru
            wajib diverifikasi langsung di pengumuman instansi.
          </li>
          <li>
            <strong>Verifikasi Akreditasi:</strong> Pastikan program studi dan perguruan tinggi
            telah terakreditasi BAN-PT pada saat kelulusan ijazahmu.
          </li>
          <li>
            <strong>Linearitas Kualifikasi IT:</strong> Pastikan nama program studi pada ijazah
            tepat sesuai dengan nomenklatur kualifikasi pendidikan formasi yang dibuka di SSCASN.
          </li>
        </ul>
      </section>
    </div>
  );
}
