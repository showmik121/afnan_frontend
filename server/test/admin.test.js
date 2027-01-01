import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createApp } from '../src/app.js';
import { config as adminConfig } from '../netlify/functions/admin.js';
import { config as publicConfig } from '../netlify/functions/api.js';

const getUser = vi.fn();
const maybeSingle = vi.fn();
const userClient = vi.fn(() => ({ from: () => ({ select: () => ({ eq: () => ({ maybeSingle }) }) }) }));
const deps = { getAuthClient: () => ({ auth: { getUser } }), getUserClient: userClient };
let server;
let base;

beforeEach(async () => {
  getUser.mockReset().mockResolvedValue({ data: { user: { id: 'u1', email: 'boss@affan.test' } }, error: null });
  maybeSingle.mockReset().mockResolvedValue({ data: { role: 'admin' }, error: null });
  userClient.mockClear();
  server = createApp(() => { throw new Error('the secret client must not be used here'); }, deps).listen(0);
  await new Promise((done) => server.once('listening', done));
  base = `http://localhost:${server.address().port}`;
});
afterEach(() => server.close());

const me = (authorization) => fetch(`${base}/api/admin/me`, { headers: authorization ? { Authorization: authorization } : {} });

describe('GET /api/admin/me', () => {
  it('401 without a token', async () => {
    expect((await me()).status).toBe(401);
    expect(getUser).not.toHaveBeenCalled();
  });

  it('401 for a token Supabase rejects', async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: { status: 403 } });
    expect((await me('Bearer bad')).status).toBe(401);
    expect(userClient).not.toHaveBeenCalled();
  });

  it('403 for a signed-in user who is not an admin', async () => {
    maybeSingle.mockResolvedValue({ data: null, error: null });
    expect((await me('Bearer good')).status).toBe(403);
  });

  it('200 for an admin, querying with their own token', async () => {
    const res = await me('Bearer good');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ user: { email: 'boss@affan.test', role: 'admin' } });
    expect(userClient).toHaveBeenCalledWith('good');
  });

  it('503, not 401, when Supabase cannot be reached', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    getUser.mockResolvedValue({ data: { user: null }, error: { status: 0 } });
    expect((await me('Bearer good')).status).toBe(503);
  });

  it('404 for unknown admin paths, but only after sign-in', async () => {
    expect((await fetch(`${base}/api/admin/nothing`)).status).toBe(401);
    expect((await fetch(`${base}/api/admin/nothing`, { headers: { Authorization: 'Bearer good' } })).status).toBe(404);
  });
});

describe('rate limits', () => {
  it('keeps the strict limit on the form routes only', () => {
    expect(publicConfig.path).toEqual(['/api/contact', '/api/dealer']);
    expect(publicConfig.rateLimit.windowLimit).toBe(5);
    expect(adminConfig.path).toBe('/api/admin/*');
    expect(adminConfig.rateLimit.windowLimit).toBeGreaterThan(publicConfig.rateLimit.windowLimit);
  });
});
