import { TrendingUp, TrendingDown, Minus, MapPin, Award } from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';
import { mandiPrices } from '../data';

export default function Mandi() {
  const { t } = useApp();
  const m = t.mandi;
  const best = mandiPrices.reduce((a, b) => (b.change > a.change ? b : a), mandiPrices[0]);

  return (
    <div className="min-h-screen bg-cream-50">
      <ScreenHeader title={m.title} subtitle={m.subtitle} />

      <main className="px-5 py-6 pb-16 max-w-lg mx-auto space-y-4">
        <div className="bg-gradient-to-r from-forest-800 to-forest-700 text-white rounded-2xl p-5 flex items-center gap-4 shadow-card">
          <span className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6 text-leaf-300" />
          </span>
          <div>
            <p className="text-forest-100 text-xs font-semibold">{m.bestPrice}</p>
            <p className="text-xl font-bold">
              {best.crop} · ₹{best.price.toLocaleString()}
            </p>
            <p className="text-forest-100 text-xs">
              {best.market} · <span className="text-leaf-300 font-bold">+{best.change}%</span>
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {mandiPrices.map((p) => {
            const up = p.change > 0.6;
            const down = p.change < -0.6;
            const Icon = up ? TrendingUp : down ? TrendingDown : Minus;
            const color = up ? 'text-green-700' : down ? 'text-red-700' : 'text-forest-600';
            const label = up ? m.priceRise : down ? m.priceFall : m.priceStable;
            const bg = up
              ? 'bg-green-50 border-green-200'
              : down
                ? 'bg-red-50 border-red-200'
                : 'bg-white border-forest-100';
            return (
              <div key={p.crop + p.market} className={`rounded-2xl border p-4 shadow-sm ${bg}`}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-forest-900 text-base">{p.crop}</h3>
                    <p className="text-xs text-forest-600 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {p.market} · {p.distanceKm} {t.common.km}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-forest-900">₹{p.price.toLocaleString()}</p>
                    <p className="text-[11px] text-forest-600">{m.perQuintal}</p>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 mt-2 text-xs font-bold ${color}`}>
                  <Icon className="w-4 h-4" />
                  {label} {p.change > 0 ? '+' : ''}
                  {p.change}%
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-forest-600 pt-2">{m.updatedToday}</p>
      </main>
    </div>
  );
}
