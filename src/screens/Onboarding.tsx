import { useState } from 'react';
import { Sprout, Mic, TrendingUp, ChevronRight } from 'lucide-react';
import { useApp } from '../AppContext';
import type { Lang } from '../types';

const LANG_LABELS: Record<Lang, string> = {
  en: 'English',
  hi: 'हिंदी',
  te: 'తెలుగు',
};

export default function Onboarding() {
  const { t, navigate, profile, lang, setLang } = useApp();
  const [step, setStep] = useState(0);
  const slides = t.onboarding.slides;
  const icons = [Sprout, Mic, TrendingUp];
  const Icon = icons[step];
  const isLast = step === slides.length - 1;

  const finish = () => navigate(profile ? 'dashboard' : 'profileSetup');

  return (
    <div className="min-h-screen bg-gradient-to-b from-forest-900 via-forest-800 to-forest-700 text-white flex flex-col">
      <div className="px-6 pt-6 flex justify-end">
        <button
          onClick={finish}
          className="text-sm font-semibold text-forest-100 hover:text-white px-4 py-2 rounded-full bg-white/10"
        >
          {t.onboarding.skip}
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-28 h-28 rounded-3xl bg-white/10 backdrop-blur flex items-center justify-center mb-8 animate-fade-up" key={step}>
          <Icon className="w-14 h-14 text-leaf-300" strokeWidth={1.5} />
        </div>
        <h1 className="text-2xl font-bold mb-3 leading-snug" key={`t${step}`}>
          {slides[step].title}
        </h1>
        <p className="text-forest-100 leading-relaxed max-w-sm">{slides[step].body}</p>

        <div className="flex gap-2 mt-10">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-2.5 rounded-full transition-all ${
                i === step ? 'w-8 bg-leaf-300' : 'w-2.5 bg-white/25'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-6 pb-10">
        {isLast && (
          <div className="mb-5 animate-fade-up">
            <p className="text-center text-sm font-semibold text-forest-100 mb-3">
              {t.onboarding.chooseLanguage}
            </p>
            <div className="flex justify-center gap-3">
              {(['en', 'hi', 'te'] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-5 py-3 rounded-2xl font-semibold text-base transition ${
                    lang === l
                      ? 'bg-leaf-400 text-forest-900 shadow-soft'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {LANG_LABELS[l]}
                </button>
              ))}
            </div>
          </div>
        )}
        <button
          onClick={() => (isLast ? finish() : setStep(step + 1))}
          className="w-full bg-leaf-400 hover:bg-leaf-300 text-forest-900 font-bold text-lg py-4 rounded-2xl shadow-soft flex items-center justify-center gap-2 active:scale-[0.98] transition"
        >
          {isLast ? t.onboarding.getStarted : t.onboarding.next}
          {!isLast && <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}
