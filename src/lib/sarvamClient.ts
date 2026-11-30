import {
  supabaseUrl,
  supabaseAnonKey,
  isSupabaseConfigured,
} from './supabaseClient';
import type { SarvamStatus } from './sarvamConfig';
import { sampleReply } from './sampleReplies';

export type VoiceEngine = 'sarvam' | 'browser' | 'none';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

const FN_URL = isSupabaseConfigured
  ? `${supabaseUrl}/functions/v1/sarvam-chat`
  : '';

async function callSarvam(path: string, body: unknown, signal?: AbortSignal) {
  if (!isSupabaseConfigured) {
    throw new Error('Sarvam is not configured');
  }

  const res = await fetch(`${FN_URL}/${path}`, {
    method: 'POST',
    signal,
    headers: {
      Authorization: `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const msg =
      data && typeof data === 'object' && 'error' in data
        ? String((data as { error: unknown }).error)
        : `Request failed (${res.status})`;
    throw new Error(msg);
  }

  if (!data || typeof data !== 'object') {
    throw new Error('Empty response from AI service');
  }

  return data as Record<string, unknown>;
}

export async function sarvamStatus(): Promise<SarvamStatus> {
  if (!isSupabaseConfigured) {
    return { available: false, checkedAt: Date.now() };
  }

  try {
    const data = await callSarvam(
      'chat',
      {
        messages: [{ role: 'user', content: 'ping' }],
        language: 'en-IN',
      }
    );

    return {
      available: Boolean(data.reply),
      checkedAt: Date.now(),
    };
  } catch {
    return { available: false, checkedAt: Date.now() };
  }
}

export async function askSarvam(
  history: ChatTurn[],
  question: string,
  language: string,
  farmContext: string,
  signal?: AbortSignal
): Promise<string> {
  try {
    const data = await callSarvam(
      'chat',
      {
        messages: [...history, { role: 'user', content: question }],
        language,
        farmContext,
      },
      signal
    );

    const reply = data.reply;

    if (typeof reply !== 'string' || !reply.trim()) {
      throw new Error('AI gave an empty reply');
    }

    return reply.trim();
  } catch (e) {
    const msg = e instanceof Error ? e.message : '';

    if (
      msg.includes('not configured') ||
      msg.includes('Failed to fetch') ||
      msg.includes('503')
    ) {
      return sampleReply(question, language);
    }

    throw e;
  }
}

export async function sarvamTTS(
  text: string,
  language: string,
  signal?: AbortSignal
): Promise<string> {
  const data = await callSarvam('tts', { text, language }, signal);
  const audio = data.audio;

  if (typeof audio !== 'string' || !audio) {
    throw new Error('No audio returned');
  }

  return audio;
}

export async function sarvamSTT(
  blob: Blob,
  language: string,
  signal?: AbortSignal
): Promise<string> {
  if (!isSupabaseConfigured) {
    throw new Error('Sarvam is not configured');
  }

  const form = new FormData();
  form.append('file', blob, 'speech.webm');
  form.append('language', language);

  const res = await fetch(`${FN_URL}/stt`, {
    method: 'POST',
    signal,
    headers: {
      Authorization: `Bearer ${supabaseAnonKey}`,
    },
    body: form,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const msg =
      data && typeof data === 'object' && 'error' in data
        ? String((data as { error: unknown }).error)
        : `Speech recognition failed (${res.status})`;

    throw new Error(msg);
  }

  if (
    !data ||
    typeof data !== 'object' ||
    typeof (data as { transcript?: unknown }).transcript !== 'string'
  ) {
    throw new Error('No transcript returned');
  }

  return (data as { transcript: string }).transcript;
}
