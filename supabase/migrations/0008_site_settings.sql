-- Company details shown on the site. Run after 0004 and 0005.

create table public.site_settings (
  key text primary key check (key in ('company', 'about', 'founder', 'journey', 'certs')),
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;
revoke all on public.site_settings from anon, authenticated;
-- The public site reads through the server (service_role). Admins edit the existing rows.
grant select on public.site_settings to service_role;
grant select, update on public.site_settings to authenticated;

create policy "admins read settings" on public.site_settings for select to authenticated using (public.is_admin());
create policy "admins change settings" on public.site_settings for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create trigger touch_updated_at before update on public.site_settings for each row execute function public.touch_updated_at();

-- Certificates and the founder photo: public to view, only admins can add, 5 MB at most.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-files', 'site-files', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do nothing;
create policy "admins upload site files" on storage.objects for insert to authenticated
  with check (bucket_id = 'site-files' and public.is_admin());
