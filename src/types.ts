import { zh as en } from './i18n/locales/en';
import { zh as hi } from './i18n/locales/hi';
import { zh as te } from './i18n/locales/te';

export type Lang = 'en' | 'hi' | 'te';

export const translations: Record<Lang, TranslationDict> = { en, hi, te };

export interface TranslationDict {
  appName: string;
  tagline: string;
  onboarding: {
    slides: { title: string; body: string }[];
    chooseLanguage: string;
    getStarted: string;
    next: string;
    skip: string;
  };
  profileForm: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    villageLabel: string;
    villagePlaceholder: string;
    stateLabel: string;
    landSizeLabel: string;
    soilLabel: string;
    waterLabel: string;
    langLabel: string;
    soilTypes: string[];
    waterOptions: string[];
    continueBtn: string;
    saved: string;
  };
  dashboard: {
    greetingMorning: string;
    greetingAfternoon: string;
    greetingEvening: string;
    question: string;
    actionCards: Record<
      ActionCardKey,
      { title: string; subtitle: string }
    >;
    weatherNow: string;
    windHumidity: string;
    marketHighlight: string;
    viewAll: string;
    tipTitle: string;
    tipBody: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    listening: string;
    tapToSpeak: string;
    tapAgainToStop: string;
    notSupported: string;
    youSaid: string;
    khetiMitraReplied: string;
    thinking: string;
    speaking: string;
    stop: string;
    repeat: string;
    tryAgain: string;
    useText: string;
    textPlaceholder: string;
    voiceError: string;
    tryAsking: string;
    suggestions: string[];
  };
  cropAdvisor: {
    title: string;
    subtitle: string;
    seasonLabel: string;
    seasons: string[];
    recommendBtn: string;
    resultTitle: string;
    resultSubtitle: string;
    whyThisCrop: string;
    duration: string;
    waterNeed: string;
    expectedYield: string;
    marketPrice: string;
    bestFor: string;
  };
  cropDoctor: {
    title: string;
    subtitle: string;
    step: string;
    cropLabel: string;
    symptomLabel: string;
    symptoms: string[];
    diagnoseBtn: string;
    resultTitle: string;
    diagnosis: string;
    cause: string;
    treatment: string;
    prevention: string;
    severity: string;
    anotherCheck: string;
  };
  guide: {
    title: string;
    subtitle: string;
    fromSeedToSale: string;
    stages: string[];
  };
  weather: {
    title: string;
    today: string;
    week: string;
    humidity: string;
    wind: string;
    rainChance: string;
    farmingTip: string;
    days: string[];
    conditions: Record<string, string>;
  };
  mandi: {
    title: string;
    subtitle: string;
    priceRise: string;
    priceFall: string;
    priceStable: string;
    bestPrice: string;
    perQuintal: string;
    updatedToday: string;
  };
  calendar: {
    title: string;
    subtitle: string;
    todayLabel: string;
    taskDue: string;
    overdue: string;
    markDone: string;
    done: string;
    addReminder: string;
    reminderTitle: string;
    reminderDate: string;
    addBtn: string;
    monthNames: string[];
    weekDays: string[];
  };
  farmProfile: {
    title: string;
    subtitle: string;
    farmDetails: string;
    editProfile: string;
    yourCrops: string;
    addCrop: string;
    removeCrop: string;
    settings: string;
    languagePref: string;
    signOutNote: string;
    saveChanges: string;
    savedToast: string;
  };
  common: {
    talkToMitra: string;
    back: string;
    min: string;
    days: string;
    perAcre: string;
    low: string;
    medium: string;
    high: string;
    of: string;
    km: string;
  };
}

export type ActionCardKey =
  | 'assistant'
  | 'cropAdvisor'
  | 'cropDoctor'
  | 'guide'
  | 'weather'
  | 'mandi'
  | 'calendar';

export type Screen =
  | 'onboarding'
  | 'profileSetup'
  | 'dashboard'
  | 'assistant'
  | 'cropAdvisor'
  | 'cropDoctor'
  | 'guide'
  | 'weather'
  | 'mandi'
  | 'calendar'
  | 'farmProfile';

export interface FarmerProfile {
  name: string;
  village: string;
  state: string;
  landSize: string;
  soilType: string;
  waterAvailability: string;
  language: Lang;
  crops: string[];
}

export interface Task {
  id: number;
  title: string;
  date: string;
  done: boolean;
  mine?: boolean;
}
