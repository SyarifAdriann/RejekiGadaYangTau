import { JSX } from 'preact';

export interface ChecklistItemProps {
  id: string;
  label: string;
  checked: boolean;
  notes?: string;
  isCustom?: boolean;
  onToggle: (id: string, checked: boolean) => void;
  onDelete?: (id: string) => void;
  className?: string;
}

export function ChecklistItem({
  id,
  label,
  checked,
  notes,
  isCustom = false,
  onToggle,
  onDelete,
  className = '',
}: ChecklistItemProps): JSX.Element {
  return (
    <div className={`checklist-item ${checked ? 'is-checked' : ''} ${className}`.trim()}>
      <label className="checklist-label">
        <input
          type="checkbox"
          id={`chk-${id}`}
          checked={checked}
          aria-checked={checked ? 'true' : 'false'}
          onChange={(e) => onToggle(id, (e.target as HTMLInputElement).checked)}
          className="checklist-checkbox"
        />
        <span className="checklist-text">{label}</span>
      </label>
      {notes && <p className="checklist-notes text-muted">{notes}</p>}
      {isCustom && onDelete && (
        <button
          type="button"
          onClick={() => onDelete(id)}
          aria-label={`Hapus item ${label}`}
          className="btn-icon-danger"
        >
          ✕
        </button>
      )}
    </div>
  );
}

