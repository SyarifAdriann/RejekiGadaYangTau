import { test, expect } from '@playwright/test';

test.describe('F4 E2E: Simulasi CAT SKD, Evaluasi Passing Grade, Kalkulator, dan Pelaporan', () => {
  test('E2E-04: Alur Simulasi CAT SKD penuh dari Lobi -> Ujian -> Konfirmasi -> Hasil & Tinjauan (F-05)', async ({
    page,
  }) => {
    // 1. Masuk ke Lobi Simulasi
    await page.goto('./#/simulasi');
    await expect(page.locator('h1')).toContainText('Simulasi CAT SKD CPNS');

    // Pastikan kapasitas bank soal dan profil ditampilkan
    await expect(page.locator('[data-testid="profile-badge"]')).toBeVisible();
    await expect(page.locator('text=Kesiapan Bank Soal')).toBeVisible();

    // 2. Pilih mode mini-test agar cepat (35 soal)
    await page.selectOption('#simulation-mode', 'mini_test');
    await page.selectOption('#formation-category', 'umum');

    // Klik tombol Mulai Simulasi
    const startBtn = page.locator('#btn-start-simulation');
    await expect(startBtn).toBeEnabled();
    await startBtn.click();

    // 3. Masuk ke Layar Ujian
    await page.waitForURL(/.*#\/simulasi\/ujian\/.+/);
    await expect(page.locator('.exam-screen')).toBeVisible();
    await expect(page.locator('[role="timer"]')).toBeVisible();

    // CT-12: Verifikasi bahwa kunci atau pembahasan TIDAK ADA di DOM selama ujian berlangsung
    await expect(page.locator('.solution-box')).toHaveCount(0);
    await expect(page.locator('text=Pembahasan Lengkap')).toHaveCount(0);

    // Jawab soal nomor 1: klik opsi A
    const optA = page.locator('#option-a');
    await optA.click();
    await expect(optA).toHaveAttribute('aria-checked', 'true');

    // Tandai ragu-ragu
    const doubtBtn = page.locator('#btn-toggle-doubt');
    await doubtBtn.click();
    await expect(doubtBtn).toHaveAttribute('aria-pressed', 'true');

    // Navigasi ke soal nomor 2
    await page.click('#btn-next-question');
    await expect(page.locator('text=Soal 2')).toBeVisible();

    // Jawab soal nomor 2: klik opsi B
    const optB = page.locator('#option-b');
    await optB.click();
    await expect(optB).toHaveAttribute('aria-checked', 'true');

    // 4. Buka dialog konfirmasi selesai
    await page.click('#btn-finish-exam-early');
    await expect(page.locator('role=dialog')).toBeVisible();
    await expect(
      page.locator('text=Setelah dikonfirmasi, jawaban tidak dapat diubah')
    ).toBeVisible();

    // Konfirmasi selesai ujian
    await page.click('#btn-confirm-submit');

    // 5. Dialihkan ke Layar Hasil
    await page.waitForURL(/.*#\/simulasi\/hasil\/.+/);
    await expect(page.locator('h1')).toContainText('Hasil Simulasi CAT SKD');
    await expect(page.locator('#passing-grade-status')).toBeVisible();

    // Buka mode tinjauan pembahasan
    await page.click('#btn-toggle-review');
    await expect(page.locator('text=Tinjauan Pembahasan Soal')).toBeVisible();
    // Pada mode tinjauan, pembahasan WAJIB tampil
    await expect(page.locator('.solution-box').first()).toBeVisible();
  });

  test('E2E-05: Muat ulang (reload) di tengah ujian memulihkan sesi dan jawaban utuh (F05-AC7)', async ({
    page,
  }) => {
    await page.goto('./#/simulasi');
    await page.selectOption('#simulation-mode', 'mini_test');
    await page.click('#btn-start-simulation');

    await page.waitForURL(/.*#\/simulasi\/ujian\/.+/);

    // Jawab opsi C pada soal 1
    await page.click('#option-c');
    await expect(page.locator('#option-c')).toHaveAttribute('aria-checked', 'true');

    // Navigasi ke soal 2
    await page.click('#btn-next-question');
    await expect(page.locator('text=Soal 2')).toBeVisible();

    // Lakukan Reload browser
    await page.reload();

    // Sesi harus pulih pada soal yang sama dengan jawaban tersimpan
    await expect(page.locator('.exam-screen')).toBeVisible();
    await expect(page.locator('text=Soal 2')).toBeVisible();

    // Kembali ke soal 1 dan periksa jawaban C masih terpilih
    await page.click('#btn-prev-question');
    await expect(page.locator('#option-c')).toHaveAttribute('aria-checked', 'true');
  });

  test('E2E-08: Kunci Web Locks mencegah konflik multi-tab (SC-12)', async ({ browser }) => {
    const context = await browser.newContext();
    const page1 = await context.newPage();
    const page2 = await context.newPage();

    await page1.goto('./#/simulasi');
    await page1.selectOption('#simulation-mode', 'mini_test');
    await page1.click('#btn-start-simulation');
    await page1.waitForURL(/.*#\/simulasi\/ujian\/.+/);
    const examUrl = page1.url();

    // Buka URL ujian yang sama pada tab kedua
    await page2.goto(examUrl);

    // Tab kedua harus menampilkan pesan mode hanya-baca
    await expect(page2.locator('text=Tab ini beroperasi dalam mode hanya-baca')).toBeVisible();

    await context.close();
  });

  test('E2E-09: Navigasi dan pengisian ujian penuh menggunakan keyboard shortcuts (F05-AC12)', async ({
    page,
  }) => {
    await page.goto('./#/simulasi');
    await page.selectOption('#simulation-mode', 'mini_test');
    await page.click('#btn-start-simulation');
    await page.waitForURL(/.*#\/simulasi\/ujian\/.+/);
    await expect(page.locator('.exam-screen')).toBeVisible();
    await expect(page.locator('#option-b')).toBeVisible();

    // Tekan tombol 'b' untuk memilih opsi B
    await page.keyboard.press('b');
    await expect(page.locator('#option-b')).toHaveAttribute('aria-checked', 'true');

    // Tekan tombol 'r' untuk menandai ragu-ragu
    await page.keyboard.press('r');
    await expect(page.locator('#btn-toggle-doubt')).toHaveAttribute('aria-pressed', 'true');

    // Tekan panah kanan untuk lanjut ke soal berikutnya
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('text=Soal 2')).toBeVisible();

    // Tekan '3' (setara opsi C)
    await page.keyboard.press('3');
    await expect(page.locator('#option-c')).toHaveAttribute('aria-checked', 'true');

    // Tekan '?' untuk membuka panduan pintasan keyboard
    await page.keyboard.press('?');
    await expect(page.locator('text=Pintasan Keyboard CAT')).toBeVisible();
  });

  test('E2E-14: Kalkulator Seleksi CPNS menghitung passing grade, kuota SKB, dan nilai akhir (F-07)', async ({
    page,
  }) => {
    await page.goto('./#/hitung');
    await expect(page.locator('h1')).toContainText('Kalkulator Seleksi CPNS');

    // 1. Tab SKD: Masukkan nilai TWK 70, TIU 80, TKP 165 (K-02: Tidak memenuhi kategori umum)
    await page.fill('#input-twk-score', '70');
    await page.fill('#input-tiu-score', '80');
    await page.fill('#input-tkp-score', '165');

    // Periksa status kategori umum gagal karena TKP < 166
    const umumBox = page.locator('[data-category="umum"]');
    await expect(umumBox).toContainText('Tidak Memenuhi');

    // Masukkan TKP 170 (Memenuhi)
    await page.fill('#input-tkp-score', '170');
    await expect(umumBox).toContainText('Memenuhi Ambang Batas');

    // 2. Tab Kuota SKB
    await page.click('#tab-btn-skb_ranking');
    await page.fill('#input-vacancy', '4');
    await expect(page.locator('text=Batas Peserta Berhak Ikut SKB')).toContainText('12 Peserta');

    // 3. Tab Integrasi Nilai Akhir (K-10: SKD 380, SKB 420 -> 404.00)
    await page.click('#tab-btn-final_score');
    await page.fill('#input-final-skd', '380');
    await page.fill('#input-final-skb', '420');
    await expect(page.locator('#final-score-output')).toHaveText('404.00');
  });

  test('E2E-15: Editor Profil Ujian memungkinkan duplikasi dan pemulihan ke baseline (F-18)', async ({
    page,
  }) => {
    await page.goto('./#/profil');
    await expect(page.locator('h1')).toContainText('Info Regulasi & Profil Ujian');

    // Duplikasi profil baseline
    await page.click('#btn-duplicate-profile');
    await expect(page.locator('#edit-title')).toBeVisible();

    // Ubah durasi ujian
    await page.fill('#edit-duration', '120');
    await page.click('#btn-save-custom-profile');

    // Verifikasi profil kustom tersimpan
    await expect(page.locator('text=Profil ujian kustom berhasil disimpan')).toBeVisible();

    // Kembalikan ke baseline
    await page.click('#btn-restore-baseline');
    await expect(page.locator('text=Profil berhasil dikembalikan ke baseline')).toBeVisible();
  });

  test('E2E-22: Halaman Hal yang Belum Pasti dan filter kategori (F-19)', async ({ page }) => {
    await page.goto('./#/belum-pasti');
    await expect(page.locator('h1')).toContainText('Hal yang Belum Pasti');

    // Cek filtering tombol
    await page.click('button:has-text("administrasi")');
    await expect(page.locator('text=E-Meterai vs Meterai Tempel')).toBeVisible();

    // Centang checkbox verifikasi mandiri
    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  });

  test('E2E-23: Pelaporan Soal dan Pengaturan Kecualikan Soal Dilaporkan (F-20)', async ({
    page,
  }) => {
    await page.goto('./#/laporan');
    await expect(page.locator('h1')).toContainText('Laporan Kekeliruan Soal');

    // Toggle pengaturan kecualikan soal
    const toggle = page.locator('#checkbox-exclude-reported');
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(toggle).toBeChecked();
  });
});
