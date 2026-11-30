import { JSX } from 'preact';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';

export function GuideOverviewScreen(): JSX.Element {
  const timelineStages = [
    {
      step: 1,
      title: 'Pendaftaran Akun & Seleksi Administrasi',
      desc: 'Pembuatan akun SSCASN, pemilihan formasi instansi & jabatan IT, unggah dokumen (KTP, Ijazah, Transkrip, Surat Lamaran, Akreditasi).',
      link: '#/panduan/checklist/cl-dokumen-administrasi',
      linkLabel: 'Buka Checklist Dokumen →',
    },
    {
      step: 2,
      title: 'Seleksi Kompetensi Dasar (SKD CAT BKN)',
      desc: 'Ujian CAT nasional gabungan tiga subtes (TWK, TIU, TKP) dengan sistem penilaian resmi BKN. Penentuan ranking kelulusan kuota 3x formasi.',
      link: '#/panduan/checklist/cl-hari-h-skd',
      linkLabel: 'Buka Checklist Hari-H SKD →',
    },
    {
      step: 3,
      title: 'Seleksi Kompetensi Bidang (SKB IT)',
      desc: 'Ujian teknis IT (bobot 60% nilai akhir): CAT BKN IT, wawancara teknis, dan praktik pemrograman/tata kelola.',
      link: '#/belajar/skb-it-1',
      linkLabel: 'Pelajari Materi SKB IT →',
    },
    {
      step: 4,
      title: 'Integrasi Nilai & Penetapan Kelulusan',
      desc: 'Penggabungan nilai SKD (40%) + SKB (60%) dengan formula resmi BKN. Pengumuman peringkat final.',
      link: '#/hitung/nilai-akhir',
      linkLabel: 'Buka Simulasi Kalkulator Seleksi →',
    },
    {
      step: 5,
      title: 'Pemberkasan NIP & Pengangkatan CPNS',
      desc: 'Pengisian DRH, penetapan NIP CPNS oleh BKN, SPMT, dan penetapan status CPNS (gaji 80%).',
      link: '#/belajar/asn-pasca-lulus',
      linkLabel: 'Baca Panduan Kehidupan ASN →',
    },
    {
      step: 6,
      title: 'Masa Prajabatan / Latsar & Menjadi PNS Penuh',
      desc: 'Pelatihan Dasar (Latsar) 1 tahun, seminar rancangan aktualisasi IT, uji kesehatan, dan sumpah PNS 100%.',
      link: '#/belajar/asn-pasca-lulus/asn-02-latsar-aktualisasi',
      linkLabel: 'Baca Rincian Aktualisasi Latsar →',
    },
  ];

  return (
    <div className="guide-container space-y-8 max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-2xl font-bold">Panduan Seleksi & Administrasi CPNS IT</h1>
        <p className="text-sm text-muted mt-1">
          Peta jalan lengkap dari persiapan berkas, alur seleksi CAT, hingga penetapan menjadi
          Pegawai Negeri Sipil.
        </p>
      </div>

      {/* Checklist Pintasan Cepat */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5 border-primary bg-primary-soft">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">📄</span>
            <Badge variant="primary">Administrasi</Badge>
          </div>
          <h2 className="text-lg font-bold">Checklist Dokumen Administrasi</h2>
          <p className="text-xs text-muted mt-1">
            Daftar berkas wajib: e-KTP, ijazah, transkrip, surat lamaran bermaterai, dan akreditasi
            BAN-PT.
          </p>
          <a
            href="#/panduan/checklist/cl-dokumen-administrasi"
            className="btn btn-primary btn-sm mt-4 inline-block font-semibold"
          >
            Buka Checklist Dokumen
          </a>
        </Card>

        <Card className="p-5 border-success bg-surface">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🎯</span>
            <Badge variant="success">Hari-H Ujian</Badge>
          </div>
          <h2 className="text-lg font-bold">Checklist Hari-H Ujian SKD</h2>
          <p className="text-xs text-muted mt-1">
            Persiapan fisik, kartu ujian, KTP asli, pakaian hitam-putih formal, dan manajemen waktu
            CAT.
          </p>
          <a
            href="#/panduan/checklist/cl-hari-h-skd"
            className="btn btn-primary btn-sm mt-4 inline-block font-semibold"
          >
            Buka Checklist Hari-H
          </a>
        </Card>
      </div>

      {/* Linimasa Tahapan Seleksi (F03-AC1) */}
      <section className="timeline-section space-y-4">
        <h2 className="text-xl font-bold">Linimasa & Tahapan Seleksi CPNS (F03-AC1)</h2>
        <div className="space-y-4 border-l-2 border-primary pl-4 ml-2">
          {timelineStages.map((st) => (
            <div key={st.step} className="timeline-item relative">
              <span className="absolute -left-[25px] top-1 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                {st.step}
              </span>
              <Card className="p-4">
                <h3 className="font-bold text-base">{st.title}</h3>
                <p className="text-sm text-muted mt-1">{st.desc}</p>
                <div className="mt-3">
                  <a href={st.link} className="text-sm font-semibold text-primary hover:underline">
                    {st.linkLabel}
                  </a>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Anti-Penipuan & Calo (F03-AC3) */}
      <section className="fraud-section card p-6 border-danger bg-surface">
        <div className="flex items-center gap-2 text-danger mb-2">
          <span className="text-2xl" aria-hidden="true">
            🛡️
          </span>
          <h2 className="text-lg font-bold">Peringatan Anti-Penipuan & Calo (F03-AC3)</h2>
        </div>
        <p className="text-sm text-muted">
          Kelulusan seleksi CPNS 100% transparan berbasis sistem CAT BKN secara murni tanpa
          intervensi pihak mana pun.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
          <div className="p-3 bg-white rounded border">
            <h4 className="font-semibold text-danger">⚠️ Modus Penipuan Umum:</h4>
            <ul className="mt-1 space-y-1 list-disc pl-4 text-xs text-muted">
              <li>Oknum menjanjikan kelulusan dengan imbalan sejumlah uang.</li>
              <li>Surat palsu mengatasnamakan MenPANRB/BKN dengan kop palsu.</li>
              <li>Tawaran formasi "jalur khusus" atau penggantian kuota kosong.</li>
            </ul>
          </div>
          <div className="p-3 bg-white rounded border">
            <h4 className="font-semibold text-success">✅ Kanal Resmi Pemerintah:</h4>
            <ul className="mt-1 space-y-1 list-disc pl-4 text-xs text-muted">
              <li>
                Portal pendaftaran resmi: <strong>sscasn.bkn.go.id</strong>
              </li>
              <li>
                Pengaduan masyarakat: <strong>lapor.go.id</strong>
              </li>
              <li>
                Situs informasi resmi BKN: <strong>bkn.go.id</strong>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Setelah Lulus & ASN IT (F03-AC6) */}
      <section className="post-pass-section card p-6">
        <h2 className="text-lg font-bold mb-2">Setelah Lulus Seleksi: Karier ASN IT (F03-AC6)</h2>
        <p className="text-sm text-muted mb-4">
          Pelajari jenjang karier Jabatan Fungsional Pranata Komputer & Manggala Informatika, masa
          percobaan Latsar, serta sistem penggajian.
        </p>
        <div className="p-4 rounded border bg-surface flex items-start gap-3">
          <span className="text-xl" aria-hidden="true">
            ⚠️
          </span>
          <div className="text-xs text-muted">
            <strong>Catatan Gaji & Tunjangan:</strong> Komponen besaran Tukin (Tunjangan Kinerja)
            bervariasi antar-instansi pusat dan daerah berdasarkan Perpres instansi masing-masing.
            Angka yang tertera di materi bersifat baseline referensi regulasi aktif.
          </div>
        </div>
        <div className="mt-4">
          <a href="#/belajar/asn-pasca-lulus" className="btn btn-outline btn-sm font-semibold">
            Buka Modul Kehidupan ASN Pasca-Lulus →
          </a>
        </div>
      </section>
    </div>
  );
}
