import { useState } from "react";
import type { AppState } from "../App";
import { ArrowRight, Headphones, Brain, Moon, Heart } from "lucide-react";

const STEPS = [
  {
    icon: Headphones,
    title: "Welcome to Serenity",
    subtitle: "Your personal acoustic stress-relief companion",
    desc: "Curated soundscapes engineered to lower cortisol, regulate heart rate, and guide your nervous system into calm.",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    icon: Brain,
    title: "Bio-Sync Technology",
    subtitle: "Sound attuned to your biology",
    desc: "Binaural beats, isochronic tones, and frequency-specific soundscapes synchronize with your brainwave states.",
    gradient: "from-violet-400 to-fuchsia-500",
  },
  {
    icon: Moon,
    title: "Sleep, Focus, Restore",
    subtitle: "For every state of being",
    desc: "From deep REM sleep to peak cognitive flow — discover soundscapes designed for every moment.",
    gradient: "from-indigo-400 to-blue-500",
  },
  {
    icon: Heart,
    title: "Track Your Wellness",
    subtitle: "Measure your progress",
    desc: "Monitor mood shifts, stress patterns, and sleep quality with real-time insights.",
    gradient: "from-rose-400 to-pink-500",
  },
];

export default function Onboarding({ state }: { state: AppState }) {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const Icon = current.icon;

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="aurora" />
      <div className="relative z-10 w-full max-w-lg px-8 py-12">
        <div className="flex justify-center mb-10">
          <div className="flex gap-2">
            {STEPS.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === step ? "w-8 bg-gradient-to-r from-teal-400 to-violet-400" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${current.gradient} flex items-center justify-center shadow-2xl shadow-violet-500/30 breathe`}>
              <Icon className="w-10 h-10 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-semibold tracking-tight mb-2">{current.title}</h1>
            <p className="text-[var(--accent)] text-lg font-medium">{current.subtitle}</p>
          </div>
          <p className="text-[var(--text-muted)] leading-relaxed">{current.desc}</p>

          {step === STEPS.length - 1 && (
            <div className="pt-2">
              <label className="text-xs text-[var(--text-muted)] block mb-2 text-left">What should we call you?</label>
              <input
                type="text"
                value={state.userName}
                onChange={(e) => state.setUserName(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] focus:border-teal-400 focus:outline-none text-center"
              />
            </div>
          )}

          <div className="pt-4 flex gap-3">
            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition font-medium"
              >
                Back
              </button>
            )}
            <button
              onClick={() => {
                if (step < STEPS.length - 1) setStep(step + 1);
                else state.completeOnboarding();
              }}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-violet-500 hover:from-teal-400 hover:to-violet-400 transition font-medium flex items-center justify-center gap-2 shadow-lg shadow-violet-500/30"
            >
              {step === STEPS.length - 1 ? "Begin Journey" : "Continue"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {step < STEPS.length - 1 && (
            <button
              onClick={state.completeOnboarding}
              className="text-xs text-[var(--text-muted)] hover:text-white transition"
            >
              Skip intro
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
