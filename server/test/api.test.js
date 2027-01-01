import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createApp } from '../src/app.js';
import handler, { config } from '../netlify/functions/api.js';

const insert = vi.fn();
const db = { from: vi.fn(() => ({ insert })) };
let server;
let base;

beforeEach(async () => {
  db.from.mockClear();
  insert.mockReset().mockResolvedValue({ error: null });
  server = createApp(() => db).listen(0);
  await new Promise((done) => server.once('listening', done));
  base = `http://localhost:${server.address().port}`;
});
afterEach(() => server.close());

const post = (path, body) => fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

describe('API', () => {
  it('saves a contact message and ignores unknown fields', async () => {
    const res = await post('/api/contact', { name: ' Rahim ', phone: '017-1234 5678', id: 5 });
    expect(res.status).toBe(201);
    expect(db.from).toHaveBeenCalledWith('contact_messages');
    expect(insert.mock.calls[0][0]).toMatchObject({ name: 'Rahim', phone: '01712345678' });
    expect(insert.mock.calls[0][0]).not.toHaveProperty('id');
  });

  it('requires an area for dealer enquiries', async () => {
    const res = await post('/api/dealer', { name: 'Karim', phone: '01812345678' });
    expect(res.status).toBe(400);
    expect(insert).not.toHaveBeenCalled();
  });

  it('rejects a bad phone number and over-long text', async () => {
    expect((await post('/api/contact', { name: 'A', phone: '123' })).status).toBe(400);
    expect((await post('/api/contact', { name: 'A', phone: '01712345678', msg: 'x'.repeat(2001) })).status).toBe(400);
    expect(insert).not.toHaveBeenCalled();
  });

  it('answers 404 for an unknown form', async () => {
    expect((await post('/api/toString', {})).status).toBe(404);
  });

  it('reports a database failure', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    insert.mockResolvedValue({ error: { message: 'down' } });
    expect((await post('/api/contact', { name: 'A', phone: '01712345678' })).status).toBe(502);
  });

  it('uses one error shape and names the field', async () => {
    const res = await post('/api/contact', { name: 'A' });
    expect(await res.json()).toEqual({ error: { code: 'validation_error', message: 'phone is required', field: 'phone' } });
  });

  it('rejects wrong methods, bad JSON and large bodies', async () => {
    expect((await fetch(base + '/api/contact')).status).toBe(405);
    expect((await fetch(base + '/api/contact', { method: 'POST', body: '{' })).status).toBe(400);
    expect((await post('/api/contact', { msg: 'x'.repeat(30000) })).status).toBe(413);
    expect(insert).not.toHaveBeenCalled();
  });

  it('pretends to accept a filled honeypot without saving', async () => {
    const res = await post('/api/contact', { name: 'Bot', phone: '01712345678', hp_field: 'spam' });
    expect(res.status).toBe(201);
    expect(insert).not.toHaveBeenCalled();
  });

  it('never logs what the visitor typed', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    insert.mockResolvedValue({ error: { code: '23514', message: 'Rahim 01712345678 secret text' } });
    await post('/api/contact', { name: 'Rahim', phone: '01712345678', msg: 'secret text' });
    expect(log.mock.calls.flat().join(' ')).not.toMatch(/Rahim|01712345678|secret/);
    log.mockRestore();
  });
});

describe('Netlify function', () => {
  const send = (path, body) => handler(new Request('http://site' + path, { method: 'POST', body: JSON.stringify(body) }));

  it('covers both form paths with a per-IP rate limit', () => {
    expect(config.path).toEqual(['/api/contact', '/api/dealer']);
    expect(config.rateLimit.aggregateBy).toContain('ip');
  });

  it('routes like Express does', async () => {
    vi.stubEnv('SUPABASE_SECRET_KEY', 'test-key'); // both requests stop before any network call
    expect((await send('/api/nothing', {})).status).toBe(404);
    expect((await send('/api/contact', {})).status).toBe(400);
    vi.unstubAllEnvs();
  });

  it('fails clearly without the secret key', async () => {
    vi.resetModules(); // drop the client cached by the previous test
    const { default: fresh } = await import('../netlify/functions/api.js');
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubEnv('SUPABASE_SECRET_KEY', '');
    const res = await fresh(new Request('http://site/api/contact', { method: 'POST', body: JSON.stringify({ name: 'A', phone: '01712345678' }) }));
    expect(res.status).toBe(500);
    expect(log.mock.calls.flat().join(' ')).toMatch(/SUPABASE_SECRET_KEY is not set/);
    vi.unstubAllEnvs();
    log.mockRestore();
  });
});
