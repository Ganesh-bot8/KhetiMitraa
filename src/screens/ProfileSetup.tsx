import { useState } from 'react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';
import { indianStates } from '../data';
import type { FarmerProfile, Lang } from '../types';
import { ChevronDown, CheckCircle2 } from 'lucide-react';

const inputCls =
  'w-full text-base px-4 py-3.5 rounded-xl border-2 border-forest-200 bg-white text-forest-950 placeholder:text-forest-300 focus:border-forest-600 focus:outline-none transition appearance-none';

const labelCls = 'block text-sm font-semibold text-forest-900 mb-1.5';

export default function ProfileSetup() {
  const { t, profile, saveProfile, lang } = useApp();
  const f = t.profileForm;
  const [form, setForm] = useState<FarmerProfile>(
    () =>
      profile ?? {
        name: '',
        village: '',
        state: indianStates[0],
        landSize: '',
        soilType: f.soilTypes[0],
        waterAvailability: f.waterOptions[0],
        language: lang,
        crops: [],
      }
  );
  const [error, setError] = useState('');

  const soilKeys = f.soilTypes;
  const waterKeys = f.waterOptions;

  const set = (patch: Partial<FarmerProfile>) => setForm((p) => ({ ...p, ...patch }));

  const submit = () => {
    if (!form.name.trim() || !form.village.trim()) {
      setError(f.nameLabel + ' / ' + f.villageLabel);
      return;
    }
    saveProfile({ ...form, name: form.name.trim(), village: form.village.trim() });
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <ScreenHeader title={f.title} subtitle={f.subtitle} />
      <div className="px-5 py-6 pb-32 max-w-lg mx-auto space-y-5">
        <div>
          <label className={labelCls}>{f.nameLabel}</label>
          <input
            className={inputCls}
            placeholder={f.namePlaceholder}
            value={form.name}
            onChange={(e) => set({ name: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>{f.villageLabel}</label>
          <input
            className={inputCls}
            placeholder={f.villagePlaceholder}
            value={form.village}
            onChange={(e) => set({ village: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>{f.stateLabel}</label>
          <div className="relative">
            <select
              className={inputCls + ' pr-10'}
              value={form.state}
              onChange={(e) => set({ state: e.target.value })}
            >
              {indianStates.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <ChevronDown className="w-5 h-5 text-forest-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
        <div>
          <label className={labelCls}>{f.landSizeLabel}</label>
          <input
            type="number"
            inputMode="decimal"
            className={inputCls}
            placeholder="2.5"
            value={form.landSize}
            onChange={(e) => set({ landSize: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>{f.soilLabel}</label>
          <div className="flex flex-wrap gap-2">
            {soilKeys.map((s) => (
              <button
                key={s}
                onClick={() => set({ soilType: s })}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold border-2 transition ${
                  form.soilType === s
                    ? 'bg-forest-800 border-forest-800 text-white'
                    : 'bg-white border-forest-200 text-forest-900 hover:border-forest-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelCls}>{f.waterLabel}</label>
          <div className="flex flex-wrap gap-2">
            {waterKeys.map((w) => (
              <button
                key={w}
                onClick={() => set({ waterAvailability: w })}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold border-2 transition ${
                  form.waterAvailability === w
                    ? 'bg-forest-800 border-forest-800 text-white'
                    : 'bg-white border-forest-200 text-forest-900 hover:border-forest-400'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelCls}>{f.langLabel}</label>
          <div className="flex gap-2">
            {(['en', 'hi', 'te'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => set({ language: l })}
                className={`flex-1 py-3 rounded-xl font-semibold border-2 transition ${
                  form.language === l
                    ? 'bg-forest-800 border-forest-800 text-white'
                    : 'bg-white border-forest-200 text-forest-900 hover:border-forest-400'
                }`}
              >
                {l === 'en' ? 'English' : l === 'hi' ? 'हिंदी' : 'తెలుగు'}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p className="text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-semibold">
            {error}
          </p>
        )}
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-cream-50 via-cream-50 to-transparent pt-6 pb-6 px-5">
        <button
          onClick={submit}
          className="w-full max-w-lg mx-auto flex items-center justify-center gap-2 bg-forest-800 hover:bg-forest-700 text-white font-bold text-lg py-4 rounded-2xl shadow-soft active:scale-[0.98] transition"
        >
          <CheckCircle2 className="w-5 h-5" />
          {f.continueBtn}
        </button>
      </div>
    </div>
  );
}
