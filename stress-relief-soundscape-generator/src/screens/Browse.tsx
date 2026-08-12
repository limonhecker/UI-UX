import { useState, useMemo } from "react";
import { Search, Filter, Play, Heart, Clock } from "lucide-react";
import { SOUNDS, type SoundCategory } from "../data";
import type { AppState } from "../App";
import { audioEngine } from "../audioEngine";

const CATEGORIES: (SoundCategory | "All")[] = ["All", "Nature", "Ambient", "Binaural", "Music"];

export default function Browse({ state }: { state: AppState }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<SoundCategory | "All">("All");

  const filtered = useMemo(() => {
    return SOUNDS.filter((s) => {
      if (cat !== "All" && s.category !== cat) return false;
      if (query && !s.name.toLowerCase().includes(query.toLowerCase()) && !s.tags.some((t) => t.includes(query.toLowerCase()))) return false;
      return true;
    });
  }, [query, cat]);

  const play = (id: string) => {
    const sound = SOUNDS.find((s) => s.id === id);
    if (!sound) return;
    audioEngine.play(id, sound.params, 0.5);
    state.setActiveSounds(audioEngine.getActiveIds());
    state.addSession();
    state.setScreen("player");
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Browse Soundscapes</h1>
        <p className="text-[var(--text-muted)]">Discover {SOUNDS.length}+ curated sounds for every moment</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          placeholder="Search sounds, moods, or tags..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] focus:border-teal-400 focus:outline-none"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              cat === c
                ? "bg-gradient-to-r from-teal-500 to-violet-500 text-white"
                : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Filter className="w-3 h-3" /> {filtered.length} results
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((s) => {
          const isPlaying = state.activeSounds.includes(s.id);
          const isFav = state.favorites.includes(s.id);
          return (
            <div
              key={s.id}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${s.gradient} border p-5 transition ${
                isPlaying ? "border-teal-400/50" : "border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="text-4xl">{s.icon}</div>
                <button
                  onClick={() => state.toggleFavorite(s.id)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
                >
                  <Heart className={`w-4 h-4 ${isFav ? "fill-rose-400 text-rose-400" : ""}`} />
                </button>
              </div>

              <div className="font-semibold mb-1">{s.name}</div>
              <div className="text-xs text-[var(--text-muted)] mb-3 line-clamp-2">{s.description}</div>

              <div className="flex items-center gap-3 text-[10px] text-[var(--text-muted)] mb-4">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {s.duration}</span>
                <span>· {s.category}</span>
                {s.frequency && <span>· {s.frequency}</span>}
              </div>

              <button
                onClick={() => play(s.id)}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition ${
                  isPlaying
                    ? "bg-teal-400/20 text-teal-300 border border-teal-400/30"
                    : "bg-white/10 hover:bg-white/15"
                }`}
              >
                <Play className="w-3 h-3 fill-current" /> {isPlaying ? "Now playing" : "Play"}
              </button>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-[var(--text-muted)]">
          <div className="text-5xl mb-3">🔍</div>
          <p>No sounds match your search</p>
        </div>
      )}
    </div>
  );
}
