import { createClient } from '@supabase/supabase-js';

// Used only to sign in and out. Both values are public; data access goes through /api/admin.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL || 'https://tlnyukovbhvpxfpucxnv.supabase.co',
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable__w8dnzMPWep4y-J8vDlsvw_r93kh57p',
);
