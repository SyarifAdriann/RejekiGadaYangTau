import { JSX } from 'preact';
import { useState, useEffect, useRef } from 'preact/hooks';
import MiniSearch from 'minisearch';
import { contentClient } from '../../content-loader/client';
import {
  normalizeSearchQuery,
  highlightSnippet,
  groupSearchResultsByModule,
  SearchHitItem,
} from '../../engine/search-helper';
import { getAllBookmarks, toggleBookmark, getAllNotes, deleteNote } from '../../data/repositories';
import type { BookmarkRecord, NoteRecord } from '../../schema/user-data';
import { Button } from '../../ui/Button';
import { ContentHtml } from '../../ui/ContentHtml';

type SearchTab = 'pencarian' | 'bookmark' | 'catatan';

export function SearchScreen(): JSX.Element {
  const [activeTab, setActiveTab] = useState<SearchTab>('pencarian');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchHitItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [isIndexLoaded, setIsIndexLoaded] = useState(false);
  const miniSearchRef = useRef<MiniSearch | null>(null);

  // Data tersimpan
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Inisialisasi indeks MiniSearch secara malas (lazy)
  useEffect(() => {
    async function loadIndex() {
      try {
        const raw = await contentClient.getSearchIndex();
        const jsonStr = typeof raw === 'string' ? raw : JSON.stringify(raw);
        const ms = MiniSearch.loadJSON(jsonStr, {
          fields: ['title', 'text'],
          storeFields: ['title', 'module_id', 'topic_id', 'kind'],
          searchOptions: {
            prefix: true,
            fuzzy: 0.2,
          },
        });
        miniSearchRef.current = ms;
        setIsIndexLoaded(true);
      } catch (err) {
        console.warn('Gagal memuat MiniSearch offline index:', err);
      }
    }

    if (activeTab === 'pencarian' && !miniSearchRef.current) {
      loadIndex();
    }
  }, [activeTab]);

  // Muat data bookmark dan catatan saat tab berpindah
  useEffect(() => {
    async function loadSaved() {
      if (activeTab === 'bookmark') {
        setLoadingData(true);
        const b = await getAllBookmarks();
        setBookmarks(b);
        setLoadingData(false);
      } else if (activeTab === 'catatan') {
        setLoadingData(true);
        const n = await getAllNotes();
        setNotes(n);
        setLoadingData(false);
      }
    }
    loadSaved();
  }, [activeTab]);

  // Handle pencarian
  useEffect(() => {
    const cleanQ = normalizeSearchQuery(query);
    if (!cleanQ || cleanQ.length < 2) {
      setResults([]);
      return;
    }

    if (!miniSearchRef.current) {
      return;
    }

    setSearching(true);
    try {
      const searchRes = miniSearchRef.current.search(cleanQ, {
        prefix: true,
        fuzzy: 0.2,
      });

      const mapped: SearchHitItem[] = searchRes.slice(0, 30).map((r) => {
        const title = (r.title as string) || '';
        const kind = (r.kind as string) || 'konten';
        const modId = (r.module_id as string) || kind;
        return {
          id: r.id,
          title,
          scope: kind,
          module_id: modId,
          topic_id: r.topic_id as string | undefined,
          snippet: highlightSnippet(title, cleanQ),
          score: r.score,
        };
      });

      setResults(mapped);
    } catch (e) {
      console.warn('Kesalahan pencarian:', e);
    } finally {
      setSearching(false);
    }
  }, [query, isIndexLoaded]);

  const handleRemoveBookmark = async (b: BookmarkRecord) => {
    await toggleBookmark(b.type, b.id);
    setBookmarks((prev) => prev.filter((item) => !(item.type === b.type && item.id === b.id)));
  };

  const handleDeleteNote = async (id: string) => {
    await deleteNote(id);
    setNotes((prev) => prev.filter((n) => n.note_id !== id));
  };

  const groupedResults = groupSearchResultsByModule(results);

  return (
    <div className="container-app py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Pencarian & Konten Tersimpan (F-16)</h1>
          <p className="text-sm text-muted mt-1">
            Cari materi, bank soal, lab praktik, dan regulasi secara instan 100% offline di
            perangkatmu.
          </p>
        </div>
      </div>

      {/* Tab Navigasi */}
      <div className="flex border-b border-border text-sm">
        <button
          type="button"
          onClick={() => setActiveTab('pencarian')}
          className={`px-4 py-2.5 font-semibold border-b-2 transition ${
            activeTab === 'pencarian'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted hover:text-text'
          }`}
        >
          🔍 Pencarian Konten
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('bookmark')}
          className={`px-4 py-2.5 font-semibold border-b-2 transition ${
            activeTab === 'bookmark'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted hover:text-text'
          }`}
        >
          🔖 Bookmark ({bookmarks.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('catatan')}
          className={`px-4 py-2.5 font-semibold border-b-2 transition ${
            activeTab === 'catatan'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted hover:text-text'
          }`}
        >
          📝 Catatan ({notes.length})
        </button>
      </div>

      {/* Tab: Pencarian Konten */}
      {activeTab === 'pencarian' && (
        <div className="space-y-6">
          <div className="relative">
            <input
              type="search"
              aria-label="Cari materi pembelajaran, lab, atau istilah"
              placeholder="Ketik kata kunci (mis. 'subnetting', 'SPBE', 'pancasila', 'docker', 'integritas')..."
              value={query}
              onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
              className="w-full p-3.5 pl-4 rounded-xl border border-border bg-surface text-text text-sm font-medium focus:border-primary outline-none transition shadow-sm"
              autoFocus
            />
          </div>

          {searching ? (
            <div className="p-8 text-center text-muted">Mencari di indeks offline...</div>
          ) : query.trim().length >= 2 && results.length === 0 ? (
            <div className="card p-8 text-center text-muted">
              Tidak ditemukan hasil untuk kata kunci "<strong>{query}</strong>". Coba istilah atau
              singkatan lain.
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-6">
              <div className="text-xs text-muted">
                Ditemukan {results.length} hasil pencarian offline:
              </div>

              {groupedResults.map((group) => (
                <div key={group.module_id} className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted border-b border-border pb-1">
                    Modul / Kategori: {group.module_title.toUpperCase()} ({group.items.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {group.items.map((item) => {
                      let href = '#/belajar';
                      if (item.scope === 'topik' && item.module_id && item.topic_id) {
                        href = `#/belajar/${item.module_id}/${item.topic_id}`;
                      } else if (item.scope === 'lab') {
                        href = `#/labs`;
                      } else if (item.scope === 'glosarium' || item.scope === 'faq') {
                        href = `#/glosarium`;
                      }

                      return (
                        <a
                          key={item.id}
                          href={href}
                          className="card p-3.5 bg-surface hover:border-primary transition rounded-xl border border-border block space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="badge badge-sm uppercase text-[10px] font-mono">
                              {item.scope}
                            </span>
                            <span className="text-[11px] text-primary font-semibold">Buka →</span>
                          </div>
                          <ContentHtml
                            html={item.snippet || item.title}
                            className="font-semibold text-sm text-text"
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-muted text-xs">
              Masukkan minimal 2 karakter untuk mencari materi secara offline di seluruh modul,
              soal, lab, dan glosarium.
            </div>
          )}
        </div>
      )}

      {/* Tab: Bookmark */}
      {activeTab === 'bookmark' && (
        <div>
          {loadingData ? (
            <div className="p-8 text-center text-muted">Memuat bookmark...</div>
          ) : bookmarks.length === 0 ? (
            <div className="card p-8 text-center text-muted text-xs">
              Kamu belum menyimpan bookmark apa pun. Klik ikon bookmark pada halaman materi atau
              soal untuk menyimpannya di sini.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {bookmarks.map((b) => (
                <div
                  key={`${b.type}-${b.id}`}
                  className="card p-4 bg-surface border border-border rounded-xl flex items-center justify-between"
                >
                  <div>
                    <span className="badge badge-sm uppercase text-[10px] font-mono">{b.type}</span>
                    <h3 className="font-semibold text-sm text-text mt-1">{b.id}</h3>
                    <span className="text-[10px] text-muted">
                      Disimpan: {new Date(b.created_at).toLocaleDateString('id-ID')}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    className="text-xs"
                    onClick={() => handleRemoveBookmark(b)}
                  >
                    Hapus
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Catatan Pribadi */}
      {activeTab === 'catatan' && (
        <div>
          {loadingData ? (
            <div className="p-8 text-center text-muted">Memuat catatan...</div>
          ) : notes.length === 0 ? (
            <div className="card p-8 text-center text-muted text-xs">
              Belum ada catatan belajar pribadi. Kamu dapat menulis catatan saat mempelajari topik
              materi.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((n) => (
                <div
                  key={n.note_id}
                  className="card p-4 bg-surface border border-border rounded-xl space-y-2 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="badge badge-sm font-mono text-[10px]">
                        {n.topic_id ?? 'Umum'}
                      </span>
                      <span className="text-[10px] text-muted">
                        {new Date(n.updated_at).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                    <p className="text-xs text-text mt-2 whitespace-pre-wrap leading-relaxed">
                      {n.text}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-border flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleDeleteNote(n.note_id)}
                      className="text-danger hover:underline text-xs"
                    >
                      Hapus Catatan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
