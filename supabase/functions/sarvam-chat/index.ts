import { SARVAM_ENV_KEYS } from './env.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const SARVAM_BASE = 'https://api.sarvam.ai';

const CHAT_MODEL = Deno.env.get(SARVAM_ENV_KEYS.chatModel) ?? 'sarvam-m';
const TTS_MODEL = Deno.env.get(SARVAM_ENV_KEYS.ttsModel) ?? 'bulbul:v2';
const STT_MODEL = Deno.env.get(SARVAM_ENV_KEYS.sttModel) ?? 'saarika:v2';

const BCP47_TO_SARVAM: Record<string, string> = {
  'te-IN': 'te-IN',
  'hi-IN': 'hi-IN',
  'en-IN': 'en-IN',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function err(message: string, status = 400) {
  return json({ error: message }, status);
}

function mapLang(lang?: string): string {
  if (!lang) return 'en-IN';
  return BCP47_TO_SARVAM[lang] ?? 'en-IN';
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const apiKey = Deno.env.get(SARVAM_ENV_KEYS.apiKey);
  if (!apiKey) {
    return err(
      'Sarvam AI is not configured. Add SARVAM_API_KEY as an Edge Function secret.',
      503
    );
  }

  try {
    const url = new URL(req.url);
    const route = url.pathname.replace(/\/sarvam-chat$/, '') || '/';
    const body = await req.json();

    const authHeaders = {
      'api-subscription-key': apiKey,
      'Content-Type': 'application/json',
    };

    // POST /sarvam-chat/chat - farm-aware chat completion
    if (route === '/chat' || route === '/' || route === '/sarvam-chat') {
      const { messages, language, farmContext } = body as {
        messages?: ChatMessage[];
        language?: string;
        farmContext?: string;
      };
      if (!Array.isArray(messages) || messages.length === 0) {
        return err('messages array is required');
      }
      const lang = mapLang(language);
      const systemPrompt =
        `You are KhetiMitra, a friendly AI farming companion for Indian farmers. ` +
        `Reply ONLY in ${lang} script and language. Keep answers short (2-4 sentences), ` +
        `simple and practical - avoid technical agricultural words unless you explain them ` +
        `in easy words. The farmer's details: ${farmContext ?? 'unknown'}. ` +
        `If asked something you cannot verify (like today's exact market price), say so honestly ` +
        `and suggest checking the Mandi Prices page in the app.`;

      const res = await fetch(`${SARVAM_BASE}/v1/chat/completions`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          model: CHAT_MODEL,
          messages: [{ role: 'system', content: systemPrompt }, ...messages],
          temperature: 0.6,
          max_tokens: 400,
        }),
      });
      if (!res.ok) {
        const text = await res.text();
        return json({ error: `Sarvam chat error (${res.status}): ${text}`.slice(0, 300) }, 502);
      }
      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content;
      if (typeof reply !== 'string' || !reply.trim()) {
        return err('Unexpected Sarvam chat response', 502);
      }
      return json({ reply: reply.trim() });
    }

    // POST /sarvam-chat/tts - text to speech, returns { audio: base64 }
    if (route === '/tts') {
      const { text, language, speaker } = body as {
        text?: string;
        language?: string;
        speaker?: string;
      };
      if (!text || !text.trim()) return err('text is required');
      const lang = mapLang(language);
      const res = await fetch(`${SARVAM_BASE}/v1/text-to-speech`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          inputs: [text.slice(0, 1500)],
          model: TTS_MODEL,
          speech_sample_rate: 22050,
          target_language: lang,
          speaker,
          enable_preprocessing: true,
        }),
      });
      if (!res.ok) {
        const text = await res.text();
        return json({ error: `Sarvam TTS error (${res.status}): ${text}`.slice(0, 300) }, 502);
      }
      const data = await res.json();
      const audioB64 = data?.audios?.[0];
      if (typeof audioB64 !== 'string') return err('Unexpected Sarvam TTS response', 502);
      return json({ audio: audioB64, encoding: 'wav_base64' });
    }

    // POST /sarvam-chat/stt - multipart audio upload, returns { transcript }
    if (route === '/stt') {
      const form = await req.formData();
      const file = form.get('file');
      if (!(file instanceof File)) return err('file (audio) is required');
      const lang = mapLang((form.get('language') as string) ?? undefined);
      const upstream = new FormData();
      upstream.append('file', file, 'speech.webm');
      upstream.append('model', STT_MODEL);
      upstream.append('language_code', lang);
      const res = await fetch(`${SARVAM_BASE}/v1/speech-to-text`, {
        method: 'POST',
        headers: { 'api-subscription-key': apiKey },
        body: upstream,
      });
      if (!res.ok) {
        const text = await res.text();
        return json({ error: `Sarvam STT error (${res.status}): ${text}`.slice(0, 300) }, 502);
      }
      const data = await res.json();
      const transcript = data?.transcript;
      if (typeof transcript !== 'string') return err('Unexpected Sarvam STT response', 502);
      return json({ transcript });
    }

    return err('Unknown route', 404);
  } catch (e) {
    return err(e instanceof Error ? e.message : 'Unexpected server error', 500);
  }
});
