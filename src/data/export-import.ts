import * as v from 'valibot';
import { getDB } from './db';
import {
  ExportFileSchema,
  type ExportFile,
  type ReportRecord,
  type Session,
  type TopicProgress,
  type StudyLogDay,
  type WeeklyReview,
  type LabProgress,
} from '../schema/user-data';
import { getMeta, setMeta, getAllReports, saveReport } from './repositories';

export const CURRENT_EXPORT_VERSION = 1;
export const CURRENT_DATA_SCHEMA_VERSION = 1;
export const APP_VERSION = '0.1.0';

export class ImportError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ImportError';
  }
}

/**
 * Validasi V-41 dan V-42 untuk data sesi pada impor.
 */
function validateSessionRules(sessions: Session[]): void {
  const seenIds = new Set<string>();

  for (const session of sessions) {
    // V-42: Tidak ada session_id ganda
    if (seenIds.has(session.session_id)) {
      throw new ImportError(`Duplikasi session_id: ${session.session_id} (V-42)`);
    }
    seenIds.add(session.session_id);

    // V-42: current_index dalam rentang [0, items.length]
    if (session.current_index < 0 || session.current_index > session.items.length) {
      throw new ImportError(
        `current_index (${session.current_index}) di luar rentang item [0, ${session.items.length}] pada sesi ${session.session_id} (V-42)`
      );
    }

    // V-42: deadline_at >= started_at
    if (session.deadline_at !== null && session.deadline_at < session.started_at) {
      throw new ImportError(
        `deadline_at (${session.deadline_at}) < started_at (${session.started_at}) pada sesi ${session.session_id} (V-42)`
      );
    }

    // V-41: Sesi berjalan pada mode simulasi memiliki snapshot profil yang sah
    if (session.status === 'berjalan' && session.mode === 'ujian_penuh') {
      if (session.exam_kind === 'skd' || (!session.exam_kind && session.exam_profile_id)) {
        if (!session.exam_profile_snapshot || !session.exam_profile_snapshot.exam_profile_id) {
          throw new ImportError(
            `Sesi berjalan mode ujian_penuh SKD ${session.session_id} tidak memiliki exam_profile_snapshot sah (V-41)`
          );
        }
      } else if (session.exam_kind === 'skb' || session.skb_profile_id) {
        if (!session.skb_profile_snapshot || !session.skb_profile_snapshot.skb_profile_id) {
          throw new ImportError(
            `Sesi berjalan mode ujian_penuh SKB ${session.session_id} tidak memiliki skb_profile_snapshot sah (V-41)`
          );
        }
      }
    }
  }
}

/**
 * Ekspor seluruh data pengguna ke format ExportFile (DATA-SCHEMA §7, UT-EX-01..07).
 */
export async function exportUserData(options?: { includeLogs?: boolean }): Promise<ExportFile> {
  const db = await getDB();

  // Pastikan device_id ada di meta
  let deviceId = await getMeta<string | null>('device_id', null);
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    await setMeta('device_id', deviceId);
  }

  const contentVersion = await getMeta<string>('content_version', '2026.11.08+local');

  const settingsEntry = await db.get('settings', 'app');
  const profileEntry = await db.get('profile', 'me');

  const topic_progress = await db.getAll('topic_progress');
  const sessions = await db.getAll('sessions');
  const attempts = await db.getAll('attempts');
  const srs_items = await db.getAll('srs_items');
  const error_bank = await db.getAll('error_bank');
  const notes = await db.getAll('notes');
  const bookmarks = await db.getAll('bookmarks');
  const checklists = await db.getAll('checklists');
  const plans = await db.getAll('plans');
  const custom_exam_profiles = await db.getAll('custom_exam_profiles');
  const custom_skb_profiles = await db.getAll('custom_skb_profiles');
  const formations = await db.getAll('formations');
  const reports = await db.getAll('reports');
  const info_entries = await db.getAll('info_entries');
  const verification_checks = await db.getAll('verification_checks');
  const study_log = await db.getAll('study_log');
  const weekly_reviews = await db.getAll('weekly_reviews');
  const lab_progress = await db.getAll('lab_progress');

  const includesLogs = options?.includeLogs ?? false;
  let logs;
  if (includesLogs) {
    logs = await db.getAll('logs');
  }

  const exportData: ExportFile = {
    export_version: CURRENT_EXPORT_VERSION,
    app_version: APP_VERSION,
    data_schema_version: CURRENT_DATA_SCHEMA_VERSION,
    content_version: contentVersion,
    exported_at: new Date().toISOString(),
    device_id: deviceId,
    includes_logs: includesLogs,
    data: {
      settings: settingsEntry ? settingsEntry.value : null,
      profile: profileEntry ? profileEntry.value : null,
      topic_progress,
      sessions,
      attempts,
      srs_items,
      error_bank,
      notes,
      bookmarks,
      checklists,
      plans,
      custom_exam_profiles,
      custom_skb_profiles,
      formations,
      reports,
      info_entries,
      verification_checks,
      study_log,
      weekly_reviews,
      lab_progress,
      ...(includesLogs ? { logs } : {}),
    },
  };

  // Validasi skema
  return v.parse(ExportFileSchema, exportData);
}

/**
 * Peringkat status progres topik untuk aturan gabung.
 */
function topicStatusRank(status: TopicProgress['status']): number {
  switch (status) {
    case 'dikuasai':
      return 4;
    case 'dilewati':
      return 3;
    case 'sedang_dipelajari':
      return 2;
    case 'belum_mulai':
      return 1;
    default:
      return 0;
  }
}

/**
 * Impor data pengguna dari berkas JSON dalam mode 'replace' atau 'merge' (DATA-SCHEMA §7).
 */
export async function importUserData(
  rawData: unknown,
  mode: 'replace' | 'merge'
): Promise<{ status: 'success'; imported_at: string }> {
  if (typeof rawData !== 'object' || rawData === null) {
    throw new ImportError('Format berkas tidak valid: bukan objek JSON');
  }

  const candidate = rawData as Record<string, unknown>;

  // V-43 & UT-EX-05: Cek versi ekspor
  if (
    typeof candidate.export_version === 'number' &&
    candidate.export_version > CURRENT_EXPORT_VERSION
  ) {
    throw new ImportError(
      `Versi ekspor berkas (${candidate.export_version}) lebih tinggi dari yang didukung (${CURRENT_EXPORT_VERSION}). Silakan perbarui aplikasi.`
    );
  }

  // Parse dengan skema Valibot (UT-EX-02)
  const parsed = v.safeParse(ExportFileSchema, rawData);
  if (!parsed.success) {
    throw new ImportError(
      `Skema berkas ekspor tidak valid: ${parsed.issues.map((i) => i.message).join('; ')}`
    );
  }

  const exportFile = parsed.output;

  // Validasi aturan V-41 dan V-42
  validateSessionRules(exportFile.data.sessions);

  const db = await getDB();

  if (mode === 'replace') {
    // Mode Ganti Semua: Kosongkan store pengguna lalu tulis isi berkas (DATA-SCHEMA §7.5)
    // Jangan hapus meta device_id!
    const storesToClear: (
      | 'settings'
      | 'profile'
      | 'topic_progress'
      | 'sessions'
      | 'attempts'
      | 'srs_items'
      | 'error_bank'
      | 'notes'
      | 'bookmarks'
      | 'checklists'
      | 'plans'
      | 'custom_exam_profiles'
      | 'custom_skb_profiles'
      | 'formations'
      | 'reports'
      | 'info_entries'
      | 'verification_checks'
      | 'study_log'
      | 'weekly_reviews'
      | 'lab_progress'
      | 'logs'
    )[] = [
      'settings',
      'profile',
      'topic_progress',
      'sessions',
      'attempts',
      'srs_items',
      'error_bank',
      'notes',
      'bookmarks',
      'checklists',
      'plans',
      'custom_exam_profiles',
      'custom_skb_profiles',
      'formations',
      'reports',
      'info_entries',
      'verification_checks',
      'study_log',
      'weekly_reviews',
      'lab_progress',
      'logs',
    ];

    const tx = db.transaction(storesToClear, 'readwrite');
    for (const s of storesToClear) {
      await tx.objectStore(s).clear();
    }

    if (exportFile.data.settings) {
      await tx.objectStore('settings').put({ key: 'app', value: exportFile.data.settings });
    }
    if (exportFile.data.profile) {
      await tx.objectStore('profile').put({ key: 'me', value: exportFile.data.profile });
    }

    for (const item of exportFile.data.topic_progress) {
      await tx.objectStore('topic_progress').put(item);
    }
    for (const item of exportFile.data.sessions) {
      await tx.objectStore('sessions').put(item);
    }
    for (const item of exportFile.data.attempts) {
      await tx.objectStore('attempts').put(item);
    }
    for (const item of exportFile.data.srs_items) {
      await tx.objectStore('srs_items').put(item);
    }
    for (const item of exportFile.data.error_bank) {
      await tx.objectStore('error_bank').put(item);
    }
    for (const item of exportFile.data.notes) {
      await tx.objectStore('notes').put(item);
    }
    for (const item of exportFile.data.bookmarks) {
      await tx.objectStore('bookmarks').put(item);
    }
    for (const item of exportFile.data.checklists) {
      await tx.objectStore('checklists').put(item);
    }
    for (const item of exportFile.data.plans) {
      await tx.objectStore('plans').put(item);
    }
    for (const item of exportFile.data.custom_exam_profiles) {
      await tx.objectStore('custom_exam_profiles').put(item);
    }
    for (const item of exportFile.data.custom_skb_profiles) {
      await tx.objectStore('custom_skb_profiles').put(item);
    }
    for (const item of exportFile.data.formations) {
      await tx.objectStore('formations').put(item);
    }
    for (const item of exportFile.data.reports) {
      await tx.objectStore('reports').put(item);
    }
    for (const item of exportFile.data.info_entries) {
      await tx.objectStore('info_entries').put(item);
    }
    for (const item of exportFile.data.verification_checks) {
      await tx.objectStore('verification_checks').put(item);
    }
    for (const item of exportFile.data.study_log) {
      await tx.objectStore('study_log').put(item);
    }
    for (const item of exportFile.data.weekly_reviews) {
      await tx.objectStore('weekly_reviews').put(item);
    }
    for (const item of exportFile.data.lab_progress) {
      await tx.objectStore('lab_progress').put(item);
    }
    if (exportFile.data.logs) {
      for (const item of exportFile.data.logs) {
        await tx.objectStore('logs').put(item);
      }
    }

    await tx.done;
  } else {
    // Mode 'merge' (DATA-SCHEMA §7.4)
    // 1. settings & profile: pertahankan lokal bila ada; bila lokal belum ada, ambil dari berkas
    const existingSettings = await db.get('settings', 'app');
    if (!existingSettings && exportFile.data.settings) {
      await db.put('settings', { key: 'app', value: exportFile.data.settings });
    }

    const existingProfile = await db.get('profile', 'me');
    if (!existingProfile && exportFile.data.profile) {
      await db.put('profile', { key: 'me', value: exportFile.data.profile });
    }

    // 2. topic_progress: status lebih tinggi menang; mastery_attempts digabung unik
    for (const incoming of exportFile.data.topic_progress) {
      const existing = await db.get('topic_progress', incoming.topic_id);
      if (!existing) {
        await db.put('topic_progress', incoming);
      } else {
        const higherStatus =
          topicStatusRank(incoming.status) > topicStatusRank(existing.status)
            ? incoming.status
            : existing.status;

        const attemptMap = new Map<string, TopicProgress['mastery_attempts'][number]>();
        for (const a of existing.mastery_attempts) {
          attemptMap.set(a.session_id, a);
        }
        for (const a of incoming.mastery_attempts) {
          if (!attemptMap.has(a.session_id)) {
            attemptMap.set(a.session_id, a);
          }
        }

        const merged: TopicProgress = {
          topic_id: existing.topic_id,
          module_id: existing.module_id,
          status: higherStatus,
          last_component: incoming.last_component ?? existing.last_component,
          scroll_anchor: incoming.scroll_anchor ?? existing.scroll_anchor,
          started_at:
            existing.started_at && incoming.started_at
              ? Math.min(existing.started_at, incoming.started_at)
              : (existing.started_at ?? incoming.started_at),
          mastered_at:
            higherStatus === 'dikuasai'
              ? (existing.mastered_at ?? incoming.mastered_at)
              : existing.mastered_at,
          skipped_at:
            higherStatus === 'dilewati'
              ? (existing.skipped_at ?? incoming.skipped_at)
              : existing.skipped_at,
          mastery_attempts: Array.from(attemptMap.values()),
          best_mastery: incoming.best_mastery ?? existing.best_mastery ?? null,
          updated_at: Date.now(),
        };
        await db.put('topic_progress', merged);
      }
    }

    // 3. sessions: UUID tidak tabrakan; jika 'berjalan' diubah jadi 'dibatalkan'
    for (const sess of exportFile.data.sessions) {
      const existing = await db.get('sessions', sess.session_id);
      if (!existing) {
        const toSave = { ...sess };
        if (toSave.status === 'berjalan') {
          toSave.status = 'dibatalkan';
          toSave.finish_reason = 'dibatalkan';
        }
        await db.put('sessions', toSave);
      }
    }

    // 4. attempts: [session_id, question_id, n] dipertahankan bila belum ada
    for (const att of exportFile.data.attempts) {
      const existing = await db.get('attempts', [att.session_id, att.question_id, att.n]);
      if (!existing) {
        await db.put('attempts', att);
      }
    }

    // 5. srs_items: pilih last_reviewed_at lebih baru
    for (const srs of exportFile.data.srs_items) {
      const existing = await db.get('srs_items', srs.item_id);
      if (!existing) {
        await db.put('srs_items', srs);
      } else {
        const existingTime = existing.last_reviewed_at ?? 0;
        const incomingTime = srs.last_reviewed_at ?? 0;
        if (incomingTime > existingTime) {
          await db.put('srs_items', srs);
        }
      }
    }

    // 6. error_bank: pilih last_wrong_at lebih baru
    for (const eb of exportFile.data.error_bank) {
      const existing = await db.get('error_bank', eb.question_id);
      if (!existing) {
        await db.put('error_bank', eb);
      } else {
        const existingTime = existing.last_wrong_at ?? 0;
        const incomingTime = eb.last_wrong_at ?? 0;
        if (incomingTime > existingTime) {
          await db.put('error_bank', eb);
        }
      }
    }

    // 7. notes: updated_at lebih baru menang
    for (const n of exportFile.data.notes) {
      const existing = await db.get('notes', n.note_id);
      if (!existing || n.updated_at > existing.updated_at) {
        await db.put('notes', n);
      }
    }

    // 8. bookmarks: gabungan
    for (const bm of exportFile.data.bookmarks) {
      const existing = await db.get('bookmarks', [bm.type, bm.id]);
      if (!existing) {
        await db.put('bookmarks', bm);
      }
    }

    // 9. checklists: updated_at lebih baru menang
    for (const cl of exportFile.data.checklists) {
      const existing = await db.get('checklists', cl.checklist_id);
      if (!existing || cl.updated_at > existing.updated_at) {
        await db.put('checklists', cl);
      }
    }

    // 10. plans: updated_at lebih baru menang; paling banyak satu aktif
    for (const p of exportFile.data.plans) {
      const existing = await db.get('plans', p.plan_id);
      if (!existing || p.updated_at > existing.updated_at) {
        await db.put('plans', p);
      }
    }
    // Pastikan paling banyak satu 'aktif' yang updated_at terbaru
    const allPlans = await db.getAll('plans');
    const activePlans = allPlans.filter((p) => p.status === 'aktif');
    if (activePlans.length > 1) {
      activePlans.sort((a, b) => b.updated_at - a.updated_at);
      // Simpan yang pertama sebagai aktif, lainnya diubah jadi 'diarsipkan'
      for (let i = 1; i < activePlans.length; i++) {
        activePlans[i].status = 'diarsipkan';
        await db.put('plans', activePlans[i]);
      }
    }

    // 11. custom_exam_profiles & custom_skb_profiles
    for (const cep of exportFile.data.custom_exam_profiles) {
      const existing = await db.get('custom_exam_profiles', cep.exam_profile_id);
      if (!existing) {
        await db.put('custom_exam_profiles', cep);
      }
    }
    for (const csp of exportFile.data.custom_skb_profiles) {
      const existing = await db.get('custom_skb_profiles', csp.skb_profile_id);
      if (!existing) {
        await db.put('custom_skb_profiles', csp);
      }
    }

    // 12. formations: updated_at lebih baru menang
    for (const f of exportFile.data.formations) {
      const existing = await db.get('formations', f.formation_id);
      if (!existing || f.updated_at > existing.updated_at) {
        await db.put('formations', f);
      }
    }

    // 13. reports: gabungan
    for (const rep of exportFile.data.reports) {
      const existing = await db.get('reports', rep.report_id);
      if (!existing) {
        await db.put('reports', rep);
      }
    }

    // 14. info_entries: updated_at lebih baru menang
    for (const ie of exportFile.data.info_entries) {
      const existing = await db.get('info_entries', ie.entry_id);
      const ieTime = ie.updated_at ?? 0;
      const exTime = existing?.updated_at ?? 0;
      if (!existing || ieTime > exTime) {
        await db.put('info_entries', ie);
      }
    }

    // 15. verification_checks: checked_at lebih baru menang
    for (const vc of exportFile.data.verification_checks) {
      const existing = await db.get('verification_checks', vc.item_id);
      const vcTime = vc.checked_at ?? 0;
      const exVcTime = existing?.checked_at ?? 0;
      if (!existing || vcTime > exVcTime) {
        await db.put('verification_checks', vc);
      }
    }

    // 16. study_log: jumlahkan metrics, gabung activities, rest_day = OR
    for (const sl of exportFile.data.study_log) {
      const existing = await db.get('study_log', sl.date);
      if (!existing) {
        await db.put('study_log', sl);
      } else {
        const merged: StudyLogDay = {
          date: sl.date,
          focus_minutes: existing.focus_minutes + sl.focus_minutes,
          questions_answered: existing.questions_answered + sl.questions_answered,
          pomodoros_completed: existing.pomodoros_completed + sl.pomodoros_completed,
          activities: Array.from(new Set([...existing.activities, ...sl.activities])),
          rest_day: existing.rest_day || sl.rest_day,
        };
        await db.put('study_log', merged);
      }
    }

    // 17. weekly_reviews: gabung metrics
    for (const wr of exportFile.data.weekly_reviews) {
      const existing = await db.get('weekly_reviews', wr.week_start);
      if (!existing) {
        await db.put('weekly_reviews', wr);
      } else {
        const newer = wr.updated_at >= existing.updated_at ? wr : existing;
        const older = wr.updated_at >= existing.updated_at ? existing : wr;
        const merged: WeeklyReview = {
          week_start: wr.week_start,
          auto: newer.auto,
          manual: {
            coding_exercises_done:
              (older.manual.coding_exercises_done ?? 0) + (newer.manual.coding_exercises_done ?? 0),
            sql_queries_ok: (older.manual.sql_queries_ok ?? 0) + (newer.manual.sql_queries_ok ?? 0),
            it_mini_cases_done:
              (older.manual.it_mini_cases_done ?? 0) + (newer.manual.it_mini_cases_done ?? 0),
            avg_sleep_hours: newer.manual.avg_sleep_hours ?? older.manual.avg_sleep_hours,
            next_week_focus: newer.manual.next_week_focus ?? older.manual.next_week_focus,
          },
          actions: { ...older.actions, ...newer.actions },
          updated_at: Math.max(existing.updated_at, wr.updated_at),
        };
        await db.put('weekly_reviews', merged);
      }
    }

    // 18. lab_progress: skor tertinggi menang, attempts digabung
    for (const lp of exportFile.data.lab_progress) {
      const existing = await db.get('lab_progress', lp.lab_id);
      if (!existing) {
        await db.put('lab_progress', lp);
      } else {
        const best = lp.total_score >= existing.total_score ? lp : existing;
        const other = lp.total_score >= existing.total_score ? existing : lp;
        const mergedAttempts = [...existing.attempts, ...lp.attempts].sort((a, b) => a.at - b.at);
        const merged: LabProgress = {
          lab_id: lp.lab_id,
          self_scores: best.self_scores,
          total_score: best.total_score,
          max_score: best.max_score,
          notes: best.notes ?? other.notes,
          completed_at: best.completed_at ?? other.completed_at,
          attempts: mergedAttempts,
        };
        await db.put('lab_progress', merged);
      }
    }
  }

  return { status: 'success', imported_at: new Date().toISOString() };
}

export interface ReportsExportFile {
  export_version: number;
  content_version: string;
  exported_at: string;
  reports: ReportRecord[];
}

/**
 * Ekspor laporan jawaban keliru sebagai berkas terpisah dan ubah statusnya menjadi 'diekspor' (F20-AC2, F20-AC4).
 */
export async function exportReports(customReports?: ReportRecord[]): Promise<ReportsExportFile> {
  const contentVersion = await getMeta<string>('content_version', '2026.11.08+local');
  const reportsToExport = customReports ?? (await getAllReports());

  const exportPayload: ReportsExportFile = {
    export_version: CURRENT_EXPORT_VERSION,
    content_version: contentVersion,
    exported_at: new Date().toISOString(),
    reports: reportsToExport,
  };

  // Ubah status laporan yang diekspor menjadi 'diekspor'
  for (const report of reportsToExport) {
    if (report.status !== 'diekspor') {
      const updated: ReportRecord = { ...report, status: 'diekspor' };
      await saveReport(updated);
    }
  }

  return exportPayload;
}
