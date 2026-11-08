import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/preact';
import { ErrorBoundary } from '../../../src/ui/ErrorBoundary';
import { BackupScreen } from '../../../src/features/backup/BackupScreen';
import { SettingsScreen } from '../../../src/features/settings/SettingsScreen';
import { AboutScreen } from '../../../src/features/info/AboutScreen';
import { PwaUpdatePrompt } from '../../../src/ui/PwaUpdatePrompt';
import { saveSettings, DEFAULT_SETTINGS, setMeta } from '../../../src/data/repositories';

describe('F5 Unit Tests: UI Komponen Offline, Cadangan, Pengaturan & Tentang', () => {
  beforeEach(async () => {
    await saveSettings(DEFAULT_SETTINGS);
    await setMeta('last_export_at', Date.now());
  });

  describe('ErrorBoundary', () => {
    const ProblemChild = () => {
      throw new Error('Simulasi galat komponen UI');
    };

    it('merender children dengan normal jika tidak ada galat', () => {
      render(
        <ErrorBoundary>
          <div data-testid="child-content">Konten Aman</div>
        </ErrorBoundary>
      );
      expect(screen.getByTestId('child-content')).toBeDefined();
    });

    it('menangkap galat dan menampilkan layar pemulihan ramah pengguna dengan tombol ekspor darurat', () => {
      render(
        <ErrorBoundary>
          <ProblemChild />
        </ErrorBoundary>
      );
      expect(screen.getByText('Terjadi Kendala Teknis')).toBeDefined();
      expect(screen.getByText(/Simulasi galat komponen UI/)).toBeDefined();
      expect(screen.getByRole('button', { name: /Muat Ulang Halaman/i })).toBeDefined();
      expect(screen.getByRole('button', { name: /Ekspor Cadangan Darurat/i })).toBeDefined();
    });
  });

  describe('BackupScreen', () => {
    it('merender judul, status penyimpanan, dan tombol ekspor cadangan', async () => {
      render(<BackupScreen />);
      expect(await screen.findByText('Cadangan & Pemulihan Data')).toBeDefined();
      expect(screen.getByText(/Status Penyimpanan Lokal/i)).toBeDefined();
      expect(screen.getByRole('button', { name: /Unduh Berkas Cadangan/i })).toBeDefined();
    });

    it('menampilkan opsi impor dan pilihan metode gabung atau ganti semua', async () => {
      render(<BackupScreen />);
      expect(await screen.findByText(/Pilih Berkas Cadangan JSON/i)).toBeDefined();
    });
  });

  describe('SettingsScreen', () => {
    it('merender pilihan tema antarmuka dan skala font', async () => {
      render(<SettingsScreen />);
      expect(await screen.findByText('Pengaturan Aplikasi')).toBeDefined();
      expect(screen.getByText(/Tema Warna Antarmuka/i)).toBeDefined();
      expect(screen.getByText(/Ukuran Huruf Teks/i)).toBeDefined();
      expect(screen.getByText(/Kurangi Gerakan & Animasi/i)).toBeDefined();
    });

    it('dapat mengubah pilihan tema ke gelap (dark)', async () => {
      render(<SettingsScreen />);
      const darkRadio = (await screen.findByLabelText(/Gelap \(Dark\)/i)) as HTMLInputElement;
      fireEvent.click(darkRadio);
      expect(darkRadio.checked).toBe(true);
    });
  });

  describe('AboutScreen', () => {
    it('merender informasi versi aplikasi v1.0.0-r1-app dan jaminan privasi NFR-02', async () => {
      render(<AboutScreen />);
      expect(await screen.findByText(/Tentang Belajar CPNS Mandiri/i)).toBeDefined();
      expect(screen.getByText('v1.0.0-r1-app')).toBeDefined();
      expect(screen.getByText(/Jaminan Privasi & Tanpa Telemetri/i)).toBeDefined();
      expect(screen.getByRole('button', { name: /Pulihkan Cache/i })).toBeDefined();
    });
  });

  describe('PwaUpdatePrompt', () => {
    it('tidak menampilkan banner jika tidak ada pembaruan', () => {
      const { container } = render(<PwaUpdatePrompt />);
      expect(container.innerHTML).toBe('');
    });
  });
});

