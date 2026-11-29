// Sarvam AI credentials for the sarvam-chat edge function.
// These are placeholders only - the real values are read from Supabase
// Edge Function secrets at runtime (never from frontend code).
//
// To configure: the Sarvam key must exist as an Edge Function secret named
// SARVAM_API_KEY. See SARVAM_SETUP.md in the project root.
export const SARVAM_ENV_KEYS = {
  apiKey: 'SARVAM_API_KEY',
  chatModel: 'SARVAM_CHAT_MODEL',
  ttsModel: 'SARVAM_TTS_MODEL',
  sttModel: 'SARVAM_STT_MODEL',
};
