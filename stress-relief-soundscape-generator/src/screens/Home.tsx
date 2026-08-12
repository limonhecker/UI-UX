import { Play, TrendingUp, Moon, Sun, Clock, ArrowRight } from "lucide-react";
import { SOUNDS, MOODS } from "../data";
import type { AppState } from "../App";
import { audioEngine } from "../audioEngine";

export default function Home({ state }: { state: AppState }) {
  const hour = new Date().getHours();
  const greeting = hour < 5 ? "Good night" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const name = state.userName || "Friend";

  const quickPlay = (id: string) => {
    const sound = SOUNDS.find((s) => s.id === id);
    if (!sound) return;
    audioEngine.play(id, sound.params, 0.5);
    state.setActiveSounds(audioEngine.getActiveIds());
    state.addSession();
  };

  const recommended = SOUNDS.slice(0, 4);
  const trending = SOUNDS.slice(4, 8);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="text-sm text-[var(--text-muted)] mb-1">{greeting}</div>
        <h1 className="text-4xl font-semibold tracking-tight mb-1">{name}</h1>
        <p className="text-[var(--text-muted)]">Ready to find your calm?</p>
      </div>

      {/* Hero - Current session card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-500/20 via-violet-500/10 to-indigo-600/20 border border-white/10 p-8 mb-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative flex items-center justify-between flex-wrap gap-6">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-teal-400/20 text-teal-300 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-300 animate-pulse" />
              Bio-Sync Recommended
            </div>
            <h2 className="text-3xl font-semibold mb-2">Evening Wind-Down</h2>
            <p className="text-[var(--text-muted)] mb-6">
              A 25-minute session tuned to your current mood. Blends theta waves with rainforest ambience.
            </p>
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => { quickPlay("theta-waves"); quickPlay("rain-forest"); state.setScreen("player"); }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-white/90 transition shadow-lg"
              >
                <Play className="w-4 h-4 fill-current" /> Start Session
              </button>
              <button
                onClick={() => state.setScreen("mixer")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 transition font-medium"
              >
                Customize <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-teal-400 to-violet-500 flex items-center justify-center pulse-ring">
              <div className="w-24 h-24 rounded-full bg-[var(--bg-2)] flex items-center justify-center">
                <Moon className="w-10 h-10 text-teal-300" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick mood check-in */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">How are you feeling?</h3>
          <button onClick={() => state.setScreen("biosync")} className="text-xs text-[var(--text-muted)] hover:text-white">
            Track mood →
          </button>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {MOODS.map((m) => (
            <button
              key={m.id}
              onClick={() => state.setCurrentMood(m.id)}
              className={`py-3 rounded-xl border transition ${
                state.currentMood === m.id
                  ? "bg-white/10 border-[color:var(--accent)]"
                  : "bg-[var(--surface)] border-[var(--border)] hover:bg-[var(--surface-2)]"
              }`}
            >
              <div className="text-2xl mb-1">{m.emoji}</div>
              <div className="text-[10px] text-[var(--text-muted)]">{m.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard icon={<Clock className="w-4 h-4" />} label="This week" value="4h 32m" sub="+18%" />
        <StatCard icon={<TrendingUp className="w-4 h-4" />} label="Sessions" value={String(state.sessions)} sub="All time" />
        <StatCard icon={<Moon className="w-4 h-4" />} label="Avg sleep" value="7.4h" sub="+0.8h" />
      </div>

      {/* Recommended */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recommended for you</h3>
          <button onClick={() => state.setScreen("browse")} className="text-xs text-[var(--text-muted)] hover:text-white">
            See all →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommended.map((s) => (
            <SoundCard key={s.id} sound={s} onPlay={() => { quickPlay(s.id); state.setScreen("player"); }} />
          ))}
        </div>
      </div>

      {/* Trending */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Popular right now</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trending.map((s) => (
            <MiniCard key={s.id} sound={s} onPlay={() => { quickPlay(s.id); state.setScreen("player"); }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
      <div className="flex items-center gap-2 text-[var(--text-muted)] text-xs mb-3">
        {icon} {label}
      </div>
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-xs text-teal-400 mt-1">{sub}</div>
    </div>
  );
}

function SoundCard({ sound, onPlay }: { sound: any; onPlay: () => void }) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${sound.gradient} border border-white/10 p-5 hover:border-white/20 transition cursor-pointer`} onClick={onPlay}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-4xl mb-3">{sound.icon}</div>
          <div className="font-semibold text-lg mb-1">{sound.name}</div>
          <div className="text-xs text-[var(--text-muted)]">{sound.description}</div>
          <div className="flex gap-2 mt-3">
            {sound.tags.slice(0, 3).map((t: string) => (
              <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">
                #{t}
              </span>
            ))}
          </div>
        </div>
        <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
          <Play className="w-4 h-4 fill-current" />
        </button>
      </div>
    </div>
  );
}

function MiniCard({ sound, onPlay }: { sound: any; onPlay: () => void }) {
  return (
    <button onClick={onPlay} className={`text-left rounded-2xl bg-gradient-to-br ${sound.gradient} border border-white/10 p-4 hover:border-white/20 transition group`}>
      <div className="flex items-center justify-between mb-4">
        <div className="text-3xl">{sound.icon}</div>
        <div className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition">
          <Play className="w-3 h-3 fill-current" />
        </div>
      </div>
      <div className="font-medium text-sm">{sound.name}</div>
      <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{sound.category}</div>
    </button>
  );
}
