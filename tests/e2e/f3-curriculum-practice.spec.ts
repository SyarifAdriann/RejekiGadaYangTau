import { test, expect } from '@playwright/test';

test.describe('F3 E2E: Onboarding, Kurikulum, Kuis Penguasaan, Panduan, dan Latihan', () => {
  test('E2E-01: Alur Onboarding 5 langkah dapat dilalui dengan sukses (F-01)', async ({ page }) => {
    await page.goto('./');

    // Langkah 1: Selamat Datang
    await expect(page.locator('h1')).toContainText(
      'Selamat Datang di Belajar CPNS Mandiri (Jalur IT)'
    );
    await expect(page.locator('text=Langkah 1 dari 5')).toBeVisible();

    // Lanjut ke Langkah 2: Disclaimer
    await page.click('button:has-text("Lanjutkan")');
    await expect(page.locator('text=Langkah 2 dari 5')).toBeVisible();
    await expect(page.locator('h1')).toContainText('Pernyataan & Disclaimer Resmi');

    // Lanjut ke Langkah 3: Target Jabatan IT
    await page.click('button:has-text("Saya Memahami")');
    await expect(page.locator('text=Langkah 3 dari 5')).toBeVisible();
    await expect(page.locator('h1')).toContainText('Pilih Jabatan Target IT');

    // Lanjut ke Langkah 4: Rencana Belajar
    await page.click('button:has-text("Lanjutkan")');
    await expect(page.locator('text=Langkah 4 dari 5')).toBeVisible();
    await expect(page.locator('h1')).toContainText('Jadwal & Komitmen Belajar');

    // Lanjut ke Langkah 5: Kategori Formasi
    await page.click('button:has-text("Lanjutkan")');
    await expect(page.locator('text=Langkah 5 dari 5')).toBeVisible();
    await expect(page.locator('h1')).toContainText('Kategori Formasi & Mulai');

    // Selesaikan onboarding ke kurikulum
    await page.click('button:has-text("Langsung ke Kurikulum")');

    // Harus dialihkan ke kurikulum /belajar
    await expect(page.locator('h1')).toContainText('Kurikulum Belajar CPNS IT');
  });

  test('E2E-01 (Skip): Tombol lewati langsung membawa pengguna ke kurikulum', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('button.btn-skip-onboarding')).toBeVisible();
    await page.click('button.btn-skip-onboarding');

    await expect(page.locator('h1')).toContainText('Kurikulum Belajar CPNS IT');
  });

  test('E2E-02 & E2E-33: Kurikulum, Pembaca Topik, Komponen 1-6, 8, 9, dan Kuis Penguasaan (F-02)', async ({
    page,
  }) => {
    // Lewati onboarding langsung ke topik twk-01-pancasila
    await page.goto('./#/belajar/twk/twk-01-pancasila');

    // 1. Verifikasi elemen pembaca topik
    await expect(page.locator('h1')).toBeVisible();
    // Confidence badge terlihat
    await expect(page.locator('[aria-label*="keyakinan"]').first()).toBeVisible();

    // Pastikan worked example interaktif jika ada
    const workedExampleToggle = page.locator('button:has-text("Lihat Pembahasan")').first();
    if (await workedExampleToggle.isVisible()) {
      await workedExampleToggle.click();
      await expect(page.locator('.solution-panel').first()).toBeVisible();
    }

    // Pastikan sumber rujukan & confidence footer terlihat
    await expect(page.locator('text=Sumber Referensi & Integritas Konten')).toBeVisible();

    // 2. Akses Kuis Penguasaan
    const quizLink = page.locator('a:has-text("Mulai Kuis Penguasaan")');
    await expect(quizLink).toBeVisible();
    await quizLink.click();

    await expect(page.locator('h1')).toContainText('Uji Pemahaman Topik');

    // Verifikasi keamanan kunci: kunci jawaban TIDAK boleh dibocorkan ke DOM sebelum diserahkan
    const leakedAnswerKeys = await page.locator('[data-correct-key]').count();
    expect(leakedAnswerKeys).toBe(0);

    // Kuis menampilkan nomor soal 1 sampai 5
    await expect(page.locator('text=Soal 1 dari 5')).toBeVisible();

    // Jawab kelima soal secara berurutan
    for (let i = 0; i < 5; i++) {
      await page.locator('div[role="radiogroup"] button[role="radio"]').first().click();
      if (i < 4) {
        await page.click('button:has-text("Berikutnya →")');
      }
    }

    // Tombol kirim jawaban aktif pada soal terakhir
    const submitBtn = page.locator('button:has-text("Kirim Jawaban")');
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    // Ringkasan hasil kuis muncul
    await expect(page.locator('h2:has-text("Penguasaan")')).toBeVisible();
    // Pembahasan instan per butir muncul setelah kirim
    await expect(page.locator('.solution-box').first()).toBeVisible();
  });

  test('E2E-03: Mesin Latihan Mandiri interaktif dengan pembahasan instan (F-04)', async ({
    page,
  }) => {
    // Buka pengaturan latihan
    await page.goto('./#/latihan');
    await expect(page.locator('h1')).toContainText('Mesin Latihan Mandiri');

    // Mulai latihan
    await page.click('button:has-text("Mulai Sesi Latihan Sekarang →")');

    // Halaman sesi latihan terbuka
    await expect(page.locator('.stem-text')).toBeVisible();

    // Jawab butir soal nomor 1
    const options = page.locator('div[role="radiogroup"] button[role="radio"]');
    await expect(options.first()).toBeVisible();
    await options.first().click();

    // Panel pembahasan langsung muncul
    await expect(page.locator('.discussion-panel')).toBeVisible();

    // Selesaikan latihan
    await page.click('button:has-text("Akhiri Latihan")');
    await expect(page.locator('h1')).toContainText('Sesi Latihan Selesai!');
    await expect(page.locator('text=Ringkasan hasil performa latihan mandirimu:')).toBeVisible();
  });

  test('E2E-31: Panduan Alur, Anti-Penipuan, dan Interaktivitas Checklist (F-03)', async ({
    page,
  }) => {
    await page.goto('./#/panduan');
    await expect(page.locator('h1')).toContainText('Panduan Seleksi & Administrasi CPNS IT');

    // Verifikasi peringatan anti-calo
    await expect(page.locator('text=Peringatan Anti-Penipuan & Calo')).toBeVisible();

    // Buka checklist dokumen administrasi
    await page.click('a:has-text("Buka Checklist Dokumen")');
    await expect(page.locator('text=Perhatian:')).toBeVisible();

    // Centang item checklist pertama
    const firstCheckbox = page.locator('.checklist-item input[type="checkbox"]').first();
    await expect(firstCheckbox).not.toBeChecked();
    await firstCheckbox.click();
    await expect(firstCheckbox).toBeChecked();

    // Tambah dokumen custom pribadi
    const customInput = page.locator('input[placeholder="Tambah dokumen/catatan tambahan..."]');
    await customInput.fill('Portofolio GitHub Personal');
    await page.click('button:has-text("+ Tambah")');

    // Item tambahan muncul dan dapat dicentang
    const customItem = page.locator('text=Portofolio GitHub Personal');
    await expect(customItem).toBeVisible();

    // Muat ulang halaman, pastikan status centang persisten di IndexedDB
    await page.reload();
    const reloadedFirstCheckbox = page.locator('.checklist-item input[type="checkbox"]').first();
    await expect(reloadedFirstCheckbox).toBeChecked();
    await expect(page.locator('text=Portofolio GitHub Personal')).toBeVisible();
  });
});
