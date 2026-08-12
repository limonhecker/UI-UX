export type SoundCategory = "Nature" | "Ambient" | "Binaural" | "Music" | "ASMR";

export interface Sound {
  id: string;
  name: string;
  category: SoundCategory;
  duration: string;
  bpm: number;
  frequency?: string;
  description: string;
  icon: string;
  gradient: string;
  tags: string[];
  // Audio generation params (used by audioEngine)
  params: {
    type: "noise" | "tone" | "binaural" | "chord" | "rain" | "waves" | "forest" | "fire";
    baseFreq?: number;
    beatFreq?: number;
    filterFreq?: number;
  };
}

export const SOUNDS: Sound[] = [
  {
    id: "rain-forest",
    name: "Rainforest Rain",
    category: "Nature",
    duration: "∞",
    bpm: 60,
    description: "Gentle rainfall layered with distant forest ambience.",
    icon: "🌧️",
    gradient: "from-teal-500/30 to-emerald-600/20",
    tags: ["focus", "sleep", "calm"],
    params: { type: "rain", filterFreq: 2800 },
  },
  {
    id: "ocean-waves",
    name: "Ocean Waves",
    category: "Nature",
    duration: "∞",
    bpm: 55,
    description: "Rhythmic waves rolling onto a quiet shore.",
    icon: "🌊",
    gradient: "from-cyan-500/30 to-blue-600/20",
    tags: ["sleep", "meditation"],
    params: { type: "waves", filterFreq: 1200 },
  },
  {
    id: "campfire",
    name: "Crackling Campfire",
    category: "Nature",
    duration: "∞",
    bpm: 0,
    description: "Warm, crackling fire with soft wind ambience.",
    icon: "🔥",
    gradient: "from-orange-500/30 to-rose-600/20",
    tags: ["cozy", "focus"],
    params: { type: "fire", filterFreq: 3200 },
  },
  {
    id: "forest-morning",
    name: "Forest Morning",
    category: "Nature",
    duration: "∞",
    bpm: 70,
    description: "Birds and rustling leaves at dawn.",
    icon: "🌲",
    gradient: "from-green-500/30 to-emerald-700/20",
    tags: ["morning", "focus"],
    params: { type: "forest", filterFreq: 4000 },
  },
  {
    id: "theta-waves",
    name: "Theta Dream State",
    category: "Binaural",
    duration: "∞",
    bpm: 60,
    frequency: "6 Hz",
    description: "Binaural beat at 6 Hz for deep meditation.",
    icon: "🧘",
    gradient: "from-violet-500/30 to-indigo-700/20",
    tags: ["meditation", "deep"],
    params: { type: "binaural", baseFreq: 210, beatFreq: 6 },
  },
  {
    id: "alpha-focus",
    name: "Alpha Focus Flow",
    category: "Binaural",
    duration: "∞",
    bpm: 72,
    frequency: "10 Hz",
    description: "10 Hz alpha waves to enhance concentration.",
    icon: "🎯",
    gradient: "from-amber-500/30 to-yellow-600/20",
    tags: ["focus", "work"],
    params: { type: "binaural", baseFreq: 240, beatFreq: 10 },
  },
  {
    id: "delta-sleep",
    name: "Delta Deep Sleep",
    category: "Binaural",
    duration: "∞",
    bpm: 50,
    frequency: "2 Hz",
    description: "2 Hz delta waves to induce restorative sleep.",
    icon: "🌙",
    gradient: "from-indigo-600/30 to-slate-800/30",
    tags: ["sleep", "restore"],
    params: { type: "binaural", baseFreq: 180, beatFreq: 2 },
  },
  {
    id: "piano-ambient",
    name: "Ambient Piano",
    category: "Music",
    duration: "45 min",
    bpm: 68,
    description: "Slow, reverb-soaked piano for relaxation.",
    icon: "🎹",
    gradient: "from-rose-500/30 to-pink-700/20",
    tags: ["calm", "study"],
    params: { type: "chord", baseFreq: 220 },
  },
  {
    id: "tibetan-bowls",
    name: "Tibetan Singing Bowls",
    category: "Music",
    duration: "30 min",
    bpm: 60,
    description: "Resonant bowls for chakra balancing.",
    icon: "🔔",
    gradient: "from-yellow-500/30 to-orange-600/20",
    tags: ["meditation", "healing"],
    params: { type: "tone", baseFreq: 396 },
  },
  {
    id: "white-noise",
    name: "Pure White Noise",
    category: "Ambient",
    duration: "∞",
    bpm: 0,
    description: "Full-spectrum noise for masking distractions.",
    icon: "⚪",
    gradient: "from-slate-500/30 to-zinc-700/20",
    tags: ["focus", "sleep"],
    params: { type: "noise", filterFreq: 8000 },
  },
  {
    id: "pink-noise",
    name: "Pink Noise",
    category: "Ambient",
    duration: "∞",
    bpm: 0,
    description: "Balanced noise spectrum — soothing and natural.",
    icon: "🌸",
    gradient: "from-pink-500/30 to-rose-700/20",
    tags: ["sleep", "focus"],
    params: { type: "noise", filterFreq: 3000 },
  },
  {
    id: "brown-noise",
    name: "Brown Noise",
    category: "Ambient",
    duration: "∞",
    bpm: 0,
    description: "Deep, rumbling low-end noise like distant thunder.",
    icon: "🟤",
    gradient: "from-amber-700/30 to-stone-800/30",
    tags: ["sleep", "calm"],
    params: { type: "noise", filterFreq: 800 },
  },
];

export const MOODS = [
  { id: "anxious", label: "Anxious", emoji: "😰", color: "#f87171" },
  { id: "stressed", label: "Stressed", emoji: "😣", color: "#fb923c" },
  { id: "tired", label: "Tired", emoji: "😴", color: "#a78bfa" },
  { id: "neutral", label: "Neutral", emoji: "😐", color: "#94a3b8" },
  { id: "calm", label: "Calm", emoji: "😌", color: "#7cc5c4" },
  { id: "focused", label: "Focused", emoji: "🎯", color: "#fbbf24" },
  { id: "joyful", label: "Joyful", emoji: "😊", color: "#f472b6" },
  { id: "energetic", label: "Energetic", emoji: "⚡", color: "#34d399" },
];

export const WEEK_DATA = [
  { day: "Mon", stress: 72, calm: 45, sleep: 6.2 },
  { day: "Tue", stress: 65, calm: 58, sleep: 7.1 },
  { day: "Wed", stress: 80, calm: 38, sleep: 5.8 },
  { day: "Thu", stress: 55, calm: 67, sleep: 7.5 },
  { day: "Fri", stress: 48, calm: 74, sleep: 7.9 },
  { day: "Sat", stress: 40, calm: 82, sleep: 8.4 },
  { day: "Sun", stress: 35, calm: 88, sleep: 8.6 },
];
