import { JSX } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import {
  getActivePlan,
  savePlan,
  getUserProfile,
  getAllStudyLogs,
  getSettings,
} from '../../data/repositories';
import { buildAdaptivePlan, reschedulePlan, instantiateTemplate } from '../../engine/planner';
import { calculateStreak, formatLocalDateStr } from '../../engine/streak';
import type { PlanRecord, UserProfile, Settings } from '../../schema/user-data';

export function PlannerScreen(): JSX.Element {
  const [loading, setLoading] = useState(true);
  const [plan, setPlan] = useState<PlanRecord | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [_settings, setSettings] = useState<Settings | null>(null);
  const [streakCount, setStreakCount] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [activeP, uProf, sLogs, sets] = await Promise.all([
          getActivePlan(),
          getUserProfile(),
          getAllStudyLogs(),
          getSettings(),
        ]);

        setProfile(uProf);
        setSettings(sets);

        const streakInfo = calculateStreak(sLogs, sets);
        setStreakCount(streakInfo.current);

        if (activeP) {
          setPlan(activeP);
        } else {
          // Buat rencana baru adaptif default
          const todayStr = formatLocalDateStr(Date.now());
          const newP = buildAdaptivePlan({
            today: todayStr,
            test_date: uProf?.test_date ?? null,
            daily_minutes: uProf?.daily_minutes ?? 60,
            skb_track_enabled: uProf?.skb_track_enabled ?? false,
          });
          await savePlan(newP);
          setPlan(newP);
        }
      } catch (err) {
        console.error('Gagal memuat rencana belajar:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  async function handleToggleTask(dayIndex: number, taskId: string) {
    if (!plan) return;
    const updatedDays = plan.days.map((d, dIdx) => {
      if (dIdx !== dayIndex) return d;
      return {
        ...d,
        tasks: d.tasks.map((t) => {
          if (t.task_id !== taskId) return t;
          return {
            ...t,
            done: !t.done,
            done_at: !t.done ? Date.now() : null,
          };
        }),
      };
    });

    const updatedPlan: PlanRecord = {
      ...plan,
      days: updatedDays,
      updated_at: Date.now(),
    };
    setPlan(updatedPlan);
    await savePlan(updatedPlan);
  }

  async function handleReschedule() {
    if (!plan) return;
    const todayStr = formatLocalDateStr(Date.now());
    const rescheduled = reschedulePlan(plan, todayStr, {
      today: todayStr,
      test_date: profile?.test_date ?? null,
      daily_minutes: profile?.daily_minutes ?? 60,
      skb_track_enabled: profile?.skb_track_enabled ?? false,
    });
    setPlan(rescheduled);
    await savePlan(rescheduled);
  }

  async function handleCreateTemplate(templateId: string) {
    const todayStr = formatLocalDateStr(Date.now());
    const tPlan = instantiateTemplate(templateId, todayStr);
    setPlan(tPlan);
    await savePlan(tPlan);
  }

  if (loading) {
    return (
      <div className="container-app py-12 text-center text-muted">
        <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-4" />
        <p>Memuat rencana belajar...</p>
      </div>
    );
  }

  const daysLeft = profile?.test_date
    ? Math.max(0, Math.round((new Date(profile.test_date).getTime() - Date.now()) / (86400 * 1000)))
    : null;

  return (
    <div className="container-app py-8 space-y-6">
      {/* Header & Streak */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Rencana Belajar Adaptif</h1>
          <p className="text-sm text-muted mt-1">
            Penjadwalan harian dinamis yang otomatis menyesuaikan kapasitas waktu dan prioritas
            kelemahan.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary font-bold text-xs flex items-center gap-1.5">
            <span>🔥 Streak:</span>
            <span>{streakCount} hari aktif</span>
          </div>
          <button
            type="button"
            id="btn-reschedule"
            onClick={handleReschedule}
            className="px-4 py-2 rounded-xl bg-primary hover:opacity-95 text-white text-xs font-semibold shadow transition"
          >
            🔄 Susun Ulang
          </button>
        </div>
      </div>

      {/* Peringatan Crash Course bila <= 7 hari */}
      {daysLeft !== null && daysLeft <= 7 && (
        <div className="p-4 rounded-xl bg-warning/10 border border-warning text-warning text-xs space-y-1">
          <p className="font-bold flex items-center gap-1.5">
            <span>⚡ Mode Crash Course Aktif (T-{daysLeft} Hari)</span>
          </p>
          <p className="text-text/80">
            Waktu tersisa sangat terbatas. Jadwal dipadatkan untuk memprioritaskan diagnostik,
            penguatan kelemahan mendesak, simulasi penuh di T-3, dan checklist perlengkapan hari-H.
          </p>
        </div>
      )}

      {/* Pilihan Template Cepat */}
      <div className="p-4 rounded-2xl bg-surface border border-border flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="font-semibold text-text">Templat Instan:</span>
        <div className="flex flex-wrap gap-2">
          {['plan-7-hari', 'plan-14-hari', 'plan-21-hari', 'plan-30-hari'].map((tId) => (
            <button
              key={tId}
              type="button"
              onClick={() => handleCreateTemplate(tId)}
              className="px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-hover text-muted hover:text-text transition"
            >
              {tId.replace('plan-', '').replace('-hari', ' Hari')}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar Hari Rencana */}
      {!plan || plan.days.length === 0 ? (
        <div className="p-8 text-center text-xs text-muted border border-dashed border-border rounded-xl">
          Belum ada jadwal belajar yang aktif.
        </div>
      ) : (
        <div className="space-y-4">
          {plan.days.map((day, dIdx) => {
            const allDone = day.tasks.length > 0 && day.tasks.every((t) => t.done);
            return (
              <div
                key={day.date}
                className={`p-5 rounded-2xl border transition ${
                  allDone ? 'bg-surface/50 border-success/30' : 'bg-surface border-border'
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-text">Hari {day.day ?? dIdx + 1}</span>
                    <span className="text-xs text-muted">({day.date})</span>
                    {allDone && (
                      <span className="text-[10px] font-bold text-success px-2 py-0.5 rounded-full bg-success/10 border border-success/20">
                        ✓ Tuntas
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-muted">
                    {day.tasks.reduce((acc, t) => acc + t.est_minutes, 0)} menit
                  </span>
                </div>

                {/* Tugas */}
                <div className="divide-y divide-border/40 mt-2">
                  {day.tasks.map((task) => (
                    <div
                      key={task.task_id}
                      className="py-2.5 flex items-start justify-between gap-3 text-xs"
                    >
                      <label className="flex items-start gap-2.5 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={task.done}
                          onChange={() => handleToggleTask(dIdx, task.task_id)}
                          className="mt-0.5 rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                        />
                        <span
                          className={
                            task.done ? 'line-through text-muted' : 'text-text font-medium'
                          }
                        >
                          {task.label}
                        </span>
                      </label>
                      <span className="text-muted text-[11px] whitespace-nowrap">
                        {task.est_minutes}m
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
