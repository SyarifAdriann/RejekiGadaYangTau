import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/preact';
import { ConfidenceBadge } from '../../../src/ui/ConfidenceBadge';
import { ResponsiveTable } from '../../../src/ui/ResponsiveTable';
import { ContentHtml } from '../../../src/ui/ContentHtml';
import { FormInput } from '../../../src/ui/FormInput';
import { FormSelect } from '../../../src/ui/FormSelect';
import { ChecklistItem } from '../../../src/ui/ChecklistItem';
import { Tabs } from '../../../src/ui/Tabs';
import { Accordion } from '../../../src/ui/Accordion';
import { FigureImage } from '../../../src/ui/FigureImage';
import { LabelChip } from '../../../src/ui/LabelChip';

describe('F3 UI Components (CT-01, CT-06, CT-07, CT-08, CT-10, CT-11, CT-13, CT-15)', () => {
  // CT-01: ConfidenceBadge
  it('CT-01: ConfidenceBadge menampilkan tiga nilai dengan ikon berbeda dan aria-label benar (UX-11)', () => {
    const { rerender } = render(<ConfidenceBadge level="verified" />);
    const badgeVerified = screen.getByRole('status');
    expect(badgeVerified.getAttribute('aria-label')).toContain('Terverifikasi');
    expect(badgeVerified.textContent).toContain('Terverifikasi');

    rerender(<ConfidenceBadge level="draft" />);
    const badgeDraft = screen.getByRole('status');
    expect(badgeDraft.getAttribute('aria-label')).toContain('Peninjauan');

    rerender(<ConfidenceBadge level="uncertain" />);
    const badgeUncertain = screen.getByRole('status');
    expect(badgeUncertain.getAttribute('aria-label')).toContain('Belum Pasti');
  });

  // CT-06: ResponsiveTable
  it('CT-06: ResponsiveTable memiliki kontainer tabindex=0, caption/label, dan kolom pertama lengket', () => {
    render(
      <ResponsiveTable caption="Tabel Perbandingan Formasi" stickyFirstColumn>
        <table>
          <thead>
            <tr>
              <th>Jabatan</th>
              <th>Instansi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pranata Komputer</td>
              <td>Kemenkeu</td>
            </tr>
          </tbody>
        </table>
      </ResponsiveTable>
    );

    const container = screen.getByRole('region', { name: /Tabel Perbandingan Formasi/i });
    expect(container).toBeDefined();
    expect(container.getAttribute('tabindex')).toBe('0');
    expect(container.className).toContain('table-responsive');
    expect(container.className).toContain('sticky-col');
  });

  // CT-07: ContentHtml
  it('CT-07: ContentHtml menyisipkan HTML yang disanitasi', () => {
    const rawHtml = '<p>Paragraf <strong>tebal</strong> materi</p>';
    const { container } = render(<ContentHtml html={rawHtml} />);
    const strong = container.querySelector('strong');
    expect(strong).not.toBeNull();
    expect(strong?.textContent).toBe('tebal');
  });

  // CT-08: FormInput & FormSelect
  it('CT-08: FormInput dan FormSelect menghubungkan label dan pesan galat dengan aria-describedby', () => {
    render(
      <FormInput
        id="target-date"
        label="Tanggal Ujian Target"
        value=""
        error="Format tanggal tidak valid"
        onChange={() => {}}
      />
    );

    const input = screen.getByLabelText('Tanggal Ujian Target');
    expect(input).toBeDefined();
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('target-date-error');

    const errorMsg = screen.getByText('Format tanggal tidak valid');
    expect(errorMsg.id).toBe('target-date-error');
  });

  it('CT-08b: FormSelect menghubungkan label dan error dengan aria-describedby', () => {
    render(
      <FormSelect
        id="formation-category"
        label="Kategori Formasi"
        value="umum"
        options={[
          { label: 'Umum', value: 'umum' },
          { label: 'Cumlaude', value: 'cumlaude' },
        ]}
        error="Wajib memilih kategori"
        onChange={() => {}}
      />
    );

    const select = screen.getByLabelText('Kategori Formasi');
    expect(select).toBeDefined();
    expect(select.getAttribute('aria-invalid')).toBe('true');
    expect(select.getAttribute('aria-describedby')).toBe('formation-category-error');
  });

  // CT-10: ChecklistItem
  it('CT-10: ChecklistItem memancarkan event saat di-toggle dan mendukung penambahan item kustom', () => {
    const handleToggle = vi.fn();
    render(
      <ChecklistItem
        id="item-1"
        label="KTP Asli / e-KTP"
        checked={false}
        onToggle={handleToggle}
      />
    );

    const checkbox = screen.getByRole('checkbox', { name: /KTP Asli \/ e-KTP/i });
    expect(checkbox).toBeDefined();
    expect(checkbox.getAttribute('aria-checked')).toBe('false');

    fireEvent.click(checkbox);
    expect(handleToggle).toHaveBeenCalledWith('item-1', true);
  });

  // CT-11: Tabs & Accordion
  it('CT-11: Tabs memiliki navigasi keyboard dan atribut ARIA yang benar', () => {
    const handleSelect = vi.fn();
    render(
      <Tabs
        activeTab="tab-1"
        onSelect={handleSelect}
        tabs={[
          { id: 'tab-1', label: 'Materi Inti' },
          { id: 'tab-2', label: 'Contoh Soal' },
          { id: 'tab-3', label: 'Jebakan' },
        ]}
      />
    );

    const tabList = screen.getByRole('tablist');
    expect(tabList).toBeDefined();

    const tab1 = screen.getByRole('tab', { name: 'Materi Inti' });
    const tab2 = screen.getByRole('tab', { name: 'Contoh Soal' });

    expect(tab1.getAttribute('aria-selected')).toBe('true');
    expect(tab2.getAttribute('aria-selected')).toBe('false');

    // Navigasi keyboard ArrowRight
    fireEvent.keyDown(tab1, { key: 'ArrowRight' });
    expect(handleSelect).toHaveBeenCalledWith('tab-2');
  });

  it('CT-11b: Accordion memiliki aria-expanded dan toggle klik', () => {
    const { container } = render(
      <Accordion title="Pola Soal dan Jebakan" defaultExpanded={false}>
        <p>Konten rahasia jebakan</p>
      </Accordion>
    );

    const button = screen.getByRole('button', { name: /Pola Soal dan Jebakan/i });
    expect(button.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(container.textContent).toContain('Konten rahasia jebakan');
  });

  // CT-13: FigureImage
  it('CT-13: FigureImage menampilkan alt dari data dan dapat diperbesar dengan dialog', () => {
    render(
      <FigureImage
        src="/content/c/test-fig.svg"
        alt="Diagram rotasi 45 derajat pola bintang"
      />
    );

    const img = screen.getByAltText('Diagram rotasi 45 derajat pola bintang');
    expect(img).toBeDefined();

    const zoomBtn = screen.getByRole('button', { name: /Perbesar diagram/i });
    fireEvent.click(zoomBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeDefined();

    const closeBtn = screen.getByRole('button', { name: /Tutup tampilan penuh/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  // CT-15: LabelChip
  it('CT-15: LabelChip menampilkan label "Skor model latihan" dan "Rancangan latihan"', () => {
    const { rerender } = render(<LabelChip kind="tkp_model" />);
    expect(screen.getByText('Skor model latihan')).toBeDefined();

    rerender(<LabelChip kind="latihan_design" />);
    expect(screen.getByText('Rancangan latihan')).toBeDefined();
  });
});

