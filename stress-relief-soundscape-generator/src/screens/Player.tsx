import { useEffect, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Heart, Volume2, Wind, Plus, Minus, RotateCcw } from "lucide-react";
import { SOUNDS } from "../data";
import type { AppState } from "../App";
import { audioEngine } from "../audioEngine";

export default function Player({ state }: { state: AppState }) {
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [masterVol, setMasterVol] = useState(audioEngine.getMasterVolume() * 100);

  const sounds = state.activeSounds.length > 0
    ? state.activeSounds.map((id) => SOUNDS.find((s) => s.id === id)!).filter(Boolean)
    : [SOUNDS[0]]; // fallback demo

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [isPlaying]);

  const togglePlay = () => {
    if (isPlaying) {
      audioEngine.stopAll();
    } else {
      sounds.forEach((s) => audioEngine.play(s.id, s.params, 0.5));
    }
    setIsPlaying(!isPlaying);
  };

  const removeSound = (id: string) => {
    audioEngine.stop(id);
    state.setActiveSounds(audioEngine.getActiveIds());
  };

  const addRandom = () => {
    const available = SOUNDS.filter((s) => !state.activeSounds.includes(s.id));
    if (available.length === 0) return;
    const pick = available[Math.floor(Math.random() * available.length)];
    audioEngine.play(pick.id, pick.params, 0.4);
    state.setActiveSounds(audioEngine.getActiveIds());
    setIsPlaying(true);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const primary = sounds[0];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">Now Playing</div>
          <h1 className="text-3xl font-semibold">Your Soundscape</h1>
        </div>
        <button
          onClick={addRandom}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm transition"
        >
          <Plus className="w-4 h-4" /> Add layer
        </button>
      </div>

      {/* Main player card */}
      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${primary.gradient} border border-white/10 p-10 mb-6`}>
        <div className="absolute inset-0 bg-[var(--bg-2)]/40" />
        <div className="relative">
          {/* Visual */}
          <div className="flex justify-center mb-10">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400/30 to-violet-500/30 blur-2xl pulse-ring" />
              <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-teal-400 to-violet-500 flex items-center justify-center shadow-2xl">
                <div className="w-40 h-40 rounded-full bg-[var(--bg-2)]/80 backdrop-blur flex items-center justify-center">
                  <div className="text-7xl breathe">{primary.icon}</div>
                </div>
              </div>
              {/* Wave bars around */}
              <div className="absolute inset-0 flex items-end justify-center gap-0.5 translate-y-16">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="wave-bar w-1 bg-gradient-to-t from-teal-400 to-violet-400 rounded-full"
                    style={{
                      height: `${20 + Math.sin(i) * 10 + 15}px`,
                      animationDelay: `${i * 0.08}s`,
                      opacity: isPlaying ? 1 : 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <div className="text-2xl font-semibold mb-1">{primary.name}</div>
            <div className="text-sm text-[var(--text-muted)]">{primary.description}</div>
          </div>

          {/* Timer */}
          <div className="text-center mb-6">
            <div className="text-4xl font-light tabular-nums text-teal-300">{formatTime(elapsed)}</div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6">
            <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center transition">
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={togglePlay}
              className="w-16 h-16 rounded-full bg-white text-slate-900 hover:scale-105 flex items-center justify-center transition shadow-xl"
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
            </button>
            <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center transition">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          {/* Volume */}
          <div className="mt-8 flex items-center gap-4 max-w-md mx-auto">
            <Volume2 className="w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="range"
              min="0"
              max="100"
              value={masterVol}
              onChange={(e) => {
                const v = Number(e.target.value);
                setMasterVol(v);
                audioEngine.setMasterVolume(v / 100);
              }}
              style={{ ["--val" as any]: `${masterVol}%` }}
              className="flex-1"
            />
            <span className="text-xs text-[var(--text-muted)] w-8 tabular-nums">{masterVol}</span>
          </div>
        </div>
      </div>

      {/* Layers */}
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Active layers</h3>
          <button
            onClick={() => { audioEngine.stopAll(); state.setActiveSounds([]); setIsPlaying(false); setElapsed(0); }}
            className="flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-white transition"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
        <div className="space-y-2">
          {sounds.map((s) => {
            const isFav = state.favorites.includes(s.id);
            return (
              <div key={s.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                <div className="text-2xl">{s.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{s.name}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">{s.category}</div>
                </div>
                <button
                  onClick={() => state.toggleFavorite(s.id)}
                  className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition"
                >
                  <Heart className={`w-4 h-4 ${isFav ? "fill-rose-400 text-rose-400" : ""}`} />
                </button>
                <button
                  onClick={() => removeSound(s.id)}
                  className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition text-[var(--text-muted)] hover:text-rose-400"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
