import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Inbox from '../admin/Inbox.jsx';

const item = { id: 1, created_at: '2026-12-31T20:00:00Z', name: 'TEST - please delete', phone: '01712345678', status: 'new', admin_note: null, msg: 'hello', topic: 'Others' };
let rows;
let fail;
const onExpired = vi.fn();

beforeEach(() => {
  rows = [item];
  fail = 0;
  onExpired.mockReset();
  globalThis.fetch = vi.fn(async (url, options) => {
    if (fail) return { ok: false, status: fail, json: async () => ({}) };
    let body;
    if (url.endsWith('/counts')) body = { contact: rows.length, dealer: 0 };
    else if (options.method === 'PATCH') { rows = []; body = { item }; }
    else if (url.includes('export.csv')) body = { csv: 'a,b', filename: 'contact.csv', truncated: false };
    else body = { items: rows, total: rows.length, page: 1, pageSize: 25 };
    return { ok: true, status: 200, json: async () => body };
  });
});

const open = () => render(<Inbox token="tok" onExpired={onExpired} />);
const urls = () => fetch.mock.calls.map(([url]) => url);

describe('Inbox', () => {
  it('marks a message as spam and it leaves the default view', async () => {
    open();
    await userEvent.click(await screen.findByRole('button', { name: item.name }));
    expect(screen.getByRole('link', { name: 'Call 01712345678' })).toHaveAttribute('href', 'tel:01712345678');
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', 'https://wa.me/8801712345678');
    await userEvent.selectOptions(screen.getByLabelText('Status'), 'spam');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('No messages yet.')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    const patch = fetch.mock.calls.find(([, o]) => o.method === 'PATCH');
    expect(patch[0]).toBe('/api/admin/contact/1');
    expect(JSON.parse(patch[1].body)).toEqual({ status: 'spam', admin_note: '' });
  });

  it('closes the drawer with Escape', async () => {
    open();
    await userEvent.click(await screen.findByRole('button', { name: item.name }));
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('sends search and status filters, and switches to dealer enquiries', async () => {
    open();
    await userEvent.type(screen.getByLabelText('Name or phone'), 'test{Enter}');
    await userEvent.selectOptions(screen.getByLabelText('Show'), 'closed');
    expect(urls()).toContain('/api/admin/contact?status=closed&q=test');
    await userEvent.click(screen.getByRole('button', { name: /Dealer enquiries/ }));
    expect(urls()).toContain('/api/admin/dealer');
  });

  it('exports with the current filters', async () => {
    URL.createObjectURL = vi.fn(() => 'blob:x');
    URL.revokeObjectURL = vi.fn();
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    open();
    await userEvent.selectOptions(screen.getByLabelText('Show'), 'all');
    await userEvent.click(screen.getByRole('button', { name: 'Export CSV' }));
    expect(await screen.findByText('File downloaded.')).toBeInTheDocument();
    expect(urls()).toContain('/api/admin/contact/export.csv?status=all');
    expect(click).toHaveBeenCalled();
  });

  it('shows an error with a retry', async () => {
    fail = 502;
    open();
    expect(await screen.findByText(/could not load/i)).toBeInTheDocument();
    fail = 0;
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('button', { name: item.name })).toBeInTheDocument();
  });

  it('reports an expired session', async () => {
    fail = 401;
    open();
    await vi.waitFor(() => expect(onExpired).toHaveBeenCalled());
  });
});
