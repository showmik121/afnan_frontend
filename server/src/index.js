import { createApp } from './app.js';
import { getSupabase } from './supabase.js';

try {
  getSupabase(); // fail at startup, not on the first message
} catch (err) {
  console.error(err.message);
  process.exit(1);
}

const port = Number(process.env.PORT) || 3001;
createApp(getSupabase).listen(port, () => console.log(`API listening on http://localhost:${port}`));
