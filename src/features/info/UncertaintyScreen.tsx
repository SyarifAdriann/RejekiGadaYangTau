import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getChecklist, saveChecklist } from '../../data/repositories';
import type { UncertaintyNeed } from '../../schema/enums';
import { Button } from '../../ui/Button';

export interface UncertaintyEntry {
  id: string;
  category: UncertaintyNeed;
  title: string;
  description: string;
  official_reference: string;
  status: 'belum_pasti' | 'perlu_verifikasi_pengumuman';
}

const DEFAULT_UNCERTAINTIES: UncertaintyEntry[] = [
  {
    id: 'unc-01',
    category: 'format_ujian',
    title: 'Keputusan Ambang Batas SKD Tahun Pengadaan Berjalan',
    description:
      'Ambang batas resmi ditetapkan setiap tahun anggaran melalui KepmenPANRB. Sebelum keputusan terbaru terbit, aplikasi menggunakan KepmenPANRB No. 321/2024 sebagai baseline.',
    official_reference: 'KepmenPANRB No. 321/2024 (Pasal 2 - Ambang Batas SKD)',
    status: 'belum_pasti',
  },
  {
    id: 'unc-02',
    category: 'administrasi',
    title: 'Kebijakan Penggunaan E-Meterai vs Meterai Tempel',
    description:
      'BKN mengizinkan meterai tempel pada tahun 2024 akibat lonjakan server PERURI, namun instansi tujuan mungkin memiliki preferensi spesifik pada surat pernyataan/lamaran.',
    official_reference: 'Surat Edaran BKN No. 5919/B-KS.04.01/SD/K/2024',
    status: 'perlu_verifikasi_pengumuman',
  },
  {
    id: 'unc-03',
    category: 'skb',
    title: 'Bobot & Komponen Ujian SKB Non-CAT per Instansi',
    description:
      'Setiap kementerian/lembaga memiliki wewenang menentukan komponen SKB Non-CAT (wawancara, tes praktik kerja, psikotes) dengan bobot kumulatif maksimal 50% dari total nilai SKB.',
    official_reference: 'PermenPANRB No. 6/2024 (Pasal 34)',
    status: 'perlu_verifikasi_pengumuman',
  },
  {
    id: 'unc-04',
    category: 'regulasi_ti',
    title: 'Kerangka Kerja Manajemen Layanan TI Pemerintahan (SPBE)',
    description:
      'Penerapan standar SPBE dan Satu Data Indonesia terus diperbarui di level Perpres dan Perka BSSN/Kominfo, sehingga istilah layanan digital dan interoperabilitas perlu dicek silang.',
    official_reference: 'Perpres No. 95/2018 & Perpres No. 39/2019',
    status: 'belum_pasti',
  },
];

export function UncertaintyScreen(): JSX.Element {
  const [filter, setFilter] = useState<string>('semua');
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const state = await getChecklist('uncertainties_state');
        if (state) {
          setCheckedMap(state.checked);
        }
      } catch (err) {
        console.warn('Gagal memuat status verifikasi ketidakpastian:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleToggle = async (id: string) => {
    const next = { ...checkedMap, [id]: !checkedMap[id] };
    setCheckedMap(next);
    await saveChecklist({
      checklist_id: 'uncertainties_state',
      checked: next,
      user_items: [],
      hidden_items: [],
      updated_at: Date.now(),
    });
  };

  const filtered = DEFAULT_UNCERTAINTIES.filter((u) => {
    if (filter === 'semua') return true;
    return u.category === filter;
  });

  if (loading) {
    return <div className="p-8 text-center text-muted">Memuat data hal yang belum pasti...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">
            Hal yang Belum Pasti &amp; Verifikasi Mandiri
          </h1>
          <p className="text-xs text-muted">
            Daftar klausul seleksi yang masih bergantung pada pengumuman resmi tahunan instansi/BKN.
          </p>
        </div>
        <Button variant="outline" onClick={() => (window.location.hash = '#/simulasi')}>
          &larr; Lobi Simulasi
        </Button>
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {['semua', 'format_ujian', 'administrasi', 'skb', 'regulasi_ti'].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg border font-semibold capitalize ${
              filter === f
                ? 'bg-primary text-white border-primary'
                : 'bg-surface border-border text-muted hover:text-text'
            }`}
          >
            {f === 'semua' ? 'Semua Hal' : f.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Daftar Item */}
      <div className="space-y-4">
        {filtered.map((u) => {
          const isChecked = !!checkedMap[u.id];

          if (loading) {
            return (
              <div className="p-8 text-center text-muted">Memuat data hal yang belum pasti...</div>
            );
          }

          return (
            <div
              key={u.id}
              className={`card p-5 space-y-3 transition-colors ${
                isChecked ? 'bg-success-bg/15 border-success/40' : 'bg-surface'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="badge badge-warning text-[10px] uppercase font-bold">
                      {u.category.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-muted font-medium">
                      Status:{' '}
                      {u.status === 'belum_pasti'
                        ? '⚠️ Menunggu Regulasi Baru'
                        : '🔍 Cek Pengumuman Instansi'}
                    </span>
                  </div>
                  <h2 className="font-bold text-base text-text">{u.title}</h2>
                </div>

                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggle(u.id)}
                    className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                  />
                  <span className={isChecked ? 'text-success' : 'text-muted'}>
                    {isChecked ? 'Sudah Terverifikasi' : 'Tandai Selesai Cek'}
                  </span>
                </label>
              </div>

              <p className="text-xs text-text leading-relaxed">{u.description}</p>

              <div className="pt-2 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
                <span>
                  Rujukan Regulasi: <strong>{u.official_reference}</strong>
                </span>
                <a
                  href="https://sscasn.bkn.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  Buka Portal Resmi SSCASN &rarr;
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
