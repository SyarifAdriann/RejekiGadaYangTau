import type { OptionId } from './enums';

export type SessionAction =
  | { type: 'START' }
  | { type: 'SELECT_OPTION'; payload: { index: number; option_id: OptionId } }
  | { type: 'CLEAR_ANSWER'; payload: { index: number } }
  | { type: 'TOGGLE_DOUBT'; payload: { index: number } }
  | { type: 'NAVIGATE'; payload: { to: number | 'next' | 'prev' } }
  | { type: 'OPEN_CONFIRM' }
  | { type: 'CANCEL_CONFIRM' }
  | { type: 'CONFIRM_SUBMIT' }
  | { type: 'EXPIRE' }
  | { type: 'RESTORE'; payload: { now: number } }
  | { type: 'ABANDON' }
  | { type: 'TICK'; payload: { now: number } };

export type SessionEffect =
  | { type: 'WRITE_SESSION' }
  | {
      type: 'SCORE_AND_FINISH';
      finish_reason: 'manual' | 'autosubmit_waktu_habis' | 'autosubmit_saat_dibuka' | 'dibatalkan';
    }
  | { type: 'ANNOUNCE_A11Y'; message: string };
