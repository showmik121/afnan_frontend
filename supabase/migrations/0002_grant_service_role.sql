-- Run BEFORE deploying the server that uses the secret key.
grant insert on public.contact_messages to service_role;
grant insert on public.dealer_enquiries to service_role;
