import { useState } from "react";
import { Activity, Heart, Brain, Zap, CheckCircle } from "lucide-react";
import { MOODS, SOUNDS } from "../data";
import type { AppState } from "../App";
import { audioEngine } from "../audioEngine";

export default function BioSync({ state }: { state: AppState }) {
  const [hr, setHr] = useState(72);
  const [hrv, setHrv] = useState(48);
  const [breath, setBreath] = useState(14);
  const [stress, setStress] = useState(42);
  const [checkedIn, setCheckedIn] = useState(false);

  const recommendations = SOUNDS.filter((s) => {
    if (state.currentMood === "anxious" || state.currentMood === "stressed") {
      return ["delta-sleep", "theta-waves", "rain-forest", "brown-noise"].includes(s.id);
    }
    if (state.currentMood === "tired") return ["alpha-focus", "forest-morning", "tibetan-bowls"].includes(s.id);
    if (state.currentMood === "focused") return ["alpha-focus", "white-noise", "piano-ambient"].includes(s.id);
    return ["theta-waves", "ocean-waves", "piano-ambient"].includes(s.id);
  }).slice(0, 3);

  const play = (id: string) => {
    const sound = SOUNDS.find((s) => s.id === id)!;
    audioEngine.play(id, sound.params, 0.5);
    state.setActiveSounds(audioEngine.getActiveIds());
    state.addSession();
    state.setScreen("player");
  };

  const currentMoodObj = MOODS.find((m) => m.id === state.currentMood) || MOODS[3];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Bio-Sync Dashboard</h1>
        <p className="text-[var(--text-muted)]">Your body's signals, attuned to sound</p>
      </div>

      {/* Current state */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-teal-500/10 to-violet-500/10 border border-white/10 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">Current state</div>
              <div className="text-2xl font-semibold flex items-center gap-3">
                <span className="text-4xl">{currentMoodObj.emoji}</span>
                Feeling {currentMoodObj.label}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-[var(--text-muted)]">Bio-sync score</div>
              <div className="text-3xl font-semibold text-teal-300">{100 - stress}</div>
            </div>
          </div>

          {/* Vitals */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <VitalCard icon={<Heart className="w-4 h-4 text-rose-400" />} label="Heart Rate" value={`${hr}`} unit="bpm" onChange={setHr} min={50} max={120} />
            <VitalCard icon={<Activity className="w-4 h-4 text-teal-400" />} label="HRV" value={`${hrv}`} unit="ms" onChange={setHrv} min={20} max={100} />
            <VitalCard icon={<Zap className="w-4 h-4 text-amber-400" />} label="Breath Rate" value={`${breath}`} unit="/min" onChange={setBreath} min={6} max={24} />
            <VitalCard icon={<Brain className="w-4 h-4 text-violet-400" />} label="Stress" value={`${stress}`} unit="%" onChange={setStress} min={0} max={100} />
          </div>
        </div>

        {/* Mood check-in */}
        <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6">
          <div className="text-sm font-semibold mb-4">Check-in</div>
          {checkedIn ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8">
              <CheckCircle className="w-12 h-12 text-teal-400 mb-3" />
              <div className="font-semibold mb-1">Logged!</div>
              <div className="text-xs text-[var(--text-muted)]">We've tailored your soundscape</div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {MOODS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => state.setCurrentMood(m.id)}
                    className={`py-3 rounded-lg border text-center transition ${
                      state.currentMood === m.id
                        ? "bg-white/10 border-[color:var(--accent)]"
                        : "border-[var(--border)] hover:bg-white/5"
                    }`}
                  >
                    <div className="text-xl">{m.emoji}</div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCheckedIn(true)}
                className="w-full py-2.5 rounded-lg bg-gradient-to-r from-teal-500 to-violet-500 font-medium text-sm transition hover:opacity-90"
              >
                Save check-in
              </button>
            </>
          )}
        </div>
      </div>

      {/* Recommendations */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Bio-synced recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.map((s) => (
            <button
              key={s.id}
              onClick={() => play(s.id)}
              className={`text-left rounded-2xl bg-gradient-to-br ${s.gradient} border border-white/10 hover:border-white/20 p-5 transition`}
            >
              <div className="text-3xl mb-3">{s.icon}</div>
              <div className="font-semibold mb-1">{s.name}</div>
              <div className="text-xs text-[var(--text-muted)] mb-3">{s.description}</div>
              <div className="inline-flex items-center gap-2 text-xs px-2 py-1 rounded-full bg-teal-400/20 text-teal-300">
                <Brain className="w-3 h-3" /> Match: {Math.floor(85 + Math.random() * 14)}%
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Breathing exercise */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-8 text-center">
        <div className="text-sm text-[var(--text-muted)] uppercase tracking-wider mb-2">Guided breathing</div>
        <h3 className="text-xl font-semibold mb-6">4-7-8 Box Breath</h3>
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-teal-400/20 to-violet-500/20 flex items-center justify-center breathe">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-teal-400/40 to-violet-500/40 flex items-center justify-center">
                <div className="text-sm font-medium">Inhale</div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-[var(--text-muted)] text-sm mb-4">Follow the rhythm to activate your parasympathetic nervous system</div>
        <button className="px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 font-medium text-sm">
          Begin exercise
        </button>
      </div>
    </div>
  );
}

function VitalCard({ icon, label, value, unit, onChange, min, max }: any) {
  return (
    <div className="rounded-xl bg-[var(--bg-2)]/60 border border-[var(--border)] p-3">
      <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] mb-2">{icon} {label}</div>
      <div className="text-xl font-semibold tabular-nums">{value} <span className="text-xs text-[var(--text-muted)]">{unit}</span></div>
      <input
        type="range"
        min={min}
        max={max}
        value={Number(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--val" as any]: `${((Number(value) - min) / (max - min)) * 100}%` }}
        className="w-full mt-2"
      />
    </div>
  );
}
