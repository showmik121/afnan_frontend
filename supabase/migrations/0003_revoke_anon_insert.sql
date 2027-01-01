-- Run AFTER the new server is live and both forms are confirmed to save.
drop policy "anyone can send" on public.contact_messages;
drop policy "anyone can send" on public.dealer_enquiries;
-- Only anon: signed-in admins get their access from 0005, which may already have run.
revoke all on public.contact_messages from anon;
revoke all on public.dealer_enquiries from anon;
