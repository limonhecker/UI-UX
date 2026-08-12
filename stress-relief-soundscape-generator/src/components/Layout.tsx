import { ReactNode } from "react";
import {
  Home, Search, Sliders, Activity, Moon, Heart,
  BarChart3, User, Headphones, Sparkles,
} from "lucide-react";
import type { AppState, Screen } from "../App";

const NAV: { id: Screen; label: string; icon: any }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "browse", label: "Browse", icon: Search },
  { id: "mixer", label: "Mixer", icon: Sliders },
  { id: "biosync", label: "Bio-Sync", icon: Activity },
  { id: "sleep", label: "Sleep", icon: Moon },
  { id: "favorites", label: "Favorites", icon: Heart },
  { id: "analytics", label: "Insights", icon: BarChart3 },
  { id: "profile", label: "Profile", icon: User },
];

export default function Layout({ state, children }: { state: AppState; children: ReactNode }) {
  return (
    <div className="relative flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-[var(--border)] bg-[var(--bg-2)]/80 backdrop-blur flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-violet-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <Sparkles className="w-3 h-3 text-teal-300 absolute -top-1 -right-1" />
          </div>
          <div>
            <div className="font-semibold tracking-tight">Serenity</div>
            <div className="text-[11px] text-[var(--text-muted)]">Bio-Sync Wellness</div>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = state.screen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => state.setScreen(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  active
                    ? "bg-gradient-to-r from-teal-500/20 to-violet-500/10 text-white border border-teal-400/30"
                    : "text-[var(--text-muted)] hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4">
          <div className="rounded-xl bg-gradient-to-br from-teal-500/10 to-violet-500/10 border border-white/5 p-4">
            <div className="text-xs text-[var(--text-muted)] mb-1">Current mood</div>
            <div className="text-sm font-medium mb-3 capitalize">{state.currentMood}</div>
            <button
              onClick={() => state.setScreen("biosync")}
              className="w-full text-xs py-1.5 rounded-md bg-white/10 hover:bg-white/15 transition"
            >
              Update
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 relative overflow-hidden">
        <div className="aurora" />
        <div className="relative z-10 h-full overflow-y-auto">
          <div className="fade-in" key={state.screen}>
            {children}
          </div>
        </div>

        {/* Now-playing bar */}
        {state.activeSounds.length > 0 && state.screen !== "player" && state.screen !== "mixer" && (
          <button
            onClick={() => state.setScreen("player")}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-[var(--surface-2)]/90 backdrop-blur border border-white/10 rounded-full px-5 py-3 shadow-2xl hover:bg-[var(--surface-2)] transition"
          >
            <div className="flex items-end gap-0.5 h-5">
              {[0, 0.2, 0.4, 0.6, 0.8].map((d, i) => (
                <div
                  key={i}
                  className="wave-bar w-1 bg-gradient-to-t from-teal-400 to-violet-400 rounded-full"
                  style={{ height: "100%", animationDelay: `${d}s` }}
                />
              ))}
            </div>
            <div className="text-sm">
              <span className="font-medium">{state.activeSounds.length} sound{state.activeSounds.length > 1 ? "s" : ""} playing</span>
              <span className="text-[var(--text-muted)] ml-2">· Tap to open</span>
            </div>
          </button>
        )}
      </main>
    </div>
  );
}
