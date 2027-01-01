import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createApp } from '../src/app.js';
import { PRODUCTS, imgFor, packFor } from '../../client/src/data/products.js';
import productsFunction, { config as productsConfig } from '../netlify/functions/products.js';

let queries;
let answer;
let adminRow;
let rpc;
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
const db = { from, rpc: (...args) => rpc(...args) };
const deps = { getAuthClient: () => ({ auth: { getUser: async () => ({ data: { user: { id: 'u1' } }, error: null }) } }), getUserClient: () => db };

const row = {
  id: 'kara', brand: 'KARA', name: 'Kara', cat: 'tea', bg: '#ffffff', deep: '#000000', accent: '#111111', chips: ['a'],
  image: '/img/kara-20.webp', pack_image: '/img/kara.webp', description: 'd', hidden: false,
  product_sizes: [{ g: 20, ml: 150, price: 15, sort_order: 2, bulk: false, hot: false, image: null }, { g: 12, ml: 80, price: 10, sort_order: 1, bulk: false, hot: false, image: null }],
};
const good = { id: 'new-tea', brand: 'A', name: 'New tea', cat: 'tea', bg: '#FBF3EE', deep: '#000000', accent: '#123456', image: '/img/kara.webp', sizes: [{ g: 12, ml: 80, price: 10 }] };

let server;
let base;
beforeEach(async () => {
  queries = [];
  adminRow = { role: 'admin' };
  answer = () => ({ data: [row], error: null });
  rpc = vi.fn(async () => ({ error: null }));
  server = createApp(() => db, deps).listen(0);
  await new Promise((done) => server.once('listening', done));
  base = `http://localhost:${server.address().port}/api`;
});
afterEach(() => server.close());

const send = (method, path, body, token = 't') => fetch(base + path, { method, headers: token ? { Authorization: `Bearer ${token}` } : {}, body: body && JSON.stringify(body) });
const ADMIN_ROUTES = [['GET', '/admin/products'], ['POST', '/admin/products'], ['PUT', '/admin/products/kara'], ['PATCH', '/admin/products/kara'], ['PUT', '/admin/product-order']];

describe('GET /api/products', () => {
  it('returns visible products in the shape the site uses, without signing in', async () => {
    const res = await fetch(`${base}/products`);
    expect(res.status).toBe(200);
    const [p] = (await res.json()).products;
    expect(p).toMatchObject({ id: 'kara', desc: 'd', image: '/img/kara-20.webp', packImage: '/img/kara.webp' });
    expect(p.sizes).toEqual([{ g: 12, ml: 80, price: 10 }, { g: 20, ml: 150, price: 15 }]);
    expect(p).not.toHaveProperty('hidden');
    expect(queries[0].calls).toContainEqual(['eq', 'hidden', false]);
    expect(res.headers.get('netlify-cdn-cache-control')).toContain('max-age=60');
  });

  it('only accepts GET', async () => {
    expect((await fetch(`${base}/products`, { method: 'POST' })).status).toBe(405);
  });

  it('is not cached when the database fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    answer = () => ({ data: null, error: { code: '42P01' } });
    const res = await fetch(`${base}/products`);
    expect(res.status).toBe(502);
    expect(res.headers.get('netlify-cdn-cache-control')).toBeNull();
  });

  it('has its own function without a rate limit rule', () => {
    expect(productsConfig).toEqual({ path: '/api/products' });
    expect(productsFunction).toBeTypeOf('function');
  });
});

describe('the seeded catalogue', () => {
  it.each(PRODUCTS.map((p) => [p.id, p]))('passes admin validation: %s', async (id, p) => {
    const sizes = p.sizes.map((s) => ({ ...s, image: imgFor(p, s) }));
    const res = await send('PUT', `/admin/products/${id}`, { ...p, image: imgFor(p), packImage: packFor(p), sizes });
    expect(res.status).toBe(200);
  });
});

describe('admin product routes', () => {
  it.each(ADMIN_ROUTES)('401 without a token: %s %s', async (method, path) => {
    expect((await send(method, path, undefined, null)).status).toBe(401);
    expect(rpc).not.toHaveBeenCalled();
  });

  it.each(ADMIN_ROUTES)('403 for a non-admin: %s %s', async (method, path) => {
    adminRow = null;
    expect((await send(method, path)).status).toBe(403);
    expect(queries).toHaveLength(0);
    expect(rpc).not.toHaveBeenCalled();
  });

  it('includes the hidden flag for admins', async () => {
    const { products } = await (await send('GET', '/admin/products')).json();
    expect(products[0].hidden).toBe(false);
  });

  it('creates a product with its sizes in one call', async () => {
    expect((await send('POST', '/admin/products', good)).status).toBe(201);
    expect(rpc).toHaveBeenCalledWith('save_product', expect.objectContaining({
      creating: true,
      product: expect.objectContaining({ id: 'new-tea', pack_image: '/img/kara.webp' }),
      sizes: [{ g: 12, ml: 80, price: 10, bulk: false, hot: false, image: null }],
    }));
  });

  it('updates by the id in the path, not the one in the body', async () => {
    expect((await send('PUT', '/admin/products/kara', good)).status).toBe(200);
    expect(rpc.mock.calls[0][1]).toMatchObject({ creating: false, product: { id: 'kara' } });
  });

  it.each([
    { id: 'Bad Id' }, { name: '' }, { cat: 'juice' }, { bg: 'red' }, { image: 'https://evil.example/x.png' }, { image: 'javascript:alert(1)' },
    { sizes: [] }, { sizes: [{ g: 12, ml: 80, price: 0 }] }, { sizes: [{ g: 12, ml: 80, price: 9.5 }] }, { sizes: [{ g: 12, price: 10 }] },
    { sizes: [{ g: 12, ml: 80, price: 1 }, { g: 12, ml: 90, price: 2 }] },
  ])('rejects %j', async (change) => {
    expect((await send('POST', '/admin/products', { ...good, ...change })).status).toBe(400);
    expect(rpc).not.toHaveBeenCalled();
  });

  it.each([['23505', 409], ['P0002', 404]])('maps database code %s to %i', async (code, status) => {
    rpc = vi.fn(async () => ({ error: { code } }));
    expect((await send('PUT', '/admin/products/kara', good)).status).toBe(status);
  });

  it('will not hide the last visible product', async () => {
    answer = () => ({ count: 0, error: null });
    expect((await send('PATCH', '/admin/products/kara', { hidden: true })).status).toBe(409);
  });

  it('hides a product', async () => {
    answer = () => ({ count: 2, data: { id: 'kara' }, error: null });
    expect((await send('PATCH', '/admin/products/kara', { hidden: true })).status).toBe(200);
    expect(queries[1].calls).toContainEqual(['update', { hidden: true }]);
  });

  it('reorders, and rejects repeated ids', async () => {
    expect((await send('PUT', '/admin/product-order', { ids: ['kara', 'fu'] })).status).toBe(200);
    expect(rpc).toHaveBeenCalledWith('reorder_products', { ids: ['kara', 'fu'] });
    expect((await send('PUT', '/admin/product-order', { ids: ['fu', 'fu'] })).status).toBe(400);
  });

  it('has no delete route', async () => {
    expect((await send('DELETE', '/admin/products/kara')).status).toBe(405);
  });
});
