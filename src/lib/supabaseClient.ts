import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  throw new Error(
    'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in environment. ' +
      'These are pre-configured in this environment; check .env.'
  );
}

export const supabaseUrl = url as string;
export const supabaseAnonKey = anonKey as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
