import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createApp } from '../src/app.js';
import { config } from '../netlify/functions/settings.js';
import { COMPANY, ABOUT, FOUNDER, JOURNEY, CERTS } from '../../client/src/data/products.js';

let adminRow;
let answer;
let writes;
const from = (table) => {
  const chain = new Proxy({}, {
    get: (_t, name) => {
      if (name === 'then') return (ok, no) => Promise.resolve(answer()).then(ok, no);
      if (name === 'maybeSingle') return async () => (table === 'admin_users' ? { data: adminRow, error: null } : answer());
      return (...args) => { if (name === 'update') writes.push(args[0]); return chain; };
    },
  });
  return chain;
};
const db = { from };
const deps = { getAuthClient: () => ({ auth: { getUser: async () => ({ data: { user: { id: 'u1' } }, error: null }) } }), getUserClient: () => db };
let server;
let base;

beforeEach(async () => {
  adminRow = { role: 'admin' };
  writes = [];
  answer = () => ({ data: [{ key: 'about', value: ABOUT }], error: null });
  server = createApp(() => db, deps).listen(0);
  await new Promise((done) => server.once('listening', done));
  base = `http://localhost:${server.address().port}/api`;
});
afterEach(() => server.close());

const send = (method, path, body, token = 't') => fetch(base + path, { method, headers: token ? { Authorization: `Bearer ${token}` } : {}, body: body && JSON.stringify(body) });
const save = (key, value) => send('PUT', `/admin/settings/${key}`, { value });

describe('GET /api/settings', () => {
  it('is public, cached and keyed by section', async () => {
    const res = await fetch(`${base}/settings`);
    expect(await res.json()).toEqual({ settings: { about: ABOUT } });
    expect(res.headers.get('netlify-cdn-cache-control')).toContain('max-age=60');
    expect(config).toEqual({ path: '/api/settings' });
  });

  it('answers 502 without cache headers when the database fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    answer = () => ({ data: null, error: { code: '42P01' } });
    const res = await fetch(`${base}/settings`);
    expect(res.status).toBe(502);
    expect(res.headers.get('netlify-cdn-cache-control')).toBeNull();
  });
});

describe('admin settings', () => {
  it.each([['GET', '/admin/settings'], ['PUT', '/admin/settings/company']])('401 without a token, 403 for a non-admin: %s %s', async (method, path) => {
    expect((await send(method, path, undefined, null)).status).toBe(401);
    adminRow = null;
    expect((await send(method, path)).status).toBe(403);
    expect(writes).toHaveLength(0);
  });

  const company = Object.fromEntries(['phone', 'whatsapp', 'email', 'hours', 'address'].map((k) => [k, /^\[/.test(COMPANY[k]) ? '' : COMPANY[k]]));
  it.each([['company', company], ['about', ABOUT], ['founder', FOUNDER], ['journey', JOURNEY], ['certs', CERTS]])('accepts the seeded %s', async (key, value) => {
    answer = () => ({ data: { key }, error: null });
    expect((await save(key, value)).status).toBe(200);
    expect(writes).toHaveLength(1);
  });

  it.each([
    ['company', { phone: 'call me' }], ['company', { email: 'nope' }], ['about', { facts: [['', 'x']] }], ['journey', [['2020', 'x']]],
    ['founder', { name: 'A', photo: 'javascript:alert(1)' }], ['certs', [{ group: 'G', items: [{ id: 'a', title: 'T', logo: '/img/bsti.png', file: 'https://evil.example/a.pdf' }] }]],
    ['certs', [{ group: 'G', items: [{ id: 'a', title: 'T', logo: 'x' }] }]], ['company', null],
  ])('rejects bad %s %j', async (key, value) => {
    expect((await save(key, value)).status).toBe(400);
    expect(writes).toHaveLength(0);
  });

  it('drops fields it does not know', async () => {
    answer = () => ({ data: { key: 'company' }, error: null });
    await save('company', { ...company, merchantNumber: '017' });
    expect(writes[0].value).not.toHaveProperty('merchantNumber');
  });

  it('404 for an unknown section or a missing row', async () => {
    expect((await save('prices', {})).status).toBe(404);
    answer = () => ({ data: null, error: null });
    expect((await save('about', ABOUT)).status).toBe(404);
  });
});
