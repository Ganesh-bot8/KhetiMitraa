import { useState } from 'react';
import { Mountain, Sprout, Droplets, Leaf, Bug, IndianRupee, ChevronDown } from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';
import { guideStages } from '../data';

const ICONS = [Mountain, Sprout, Droplets, Leaf, Bug, IndianRupee];

export default function Guide() {
  const { t } = useApp();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-cream-50">
      <ScreenHeader title={t.guide.title} subtitle={t.guide.subtitle} />
      <main className="px-5 py-6 pb-16 max-w-lg mx-auto">
        <h2 className="font-bold text-forest-900 mb-4">{t.guide.fromSeedToSale}</h2>
        <div className="space-y-3">
          {guideStages.map((stage, i) => {
            const Icon = ICONS[i];
            const isOpen = open === i;
            return (
              <div key={stage.title} className="bg-white rounded-2xl shadow-card overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center gap-4 p-4 text-left hover:bg-forest-50 transition"
                >
                  <span className="w-11 h-11 rounded-xl bg-forest-100 text-forest-800 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[11px] font-bold text-leaf-600">
                      {t.common.of && `${i + 1}`}
                    </span>
                    <span className="block font-bold text-forest-900">{stage.title}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-forest-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-forest-50 animate-fade-up">
                    <p className="text-sm text-forest-800 leading-relaxed">{stage.detail}</p>
                    <div className="mt-3 bg-leaf-50 rounded-xl p-3 space-y-2">
                      {stage.tips.map((tip) => (
                        <p key={tip} className="text-sm text-forest-900 flex gap-2">
                          <span className="text-leaf-600 font-bold">•</span>
                          {tip}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
