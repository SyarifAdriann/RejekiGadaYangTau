import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { useLocation } from 'wouter-preact';
import { contentClient } from '../../content-loader/client';
import type { QuestionIndexEntry } from '../../schema/content';
import { saveSession } from '../../data/repositories';
import type { Session, SessionItem } from '../../schema/user-data';
import type { Difficulty, Subtest } from '../../schema/enums';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { FormSelect } from '../../ui/FormSelect';

export function PracticeSetupScreen(): JSX.Element {
  const [, navigate] = useLocation();
  const [subtest, setSubtest] = useState<string>('campuran');
  const [difficulty, setDifficulty] = useState<string>('semua');
  const [count, setCount] = useState<number>(10);
  const [onlyWrongOrNew, setOnlyWrongOrNew] = useState<boolean>(false);
  const [qindex, setQindex] = useState<QuestionIndexEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const qi = await contentClient.getQuestionIndex();
        setQindex(qi);
      } catch (err) {
        console.error('Gagal memuat index soal latihan:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleStart = async () => {
    // Filter kolam soal
    let pool = qindex.filter((q) => q.usage === 'bank');

    if (subtest !== 'campuran') {
      pool = pool.filter((q) => q.subtest === subtest);
    } else {
      pool = pool.filter((q) => q.scope === 'skd');
    }

    if (difficulty !== 'semua') {
      pool = pool.filter((q) => q.difficulty === difficulty);
    }

    if (pool.length === 0) {
      alert('Tidak ada soal yang cocok dengan filter yang dipilih!');
      return;
    }

    // Acak soal
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(count, pool.length));

    const sessionId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0;
            const v = c === 'x' ? r : (r & 0x3) | 0x8;
            return v.toString(16);
          });

    const sessionItems: SessionItem[] = selected.map((q, idx) => ({
      position: idx + 1,
      question_id: q.question_id,
      revision: q.revision,
      key_revision: q.key_revision,
      subtest: q.subtest,
      topic_id: q.topic_id,
      option_order: ['a', 'b', 'c', 'd', 'e'].slice(0, q.option_count) as (
        'a' | 'b' | 'c' | 'd' | 'e'
      )[],
      selected_option_id: null,
      doubt: false,
      time_spent_ms: 0,
      first_answered_at: null,
      last_changed_at: null,
      answer_changes: 0,
      visits: idx === 0 ? 1 : 0,
    }));

    const session: Session = {
      session_id: sessionId,
      mode: 'latihan',
      status: 'berjalan',
      finish_reason: null,
      exam_kind: null,
      exam_profile_id: 'skd-ta2024',
      exam_profile_snapshot: null,
      skb_profile_id: null,
      skb_profile_snapshot: null,
      formation_category: 'umum',
      content_version: '2026.11.08',
      topic_id: null,
      filters: {
        difficulties: difficulty !== 'semua' ? [difficulty as Difficulty] : [],
        subtests: subtest !== 'campuran' ? [subtest as Subtest] : [],
        only: onlyWrongOrNew ? 'belum_dikerjakan' : 'semua',
        question_count: selected.length,
      },
      rng_seed: Date.now(),
      started_at: Date.now(),
      deadline_at: null,
      time_policy: 'none',
      finished_at: null,
      current_index: 0,
      items: sessionItems,
      result: null,
      show_instant_feedback: true,
      updated_at: Date.now(),
    };

    await saveSession(session);
    navigate(`/latihan/${sessionId}`);
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p>Memuat konfigurasi latihan...</p>
      </div>
    );
  }

  return (
    <div className="practice-setup max-w-2xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold">Mesin Latihan Mandiri</h1>
        <p className="text-sm text-muted mt-1">
          Latihan terarah dengan pembahasan instan, pencatatan waktu per butir, dan filter materi
          fleksibel.
        </p>
      </div>

      <Card className="p-6 space-y-5">
        <FormSelect
          id="practice-subtest"
          label="Cakupan Subtes / Materi"
          value={subtest}
          options={[
            { label: 'Campuran SKD (TWK, TIU, TKP)', value: 'campuran' },
            { label: 'Tes Wawasan Kebangsaan (TWK)', value: 'twk' },
            { label: 'Tes Inteligensi Umum (TIU)', value: 'tiu' },
            { label: 'Tes Karakteristik Pribadi (TKP)', value: 'tkp' },
            { label: 'Seleksi Kompetensi Bidang IT (SKB)', value: 'skb_it' },
          ]}
          onChange={(e) => setSubtest((e.target as HTMLSelectElement).value)}
        />

        <FormSelect
          id="practice-difficulty"
          label="Tingkat Kesulitan"
          value={difficulty}
          options={[
            { label: 'Semua Tingkat Kesulitan', value: 'semua' },
            { label: 'Mudah', value: 'mudah' },
            { label: 'Sedang', value: 'sedang' },
            { label: 'Sulit', value: 'sulit' },
          ]}
          onChange={(e) => setDifficulty((e.target as HTMLSelectElement).value)}
        />

        <div>
          <label className="form-label block mb-2">Jumlah Soal Latihan</label>
          <div className="flex gap-2">
            {[5, 10, 20, 30].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setCount(n)}
                className={`btn flex-1 ${count === n ? 'btn-primary' : 'btn-outline'}`}
              >
                {n} Soal
              </button>
            ))}
          </div>
        </div>

        <div className="border-t pt-4">
          <label className="flex items-center gap-2 text-sm text-text">
            <input
              type="checkbox"
              checked={onlyWrongOrNew}
              onChange={(e) => setOnlyWrongOrNew((e.target as HTMLInputElement).checked)}
              className="checklist-checkbox"
            />
            <span>Prioritaskan soal yang pernah salah atau belum dikerjakan</span>
          </label>
        </div>

        <div className="pt-2">
          <Button
            variant="primary"
            onClick={handleStart}
            className="w-full py-3 font-semibold text-base"
          >
            Mulai Sesi Latihan Sekarang →
          </Button>
        </div>
      </Card>
    </div>
  );
}
