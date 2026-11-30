import type { Session, SessionItem } from '../schema/user-data';
import type { SessionAction, SessionEffect } from '../schema/session-actions';
import type { Clock } from './timer';

export class SessionActionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SessionActionError';
  }
}

export interface ReducerOptions {
  allowClearAnswer?: boolean;
}

export interface ReducerResult {
  state: Session;
  effects: SessionEffect[];
}

/**
 * Reducer murni untuk mesin keadaan CAT (SPEC-CAT §4, SC-07, SC-08, SC-09).
 * (state, action, clock) -> { state, effects }
 * Tidak melakukan I/O, tidak memanggil Date.now() langsung, idempoten.
 */
export function reduce(
  state: Session,
  action: SessionAction,
  clock: Clock,
  options?: ReducerOptions
): ReducerResult {
  const now = clock.now();

  // Invarian SC-08: Sesi yang sudah selesai/dibatalkan bersifat terminal.
  if (state.status === 'selesai' || state.status === 'dibatalkan') {
    return { state, effects: [] };
  }

  switch (action.type) {
    case 'START': {
      let deadlineAt = state.deadline_at;
      if (state.time_policy !== 'none' && deadlineAt === null) {
        const durationMinutes = state.exam_profile_snapshot?.duration_minutes ?? 100;
        deadlineAt = now + durationMinutes * 60000;
      }

      const items: SessionItem[] = state.items.map((it, idx) => ({
        ...it,
        visits: idx === 0 ? Math.max(1, it.visits) : it.visits,
      }));

      const nextState: Session = {
        ...state,
        status: 'berjalan',
        started_at: state.started_at || now,
        deadline_at: deadlineAt,
        current_index: 0,
        items,
        updated_at: now,
      };

      return {
        state: nextState,
        effects: [{ type: 'WRITE_SESSION' }],
      };
    }

    case 'SELECT_OPTION': {
      const { index, option_id } = action.payload;
      if (index < 0 || index >= state.items.length) {
        throw new SessionActionError(
          `Indeks butir ${index} di luar batas 0..${state.items.length - 1}.`
        );
      }

      const item = state.items[index];
      // Invarian SC-08: Opsi harus merupakan milik butir soal
      if (!item.option_order.includes(option_id)) {
        throw new SessionActionError(
          `Opsi '${option_id}' bukan opsi valid untuk butir indeks ${index}.`
        );
      }

      const isChanged = item.selected_option_id !== null && item.selected_option_id !== option_id;
      const isFirstAnswer = item.first_answered_at === null && item.selected_option_id === null;

      const updatedItem: SessionItem = {
        ...item,
        selected_option_id: option_id,
        answer_changes: isChanged ? item.answer_changes + 1 : item.answer_changes,
        first_answered_at: isFirstAnswer ? now : item.first_answered_at,
        last_changed_at: now,
      };

      const newItems = [...state.items];
      newItems[index] = updatedItem;

      const nextState: Session = {
        ...state,
        items: newItems,
        updated_at: now,
      };

      return {
        state: nextState,
        effects: [{ type: 'WRITE_SESSION' }],
      };
    }

    case 'CLEAR_ANSWER': {
      const { index } = action.payload;
      if (index < 0 || index >= state.items.length) {
        throw new SessionActionError(`Indeks butir ${index} di luar batas.`);
      }

      // SC §4.2 & UT-CAT-04: allow_clear_answer hanya diizinkan pada latihan atau jika diatur true
      const allowClear =
        options?.allowClearAnswer ?? (state.mode === 'latihan' || state.mode === 'kuis_penguasaan');

      if (!allowClear) {
        throw new SessionActionError(
          'Menghapus jawaban (CLEAR_ANSWER) tidak diizinkan pada mode simulasi resmi.'
        );
      }

      const item = state.items[index];
      const updatedItem: SessionItem = {
        ...item,
        selected_option_id: null,
        last_changed_at: now,
      };

      const newItems = [...state.items];
      newItems[index] = updatedItem;

      const nextState: Session = {
        ...state,
        items: newItems,
        updated_at: now,
      };

      return {
        state: nextState,
        effects: [{ type: 'WRITE_SESSION' }],
      };
    }

    case 'TOGGLE_DOUBT': {
      const { index } = action.payload;
      if (index < 0 || index >= state.items.length) {
        throw new SessionActionError(`Indeks butir ${index} di luar batas.`);
      }

      const item = state.items[index];
      const updatedItem: SessionItem = {
        ...item,
        doubt: !item.doubt,
      };

      const newItems = [...state.items];
      newItems[index] = updatedItem;

      const nextState: Session = {
        ...state,
        items: newItems,
        updated_at: now,
      };

      return {
        state: nextState,
        effects: [{ type: 'WRITE_SESSION' }],
      };
    }

    case 'NAVIGATE': {
      const { to } = action.payload;
      let targetIndex = state.current_index;

      if (to === 'next') {
        targetIndex = state.current_index + 1;
      } else if (to === 'prev') {
        targetIndex = state.current_index - 1;
      } else {
        targetIndex = to;
      }

      // SC-08: Terbatas pada [0, N-1], tidak melingkar
      const clampedIndex = Math.max(0, Math.min(targetIndex, state.items.length - 1));

      if (clampedIndex === state.current_index) {
        return { state, effects: [] };
      }

      const newItems = [...state.items];
      // Naikkan visits pada butir target
      const targetItem = newItems[clampedIndex];
      newItems[clampedIndex] = {
        ...targetItem,
        visits: targetItem.visits + 1,
      };

      const nextState: Session = {
        ...state,
        current_index: clampedIndex,
        items: newItems,
        updated_at: now,
      };

      return {
        state: nextState,
        effects: [{ type: 'WRITE_SESSION' }],
      };
    }

    case 'OPEN_CONFIRM':
    case 'CANCEL_CONFIRM': {
      // Keadaan dialog UI bersifat sementara (transient UI state), tidak mengubah record sesi
      return { state, effects: [] };
    }

    case 'CONFIRM_SUBMIT': {
      const nextState: Session = {
        ...state,
        status: 'selesai',
        finish_reason: 'manual',
        finished_at: now,
        updated_at: now,
      };

      return {
        state: nextState,
        effects: [{ type: 'WRITE_SESSION' }, { type: 'SCORE_AND_FINISH', finish_reason: 'manual' }],
      };
    }

    case 'EXPIRE': {
      const finishedAt = state.deadline_at ?? now;
      const nextState: Session = {
        ...state,
        status: 'selesai',
        finish_reason: 'autosubmit_waktu_habis',
        finished_at: finishedAt,
        updated_at: now,
      };

      return {
        state: nextState,
        effects: [
          { type: 'WRITE_SESSION' },
          { type: 'SCORE_AND_FINISH', finish_reason: 'autosubmit_waktu_habis' },
          { type: 'ANNOUNCE_A11Y', message: 'Waktu habis, jawaban dikirim otomatis.' },
        ],
      };
    }

    case 'RESTORE': {
      const checkTime = action.payload.now;
      if (
        state.time_policy === 'hard' &&
        state.deadline_at !== null &&
        checkTime >= state.deadline_at
      ) {
        // E-03: Sesi dibuka setelah waktu habis -> langsung dinilai
        const nextState: Session = {
          ...state,
          status: 'selesai',
          finish_reason: 'autosubmit_saat_dibuka',
          finished_at: state.deadline_at,
          updated_at: checkTime,
        };
        return {
          state: nextState,
          effects: [
            { type: 'WRITE_SESSION' },
            { type: 'SCORE_AND_FINISH', finish_reason: 'autosubmit_saat_dibuka' },
          ],
        };
      }

      // E-01: Masih ada waktu, lanjutkan sesi
      return { state, effects: [] };
    }

    case 'ABANDON': {
      // SC §4.2 & UT-CAT-10: ABANDON ditolak pada ujian_penuh dan mini_test (termasuk SKB)
      if (state.mode === 'ujian_penuh' || state.mode === 'mini_test') {
        throw new SessionActionError(
          `Simulasi resmi mode '${state.mode}' tidak dapat dibatalkan (ARCHITECTURE §9 butir 3).`
        );
      }

      const nextState: Session = {
        ...state,
        status: 'dibatalkan',
        finish_reason: 'dibatalkan',
        finished_at: now,
        updated_at: now,
      };

      return {
        state: nextState,
        effects: [
          { type: 'WRITE_SESSION' },
          { type: 'SCORE_AND_FINISH', finish_reason: 'dibatalkan' },
        ],
      };
    }

    case 'TICK': {
      const checkTime = action.payload.now;
      if (
        state.time_policy === 'hard' &&
        state.deadline_at !== null &&
        checkTime >= state.deadline_at
      ) {
        const nextState: Session = {
          ...state,
          status: 'selesai',
          finish_reason: 'autosubmit_waktu_habis',
          finished_at: state.deadline_at,
          updated_at: checkTime,
        };

        return {
          state: nextState,
          effects: [
            { type: 'WRITE_SESSION' },
            { type: 'SCORE_AND_FINISH', finish_reason: 'autosubmit_waktu_habis' },
            { type: 'ANNOUNCE_A11Y', message: 'Waktu habis, jawaban dikirim otomatis.' },
          ],
        };
      }

      return { state, effects: [] };
    }

    default:
      return { state, effects: [] };
  }
}
