import { test, expect } from '@playwright/test';

test.describe('F0 Fondasi: Smoke Test Aplikasi', () => {
  test('Aplikasi berhasil dimuat di subpath dan menampilkan judul utama', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('./');
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('Belajar CPNS Mandiri (Jalur IT)');

    // Pastikan tidak ada galat konsol atau pelanggaran CSP
    expect(consoleErrors).toEqual([]);
  });
});

