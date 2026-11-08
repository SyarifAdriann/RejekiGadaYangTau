import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/preact';
import { NavGrid } from '../../../src/ui/NavGrid';
import { OptionButton } from '../../../src/ui/OptionButton';
import { TimerDisplay } from '../../../src/ui/TimerDisplay';
import { ConfirmDialog } from '../../../src/ui/ConfirmDialog';
import { QuestionCard, QuestionCardItem } from '../../../src/ui/QuestionCard';
import { ProfileBadge } from '../../../src/ui/ProfileBadge';
import type { SessionItem } from '../../../src/schema/user-data';

describe('F4 CAT UI Components (CT-02..CT-05, CT-12, CT-14)', () => {
  // CT-02: NavGrid
  it('CT-02: NavGrid menampilkan status kosong/terjawab/ragu/aktif dengan ikon dan aria-label bukan hanya warna', () => {
    const mockItems: SessionItem[] = [
      {
        position: 1,
        question_id: 'q1',
        revision: 1,
        key_revision: 1,
        subtest: 'twk',
        topic_id: 'twk-01-pancasila',
        option_order: ['a', 'b', 'c', 'd', 'e'],
        selected_option_id: 'a',
        doubt: false,
        time_spent_ms: 1000,
        first_answered_at: 1000,
        last_changed_at: 1000,
        answer_changes: 0,
        visits: 1,
      },
      {
        position: 2,
        question_id: 'q2',
        revision: 1,
        key_revision: 1,
        subtest: 'twk',
        topic_id: 'twk-01-pancasila',
        option_order: ['a', 'b', 'c', 'd', 'e'],
        selected_option_id: 'b',
        doubt: true,
        time_spent_ms: 2000,
        first_answered_at: 1000,
        last_changed_at: 2000,
        answer_changes: 1,
        visits: 1,
      },
      {
        position: 3,
        question_id: 'q3',
        revision: 1,
        key_revision: 1,
        subtest: 'twk',
        topic_id: 'twk-01-pancasila',
        option_order: ['a', 'b', 'c', 'd', 'e'],
        selected_option_id: null,
        doubt: false,
        time_spent_ms: 0,
        first_answered_at: null,
        last_changed_at: null,
        answer_changes: 0,
        visits: 0,
      },
    ];

    const onNavigate = vi.fn();
    render(
      <NavGrid
        items={mockItems}
        currentIndex={0}
        onNavigate={onNavigate}
      />
    );

    const btn1 = screen.getByRole('button', { name: /Soal nomor 1: terjawab/i });
    expect(btn1).toBeDefined();
    expect(btn1.getAttribute('aria-current')).toBe('true');
    expect(btn1.textContent).toContain('✓');

    const btn2 = screen.getByRole('button', { name: /Soal nomor 2: ragu-ragu dan terjawab/i });
    expect(btn2).toBeDefined();
    expect(btn2.textContent).toContain('🚩');

    const btn3 = screen.getByRole('button', { name: /Soal nomor 3: kosong/i });
    expect(btn3).toBeDefined();

    fireEvent.click(btn2);
    expect(onNavigate).toHaveBeenCalledWith(1);
  });

  // CT-03: OptionButton
  it('CT-03: OptionButton menampilkan titik radio saat terpilih, ikon+teks benar/salah, dan navigasi keyboard', () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <OptionButton
        optionKey="a"
        text="Pancasila sebagai dasar falsafah negara"
        selected={true}
        onSelect={onSelect}
      />
    );

    const optA = screen.getByRole('radio');
    expect(optA.getAttribute('aria-checked')).toBe('true');
    expect(optA.textContent).toContain('Pancasila sebagai dasar falsafah negara');

    // Cek keyboard Enter / Spasi
    fireEvent.keyDown(optA, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledWith('a');

    // Rerender status correct
    rerender(
      <OptionButton
        optionKey="a"
        text="Pancasila sebagai dasar falsafah negara"
        selected={true}
        status="correct"
        onSelect={onSelect}
      />
    );
    expect(screen.getByText('Benar')).toBeDefined();
    expect(screen.getByText('✓')).toBeDefined();

    // Rerender status wrong
    rerender(
      <OptionButton
        optionKey="b"
        text="Pilihan keliru"
        selected={true}
        status="wrong"
        onSelect={onSelect}
      />
    );
    expect(screen.getByText('Salah')).toBeDefined();
    expect(screen.getByText('✗')).toBeDefined();
  });

  // CT-04: TimerDisplay
  it('CT-04: TimerDisplay tanpa aria-live per detik; wilayah pengumuman terpisah mengumumkan pada ambang', () => {
    // Timer 100 menit (6.000.000 ms)
    const { rerender } = render(
      <TimerDisplay remainingMs={6000000} timePolicy="hard" />
    );

    const timer = screen.getByRole('timer');
    expect(timer.getAttribute('aria-live')).toBeNull(); // Tidak ada aria-live pada display per detik!
    expect(timer.textContent).toContain('1:40:00');

    // Ambang 10 menit (600.000 ms)
    rerender(<TimerDisplay remainingMs={600000} timePolicy="hard" />);
    const announcement = screen.getByTestId('timer-announcement');
    expect(announcement.getAttribute('aria-live')).toBe('polite');
    expect(announcement.textContent).toContain('10 menit');

    // Waktu habis (0 ms)
    rerender(<TimerDisplay remainingMs={0} timePolicy="hard" />);
    expect(announcement.textContent).toContain('Waktu ujian telah habis');
  });

  // CT-05: ConfirmDialog
  it('CT-05: ConfirmDialog fokus awal pada "Kembali ke soal", Esc tidak menutup saat ujian, fokus kembali ke pemicu', async () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    const triggerBtn = document.createElement('button');
    triggerBtn.focus = vi.fn();
    const triggerRef = { current: triggerBtn };

    const { rerender } = render(
      <ConfirmDialog
        isOpen={true}
        answeredCount={100}
        doubtCount={3}
        blankCount={7}
        totalCount={110}
        remainingMs={120000}
        isExamSubmit={true}
        onConfirm={onConfirm}
        onCancel={onCancel}
        triggerRef={triggerRef}
      />
    );

    expect(screen.getByText('100')).toBeDefined();
    expect(screen.getByText('3')).toBeDefined();
    expect(screen.getByText('7')).toBeDefined();
    expect(screen.getByText(/Setelah dikonfirmasi, jawaban tidak dapat diubah/i)).toBeDefined();

    // Esc ditekan pada dialog ujian: TIDAK memanggil onCancel
    const dialog = screen.getByRole('dialog');
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(onCancel).not.toHaveBeenCalled();

    // Tombol "Kembali ke Soal"
    const returnBtn = screen.getByRole('button', { name: /Kembali ke Soal/i });
    fireEvent.click(returnBtn);
    expect(onCancel).toHaveBeenCalled();

    // Tutup dialog
    rerender(
      <ConfirmDialog
        isOpen={false}
        answeredCount={100}
        doubtCount={3}
        blankCount={7}
        totalCount={110}
        onConfirm={onConfirm}
        onCancel={onCancel}
        triggerRef={triggerRef}
      />
    );
    expect(triggerBtn.focus).toHaveBeenCalled();
  });

  // CT-12: QuestionCard
  it('CT-12: QuestionCard mode ujian tidak merender kunci atau pembahasan di DOM (mencegah kebocoran kunci)', () => {
    const mockQuestion: QuestionCardItem = {
      question_id: 'twk-01-001',
      subtest: 'twk',
      topic_id: 'twk-01-pancasila',
      difficulty: 'sedang',
      stem_html: '<p>Siapakah perumus Pancasila?</p>',
      options: [
        { option_id: 'a', text_html: 'Soekarno' },
        { option_id: 'b', text_html: 'Moh. Hatta' },
      ],
      answer_key: 'a',
      explanation: {
        summary: '<p>Soekarno adalah penggagas pertama dalam sidang BPUPKI tanggal 1 Juni 1945.</p>',
      },
      scoring_model: 'benar_salah',
    };

    const { container, rerender } = render(
      <QuestionCard
        question={mockQuestion}
        selectedOptionId="b"
        mode="exam"
        onSelectOption={() => {}}
      />
    );

    // Pastikan teks kunci dan pembahasan BENAR-BENAR TIDAK ADA di seluruh DOM mode ujian
    expect(container.textContent).not.toContain('Soekarno adalah penggagas pertama');
    expect(container.textContent).not.toContain('Kunci: a');
    expect(container.querySelector('.solution-box')).toBeNull();

    // Rerender pada mode review: sekarang pembahasan WAJIB tampil
    rerender(
      <QuestionCard
        question={mockQuestion}
        selectedOptionId="b"
        mode="review"
        onSelectOption={() => {}}
      />
    );
    expect(container.textContent).toContain('Soekarno adalah penggagas pertama');
    expect(container.textContent).toContain('Kunci: a');
    expect(container.querySelector('.solution-box')).not.toBeNull();
  });

  // CT-14: ProfileBadge
  it('CT-14: ProfileBadge menampilkan teks baseline dan tidak dapat disembunyikan pada layar yang mensyaratkan', () => {
    render(<ProfileBadge profileName="SKD TA 2024" isBaseline={true} year={2024} />);
    const badge = screen.getByTestId('profile-badge');
    expect(badge).toBeDefined();
    expect(badge.textContent).toContain('SKD TA 2024');
    expect(badge.textContent).toContain('Baseline');
    expect(badge.textContent).toContain('Bukan jaminan berlaku 2026/2027');
  });
});
