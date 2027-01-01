import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EnquiryForm from '../components/EnquiryForm.jsx';

const { from, insert } = vi.hoisted(() => {
  const insert = vi.fn();
  return { insert, from: vi.fn(() => ({ insert })) };
});
vi.mock('../lib/supabase.js', () => ({ supabase: { from } }));

beforeEach(() => { from.mockClear(); insert.mockReset().mockResolvedValue({ error: null }); });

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
    expect(insert).not.toHaveBeenCalled();
  });

  it('rejects an invalid mobile number', async () => {
    render(<EnquiryForm />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Rahim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '12345');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/valid 11-digit mobile number/i)).toBeInTheDocument();
    expect(insert).not.toHaveBeenCalled();
  });

  it('saves a valid message to Supabase and shows thanks', async () => {
    render(<EnquiryForm />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Rahim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '01712345678');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/thanks/i));
    expect(from).toHaveBeenCalledWith('contact_messages');
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ name: 'Rahim', phone: '01712345678' }));
  });

  it('shows a retry message when sending fails', async () => {
    insert.mockResolvedValueOnce({ error: new Error('offline') });
    render(<EnquiryForm />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Rahim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '01712345678');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/didn't go through/i));
  });

  it('dealer form requires district and area and saves to the dealer table', async () => {
    render(<EnquiryForm dealer />);
    await userEvent.type(screen.getByLabelText('Your name'), 'Karim');
    await userEvent.type(screen.getByLabelText('Mobile number'), '01812345678');
    await userEvent.click(screen.getByRole('button', { name: /request dealer price/i }));
    expect(screen.getByText(/district and area/i)).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('District & area'), 'Gazipur');
    await userEvent.click(screen.getByRole('button', { name: /request dealer price/i }));
    await waitFor(() => expect(insert).toHaveBeenCalled());
    expect(from).toHaveBeenCalledWith('dealer_enquiries');
  });
});
