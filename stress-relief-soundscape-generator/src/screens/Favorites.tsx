import { Heart, Play, Trash2 } from "lucide-react";
import { SOUNDS } from "../data";
import type { AppState } from "../App";
import { audioEngine } from "../audioEngine";

export default function Favorites({ state }: { state: AppState }) {
  const favSounds = state.favorites.map((id) => SOUNDS.find((s) => s.id === id)).filter(Boolean) as typeof SOUNDS;

  const play = (id: string) => {
    const sound = SOUNDS.find((s) => s.id === id)!;
    audioEngine.play(id, sound.params, 0.5);
    state.setActiveSounds(audioEngine.getActiveIds());
    state.addSession();
    state.setScreen("player");
  };

  if (favSounds.length === 0) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Favorites</h1>
        <p className="text-[var(--text-muted)] mb-16">Your personal collection</p>
        <div className="text-center py-16">
          <div className="text-6xl mb-4">💫</div>
          <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
          <p className="text-[var(--text-muted)] mb-6">Tap the heart on any soundscape to save it here</p>
          <button
            onClick={() => state.setScreen("browse")}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-violet-500 font-medium"
          >
            Explore sounds
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight mb-1">Favorites</h1>
          <p className="text-[var(--text-muted)]">{favSounds.length} soundscape{favSounds.length > 1 ? "s" : ""} saved</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-rose-400">
          <Heart className="w-4 h-4 fill-current" /> Collection
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {favSounds.map((s) => (
          <div key={s.id} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${s.gradient} border border-white/10 p-5`}>
            <div className="flex items-start gap-4">
              <div className="text-5xl">{s.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-lg mb-1">{s.name}</div>
                <div className="text-xs text-[var(--text-muted)] mb-3">{s.description}</div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {s.tags.map((t) => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">
                      #{t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => play(s.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/20 text-sm font-medium transition"
                  >
                    <Play className="w-3 h-3 fill-current" /> Play
                  </button>
                  <button
                    onClick={() => state.toggleFavorite(s.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-sm transition text-[var(--text-muted)] hover:text-rose-400"
                  >
                    <Trash2 className="w-3 h-3" /> Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
