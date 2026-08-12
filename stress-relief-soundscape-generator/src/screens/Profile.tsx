import { useState } from "react";
import { User, Bell, Moon, Volume2, Palette, Shield, HelpCircle, LogOut, ChevronRight, Check } from "lucide-react";
import type { AppState } from "../App";

export default function Profile({ state }: { state: AppState }) {
  const [name, setName] = useState(state.userName || "Explorer");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [autoFade, setAutoFade] = useState(true);
  const [quality, setQuality] = useState<"low" | "high" | "ultra">("high");
  const [accent, setAccent] = useState("teal");

  const saveName = () => {
    state.setUserName(name);
    localStorage.setItem("serenity-name", name);
  };

  const resetOnboarding = () => {
    localStorage.removeItem("serenity-onboarded");
    state.setScreen("onboarding");
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Profile & Settings</h1>
        <p className="text-[var(--text-muted)]">Customize your Serenity experience</p>
      </div>

      {/* Profile card */}
      <div className="rounded-2xl bg-gradient-to-br from-teal-500/10 to-violet-500/10 border border-white/10 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-violet-500 flex items-center justify-center text-3xl shadow-xl">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-teal-400 text-slate-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full">PRO</div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={saveName}
                className="bg-transparent text-xl font-semibold focus:outline-none border-b border-transparent focus:border-teal-400"
              />
            </div>
            <div className="text-sm text-[var(--text-muted)] mb-2">Member since January 2026</div>
            <div className="flex gap-2">
              <span className="text-[10px] px-2 py-1 rounded-full bg-white/10">🎯 {state.sessions} sessions</span>
              <span className="text-[10px] px-2 py-1 rounded-full bg-white/10">🔥 7-day streak</span>
              <span className="text-[10px] px-2 py-1 rounded-full bg-white/10">💜 {state.favorites.length} favorites</span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings sections */}
      <div className="space-y-6">
        <Section title="Audio">
          <ToggleRow icon={<Volume2 className="w-4 h-4" />} label="Auto fade-out" desc="Gently fade sounds before timer ends" value={autoFade} onChange={setAutoFade} />
          <div className="flex items-center gap-4 px-4 py-3 border-t border-[var(--border)]">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-teal-300">
              <Palette className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-sm">Audio quality</div>
              <div className="text-xs text-[var(--text-muted)]">Higher quality uses more resources</div>
            </div>
            <div className="flex gap-1">
              {(["low", "high", "ultra"] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => setQuality(q)}
                  className={`px-3 py-1 rounded-md text-xs capitalize transition ${
                    quality === q ? "bg-teal-400/20 text-teal-300" : "bg-white/5 text-[var(--text-muted)] hover:text-white"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Notifications">
          <ToggleRow icon={<Bell className="w-4 h-4" />} label="Reminders" desc="Daily calm check-in reminders" value={notifications} onChange={setNotifications} />
        </Section>

        <Section title="Appearance">
          <ToggleRow icon={<Moon className="w-4 h-4" />} label="Dark mode" desc="Always on for a restful experience" value={darkMode} onChange={setDarkMode} />
          <div className="flex items-center gap-4 px-4 py-3 border-t border-[var(--border)]">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-violet-300">
              <Palette className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-sm">Accent color</div>
              <div className="text-xs text-[var(--text-muted)]">Personalize your interface</div>
            </div>
            <div className="flex gap-2">
              {[
                { id: "teal", color: "bg-teal-400" },
                { id: "violet", color: "bg-violet-400" },
                { id: "rose", color: "bg-rose-400" },
                { id: "amber", color: "bg-amber-400" },
              ].map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAccent(a.id)}
                  className={`w-7 h-7 rounded-full ${a.color} flex items-center justify-center transition ${
                    accent === a.id ? "ring-2 ring-offset-2 ring-offset-[var(--surface)] ring-white" : ""
                  }`}
                >
                  {accent === a.id && <Check className="w-3 h-3 text-white" />}
                </button>
              ))}
            </div>
          </div>
        </Section>

        <Section title="About">
          <ActionRow icon={<Shield className="w-4 h-4" />} label="Privacy & data" desc="Your data stays on your device" />
          <ActionRow icon={<HelpCircle className="w-4 h-4" />} label="Help & support" desc="FAQs, guides, contact" />
          <ActionRow icon={<User className="w-4 h-4" />} label="Replay onboarding" desc="See the welcome tour again" onClick={resetOnboarding} />
        </Section>

        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition font-medium">
          <LogOut className="w-4 h-4" /> Sign out
        </button>

        <div className="text-center text-xs text-[var(--text-muted)] pt-4">
          Serenity v1.0.0 · Made with 💜 for wellness
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2 px-1">{title}</h3>
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function ToggleRow({ icon, label, desc, value, onChange }: any) {
  return (
    <div className="flex items-center gap-4 px-4 py-3">
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-teal-300">
        {icon}
      </div>
      <div className="flex-1">
        <div className="font-medium text-sm">{label}</div>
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

function ActionRow({ icon, label, desc, onClick }: any) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-4 px-4 py-3 hover:bg-white/5 transition text-left border-t border-[var(--border)]">
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-teal-300">
        {icon}
      </div>
      <div className="flex-1">
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-[var(--text-muted)]">{desc}</div>
      </div>
      <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
    </button>
  );
}
