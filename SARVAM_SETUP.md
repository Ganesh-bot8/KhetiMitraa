# Sarvam AI Setup (KhetiMitra voice)

KhetiMitra talks to Sarvam AI (speech-to-text, chat, text-to-speech) through a
secure Supabase Edge Function (`sarvam-chat`). The API key is stored server-side
as an Edge Function secret and is **never** exposed to the browser.

## 1. Get a Sarvam AI API key

Sign up at https://dashboard.sarvam.ai and copy your subscription key.

## 2. Add the secret to Supabase

In the Supabase Dashboard → Edge Functions → Secrets, add:

| Secret name        | Required | Default if missing           |
|--------------------|----------|------------------------------|
| `SARVAM_API_KEY`   | yes      | – (feature falls back to browser voice) |
| `SARVAM_CHAT_MODEL`| no       | `sarvam-m`                   |
| `SARVAM_TTS_MODEL` | no       | `bulbul:v2`                  |
| `SARVAM_STT_MODEL` | no       | `saarika:v2`                 |

Redeploy the `sarvam-chat` function after adding secrets.

## 3. What the app does without the key

- The header badge shows **"Browser"** instead of **"Sarvam"**.
- Voice input uses the Web Speech API (works well in Chrome/Edge on Android).
- Spoken replies use the browser's built-in speech synthesis.
- If the browser has no voice support at all, the assistant shows a clear
  message and a text input fallback. Nothing pretends to be connected.

## 4. Endpoints (all proxied by the edge function)

- `POST /chat` — farm-aware chat completion in the farmer's language
- `POST /tts`  — text-to-speech (base64 WAV)
- `POST /stt`  — audio upload → transcript

## 5. Environment variable placeholders

Frontend placeholder names live in `src/lib/sarvamConfig.ts`.
Edge function defaults live in `supabase/functions/sarvam-chat/env.ts`.
Do not put real keys in either file.
