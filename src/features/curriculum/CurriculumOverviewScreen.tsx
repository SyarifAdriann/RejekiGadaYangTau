import { JSX } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import type { ModuleContent, TopicContent } from '../../schema/content';
import { getAllTopicProgress, saveTopicProgress } from '../../data/repositories';
import type { TopicProgress } from '../../schema/user-data';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';

export function CurriculumOverviewScreen(): JSX.Element {
  const [modules, setModules] = useState<ModuleContent[]>([]);
  const [topics, setTopics] = useState<TopicContent[]>([]);
  const [progressMap, setProgressMap] = useState<Map<string, TopicProgress>>(new Map());
  const [scopeFilter, setScopeFilter] = useState<'semua' | 'skd' | 'skb_it' | 'panduan'>('semua');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [mods, tops, progresses] = await Promise.all([
          contentClient.getModules(),
          contentClient.getTopics(),
          getAllTopicProgress(),
        ]);
        setModules(mods);
        setTopics(tops);

        const pMap = new Map<string, TopicProgress>();
        for (const p of progresses) {
          pMap.set(p.topic_id, p);
        }
        setProgressMap(pMap);
      } catch (err) {
        console.error('Gagal memuat kurikulum:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSkipPrerequisite = async (topicId: string, moduleId: string) => {
    const existing = progressMap.get(topicId);
    const updated: TopicProgress = {
      topic_id: topicId,
      module_id: moduleId,
      status: 'dilewati',
      last_component: existing?.last_component ?? null,
      scroll_anchor: existing?.scroll_anchor ?? null,
      started_at: existing?.started_at ?? Date.now(),
      mastered_at: existing?.mastered_at ?? null,
      skipped_at: Date.now(),
      mastery_attempts: existing?.mastery_attempts ?? [],
      best_mastery: existing?.best_mastery ?? null,
      updated_at: Date.now(),
    };
    await saveTopicProgress(updated);
    setProgressMap((prev) => new Map(prev).set(topicId, updated));
  };

  const filteredTopics = topics.filter((t) => {
    if (scopeFilter === 'semua') return true;
    return t.scope === scopeFilter;
  });

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p>Memuat kurikulum...</p>
      </div>
    );
  }

  return (
    <div className="curriculum-container space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Kurikulum Belajar CPNS IT</h1>
          <p className="text-sm text-muted">
            12 Modul & 48 Topik lengkap dengan konsep dari nol, kuis penguasaan, dan pembahasan.
          </p>
        </div>

        {/* Filter Scope */}
        <div className="flex gap-2">
          {(['semua', 'skd', 'skb_it', 'panduan'] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScopeFilter(sc)}
              className={`btn btn-sm ${scopeFilter === sc ? 'btn-primary' : 'btn-outline'}`}
            >
              {sc === 'semua' ? 'Semua' : sc.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar Modul & Topik */}
      <div className="space-y-6">
        {modules.map((mod) => {
          const modTopics = filteredTopics.filter((t) => t.module_id === mod.module_id);
          if (modTopics.length === 0) return null;

          return (
            <section key={mod.module_id} className="module-card card p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-xs font-semibold text-muted tracking-wider uppercase">
                    Modul {mod.module_id}
                  </span>
                  <h2 className="text-lg font-bold">{mod.title}</h2>
                </div>
                <a href={`#/belajar/${mod.module_id}`} className="text-sm text-primary font-medium">
                  Detail Modul →
                </a>
              </div>

              <div className="topic-grid space-y-2">
                {modTopics.map((top, idx) => {
                  const prog = progressMap.get(top.topic_id);
                  const status = prog?.status ?? 'belum_mulai';

                  // Soft gating: cek apakah topik sebelumnya sudah selesai
                  const prevTopic = idx > 0 ? modTopics[idx - 1] : null;
                  const prevProg = prevTopic ? progressMap.get(prevTopic.topic_id) : null;
                  const isLocked =
                    prevTopic &&
                    (!prevProg ||
                      (prevProg.status !== 'dikuasai' && prevProg.status !== 'dilewati'));

                  return (
                    <div
                      key={top.topic_id}
                      className={`topic-row p-3 rounded border flex items-center justify-between gap-3 ${
                        isLocked ? 'bg-surface opacity-85' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-muted w-6">{idx + 1}.</span>
                        <div>
                          <a
                            href={`#/belajar/${mod.module_id}/${top.topic_id}`}
                            className="font-medium text-text hover:text-primary"
                          >
                            {top.title}
                          </a>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted">
                            <span>⏱️ {top.est_minutes} menit</span>
                            <span>•</span>
                            <span className="uppercase">{top.scope}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {status === 'dikuasai' && <Badge variant="success">Dikuasai</Badge>}
                        {status === 'sedang_dipelajari' && (
                          <Badge variant="info">Sedang Belajar</Badge>
                        )}
                        {status === 'dilewati' && <Badge variant="warning">Dilewati</Badge>}
                        {status === 'belum_mulai' && <Badge variant="default">Belum Mulai</Badge>}

                        {isLocked && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSkipPrerequisite(top.topic_id, mod.module_id)}
                            className="text-xs"
                          >
                            Lewati prasyarat
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
