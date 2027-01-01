-- Run AFTER the new server is live and both forms are confirmed to save.
drop policy "anyone can send" on public.contact_messages;
drop policy "anyone can send" on public.dealer_enquiries;
revoke all on public.contact_messages from anon, authenticated;
revoke all on public.dealer_enquiries from anon, authenticated;
