-- Run once in the Supabase SQL Editor. Visitors can send messages but cannot read them.
create table public.contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 11 and 20),
  email text check (char_length(email) <= 200),
  topic text check (char_length(topic) <= 100),
  subject text check (char_length(subject) <= 200),
  msg text check (char_length(msg) <= 2000)
);

create table public.dealer_enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 11 and 20),
  shop text check (char_length(shop) <= 200),
  area text not null check (char_length(area) between 1 and 200),
  biz text check (char_length(biz) <= 100),
  qty text check (char_length(qty) <= 50),
  msg text check (char_length(msg) <= 2000)
);

alter table public.contact_messages enable row level security;
alter table public.dealer_enquiries enable row level security;

grant insert on public.contact_messages to anon;
grant insert on public.dealer_enquiries to anon;

create policy "anyone can send" on public.contact_messages
  for insert to anon with check (true);
create policy "anyone can send" on public.dealer_enquiries
  for insert to anon with check (true);
