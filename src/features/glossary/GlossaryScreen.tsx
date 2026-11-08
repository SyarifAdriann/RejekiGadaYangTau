import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';

interface GlossaryEntry {
  term_id: string;
  term: string;
  definition: string;
  module_id?: string;
  source_chapter?: string;
}

interface FaqEntry {
  faq_id: string;
  question: string;
  answer: string;
  category?: string;
}

export function GlossaryScreen(): JSX.Element {
  const [glossary, setGlossary] = useState<GlossaryEntry[]>([]);
  const [faq, setFaq] = useState<FaqEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'glosarium' | 'faq'>('glosarium');
  const [searchFilter, setSearchFilter] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const meta = await contentClient.getMeta();
        setGlossary((meta.glossary as GlossaryEntry[]) || []);
        setFaq((meta.faq as FaqEntry[]) || []);
      } catch (err) {
        setError((err as Error).message || 'Gagal memuat glosarium dan FAQ.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const cleanFilter = searchFilter.trim().toLowerCase();

  const filteredGlossary = glossary.filter(
    (g) =>
      g.term.toLowerCase().includes(cleanFilter) ||
      g.definition.toLowerCase().includes(cleanFilter)
  );

  const filteredFaq = faq.filter(
    (f) =>
      f.question.toLowerCase().includes(cleanFilter) ||
      f.answer.toLowerCase().includes(cleanFilter)
  );

  return (
    <div className="container-app py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Glosarium Istilah & FAQ CPNS (F-21)</h1>
          <p className="text-sm text-muted mt-1">
            Kamus istilah teknis, singkatan regulasi ASN/SPBE/TIK, dan tanya-jawab umum seleksi CPNS.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-danger/10 border border-danger text-danger text-sm">
          {error}
        </div>
      )}

      {/* Tab Navigasi */}
      <div className="flex border-b border-border text-sm">
        <button
          type="button"
          onClick={() => {
            setActiveTab('glosarium');
            setSearchFilter('');
          }}
          className={`px-4 py-2.5 font-semibold border-b-2 transition ${
            activeTab === 'glosarium'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted hover:text-text'
          }`}
        >
          📖 Glosarium Istilah ({glossary.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('faq');
            setSearchFilter('');
          }}
          className={`px-4 py-2.5 font-semibold border-b-2 transition ${
            activeTab === 'faq'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted hover:text-text'
          }`}
        >
          ❓ Tanya Jawab (FAQ) ({faq.length})
        </button>
      </div>

      {/* Kotak Filter Pencarian */}
      <div>
        <input
          type="search"
          placeholder={`Saring ${activeTab === 'glosarium' ? 'istilah atau definisi...' : 'pertanyaan FAQ...'}`}
          value={searchFilter}
          onInput={(e) => setSearchFilter((e.target as HTMLInputElement).value)}
          className="w-full p-3 rounded-xl border border-border bg-surface text-text text-xs outline-none focus:border-primary transition"
        />
      </div>

      {loading ? (
        <div className="p-8 text-center text-muted">Memuat referensi glosarium...</div>
      ) : activeTab === 'glosarium' ? (
        <div className="space-y-4">
          {filteredGlossary.length === 0 ? (
            <div className="card p-8 text-center text-muted text-xs">
              Tidak ada istilah glosarium yang cocok dengan "{searchFilter}".
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredGlossary.map((item) => (
                <div
                  key={item.term_id}
                  className="card p-4 bg-surface border border-border rounded-xl space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-text">{item.term}</span>
                      {item.module_id && (
                        <span className="badge badge-sm uppercase text-[10px] font-mono">
                          {item.module_id}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted leading-relaxed pt-1">
                      {item.definition}
                    </p>
                  </div>
                  {item.source_chapter && (
                    <div className="text-[10px] text-muted pt-2 border-t border-border">
                      Referensi: Research Pack {item.source_chapter}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredFaq.length === 0 ? (
            <div className="card p-8 text-center text-muted text-xs">
              Tidak ada pertanyaan yang cocok dengan "{searchFilter}".
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaq.map((item) => (
                <div
                  key={item.faq_id}
                  className="card p-4 bg-surface border border-border rounded-xl space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-text">
                      Q: {item.question}
                    </h3>
                    {item.category && (
                      <span className="badge badge-sm text-[10px] uppercase font-mono">
                        {item.category}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted leading-relaxed pt-1 border-t border-border mt-2">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
