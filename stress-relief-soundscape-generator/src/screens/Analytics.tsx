import { TrendingDown, TrendingUp, Moon, Clock, Activity, Award } from "lucide-react";
import { WEEK_DATA, MOODS } from "../data";
import type { AppState } from "../App";

export default function Analytics({ state }: { state: AppState }) {
  const avgStress = Math.round(WEEK_DATA.reduce((a, b) => a + b.stress, 0) / WEEK_DATA.length);
  const avgCalm = Math.round(WEEK_DATA.reduce((a, b) => a + b.calm, 0) / WEEK_DATA.length);
  const avgSleep = (WEEK_DATA.reduce((a, b) => a + b.sleep, 0) / WEEK_DATA.length).toFixed(1);
  const maxStress = Math.max(...WEEK_DATA.map((d) => d.stress));

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Wellness Insights</h1>
        <p className="text-[var(--text-muted)]">Your 7-day wellness snapshot</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <MetricCard icon={<TrendingDown className="w-4 h-4" />} color="text-rose-400" label="Avg Stress" value={`${avgStress}%`} change="-12%" positive />
        <MetricCard icon={<TrendingUp className="w-4 h-4" />} color="text-teal-400" label="Avg Calm" value={`${avgCalm}%`} change="+18%" positive />
        <MetricCard icon={<Moon className="w-4 h-4" />} color="text-indigo-400" label="Avg Sleep" value={`${avgSleep}h`} change="+0.8h" positive />
        <MetricCard icon={<Clock className="w-4 h-4" />} color="text-amber-400" label="Listen time" value="4h 32m" change="+24m" positive />
      </div>

      {/* Stress chart */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold">Stress & calm levels</h3>
            <p className="text-xs text-[var(--text-muted)]">Past 7 days</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-rose-400" /> Stress</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-teal-400" /> Calm</div>
          </div>
        </div>
        <div className="flex items-end gap-3 h-48">
          {WEEK_DATA.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <div className="flex-1 w-full flex items-end gap-1">
                <div className="flex-1 rounded-t-md bg-gradient-to-t from-rose-500/30 to-rose-400/80 transition-all" style={{ height: `${(d.stress / maxStress) * 100}%` }} />
                <div className="flex-1 rounded-t-md bg-gradient-to-t from-teal-500/30 to-teal-400/80 transition-all" style={{ height: `${(d.calm / maxStress) * 100}%` }} />
              </div>
              <div className="text-[10px] text-[var(--text-muted)]">{d.day}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sleep chart */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 mb-8">
        <h3 className="font-semibold mb-1">Sleep duration</h3>
        <p className="text-xs text-[var(--text-muted)] mb-6">Hours per night · Target: 7-9h</p>
        <div className="space-y-3">
          {WEEK_DATA.map((d) => (
            <div key={d.day} className="flex items-center gap-4">
              <div className="w-10 text-xs text-[var(--text-muted)]">{d.day}</div>
              <div className="flex-1 h-6 rounded-md bg-[var(--bg-2)] overflow-hidden relative">
                <div
                  className="h-full rounded-md bg-gradient-to-r from-indigo-500 to-violet-500 flex items-center justify-end pr-2"
                  style={{ width: `${(d.sleep / 10) * 100}%` }}
                >
                  <span className="text-[10px] font-medium">{d.sleep}h</span>
                </div>
                <div className="absolute top-0 bottom-0 border-l border-dashed border-teal-400/40" style={{ left: "70%" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mood timeline */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 mb-8">
        <h3 className="font-semibold mb-4">Mood timeline</h3>
        <div className="flex items-end justify-between gap-1">
          {WEEK_DATA.map((d, i) => {
            const moodIdx = Math.min(MOODS.length - 1, Math.floor((d.calm / 100) * MOODS.length));
            const mood = MOODS[moodIdx];
            return (
              <div key={i} className="flex-1 text-center">
                <div className="text-2xl mb-1">{mood.emoji}</div>
                <div className="text-[10px] text-[var(--text-muted)]">{d.day}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-white/10 p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
            <Award className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="font-semibold mb-1">7-Day Streak 🔥</div>
            <p className="text-sm text-[var(--text-muted)] mb-3">
              You've used Serenity for 7 consecutive days. Your average stress has dropped 12% this week.
            </p>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 rounded-full bg-white/10">🎯 Consistency</span>
              <span className="text-xs px-2 py-1 rounded-full bg-white/10">💪 Progress</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-semibold">{state.sessions}</div>
            <div className="text-xs text-[var(--text-muted)]">sessions</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, color, label, value, change, positive }: any) {
  return (
    <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
      <div className={`flex items-center gap-2 text-xs mb-3 ${color}`}>{icon} {label}</div>
      <div className="text-2xl font-semibold mb-1">{value}</div>
      <div className={`text-xs ${positive ? "text-teal-400" : "text-rose-400"}`}>{change} vs last week</div>
    </div>
  );
}
