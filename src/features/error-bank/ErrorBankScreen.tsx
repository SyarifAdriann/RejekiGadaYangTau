import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getAllErrorBankItems, saveErrorBankItem } from '../../data/repositories';
import type { ErrorBankItem } from '../../schema/user-data';

export function ErrorBankScreen(): JSX.Element {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<ErrorBankItem[]>([]);
  const [filter, setFilter] = useState<'semua' | 'aktif' | 'dikuasai'>('aktif');
  const [noteEditId, setNoteEditId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    async function loadErrors() {
      try {
        setLoading(true);
        const errs = await getAllErrorBankItems();
        setItems(errs);
      } catch (err) {
        console.error('Gagal memuat bank kesalahan:', err);
      } finally {
        setLoading(false);
      }
    }
    loadErrors();
  }, []);

  async function handleSaveNote(questionId: string) {
    const item = items.find((i) => i.question_id === questionId);
    if (!item) return;
    const updated = { ...item, user_note: noteText.trim() || null };
    await saveErrorBankItem(updated);
    setItems((prev) => prev.map((i) => (i.question_id === questionId ? updated : i)));
    setNoteEditId(null);
  }

  const filteredItems = items.filter((it) => {
    if (filter === 'aktif') return it.status === 'aktif';
    if (filter === 'dikuasai') return it.status === 'dikuasai';
    return true;
  });

  if (loading) {
    return (
      <div className="container-app py-12 text-center text-muted">
        <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4" />
        <p>Memuat bank kesalahan...</p>
      </div>
    );
  }

  return (
    <div className="container-app py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Bank Kesalahan</h1>
          <p className="text-sm text-muted mt-1">
            Daftar butir soal yang pernah dijawab salah, ragu-ragu, atau melebihi batas waktu
            toleransi.
          </p>
        </div>
        <div className="flex border border-border rounded-xl p-1 bg-surface text-xs font-semibold">
          <button
            type="button"
            onClick={() => setFilter('aktif')}
            className={`px-3 py-1.5 rounded-lg transition ${
              filter === 'aktif' ? 'bg-primary text-white' : 'text-muted hover:text-text'
            }`}
          >
            Aktif ({items.filter((i) => i.status === 'aktif').length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('dikuasai')}
            className={`px-3 py-1.5 rounded-lg transition ${
              filter === 'dikuasai' ? 'bg-primary text-white' : 'text-muted hover:text-text'
            }`}
          >
            Dikuasai ({items.filter((i) => i.status === 'dikuasai').length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('semua')}
            className={`px-3 py-1.5 rounded-lg transition ${
              filter === 'semua' ? 'bg-primary text-white' : 'text-muted hover:text-text'
            }`}
          >
            Semua ({items.length})
          </button>
        </div>
      </div>

      {/* Daftar Butir Kesalahan */}
      {filteredItems.length === 0 ? (
        <div className="p-8 text-center text-xs text-muted border border-dashed border-border rounded-xl">
          Tidak ada butir kesalahan pada kategori ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.question_id}
              className="p-5 rounded-2xl bg-surface border border-border space-y-3"
            >
              <div className="flex justify-between items-start gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                    {item.subtest ?? 'SKD'} • {item.topic_id}
                  </span>
                  <div className="text-sm font-semibold text-text mt-0.5">
                    Soal ID: <code className="text-primary">{item.question_id}</code>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    item.status === 'dikuasai'
                      ? 'bg-success/15 text-success'
                      : 'bg-danger/15 text-danger'
                  }`}
                >
                  {item.status.toUpperCase()}
                </span>
              </div>

              {/* Badges Alasan */}
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {item.wrong_count > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-danger/10 text-danger border border-danger/20">
                    Salah: {item.wrong_count}x
                  </span>
                )}
                {item.doubt_count > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-warning/10 text-warning border border-warning/20">
                    Ragu: {item.doubt_count}x
                  </span>
                )}
                {item.slow_count > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-muted/10 text-muted border border-border">
                    Lambat: {item.slow_count}x
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                  Streak Benar: {item.correct_streak}x
                </span>
              </div>

              {/* Catatan Pengguna */}
              <div className="pt-2 border-t border-border/50 text-xs">
                {noteEditId === item.question_id ? (
                  <div className="space-y-2">
                    <textarea
                      value={noteText}
                      onInput={(e) => setNoteText((e.target as HTMLTextAreaElement).value)}
                      placeholder="Tuliskan catatan refleksi atau cara menghafal..."
                      className="w-full p-2 rounded-lg border border-border bg-background text-text text-xs outline-none focus:border-primary"
                      rows={2}
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setNoteEditId(null)}
                        className="px-2.5 py-1 rounded-md text-[11px] text-muted hover:text-text"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveNote(item.question_id)}
                        className="px-2.5 py-1 rounded-md bg-primary text-white text-[11px] font-semibold"
                      >
                        Simpan Catatan
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center text-muted text-[11px]">
                    <span>
                      {item.user_note ? (
                        <span className="italic text-text">"{item.user_note}"</span>
                      ) : (
                        'Belum ada catatan pribadi.'
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setNoteEditId(item.question_id);
                        setNoteText(item.user_note ?? '');
                      }}
                      className="text-primary hover:underline font-semibold"
                    >
                      {item.user_note ? 'Edit' : '+ Catatan'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
