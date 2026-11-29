import { useState } from 'react';
import { MapPin, Mountain, Droplets, Sprout, Plus, X, CheckCircle2, Settings2, User } from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';
import { LanguageToggle } from '../components/HeaderBits';
import { Toast } from '../components/HeaderBits';
import type { Lang } from '../types';

const CROP_SUGGESTIONS = ['Paddy', 'Cotton', 'Tomato', 'Chilli', 'Maize', 'Groundnut', 'Wheat', 'Sugarcane'];

export default function FarmProfile() {
  const { t, profile, saveProfile, lang, setLang, back } = useApp();
  const f = t.farmProfile;
  const [crops, setCrops] = useState<string[]>(profile?.crops ?? []);
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState('');

  if (!profile) return null;

  const saveCrops = (next: string[]) => {
    setCrops(next);
    saveProfile({ ...profile, crops: next });
    setToast(f.savedToast);
    setTimeout(() => setToast(''), 1800);
  };

  const detail = (icon: React.ReactNode, label: string, value: string) => (
    <div className="flex items-center gap-3 py-3 border-b border-forest-50 last:border-0">
      <span className="w-9 h-9 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center shrink-0">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-forest-600 uppercase tracking-wide">{label}</p>
        <p className="font-bold text-forest-900 truncate">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-50">
      <ScreenHeader title={f.title} subtitle={f.subtitle} />

      <main className="px-5 py-6 pb-16 max-w-lg mx-auto space-y-5">
        <div className="bg-white rounded-2xl shadow-card p-5">
          <div className="flex items-center gap-4 mb-2">
            <span className="w-14 h-14 rounded-full bg-forest-800 text-white flex items-center justify-center">
              <User className="w-7 h-7" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-forest-900">{profile.name}</h2>
              <p className="text-sm text-forest-600">
                {profile.village}, {profile.state}
              </p>
            </div>
          </div>
          <div className="mt-2">
            {detail(<User className="w-4 h-4" />, t.profileForm.nameLabel, profile.name)}
            {detail(<MapPin className="w-4 h-4" />, t.profileForm.villageLabel, `${profile.village}, ${profile.state}`)}
            {detail(<Mountain className="w-4 h-4" />, t.profileForm.landSizeLabel, `${profile.landSize || '—'} acres`)}
            {detail(<Sprout className="w-4 h-4" />, t.profileForm.soilLabel, profile.soilType)}
            {detail(<Droplets className="w-4 h-4" />, t.profileForm.waterLabel, profile.waterAvailability)}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-5">
          <h3 className="font-bold text-forest-900 mb-3">{f.yourCrops}</h3>
          {crops.length === 0 && (
            <p className="text-sm text-forest-600 mb-3">—</p>
          )}
          <div className="flex flex-wrap gap-2 mb-3">
            {crops.map((c) => (
              <span
                key={c}
                className="flex items-center gap-1.5 bg-leaf-100 text-forest-900 font-semibold text-sm pl-3 pr-1.5 py-1.5 rounded-full"
              >
                {c}
                <button
                  onClick={() => saveCrops(crops.filter((x) => x !== c))}
                  aria-label={f.removeCrop}
                  className="p-0.5 rounded-full hover:bg-forest-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
          {showAdd ? (
            <div className="flex flex-wrap gap-2">
              {CROP_SUGGESTIONS.filter((c) => !crops.includes(c)).map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    saveCrops([...crops, c]);
                    setShowAdd(false);
                  }}
                  className="px-4 py-2.5 rounded-full text-sm font-semibold border-2 border-forest-200 text-forest-900 hover:border-forest-500 bg-white transition"
                >
                  {c}
                </button>
              ))}
              <button
                onClick={() => setShowAdd(false)}
                className="px-4 py-2.5 rounded-full text-sm font-semibold bg-forest-100 text-forest-800"
              >
                X
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 text-sm font-bold text-forest-800 border-2 border-dashed border-forest-300 rounded-full px-5 py-2.5 hover:bg-forest-50 transition"
            >
              <Plus className="w-4 h-4" /> {f.addCrop}
            </button>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-card p-5 space-y-4">
          <h3 className="font-bold text-forest-900 flex items-center gap-2">
            <Settings2 className="w-5 h-5" /> {f.settings}
          </h3>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-sm font-semibold text-forest-900">{f.languagePref}</p>
            <LanguageToggle />
          </div>
          <p className="text-xs text-forest-600">{f.signOutNote}</p>
        </div>

        <button
          onClick={() => {
            saveProfile({ ...profile, crops });
            setToast(f.savedToast);
            setTimeout(() => setToast(''), 1800);
          }}
          className="w-full flex items-center justify-center gap-2 bg-forest-800 hover:bg-forest-700 text-white font-bold text-base py-4 rounded-2xl shadow-soft active:scale-[0.98] transition"
        >
          <CheckCircle2 className="w-5 h-5" />
          {f.saveChanges}
        </button>
        <button
          onClick={back}
          className="w-full border-2 border-forest-300 text-forest-800 font-bold py-3.5 rounded-2xl hover:bg-forest-50 transition"
        >
          {t.common.back}
        </button>
      </main>

      <Toast message={toast} />
    </div>
  );
}
