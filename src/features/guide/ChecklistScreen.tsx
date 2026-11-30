import { JSX } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { contentClient } from '../../content-loader/client';
import type { ChecklistTemplate } from '../../schema/content';
import { getChecklist, saveChecklist } from '../../data/repositories';
import type { ChecklistState } from '../../schema/user-data';
import { ChecklistItem } from '../../ui/ChecklistItem';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';

export interface ChecklistScreenProps {
  checklistId: string;
}

export function ChecklistScreen({ checklistId }: ChecklistScreenProps): JSX.Element {
  const [template, setTemplate] = useState<ChecklistTemplate | null>(null);
  const [state, setState] = useState<ChecklistState>({
    checklist_id: checklistId,
    checked: {},
    user_items: [],
    hidden_items: [],
    updated_at: Date.now(),
  });
  const [newItemText, setNewItemText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const meta = await contentClient.getMeta();
        const checklists = (meta.checklists as ChecklistTemplate[]) || [];
        const tpl = checklists.find((c) => c.checklist_id === checklistId) || null;
        setTemplate(tpl);

        const saved = await getChecklist(checklistId);
        if (saved) {
          setState(saved);
        }
      } catch (err) {
        console.error('Gagal memuat checklist:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [checklistId]);

  const handleToggle = async (itemId: string, checked: boolean) => {
    const nextChecked = { ...state.checked, [itemId]: checked };
    const nextState: ChecklistState = {
      ...state,
      checked: nextChecked,
      updated_at: Date.now(),
    };
    setState(nextState);
    await saveChecklist(nextState);
  };

  const handleToggleUserItem = async (itemId: string, checked: boolean) => {
    const nextUserItems = state.user_items.map((it) =>
      it.item_id === itemId ? { ...it, checked } : it
    );
    const nextState: ChecklistState = {
      ...state,
      user_items: nextUserItems,
      updated_at: Date.now(),
    };
    setState(nextState);
    await saveChecklist(nextState);
  };

  const handleAddUserItem = async () => {
    if (!newItemText.trim()) return;
    const randomUuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });

    const newItem = {
      item_id: randomUuid,
      text: newItemText.trim(),
      checked: false,
    };

    const nextState: ChecklistState = {
      ...state,
      user_items: [...state.user_items, newItem],
      updated_at: Date.now(),
    };
    setState(nextState);
    setNewItemText('');
    await saveChecklist(nextState);
  };

  const handleDeleteUserItem = async (itemId: string) => {
    const nextUserItems = state.user_items.filter((it) => it.item_id !== itemId);
    const nextState: ChecklistState = {
      ...state,
      user_items: nextUserItems,
      updated_at: Date.now(),
    };
    setState(nextState);
    await saveChecklist(nextState);
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p>Memuat checklist...</p>
      </div>
    );
  }

  const items = template?.items || [];
  const totalStandard = items.length;
  const checkedStandard = items.filter((it) => Boolean(state.checked[it.item_id])).length;
  const totalUser = state.user_items.length;
  const checkedUser = state.user_items.filter((it) => it.checked).length;

  const totalCount = totalStandard + totalUser;
  const completedCount = checkedStandard + checkedUser;

  return (
    <div className="checklist-container space-y-6 max-w-3xl mx-auto pb-12">
      <div className="text-sm text-muted">
        <a href="#/panduan" className="hover:underline">
          Panduan
        </a>
        <span className="mx-2">/</span>
        <span className="text-text font-medium">{template?.title || checklistId}</span>
      </div>

      <div>
        <h1 className="text-2xl font-bold">{template?.title || checklistId}</h1>
        {template?.warning_text && (
          <p className="text-sm text-muted mt-1">{template.warning_text}</p>
        )}
      </div>

      {/* R-15 Disclaimer Banner */}
      <div className="p-4 rounded border-warning bg-warning-bg flex items-start gap-3">
        <span className="text-xl" aria-hidden="true">
          ⚠️
        </span>
        <div className="text-xs text-text">
          <strong>Perhatian:</strong> Setiap instansi pembuka formasi dapat memiliki format, ukuran
          berkas, atau persyaratan surat pernyataan khusus tambahan.{' '}
          <strong>
            Selalu ikuti dan cocokkan dengan pengumuman resmi instansi yang kamu lamar.
          </strong>
        </div>
      </div>

      {/* Progress Bar */}
      <Card className="p-4">
        <div className="flex justify-between items-center text-sm font-semibold mb-2">
          <span>Kelengkapan Berkas:</span>
          <span>
            {completedCount} dari {totalCount} selesai (
            {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%)
          </span>
        </div>
        <div className="w-full bg-surface-2 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-primary h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
          />
        </div>
      </Card>

      {/* Daftar Item Standar */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold">Daftar Dokumen Standar</h2>
        <div className="space-y-2">
          {items.map((it) => (
            <Card key={it.item_id} className="p-3">
              <ChecklistItem
                id={it.item_id}
                label={it.text}
                checked={Boolean(state.checked[it.item_id])}
                notes={it.note ?? undefined}
                onToggle={handleToggle}
              />
            </Card>
          ))}
        </div>
      </section>

      {/* Item Tambahan Pengguna */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold">Catatan / Dokumen Tambahan Pribadi</h2>
        {state.user_items.length > 0 && (
          <div className="space-y-2 mb-4">
            {state.user_items.map((it) => (
              <Card key={it.item_id} className="p-3">
                <ChecklistItem
                  id={it.item_id}
                  label={it.text}
                  checked={it.checked}
                  isCustom
                  onToggle={handleToggleUserItem}
                  onDelete={handleDeleteUserItem}
                />
              </Card>
            ))}
          </div>
        )}

        {/* Input Tambah Item Baru */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Tambah dokumen/catatan tambahan..."
            value={newItemText}
            onInput={(e) => setNewItemText((e.target as HTMLInputElement).value)}
            className="form-control flex-1"
          />
          <Button onClick={handleAddUserItem} disabled={!newItemText.trim()}>
            + Tambah
          </Button>
        </div>
      </section>
    </div>
  );
}
