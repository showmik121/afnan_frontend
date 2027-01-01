-- Generated from client/src/data/products.js. About, founder, journey and certificates are DEMO data:
-- replace them in /admin. Run after 0008.

insert into public.site_settings (key, value)
values ('company', '{"phone":"","whatsapp":"","email":"","hours":"","address":"Tengra, Sreepur, Gazipur, Bangladesh"}'::jsonb)
on conflict do nothing;

insert into public.site_settings (key, value)
values ('about', '{"facts":[["Established","2018"],["Location","Tengra, Sreepur, Gazipur"],["Business","Manufacturer & marketer"],["Products","Tea, coffee & fruit-drink premix"],["Licence","BSTI approved (demo)"],["Team","40+ people"]]}'::jsonb)
on conflict do nothing;

insert into public.site_settings (key, value)
values ('founder', '{"name":"Md. Affan Rahman","role":"Founder & Managing Director","initials":"AR","photo":"https://images.unsplash.com/photo-1723990720514-65968a7d517b?ixlib=rb-4.1.0&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=800","quote":"We started with one idea: a good cup of tea should not need a kettle, a strainer or half an hour. Every sachet we pack is a promise that the taste will be the same on the first cup and the thousandth."}'::jsonb)
on conflict do nothing;

insert into public.site_settings (key, value)
values ('journey', '[["2018","Founded","Affan Food & Beverage starts packing milk tea in Tengra, Sreepur."],["2020","Kara & Tension","Kara Milk Tea and Tension Kulfi Tea reach local shops and tong stalls."],["2022","Coffee & fruit drinks","Fu Coffee 3 in 1, C Orange and C Mango join the range."],["2024","1 kg packs","Kara and Fu in 1 kg packs for shops, offices and dealers."]]'::jsonb)
on conflict do nothing;

insert into public.site_settings (key, value)
values ('certs', '[{"group":"Government licences","items":[{"id":"trade","title":"Trade Licence","issuer":"Sreepur Upazila / Union Parishad","logo":"/img/bd-govt.png","file":""},{"id":"tin","title":"Company TIN","issuer":"NBR Bangladesh","logo":"/img/bd-govt.png","file":""},{"id":"bin","title":"VAT (BIN)","issuer":"NBR Bangladesh","logo":"/img/bd-govt.png","file":""}]},{"group":"Quality certifications","items":[{"id":"bsti","title":"BSTI Certification","issuer":"Ministry of Industries, BD","logo":"/img/bsti.png","file":""}]}]'::jsonb)
on conflict do nothing;
