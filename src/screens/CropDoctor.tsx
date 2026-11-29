import { useState } from 'react';
import { Stethoscope, AlertTriangle, ShieldCheck, Pill, RotateCcw, Check } from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';

interface Diagnosis {
  problem: string;
  cause: string;
  treatment: string;
  prevention: string;
  severity: 'low' | 'medium' | 'high';
}

const CROPS = ['Paddy', 'Cotton', 'Tomato', 'Chilli', 'Maize', 'Groundnut'];

// Rule-based demo diagnosis keyed by symptom index
const RULES: Record<number, Omit<Diagnosis, 'problem'> & { problem: (crop: string) => string }> = {
  0: {
    problem: (c) => `Nitrogen deficiency / Yellowing in ${c}`,
    cause: 'Lack of nitrogen in soil, or water-logging damaging roots',
    treatment: 'Apply urea 20 kg per acre as top dressing. Ensure field drains well. Recovery visible in 7-10 days.',
    prevention: 'Split nitrogen into 2-3 doses. Add green manure before sowing.',
    severity: 'medium',
  },
  1: {
    problem: (c) => `Leaf spot disease in ${c}`,
    cause: 'Fungal infection that spreads fast in humid, wet weather',
    treatment: 'Spray Carbendazim 1 g per litre of water, repeat after 10 days. Remove and burn badly affected leaves.',
    prevention: 'Avoid overhead watering. Keep 15-20 cm plant spacing for airflow.',
    severity: 'medium',
  },
  2: {
    problem: (c) => `Root damage / Wilt in ${c}`,
    cause: 'Root rot fungus or prolonged dry spell followed by heavy watering',
    treatment: 'Reduce watering for 3 days. Drench soil with Copper Oxychloride 2 g per litre near the root zone.',
    prevention: 'Water on schedule, not excessively. Grow on raised beds in rainy season.',
    severity: 'high',
  },
  3: {
    problem: (c) => `Powdery mildew on ${c}`,
    cause: 'White fungal growth that thrives in dry days with cool nights',
    treatment: 'Spray wettable Sulphur 2 g per litre in the morning. Repeat after 12 days.',
    prevention: 'Keep proper spacing, avoid excess nitrogen fertilizer.',
    severity: 'low',
  },
  4: {
    problem: (c) => `Chewing caterpillar attack on ${c}`,
    cause: 'Larvae of moths feeding on leaves at night',
    treatment: 'Spray neem oil 5 ml per litre in the evening. For heavy attack use Chlorantraniliprole 0.4 ml per litre.',
    prevention: 'Install pheromone traps at 5 per acre. Check leaves for egg clusters weekly.',
    severity: 'medium',
  },
  5: {
    problem: (c) => `Stunted growth in ${c}`,
    cause: 'Nutrient imbalance or soil compaction restricting roots',
    treatment: 'Apply 10 kg zinc sulphate + 5 kg iron sulphate per acre. Loosen soil between rows.',
    prevention: 'Test soil every 2 years and add micronutrients as advised.',
    severity: 'medium',
  },
  6: {
    problem: (c) => `Stem / root rot in ${c}`,
    cause: 'Water-borne fungus, common after continuous rain or standing water',
    treatment: 'Stop irrigation immediately. Drench with Metalaxyl 3 g per litre around the base. Uproot and destroy fully rotten plants.',
    prevention: 'Provide drainage channels. Avoid water stagnating more than 6 hours.',
    severity: 'high',
  },
};

const severityColor: Record<string, string> = {
  low: 'bg-leaf-100 text-forest-900 border-leaf-300',
  medium: 'bg-cream-100 text-cream-800 border-cream-300',
  high: 'bg-red-50 text-red-700 border-red-200',
};

export default function CropDoctor() {
  const { t } = useApp();
  const d = t.cropDoctor;
  const [crop, setCrop] = useState(CROPS[0]);
  const [symptoms, setSymptoms] = useState<number[]>([]);
  const [result, setResult] = useState<{ problem: string; data: Diagnosis } | null>(null);

  const toggle = (i: number) =>
    setSymptoms((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));

  const diagnose = () => {
    if (symptoms.length === 0) return;
    const rule = RULES[symptoms[0]];
    setResult({
      problem: rule.problem(crop),
      data: {
        problem: rule.problem(crop),
        cause: rule.cause,
        treatment: rule.treatment,
        prevention: rule.prevention,
        severity: rule.severity,
      },
    });
  };

  const reset = () => {
    setResult(null);
    setSymptoms([]);
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <ScreenHeader title={d.title} subtitle={d.subtitle} />
      <main className="px-5 py-6 pb-16 max-w-lg mx-auto space-y-5">
        {!result ? (
          <>
            <div className="bg-white rounded-2xl shadow-card p-5 space-y-5">
              <div>
                <p className="text-sm font-semibold text-forest-900 mb-2">
                  {d.step} 1 · {d.cropLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {CROPS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCrop(c)}
                      className={`px-4 py-2.5 rounded-full text-sm font-semibold border-2 transition ${
                        crop === c
                          ? 'bg-forest-800 border-forest-800 text-white'
                          : 'bg-white border-forest-200 text-forest-900 hover:border-forest-400'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-forest-900 mb-2">
                  {d.step} 2 · {d.symptomLabel}
                </p>
                <div className="flex flex-col gap-2">
                  {d.symptoms.map((s, i) => {
                    const on = symptoms.includes(i);
                    return (
                      <button
                        key={s}
                        onClick={() => toggle(i)}
                        className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-sm font-semibold text-left transition ${
                          on
                            ? 'bg-forest-800 border-forest-800 text-white'
                            : 'bg-white border-forest-200 text-forest-900 hover:border-forest-400'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            on ? 'bg-leaf-400 border-leaf-400' : 'border-forest-300'
                          }`}
                        >
                          {on && <Check className="w-3.5 h-3.5 text-forest-900" strokeWidth={3} />}
                        </span>
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                onClick={diagnose}
                disabled={symptoms.length === 0}
                className="w-full flex items-center justify-center gap-2 bg-forest-800 hover:bg-forest-700 disabled:opacity-40 text-white font-bold text-base py-4 rounded-2xl shadow-soft active:scale-[0.98] transition"
              >
                <Stethoscope className="w-5 h-5" />
                {d.diagnoseBtn}
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-4 animate-fade-up">
            <div className="bg-white rounded-2xl shadow-card p-5">
              <p className="text-xs font-semibold text-forest-600">{d.resultTitle}</p>
              <h2 className="text-xl font-bold text-forest-900 mt-1">{result.problem}</h2>
              <span
                className={`inline-block mt-3 text-xs font-bold px-3 py-1.5 rounded-full border ${severityColor[result.data.severity]}`}
              >
                {d.severity}: {t.common[result.data.severity]}
              </span>
            </div>

            <div className="bg-white rounded-2xl shadow-card p-5 space-y-4">
              <div>
                <p className="flex items-center gap-2 font-bold text-forest-900 text-sm mb-1">
                  <AlertTriangle className="w-4 h-4 text-cream-600" /> {d.cause}
                </p>
                <p className="text-sm text-forest-800 leading-relaxed">{result.data.cause}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-bold text-forest-900 text-sm mb-1">
                  <Pill className="w-4 h-4 text-leaf-600" /> {d.treatment}
                </p>
                <p className="text-sm text-forest-800 leading-relaxed">{result.data.treatment}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-bold text-forest-900 text-sm mb-1">
                  <ShieldCheck className="w-4 h-4 text-forest-600" /> {d.prevention}
                </p>
                <p className="text-sm text-forest-800 leading-relaxed">{result.data.prevention}</p>
              </div>
            </div>

            <button
              onClick={reset}
              className="w-full flex items-center justify-center gap-2 border-2 border-forest-800 text-forest-800 font-bold py-3.5 rounded-2xl hover:bg-forest-800 hover:text-white transition active:scale-[0.98]"
            >
              <RotateCcw className="w-5 h-5" />
              {d.anotherCheck}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
