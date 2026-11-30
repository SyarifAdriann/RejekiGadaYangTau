import type { PlanRecord, TopicProgress } from '../schema/user-data';
import type { PlanLink } from '../schema/content';
import type { Clock } from './timer';
import { addDaysStr } from './streak';

const defaultClock: Clock = {
  now: () => Date.now(),
};

function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * SPEC-ANALYTICS §8.1: Menyarankan template berdasarkan sisa hari ke tes.
 */
export function suggestTemplate(daysLeft: number): string {
  if (daysLeft >= 28) return 'plan-30-hari';
  if (daysLeft >= 20) return 'plan-21-hari';
  if (daysLeft >= 12) return 'plan-14-hari';
  return 'plan-7-hari';
}

export interface PlanDayTask {
  task_id: string;
  label: string;
  track: 'skd' | 'skb_it' | 'umum';
  est_minutes: number;
  link: PlanLink;
  done: boolean;
  done_at: number | null;
}

export interface PlanDay {
  date: string;
  day: number | null;
  tasks: PlanDayTask[];
}

/**
 * SPEC-ANALYTICS §8.1: Membuat instansiasi template rencana statis ke kalender.
 */
export function instantiateTemplate(
  templateId: string,
  startDate: string,
  restDays: string[] = [],
  clock: Clock = defaultClock
): PlanRecord {
  const durationDays =
    templateId === 'plan-30-hari'
      ? 30
      : templateId === 'plan-21-hari'
        ? 21
        : templateId === 'plan-14-hari'
          ? 14
          : 7;

  const days: PlanDay[] = [];

  for (let i = 0; i < durationDays; i++) {
    const date = addDaysStr(startDate, i);
    const dayNum = i + 1;
    const isRest = restDays.includes(date);

    const tasks: PlanDayTask[] = [];

    if (isRest) {
      tasks.push({
        task_id: generateId(),
        label: 'Hari Istirahat Terjadwal & Evaluasi Santai',
        track: 'umum',
        est_minutes: 15,
        link: { type: 'guide', route: '/panduan/checklist/rest-day' },
        done: false,
        done_at: null,
      });
    } else if (dayNum === 1) {
      tasks.push({
        task_id: generateId(),
        label: 'Simulasi Diagnostik Penilaian Awal (SKD)',
        track: 'skd',
        est_minutes: 45,
        link: { type: 'simulation', mode: 'diagnostik' },
        done: false,
        done_at: null,
      });
    } else if (dayNum === durationDays - 3 && durationDays >= 7) {
      tasks.push({
        task_id: generateId(),
        label: 'Simulasi CAT SKD Lengkap (Tryout Akhir)',
        track: 'skd',
        est_minutes: 100,
        link: { type: 'simulation', mode: 'ujian_penuh' },
        done: false,
        done_at: null,
      });
    } else if (dayNum === durationDays) {
      tasks.push({
        task_id: generateId(),
        label: 'Pengecekan Berkas & Checklist Hari-H',
        track: 'umum',
        est_minutes: 30,
        link: { type: 'guide', route: '/panduan/checklist/hari-h' },
        done: false,
        done_at: null,
      });
    } else {
      tasks.push({
        task_id: generateId(),
        label: `Pendalaman Materi & Latihan Mandiri Hari ${dayNum}`,
        track: 'skd',
        est_minutes: 60,
        link: {
          type: 'practice',
          subtest: 'twk',
          topic_id: 'twk-nasionalisme',
          question_count: 10,
        },
        done: false,
        done_at: null,
      });
    }

    days.push({
      date,
      day: dayNum,
      tasks,
    });
  }

  const testDate = addDaysStr(startDate, durationDays);

  return {
    plan_id: generateId(),
    kind: 'template',
    plan_template_id: templateId,
    start_date: startDate,
    test_date: testDate,
    status: 'aktif',
    days,
    adaptation_log: [],
    created_at: clock.now(),
    updated_at: clock.now(),
  };
}

export interface AdaptivePlanInput {
  today: string;
  test_date: string | null;
  daily_minutes: number;
  skb_track_enabled: boolean;
  topic_progress?: TopicProgress[];
  ranked_weakness?: Array<{ topic_id: string; weakness: number }>;
  due_srs_count?: number;
  completed_sims?: number;
}

/**
 * SPEC-ANALYTICS §8.2: Membangun rencana adaptif deterministik (AN-11).
 */
export function buildAdaptivePlan(
  input: AdaptivePlanInput,
  clock: Clock = defaultClock
): PlanRecord {
  const { today, test_date, daily_minutes, skb_track_enabled } = input;

  // Horizon D
  let D = 7; // Default 7 hari bergulir tanpa tanggal tes (AN-E7)
  let effectiveTestDate: string | null = null;

  if (test_date) {
    const todayMs = new Date(today).getTime();
    const testMs = new Date(test_date).getTime();
    const diffDays = Math.round((testMs - todayMs) / (86400 * 1000));
    if (diffDays > 0) {
      D = diffDays;
      effectiveTestDate = test_date;
    }
  }

  const days: PlanDay[] = [];
  const M = daily_minutes > 0 ? daily_minutes : 60;

  for (let i = 0; i < D; i++) {
    const curDate = addDaysStr(today, i);
    const dayNum = i + 1;
    const daysUntilTest = D - i; // 1 = T-1 (sehari sebelum ujian), 2 = T-2
    const tasks: PlanDayTask[] = [];

    // Kapasitas hari
    let capacity = M;
    if (dayNum % 7 === 0) capacity = 0.5 * M; // Hari ringan
    if (daysUntilTest === 1) capacity = Math.min(M, 30); // T-1: max 30 menit

    // 1. Blok tetap: SRS harian
    if (input.due_srs_count && input.due_srs_count > 0) {
      const srsMinutes = Math.min(20, Math.max(5, Math.ceil(0.5 * input.due_srs_count)));
      tasks.push({
        task_id: generateId(),
        label: 'Ulangan Berjarak Harian (SRS Flashcard)',
        track: 'umum',
        est_minutes: srsMinutes,
        link: { type: 'review', kind: 'ulangan' },
        done: false,
        done_at: null,
      });
      capacity -= srsMinutes;
    }

    // 2. Diagnostik di hari pertama jika data kurang
    if (dayNum === 1 && (input.completed_sims ?? 0) === 0) {
      tasks.push({
        task_id: generateId(),
        label: 'Tes Diagnostik Awal untuk Pemetaan Kemampuan',
        track: 'skd',
        est_minutes: 45,
        link: { type: 'simulation', mode: 'diagnostik' },
        done: false,
        done_at: null,
      });
      capacity -= 45;
    }

    // 3. Simulasi penuh setiap 7 hari dan di T-3
    const isSimDay = (dayNum % 7 === 0 && daysUntilTest > 3) || daysUntilTest === 3;
    if (isSimDay) {
      tasks.push({
        task_id: generateId(),
        label: 'Simulasi CAT SKD Penuh (Tryout Lengkap)',
        track: 'skd',
        est_minutes: 100,
        link: { type: 'simulation', mode: 'ujian_penuh' },
        done: false,
        done_at: null,
      });
      capacity -= 100;
    }

    // Hari sesudah simulasi: Tinjauan
    const prevDayWasSim = (dayNum - 1) % 7 === 0 || daysUntilTest === 2;
    if (prevDayWasSim && capacity >= 30) {
      tasks.push({
        task_id: generateId(),
        label: 'Tinjau Hasil Simulasi & Evaluasi Pembahasan',
        track: 'skd',
        est_minutes: 30,
        link: { type: 'simulation', mode: 'ujian_penuh' },
        done: false,
        done_at: null,
      });
      capacity -= 30;
    }

    // 4. Tugas variabel (pendalaman / latihan)
    // Larangan materi baru pada T-2 dan T-1 (UT-PL-04)
    const allowNewTopics = daysUntilTest > 2;

    if (capacity > 0 && allowNewTopics) {
      const topWeakness = input.ranked_weakness?.[0]?.topic_id ?? 'tiu-deret-angka';
      const track = skb_track_enabled && dayNum % 3 === 0 ? 'skb_it' : 'skd';
      tasks.push({
        task_id: generateId(),
        label: `Fokus Penguatan Kelemahan: Topik Prioritas`,
        track,
        est_minutes: Math.min(capacity, 30),
        link: {
          type: 'practice',
          subtest: track === 'skb_it' ? 'skb_it' : 'tiu',
          topic_id: topWeakness,
          question_count: 10,
        },
        done: false,
        done_at: null,
      });
    } else if (daysUntilTest <= 2 && capacity > 0) {
      // Pada T-2 dan T-1 hanya ulangan ringan dan persiapan mental
      tasks.push({
        task_id: generateId(),
        label: 'Ulangan Ringan & Persiapan Checklist Perlengkapan Ujian',
        track: 'umum',
        est_minutes: Math.min(capacity, 30),
        link: { type: 'guide', route: '/panduan/checklist/hari-h' },
        done: false,
        done_at: null,
      });
    }

    days.push({
      date: curDate,
      day: dayNum,
      tasks,
    });
  }

  return {
    plan_id: generateId(),
    kind: 'adaptif',
    plan_template_id: null,
    start_date: today,
    test_date: effectiveTestDate,
    status: 'aktif',
    days,
    adaptation_log: [],
    created_at: clock.now(),
    updated_at: clock.now(),
  };
}

/**
 * SPEC-ANALYTICS §8.3: Menyusun ulang rencana yang tertinggal (reschedule).
 */
export function reschedulePlan(
  plan: PlanRecord,
  today: string,
  input: AdaptivePlanInput,
  clock: Clock = defaultClock
): PlanRecord {
  // Tandai tugas sebelum hari ini yang belum selesai sebagai 'terlewat'
  let missedCount = 0;
  for (const day of plan.days) {
    if (day.date < today) {
      for (const t of day.tasks) {
        if (!t.done) {
          missedCount++;
        }
      }
    }
  }

  // Buat rencana baru adaptif mulai dari today
  const newPlan = buildAdaptivePlan({ ...input, today }, clock);

  const adaptationLog = [
    ...plan.adaptation_log,
    {
      at: clock.now(),
      reason:
        missedCount > 0
          ? `${missedCount} tugas terlewat sebelum ${today}`
          : 'Penyesuaian jadwal mandiri',
      summary: `Rencana disusun ulang mulai tanggal ${today} dengan alokasi harian ${input.daily_minutes} menit.`,
    },
  ];

  return {
    ...newPlan,
    plan_id: plan.plan_id,
    adaptation_log: adaptationLog,
    updated_at: clock.now(),
  };
}
