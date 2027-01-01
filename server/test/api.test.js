import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createApp } from '../src/app.js';

const insert = vi.fn();
const db = { from: vi.fn(() => ({ insert })) };
let server;
let base;

beforeEach(async () => {
  db.from.mockClear();
  insert.mockReset().mockResolvedValue({ error: null });
  server = createApp(db).listen(0);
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
});
