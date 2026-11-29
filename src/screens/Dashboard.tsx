import { useMemo } from 'react';
import {
  Mic,
  Sprout,
  Stethoscope,
  BookOpen,
  CloudSun,
  Store,
  CalendarDays,
  Sun,
  Droplets,
  Wind,
  ArrowRight,
  Lightbulb,
} from 'lucide-react';
import { useApp } from '../AppContext';
import { LanguageToggle, ProfileButton } from '../components/HeaderBits';
import { weatherData, mandiPrices } from '../data';
import type { ActionCardKey } from '../types';
import type { LucideIcon } from 'lucide-react';

const CARD_STYLES: Record<ActionCardKey, { icon: LucideIcon; cls: string; bg: string }> = {
  assistant: { icon: Mic, cls: 'bg-forest-800 text-white', bg: 'bg-white/15' },
  cropAdvisor: { icon: Sprout, cls: 'bg-leaf-100 text-forest-900', bg: 'bg-forest-100' },
  cropDoctor: { icon: Stethoscope, cls: 'bg-cream-100 text-forest-900', bg: 'bg-cream-200' },
  guide: { icon: BookOpen, cls: 'bg-forest-100 text-forest-900', bg: 'bg-forest-100' },
  weather: { icon: CloudSun, cls: 'bg-leaf-100 text-forest-900', bg: 'bg-leaf-100' },
  mandi: { icon: Store, cls: 'bg-cream-100 text-forest-900', bg: 'bg-cream-100' },
  calendar: { icon: CalendarDays, cls: 'bg-forest-100 text-forest-900', bg: 'bg-forest-100' },
};

const CARD_ORDER: ActionCardKey[] = [
  'assistant',
  'cropAdvisor',
  'cropDoctor',
  'guide',
  'weather',
  'mandi',
  'calendar',
];

export default function Dashboard() {
  const { t, navigate, profile } = useApp();
  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? t.dashboard.greetingMorning
      : hour < 17
        ? t.dashboard.greetingAfternoon
        : t.dashboard.greetingEvening;

  const today = weatherData[0];
  const topCrop = useMemo(
    () => mandiPrices.reduce((a, b) => (b.change > a.change ? b : a), mandiPrices[0]),
    []
  );
  const condLabel = t.weather.conditions[today.cond];

  return (
    <div className="min-h-screen bg-cream-50 pb-10">
      <header className="bg-gradient-to-b from-forest-900 to-forest-800 text-white px-5 pt-8 pb-16 rounded-b-[2rem]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-forest-100 text-sm">{greeting},</p>
            <h1 className="text-2xl font-bold leading-tight">{profile?.name}</h1>
            <p className="text-forest-200 text-xs mt-1">
              {profile?.village}, {profile?.state}
            </p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <ProfileButton />
            <LanguageToggle />
          </div>
        </div>
        <p className="mt-6 text-forest-100 font-semibold flex items-center gap-2">
          <Sprout className="w-5 h-5 text-leaf-300" />
          {t.dashboard.question}
        </p>
      </header>

      <main className="px-5 -mt-10 max-w-lg mx-auto space-y-4">
        <div className="grid grid-cols-1 gap-3">
          {CARD_ORDER.map((key, idx) => {
            const { icon: Icon, cls, bg } = CARD_STYLES[key];
            const info = t.dashboard.actionCards[key];
            const featured = key === 'assistant';
            return (
              <button
                key={key}
                onClick={() => navigate(key)}
                className={`w-full text-left rounded-2xl p-4 shadow-card flex items-center gap-4 active:scale-[0.98] hover:shadow-soft transition animate-fade-up ${cls}`}
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <span className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
                  <Icon className="w-6 h-6" strokeWidth={featured ? 2.2 : 2} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-bold text-base leading-snug">{info.title}</span>
                  <span className="block text-xs opacity-75 leading-snug mt-0.5">{info.subtitle}</span>
                </span>
                <ArrowRight className="w-5 h-5 opacity-60 shrink-0" />
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => navigate('weather')}
            className="text-left bg-white rounded-2xl p-4 shadow-card active:scale-[0.98] hover:shadow-soft transition"
          >
            <p className="text-xs font-semibold text-forest-600 mb-1">{t.dashboard.weatherNow}</p>
            <div className="flex items-center gap-2">
              <Sun className="w-8 h-8 text-cream-500" />
              <span className="text-2xl font-bold text-forest-900">{today.high}°</span>
            </div>
            <p className="text-xs text-forest-700 mt-1">{condLabel}</p>
            <div className="flex items-center gap-3 mt-2 text-[11px] text-forest-600">
              <span className="flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5" /> {today.rainPct}%
              </span>
              <span className="flex items-center gap-1">
                <Wind className="w-3.5 h-3.5" /> {t.weather.wind} 12 {t.common.km}
              </span>
            </div>
          </button>

          <button
            onClick={() => navigate('mandi')}
            className="text-left bg-white rounded-2xl p-4 shadow-card active:scale-[0.98] hover:shadow-soft transition"
          >
            <p className="text-xs font-semibold text-forest-600 mb-1">{t.dashboard.marketHighlight}</p>
            <p className="text-lg font-bold text-forest-900 leading-tight">{topCrop.crop}</p>
            <p className="text-xl font-bold text-leaf-600">₹{topCrop.price.toLocaleString()}</p>
            <p className="text-[11px] text-forest-600 mt-1">
              {topCrop.market} · <span className="text-green-700 font-semibold">+{topCrop.change}%</span>
            </p>
          </button>
        </div>

        <div className="bg-leaf-100 border border-leaf-300 rounded-2xl p-4 flex gap-3">
          <Lightbulb className="w-6 h-6 text-forest-800 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-forest-900 text-sm">{t.dashboard.tipTitle}</p>
            <p className="text-sm text-forest-800 leading-relaxed mt-0.5">{t.dashboard.tipBody}</p>
          </div>
        </div>
      </main>

      {/* floating voice button - always one tap from the mic */}
      <button
        onClick={() => navigate('assistant')}
        aria-label={t.common.talkToMitra}
        className="fixed bottom-6 right-5 z-30 w-16 h-16 rounded-full bg-forest-800 text-white shadow-soft flex items-center justify-center hover:bg-forest-700 active:scale-95 transition"
      >
        <Mic className="w-8 h-8" />
        <span className="absolute inset-0 rounded-full bg-forest-800 animate-ping opacity-20" />
      </button>
    </div>
  );
}
