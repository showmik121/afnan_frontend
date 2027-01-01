import express from 'express';
import { saveEnquiry } from './enquiries.js';

export function createApp(db) {
  const app = express();
  app.use(express.json({ limit: '20kb' }));

  app.post('/api/:type', async (req, res, next) => {
    try {
      const result = await saveEnquiry(req.params.type, req.body, db);
      res.status(result.status).json(result.body);
    } catch (err) {
      next(err);
    }
  });

  return app;
}
