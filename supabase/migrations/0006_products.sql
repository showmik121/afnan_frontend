-- Product catalogue. Run after 0004. Safe to run before or after 0003.

create table public.products (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9-]{0,39}$'),
  brand text not null, bn_brand text, name text not null, bn text,
  cat text not null check (cat in ('tea', 'coffee', 'drink')),
  word text, hero_word text, collection text, type text,
  bg text not null, deep text not null, accent text not null,
  img text, decor text, scene text, scene_packs boolean not null default false, scene_ratio text,
  description text, about text, chips text[] not null default '{}',
  ing text, bn_ing text, bn_how text,
  image text not null, pack_image text not null,
  sort_order integer not null default 0,
  hidden boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.product_sizes (
  product_id text not null references public.products (id) on delete cascade,
  g integer not null check (g > 0),
  ml integer check (ml > 0),
  price integer not null check (price > 0),
  bulk boolean not null default false,
  hot boolean not null default false,
  image text,
  sort_order integer not null default 0,
  primary key (product_id, g)
);

alter table public.products enable row level security;
alter table public.product_sizes enable row level security;
revoke all on public.products, public.product_sizes from anon, authenticated;

-- The public site reads through the server, which uses the secret key (service_role).
grant select on public.products, public.product_sizes to service_role;
-- Admins: no deleting products (they are hidden instead); sizes can be removed.
grant select, insert, update on public.products to authenticated;
grant select, insert, update, delete on public.product_sizes to authenticated;

create policy "admins manage products" on public.products for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "admins manage sizes" on public.product_sizes for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Product and its sizes are saved together or not at all. Runs with the caller's rights, so RLS applies.
create function public.save_product(product jsonb, sizes jsonb, creating boolean) returns void
  language plpgsql security invoker set search_path = '' as $$
declare
  p public.products := jsonb_populate_record(null::public.products, product);
begin
  if creating then
    p.sort_order := (select coalesce(max(sort_order), 0) + 1 from public.products);
    p.hidden := false;
    p.updated_at := now();
    insert into public.products select p.*;
  else
    update public.products set
      brand = p.brand, bn_brand = p.bn_brand, name = p.name, bn = p.bn, cat = p.cat, word = p.word,
      hero_word = p.hero_word, collection = p.collection, type = p.type, bg = p.bg, deep = p.deep,
      accent = p.accent, img = p.img, decor = p.decor, scene = p.scene, scene_packs = p.scene_packs,
      scene_ratio = p.scene_ratio, description = p.description, about = p.about, chips = p.chips,
      ing = p.ing, bn_ing = p.bn_ing, bn_how = p.bn_how, image = p.image, pack_image = p.pack_image,
      updated_at = now()
    where id = p.id;
    if not found then
      raise exception 'product not found' using errcode = 'P0002';
    end if;
    delete from public.product_sizes where product_id = p.id;
  end if;

  insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
  select p.id, s.g, s.ml, s.price, coalesce(s.bulk, false), coalesce(s.hot, false), s.image, x.pos
  from jsonb_array_elements(sizes) with ordinality as x (item, pos)
  cross join lateral jsonb_populate_record(null::public.product_sizes, x.item) as s;
end $$;

create function public.reorder_products(ids text[]) returns void
  language sql security invoker set search_path = '' as $$
  update public.products p set sort_order = x.pos, updated_at = now()
  from unnest(ids) with ordinality as x (id, pos) where p.id = x.id
$$;

revoke all on function public.save_product(jsonb, jsonb, boolean), public.reorder_products(text[]) from public, anon;
grant execute on function public.save_product(jsonb, jsonb, boolean), public.reorder_products(text[]) to authenticated;

-- Uploaded product photos: public to view, only admins can add, images only, 2 MB at most.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
create policy "admins upload product images" on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());
