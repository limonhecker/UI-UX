import { useState, useEffect } from "react";
import { Play, Pause, Sparkles, Wind, Droplet, Flame, Waves as WavesIcon, Music } from "lucide-react";
import { SOUNDS } from "../data";
import type { AppState } from "../App";
import { audioEngine } from "../audioEngine";

export default function Mixer({ state }: { state: AppState }) {
  const [volumes, setVolumes] = useState<Record<string, number>>({});

  // Initialize volumes for currently active sounds
  useEffect(() => {
    const v: Record<string, number> = {};
    state.activeSounds.forEach((id) => {
      if (volumes[id] === undefined) v[id] = 50;
    });
    if (Object.keys(v).length) setVolumes((prev) => ({ ...prev, ...v }));
  }, [state.activeSounds]);

  const toggle = (id: string) => {
    const sound = SOUNDS.find((s) => s.id === id)!;
    if (state.activeSounds.includes(id)) {
      audioEngine.stop(id);
      setVolumes((v) => {
        const n = { ...v }; delete n[id]; return n;
      });
    } else {
      const vol = volumes[id] ?? 50;
      audioEngine.play(id, sound.params, vol / 100);
      setVolumes((v) => ({ ...v, [id]: vol }));
    }
    state.setActiveSounds(audioEngine.getActiveIds());
  };

  const setVol = (id: string, val: number) => {
    setVolumes((v) => ({ ...v, [id]: val }));
    audioEngine.setVolume(id, val / 100);
  };

  const preset = (ids: string[]) => {
    audioEngine.stopAll();
    const next: Record<string, number> = {};
    ids.forEach((id) => {
      const sound = SOUNDS.find((s) => s.id === id);
      if (!sound) return;
      audioEngine.play(id, sound.params, 0.45);
      next[id] = 45;
    });
    setVolumes(next);
    state.setActiveSounds(ids);
  };

  const activeCount = state.activeSounds.length;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight mb-1">Soundscape Mixer</h1>
          <p className="text-[var(--text-muted)]">Blend up to 6 layers · {activeCount} active</p>
        </div>
        <button
          onClick={() => state.setScreen("player")}
          disabled={activeCount === 0}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-violet-500 hover:from-teal-400 hover:to-violet-400 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
        >
          {activeCount > 0 ? <><Play className="w-4 h-4 fill-current" /> Open Player</> : <><Sparkles className="w-4 h-4" /> Start mixing</>}
        </button>
      </div>

      {/* Presets */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold mb-3 text-[var(--text-muted)] uppercase tracking-wider">Quick Presets</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { name: "Deep Sleep", icon: <Wind className="w-4 h-4" />, ids: ["delta-sleep", "rain-forest"], gradient: "from-indigo-600/20 to-purple-700/20" },
            { name: "Focus Flow", icon: <Music className="w-4 h-4" />, ids: ["alpha-focus", "brown-noise"], gradient: "from-amber-500/20 to-orange-600/20" },
            { name: "Zen Garden", icon: <Droplet className="w-4 h-4" />, ids: ["tibetan-bowls", "forest-morning"], gradient: "from-emerald-500/20 to-green-700/20" },
            { name: "Cozy Night", icon: <Flame className="w-4 h-4" />, ids: ["campfire", "rain-forest", "piano-ambient"], gradient: "from-rose-500/20 to-orange-600/20" },
          ].map((p) => (
            <button
              key={p.name}
              onClick={() => preset(p.ids)}
              className={`text-left p-4 rounded-xl bg-gradient-to-br ${p.gradient} border border-white/10 hover:border-white/20 transition`}
            >
              <div className="flex items-center gap-2 mb-2 text-teal-300">{p.icon} <span className="text-xs uppercase tracking-wider">{p.ids.length} layers</span></div>
              <div className="font-semibold text-sm">{p.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Mixer grid */}
      <h3 className="text-sm font-semibold mb-3 text-[var(--text-muted)] uppercase tracking-wider">All Layers</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SOUNDS.map((s) => {
          const active = state.activeSounds.includes(s.id);
          return (
            <div
              key={s.id}
              className={`rounded-2xl bg-[var(--surface)] border p-5 transition ${
                active ? "border-teal-400/50 shadow-lg shadow-teal-500/10" : "border-[var(--border)]"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">{s.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{s.name}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">{s.category}</div>
                </div>
                <button
                  onClick={() => toggle(s.id)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
                    active ? "bg-teal-400 text-slate-900" : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {active ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>
              </div>
              <div className="flex items-center gap-3">
                <WavesIcon className="w-3 h-3 text-[var(--text-muted)]" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volumes[s.id] ?? 0}
                  disabled={!active}
                  onChange={(e) => setVol(s.id, Number(e.target.value))}
                  style={{ ["--val" as any]: `${volumes[s.id] ?? 0}%` }}
                  className="flex-1 disabled:opacity-40"
                />
                <span className="text-xs text-[var(--text-muted)] w-8 tabular-nums text-right">{volumes[s.id] ?? 0}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
