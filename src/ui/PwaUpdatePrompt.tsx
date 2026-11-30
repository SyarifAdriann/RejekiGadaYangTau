import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { Button } from './Button';
import { getAllSessions } from '../data/repositories';

export function PwaUpdatePrompt(): JSX.Element | null {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [updateFunction, setUpdateFunction] = useState<(() => Promise<void>) | null>(null);
  const [isExamActive, setIsExamActive] = useState(false);

  useEffect(() => {
    // Periksa apakah sedang dalam sesi ujian aktif
    async function checkExam() {
      try {
        const sessions = await getAllSessions();
        const active = sessions.some(
          (s) =>
            s.status === 'berjalan' && ['ujian_penuh', 'mini_test', 'diagnostik'].includes(s.mode)
        );
        setIsExamActive(active);
      } catch {
        setIsExamActive(false);
      }
    }
    checkExam();

    // Daftarkan listener Service Worker dari virtual:pwa-register bila tersedia di browser
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      import('virtual:pwa-register')
        .then(({ registerSW }) => {
          const updateSW = registerSW({
            onNeedRefresh() {
              setNeedRefresh(true);
            },
            onOfflineReady() {
              console.log('[PWA] Aplikasi siap dipakai offline.');
            },
          });
          setUpdateFunction(() => updateSW);
        })
        .catch(() => {
          // Lingkungan dev atau browser tanpa modul PWA virtual
        });
    }
  }, []);

  // ARCH §10.5: Tunda pembaruan saat sesi ujian sedang berjalan
  if (!needRefresh || isExamActive) {
    return null;
  }

  const handleUpdate = async () => {
    if (updateFunction) {
      await updateFunction();
    } else {
      window.location.reload();
    }
  };

  return (
    <div
      role="region"
      aria-label="Pemberitahuan Pembaruan Aplikasi"
      className="fixed bottom-16 sm:bottom-6 right-4 sm:right-6 max-w-sm w-full bg-surface border border-primary/40 shadow-2xl rounded-2xl p-4 z-50 animate-bounce-in space-y-3"
      id="pwa-update-prompt"
    >
      <div className="flex items-start gap-3">
        <span className="text-xl" aria-hidden="true">
          🚀
        </span>
        <div className="space-y-0.5">
          <h2 className="font-bold text-xs text-text">Pembaruan Aplikasi Tersedia</h2>
          <p className="text-[11px] text-muted leading-relaxed">
            Versi terbaru Belajar CPNS IT siap dipasang. Perbarui sekarang untuk fitur dan perbaikan
            terkini.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1 border-t border-border">
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setNeedRefresh(false)}
          id="btn-pwa-dismiss"
        >
          Nanti Saja
        </Button>
        <Button size="sm" variant="primary" onClick={handleUpdate} id="btn-pwa-update">
          Perbarui Sekarang &rarr;
        </Button>
      </div>
    </div>
  );
}
