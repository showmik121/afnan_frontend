// Company details. Public reads use the server's client; admin writes use the admin's own, so RLS applies.
import { fail } from './http.js';

const UPLOAD_PATH = '/storage/v1/object/public/site-files/';
const LOGOS = ['/img/bd-govt.png', '/img/bsti.png'];

class Invalid extends Error {}
const check = (ok, message) => { if (!ok) throw new Invalid(message); };

const text = (value, name, max, required = false) => {
  const v = value ?? '';
  check(typeof v === 'string' && v.trim().length <= max, `${name} is too long or not text`);
  check(!required || v.trim(), `${name} is required`);
  return v.trim();
};
const list = (value, name, max) => { check(Array.isArray(value) && value.length <= max, `${name} can have at most ${max} entries`); return value; };
const object = (value) => { check(value && typeof value === 'object' && !Array.isArray(value), 'The details are not valid'); return value; };

// Shipped with the site, or uploaded to this project's bucket.
const file = (value, name, storageUrl, extra = []) => {
  const v = text(value, name, 400);
  const ok = !v || /^\/img\/[\w.-]+$/.test(v) || ([`${storageUrl}${UPLOAD_PATH}`, ...extra].some((start) => v.startsWith(start)) && !/[\s"'<>\\]/.test(v));
  check(ok, `${name} must be an uploaded file`);
  return v;
};

const SECTIONS = {
  company(input) {
    const v = object(input);
    const out = { phone: text(v.phone, 'Phone', 20), whatsapp: text(v.whatsapp, 'WhatsApp', 20), email: text(v.email, 'Email', 200), hours: text(v.hours, 'Office hours', 100), address: text(v.address, 'Address', 200) };
    for (const key of ['phone', 'whatsapp']) check(!out[key] || /^\+?[\d\s-]{6,20}$/.test(out[key]), `${key === 'phone' ? 'Phone' : 'WhatsApp'} must be a number`);
    check(!out.email || /^\S+@\S+\.\S+$/.test(out.email), 'Email is not valid');
    return out;
  },
  about(input) {
    return { facts: list(object(input).facts, 'Facts', 10).map((f) => { check(Array.isArray(f), 'A fact is not valid'); return [text(f[0], 'Fact name', 40, true), text(f[1], 'Fact value', 120, true)]; }) };
  },
  journey(input) {
    return list(input, 'Journey', 12).map((e) => { check(Array.isArray(e), 'A journey entry is not valid'); return [text(e[0], 'Year', 10, true), text(e[1], 'Title', 60, true), text(e[2], 'Description', 300, true)]; });
  },
  founder(input, storageUrl) {
    const v = object(input);
    return {
      name: text(v.name, 'Name', 80, true), role: text(v.role, 'Role', 80), initials: text(v.initials, 'Initials', 4), quote: text(v.quote, 'Quote', 600),
      photo: file(v.photo, 'Photo', storageUrl, ['https://images.unsplash.com/']),
    };
  },
  certs(input, storageUrl) {
    const groups = list(input, 'Certificate groups', 4).map((g) => ({
      group: text(object(g).group, 'Group name', 60, true),
      items: list(g.items, 'A certificate group', 10).map((c) => {
        const id = text(object(c).id, 'Certificate id', 40, true);
        check(/^[a-z0-9-]+$/.test(id), 'Certificate id is not valid');
        check(LOGOS.includes(c.logo), 'Choose a logo');
        return { id, title: text(c.title, 'Certificate title', 80, true), issuer: text(c.issuer, 'Issuer', 120), logo: c.logo, file: file(c.file, 'Certificate file', storageUrl) };
      }),
    }));
    const ids = groups.flatMap((g) => g.items.map((c) => c.id));
    check(new Set(ids).size === ids.length, 'Two certificates have the same id');
    return groups;
  },
};

const dbFailed = (what, error) => {
  console.error(`${what} failed: ${error.code || 'no code'}`);
  return fail(502, 'query_failed', 'Could not reach the database');
};

async function read(db) {
  const { data, error } = await db.from('site_settings').select('key, value');
  if (error) return { error: dbFailed('Reading settings', error) };
  return { settings: Object.fromEntries(data.map((row) => [row.key, row.value])) };
}

export async function publicSettings(db) {
  const { settings, error } = await read(db);
  if (error) return error;
  // Same CDN caching as the product list: a change appears within about a minute.
  return { status: 200, body: { settings }, headers: { 'Netlify-CDN-Cache-Control': 'public, durable, max-age=60, stale-while-revalidate=120', 'Netlify-Vary': 'query=v' } };
}

export async function adminSettings(db) {
  const { settings, error } = await read(db);
  return error || { status: 200, body: { settings } };
}

export async function saveSetting(db, key, body, storageUrl) {
  if (!Object.hasOwn(SECTIONS, key)) return fail(404, 'not_found', 'Not found');
  let value;
  try {
    value = SECTIONS[key](body?.value, storageUrl);
  } catch (err) {
    if (err instanceof Invalid) return fail(400, 'validation_error', err.message, key);
    throw err;
  }
  const { data, error } = await db.from('site_settings').update({ value }).eq('key', key).select('key').maybeSingle();
  if (error) return dbFailed('Saving settings', error);
  if (!data) return fail(404, 'not_found', 'Run the seed migration (0009) first');
  return { status: 200, body: { value } };
}
