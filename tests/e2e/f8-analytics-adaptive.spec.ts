import { test, expect } from '@playwright/test';

test.describe('F8 E2E: Dasbor Analitik, Penaksir Kesiapan, Rencana Belajar, Ulangan SRS & Bank Kesalahan', () => {
  test('E2E-18: Dasbor Analitik, Progres Kurikulum, Penaksir Kesiapan & Label Kejujuran (F-09, F-10, F-11)', async ({
    page,
  }) => {
    // 1. Masuk ke Dasbor Analitik
    await page.goto('./#/analitik');
    await expect(page.locator('h1')).toContainText('Dasbor Analitik & Kemajuan');

    // 2. Kartu Kurikulum (F09-AC1)
    await expect(page.locator('text=PROGRES KURIKULUM')).toBeVisible();
    await expect(page.locator('text=Dikuasai murni:')).toBeVisible();
    await expect(page.locator('text=Dikuasai + dilewati:')).toBeVisible();

    // 3. Kartu Riwayat Simulasi (F09-AC2)
    await expect(page.locator('text=SIMULASI CPNS SELESAI')).toBeVisible();

    // 4. Kartu Pelatih Waktu Singkat (F-11)
    await expect(page.locator('text=RATA-RATA WAKTU SOAL')).toBeVisible();

    // 5. Penaksir Kesiapan (F-10) & Label Kejujuran (MQ-09, F10-AC3)
    await expect(page.locator('text=Penaksir Kesiapan Lulus Ambang')).toBeVisible();
    const honestyLabel = page.locator('#honesty-label-estimator');
    await expect(honestyLabel).toBeVisible();
    await expect(honestyLabel).toContainText('Pernyataan Batasan & Kejujuran');
    await expect(honestyLabel).toContainText('Bukan jaminan');

    // 6. 5 Topik Terlemah & Tren Skor (F09-AC3, F09-AC4)
    await expect(page.locator('text=5 Topik Terlemah Prioritas Belajar')).toBeVisible();
    await expect(page.locator('text=Tren Skor Simulasi')).toBeVisible();
  });

  test('E2E-19: Rencana Belajar Adaptif, Streak, Centang Tugas, & Susun Ulang (F-13, F-14)', async ({
    page,
  }) => {
    // 1. Masuk ke Rencana Belajar
    await page.goto('./#/rencana');
    await expect(page.locator('h1')).toContainText('Rencana Belajar Adaptif');

    // 2. Penghitung Streak
    await expect(page.locator('text=Streak:')).toBeVisible();

    // 3. Tombol Susun Ulang (F13-AC5)
    const rescheduleBtn = page.locator('#btn-reschedule');
    await expect(rescheduleBtn).toBeVisible();
    await rescheduleBtn.click();

    // 4. Hari dan Tugas
    await expect(page.locator('text=Hari 1')).toBeVisible();
    const firstCheckbox = page.locator('input[type="checkbox"]').first();
    if (await firstCheckbox.isVisible()) {
      await firstCheckbox.check();
      await expect(firstCheckbox).toBeChecked();
    }

    // 5. Ganti ke template instan 7 hari
    const templateBtn = page.locator('text=7 Hari').first();
    await expect(templateBtn).toBeVisible();
    await templateBtn.click();
    await expect(page.locator('text=Hari 7')).toBeVisible();
  });

  test('E2E-20: Ulangan Harian SRS & Bank Kesalahan (F-12, F-15)', async ({ page }) => {
    // 1. Masuk ke Layar Flashcard / Ulangan SRS
    await page.goto('./#/flashcard');
    await expect(page.locator('h1')).toContainText('Ulangan Harian (Spaced Repetition)');

    // Jika antrean kosong, tampilan selesai ditampilkan
    const finishOrCard = page
      .locator('text=Selesai untuk Hari Ini!')
      .or(page.locator('#btn-grade-0'));
    await expect(finishOrCard.first()).toBeVisible();

    // 2. Masuk ke Layar Bank Kesalahan
    await page.goto('./#/bank-kesalahan');
    await expect(page.locator('h1')).toContainText('Bank Kesalahan');

    // Filter tab Bank Kesalahan
    await expect(page.locator('button:has-text("Aktif")')).toBeVisible();
    await expect(page.locator('button:has-text("Dikuasai")')).toBeVisible();
    await page.click('button:has-text("Semua")');
    await expect(page.locator('button:has-text("Semua")')).toBeVisible();
  });
});
