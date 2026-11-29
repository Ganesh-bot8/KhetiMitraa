// Sarvam AI configuration (frontend).
//
// The API key is NEVER stored here. The browser calls the `sarvam-chat`
// Supabase Edge Function, which injects the SARVAM_API_KEY secret server-side.
// To enable Sarvam, add the SARVAM_API_KEY secret to your project
// (see SARVAM_SETUP.md). Without it the app falls back to the browser's
// built-in Web Speech API.
export const SARVAM_ENV_KEYS = {
  apiKey: 'SARVAM_API_KEY',
  chatModel: 'SARVAM_CHAT_MODEL',
  ttsModel: 'SARVAM_TTS_MODEL',
  sttModel: 'SARVAM_STT_MODEL',
} as const;

export interface SarvamStatus {
  available: boolean;
  checkedAt: number | null;
}
