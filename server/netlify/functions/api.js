import { handleRequest, tooLarge, MAX_BODY_BYTES } from '../../src/router.js';
import { getSupabase } from '../../src/supabase.js';

const reply = ({ status, body }) => Response.json(body, { status });

export default async (req) => {
  if (Number(req.headers.get('content-length')) > MAX_BODY_BYTES) return reply(tooLarge());
  const text = await req.text();
  return reply(await handleRequest({ method: req.method, path: new URL(req.url).pathname, text }, getSupabase));
};

// Netlify answers 429 by itself once one IP passes the limit.
export const config = {
  path: ['/api/contact', '/api/dealer'],
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
