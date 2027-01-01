// Writes the seed migration from the bundled details, so nothing is retyped.
// Run once: node scripts/seed-settings.mjs   (never regenerate a migration that has been applied)
import { existsSync, writeFileSync } from 'node:fs';
import { COMPANY, ABOUT, FOUNDER, JOURNEY, CERTS } from '../client/src/data/products.js';

const out = new URL('../supabase/migrations/0009_seed_site_settings.sql', import.meta.url);
if (existsSync(out)) throw new Error('0009_seed_site_settings.sql already exists. Never edit an applied migration.');

// "[Phone number]" style placeholders are stored as empty, so the site hides them.
const real = (v) => (/^\[.*\]$/.test(v) ? '' : v);
const company = Object.fromEntries(['phone', 'whatsapp', 'email', 'hours', 'address'].map((k) => [k, real(COMPANY[k])]));
const rows = { company, about: ABOUT, founder: FOUNDER, journey: JOURNEY, certs: CERTS };

const sql = Object.entries(rows).map(([key, value]) =>
  `insert into public.site_settings (key, value)\nvalues ('${key}', '${JSON.stringify(value).replace(/'/g, "''")}'::jsonb)\non conflict do nothing;`);
writeFileSync(out, `-- Generated from client/src/data/products.js. About, founder, journey and certificates are DEMO data:\n-- replace them in /admin. Run after 0008.\n\n${sql.join('\n\n')}\n`);
console.log(`Wrote ${sql.length} rows`);
