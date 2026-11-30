import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import { getSession, saveSession, saveReport } from '../../data/repositories';
import { scoreSession, ScorableQuestion } from '../../engine/scoring';
import { formatDuration } from '../../engine/timer';
import type { QuestionCompiled } from '../../schema/content';
import type { Session, SessionItem } from '../../schema/user-data';
import { Button } from '../../ui/Button';
import { ProfileBadge } from '../../ui/ProfileBadge';
import { QuestionCard, QuestionCardItem } from '../../ui/QuestionCard';
import { QuestionReportModal } from '../../ui/QuestionReportModal';

export interface CatResultScreenProps {
  sessionId: string;
}

export function CatResultScreen({ sessionId }: CatResultScreenProps): JSX.Element {
  const [session, setSession] = useState<Session | null>(null);
  const [questionsMap, setQuestionsMap] = useState<Record<string, QuestionCompiled>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mode Tinjauan
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [filterMode, setFilterMode] = useState<'semua' | 'salah' | 'ragu' | 'kosong'>('semua');
  const [reportingQuestionId, setReportingQuestionId] = useState<string | null>(null);
  const [reportSuccess, setReportSuccess] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      try {
        setLoading(true);
        const sess = await getSession(sessionId);
        if (!sess) {
          setError('Sesi simulasi tidak ditemukan.');
          return;
        }

        // Muat chunk soal untuk semua topik pada sesi ini
        const topicIds = Array.from(new Set(sess.items.map((it) => it.topic_id)));
        const qMap: Record<string, QuestionCompiled> = {};

        await Promise.all(
          topicIds.map(async (tId) => {
            try {
              const qs = await contentClient.getQuestionsForTopic(tId);
              for (const q of qs) {
                qMap[q.question_id] = q;
              }
            } catch (err) {
              console.warn(`Gagal memuat soal topik ${tId}:`, err);
            }
          })
        );

        setQuestionsMap(qMap);

        // Jika sesi belum dinilai, lakukan penilaian dan simpan
        if (!sess.result) {
          const res = scoreSession(sess, qMap as Record<string, ScorableQuestion>, {
            now: () => Date.now(),
          });
          sess.result = res;
          sess.status = 'selesai';
          await saveSession(sess);
        }

        setSession(sess);
      } catch (err) {
        setError((err as Error).message || 'Gagal memuat hasil simulasi.');
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="p-8 text-center text-muted animate-pulse">
        Menghitung dan memuat hasil evaluasi simulasi CAT...
      </div>
    );
  }

  if (error || !session || !session.result) {
    return (
      <div className="card p-6 max-w-lg mx-auto text-center space-y-4">
        <h2 className="text-xl font-bold text-danger">Hasil Tidak Ditemukan</h2>
        <p className="text-sm text-muted">{error || 'Data hasil belum tersedia.'}</p>
        <Button variant="outline" onClick={() => (window.location.hash = '#/simulasi')}>
          Kembali ke Lobi Simulasi
        </Button>
      </div>
    );
  }

  const { result } = session;
  const twkScore = result.subtest_scores.twk?.score ?? 0;
  const tiuScore = result.subtest_scores.tiu?.score ?? 0;
  const tkpScore = result.subtest_scores.tkp?.score ?? 0;

  const durationUsedMs =
    session.finished_at && session.started_at
      ? Math.max(0, session.finished_at - session.started_at)
      : 0;

  // Evaluasi Ambang Batas Kategori (SC-14, SC-15, SC-16)
  const categoryResult = result.category_result;
  const isPassed = categoryResult?.met ?? false;

  // Saring butir untuk tinjauan
  const filteredItems: { item: SessionItem; index: number }[] = [];
  session.items.forEach((item, idx) => {
    const q = questionsMap[item.question_id];
    const isBlank = item.selected_option_id === null;
    let isWrong = false;
    if (q) {
      if (q.scoring_model === 'benar_salah') {
        isWrong = !isBlank && item.selected_option_id !== q.answer_key;
      } else if (q.scoring_model === 'tkp_bobot') {
        const opt = q.options.find((o) => o.option_id === item.selected_option_id);
        isWrong = !isBlank && (opt?.score ?? 0) < 5;
      }
    }

    if (filterMode === 'semua') {
      filteredItems.push({ item, index: idx });
    } else if (filterMode === 'salah' && isWrong) {
      filteredItems.push({ item, index: idx });
    } else if (filterMode === 'ragu' && item.doubt) {
      filteredItems.push({ item, index: idx });
    } else if (filterMode === 'kosong' && isBlank) {
      filteredItems.push({ item, index: idx });
    }
  });

  return (
    <div className="result-screen space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header & Profil Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">Hasil Simulasi CAT SKD</h1>
          <p className="text-xs text-muted">
            Mode: <strong className="uppercase">{session.mode}</strong> • Waktu Ujian:{' '}
            {formatDuration(durationUsedMs)}
          </p>
        </div>
        <ProfileBadge profileName="SKD TA 2024" isBaseline={true} year={2024} showDetails />
      </div>

      {reportSuccess && (
        <div className="p-3 bg-success-bg border border-success/30 rounded-lg text-success text-xs font-semibold">
          {reportSuccess}
        </div>
      )}

      {/* Ringkasan Skor Utama */}
      <div className="card p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-muted">Total Skor SKD</div>
            <div className="text-3xl sm:text-4xl font-extrabold text-primary font-mono mt-1">
              {result.total_score}{' '}
              <span className="text-sm font-normal text-muted">/ {result.total_max}</span>
            </div>
          </div>

          {/* Status Ambang Batas (SC-14, SC-16) */}
          {categoryResult ? (
            <div className="text-right">
              <span
                className={`inline-block px-4 py-2 rounded-xl text-sm font-bold border ${
                  isPassed
                    ? 'bg-success-bg border-success text-success'
                    : 'bg-danger-bg border-danger text-danger'
                }`}
                id="passing-grade-status"
              >
                {isPassed ? '✓ MEMENUHI AMBANG BATAS' : '✗ TIDAK MEMENUHI AMBANG BATAS'}
              </span>
              <div className="text-[11px] text-muted mt-1">
                Kategori Formasi:{' '}
                <strong className="capitalize">{session.formation_category}</strong>
              </div>
            </div>
          ) : (
            <div className="text-right" id="passing-grade-status">
              <span className="inline-block px-3 py-1.5 rounded-lg text-xs font-semibold bg-surface-2 border border-border text-muted">
                Mode {session.mode} (Tanpa Status Ambang Resmi)
              </span>
            </div>
          )}
        </div>

        {/* Rincian Skor Per Subtes / SKB */}
        {session.exam_kind === 'skb' && result.skb_result ? (
          <div className="p-4 rounded-xl bg-surface-2 border border-border space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-text">Simulasi CAT SKB IT</span>
              <span className="text-xs text-muted">
                {result.skb_result.correct} Benar dari {result.skb_result.total} Butir
              </span>
            </div>
            <div className="text-3xl font-bold font-mono text-primary">
              {result.skb_result.score_100.toFixed(2)}{' '}
              <span className="text-sm text-muted font-normal">/ 100</span>
            </div>
            <div className="text-xs text-muted">
              Profil: {session.skb_profile_snapshot?.title ?? 'Latihan SKB IT'} • Format resmi
              ditentukan instansi (asumsi A-07).
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* TWK */}
            <div className="p-4 rounded-xl bg-surface-2 border border-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-text">TWK</span>
                <span className="text-xs text-muted">
                  {result.subtest_scores.twk?.correct ?? 0} Benar
                </span>
              </div>
              <div className="text-2xl font-bold font-mono text-primary">
                {twkScore}{' '}
                <span className="text-xs text-muted font-normal">
                  / {result.subtest_scores.twk?.max_score ?? 150}
                </span>
              </div>
              <div className="text-[11px] text-muted">
                Terjawab: {result.subtest_scores.twk?.answered} • Kosong:{' '}
                {result.subtest_scores.twk?.blank}
              </div>
            </div>

            {/* TIU */}
            <div className="p-4 rounded-xl bg-surface-2 border border-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-text">TIU</span>
                <span className="text-xs text-muted">
                  {result.subtest_scores.tiu?.correct ?? 0} Benar
                </span>
              </div>
              <div className="text-2xl font-bold font-mono text-primary">
                {tiuScore}{' '}
                <span className="text-xs text-muted font-normal">
                  / {result.subtest_scores.tiu?.max_score ?? 175}
                </span>
              </div>
              <div className="text-[11px] text-muted">
                Terjawab: {result.subtest_scores.tiu?.answered} • Kosong:{' '}
                {result.subtest_scores.tiu?.blank}
              </div>
            </div>

            {/* TKP */}
            <div className="p-4 rounded-xl bg-surface-2 border border-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-text">TKP</span>
                <span className="text-xs text-muted">Model Bobot 1–5</span>
              </div>
              <div className="text-2xl font-bold font-mono text-primary">
                {tkpScore}{' '}
                <span className="text-xs text-muted font-normal">
                  / {result.subtest_scores.tkp?.max_score ?? 225}
                </span>
              </div>
              <div className="text-[11px] text-muted">
                Terjawab: {result.subtest_scores.tkp?.answered} • Kosong:{' '}
                {result.subtest_scores.tkp?.blank}
              </div>
            </div>
          </div>
        )}

        {/* Tabel Pemeriksaan Ambang Batas Kategori (SC-14, SC-15) */}
        {categoryResult && (
          <div className="p-4 rounded-xl bg-surface-2 border border-border space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-wider text-muted">
              Pemeriksaan Ambang Batas ({categoryResult.formation_category.toUpperCase()})
            </h3>
            <div className="space-y-2">
              {categoryResult.checks.map((chk, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-xs py-1 border-b last:border-0"
                >
                  <span className="font-semibold text-text uppercase">
                    {chk.key === 'cumulative' ? 'Total Kumulatif' : `Subtes ${chk.key}`}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="text-muted">
                      Skor: <strong>{chk.value}</strong> (Syarat: &ge; {chk.threshold})
                    </span>
                    <span className={`font-bold ${chk.pass ? 'text-success' : 'text-danger'}`}>
                      {chk.pass ? '✓ Lulus' : '✗ Tidak Lulus'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Peringatan Khusus untuk Kategori Tertentu (SC-15) */}
            {categoryResult.special_warning && (
              <div className="p-2.5 rounded bg-warning-bg border border-warning/30 text-warning-text text-[11px] leading-relaxed">
                ⚠️ Baca definisi dan syarat kategori ini pada keputusan tahunan. Tanda &quot;—&quot;
                bukan izin mengabaikan ketentuan lain.
              </div>
            )}

            {/* Peringatan Tetap Semua Simulasi (R-04) */}
            <div className="text-[11px] text-muted border-t pt-2 leading-relaxed">
              ℹ️ <strong>Perhatian:</strong> Memenuhi ambang batas belum berarti masuk SKB; peserta
              juga harus masuk peringkat (maksimal 3 &times; kebutuhan formasi jabatan).
            </div>
          </div>
        )}

        {/* Tombol Aksi Utama */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Button
            variant="outline"
            onClick={() => setIsReviewOpen(!isReviewOpen)}
            id="btn-toggle-review"
          >
            {isReviewOpen ? 'Tutup Tinjauan' : '📖 Tinjau Pembahasan Soal'}
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                window.location.hash = `#/hitung?twk=${twkScore}&tiu=${tiuScore}&tkp=${tkpScore}`;
              }}
              id="btn-open-calculator-with-scores"
            >
              🧮 Buka Kalkulator Seleksi
            </Button>
            <Button
              variant="primary"
              onClick={() => (window.location.hash = '#/simulasi')}
              id="btn-simulate-again"
            >
              Simulasi Lagi &rarr;
            </Button>
          </div>
        </div>
      </div>

      {/* Bagian Tinjauan Soal dan Pembahasan (SPEC-CAT §9.2) */}
      {isReviewOpen && (
        <section className="space-y-4 animate-fade-in" aria-label="Tinjauan Soal dan Pembahasan">
          <div className="card p-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-bold text-base text-text">
              Tinjauan Pembahasan Soal ({filteredItems.length} dari {session.items.length})
            </h2>

            {/* Filter Soal */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setFilterMode('semua')}
                className={`px-3 py-1.5 rounded-lg border font-semibold ${
                  filterMode === 'semua'
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface border-border text-muted hover:text-text'
                }`}
              >
                Semua ({session.items.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('salah')}
                className={`px-3 py-1.5 rounded-lg border font-semibold ${
                  filterMode === 'salah'
                    ? 'bg-danger text-white border-danger'
                    : 'bg-surface border-border text-muted hover:text-text'
                }`}
              >
                Salah
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('ragu')}
                className={`px-3 py-1.5 rounded-lg border font-semibold ${
                  filterMode === 'ragu'
                    ? 'bg-warning text-white border-warning'
                    : 'bg-surface border-border text-muted hover:text-text'
                }`}
              >
                Ragu ({session.result.doubt_count})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('kosong')}
                className={`px-3 py-1.5 rounded-lg border font-semibold ${
                  filterMode === 'kosong'
                    ? 'bg-surface-2 text-text border-primary'
                    : 'bg-surface border-border text-muted hover:text-text'
                }`}
              >
                Kosong
              </button>
            </div>
          </div>

          {/* Daftar Soal dalam Mode Review */}
          <div className="space-y-6">
            {filteredItems.map(({ item, index }) => {
              const q = questionsMap[item.question_id] || {
                question_id: item.question_id,
                subtest: item.subtest || 'twk',
                topic_id: item.topic_id,
                difficulty: 'sedang' as const,
                stem_html: `<p>Soal nomor ${index + 1}</p>`,
                options: item.option_order.map((o) => ({
                  option_id: o,
                  text_html: `Opsi ${o.toUpperCase()}`,
                })),
                answer_key: 'a' as const,
                explanation: { summary: '<p>Pembahasan lengkap soal ini.</p>', per_option: {} },
                scoring_model: item.subtest === 'tkp' ? 'tkp_bobot' : 'benar_salah',
                usage: 'bank' as const,
                origin: 'original' as const,
                revision: 1,
                key_revision: 1,
                confidence: 'verified' as const,
                options_order: 'shuffle' as const,
                scope: 'skd' as const,
                subtopic: '',
              };

              return (
                <QuestionCard
                  key={item.question_id || index}
                  question={q as unknown as QuestionCardItem}
                  selectedOptionId={item.selected_option_id}
                  doubt={item.doubt}
                  mode="review"
                  index={index}
                  total={session.items.length}
                  onSelectOption={() => {}}
                  onReport={() => setReportingQuestionId(item.question_id)}
                />
              );
            })}
          </div>
        </section>
      )}

      {/* Modal Laporkan Soal (F-20, E2E-23) */}
      {reportingQuestionId && (
        <QuestionReportModal
          isOpen={true}
          questionId={reportingQuestionId}
          onClose={() => setReportingQuestionId(null)}
          onSubmit={async (data) => {
            await saveReport({
              report_id: crypto.randomUUID(),
              question_id: reportingQuestionId,
              topic_id: null,
              target: data.target,
              anchor: null,
              content_version: '1.0.0',
              revision: 1,
              reason: data.reason,
              note: data.note,
              created_at: Date.now(),
              status: 'baru',
            });
            setReportSuccess(`Laporan soal ${reportingQuestionId} berhasil disimpan.`);
            setTimeout(() => setReportSuccess(null), 5000);
          }}
        />
      )}
    </div>
  );
}
