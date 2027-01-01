import { createClient } from '@supabase/supabase-js';

// The publishable key is safe to commit: Row Level Security only allows inserting messages.
// Never put a secret / service_role key here; use an environment variable for that.
const url = process.env.SUPABASE_URL || 'https://tlnyukovbhvpxfpucxnv.supabase.co';
const key = process.env.SUPABASE_PUBLISHABLE_KEY || 'sb_publishable__w8dnzMPWep4y-J8vDlsvw_r93kh57p';

export const supabase = createClient(url, key, { auth: { persistSession: false } });
