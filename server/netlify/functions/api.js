import { saveEnquiry } from '../../src/enquiries.js';
import { supabase } from '../../src/supabase.js';

export default async (req) => {
  if (req.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 });
  const type = new URL(req.url).pathname.replace(/^\/api\//, '');
  const body = await req.json().catch(() => null);
  const result = await saveEnquiry(type, body, supabase);
  return Response.json(result.body, { status: result.status });
};

export const config = { path: '/api/:type' };
