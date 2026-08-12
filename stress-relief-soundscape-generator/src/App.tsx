import { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Onboarding from "./screens/Onboarding";
import Home from "./screens/Home";
import Browse from "./screens/Browse";
import Player from "./screens/Player";
import Mixer from "./screens/Mixer";
import BioSync from "./screens/BioSync";
import Sleep from "./screens/Sleep";
import Favorites from "./screens/Favorites";
import Analytics from "./screens/Analytics";
import Profile from "./screens/Profile";

export type Screen =
  | "onboarding"
  | "home"
  | "browse"
  | "player"
  | "mixer"
  | "biosync"
  | "sleep"
  | "favorites"
  | "analytics"
  | "profile";

export type AppState = {
  screen: Screen;
  setScreen: (s: Screen) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  currentMood: string;
  setCurrentMood: (m: string) => void;
  activeSounds: string[];
  setActiveSounds: (ids: string[]) => void;
  sessions: number;
  addSession: () => void;
  onboardingDone: boolean;
  completeOnboarding: () => void;
  userName: string;
  setUserName: (n: string) => void;
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [favorites, setFavorites] = useState<string[]>(["rain-forest", "theta-waves", "ocean-waves"]);
  const [currentMood, setCurrentMood] = useState("neutral");
  const [activeSounds, setActiveSounds] = useState<string[]>([]);
  const [sessions, setSessions] = useState(12);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const done = localStorage.getItem("serenity-onboarded");
    if (done) {
      setOnboardingDone(true);
      setScreen("home");
    }
    const name = localStorage.getItem("serenity-name");
    if (name) setUserName(name);
    const favs = localStorage.getItem("serenity-favs");
    if (favs) setFavorites(JSON.parse(favs));
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem("serenity-favs", JSON.stringify(next));
      return next;
    });
  };

  const addSession = () => setSessions((s) => s + 1);

  const completeOnboarding = () => {
    setOnboardingDone(true);
    localStorage.setItem("serenity-onboarded", "true");
    if (userName) localStorage.setItem("serenity-name", userName);
    setScreen("home");
  };

  const state: AppState = {
    screen, setScreen, favorites, toggleFavorite,
    currentMood, setCurrentMood, activeSounds, setActiveSounds,
    sessions, addSession, onboardingDone, completeOnboarding,
    userName, setUserName,
  };

  const render = () => {
    switch (screen) {
      case "onboarding": return <Onboarding state={state} />;
      case "home": return <Home state={state} />;
      case "browse": return <Browse state={state} />;
      case "player": return <Player state={state} />;
      case "mixer": return <Mixer state={state} />;
      case "biosync": return <BioSync state={state} />;
      case "sleep": return <Sleep state={state} />;
      case "favorites": return <Favorites state={state} />;
      case "analytics": return <Analytics state={state} />;
      case "profile": return <Profile state={state} />;
      default: return <Home state={state} />;
    }
  };

  if (screen === "onboarding") return render();

  return <Layout state={state}>{render()}</Layout>;
}
