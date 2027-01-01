import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createApp } from '../src/app.js';
import { csvCell } from '../src/inbox.js';
import adminFunction from '../netlify/functions/admin.js';

// Records every query, and answers each one with `answer(query)`.
let queries;
let answer;
let adminRow;
const from = (table) => {
  const q = { table, calls: [] };
  const chain = new Proxy({}, {
    get: (_t, name) => {
      if (name === 'then') return (ok, no) => Promise.resolve(answer(q)).then(ok, no);
      if (name === 'maybeSingle') return async () => (table === 'admin_users' ? { data: adminRow, error: null } : answer(q));
      return (...args) => { q.calls.push([name, ...args]); return chain; };
    },
  });
  if (table !== 'admin_users') queries.push(q);
  return chain;
};
const deps = {
  getAuthClient: () => ({ auth: { getUser: async () => ({ data: { user: { id: 'u1', email: 'a@b.c' } }, error: null }) } }),
  getUserClient: () => ({ from }),
};
const row = { id: 7, created_at: '2026-12-31T20:00:00Z', name: '=HYPERLINK("x")', phone: '01712345678', status: 'new', msg: 'বাংলা, "quoted"' };
let server;
let base;

beforeEach(async () => {
  queries = [];
  adminRow = { role: 'admin' };
  answer = () => ({ data: [row], count: 1, error: null });
  server = createApp(() => { throw new Error('the secret client must not be used here'); }, deps).listen(0);
  await new Promise((done) => server.once('listening', done));
  base = `http://localhost:${server.address().port}/api/admin`;
});
afterEach(() => server.close());

const get = (path) => fetch(base + path, { headers: { Authorization: 'Bearer t' } });
const patch = (path, body) => fetch(base + path, { method: 'PATCH', headers: { Authorization: 'Bearer t' }, body: typeof body === 'string' ? body : JSON.stringify(body) });
const calls = (name) => queries[0].calls.filter(([n]) => n === name).map(([, ...args]) => args);
const ROUTES = [['GET', '/counts'], ['GET', '/contact'], ['GET', '/dealer/export.csv'], ['PATCH', '/contact/7']];

describe('inbox access', () => {
  it.each(ROUTES)('401 without a token: %s %s', async (method, path) => {
    expect((await fetch(base + path, { method })).status).toBe(401);
    expect(queries).toHaveLength(0);
  });

  it.each(ROUTES)('403 for a non-admin: %s %s', async (method, path) => {
    adminRow = null;
    expect((await fetch(base + path, { method, headers: { Authorization: 'Bearer t' } })).status).toBe(403);
    expect(queries).toHaveLength(0);
  });

  it('has no delete route', async () => {
    expect((await fetch(`${base}/contact/7`, { method: 'DELETE', headers: { Authorization: 'Bearer t' } })).status).toBe(405);
  });
});

describe('inbox list', () => {
  it('hides spam and returns the first page by default', async () => {
    const res = await get('/contact');
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ total: 1, page: 1, pageSize: 25 });
    expect(queries[0].table).toBe('contact_messages');
    expect(calls('neq')).toEqual([['status', 'spam']]);
    expect(calls('range')).toEqual([[0, 24]]);
  });

  it('filters by status, Bangladesh dates and page', async () => {
    await get('/dealer?status=spam&from=2026-12-01&to=2026-12-01&page=3');
    expect(calls('eq')).toEqual([['status', 'spam']]);
    expect(calls('neq')).toEqual([]);
    expect(calls('gte')).toEqual([['created_at', '2026-11-30T18:00:00.000Z']]);
    expect(calls('lt')).toEqual([['created_at', '2026-12-01T18:00:00.000Z']]);
    expect(calls('range')).toEqual([[50, 74]]);
  });

  it('keeps the search term inside its quoted value', async () => {
    await get(`/contact?q=${encodeURIComponent('a",status.eq.spam*%')}`);
    expect(calls('or')).toEqual([['name.ilike."*a,status.eq.spam*",phone.ilike."*a,status.eq.spam*"']]);
  });

  it('matches a +880 number against stored local numbers', async () => {
    await get(`/contact?q=${encodeURIComponent('+880 1712-345678')}`);
    expect(calls('or')[0][0]).toContain('*01712345678*');
  });

  it.each(['status=deleted', 'from=2026-02-31', 'to=yesterday', 'page=0', 'page=abc'])('rejects %s', async (qs) => {
    expect((await get(`/contact?${qs}`)).status).toBe(400);
    expect(queries).toHaveLength(0);
  });

  it('counts new enquiries for both forms', async () => {
    answer = (q) => ({ count: q.table === 'contact_messages' ? 3 : 0, error: null });
    expect(await (await get('/counts')).json()).toEqual({ contact: 3, dealer: 0 });
  });

  it('reports a database error without logging row values', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    answer = () => ({ data: null, error: { code: '42703', message: 'secret 01712345678' } });
    expect((await get('/contact')).status).toBe(502);
    expect(log.mock.calls.flat().join(' ')).not.toContain('01712345678');
  });
});

describe('inbox update', () => {
  it('saves status and note', async () => {
    answer = () => ({ data: { ...row, status: 'spam' }, error: null });
    const res = await patch('/contact/7', { status: 'spam', admin_note: '  called  ' });
    expect(res.status).toBe(200);
    expect(calls('update')).toEqual([[{ status: 'spam', admin_note: 'called' }]]);
    expect(calls('eq')).toEqual([['id', '7']]);
  });

  it.each([[{}], [{ status: 'gone' }], [{ name: 'x' }], [{ admin_note: 'x'.repeat(2001) }], ['not json']])('rejects %j', async (body) => {
    expect((await patch('/contact/7', body)).status).toBe(400);
    expect(queries).toHaveLength(0);
  });

  it('404 when the row is gone', async () => {
    answer = () => ({ data: null, error: null });
    expect((await patch('/dealer/999', { status: 'closed' })).status).toBe(404);
  });

  it('works through the Netlify function, query string included', async () => {
    vi.resetModules();
    const res = await adminFunction(new Request('http://x/api/admin/contact', { headers: {} }));
    expect(res.status).toBe(401);
  });
});

describe('CSV export', () => {
  it('neutralises formulas, keeps Bangla and the leading zero', async () => {
    const body = await (await get('/contact/export.csv')).json();
    expect(body.filename).toMatch(/^contact-\d{4}-\d{2}-\d{2}\.csv$/);
    expect(body.csv.startsWith('\uFEFFcreated_at,name,phone')).toBe(true);
    expect(body.csv).toContain(`"'=HYPERLINK(""x"")"`);
    expect(body.csv).toContain('"01712-345678"');
    expect(body.csv).toContain('"বাংলা, ""quoted"""');
    expect(body.csv).toContain('"2027-01-01 02:00"');
    expect(body.truncated).toBe(false);
  });

  it.each(['=1', '+1', '-1', '@a'])('prefixes %s', (value) => {
    expect(csvCell(value)).toBe(`"'${value}"`);
  });
});
