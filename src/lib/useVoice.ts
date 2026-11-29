import { useCallback, useEffect, useRef, useState } from 'react';
import { sarvamSTT, sarvamTTS, askSarvam, sarvamStatus } from './sarvamClient';
import type { ChatTurn } from './sarvamClient';
import type { SarvamStatus } from './sarvamConfig';

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';

interface UseVoiceOptions {
  lang: string; // BCP47 e.g. 'te-IN'
  farmContext: string;
  historyRef: React.MutableRefObject<ChatTurn[]>;
  onReply: (text: string) => void;
  onRecognized?: (text: string) => void;
}

interface UseVoiceReturn {
  state: VoiceState;
  errorMsg: string | null;
  interim: string;
  micSupported: boolean;
  sarvamAvailable: boolean | null;
  usingSarvam: boolean;
  startListening: () => void;
  stopListening: () => void;
  send: (text: string) => Promise<void>;
  speak: (text: string) => Promise<void>;
  stopSpeaking: () => void;
  clearError: () => void;
}

/* Minimal typings for vendor-prefixed Web Speech API */
interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: { length: number; [i: number]: { isFinal: boolean; 0: { transcript: string } } };
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null) as SpeechRecognitionCtor | null;
}

export function useVoice(opts: UseVoiceOptions): UseVoiceReturn {
  const { lang, farmContext, historyRef, onReply, onRecognized } = opts;

  const [state, setState] = useState<VoiceState>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [interim, setInterim] = useState('');
  const [sarvamAvailable, setSarvamAvailable] = useState<boolean | null>(null);
  const [usingSarvamSTT, setUsingSarvamSTT] = useState(false);

  const ctor = getRecognitionCtor();
  const micSupported = Boolean(ctor);

  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const manualStopRef = useRef(false);
  const optsRef = useRef(opts);
  optsRef.current = opts;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const st = await sarvamStatus();
      if (!cancelled) setSarvamAvailable(st.available);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const stopSpeaking = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setState((s) => (s === 'speaking' ? 'idle' : s));
  }, []);

  const speak = useCallback(
    async (text: string) => {
      stopSpeaking();
      setState('speaking');
      const done = () => setState((s) => (s === 'speaking' ? 'idle' : s));
      // Prefer Sarvam TTS for Indian languages when available
      if (sarvamAvailable && lang !== 'en-IN') {
        try {
          const b64 = await sarvamTTS(text, lang);
          const audio = new Audio(`data:audio/wav;base64,${b64}`);
          audioRef.current = audio;
          audio.onended = done;
          audio.onerror = () => {
            // fall back to browser voice
            browserSpeak(text, lang, done);
          };
          await audio.play().catch(() => browserSpeak(text, lang, done));
          return;
        } catch {
          /* fall through to browser TTS */
        }
      }
      browserSpeak(text, lang, done);
    },
    [lang, sarvamAvailable, stopSpeaking]
  );

  const finalizeReply = useCallback(
    async (reply: string) => {
      onReply(reply);
      const turn: ChatTurn = { role: 'assistant', content: reply };
      historyRef.current = [...historyRef.current, turn].slice(-12);
      await speak(reply);
    },
    [historyRef, onReply, speak]
  );

  const send = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q) return;
      setErrorMsg(null);
      setState('processing');
      try {
        const reply = await askSarvam(
          historyRef.current,
          q,
          lang,
          farmContext
        );
        await finalizeReply(reply);
      } catch (e) {
        setState('error');
        setErrorMsg(e instanceof Error ? e.message : 'AI request failed');
      }
    },
    [farmContext, finalizeReply, historyRef, lang]
  );

  const handleFinalTranscript = useCallback(
    async (text: string) => {
      if (onRecognized) onRecognized(text);
      setInterim('');
      await send(text);
    },
    [onRecognized, send]
  );

  const startBrowserListening = useCallback(() => {
    if (!ctor) return;
    manualStopRef.current = false;
    const rec = new ctor();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    let finalSoFar = '';
    rec.onresult = (e) => {
      let interimText = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalSoFar += r[0].transcript + ' ';
        else interimText += r[0].transcript;
      }
      setInterim(interimText);
      if (finalSoFar.trim()) {
        const text = finalSoFar.trim();
        finalSoFar = '';
        try { rec.stop(); } catch { /* noop */ }
        handleFinalTranscript(text);
      }
    };
    rec.onerror = (e) => {
      if (e.error === 'no-speech') return;
      setState('error');
      setErrorMsg(
        e.error === 'not-allowed'
          ? 'Microphone permission denied. Allow mic access or type your question below.'
          : `Voice error: ${e.error}`
      );
    };
    rec.onend = () => {
      if (manualStopRef.current) return; // user pressed stop
      // auto-restart unless we are processing/speaking a reply
      setState((s) => (s === 'listening' ? 'listening' : s));
    };
    recRef.current = rec;
    try {
      rec.start();
      setState('listening');
    } catch {
      setState('error');
      setErrorMsg('Could not start the microphone. Try typing instead.');
    }
  }, [ctor, handleFinalTranscript, lang]);

  const startSarvamListening = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (ev) => chunksRef.current.push(ev.data);
      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (manualStopRef.current && chunksRef.current.length === 0) return;
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (blob.size < 1200) {
          setState('idle');
          return; // too short / silence
        }
        setState('processing');
        try {
          const transcript = await sarvamSTT(blob, lang);
          if (transcript.trim()) await handleFinalTranscript(transcript.trim());
          else setState('idle');
        } catch (e) {
          setState('error');
          setErrorMsg(e instanceof Error ? e.message : 'Speech recognition failed');
        }
      };
      mediaRef.current = mr;
      mr.start();
      setState('listening');
    } catch {
      // mic denied or unsupported - fall back to browser STT
      if (micSupported) startBrowserListening();
      else {
        setState('error');
        setErrorMsg('Microphone unavailable. Please type your question below.');
      }
    }
  }, [handleFinalTranscript, lang, micSupported, startBrowserListening]);

  const startListening = useCallback(() => {
    setErrorMsg(null);
    stopSpeaking();
    if (sarvamAvailable) {
      setUsingSarvamSTT(true);
      void startSarvamListening();
    } else if (micSupported) {
      setUsingSarvamSTT(false);
      startBrowserListening();
    } else {
      setState('error');
      setErrorMsg('Voice input is not supported on this device. Please type below.');
    }
  }, [micSupported, sarvamAvailable, startBrowserListening, startSarvamListening, stopSpeaking]);

  const stopListening = useCallback(() => {
    manualStopRef.current = true;
    if (recRef.current) {
      try { recRef.current.stop(); } catch { /* noop */ }
      recRef.current = null;
    }
    if (mediaRef.current && mediaRef.current.state !== 'inactive') {
      mediaRef.current.stop();
    }
    setState((s) => (s === 'listening' ? 'idle' : s));
    setInterim('');
  }, []);

  const clearError = useCallback(() => {
    setErrorMsg(null);
    setState((s) => (s === 'error' ? 'idle' : s));
  }, []);

  useEffect(
    () => () => {
      if (recRef.current) { try { recRef.current.abort(); } catch { /* noop */ } }
      if (mediaRef.current && mediaRef.current.state !== 'inactive') mediaRef.current.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    []
  );

  return {
    state,
    errorMsg,
    interim,
    micSupported,
    sarvamAvailable,
    usingSarvam: usingSarvamSTT,
    startListening,
    stopListening,
    send,
    speak,
    stopSpeaking,
    clearError,
  };
}

function browserSpeak(text: string, lang: string, done: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    done();
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.95;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find((x) => x.lang === lang) ?? voices.find((x) => x.lang.startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  u.onend = done;
  u.onerror = done;
  window.speechSynthesis.speak(u);
}


