-- Generated from client/src/data/products.js. The prices are SAMPLE values: enter the real ones in /admin.
-- Run after 0006.

insert into public.products (id, brand, bn_brand, name, bn, cat, word, hero_word, collection, type, bg, deep, accent, img, decor, scene, scene_packs, scene_ratio, description, about, chips, ing, bn_ing, bn_how, image, pack_image, sort_order)
values ('tension', 'Tension', 'টেনশন', 'Tension Kulfi Tea', 'টেনশন কুলফি টি প্রিমিক্স', 'tea', 'TENSION', 'Kulfi', 'Kulfi tea collection', 'Kulfi-flavoured milk tea premix', '#FBF3EE', '#1E5B2A', '#2E8B3A', 'tension', 'tea', '/img/scene-tension-2.webp', true, '864/1152', 'The taste of kulfi in a hot cup of tea. Rich, creamy and refreshing, with a hint of cardamom.', 'Tension brings the taste of kulfi into a cup of milk tea. Full-cream milk powder gives it body, instant tea gives it strength and cardamom gives it the classic kulfi aroma. Every sachet makes one cup with just water.', array['Full-cream milk', 'Instant tea', 'Cardamom']::text[], 'Sugar, full-cream milk powder, skimmed milk powder, non-dairy creamer, instant tea powder, cardamom extract powder.', 'চিনি, ফুল ক্রিম মিল্ক পাউডার, স্কিম মিল্ক পাউডার, নন ডেইরি ক্রিমার, ইন্সট্যান্ট টি পাউডার এবং এলাচ এক্সট্র্যাক্ট পাউডার।', 'টেনশন কুলফি টি প্রিমিক্স একটি কাপে ঢালুন, ১২ গ্রামের সাথে ৮০ মিলি পানি, ১৪ গ্রামের সাথে ৯০ মিলি পানি এবং ২০ গ্রামের সাথে ১৫০ মিলি পানি যোগ করে ভালোভাবে নাড়ুন এবং পান করুন।', '/img/tension-20.webp', '/img/tension.webp', 1)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('tension', 12, 80, 10, false, false, '/img/tension-12.webp', 1)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('tension', 14, 90, 12, false, false, '/img/tension-14.webp', 2)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('tension', 20, 150, 15, false, false, '/img/tension-20.webp', 3)
on conflict do nothing;

insert into public.products (id, brand, bn_brand, name, bn, cat, word, hero_word, collection, type, bg, deep, accent, img, decor, scene, scene_packs, scene_ratio, description, about, chips, ing, bn_ing, bn_how, image, pack_image, sort_order)
values ('kara', 'KARA', 'কড়া', 'Kara Milk Tea', 'কড়া মিল্ক টি প্রিমিক্স', 'tea', 'KARA', 'Milk tea', 'Milk tea collection', 'Milk tea premix', '#ECEAE4', '#2B2F33', '#6B6F73', 'kara', 'milk', '/img/scene-kara.webp', true, '864/1152', 'Strong, milky, tong-stall style tea. The cup that starts every Bangladeshi morning.', 'Kara is everyday milk tea, made strong and creamy the way it is served at the tong stall. It comes in single-cup sachets for home and office, and in a 1 kg pack for shops and tea stalls.', array['Skimmed milk', 'Instant tea', 'Creamy']::text[], 'Sugar, non-dairy creamer, skimmed milk powder, instant tea powder.', 'চিনি, নন ডেইরি ক্রিমার, স্কিমড মিল্ক পাউডার, ইন্সট্যান্ট টি।', 'কড়া মিল্ক টি প্রিমিক্স একটি কাপে ঢালুন, ১২ গ্রামের সাথে ৮০ মিলি পানি, ১৪ গ্রামের সাথে ৯০ মিলি পানি এবং ২০ গ্রামের সাথে ১৫০ মিলি পানি যোগ করে ভালোভাবে নাড়ুন এবং পান করুন।', '/img/kara-20.webp', '/img/kara.webp', 2)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('kara', 12, 80, 10, false, false, '/img/kara-12.webp', 1)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('kara', 14, 90, 12, false, false, '/img/kara-14.webp', 2)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('kara', 20, 150, 15, false, false, '/img/kara-20.webp', 3)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('kara', 1000, null, 650, true, false, '/img/kara-1kg.webp', 4)
on conflict do nothing;

insert into public.products (id, brand, bn_brand, name, bn, cat, word, hero_word, collection, type, bg, deep, accent, img, decor, scene, scene_packs, scene_ratio, description, about, chips, ing, bn_ing, bn_how, image, pack_image, sort_order)
values ('fu', 'FU', 'ফু', 'Fu Coffee 3 in 1', 'ফু কফি প্রিমিক্স', 'coffee', 'COFFEE', 'Coffee', 'Coffee collection', '3-in-1 coffee premix', '#F3D9D3', '#8E1520', '#C3242F', 'fu', 'coffee', '/img/scene-fu.webp', true, '864/1152', 'Coffee, creamer and sugar, perfectly balanced. “Three in one”, ready in seconds.', 'Fu is a 3-in-1 coffee: instant coffee, creamer and sugar mixed in the right balance, so every cup tastes the same. As the pack says, একের ভিতরে তিন. Available in sachets and a 1 kg pack.', array['Instant coffee', 'Creamer', '3 in 1']::text[], 'Sugar, non-dairy creamer, instant coffee.', 'চিনি, নন-ডেইরি ক্রিমার ও ইন্সট্যান্ট কফি।', 'ফু কফি ৩ ইন ১ একটি কাপে ঢালুন, ১২ গ্রামের সাথে ৮০ মিলি পানি, ১৪ গ্রামের সাথে ৯০ মিলি পানি এবং ২০ গ্রামের সাথে ১৫০ মিলি পানি যোগ করে ভালোভাবে নাড়ুন এবং পান করুন।', '/img/fu-20.webp', '/img/fu.webp', 3)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('fu', 12, 80, 12, false, false, '/img/fu-12.webp', 1)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('fu', 14, 90, 14, false, false, '/img/fu-14.webp', 2)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('fu', 20, 150, 18, false, false, '/img/fu-20.webp', 3)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('fu', 1000, null, 850, true, false, '/img/fu-1kg.webp', 4)
on conflict do nothing;

insert into public.products (id, brand, bn_brand, name, bn, cat, word, hero_word, collection, type, bg, deep, accent, img, decor, scene, scene_packs, scene_ratio, description, about, chips, ing, bn_ing, bn_how, image, pack_image, sort_order)
values ('c-orange', 'C', 'সি', 'C Orange Drink', 'সি প্রিমিক্স পাউডার · অরেঞ্জ', 'drink', 'ORANGE', 'Orange', 'Flavoured drinks', 'Orange-flavoured drink powder', '#FFE2BF', '#A44A00', '#F28C1C', 'c-orange', 'orange', '/img/scene-c-orange.webp', true, '864/1152', 'A bright orange drink with chia seeds and isabgol. Stir into warm water and refresh.', 'C Orange is a fruit drink powder with chia seeds and isabgol (psyllium husk), plus ascorbic acid (vitamin C). One 10 g sachet makes a 200 ml cup with hot water.', array['Chia seeds', 'Isabgol', 'Vitamin C']::text[], 'Sugar, citric acid, ascorbic acid, non-dairy creamer, sodium citrate, silicon dioxide, isabgol, chia seeds, permitted orange-red colour, permitted clouding agent, permitted orange flavour and permitted stabiliser.', 'চিনি, সাইট্রিক এসিড, এসকরবিক এসিড, নন ডেইরি ক্রিমার, সোডিয়াম সাইট্রেট, সিলিকন ডাই অক্সাইড, ইসবগুল, চিয়া সীড, অনুমোদিত অরেঞ্জ রেড কালার, অনুমোদিত ক্লাউডি এজেন্ট, অনুমোদিত অরেঞ্জ ফ্লেভার এবং অনুমোদিত স্ট্যাবিলাইজার।', 'সি টি প্রিমিক্স পাউডার অরেঞ্জ ফ্লেভার একটি কাপে ঢালুন, ২০০ মিলি গরম পানির সাথে মিশিয়ে ভালভাবে নাড়ুন এবং পান করুন।', '/img/c-orange.webp', '/img/c-orange.webp', 4)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('c-orange', 10, 200, 10, false, true, '/img/c-orange.webp', 1)
on conflict do nothing;

insert into public.products (id, brand, bn_brand, name, bn, cat, word, hero_word, collection, type, bg, deep, accent, img, decor, scene, scene_packs, scene_ratio, description, about, chips, ing, bn_ing, bn_how, image, pack_image, sort_order)
values ('c-mango', 'C', 'সি', 'C Mango Drink', 'সি প্রিমিক্স পাউডার · ম্যাঙ্গো', 'drink', 'MANGO', 'Mango', 'Flavoured drinks', 'Mango-flavoured drink powder', '#FFEDB0', '#7A5000', '#F2B705', 'c-mango', 'mango', '/img/scene-c-mango.webp', true, '864/1152', 'Sweet mango flavour with chia seeds and isabgol, ready in one stir.', 'C Mango is a sweet mango drink powder with chia seeds and isabgol (psyllium husk), plus ascorbic acid (vitamin C). One 10 g sachet makes a 200 ml cup with hot water.', array['Chia seeds', 'Isabgol', 'Vitamin C']::text[], 'Sugar, citric acid, ascorbic acid, non-dairy creamer, sodium citrate, silicon dioxide, isabgol, chia seeds, permitted orange-red colour, permitted clouding agent, permitted mango flavour and permitted stabiliser.', 'চিনি, সাইট্রিক এসিড, এসকরবিক এসিড, নন ডেইরি ক্রিমার, সোডিয়াম সাইট্রেট, সিলিকন ডাই অক্সাইড, ইসবগুল, চিয়া সীড, অনুমোদিত অরেঞ্জ রেড কালার, অনুমোদিত ক্লাউডি এজেন্ট, অনুমোদিত ম্যাঙ্গো ফ্লেভার এবং অনুমোদিত স্ট্যাবিলাইজার।', 'সি টি প্রিমিক্স পাউডার ম্যাঙ্গো ফ্লেভার একটি কাপে ঢালুন, ২০০ মিলি গরম পানির সাথে মিশিয়ে ভালভাবে নাড়ুন এবং পান করুন।', '/img/c-mango.webp', '/img/c-mango.webp', 5)
on conflict do nothing;

insert into public.product_sizes (product_id, g, ml, price, bulk, hot, image, sort_order)
values ('c-mango', 10, 200, 10, false, true, '/img/c-mango.webp', 1)
on conflict do nothing;
