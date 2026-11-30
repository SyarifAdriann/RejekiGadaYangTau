import { JSX } from 'preact';
import { useState, useEffect, useRef } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import { getSession, saveSession } from '../../data/repositories';
import { acquireSessionLock, LockHandle } from '../../data/session-lock';
import { reduce } from '../../engine/cat-session';
import { scoreSession, ScorableQuestion } from '../../engine/scoring';
import { calculateRemainingMs, formatDuration, Clock } from '../../engine/timer';
import type { QuestionCompiled } from '../../schema/content';
import type { OptionId } from '../../schema/enums';
import type { Session, SessionItem } from '../../schema/user-data';
import { QuestionCard, QuestionCardItem } from '../../ui/QuestionCard';
import { NavGrid } from '../../ui/NavGrid';
import { TimerDisplay } from '../../ui/TimerDisplay';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { Button } from '../../ui/Button';

export interface CatExamScreenProps {
  sessionId: string;
}

export function CatExamScreen({ sessionId }: CatExamScreenProps): JSX.Element {
  const [session, setSession] = useState<Session | null>(null);
  const [questionsMap, setQuestionsMap] = useState<Record<string, QuestionCompiled>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'tersimpan' | 'menyimpan' | 'gagal'>('tersimpan');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [showShortcutHelp, setShowShortcutHelp] = useState(false);
  const [nowTime, setNowTime] = useState(Date.now());

  const lockHandleRef = useRef<LockHandle | null>(null);
  const finishBtnRef = useRef<HTMLButtonElement | null>(null);
  const sessionRef = useRef<Session | null>(null);
  sessionRef.current = session;

  const clock: Clock = { now: () => Date.now() };

  // 1. Inisialisasi Sesi, Kunci Web Locks, dan Soal
  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        setLoading(true);
        const sess = await getSession(sessionId);
        if (!sess) {
          setError('Sesi simulasi tidak ditemukan.');
          return;
        }

        // Jika sesi sudah selesai, langsung arahkan ke hasil
        if (sess.status === 'selesai') {
          window.location.hash = `#/simulasi/hasil/${sessionId}`;
          return;
        }

        // Minta Web Lock antar-tab (SC-12, E2E-08)
        const lock = await acquireSessionLock(sessionId);
        lockHandleRef.current = lock;
        if (lock.isReadOnly) {
          setIsReadOnly(true);
        }

        // Kumpulkan topik unik dari butir soal sesi
        const topicIds = Array.from(new Set(sess.items.map((it) => it.topic_id)));
        const qMap: Record<string, QuestionCompiled> = {};

        // Muat chunk soal untuk semua topik terkait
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

        if (!mounted) return;

        setQuestionsMap(qMap);
        setSession(sess);

        // Periksa apakah waktu sudah habis saat pertama kali dibuka (SC-11, E-03)
        if (sess.time_policy === 'hard' && sess.deadline_at && Date.now() >= sess.deadline_at) {
          await handleFinalize(sess, 'autosubmit_saat_dibuka', qMap);
          return;
        }
      } catch (err) {
        if (mounted) {
          setError((err as Error).message || 'Gagal menyiapkan layar ujian.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    init();

    return () => {
      mounted = false;
      if (lockHandleRef.current) {
        lockHandleRef.current.release();
        lockHandleRef.current = null;
      }
    };
  }, [sessionId]);

  // 2. Timer Tick 250ms & Autosubmit Guard (SPEC-CAT §5, E2E-07)
  useEffect(() => {
    if (!session || session.status !== 'berjalan' || session.time_policy === 'none') {
      return;
    }

    const interval = setInterval(() => {
      const currentNow = Date.now();
      setNowTime(currentNow);

      if (
        session.time_policy === 'hard' &&
        session.deadline_at &&
        currentNow >= session.deadline_at
      ) {
        clearInterval(interval);
        // Autosubmit waktu habis (E-06: dialog konfirmasi ditutup paksa)
        setIsConfirmOpen(false);
        handleFinalize(sessionRef.current || session, 'autosubmit_waktu_habis', questionsMap);
      }
    }, 250);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const cur = Date.now();
        setNowTime(cur);
        if (session.time_policy === 'hard' && session.deadline_at && cur >= session.deadline_at) {
          clearInterval(interval);
          setIsConfirmOpen(false);
          handleFinalize(sessionRef.current || session, 'autosubmit_waktu_habis', questionsMap);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleVisibility);
    };
  }, [session?.deadline_at, session?.status, session?.time_policy, questionsMap]);

  // Helper Simpan Status Sesi ke IndexedDB (SC-09)
  const persistSession = async (nextState: Session) => {
    setSession(nextState);
    if (isReadOnly) return;

    setSaveStatus('menyimpan');
    try {
      await saveSession(nextState);
      setSaveStatus('tersimpan');
    } catch (err) {
      console.error('Gagal menyimpan sesi:', err);
      setSaveStatus('gagal');
    }
  };

  // Helper Penilaian dan Finalisasi Sesi (SC-17, SC-18)
  const handleFinalize = async (
    targetSession: Session,
    finishReason: 'manual' | 'autosubmit_waktu_habis' | 'autosubmit_saat_dibuka',
    mapToUse = questionsMap
  ) => {
    const scoredAt = Date.now();
    const finalSession: Session = {
      ...targetSession,
      status: 'selesai',
      finish_reason: finishReason,
      finished_at: targetSession.deadline_at
        ? Math.min(scoredAt, targetSession.deadline_at)
        : scoredAt,
      updated_at: scoredAt,
    };

    // Nilai menggunakan engine scoring murni
    const result = scoreSession(finalSession, mapToUse as Record<string, ScorableQuestion>, clock);
    finalSession.result = result;

    await saveSession(finalSession);
    window.location.hash = `#/simulasi/hasil/${sessionId}`;
  };

  // 3. Aksi Pengguna (Option Select, Doubt, Navigate)
  const handleSelectOption = async (optionId: OptionId) => {
    if (!session || isReadOnly || session.status !== 'berjalan') return;
    const { state } = reduce(
      session,
      {
        type: 'SELECT_OPTION',
        payload: { index: session.current_index, option_id: optionId },
      },
      clock
    );
    await persistSession(state);
  };

  const handleToggleDoubt = async () => {
    if (!session || isReadOnly || session.status !== 'berjalan') return;
    const { state } = reduce(
      session,
      {
        type: 'TOGGLE_DOUBT',
        payload: { index: session.current_index },
      },
      clock
    );
    await persistSession(state);
  };

  const handleNavigate = async (targetIndex: number) => {
    if (!session || session.status !== 'berjalan') return;
    if (targetIndex < 0 || targetIndex >= session.items.length) return;
    const { state } = reduce(
      session,
      {
        type: 'NAVIGATE',
        payload: { to: targetIndex },
      },
      clock
    );
    await persistSession(state);
  };

  // 4. Keyboard Shortcuts (SPEC-CAT §8.5, E2E-09)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!session || session.status !== 'berjalan' || isReadOnly) return;

      // Abaikan jika fokus pada input / textarea / dialog konfirmasi terbuka
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || isConfirmOpen) {
        return;
      }

      const key = e.key.toLowerCase();

      // Pintasan a-e atau 1-5
      const optKeys: Record<string, OptionId> = {
        '1': 'a',
        '2': 'b',
        '3': 'c',
        '4': 'd',
        '5': 'e',
        a: 'a',
        b: 'b',
        c: 'c',
        d: 'd',
        e: 'e',
      };

      if (optKeys[key]) {
        e.preventDefault();
        handleSelectOption(optKeys[key]);
      } else if (e.key === 'ArrowRight' || key === 'n') {
        e.preventDefault();
        if (session.current_index < session.items.length - 1) {
          handleNavigate(session.current_index + 1);
        } else {
          setIsConfirmOpen(true);
        }
      } else if (e.key === 'ArrowLeft' || key === 'p') {
        e.preventDefault();
        if (session.current_index > 0) {
          handleNavigate(session.current_index - 1);
        }
      } else if (key === 'r') {
        e.preventDefault();
        handleToggleDoubt();
      } else if (key === 'g') {
        e.preventDefault();
        document.getElementById('cat-nav-grid')?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('cat-nav-grid')?.focus();
      } else if (key === 't') {
        e.preventDefault();
        const rem = session.deadline_at ? Math.max(0, session.deadline_at - Date.now()) : 0;
        const msg = `Sisa waktu ujian saat ini: ${formatDuration(rem)}`;
        const ann = document.getElementById('timer-live-region');
        if (ann) ann.textContent = msg;
      } else if (key === '?') {
        e.preventDefault();
        setShowShortcutHelp((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [session, isReadOnly, isConfirmOpen]);

  if (loading) {
    return (
      <div className="p-8 text-center text-muted animate-pulse">
        Memuat lembar ujian simulasi CAT...
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="card p-6 max-w-lg mx-auto text-center space-y-4">
        <h2 className="text-xl font-bold text-danger">Terjadi Kesalahan</h2>
        <p className="text-sm text-muted">{error || 'Sesi tidak valid.'}</p>
        <Button variant="outline" onClick={() => (window.location.hash = '#/simulasi')}>
          Kembali ke Lobi Simulasi
        </Button>
      </div>
    );
  }

  const currentItem: SessionItem = session.items[session.current_index];
  const qLoaded = questionsMap[currentItem.question_id];
  const currentQuestion = qLoaded || {
    question_id: currentItem.question_id,
    subtest: currentItem.subtest || 'twk',
    topic_id: currentItem.topic_id,
    difficulty: 'sedang' as const,
    stem_html: `<p>Soal nomor ${session.current_index + 1} sedang disiapkan.</p>`,
    options: currentItem.option_order.map((optId) => ({
      option_id: optId,
      text_html: `Pilihan ${optId.toUpperCase()}`,
    })),
    scoring_model: currentItem.subtest === 'tkp' ? 'tkp_bobot' : 'benar_salah',
    origin: 'original' as const,
    revision: 1,
    key_revision: 1,
    confidence: 'verified' as const,
    options_order: 'shuffle' as const,
    usage: 'bank' as const,
    scope: 'skd' as const,
    subtopic: '',
    answer_key: 'a' as const,
    explanation: { summary: '', per_option: {} },
  };

  const remainingMs = session.deadline_at
    ? calculateRemainingMs(
        session.deadline_at,
        session.exam_profile_snapshot?.duration_minutes ?? 100,
        { now: () => nowTime }
      )
    : 0;

  // Ringkasan untuk Dialog Konfirmasi
  let answeredCount = 0;
  let doubtCount = 0;
  let blankCount = 0;
  const doubtOrBlankIndices: { index: number; status: 'ragu' | 'kosong' }[] = [];

  session.items.forEach((it, idx) => {
    if (it.doubt) {
      doubtCount++;
      doubtOrBlankIndices.push({ index: idx, status: 'ragu' });
    } else if (it.selected_option_id !== null) {
      answeredCount++;
    } else {
      blankCount++;
      doubtOrBlankIndices.push({ index: idx, status: 'kosong' });
    }
  });

  return (
    <div className="exam-screen space-y-4 max-w-7xl mx-auto pb-12">
      {/* Banner Tab Kedua Hanya-Baca (SC-12, E2E-08) */}
      {isReadOnly && (
        <div
          className="p-3 bg-warning-bg border-warning border rounded-lg text-xs font-semibold text-warning-text flex items-center gap-2"
          role="alert"
        >
          <span aria-hidden="true">⚠️</span>
          <span>
            Sesi sedang terbuka di tab lain. Tab ini beroperasi dalam mode{' '}
            <strong>hanya-baca</strong> (pilihan jawaban dinonaktifkan).
          </span>
        </div>
      )}

      {/* Header Ujian: Info Subtes, Timer, dan Status Simpan */}
      <header className="card p-4 flex flex-wrap items-center justify-between gap-3 sticky top-2 z-30 shadow-md">
        <div className="flex items-center gap-3">
          <span className="font-bold text-sm text-text">
            Simulasi CAT ({session.mode.toUpperCase()})
          </span>
          <span className="text-xs text-muted hidden sm:inline">•</span>
          <span className="text-xs text-muted capitalize">
            Kategori: <strong>{session.formation_category}</strong>
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Status Simpan (SC-09, E2E-32) */}
          <div className="text-xs flex items-center gap-1.5 font-medium">
            {saveStatus === 'tersimpan' && (
              <span className="text-success flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-success inline-block" />
                <span className="hidden sm:inline">Tersimpan</span>
              </span>
            )}
            {saveStatus === 'menyimpan' && (
              <span className="text-warning flex items-center gap-1 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-warning inline-block" />
                <span className="hidden sm:inline">Menyimpan...</span>
              </span>
            )}
            {saveStatus === 'gagal' && (
              <span className="text-danger flex items-center gap-1 font-bold">
                <span className="w-2 h-2 rounded-full bg-danger inline-block" />
                <span>Gagal menyimpan — mencoba lagi</span>
              </span>
            )}
          </div>

          {/* Timer Display Berbasis Jam Dinding (SPEC-CAT §5) */}
          <TimerDisplay remainingMs={remainingMs} timePolicy={session.time_policy} />

          {/* Tombol Bantuan Pintasan */}
          <button
            type="button"
            onClick={() => setShowShortcutHelp(true)}
            className="p-1.5 text-xs rounded border border-border text-muted hover:text-text"
            title="Bantuan Pintasan Keyboard (?)"
            aria-label="Bantuan Pintasan Keyboard"
          >
            ⌨️ ?
          </button>
        </div>
      </header>

      {/* Wilayah Live Region Pembaca Layar untuk Pintasan 't' */}
      <div id="timer-live-region" className="sr-only" aria-live="polite" />

      {/* Konten Utama: Panel Soal & NavGrid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Kolom Soal (3 Kolom pada Layar Besar) */}
        <main className="lg:col-span-3 space-y-4">
          <QuestionCard
            question={currentQuestion as unknown as QuestionCardItem}
            selectedOptionId={currentItem.selected_option_id}
            doubt={currentItem.doubt}
            mode="exam"
            allowClearAnswer={false}
            index={session.current_index}
            total={session.items.length}
            onSelectOption={handleSelectOption}
            onToggleDoubt={handleToggleDoubt}
          />

          {/* Tombol Navigasi Bawah */}
          <div className="card p-4 flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="outline"
              onClick={() => handleNavigate(session.current_index - 1)}
              disabled={session.current_index === 0}
              id="btn-prev-question"
            >
              &larr; Soal Sebelumnya
            </Button>

            <div className="flex items-center gap-3">
              {session.current_index < session.items.length - 1 ? (
                <Button
                  variant="primary"
                  onClick={() => handleNavigate(session.current_index + 1)}
                  id="btn-next-question"
                >
                  Soal Berikutnya &rarr;
                </Button>
              ) : (
                <Button
                  buttonRef={finishBtnRef}
                  variant="danger"
                  onClick={() => setIsConfirmOpen(true)}
                  id="btn-finish-exam-last"
                >
                  Tinjau &amp; Selesai
                </Button>
              )}

              {session.current_index < session.items.length - 1 && (
                <Button
                  buttonRef={finishBtnRef}
                  variant="secondary"
                  onClick={() => setIsConfirmOpen(true)}
                  id="btn-finish-exam-early"
                >
                  Selesaikan Ujian
                </Button>
              )}
            </div>
          </div>
        </main>

        {/* Kolom Panel Navigasi Nomor Soal (1 Kolom) */}
        <aside className="lg:col-span-1">
          <NavGrid
            items={session.items}
            currentIndex={session.current_index}
            onNavigate={handleNavigate}
          />
        </aside>
      </div>

      {/* Dialog Konfirmasi Selesaikan Ujian (CT-05, SPEC-CAT §8.4) */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        answeredCount={answeredCount}
        doubtCount={doubtCount}
        blankCount={blankCount}
        totalCount={session.items.length}
        remainingMs={remainingMs}
        isExamSubmit={true}
        doubtOrBlankIndices={doubtOrBlankIndices}
        triggerRef={finishBtnRef}
        onCancel={() => setIsConfirmOpen(false)}
        onJumpToQuestion={(idx) => {
          setIsConfirmOpen(false);
          handleNavigate(idx);
        }}
        onConfirm={async () => {
          setIsConfirmOpen(false);
          await handleFinalize(session, 'manual', questionsMap);
        }}
      />

      {/* Modal Bantuan Pintasan Keyboard (SPEC-CAT §8.5) */}
      {showShortcutHelp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Pintasan Keyboard Ujian"
        >
          <div className="bg-surface border rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h2 className="font-bold text-base text-text">Pintasan Keyboard CAT</h2>
              <button
                type="button"
                onClick={() => setShowShortcutHelp(false)}
                className="text-muted hover:text-text"
              >
                &times;
              </button>
            </div>
            <div className="text-xs space-y-2">
              <div className="flex justify-between py-1 border-b">
                <span>Pilih Opsi A..E</span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-2 border font-mono">
                  1..5 / a..e
                </kbd>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span>Soal Berikutnya</span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-2 border font-mono">
                  &rarr; / n
                </kbd>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span>Soal Sebelumnya</span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-2 border font-mono">
                  &larr; / p
                </kbd>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span>Tandai / Lepas Ragu</span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-2 border font-mono">r</kbd>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span>Fokus Panel Navigasi</span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-2 border font-mono">g</kbd>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span>Dengarkan Sisa Waktu</span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-2 border font-mono">t</kbd>
              </div>
            </div>
            <div className="pt-2 text-right">
              <Button variant="outline" onClick={() => setShowShortcutHelp(false)}>
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
