import { CloudSun, Cloud, CloudRain, CloudLightning, Droplets, Wind, Umbrella, Sunrise } from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';
import { weatherData } from '../data';
import type { LucideIcon } from 'lucide-react';

const COND_ICON: Record<string, LucideIcon> = {
  sunny: CloudSun,
  cloudy: Cloud,
  rain: CloudRain,
  storm: CloudLightning,
  humid: Droplets,
};

export default function Weather() {
  const { t, profile } = useApp();
  const w = t.weather;
  const today = weatherData[0];
  const TodayIcon = COND_ICON[today.cond];

  return (
    <div className="min-h-screen bg-cream-50">
      <ScreenHeader title={w.title} subtitle={profile ? `${profile.village}, ${profile.state}` : undefined} />

      <main className="px-5 py-6 pb-16 max-w-lg mx-auto space-y-4">
        <div className="bg-gradient-to-b from-forest-700 to-forest-900 text-white rounded-2xl p-6 shadow-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-forest-100 text-sm font-semibold">{w.today}</p>
              <p className="text-5xl font-bold mt-2">{today.high}°</p>
              <p className="text-forest-100 text-sm mt-1">
                {w.conditions[today.cond]} · {today.low}° / {today.high}°
              </p>
            </div>
            <TodayIcon className="w-20 h-20 text-leaf-300" strokeWidth={1.3} />
          </div>
          <div className="grid grid-cols-3 gap-3 mt-6 text-center text-xs">
            <div className="bg-white/10 rounded-xl py-3">
              <Droplets className="w-5 h-5 mx-auto mb-1 text-leaf-300" />
              <p className="font-bold text-base">{today.rainPct}%</p>
              <p className="text-forest-100">{w.rainChance}</p>
            </div>
            <div className="bg-white/10 rounded-xl py-3">
              <Wind className="w-5 h-5 mx-auto mb-1 text-leaf-300" />
              <p className="font-bold text-base">12 {t.common.km}</p>
              <p className="text-forest-100">{w.wind}</p>
            </div>
            <div className="bg-white/10 rounded-xl py-3">
              <Droplets className="w-5 h-5 mx-auto mb-1 text-leaf-300" />
              <p className="font-bold text-base">64%</p>
              <p className="text-forest-100">{w.humidity}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-5">
          <h2 className="font-bold text-forest-900 mb-4">{w.week}</h2>
          <div className="space-y-1">
            {weatherData.slice(1).map((d) => {
              const Icon = COND_ICON[d.cond];
              const date = new Date();
              date.setDate(date.getDate() + d.day);
              return (
                <div
                  key={d.day}
                  className="flex items-center justify-between py-2.5 border-b border-forest-50 last:border-0"
                >
                  <span className="font-semibold text-forest-900 text-sm w-14">
                    {t.weather.days[date.getDay()]}
                  </span>
                  <span className="flex items-center gap-2 flex-1 justify-center">
                    <Icon className={`w-6 h-6 ${d.cond === 'rain' || d.cond === 'storm' ? 'text-forest-500' : 'text-cream-500'}`} />
                    <span className="text-xs text-forest-600 flex items-center gap-1">
                      <Umbrella className="w-3.5 h-3.5" />
                      {d.rainPct}%
                    </span>
                  </span>
                  <span className="text-sm font-bold text-forest-900 w-16 text-right">
                    {d.low}° / {d.high}°
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-leaf-100 border border-leaf-300 rounded-2xl p-4 flex gap-3">
          <Sunrise className="w-6 h-6 text-forest-800 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-forest-900 text-sm">{w.farmingTip}</p>
            <p className="text-sm text-forest-800 leading-relaxed mt-0.5">
              {today.rainPct > 50
                ? t.dashboard.tipBody
                : 'Sunny days ahead - good time for spraying and fertilizer application in the evening hours.'}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
