import { test, expect } from '@playwright/test';

test.describe('F7 E2E: SKB IT, 10 Lab Praktik, Pembanding Formasi, Pencarian Offline, & Glosarium', () => {
  test('E2E-16: Alur Modul SKB IT, Simulasi CAT SKB (50 Soal), dan Lab Praktik dengan Safety Notice & Rubrik (F-06)', async ({
    page,
  }) => {
    // 1. Masuk ke Lobi SKB
    await page.goto('./#/skb');
    await expect(page.locator('h1')).toContainText('Modul SKB IT');

    // Label kejujuran format SKB (MQ-09, R-06, PRD A-07)
    await expect(page.locator('text=Pernyataan Kejujuran Format SKB')).toBeVisible();

    // Pastikan 12 topik SKB ditampilkan
    await expect(page.locator('text=12 Topik Pembelajaran SKB IT')).toBeVisible();

    // Mulai simulasi CAT SKB
    const startSkbBtn = page.locator('text=Mulai Simulasi CAT SKB');
    await expect(startSkbBtn).toBeVisible();
    await startSkbBtn.click();

    // 2. Layar Ujian CAT SKB
    await page.waitForURL(/.*#\/simulasi\/ujian\/.+/);
    await expect(page.locator('.exam-screen')).toBeVisible();

    // Jawab soal 1
    const optA = page.locator('#option-a');
    await expect(optA).toBeVisible();
    await optA.click();

    // Selesaikan ujian
    await page.click('#btn-finish-exam-early');
    await expect(page.locator('role=dialog')).toBeVisible();
    await page.locator('#btn-confirm-submit').click({ force: true });

    // 3. Masuk ke Layar Hasil SKB
    await page.waitForURL(/.*#\/simulasi\/hasil\/.+/);
    await expect(page.locator('h1')).toContainText('Hasil Simulasi');
    await expect(page.locator('text=Simulasi CAT SKB IT')).toBeVisible();
    await expect(page.locator('text=/ 100')).toBeVisible();

    // 4. Masuk ke Halaman Lab Praktik
    await page.goto('./#/labs');
    await expect(page.locator('h1')).toContainText('10 Lab Praktik IT & Studi Kasus SKB');
    await expect(page.locator('text=6 Mini-Lab Teknis')).toBeVisible();
    await expect(page.locator('text=4 Studi Kasus Tata Kelola')).toBeVisible();

    // Buka lab dengan safety notice: Threat Modeling
    await page.goto('./#/labs/lab-02-threat-model-portal');
    await expect(page.locator('h1')).toContainText('Pemodelan Ancaman (Threat Modeling)');

    // Verifikasi safety notice (CS-19, V-31)
    await expect(page.locator('role=alert')).toBeVisible();
    await expect(page.locator('text=Pernyataan Keselamatan & Etika')).toBeVisible();

    // Coba asesmen mandiri pada rubrik
    const firstScoreBtn = page.locator('text=5 (Sempurna)').first();
    await firstScoreBtn.click();

    // Simpan asesmen
    await page.click('text=Simpan Asesmen Mandiri');
    await expect(page.locator('text=Progres tersimpan!')).toBeVisible();

    // Buka solusi model
    await page.click('text=Buka Contoh Jawaban');
    await expect(page.locator('text=Solusi Model Resmi:')).toBeVisible();
  });

  test('E2E-17: Pembanding Formasi: Pencocok Prodi, Muat Seed, Penilaian Worksheet, & Hapus Seed (F-08)', async ({
    page,
  }) => {
    await page.goto('./#/formasi');
    await expect(page.locator('h1')).toContainText('Lembar Kerja Pembanding Formasi CPNS');

    // Cek label kejujuran data formasi (MQ-09, R-04)
    await expect(page.locator('text=Pernyataan Kejujuran Data Formasi')).toBeVisible();

    // Muat data contoh historis
    await page.click('text=Muat Contoh Historis');

    // Pastikan formasi seed tampil
    await expect(page.locator('text=Pranata Komputer Ahli Pertama')).toBeVisible();
    await expect(page.locator('text=Kementerian Koordinator Bidang Perekonomian')).toBeVisible();

    // Cek pencocok jurusan
    const prodiInput = page.locator('input[placeholder*="Teknik Informatika"]');
    await prodiInput.fill('Teknik Informatika');
    await expect(page.locator('text=Cocok Persis dengan Kualifikasi')).toBeVisible();

    await prodiInput.fill('Sains Komputasi Matematika');
    await expect(page.locator('text=Perlu Verifikasi Manual')).toBeVisible();

    await prodiInput.fill('Kedokteran Hewan');
    await expect(page.locator('text=Tidak Ditemukan dalam Kualifikasi')).toBeVisible();

    // Tambah formasi baru
    await page.click('text=+ Tambah Formasi');
    await page.fill('input[placeholder*="Kementerian Komunikasi"]', 'Kementerian Keuangan');
    await page.fill('input[placeholder*="Pranata Komputer"]', 'Pranata Komputer Ahli Pertama');
    await page.click('button[type="submit"]:has-text("Simpan Formasi")');

    await expect(page.locator('text=Kementerian Keuangan')).toBeVisible();

    // Hapus data contoh historis
    const deleteSeedBtn = page.locator('text=Hapus Data Contoh Historis');
    if (await deleteSeedBtn.isVisible()) {
      await deleteSeedBtn.click();
      await expect(page.locator('text=Kementerian Koordinator Bidang Perekonomian')).toHaveCount(0);
      await expect(page.locator('text=Kementerian Keuangan')).toBeVisible();
    }
  });

  test('E2E-21: Pencarian Offline MiniSearch, Bookmark, Catatan, & Glosarium/FAQ (F-16, F-21)', async ({
    page,
  }) => {
    // 1. Masuk ke Halaman Pencarian
    await page.goto('./#/pencarian');
    await expect(page.locator('h1')).toContainText('Pencarian & Konten Tersimpan');

    // Cari kata kunci offline
    const searchInput = page.locator('input[type="search"]');
    await searchInput.fill('jaringan');

    // Verifikasi hasil pencarian offline muncul
    await expect(page.locator('text=hasil pencarian offline')).toBeVisible();
    await expect(page.locator('text=Arsitektur Jaringan')).toBeVisible();

    // Pindah ke tab Bookmark
    await page.click('text=Bookmark');
    await expect(page.locator('text=Kamu belum menyimpan bookmark apa pun')).toBeVisible();

    // Pindah ke tab Catatan
    await page.click('text=Catatan');
    await expect(page.locator('text=Belum ada catatan belajar pribadi')).toBeVisible();

    // 2. Masuk ke Glosarium & FAQ
    await page.goto('./#/glosarium');
    await expect(page.locator('h1')).toContainText('Glosarium Istilah & FAQ CPNS');

    // Pastikan istilah tampil
    await expect(page.locator('text=SSCASN')).toBeVisible();
    await expect(page.locator('text=Sistem Seleksi Calon')).toBeVisible();

    // Filter istilah
    const filterInput = page.locator('input[type="search"]');
    await filterInput.fill('CAT');
    await expect(page.locator('text=Computer Assisted Test')).toBeVisible();

    // Buka tab Tanya Jawab (FAQ)
    await page.click('text=Tanya Jawab (FAQ)');
    await expect(page.locator('text=Apa perbedaan antara CPNS dan PNS?')).toBeVisible();
  });
});
