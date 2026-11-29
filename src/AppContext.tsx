import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { FarmerProfile, Lang, Screen, Task } from './types';
import { translations } from './types';
import { sampleTasks } from './data';

const PROFILE_KEY = 'khetimitra.profile';
const TASKS_KEY = 'khetimitra.tasks';

function loadProfile(): FarmerProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as FarmerProfile) : null;
  } catch {
    return null;
  }
}

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (raw) return JSON.parse(raw) as Task[];
  } catch {
    /* ignore */
  }
  return sampleTasks();
}

interface AppContextValue {
  screen: Screen;
  navigate: (s: Screen) => void;
  back: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof translations)['en'];
  profile: FarmerProfile | null;
  saveProfile: (p: FarmerProfile) => void;
  tasks: Task[];
  addTask: (title: string, date: string) => void;
  toggleTask: (id: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>('onboarding');
  const [history, setHistory] = useState<Screen[]>([]);
  const [lang, setLangState] = useState<Lang>('en');
  const [profile, setProfile] = useState<FarmerProfile | null>(() => loadProfile());
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());

  useEffect(() => {
    if (profile) {
      setLangState(profile.language);
      setScreen('dashboard');
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    setProfile((p) => {
      if (!p) return p;
      const next = { ...p, language: l };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const navigate = (s: Screen) => {
    setHistory((h) => [...h, screen]);
    setScreen(s);
  };

  const back = () => {
    setHistory((h) => {
      if (h.length === 0) {
        setScreen('dashboard');
        return h;
      }
      setScreen(h[h.length - 1]);
      return h.slice(0, -1);
    });
  };

  const saveProfile = (p: FarmerProfile) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    setProfile(p);
    setLangState(p.language);
    setHistory([]);
    setScreen('dashboard');
  };

  const addTask = (title: string, date: string) => {
    const next = [...tasks, { id: Date.now(), title, date, done: false, mine: true }];
    setTasks(next);
    localStorage.setItem(TASKS_KEY, JSON.stringify(next));
  };

  const toggleTask = (id: number) => {
    const next = tasks.map((tk) => (tk.id === id ? { ...tk, done: !tk.done } : tk));
    setTasks(next);
    localStorage.setItem(TASKS_KEY, JSON.stringify(next));
  };

  const value = useMemo(
    () => ({
      screen,
      navigate,
      back,
      lang,
      setLang,
      t: translations[lang],
      profile,
      saveProfile,
      tasks,
      addTask,
      toggleTask,
    }),
    [screen, lang, profile, tasks, history]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
