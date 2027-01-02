import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

const mount = () => render(<MemoryRouter><App /></MemoryRouter>);

describe('Home page', () => {
  it('renders the hero headline and main sections', () => {
    mount();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/happy cup/i);
    for (const id of ['categories', 'products', 'brands', 'bulk', 'wholesale', 'how']) {
      expect(document.getElementById(id), `#${id}`).toBeTruthy();
    }
  });

  it('has no duplicate element ids', () => {
    mount();
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
    expect(ids.length - new Set(ids).size).toBe(0);
  });

  it('every image has an alt attribute', () => {
    mount();
    for (const img of document.querySelectorAll('img')) expect(img.hasAttribute('alt'), img.src).toBe(true);
  });

  it('shows all four how-to steps', () => {
    mount();
    for (const t of ['Tear', 'Pour', 'Add water', 'Stir & enjoy']) {
      expect(screen.getByRole('heading', { name: t })).toBeInTheDocument();
    }
  });

  it('adds cartons to the cart and sends the order', async () => {
    localStorage.clear();
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true });
    mount();
    fireEvent.click(screen.getAllByRole('button', { name: 'Add one Kara Milk Tea 12 g sachet, carton to cart' })[0]);
    fireEvent.click(screen.getAllByRole('button', { name: 'One more Kara Milk Tea 12 g sachet, carton' })[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Open cart, 2 items' }));
    fireEvent.click(screen.getByRole('link', { name: 'Place order' }));
    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));
    expect(screen.getByText('Please enter your delivery address')).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Rahim' } });
    fireEvent.change(screen.getByLabelText('Mobile number'), { target: { value: '01712345678' } });
    fireEvent.change(screen.getByLabelText('Delivery address'), { target: { value: 'Kapasia' } });
    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));
    expect(await screen.findByRole('heading', { name: 'We got your order' })).toBeInTheDocument();
    const body = JSON.parse(fetch.mock.calls[0][1].body);
    expect(body).toMatchObject({ name: 'Rahim', phone: '01712345678', topic: 'Website order', subject: '2 units, ৳1,200' });
    expect(body.msg).toContain('2 cartons x Kara Milk Tea 12 g sachet (120 sachets) = ৳1,200');
    expect(localStorage.getItem('affan-cart')).toBe('{}');
  });

  it('search finds packs by name and size', () => {
    mount();
    fireEvent.change(screen.getByLabelText('Search products'), { target: { value: 'fu 1 kg' } });
    expect(document.querySelectorAll('.sh-search li a')).toHaveLength(1);
  });
});
