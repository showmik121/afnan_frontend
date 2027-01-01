import { createClient } from '@supabase/supabase-js';

const DEFAULT_URL = 'https://tlnyukovbhvpxfpucxnv.supabase.co';
// Public by design: on its own it can only do what Row Level Security allows.
const DEFAULT_PUBLISHABLE_KEY = 'sb_publishable__w8dnzMPWep4y-J8vDlsvw_r93kh57p';
const NO_SESSION = { persistSession: false, autoRefreshToken: false };

const url = () => process.env.SUPABASE_URL || DEFAULT_URL;
export const storageUrl = url;
const publishableKey = () => process.env.SUPABASE_PUBLISHABLE_KEY || DEFAULT_PUBLISHABLE_KEY;
let secretClient;

// Bypasses Row Level Security. Only for the public forms. The key comes from the environment, never from code.
export function getSupabase() {
  if (secretClient) return secretClient;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!key) throw new Error('SUPABASE_SECRET_KEY is not set. Add it in Netlify environment variables, or in server/.env for local runs.');
  secretClient = createClient(url(), key, { auth: NO_SESSION });
  return secretClient;
}

export const adminDeps = {
  // Checks whether a token is genuine.
  getAuthClient: () => createClient(url(), publishableKey(), { auth: NO_SESSION }),
  // Queries run as the signed-in user, so Row Level Security applies.
  getUserClient: (token) => createClient(url(), publishableKey(), { auth: NO_SESSION, global: { headers: { Authorization: `Bearer ${token}` } } }),
};
