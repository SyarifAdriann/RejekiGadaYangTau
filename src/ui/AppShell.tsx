import { JSX, ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { useLocation } from 'wouter-preact';
import { SkipLink } from './SkipLink';
import { PwaUpdatePrompt } from './PwaUpdatePrompt';
import { getSettings, saveSettings, DEFAULT_SETTINGS } from '../data/repositories';

export interface AppShellProps {
  children: ComponentChildren;
  activeProfileTitle?: string;
  isOfflineReady?: boolean;
}

export function AppShell({
  children,
  activeProfileTitle = 'SKD TA 2024',
  isOfflineReady = true,
}: AppShellProps): JSX.Element {
  const [location] = useLocation();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Muat pengaturan tema dari IndexedDB
    getSettings()
      .then((settings) => {
        if (settings?.theme) {
          const activeTheme =
            settings.theme === 'system'
              ? window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light'
              : settings.theme;
          setTheme(activeTheme);
          document.documentElement.setAttribute('data-theme', activeTheme);
        }
      })
      .catch((e) => {
        console.warn('Gagal memuat tema:', e);
      });
  }, []);

  const toggleTheme = async () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      const current = (await getSettings()) ?? DEFAULT_SETTINGS;
      await saveSettings({ ...current, theme: nextTheme });
    } catch (e) {
      console.warn('Gagal menyimpan tema:', e);
    }
  };

  // UX-09: Fokus ke h1 dan perbarui judul dokumen pada pergantian rute
  useEffect(() => {
    let title = 'Belajar CPNS Mandiri (Jalur IT)';
    if (location.startsWith('/belajar')) title = 'Kurikulum & Materi — Belajar CPNS IT';
    else if (location.startsWith('/latihan')) title = 'Latihan Soal — Belajar CPNS IT';
    else if (location.startsWith('/simulasi')) title = 'Simulasi CAT SKD — Belajar CPNS IT';
    else if (location.startsWith('/skb')) title = 'Modul SKB IT — Belajar CPNS IT';
    else if (location.startsWith('/labs')) title = 'Lab Praktik IT & Kasus — Belajar CPNS IT';
    else if (location.startsWith('/formasi')) title = 'Pembanding Formasi — Belajar CPNS IT';
    else if (location.startsWith('/pencarian')) title = 'Pencarian & Tersimpan — Belajar CPNS IT';
    else if (location.startsWith('/glosarium')) title = 'Glosarium & FAQ — Belajar CPNS IT';
    else if (location.startsWith('/analitik')) title = 'Dasbor Analitik — Belajar CPNS IT';
    else if (location.startsWith('/flashcard')) title = 'Ulangan SRS — Belajar CPNS IT';
    else if (location.startsWith('/rencana')) title = 'Rencana Belajar — Belajar CPNS IT';
    else if (location.startsWith('/bank-kesalahan')) title = 'Bank Kesalahan — Belajar CPNS IT';
    else if (location.startsWith('/hitung')) title = 'Kalkulator Seleksi — Belajar CPNS IT';
    else if (location.startsWith('/profil')) title = 'Profil Ujian & Regulasi — Belajar CPNS IT';
    else if (location.startsWith('/belum-pasti')) title = 'Hal yang Belum Pasti — Belajar CPNS IT';
    else if (location.startsWith('/laporan')) title = 'Laporan Soal — Belajar CPNS IT';
    else if (location.startsWith('/cadangan')) title = 'Cadangan & Pemulihan — Belajar CPNS IT';
    else if (location.startsWith('/pengaturan')) title = 'Pengaturan — Belajar CPNS IT';
    else if (location.startsWith('/tentang')) title = 'Tentang — Belajar CPNS IT';
    else if (location.startsWith('/panduan'))
      title = 'Panduan Seleksi & Administrasi — Belajar CPNS IT';
    else if (location.startsWith('/mulai')) title = 'Onboarding — Belajar CPNS IT';
    document.title = title;

    const h1 = document.querySelector('h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      h1.focus();
    }
  }, [location]);

  const navLinks = [
    { href: '/', label: 'Beranda', icon: '🏠' },
    { href: '/belajar', label: 'Belajar', icon: '📖' },
    { href: '/latihan', label: 'Latihan', icon: '✏️' },
    { href: '/simulasi', label: 'SKD', icon: '⏱️' },
    { href: '/skb', label: 'SKB IT', icon: '💻' },
    { href: '/formasi', label: 'Formasi', icon: '🏢' },
    { href: '/analitik', label: 'Analitik', icon: '📊' },
    { href: '/rencana', label: 'Rencana', icon: '📅' },
    { href: '/pencarian', label: 'Cari', icon: '🔍' },
    { href: '/hitung', label: 'Kalkulator', icon: '🧮' },
    { href: '/panduan', label: 'Panduan', icon: '📋' },
  ];

  return (
    <div className="app-layout">
      <SkipLink />

      <header className="app-header" role="banner">
        <div className="header-container">
          <div className="header-left">
            <a href="#/" className="brand-logo" aria-label="Belajar CPNS IT, Beranda">
              <span className="brand-icon">🇮🇩</span>
              <span className="brand-text font-bold">Belajar CPNS IT</span>
            </a>
            <span className="badge-profile" title="Profil Ujian Aktif">
              {activeProfileTitle}
            </span>
          </div>

          <div className="header-right">
            {isOfflineReady && (
              <span className="badge-offline" title="Konten tersedia offline">
                <span className="dot-green" aria-hidden="true" />
                <span className="offline-text">Siap Offline</span>
              </span>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Ubah ke tema ${theme === 'light' ? 'gelap' : 'terang'}`}
              className="btn-icon theme-toggle"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </header>

      <div className="app-body">
        {/* Desktop Sidebar Navigation */}
        <nav className="desktop-sidebar" aria-label="Navigasi Utama Desktop">
          <ul className="sidebar-menu">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/' ? location === '/' : location.startsWith(link.href);
              return (
                <li key={link.href}>
                  <a
                    href={`#${link.href}`}
                    className={`sidebar-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="nav-icon" aria-hidden="true">
                      {link.icon}
                    </span>
                    <span className="nav-label">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="pt-4 mt-4 border-t border-border px-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted block mb-2">
              Pengaturan & Data
            </span>
            <ul className="sidebar-menu space-y-1">
              {[
                { href: '/glosarium', label: 'Glosarium & FAQ', icon: '📖' },
                { href: '/pengaturan', label: 'Pengaturan', icon: '⚙️' },
                { href: '/cadangan', label: 'Cadangan', icon: '💾' },
                { href: '/tentang', label: 'Tentang', icon: 'ℹ️' },
              ].map((item) => {
                const isActive = location.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <a
                      href={`#${item.href}`}
                      className={`sidebar-link text-xs py-1.5 ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span className="nav-icon text-sm" aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className="nav-label">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Main Content Area */}
        <main id="main-content" className="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>

      {/* PWA Update Banner */}
      <PwaUpdatePrompt />

      {/* Mobile Bottom Navigation Bar */}
      <nav className="bottom-nav" aria-label="Navigasi Bawah Seluler">
        <div className="bottom-nav-container">
          {navLinks.map((link) => {
            const isActive = link.href === '/' ? location === '/' : location.startsWith(link.href);
            return (
              <a
                key={link.href}
                href={`#${link.href}`}
                className={`bottom-nav-item ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="bottom-nav-icon" aria-hidden="true">
                  {link.icon}
                </span>
                <span className="bottom-nav-label">{link.label}</span>
              </a>
            );
          })}
          <a
            href="#/pengaturan"
            className={`bottom-nav-item ${location.startsWith('/pengaturan') ? 'is-active' : ''}`}
            aria-current={location.startsWith('/pengaturan') ? 'page' : undefined}
          >
            <span className="bottom-nav-icon" aria-hidden="true">
              ⚙️
            </span>
            <span className="bottom-nav-label">Opsi</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
