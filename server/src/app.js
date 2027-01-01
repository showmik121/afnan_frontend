import express from 'express';
import { handleRequest, tooLarge, MAX_BODY_BYTES } from './router.js';
import { fail } from './http.js';
import { adminDeps as supabaseAdminDeps } from './supabase.js';

export function createApp(getDb, adminDeps = supabaseAdminDeps) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.text({ type: () => true, limit: MAX_BODY_BYTES }));

  app.use(async (req, res) => {
    const text = typeof req.body === 'string' ? req.body : '';
    const result = await handleRequest({ method: req.method, path: req.path, query: req.originalUrl.split('?')[1] || '', text, authorization: req.get('authorization') }, getDb, adminDeps);
    res.status(result.status).set(result.headers || {}).json(result.body);
  });

  // Body parsing errors from express.text
  app.use((err, req, res, next) => {
    const result = err.type === 'entity.too.large' ? tooLarge() : fail(400, 'bad_request', 'Bad request');
    res.status(result.status).json(result.body);
  });

  return app;
}
