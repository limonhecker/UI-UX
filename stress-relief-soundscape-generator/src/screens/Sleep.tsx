import { useState, useEffect } from "react";
import { Moon, Sun, Bed, Sunrise, Bell, Volume2 } from "lucide-react";
import { SOUNDS } from "../data";
import type { AppState } from "../App";
import { audioEngine } from "../audioEngine";

const PRESETS = [
  { id: 15, label: "Power nap", icon: "⚡" },
  { id: 30, label: "30 min", icon: "🌙" },
  { id: 45, label: "45 min", icon: "🌛" },
  { id: 90, label: "Sleep cycle", icon: "💤" },
  { id: 0, label: "All night", icon: "✨" },
];

export default function Sleep({ state }: { state: AppState }) {
  const [duration, setDuration] = useState(30);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [fadeOut, setFadeOut] = useState(true);
  const [alarm, setAlarm] = useState(false);
  const [selectedSounds, setSelectedSounds] = useState<string[]>(["delta-sleep", "rain-forest"]);

  useEffect(() => {
    if (!running || remaining <= 0) {
      if (running && remaining <= 0 && duration > 0) {
        if (fadeOut) {
          // Fade out over 30s
          audioEngine.setMasterVolume(0);
        }
        audioEngine.stopAll();
        state.setActiveSounds([]);
        setRunning(false);
      }
      return;
    }
    const t = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(t);
  }, [running, remaining, duration, fadeOut]);

  const start = () => {
    selectedSounds.forEach((id) => {
      const sound = SOUNDS.find((s) => s.id === id);
      if (sound) audioEngine.play(id, sound.params, 0.4);
    });
    state.setActiveSounds(selectedSounds);
    state.addSession();
    setRemaining(duration * 60);
    setRunning(true);
  };

  const stop = () => {
    audioEngine.stopAll();
    state.setActiveSounds([]);
    setRunning(false);
    setRemaining(0);
  };

  const toggleSound = (id: string) => {
    setSelectedSounds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const formatRemaining = () => {
    const h = Math.floor(remaining / 3600);
    const m = Math.floor((remaining % 3600) / 60);
    const s = remaining % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const sleepSounds = SOUNDS.filter((s) =>
    s.tags.includes("sleep") || s.category === "Binaural" || s.id.includes("noise")
  );

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Sleep Sanctuary</h1>
        <p className="text-[var(--text-muted)]">Drift off with bio-synced sleep soundscapes</p>
      </div>

      {/* Timer card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600/20 via-purple-700/20 to-slate-800/20 border border-white/10 p-8 mb-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative text-center">
          <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-indigo-400/20 text-indigo-300 mb-6">
            <Moon className="w-3 h-3" /> {running ? "Session active" : "Ready to rest"}
          </div>

          {running ? (
            <>
              <div className="text-6xl font-light tabular-nums mb-6 text-indigo-200">{formatRemaining()}</div>
              <div className="flex justify-center gap-3">
                <button
                  onClick={stop}
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 font-medium"
                >
                  End session
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-6xl font-light mb-6">{duration === 0 ? "∞" : `${duration}`} <span className="text-xl text-[var(--text-muted)]">minutes</span></div>
              <div className="flex justify-center gap-2 flex-wrap mb-6">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setDuration(p.id)}
                    className={`px-4 py-2 rounded-lg text-sm transition ${
                      duration === p.id
                        ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white"
                        : "bg-white/5 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    <span className="mr-1">{p.icon}</span> {p.label}
                  </button>
                ))}
              </div>
              <button
                onClick={start}
                disabled={selectedSounds.length === 0}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 hover:opacity-90 disabled:opacity-40 font-semibold transition shadow-lg"
              >
                Begin sleep
              </button>
            </>
          )}
        </div>
      </div>

      {/* Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <ToggleCard
          icon={<Volume2 className="w-4 h-4" />}
          title="Fade out gently"
          desc="Lower volume in the last 5 minutes"
          value={fadeOut}
          onChange={setFadeOut}
        />
        <ToggleCard
          icon={<Bell className="w-4 h-4" />}
          title="Wake alarm"
          desc="Soft chime when session ends"
          value={alarm}
          onChange={setAlarm}
        />
      </div>

      {/* Sound selection */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Sleep sounds</h3>
          <div className="text-xs text-[var(--text-muted)]">{selectedSounds.length} selected</div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {sleepSounds.map((s) => {
            const selected = selectedSounds.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => toggleSound(s.id)}
                className={`text-left p-4 rounded-xl border transition ${
                  selected
                    ? "bg-indigo-500/10 border-indigo-400/50"
                    : "bg-white/5 border-[var(--border)] hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{s.icon}</span>
                  {selected && <div className="ml-auto w-5 h-5 rounded-full bg-indigo-400 flex items-center justify-center text-xs">✓</div>}
                </div>
                <div className="font-medium text-sm">{s.name}</div>
                <div className="text-[10px] text-[var(--text-muted)]">{s.category}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sleep tips */}
      <div className="mt-8 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 p-6">
        <div className="flex items-start gap-4">
          <div className="text-3xl">🌙</div>
          <div>
            <div className="font-semibold mb-1">Sleep hygiene tip</div>
            <p className="text-sm text-[var(--text-muted)]">
              Dim lights 1 hour before bed. Blue light suppresses melatonin production by up to 50%,
              disrupting your natural circadian rhythm.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleCard({ icon, title, desc, value, onChange }: any) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-teal-300">
        {icon}
      </div>
      <div className="flex-1">
        <div className="font-medium text-sm">{title}</div>
        <div className="text-xs text-[var(--text-muted)]">{desc}</div>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`w-11 h-6 rounded-full transition relative ${value ? "bg-teal-400" : "bg-white/10"}`}
      >
        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${value ? "translate-x-5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}
