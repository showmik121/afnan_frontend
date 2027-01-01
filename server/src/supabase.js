import { createClient } from '@supabase/supabase-js';

// Server only. The secret key bypasses Row Level Security: set it in the environment, never in code.
const DEFAULT_URL = 'https://tlnyukovbhvpxfpucxnv.supabase.co';
let client;

export function getSupabase() {
  if (client) return client;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!key) throw new Error('SUPABASE_SECRET_KEY is not set. Add it in Netlify environment variables, or in server/.env for local runs.');
  client = createClient(process.env.SUPABASE_URL || DEFAULT_URL, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
