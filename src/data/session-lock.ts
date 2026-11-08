import { getDB } from './db';

export interface LockHandle {
  readonly sessionId: string;
  readonly isReadOnly: boolean;
  release(): Promise<void>;
}

/**
 * Menghasilkan ID unik untuk tab saat ini.
 */
function getTabId(): string {
  let tabId = sessionStorage.getItem('cpns_tab_id');
  if (!tabId) {
    tabId = 'tab_' + Math.random().toString(36).substring(2, 10);
    sessionStorage.setItem('cpns_tab_id', tabId);
  }
  return tabId;
}

/**
 * Meminta kunci sesi (Web Locks API dengan fallback IndexedDB heartbeat) (SC-12, UT-DB-04).
 */
export async function acquireSessionLock(sessionId: string): Promise<LockHandle> {
  const tabId = getTabId();
  const lockName = `cpns-session-${sessionId}`;

  // 1. Coba gunakan Web Locks API jika tersedia di peramban
  if (typeof navigator !== 'undefined' && 'locks' in navigator && navigator.locks?.request) {
    let releaseLockResolver: (() => void) | null = null;

    const lockPromise = new Promise<boolean>((resolve) => {
      navigator.locks.request(lockName, { ifAvailable: true }, async (lock) => {
        if (!lock) {
          resolve(false);
          return;
        }
        resolve(true);
        // Tahan kunci sampai releaseLockResolver dipanggil
        await new Promise<void>((rel) => {
          releaseLockResolver = rel;
        });
      });
    });

    const isLocked = await lockPromise;
    if (!isLocked) {
      return {
        sessionId,
        isReadOnly: true,
        release: async () => {},
      };
    }

    return {
      sessionId,
      isReadOnly: false,
      release: async () => {
        if (releaseLockResolver) {
          releaseLockResolver();
          releaseLockResolver = null;
        }
      },
    };
  }

  // 2. Fallback: IndexedDB session lock record dengan heartbeat detak 5s dan kedaluwarsa 15s (SC-12)
  const db = await getDB();
  const now = Date.now();
  const existing = await db.get('session_locks', sessionId);

  // Periksa apakah ada tab lain yang memegang kunci aktif (belum kedaluwarsa 15 detik)
  if (existing && existing.tab_id !== tabId && now - existing.heartbeat_at < 15000) {
    return {
      sessionId,
      isReadOnly: true,
      release: async () => {},
    };
  }

  // Ambil kunci
  await db.put('session_locks', {
    session_id: sessionId,
    tab_id: tabId,
    acquired_at: now,
    heartbeat_at: now,
  });

  // Pasang heartbeat interval tiap 5 detik
  const intervalId = setInterval(async () => {
    try {
      const current = await db.get('session_locks', sessionId);
      if (current && current.tab_id === tabId) {
        current.heartbeat_at = Date.now();
        await db.put('session_locks', current);
      }
    } catch {
      // Abaikan galat heartbeat jika db tertutup
    }
  }, 5000);

  return {
    sessionId,
    isReadOnly: false,
    release: async () => {
      clearInterval(intervalId);
      try {
        const current = await db.get('session_locks', sessionId);
        if (current && current.tab_id === tabId) {
          await db.delete('session_locks', sessionId);
        }
      } catch {
        // Abaikan
      }
    },
  };
}
