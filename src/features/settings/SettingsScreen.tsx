import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getSettings, saveSettings, DEFAULT_SETTINGS } from '../../data/repositories';
import type { Settings } from '../../schema/user-data';

export function SettingsScreen(): JSX.Element {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const current = await getSettings();
        if (current) {
          setSettings(current);
          applyVisualPreferences(current);
        }
      } catch (err) {
        console.warn('Gagal memuat pengaturan:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const applyVisualPreferences = (s: Settings) => {
    // 1. Terapkan Tema
    const activeTheme =
      s.theme === 'system'
        ? typeof window !== 'undefined' &&
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : s.theme;
    document.documentElement.setAttribute('data-theme', activeTheme);

    // 2. Terapkan Skala Font
    const scale =
      s.font_scale === 'sangat_besar'
        ? '1.3'
        : s.font_scale === 'besar'
          ? '1.15'
          : s.font_scale === 'kecil'
            ? '0.9'
            : '1.0';
    document.documentElement.style.setProperty('--font-scale', scale);

    // 3. Terapkan Reduce Motion
    if (s.reduce_motion === 'on') {
      document.documentElement.setAttribute('data-reduce-motion', 'true');
    } else {
      document.documentElement.removeAttribute('data-reduce-motion');
    }
  };

  const handleUpdate = async (patch: Partial<Settings>) => {
    const updated: Settings = {
      ...settings,
      ...patch,
    };
    setSettings(updated);
    applyVisualPreferences(updated);

    try {
      await saveSettings(updated);
      setSaveSuccessMsg('Pengaturan berhasil disimpan.');
      setTimeout(() => setSaveSuccessMsg(null), 3000);
    } catch (err) {
      alert('Gagal menyimpan pengaturan: ' + ((err as Error).message || String(err)));
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-muted animate-pulse">Memuat pengaturan aplikasi...</div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-text">Pengaturan Aplikasi</h1>
        <p className="text-sm text-muted">
          Sesuaikan preferensi tampilan, aksesibilitas, dan perilaku simulasi latihan sesuai
          kenyamanan belajarmu.
        </p>
      </div>

      {saveSuccessMsg && (
        <div
          className="p-3 bg-success-bg border border-success/30 text-success text-xs font-semibold rounded-lg animate-fade-in"
          id="settings-save-success"
        >
          ✓ {saveSuccessMsg}
        </div>
      )}

      {/* Tampilan & Aksesibilitas (F23-AC1, F23-AC2) */}
      <div className="card p-6 space-y-6">
        <h2 className="font-bold text-lg text-text border-b pb-2">🎨 Tampilan & Aksesibilitas</h2>

        {/* Pilihan Tema */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-text">
            Tema Warna Antarmuka (F23-AC1):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'light', label: '☀️ Terang (Light)', desc: 'Kontras tajam di ruangan terang' },
              { id: 'dark', label: '🌙 Gelap (Dark)', desc: 'Nyaman untuk belajar di malam hari' },
              { id: 'system', label: '⚙️ Ikuti Sistem', desc: 'Menyesuaikan mode perangkat kamu' },
            ].map((th) => (
              <label
                key={th.id}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  settings.theme === th.id
                    ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                    : 'border-border bg-surface-2 hover:bg-surface'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="theme"
                    value={th.id}
                    checked={settings.theme === th.id}
                    onChange={() => handleUpdate({ theme: th.id as Settings['theme'] })}
                    id={`theme-radio-${th.id}`}
                  />
                  <span className="font-bold text-xs text-text">{th.label}</span>
                </div>
                <p className="text-[11px] text-muted mt-1 ml-5">{th.desc}</p>
              </label>
            ))}
          </div>
        </div>

        {/* Skala Ukuran Font (F23-AC2) */}
        <div className="space-y-2 pt-2 border-t border-border">
          <label className="block text-xs font-bold text-text">Ukuran Huruf Teks (F23-AC2):</label>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {[
              { id: 'kecil', label: 'Kecil (90%)' },
              { id: 'normal', label: 'Normal (100%)' },
              { id: 'besar', label: 'Besar (115%)' },
              { id: 'sangat_besar', label: 'Sangat Besar (130%)' },
            ].map((f) => (
              <label
                key={f.id}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  settings.font_scale === f.id
                    ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                    : 'border-border bg-surface-2 hover:bg-surface'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="font_scale"
                    value={f.id}
                    checked={settings.font_scale === f.id}
                    onChange={() => handleUpdate({ font_scale: f.id as Settings['font_scale'] })}
                    id={`font-radio-${f.id}`}
                  />
                  <span className="font-bold text-xs text-text">{f.label}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Kurangi Animasi */}
        <div className="pt-2 border-t border-border">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.reduce_motion === 'on'}
              onChange={(e) =>
                handleUpdate({ reduce_motion: e.currentTarget.checked ? 'on' : 'off' })
              }
              className="mt-1"
              id="checkbox-reduce-motion"
            />
            <div>
              <strong className="text-xs text-text">
                Kurangi Gerakan & Animasi (Reduce Motion)
              </strong>
              <p className="text-xs text-muted">
                Meminimalkan efek transisi dan animasi layar untuk mencegah pusing atau gangguan
                gerak.
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* Perilaku Simulasi & Latihan */}
      <div className="card p-6 space-y-6">
        <h2 className="font-bold text-lg text-text border-b pb-2">
          ⏱️ Perilaku Simulasi & Latihan
        </h2>

        {/* Timer di Mode Latihan */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.show_timer_in_practice}
              onChange={(e) => handleUpdate({ show_timer_in_practice: e.currentTarget.checked })}
              className="mt-1"
              id="checkbox-practice-timer"
            />
            <div>
              <strong className="text-xs text-text">
                Tampilkan Penghitung Waktu di Latihan Mandiri
              </strong>
              <p className="text-xs text-muted">
                Membantu mengukur kecepatan menjawab soal saat berlatih santai tanpa batasan waktu
                kaku.
              </p>
            </div>
          </label>
        </div>

        {/* Umpan Balik Instan Default */}
        <div className="pt-2 border-t border-border">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.instant_feedback_default}
              onChange={(e) => handleUpdate({ instant_feedback_default: e.currentTarget.checked })}
              className="mt-1"
              id="checkbox-instant-feedback"
            />
            <div>
              <strong className="text-xs text-text">
                Tampilkan Pembahasan Langsung (Mode Latihan)
              </strong>
              <p className="text-xs text-muted">
                Kunci dan pembahasan langsung tampil setelah memilih opsi jawaban pada latihan
                mandiri.
              </p>
            </div>
          </label>
        </div>

        {/* Kecualikan Soal Dilaporkan */}
        <div className="pt-2 border-t border-border">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.exclude_reported_questions}
              onChange={(e) =>
                handleUpdate({ exclude_reported_questions: e.currentTarget.checked })
              }
              className="mt-1"
              id="checkbox-exclude-reported-settings"
            />
            <div>
              <strong className="text-xs text-text">
                Kecualikan Soal yang Pernah Kamu Laporkan
              </strong>
              <p className="text-xs text-muted">
                Soal yang kamu tandai keliru atau bermasalah tidak akan muncul kembali di paket
                simulasi CAT baru.
              </p>
            </div>
          </label>
        </div>

        {/* Sembunyikan Penaksir Kelulusan */}
        <div className="pt-2 border-t border-border">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.hide_estimator}
              onChange={(e) => handleUpdate({ hide_estimator: e.currentTarget.checked })}
              className="mt-1"
              id="checkbox-hide-estimator"
            />
            <div>
              <strong className="text-xs text-text">Sembunyikan Widget Penaksir Kelulusan</strong>
              <p className="text-xs text-muted">
                Jika kamu merasa cemas atau tertekan melihat estimasi statistik kelulusan pada
                dashboard analitik.
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* Petunjuk Pemasangan PWA (F24) */}
      <div className="card p-6 space-y-3">
        <h2 className="font-bold text-base text-text flex items-center gap-2">
          <span>📲 Pasang Aplikasi di Ponsel (PWA)</span>
        </h2>
        <p className="text-xs text-muted leading-relaxed">
          Kamu bisa memasang aplikasi ini seperti aplikasi native tanpa perlu mengunduh dari Play
          Store atau App Store:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
          <div className="p-3 rounded-lg bg-surface-2 border border-border space-y-1">
            <span className="font-bold text-text">Android (Google Chrome / Edge):</span>
            <p className="text-muted">
              Ketuk ikon titik tiga (<strong>⋮</strong>) di kanan atas browser &rarr; pilih{' '}
              <strong>Tambahkan ke Layar Utama</strong> atau <strong>Instal Aplikasi</strong>.
            </p>
          </div>
          <div className="p-3 rounded-lg bg-surface-2 border border-border space-y-1">
            <span className="font-bold text-text">iPhone / iPad (Safari):</span>
            <p className="text-muted">
              Ketuk tombol Bagikan (ikon kotak panah ke atas) &rarr; gulir ke bawah &rarr; pilih{' '}
              <strong>Tambahkan ke Layar Utama</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Navigasi Tambahan */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t">
        <a
          href="#/cadangan"
          className="text-xs text-primary hover:underline font-semibold"
          id="link-to-backup"
        >
          &rarr; Kelola Cadangan & Ekspor Data
        </a>
        <a
          href="#/tentang"
          className="text-xs text-primary hover:underline font-semibold"
          id="link-to-about"
        >
          &rarr; Tentang Aplikasi & Pulihkan Cache
        </a>
      </div>
    </div>
  );
}
