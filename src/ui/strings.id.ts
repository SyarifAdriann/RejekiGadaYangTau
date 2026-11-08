/**
 * Katalog Teks Antarmuka (Bahasa Indonesia)
 * Sumber tunggal untuk semua teks UI (UX-SPEC §10, UT-I18N-01).
 * Dilarang menulis teks UI langsung di komponen.
 */

export const strings = {
  /* 10.1 Label Kejujuran dan Peringatan */
  'badge.baseline': 'Baseline TA 2024 · bukan jaminan berlaku 2026/2027',
  'label.rancangan_latihan': 'Rancangan latihan',
  'label.skor_model_tkp': 'Skor model latihan',
  'label.tahun_berlaku': 'Tahun berlaku {tahun}',
  'label.alat_bantu': 'Alat bantu, bukan jaminan',
  'label.null_formasi': 'tidak disebutkan dalam sumber yang diinput',
  'notice.bukan_soal_asli':
    'Soal di aplikasi ini adalah soal latihan orisinal, bukan soal ujian asli.',
  'notice.verifikasi_resmi':
    'Selalu verifikasi jadwal, formasi, dan ketentuan di sscasn.bkn.go.id dan pengumuman resmi instansi.',
  'notice.status_cpns_2026':
    'Per 6 November 2026, penelusuran kami belum menemukan pengumuman resmi yang cukup untuk menetapkan jadwal, kuota, passing grade, atau formasi CPNS umum 2026.',
  'notice.ambang_bukan_skb':
    'Memenuhi ambang batas belum berarti masuk SKB; peserta juga harus masuk peringkat (paling banyak 3 × kebutuhan jabatan).',
  'notice.kategori_khusus':
    'Baca definisi dan syarat kategori ini pada keputusan tahunan. Tanda "—" bukan izin mengabaikan ketentuan lain.',
  'notice.skb_format':
    'Format SKB ditentukan instansi pembuka formasi. Angka pada profil ini hanya pengaturan latihan.',
  'notice.keselamatan_lab':
    'Jangan menjalankan pemindaian jaringan, eksploitasi, atau uji penetrasi pada sistem instansi tanpa izin tertulis dan ruang lingkup resmi.',
  'notice.penaksir':
    'Perkiraan ini hanya berdasarkan simulasi latihanmu pada profil {profil}. Soal latihan bukan soal asli, tingkat kesulitannya tidak dikalibrasi terhadap ujian resmi, dan perkiraan ini tidak memperhitungkan persaingan atau peringkat SKB. Bukan jaminan.',
  'notice.data_lokal':
    'Progresmu tersimpan hanya di peramban perangkat ini. Ekspor cadangan secara berkala; ponsel dan laptop tidak tersinkron otomatis.',

  /* 10.2 Konfirmasi dan Sistem */
  'exam.confirm.title': 'Selesaikan ujian?',
  'exam.confirm.body': 'Setelah dikonfirmasi, jawaban tidak dapat diubah.',
  'exam.confirm.back': 'Kembali ke soal',
  'exam.confirm.submit': 'Selesaikan',
  'exam.expired': 'Waktu habis. Jawabanmu dikirim otomatis.',
  'exam.resume.prompt': 'Ada simulasi yang belum selesai. Lanjutkan?',
  'exam.resume.expired': 'Waktu simulasi sudah habis. Jawabanmu dinilai otomatis.',
  'exam.readonly_other_tab': 'Sesi sedang terbuka di tab lain.',
  'exam.save.ok': 'Tersimpan',
  'exam.save.saving': 'Menyimpan…',
  'exam.save.failed': 'Gagal menyimpan, mencoba lagi…',
  'exam.timer.announce': 'Sisa waktu {menit} menit.',
  'bank.capacity.ok': 'Bank siap untuk {n} simulasi penuh tanpa soal berulang.',
  'bank.capacity.low': 'Bank hanya cukup untuk {n} simulasi penuh tanpa soal berulang.',
  'bank.capacity.zero': 'Bank belum cukup untuk memulai simulasi ini: {rincian}.',
  'sync.ready': 'Siap offline',
  'sync.downloading': 'Mengunduh materi {persen}%',
  'sync.update_available': 'Pembaruan siap. Terapkan setelah sesi ini?',
  'sync.incompatible': 'Perbarui aplikasi untuk mendapatkan konten terbaru.',
  'net.offline': 'Kamu sedang offline.',
  'storage.warning': 'Penyimpanan hampir penuh. Ekspor cadangan.',
  'empty.progress': 'Belum ada data. Mulai tes diagnostik untuk melihat peta kelemahanmu.',
  'empty.search': 'Tidak ada hasil untuk "{kata}".',
  'error.generic': 'Terjadi kesalahan. Datamu aman. Coba lagi atau ekspor cadangan.',
  'calc.seri_batas':
    'Seri pada batas peringkat. Aturan lanjutan tidak ada pada materi ini; periksa ketentuan resmi.',
  'estimator.insufficient': 'Data belum cukup. Selesaikan minimal {n} simulasi penuh.',
  'estimator.cat.berpeluang': 'Berpeluang',
  'estimator.cat.mendekati': 'Mendekati',
  'estimator.cat.belum_siap': 'Belum siap',
  'status.met': 'Memenuhi ambang',
  'status.not_met': 'Belum memenuhi ambang',

  /* 10.3 Lencana Keyakinan */
  'badge.confidence.verified.label': 'Terverifikasi',
  'badge.confidence.verified.aria': 'Terverifikasi sumber resmi',
  'badge.confidence.uncertain.label': 'Perlu diverifikasi',
  'badge.confidence.uncertain.aria': 'Perlu diverifikasi, belum pasti',
  'badge.confidence.not_found.label': 'Tidak ditemukan',
  'badge.confidence.not_found.aria': 'Tidak ditemukan sumber resmi',

  /* Navigasi Utama */
  'nav.home': 'Beranda',
  'nav.learn': 'Belajar',
  'nav.exam': 'Simulasi',
  'nav.progress': 'Progres',
  'nav.more': 'Lainnya',

  /* Tombol & Tindakan Umum */
  'action.next': 'Berikutnya',
  'action.prev': 'Sebelumnya',
  'action.skip': 'Lewati',
  'action.finish': 'Selesai',
  'action.start': 'Mulai',
  'action.save': 'Simpan',
  'action.cancel': 'Batal',
  'action.doubt': 'Ragu-ragu',
  'action.report': 'Laporkan jawaban keliru',
  'action.bookmark': 'Tandai (Bookmark)',
  'action.see_explanation': 'Lihat pembahasan',
  'action.retry': 'Ulangi kuis',
  'action.export': 'Ekspor cadangan',
  'action.import': 'Impor cadangan',
  'action.reset': 'Reset data',
  'action.close': 'Tutup',
  'action.view_as_table': 'Lihat sebagai tabel',

  /* Subtes & Ujian */
  'subtest.twk': 'Tes Wawasan Kebangsaan (TWK)',
  'subtest.tiu': 'Tes Inteligensi Umum (TIU)',
  'subtest.tkp': 'Tes Karakteristik Pribadi (TKP)',
  'subtest.skb_it': 'Seleksi Kompetensi Bidang IT (SKB IT)',

  /* Topik & Pembelajaran */
  'topic.status.belum_mulai': 'Belum mulai',
  'topic.status.sedang_dipelajari': 'Sedang dipelajari',
  'topic.status.dikuasai': 'Dikuasai',
  'topic.status.dilewati': 'Dilewati',
} as const;

export type StringKey = keyof typeof strings;

/**
 * Mengambil teks terjemahan berdasarkan kunci dan menyuntikkan parameter.
 * Contoh: t('exam.timer.announce', { menit: 10 })
 */
export function t(key: StringKey, params?: Record<string, string | number>): string {
  let text: string = strings[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}

