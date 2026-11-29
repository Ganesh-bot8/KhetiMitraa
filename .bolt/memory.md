# Project memory

## Product intent & audience

- KhetiMitra: agricultural assistant app for Indian farmers, now voice-first.
- AI assistant is the central experience; existing screens and features preserved.
- Target users: farmers who speak Telugu, Hindi, or English; answers must be short, practical, jargon-free, and conversational.
- Farmer profile (name, soil, water, land size, crops) is sent to every AI response for personalized advice.

## Brand personality & voice

- Warm, natural, plain-language conversational tone.
- Avoids technical agricultural terms unless explained.
- Greets farmer by name; asks follow-up questions when context (soil, water, season, land) is missing.

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons; `@/` import alias maps to `src/`.
- Existing dashboard and design untouched; a floating mic button added on dashboard for quick assistant access.
- Assistant UI: large pulsing mic button, live listening/transcription text, thinking spinner, speaking state.
- Stop and Repeat controls during/after spoken replies; keyboard button reveals text-input fallback.
- Header shows honest engine badge: "Sarvam" or "Browser" depending on active speech provider.
- Clear error UI with "Try again" and "Type instead" fallback options on mic/API failures; never fake a successful voice connection.
- Responsive and mobile-friendly (farmers expected to use phones).

## Decisions, constraints & rationale

- Upgrade-only constraint: do not redesign or remove working features.
- Multi-language voice: Telugu, Hindi, English; language auto-read from farmer's selected language.
- Speech providers: Sarvam AI preferred for Indian languages; browser Web Speech API as fallback. Never expose API keys in frontend.
- All Sarvam API calls (recognition, chat, TTS) routed through Supabase Edge Function holding `SARVAM_API_KEY` server-side.
- Conversation memory: last 12 turns retained for follow-up questions.
- Web Speech API used directly in browser where supported; Sarvam used when credentials configured.
- Documentation: `SARVAM_SETUP.md` covers secret setup, optional model overrides, and degraded-mode behavior.

## Open questions & assumptions

- Live mic/speech flow could not be tested in build environment; on-device spoken test needed.
- Sarvam AI high-quality voices require `SARVAM_API_KEY` Supabase secret to be set; until then browser voice is used.
- Assumed Supabase project is deployed and Edge Functions are operational.