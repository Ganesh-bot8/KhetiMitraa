import { useState } from 'react';
import { Sprout, Droplets, Clock, TrendingUp, ChevronDown, CheckCircle2, ThumbsUp } from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';
import type { LucideIcon } from 'lucide-react';

interface CropRec {
  name: string;
  why: string;
  durationDays: number;
  waterNeed: 'low' | 'medium' | 'high';
  yieldPerAcre: string;
  price: string;
  match: number;
}

const DB: Record<string, CropRec[]> = {
  black: [
    { name: 'Cotton', why: 'Black soil holds moisture well, ideal for cotton roots', durationDays: 160, waterNeed: 'medium', yieldPerAcre: '8-10 quintal', price: '₹7,100', match: 95 },
    { name: 'Soybean', why: 'Thrives in heavy black soil with good drainage', durationDays: 100, waterNeed: 'medium', yieldPerAcre: '10-12 quintal', price: '₹4,800', match: 88 },
    { name: 'Chilli', why: 'Black soil + warm climate gives high quality chilli', durationDays: 150, waterNeed: 'medium', yieldPerAcre: '30-40 quintal', price: '₹12,500', match: 82 },
  ],
  red: [
    { name: 'Groundnut', why: 'Red soil is loose - perfect for groundnut pods', durationDays: 110, waterNeed: 'medium', yieldPerAcre: '12-15 quintal', price: '₹6,550', match: 94 },
    { name: 'Millets (Ragi)', why: 'Grows well in red soil with less water', durationDays: 100, waterNeed: 'low', yieldPerAcre: '10-12 quintal', price: '₹3,900', match: 86 },
    { name: 'Sunflower', why: 'Short duration crop suited to red soil', durationDays: 95, waterNeed: 'low', yieldPerAcre: '8-10 quintal', price: '₹5,600', match: 80 },
  ],
  alluvial: [
    { name: 'Paddy', why: 'Alluvial soil retains water - best for paddy', durationDays: 130, waterNeed: 'high', yieldPerAcre: '22-25 quintal', price: '₹2,185', match: 96 },
    { name: 'Wheat', why: 'Fertile alluvial soil gives high wheat yield', durationDays: 120, waterNeed: 'medium', yieldPerAcre: '18-20 quintal', price: '₹2,275', match: 90 },
    { name: 'Maize', why: 'Deep alluvial soil supports strong maize growth', durationDays: 100, waterNeed: 'medium', yieldPerAcre: '24-28 quintal', price: '₹2,090', match: 85 },
  ],
  sandy: [
    { name: 'Watermelon', why: 'Sandy soil warms fast, sweet fruits', durationDays: 90, waterNeed: 'medium', yieldPerAcre: '120-150 quintal', price: '₹1,800', match: 92 },
    { name: 'Pearl Millet (Bajra)', why: 'Hardy crop that handles sandy, dry soil', durationDays: 80, waterNeed: 'low', yieldPerAcre: '8-10 quintal', price: '₹2,500', match: 90 },
    { name: 'Groundnut', why: 'Sandy loam helps pod development', durationDays: 110, waterNeed: 'medium', yieldPerAcre: '10-12 quintal', price: '₹6,550', match: 84 },
  ],
  clay: [
    { name: 'Paddy', why: 'Clay soil holds water perfectly for paddy', durationDays: 130, waterNeed: 'high', yieldPerAcre: '22-25 quintal', price: '₹2,185', match: 95 },
    { name: 'Sugarcane', why: 'Deep clay soil supports tall sugarcane', durationDays: 330, waterNeed: 'high', yieldPerAcre: '400-450 quintal', price: '₹3,400', match: 88 },
    { name: 'Marigold', why: 'Clay soil with good drainage suits flowers', durationDays: 90, waterNeed: 'medium', yieldPerAcre: '80-100 quintal', price: '₹6,000', match: 80 },
  ],
};

const soilKeyMap: Record<string, string> = {
  'Black Soil': 'black', 'काली मिट्टी': 'black', 'నల్ల నేల': 'black',
  'Red Soil': 'red', 'लाल मिट्टी': 'red', 'ఎర్ర నేల': 'red',
  'Alluvial Soil': 'alluvial', 'जलोढ़ मिट्टी': 'alluvial', 'గంప నేల': 'alluvial',
  'Sandy Soil': 'sandy', 'रेतीली मिट्टी': 'sandy', 'ఇసుక నేల': 'sandy',
  'Clay Soil': 'clay', 'चिकनी मिट्टी': 'clay', 'బంక నేల': 'clay',
};

const waterLabel = { low: 'low', medium: 'medium', high: 'high' } as const;

export default function CropAdvisor() {
  const { t, profile } = useApp();
  const c = t.cropAdvisor;
  const [season, setSeason] = useState(0);
  const [results, setResults] = useState<CropRec[] | null>(null);

  const recommend = () => {
    const key = (profile && soilKeyMap[profile.soilType]) || 'black';
    const base = DB[key];
    // vary slightly by season for a fresher feel
    const rotated = base.map((r, i) => base[(i + season) % base.length]);
    setResults(rotated);
  };

  const WaterIcon: LucideIcon = Droplets;

  return (
    <div className="min-h-screen bg-cream-50">
      <ScreenHeader title={c.title} subtitle={c.subtitle} />
      <main className="px-5 py-6 pb-16 max-w-lg mx-auto space-y-5">
        <div className="bg-white rounded-2xl shadow-card p-5 space-y-5">
          <div>
            <p className="text-sm font-semibold text-forest-900 mb-2">{c.seasonLabel}</p>
            <div className="flex flex-wrap gap-2">
              {c.seasons.map((s, i) => (
                <button
                  key={s}
                  onClick={() => setSeason(i)}
                  className={`px-4 py-2.5 rounded-full text-sm font-semibold border-2 transition ${
                    season === i
                      ? 'bg-forest-800 border-forest-800 text-white'
                      : 'bg-white border-forest-200 text-forest-900 hover:border-forest-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          {profile && (
            <div className="bg-forest-50 border border-forest-100 rounded-xl p-3 text-sm text-forest-800">
              <Sprout className="w-4 h-4 inline mr-1.5 -mt-0.5" />
              {profile.soilType} · {profile.waterAvailability} · {profile.landSize || '—'} acres
            </div>
          )}
          <button
            onClick={recommend}
            className="w-full bg-forest-800 hover:bg-forest-700 text-white font-bold text-base py-4 rounded-2xl shadow-soft active:scale-[0.98] transition"
          >
            {c.recommendBtn}
          </button>
        </div>

        {results && (
          <div className="space-y-4 animate-fade-up">
            <div>
              <h2 className="font-bold text-lg text-forest-900">{c.resultTitle}</h2>
              <p className="text-xs text-forest-600">{c.resultSubtitle}</p>
            </div>
            {results.map((r) => (
              <div key={r.name} className="bg-white rounded-2xl shadow-card p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg text-forest-900">{r.name}</h3>
                    <p className="text-xs text-forest-600 mt-0.5 flex items-center gap-1">
                      <ThumbsUp className="w-3.5 h-3.5 text-leaf-600" />
                      {c.bestFor}: {r.why}
                    </p>
                  </div>
                  <span className="shrink-0 bg-leaf-100 text-forest-900 text-xs font-bold px-3 py-1.5 rounded-full">
                    {r.match}% match
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-cream-50 rounded-xl p-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold text-forest-600 mb-1">
                      <Clock className="w-3.5 h-3.5" /> {c.duration}
                    </p>
                    <p className="font-bold text-forest-900">
                      {r.durationDays} {t.common.days}
                    </p>
                  </div>
                  <div className="bg-cream-50 rounded-xl p-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold text-forest-600 mb-1">
                      <WaterIcon className="w-3.5 h-3.5" /> {c.waterNeed}
                    </p>
                    <p className="font-bold text-forest-900">{t.common[waterLabel[r.waterNeed]]}</p>
                  </div>
                  <div className="bg-cream-50 rounded-xl p-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold text-forest-600 mb-1">
                      <Sprout className="w-3.5 h-3.5" /> {c.expectedYield}
                    </p>
                    <p className="font-bold text-forest-900">{r.yieldPerAcre}</p>
                  </div>
                  <div className="bg-cream-50 rounded-xl p-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold text-forest-600 mb-1">
                      <TrendingUp className="w-3.5 h-3.5" /> {c.marketPrice}
                    </p>
                    <p className="font-bold text-leaf-700">{r.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
