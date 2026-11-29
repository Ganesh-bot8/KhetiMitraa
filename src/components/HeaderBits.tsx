import { Globe, UserCircle2 } from 'lucide-react';
import { useApp } from '../AppContext';
import type { Lang } from '../types';

const LANG_NAMES: Record<Lang, string> = {
  en: 'English',
  hi: 'हिंदी',
  te: 'తెలుగు',
};

export function LanguageToggle() {
  const { lang, setLang } = useApp();
  const langs: Lang[] = ['en', 'hi', 'te'];
  return (
    <div className="flex items-center gap-1 bg-forest-100 rounded-full p-1">
      <Globe className="w-4 h-4 text-forest-700 ml-2 shrink-0" />
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2.5 py-1 rounded-full text-xs font-semibold transition ${
            lang === l
              ? 'bg-forest-800 text-white shadow'
              : 'text-forest-800 hover:bg-forest-200'
          }`}
        >
          {LANG_NAMES[l]}
        </button>
      ))}
    </div>
  );
}

export function ProfileButton() {
  const { navigate, profile, t } = useApp();
  return (
    <button
      onClick={() => navigate('farmProfile')}
      aria-label={t.farmProfile.title}
      className="flex items-center justify-center rounded-full bg-forest-100 text-forest-800 hover:bg-forest-200 active:scale-95 transition"
    >
      <UserCircle2 className="w-8 h-8" strokeWidth={1.8} />
    </button>
  );
}

export function Toast({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-forest-900 text-white text-sm font-semibold px-5 py-3 rounded-full shadow-soft animate-fade-up">
      {message}
    </div>
  );
}
