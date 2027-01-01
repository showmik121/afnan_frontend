import { createClient } from '@supabase/supabase-js';

// Both values are public by design (they ship to the browser); Row Level Security protects the data.
// Never put a secret / service_role key here.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://tlnyukovbhvpxfpucxnv.supabase.co';
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable__w8dnzMPWep4y-J8vDlsvw_r93kh57p';

export const supabase = createClient(url, key, { auth: { persistSession: false } });
