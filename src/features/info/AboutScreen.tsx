import { JSX } from 'preact';
import { useState } from 'preact/hooks';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Modal';
import { getDB } from '../../data/db';

export function AboutScreen(): JSX.Element {
  const [recovering, setRecovering] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [msg, setMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleRecoverApp = async () => {
    setRecovering(true);
    setMsg(null);
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((r) => r.unregister()));
      }
      setMsg({
        text: 'Cache aplikasi berhasil dibersihkan. Memuat ulang aplikasi...',
        type: 'success',
      });
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (err) {
      setMsg({
        text: 'Gagal membersihkan cache: ' + ((err as Error).message || String(err)),
        type: 'error',
      });
      setRecovering(false);
    }
  };

  const handleResetUserData = async () => {
    setResetting(true);
    try {
      const db = await getDB();
      const stores = [
        'settings',
        'profile',
        'topic_progress',
        'sessions',
        'attempts',
        'srs_items',
        'error_bank',
        'notes',
        'bookmarks',
        'checklists',
        'plans',
        'custom_exam_profiles',
        'custom_skb_profiles',
        'formations',
        'reports',
        'info_entries',
        'verification_checks',
        'study_log',
        'weekly_reviews',
        'lab_progress',
        'logs',
        'meta',
      ] as const;

      const tx = db.transaction(stores, 'readwrite');
      for (const s of stores) {
        await tx.objectStore(s).clear();
      }
      await tx.done;

      setMsg({
        text: 'Seluruh data pengguna berhasil direset. Mengalihkan ke awal...',
        type: 'success',
      });
      setTimeout(() => {
        window.location.hash = '#/mulai';
        window.location.reload();
      }, 1200);
    } catch (err) {
      setMsg({
        text: 'Gagal mereset data: ' + ((err as Error).message || String(err)),
        type: 'error',
      });
      setResetting(false);
      setIsResetConfirmOpen(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-text">Tentang Belajar CPNS Mandiri (Jalur IT)</h1>
        <p className="text-sm text-muted">
          Platform belajar mandiri komprehensif untuk calon aparatur sipil negara formasi teknologi
          informasi.
        </p>
      </div>

      {msg && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold animate-fade-in ${
            msg.type === 'success'
              ? 'bg-success-bg border-success text-success'
              : 'bg-danger-bg border-danger text-danger'
          }`}
          id="about-status-message"
        >
          {msg.text}
        </div>
      )}

      {/* Rincian Versi Aplikasi & Konten (F24) */}
      <div className="card p-6 space-y-4">
        <h2 className="font-bold text-base text-text border-b pb-2">🏷️ Informasi Versi & Build</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-surface-2 border border-border">
            <span className="text-muted">Versi Aplikasi (Milestone)</span>
            <div className="font-bold text-sm text-text font-mono mt-0.5" id="app-version-badge">
              v1.0.0-r1-app
            </div>
            <span className="text-[10px] text-muted">Rilis Tahap 1 (SKD Siap Tes)</span>
          </div>

          <div className="p-3 rounded-lg bg-surface-2 border border-border">
            <span className="text-muted">Versi Paket Konten</span>
            <div className="font-bold text-sm text-text font-mono mt-0.5">2026.11.08+local</div>
            <span className="text-[10px] text-muted">48 Topik / 624 Soal Terverifikasi</span>
          </div>

          <div className="p-3 rounded-lg bg-surface-2 border border-border">
            <span className="text-muted">Skema Data Pengguna</span>
            <div className="font-bold text-sm text-text font-mono mt-0.5">Schema v1.0.0</div>
            <span className="text-[10px] text-muted">IndexedDB 22 Stores (Valibot)</span>
          </div>
        </div>
      </div>

      {/* Privasi & Keamanan (NFR-02) */}
      <div className="card p-6 space-y-3">
        <h2 className="font-bold text-base text-text flex items-center gap-2">
          <span>🔒 Jaminan Privasi & Tanpa Telemetri (NFR-02)</span>
        </h2>
        <div className="space-y-2 text-xs text-muted leading-relaxed">
          <p>
            • <strong>100% Client-Side:</strong> Seluruh aplikasi berjalan langsung di dalam
            peramban (browser) komputermu atau ponselmu.
          </p>
          <p>
            • <strong>Tanpa Akun & Tanpa Login:</strong> Kamu tidak perlu mendaftarkan email, nomor
            telepon, atau data pribadi apa pun.
          </p>
          <p>
            • <strong>Nol Pelacakan (Zero Analytics):</strong> Tidak ada Google Analytics, tidak ada
            tracker pihak ketiga, dan tidak ada data aktivitas belajarmu yang dikirimkan ke server
            mana pun.
          </p>
          <p>
            • <strong>Kedaulatan Data Penuh:</strong> Jawaban latihan, riwayat skor, dan catatan
            tersimpan eksklusif di perangkatmu. Kamu memegang kendali penuh melalui fitur
            ekspor/impor cadangan JSON.
          </p>
        </div>
      </div>

      {/* Pemulihan Darurat Aplikasi (Troubleshooting / Recovery - ADR-06, AR-01) */}
      <div className="card p-6 space-y-4">
        <h2 className="font-bold text-base text-text border-b pb-2 text-warning flex items-center gap-2">
          <span>🛠️ Pemulihan & Penanganan Kendala (Troubleshooting)</span>
        </h2>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-surface-2 border border-border">
            <div>
              <strong className="text-xs text-text block">
                Pulihkan Cache Aplikasi (Refresh Service Worker)
              </strong>
              <p className="text-xs text-muted">
                Jika ada materi atau tampilan yang macet, bersihkan berkas cache aplikasi. Progres
                belajarmu di IndexedDB tetap aman.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRecoverApp}
              disabled={recovering}
              loading={recovering}
              id="btn-recover-cache"
            >
              Pulihkan Cache &rarr;
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-danger-bg/20 border border-danger/30">
            <div>
              <strong className="text-xs text-danger block">Reset Seluruh Data Pengguna</strong>
              <p className="text-xs text-muted">
                Menghapus seluruh riwayat pengerjaan, skor simulasi, dan pengaturan dari perangkat
                ini. Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setIsResetConfirmOpen(true)}
              disabled={resetting}
              loading={resetting}
              id="btn-trigger-reset-data"
            >
              Hapus Semua Data
            </Button>
          </div>
        </div>
      </div>

      {/* Sumber Regulasi & Lisensi */}
      <div className="card p-6 space-y-3">
        <h2 className="font-bold text-base text-text">📜 Regulasi Acuan Resmi & Disclaimer</h2>
        <div className="space-y-2 text-xs text-muted leading-relaxed">
          <p>
            Materi dan profil ujian pada aplikasi ini disusun berdasarkan sumber terbuka resmi
            pemerintah:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>KepmenPANRB No. 321 Tahun 2024 tentang Nilai Ambang Batas SKD Pengadaan PNS</li>
            <li>PermenPANRB No. 6 Tahun 2024 tentang Pengadaan Pegawai Aparatur Sipil Negara</li>
            <li>Undang-Undang No. 20 Tahun 2023 tentang Aparatur Sipil Negara</li>
            <li>Panduan resmi SSCASN Badan Kepegawaian Negara (BKN)</li>
          </ul>
          <p className="pt-2 text-[11px] italic">
            Disclaimer: Aplikasi ini merupakan media belajar mandiri yang independen dan bukan
            merupakan platform resmi atau berafiliasi dengan Badan Kepegawaian Negara (BKN) maupun
            Kementerian PANRB.
          </p>
        </div>
      </div>

      {/* Dialog Konfirmasi Reset Data */}
      <Modal
        isOpen={isResetConfirmOpen}
        title="Hapus Seluruh Data Progres?"
        onClose={() => setIsResetConfirmOpen(false)}
      >
        <div className="space-y-4">
          <p className="text-xs text-muted leading-relaxed">
            Apakah kamu yakin ingin{' '}
            <strong>menghapus seluruh riwayat pengerjaan, skor simulasi, dan catatan</strong> dari
            browser ini? Sangat disarankan untuk mengekspor cadangan terlebih dahulu di halaman
            Cadangan.
          </p>
          <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t">
            <Button variant="outline" size="sm" onClick={() => setIsResetConfirmOpen(false)}>
              Batal
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleResetUserData}
              id="btn-confirm-reset-execute"
            >
              Ya, Hapus Semuanya
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
