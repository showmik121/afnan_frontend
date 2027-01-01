import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

const auth = vi.hoisted(() => ({ getSession: vi.fn(), onAuthStateChange: vi.fn(), signInWithPassword: vi.fn(), signOut: vi.fn() }));
vi.mock('../admin/supabaseClient.js', () => ({ supabase: { auth } }));

const session = { access_token: 'tok' };
let listener;
const answer = (status, body) => { globalThis.fetch = vi.fn().mockResolvedValue({ status, ok: status < 300, json: async () => body }); };
const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

beforeEach(() => {
  auth.getSession.mockReset().mockResolvedValue({ data: { session: null } });
  auth.onAuthStateChange.mockReset().mockImplementation((cb) => { listener = cb; return { data: { subscription: { unsubscribe() {} } } }; });
  auth.signOut.mockReset().mockImplementation(async () => { listener('SIGNED_OUT', null); return {}; });
  auth.signInWithPassword.mockReset();
});

describe('Admin', () => {
  it('redirects to the login page when signed out, without the public header', async () => {
    open('/admin');
    expect(await screen.findByRole('heading', { name: 'Admin sign in' })).toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  });

  it('shows an error for a wrong password', async () => {
    auth.signInWithPassword.mockResolvedValue({ error: { status: 400 } });
    open('/admin/login');
    await userEvent.type(await screen.findByLabelText('Email'), 'a@b.co');
    await userEvent.type(screen.getByLabelText('Password'), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByText('Wrong email or password.')).toBeInTheDocument();
  });

  it('opens the dashboard for an admin and signs out', async () => {
    auth.getSession.mockResolvedValue({ data: { session } });
    answer(200, { user: { email: 'boss@affan.test', role: 'admin' }, items: [], total: 0, page: 1, pageSize: 25 });
    open('/admin');
    expect(await screen.findByText('boss@affan.test')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/admin/me', { method: 'GET', headers: { Authorization: 'Bearer tok' } });
    await userEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    expect(await screen.findByRole('heading', { name: 'Admin sign in' })).toBeInTheDocument();
  });

  it('tells a signed-in non-admin they have no access', async () => {
    auth.getSession.mockResolvedValue({ data: { session } });
    answer(403, {});
    open('/admin');
    expect(await screen.findByText(/not an admin/i)).toBeInTheDocument();
  });

  it('signs out and explains when the session has expired', async () => {
    auth.getSession.mockResolvedValue({ data: { session } });
    answer(401, {});
    open('/admin');
    expect(await screen.findByText(/session ended/i)).toBeInTheDocument();
    await waitFor(() => expect(auth.signOut).toHaveBeenCalled());
  });
});
