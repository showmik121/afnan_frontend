-- Admin inbox. Run after 0004. Safe to run before or after 0003.

-- Anyone who can still insert directly must not be able to pre-set admin fields.
create function public.reset_admin_fields() returns trigger language plpgsql set search_path = '' as $$
begin
  new.status := 'new';
  new.admin_note := null;
  new.created_at := now();
  new.updated_at := now();
  return new;
end $$;

create function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

alter table public.contact_messages
  add column status text not null default 'new' check (status in ('new', 'contacted', 'closed', 'spam')),
  add column admin_note text check (char_length(admin_note) <= 2000),
  add column updated_at timestamptz not null default now();
alter table public.dealer_enquiries
  add column status text not null default 'new' check (status in ('new', 'contacted', 'closed', 'spam')),
  add column admin_note text check (char_length(admin_note) <= 2000),
  add column updated_at timestamptz not null default now();

create index contact_messages_status_idx on public.contact_messages (status);
create index contact_messages_created_at_idx on public.contact_messages (created_at desc);
create index dealer_enquiries_status_idx on public.dealer_enquiries (status);
create index dealer_enquiries_created_at_idx on public.dealer_enquiries (created_at desc);

create trigger reset_admin_fields before insert on public.contact_messages for each row execute function public.reset_admin_fields();
create trigger reset_admin_fields before insert on public.dealer_enquiries for each row execute function public.reset_admin_fields();
create trigger touch_updated_at before update on public.contact_messages for each row execute function public.touch_updated_at();
create trigger touch_updated_at before update on public.dealer_enquiries for each row execute function public.touch_updated_at();

-- Signed-in users: admins may read, and change only status and note. No delete.
revoke all on public.contact_messages from authenticated;
revoke all on public.dealer_enquiries from authenticated;
grant select on public.contact_messages to authenticated;
grant select on public.dealer_enquiries to authenticated;
grant update (status, admin_note) on public.contact_messages to authenticated;
grant update (status, admin_note) on public.dealer_enquiries to authenticated;

create policy "admins can read" on public.contact_messages for select to authenticated using (public.is_admin());
create policy "admins can read" on public.dealer_enquiries for select to authenticated using (public.is_admin());
create policy "admins can update" on public.contact_messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins can update" on public.dealer_enquiries for update to authenticated using (public.is_admin()) with check (public.is_admin());
