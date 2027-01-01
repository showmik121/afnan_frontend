import { createApp } from './app.js';
import { supabase } from './supabase.js';

const port = Number(process.env.PORT) || 3001;
createApp(supabase).listen(port, () => console.log(`API listening on http://localhost:${port}`));
