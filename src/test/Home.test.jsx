import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

const mount = () => render(<MemoryRouter><App /></MemoryRouter>);

describe('Home page', () => {
  it('renders the hero headline and main sections', () => {
    mount();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/happy cup/i);
    for (const id of ['about', 'products', 'how', 'wholesale']) {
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

  it('names every product and links to its page', () => {
    mount();
    for (const [n, id] of [['Tension Kulfi Tea', 'tension'], ['Kara Milk Tea', 'kara'], ['Fu Coffee 3 in 1', 'fu'], ['C Orange Drink', 'c-orange'], ['C Mango Drink', 'c-mango']]) {
      const h = screen.getByRole('heading', { level: 3, name: n });
      expect(h.querySelector('a')).toHaveAttribute('href', `/products/${id}`);
    }
  });

  it('switches the hero flavour when a pack is picked', () => {
    mount();
    fireEvent.click(screen.getByRole('button', { name: 'Show C Mango Drink' }));
    expect(document.querySelector('.hx').dataset.f).toBe('c-mango');
    expect(screen.getByRole('button', { name: 'Show C Mango Drink' })).toHaveAttribute('aria-pressed', 'true');
  });
});
