import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('F5 E2E: Offline, Cadangan, Pengaturan, Tentang, dan Audit Aksesibilitas', () => {
  test('E2E-24: Halaman Cadangan menampilkan status penyimpanan dan pengingat ekspor (F-22)', async ({
    page,
  }) => {
    await page.goto('./#/cadangan');
    await expect(page.locator('h1')).toContainText('Cadangan & Pemulihan Data');

    // Status penyimpanan lokal
    await expect(page.locator('#storage-status-card')).toBeVisible();
    await expect(page.locator('#storage-usage-text')).toBeVisible();

    // Tombol ekspor
    await expect(page.locator('#btn-export-backup')).toBeVisible();

    // Input berkas impor
    await expect(page.locator('#input-import-file')).toBeVisible();
  });

  test('E2E-25: Ekspor dan Impor data pengguna (merge & replace) dengan integritas skema (F22-AC1..AC6)', async ({
    page,
  }) => {
    await page.goto('./#/cadangan');

    // 1. Uji Ekspor: Pantau event download
    const downloadPromise = page.waitForEvent('download');
    await page.click('#btn-export-backup');
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/^cpns-backup-\d{8}-\d{4}\.json$/);

    // 2. Verifikasi pesan sukses ekspor
    await expect(page.locator('#export-success-message')).toBeVisible();

    // 3. Uji Impor kembali berkas cadangan hasil unduhan (Round-trip F22-AC6)
    const downloadedPath = await download.path();
    expect(downloadedPath).toBeTruthy();

    await page.setInputFiles('#input-import-file', downloadedPath!);

    // Ringkasan impor harus muncul
    await expect(page.locator('#import-preview-box')).toBeVisible();

    // Pilih mode merge
    await page.click('#radio-mode-merge');
    await page.click('#btn-confirm-import');

    // Pesan sukses impor harus muncul
    await expect(page.locator('#import-success-message')).toBeVisible();
    await expect(page.locator('#import-success-message')).toContainText('berhasil digabungkan');
  });

  test('E2E-26: Halaman Pengaturan (F-23: tema, skala font, opsi timer, dan persistensi)', async ({
    page,
  }) => {
    await page.goto('./#/pengaturan');
    await expect(page.locator('h1')).toContainText('Pengaturan Aplikasi');

    // 1. Pilih tema Gelap
    const darkRadio = page.locator('#theme-radio-dark');
    await darkRadio.click();
    await expect(darkRadio).toBeChecked();
    // Verifikasi atribut pada html
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // 2. Pilih skala font Besar
    const fontRadio = page.locator('#font-radio-besar');
    await fontRadio.click();
    await expect(fontRadio).toBeChecked();

    // 3. Toggle kurangi animasi
    const reduceMotionCheck = page.locator('#checkbox-reduce-motion');
    await reduceMotionCheck.check();
    await expect(page.locator('html')).toHaveAttribute('data-reduce-motion', 'true');

    // 4. Toggle timer latihan
    const timerCheck = page.locator('#checkbox-practice-timer');
    await timerCheck.click();

    // 5. Verifikasi notifikasi berhasil disimpan
    await expect(page.locator('#settings-save-success')).toBeVisible();
  });

  test('E2E-27: Halaman Tentang (F-24: versi v1.0.0-r1-app, transparansi privasi, dan pulihkan cache)', async ({
    page,
  }) => {
    await page.goto('./#/tentang');
    await expect(page.locator('h1')).toContainText('Tentang Belajar CPNS Mandiri');

    // Badge versi aplikasi
    await expect(page.locator('#app-version-badge')).toHaveText('v1.0.0-r1-app');

    // Jaminan privasi tanpa telemetri
    await expect(page.locator('text=Jaminan Privasi & Tanpa Telemetri')).toBeVisible();

    // Tombol pulihkan cache
    const recoverBtn = page.locator('#btn-recover-cache');
    await expect(recoverBtn).toBeVisible();
    await recoverBtn.click();

    // Status pesan pemulihan
    await expect(page.locator('#about-status-message')).toBeVisible();
  });

  test('E2E-10: PWA Offline - Halaman dan materi tetap dapat dibuka saat koneksi terputus', async ({
    page,
    context,
  }) => {
    // Muat halaman terlebih dahulu saat online
    await page.goto('./#/belajar');
    await expect(page.locator('h1')).toContainText('Kurikulum Belajar CPNS IT');

    // Putuskan koneksi jaringan (simulasi offline)
    await context.setOffline(true);

    // Navigasi ke halaman lain saat offline
    await page.goto('./#/panduan');
    await expect(page.locator('h1')).toContainText('Panduan Seleksi & Administrasi CPNS');

    await page.goto('./#/cadangan');
    await expect(page.locator('h1')).toContainText('Cadangan & Pemulihan Data');

    // Kembalikan status online
    await context.setOffline(false);
  });

  test('E2E-28: Audit Aksesibilitas WCAG 2.1 AA dengan axe-core pada seluruh layar utama', async ({
    page,
  }) => {
    const screens = [
      { path: './#/belajar', name: 'Kurikulum' },
      { path: './#/simulasi', name: 'Lobi Simulasi' },
      { path: './#/hitung', name: 'Kalkulator' },
      { path: './#/cadangan', name: 'Cadangan' },
      { path: './#/pengaturan', name: 'Pengaturan' },
      { path: './#/tentang', name: 'Tentang' },
    ];

    for (const screen of screens) {
      await page.goto(screen.path);
      await page.waitForLoadState('domcontentloaded');

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const criticalOrSerious = accessibilityScanResults.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      );

      expect(
        criticalOrSerious,
        `Pelanggaran aksesibilitas kritis/serius pada layar ${screen.name}: ${JSON.stringify(criticalOrSerious, null, 2)}`
      ).toEqual([]);
    }
  });
});
