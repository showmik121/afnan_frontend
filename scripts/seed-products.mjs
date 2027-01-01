// Writes the seed migration from the bundled catalogue, so nothing is retyped.
// Run once: node scripts/seed-products.mjs   (never regenerate a migration that has been applied)
import { existsSync, writeFileSync } from 'node:fs';
import { PRODUCTS, imgFor, packFor } from '../client/src/data/products.js';

const out = new URL('../supabase/migrations/0007_seed_products.sql', import.meta.url);
if (existsSync(out)) throw new Error('0007_seed_products.sql already exists. Never edit an applied migration.');

const q = (v) => (v == null ? 'null' : typeof v === 'number' || typeof v === 'boolean' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);
const list = (items) => `array[${items.map(q).join(', ')}]::text[]`;
const insert = (table, row) => `insert into public.${table} (${Object.keys(row).join(', ')})\nvalues (${Object.values(row).map((v) => (Array.isArray(v) ? list(v) : q(v))).join(', ')})\non conflict do nothing;`;

const statements = PRODUCTS.flatMap((p, i) => [
  insert('products', {
    id: p.id, brand: p.brand, bn_brand: p.bnBrand, name: p.name, bn: p.bn, cat: p.cat, word: p.word, hero_word: p.heroWord,
    collection: p.collection, type: p.type, bg: p.bg, deep: p.deep, accent: p.accent, img: p.img, decor: p.decor,
    scene: p.scene, scene_packs: !!p.scenePacks, scene_ratio: p.sceneRatio, description: p.desc, about: p.about, chips: p.chips,
    ing: p.ing, bn_ing: p.bnIng, bn_how: p.bnHow, image: imgFor(p), pack_image: packFor(p), sort_order: i + 1,
  }),
  ...p.sizes.map((s, j) => insert('product_sizes', {
    product_id: p.id, g: s.g, ml: s.ml, price: s.price, bulk: !!s.bulk, hot: !!s.hot, image: imgFor(p, s), sort_order: j + 1,
  })),
]);

writeFileSync(out, `-- Generated from client/src/data/products.js. The prices are SAMPLE values: enter the real ones in /admin.\n-- Run after 0006.\n\n${statements.join('\n\n')}\n`);
console.log(`Wrote ${statements.length} statements`);
