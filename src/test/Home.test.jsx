import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

const mount = () => render(<MemoryRouter><App /></MemoryRouter>);

describe('Home page', () => {
  it('renders the hero headline and main sections', () => {
    mount();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/fresh tea/i);
    for (const id of ['about', 'products', 'how', 'wholesale', 'contact', 'lines', 'trust']) {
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
});
