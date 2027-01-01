import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Company from '../admin/Company.jsx';
import Footer from '../components/Footer.jsx';
import Quality from '../pages/Quality.jsx';
import { SettingsProvider, DEFAULTS } from '../data/settings.jsx';

const storage = vi.hoisted(() => ({ upload: vi.fn(), getPublicUrl: vi.fn() }));
vi.mock('../admin/supabaseClient.js', () => ({ supabase: { storage: { from: () => storage } } }));

const reply = (status, body) => ({ ok: status < 300, status, json: async () => body });
const site = (ui) => render(<SettingsProvider><MemoryRouter>{ui}</MemoryRouter></SettingsProvider>);

beforeEach(() => {
  storage.upload.mockReset().mockResolvedValue({ error: null });
  storage.getPublicUrl.mockReset().mockReturnValue({ data: { publicUrl: 'https://x.test/c.pdf' } });
});

describe('site details', () => {
  it('hides placeholder contact fields', () => {
    globalThis.fetch = vi.fn(async () => { throw new Error('offline'); });
    site(<Footer />);
    expect(screen.queryByText(/\[Phone number\]|\[Email address\]|\[Office hours\]/)).not.toBeInTheDocument();
    expect(screen.getByText(/Tengra, Sreepur, Gazipur, Bangladesh/)).toBeInTheDocument();
  });

  it('shows the database details when they arrive', async () => {
    globalThis.fetch = vi.fn(async () => reply(200, { settings: { company: { ...DEFAULTS.company, phone: '01712345678' } } }));
    site(<Footer />);
    expect(await screen.findByText('01712345678')).toBeInTheDocument();
  });

  it('opens a PDF certificate in a new tab', async () => {
    const certs = [{ group: 'Licences', items: [{ id: 'a', title: 'Trade', issuer: 'x', logo: '/img/bsti.png', file: 'https://x.test/c.pdf' }] }];
    globalThis.fetch = vi.fn(async () => reply(200, { settings: { certs } }));
    site(<Quality />);
    expect(await screen.findByRole('link', { name: 'View Trade (PDF)' })).toHaveAttribute('href', 'https://x.test/c.pdf');
  });
});

describe('Admin company', () => {
  const settings = { ...DEFAULTS };
  beforeEach(() => {
    globalThis.fetch = vi.fn(async (url, options) => (options.method === 'GET' ? reply(200, { settings }) : reply(200, { value: JSON.parse(options.body).value })));
  });
  const saved = () => fetch.mock.calls.filter(([, o]) => o.method === 'PUT').map(([url, o]) => [url, JSON.parse(o.body).value]);

  it('saves the contact details', async () => {
    render(<Company token="tok" onExpired={() => {}} />);
    await userEvent.type(await screen.findByLabelText('Phone'), '01712345678');
    await userEvent.click(screen.getByRole('button', { name: 'Save contact details' }));
    expect(await screen.findByText(/Saved\./)).toBeInTheDocument();
    expect(saved()[0][0]).toBe('/api/admin/settings/company');
    expect(saved()[0][1].phone).toBe('01712345678');
  });

  it('uploads a certificate file and saves it', async () => {
    render(<Company token="tok" onExpired={() => {}} />);
    const form = await screen.findByRole('form', { name: 'Certificates' });
    await userEvent.upload(within(form).getAllByLabelText(/^Certificate file/)[0], new File(['x'], 'c.pdf', { type: 'application/pdf' }));
    await userEvent.click(within(form).getByRole('button', { name: 'Save certificates' }));
    await waitFor(() => expect(saved()).toHaveLength(1));
    expect(saved()[0][1][0].items[0].file).toBe('https://x.test/c.pdf');
  });

  it('says to run the seed when the database is empty', async () => {
    globalThis.fetch = vi.fn(async () => reply(200, { settings: {} }));
    render(<Company token="tok" onExpired={() => {}} />);
    expect(await screen.findByText(/0009/)).toBeInTheDocument();
  });
});
