import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Products from '../admin/Products.jsx';
import ProductDetail from '../pages/ProductDetail.jsx';
import { CatalogueProvider } from '../data/catalogue.jsx';
import { PRODUCTS, imgFor } from '../data/products.js';

const storage = vi.hoisted(() => ({ upload: vi.fn(), getPublicUrl: vi.fn() }));
vi.mock('../admin/supabaseClient.js', () => ({ supabase: { storage: { from: () => storage } } }));

const kara = { ...PRODUCTS[1], image: imgFor(PRODUCTS[1]), hidden: false };
const fu = { ...PRODUCTS[2], image: imgFor(PRODUCTS[2]), hidden: false };
const reply = (status, body) => ({ ok: status < 300, status, json: async () => body });
let refuse;

beforeEach(() => {
  refuse = null;
  storage.upload.mockReset().mockResolvedValue({ error: null });
  storage.getPublicUrl.mockReset().mockReturnValue({ data: { publicUrl: 'https://x.test/new.png' } });
  globalThis.fetch = vi.fn(async (url, options) => {
    if (options.method !== 'GET') return refuse ? reply(409, { error: { message: refuse } }) : reply(200, { ok: true });
    return reply(200, { products: [kara, fu] });
  });
});

const open = () => render(<Products token="tok" onExpired={() => {}} />);
const sent = (method) => fetch.mock.calls.filter(([, o]) => o.method === method).map(([url, o]) => [url, JSON.parse(o.body)]);

describe('Admin products', () => {
  it('changes a price', async () => {
    open();
    await userEvent.click(await screen.findByRole('button', { name: `Edit ${kara.name}` }));
    const price = screen.getAllByLabelText('Price (৳)')[0];
    await userEvent.clear(price);
    await userEvent.type(price, '11');
    await userEvent.click(screen.getByRole('button', { name: 'Save product' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    const [url, body] = sent('PUT')[0];
    expect(url).toBe('/api/admin/products/kara');
    expect(body.sizes[0]).toMatchObject({ g: 12, ml: 80, price: 11 });
    expect(body.scene).toBe(kara.scene);
  });

  it('adds a product with an uploaded photo', async () => {
    open();
    await userEvent.click(await screen.findByRole('button', { name: 'Add product' }));
    await userEvent.type(screen.getByLabelText(/^Id/), 'new-tea');
    await userEvent.type(screen.getByLabelText('Product name'), 'New tea');
    await userEvent.type(screen.getByLabelText('Brand'), 'New');
    await userEvent.upload(screen.getByLabelText(/^Product photo/), new File(['x'], 'a.png', { type: 'image/png' }));
    await userEvent.type(screen.getByLabelText('Grams'), '12');
    await userEvent.type(screen.getByLabelText('Water (ml)'), '80');
    await userEvent.type(screen.getByLabelText('Price (৳)'), '10');
    await userEvent.click(screen.getByRole('button', { name: 'Save product' }));
    await waitFor(() => expect(sent('POST')).toHaveLength(1));
    expect(sent('POST')[0][1]).toMatchObject({ id: 'new-tea', image: 'https://x.test/new.png', packImage: 'https://x.test/new.png', decor: 'milk', sizes: [{ g: 12, ml: 80, price: 10 }] });
    expect(storage.upload.mock.calls[0][0]).toMatch(/^new-tea\/.+\.png$/);
  });

  it('refuses a file that is not a picture', async () => {
    open();
    await userEvent.click(await screen.findByRole('button', { name: `Edit ${kara.name}` }));
    await userEvent.upload(screen.getByLabelText(/^Product photo/), new File(['x'], 'a.pdf', { type: 'application/pdf' }), { applyAccept: false });
    expect(await screen.findByText(/JPG, PNG or WebP picture/)).toBeInTheDocument();
    expect(storage.upload).not.toHaveBeenCalled();
  });

  it('reorders and hides, showing the server message when refused', async () => {
    open();
    await userEvent.click(await screen.findByRole('button', { name: `Move ${fu.name} up` }));
    expect(sent('PUT')[0]).toEqual(['/api/admin/product-order', { ids: ['fu', 'kara'] }]);
    refuse = 'At least one product must stay visible';
    await userEvent.click(await screen.findByRole('button', { name: `Hide ${kara.name}` }));
    expect(await screen.findByText(refuse)).toBeInTheDocument();
  });
});

describe('Catalogue', () => {
  const page = (id) => render(
    <CatalogueProvider>
      <MemoryRouter initialEntries={[`/products/${id}`]}>
        <Routes><Route path="/products/:id" element={<ProductDetail />} /><Route path="/products" element={<p>list page</p>} /></Routes>
      </MemoryRouter>
    </CatalogueProvider>,
  );

  it('shows the price from the database', async () => {
    globalThis.fetch = vi.fn(async () => reply(200, { products: [{ ...kara, sizes: [{ g: 12, ml: 80, price: 99 }] }] }));
    page('kara');
    expect(await screen.findByText('৳99', { selector: 'strong' })).toBeInTheDocument();
  });

  it('keeps the bundled prices when the request fails', async () => {
    globalThis.fetch = vi.fn(async () => { throw new Error('offline'); });
    page('kara');
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(screen.getByText('৳10', { selector: 'strong' })).toBeInTheDocument();
  });

  it('waits for the database before giving up on an unknown product', async () => {
    globalThis.fetch = vi.fn(async () => reply(200, { products: [{ ...kara, id: 'new-tea', name: 'New tea' }] }));
    page('new-tea');
    expect(await screen.findByRole('heading', { name: 'New tea' })).toBeInTheDocument();
  });
});
