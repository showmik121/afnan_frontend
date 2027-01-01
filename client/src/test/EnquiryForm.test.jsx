import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EnquiryForm from '../components/EnquiryForm.jsx';

beforeEach(() => { globalThis.fetch = vi.fn().mockResolvedValue({ ok: true }); });

describe('EnquiryForm', () => {
  it('links each label to its own field', () => {
    render(<EnquiryForm />);
    expect(screen.getByLabelText('Your name')).toHaveAttribute('name', 'name');
    expect(screen.getByLabelText('Mobile number')).toHaveAttribute('name', 'phone');
  });

  it('blocks an empty submit and shows errors without sending', async () => {
    render(<EnquiryForm />);
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText('Please enter your name')).toBeInTheDocument();
    expect(screen.getByText(/valid 11-digit mobile number/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('rejects an invalid mobile number', async () => {
    render(<EnquiryForm />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Rahim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '12345');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/valid 11-digit mobile number/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('sends a valid message to the API and shows thanks', async () => {
    render(<EnquiryForm />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Rahim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '01712345678');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/thanks/i));
    const [url, opts] = fetch.mock.calls[0];
    expect(url).toBe('/api/contact');
    expect(JSON.parse(opts.body)).toMatchObject({ name: 'Rahim', phone: '01712345678' });
  });

  it('shows a retry message when sending fails', async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 502 });
    render(<EnquiryForm />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Rahim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '01712345678');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/didn't go through/i));
  });

  it('dealer form requires district and area and posts to the dealer endpoint', async () => {
    render(<EnquiryForm dealer />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Karim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '01812345678');
    await userEvent.click(screen.getByRole('button', { name: /request dealer price/i }));
    expect(screen.getByText(/district and area/i)).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('District & area'), 'Gazipur');
    await userEvent.click(screen.getByRole('button', { name: /request dealer price/i }));
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(fetch.mock.calls[0][0]).toBe('/api/dealer');
  });

  it('asks the visitor to wait when rate limited', async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 429 });
    render(<EnquiryForm />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Rahim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '01712345678');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/wait a minute/i));
  });
});
