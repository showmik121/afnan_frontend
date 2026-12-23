import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

const at = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

describe('Inner pages', () => {
  it.each([
    ['/about', /made in gazipur/i], ['/products', /five premixes/i], ['/mission', /mission & vision/i],
    ['/wholesale', /wholesale & dealers/i], ['/quality', /licensed\. certified/i], ['/contact', /contact us/i],
  ])('%s has its own h1', (path, name) => {
    at(path);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(name);
  });

  it('about page shows company details and the founder', () => {
    at('/about');
    expect(screen.getByText(/company details/i)).toBeInTheDocument();
    expect(screen.getAllByText(/founder/i).length).toBeGreaterThan(0);
  });

  it('products page opens the product named in the link', () => {
    at('/products?p=kara');
    expect(screen.getAllByText(/kara milk tea/i).length).toBeGreaterThan(0);
  });

  it('quality page lists trade licence, TIN, BIN and BSTI', () => {
    at('/quality');
    for (const n of [/trade licence/i, /company tin/i, /vat \(bin\)/i, /bsti certification/i]) {
      expect(screen.getByRole('heading', { name: n })).toBeInTheDocument();
    }
  });

  it('contact page has the FAQ', () => {
    at('/contact');
    expect(screen.getByRole('heading', { name: /frequently asked/i })).toBeInTheDocument();
  });

  it('old URLs redirect', () => {
    at('/shop');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/five premixes/i);
  });
});
