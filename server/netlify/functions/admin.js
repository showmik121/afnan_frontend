import { handleRequest } from '../../src/router.js';
import { getSupabase, adminDeps } from '../../src/supabase.js';

export default async (req) => {
  const url = new URL(req.url);
  const { status, body } = await handleRequest(
    { method: req.method, path: url.pathname, query: url.search, text: await req.text(), authorization: req.headers.get('authorization') },
    getSupabase,
    adminDeps,
  );
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
};

export const config = {
  path: '/api/admin/*',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
