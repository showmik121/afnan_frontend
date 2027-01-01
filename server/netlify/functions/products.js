import { handleRequest } from '../../src/router.js';
import { getSupabase } from '../../src/supabase.js';

export default async (req) => {
  const { status, body, headers } = await handleRequest({ method: req.method, path: new URL(req.url).pathname, text: '' }, getSupabase);
  return Response.json(body, { status, headers });
};

// No rate limit rule: the free plan's two are in use. CDN caching (see catalogue.js) absorbs repeat visits.
export const config = { path: '/api/products' };
