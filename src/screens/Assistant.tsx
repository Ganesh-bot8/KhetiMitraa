import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Send,
  RotateCcw,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  AlertTriangle,
  Keyboard,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../AppContext';
import { ScreenHeader } from '../components/ScreenHeader';
import { useVoice } from '../lib/useVoice';
import type { ChatTurn } from '../lib/sarvamClient';

const LANG_BCP47 = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN' } as const;

interface Msg extends ChatTurn {
  id: number;
}

export default function Assistant() {
  const { t, lang, profile } = useApp();
  const a = t.assistant;

  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [showTextInput, setShowTextInput] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<ChatTurn[]>([]);
  const idRef = useRef(1);

  const farmContext = useMemo(() => {
    if (!profile) return 'unknown';
    return [
      `Name: ${profile.name}`,
      `Village: ${profile.village}, ${profile.state}`,
      `Land: ${profile.landSize || '?'} acres`,
      `Soil: ${profile.soilType}`,
      `Water: ${profile.waterAvailability}`,
      `Crops: ${profile.crops.length ? profile.crops.join(', ') : 'not set'}`,
    ].join(' | ');
  }, [profile]);

  const pushMsg = (role: 'user' | 'assistant', text: string) => {
    setMessages((m) => [...m, { id: idRef.current++, role, content: text }]);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  const voice = useVoice({
    lang: LANG_BCP47[lang],
    farmContext,
    historyRef,
    onReply: (reply) => pushMsg('assistant', reply),
    onRecognized: (text) => pushMsg('user', text),
  });

  const { state, errorMsg, interim, micSupported, sarvamAvailable } = voice;

  // First-time greeting (spoken, profile-aware)
  useEffect(() => {
    if (!profile) return;
    const name = profile.name.split(' ')[0];
    const greeting =
      lang === 'te'
        ? `నమస్కారం ${name}! నేను మీ KhetiMitra. వ్యవసాయం గురించి ఏదైనా అడగండి.`
        : lang === 'hi'
          ? `नमस्ते ${name}! मैं आपका KhetiMitra हूँ। खेती के बारे में कुछ भी पूछिए।`
          : `Hello ${name}! I am your KhetiMitra. Ask me anything about your farm.`;
    setMessages([{ id: idRef.current++, role: 'assistant', content: greeting }]);
    historyRef.current = [{ role: 'assistant', content: greeting }];
    voice.speak(greeting);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const statusText =
    state === 'listening'
      ? a.listening
      : state === 'processing'
        ? t.assistant.thinking
        : state === 'speaking'
          ? t.assistant.speaking
          : '';

  const canRepeat = messages.length > 1;
  const lastBot = [...messages].reverse().find((m) => m.role === 'assistant');

  const submitInput = async () => {
    if (!input.trim()) return;
    pushMsg('user', input.trim());
    setInput('');
    await voice.send(input.trim());
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col">
      <ScreenHeader title={a.title} subtitle={a.subtitle}>
        <span
          className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${
            sarvamAvailable === null
              ? 'bg-white/10 text-forest-100'
              : sarvamAvailable
                ? 'bg-leaf-400 text-forest-900'
                : 'bg-cream-400 text-forest-900'
          }`}
          title={
            sarvamAvailable
              ? 'Sarvam AI connected'
              : 'Sarvam AI not configured - using browser voice'
          }
        >
          {sarvamAvailable ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
          {sarvamAvailable ? 'Sarvam' : 'Browser'}
        </span>
      </ScreenHeader>

      <main className="flex-1 px-5 py-5 max-w-lg mx-auto w-full pb-56">
        {/* conversation */}
        <div className="space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  m.role === 'user'
                    ? 'bg-forest-800 text-white rounded-br-md'
                    : 'bg-white text-forest-900 rounded-bl-md border border-forest-100'
                }`}
              >
                <p className="text-[11px] font-bold opacity-60 mb-1">
                  {m.role === 'user' ? a.youSaid : a.khetiMitraReplied}
                </p>
                {m.content}
              </div>
            </div>
          ))}
          {state === 'processing' && (
            <div className="flex justify-start">
              <div className="bg-white border border-forest-100 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-forest-300 animate-bounce"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
          {interim && (
            <div className="flex justify-end">
              <div className="max-w-[85%] px-4 py-3 rounded-2xl text-sm bg-forest-100 text-forest-800 italic rounded-br-md border border-forest-200">
                {interim}...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* suggestions only before first real question */}
        {messages.length <= 1 && state === 'idle' && (
          <div className="mt-6 animate-fade-up">
            <p className="font-semibold text-forest-900 mb-3 text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-leaf-600" /> {a.tryAsking}:
            </p>
            <div className="flex flex-col gap-2">
              {a.suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    pushMsg('user', s);
                    voice.send(s);
                  }}
                  className="bg-white border-2 border-forest-100 hover:border-forest-400 text-forest-900 text-sm font-semibold px-4 py-3 rounded-2xl text-left shadow-sm transition active:scale-[0.98]"
                >
                  "{s}"
                </button>
              ))}
            </div>
          </div>
        )}

        {/* error banner with honest messaging + text fallback */}
        {errorMsg && (
          <div className="mt-4 bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex gap-3 animate-fade-up">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-red-800">{errorMsg}</p>
              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => { voice.clearError(); voice.startListening(); }}
                  className="text-xs font-bold text-red-700 underline"
                >
                  {t.assistant.tryAgain}
                </button>
                <button
                  onClick={() => { voice.clearError(); setShowTextInput(true); }}
                  className="text-xs font-bold text-red-700 underline flex items-center gap-1"
                >
                  <Keyboard className="w-3.5 h-3.5" /> {t.assistant.useText}
                </button>
              </div>
            </div>
          </div>
        )}

        {voice.state === 'error' && !errorMsg && (
          <p className="mt-3 text-xs text-red-700 text-center">{t.assistant.voiceError}</p>
        )}
      </main>

      {/* bottom control dock */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-forest-100 px-4 pt-4 pb-6">
        <div className="max-w-lg mx-auto space-y-3">
          {/* status line */}
          {statusText && (
            <p
              className={`text-center text-sm font-bold ${
                state === 'listening'
                  ? 'text-forest-800'
                  : state === 'speaking'
                    ? 'text-leaf-700'
                    : 'text-cream-700'
              }`}
            >
              {statusText}
            </p>
          )}

          {/* speaking controls */}
          {state === 'speaking' && (
            <div className="flex gap-2">
              <button
                onClick={voice.stopSpeaking}
                className="flex-1 flex items-center justify-center gap-2 bg-cream-100 border-2 border-cream-300 text-cream-800 font-bold py-3 rounded-2xl active:scale-[0.98] transition"
              >
                <VolumeX className="w-5 h-5" /> {t.assistant.stop}
              </button>
              {lastBot && (
                <button
                  onClick={() => voice.speak(lastBot.content)}
                  className="flex-1 flex items-center justify-center gap-2 bg-forest-100 border-2 border-forest-300 text-forest-800 font-bold py-3 rounded-2xl active:scale-[0.98] transition"
                >
                  <RotateCcw className="w-5 h-5" /> {t.assistant.repeat}
                </button>
              )}
            </div>
          )}

          {/* text input fallback */}
          {(showTextInput || !micSupported) && (
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && void submitInput()}
                placeholder={a.textPlaceholder}
                className="flex-1 text-base px-4 py-3 rounded-full border-2 border-forest-200 focus:border-forest-600 focus:outline-none text-forest-950 placeholder:text-forest-400"
              />
              <button
                onClick={() => void submitInput()}
                disabled={!input.trim()}
                aria-label="Send"
                className="w-12 h-12 rounded-full bg-forest-800 text-white flex items-center justify-center disabled:opacity-40 hover:bg-forest-700 transition active:scale-95"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* main mic button */}
          <div className="flex items-center gap-3">
            {state === 'idle' && micSupported && !showTextInput && (
              <button
                onClick={() => setShowTextInput(true)}
                aria-label={t.assistant.useText}
                className="w-14 h-14 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center hover:bg-forest-200 transition active:scale-95 shrink-0"
              >
                <Keyboard className="w-6 h-6" />
              </button>
            )}
            {state === 'idle' && micSupported && showTextInput && (
              <button
                onClick={() => { setShowTextInput(false); voice.startListening(); }}
                aria-label={a.tapToSpeak}
                className="w-14 h-14 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center hover:bg-forest-200 transition active:scale-95 shrink-0"
              >
                <Mic className="w-6 h-6" />
              </button>
            )}
            <button
              onClick={() =>
                state === 'listening' ? voice.stopListening() : voice.startListening()
              }
              disabled={state === 'processing' || (!micSupported && !showTextInput && state === 'idle')}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-4 rounded-2xl font-bold shadow-soft transition active:scale-[0.98] disabled:opacity-50 ${
                state === 'listening'
                  ? 'bg-red-500 text-white'
                  : state === 'processing'
                    ? 'bg-cream-300 text-forest-900'
                    : state === 'speaking'
                      ? 'bg-leaf-400 text-forest-900'
                      : 'bg-leaf-400 hover:bg-leaf-300 text-forest-900'
              }`}
            >
              {state === 'listening' ? (
                <Square className="w-8 h-8" />
              ) : state === 'processing' ? (
                <span className="w-8 h-8 rounded-full border-4 border-forest-700 border-t-transparent animate-spin" />
              ) : state === 'speaking' ? (
                <Volume2 className="w-8 h-8" />
              ) : (
                <Mic className="w-8 h-8" />
              )}
              <span className="text-sm">
                {state === 'listening'
                  ? a.tapAgainToStop
                  : state === 'processing'
                    ? t.assistant.thinking
                    : state === 'speaking'
                      ? a.tapAgainToStop
                      : a.tapToSpeak}
              </span>
            </button>
          </div>

          {canRepeat && state !== 'speaking' && lastBot && (
            <button
              onClick={() => voice.speak(lastBot.content)}
              className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-forest-700 hover:text-forest-900 py-1"
            >
              <Volume2 className="w-4 h-4" /> {t.assistant.repeat}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
