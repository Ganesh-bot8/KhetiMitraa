import type { Task } from './types';

export interface WeatherDay {
  day: number;
  cond: 'sunny' | 'cloudy' | 'rain' | 'storm' | 'humid';
  high: number;
  low: number;
  rainPct: number;
}

export const weatherData: WeatherDay[] = [
  { day: 0, cond: 'sunny', high: 34, low: 22, rainPct: 5 },
  { day: 1, cond: 'cloudy', high: 32, low: 21, rainPct: 25 },
  { day: 2, cond: 'rain', high: 29, low: 21, rainPct: 75 },
  { day: 3, cond: 'storm', high: 27, low: 20, rainPct: 85 },
  { day: 4, cond: 'cloudy', high: 31, low: 21, rainPct: 30 },
  { day: 5, cond: 'sunny', high: 34, low: 22, rainPct: 10 },
  { day: 6, cond: 'humid', high: 33, low: 23, rainPct: 15 },
];

export interface MandiPrice {
  crop: string;
  price: number;
  change: number; // percent
  market: string;
  distanceKm: number;
}

export const mandiPrices: MandiPrice[] = [
  { crop: 'Tomato', price: 2450, change: 8.2, market: 'Madanapalle', distanceKm: 12 },
  { crop: 'Onion', price: 1820, change: -3.4, market: 'Kurnool', distanceKm: 28 },
  { crop: 'Cotton', price: 7100, change: 2.1, market: 'Guntur', distanceKm: 45 },
  { crop: 'Paddy', price: 2185, change: 0.5, market: 'Krishna', distanceKm: 33 },
  { crop: 'Maize', price: 2090, change: -1.2, market: 'Nizamabad', distanceKm: 62 },
  { crop: 'Chilli', price: 12500, change: 4.7, market: 'Guntur', distanceKm: 45 },
  { crop: 'Groundnut', price: 6550, change: 1.3, market: 'Kadiri', distanceKm: 51 },
];

export const indianStates = [
  'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Kerala',
  'Maharashtra', 'Madhya Pradesh', 'Uttar Pradesh', 'Punjab', 'Haryana',
  'Gujarat', 'Rajasthan', 'Bihar', 'West Bengal', 'Odisha', 'Other',
];

export const sampleTasks = (): Task[] => {
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth();
  const d = today.getDate();
  const iso = (dayOffset: number) => {
    const dt = new Date(y, m, d + dayOffset);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  };
  return [
    { id: 1, title: 'Irrigate paddy field', date: iso(0), done: false },
    { id: 2, title: 'Apply urea to cotton', date: iso(-2), done: false },
    { id: 3, title: 'Check tomato plants for pests', date: iso(1), done: false },
    { id: 4, title: 'Book tractor for ploughing', date: iso(3), done: false },
    { id: 5, title: 'Spray neem oil on chilli', date: iso(-1), done: true },
  ];
};

export interface GuideStage {
  icon: string;
  title: string;
  detail: string;
  tips: string[];
}

export const guideStages: GuideStage[] = [
  {
    icon: 'land',
    title: 'Soil Preparation',
    detail:
      'Plough the field 2-3 times until the soil is fine and level. Remove weeds and old crop roots. Add well-rotted farmyard manure during the last ploughing.',
    tips: [
      'Test your soil every 2-3 years at the nearest soil testing centre',
      'Plough when soil has right moisture - not too wet, not too dry',
      'Add compost or cow dung manure to improve soil health',
    ],
  },
  {
    icon: 'sprout',
    title: 'Seed Selection & Sowing',
    detail:
      'Always buy certified seeds from a registered shop. Check the seed packet for date and germination percentage. Sow at the right depth and spacing for your crop.',
    tips: [
      'Use good quality certified seeds for better yield',
      'Treat seeds before sowing to protect from diseases',
      'Sow at recommended spacing - overcrowding reduces yield',
    ],
  },
  {
    icon: 'water',
    title: 'Irrigation',
    detail:
      'Give water according to crop need and soil type. Water early morning or evening to reduce evaporation. Drip and sprinkler methods save up to 40% water.',
    tips: [
      'Irrigate early morning or after sunset',
      'Drip irrigation saves water and gives better yield',
      'Do not let water stand in the field for long',
    ],
  },
  {
    icon: 'leaf',
    title: 'Fertilizer & Care',
    detail:
      'Apply fertilizer based on soil test and crop stage. Split nitrogen doses into 2-3 applications. Remove weeds regularly so they do not steal nutrients.',
    tips: [
      'Apply fertilizer in split doses, not all at once',
      'Weed the field 2-3 times during crop growth',
      'Do not apply fertilizer on dry soil - water first',
    ],
  },
  {
    icon: 'bug',
    title: 'Pest & Disease Control',
    detail:
      'Scout your field twice a week. Start with natural remedies like neem oil before chemical pesticides. Use the AI Crop Doctor to identify the exact problem.',
    tips: [
      'Use neem oil spray for early pest control',
      'Spray in the evening to protect honeybees',
      'Rotate crops every season to break pest cycles',
    ],
  },
  {
    icon: 'sell',
    title: 'Harvest & Selling',
    detail:
      'Harvest at the right maturity for best quality and price. Dry produce properly before storing. Compare mandi prices in the app before selling.',
    tips: [
      'Harvest in the morning when it is cool',
      'Check mandi prices on KhetiMitra before selling',
      'Store produce in a dry, airy place',
    ],
  },
];
