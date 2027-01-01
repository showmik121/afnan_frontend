// Product catalogue. Public reads use the server's client; admin writes use the admin's own, so RLS applies.
import { fail } from './http.js';

const CATS = ['tea', 'coffee', 'drink'];
const ID_RE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const COLOUR_RE = /^#[0-9a-fA-F]{6}$/;
const UPLOAD_PATH = '/storage/v1/object/public/product-images/';

// [name in the site, column, max length, required]
const TEXT = [
  ['brand', 'brand', 40, true], ['bnBrand', 'bn_brand', 40], ['name', 'name', 80, true], ['bn', 'bn', 120],
  ['word', 'word', 30], ['heroWord', 'hero_word', 30], ['collection', 'collection', 80], ['type', 'type', 120],
  ['img', 'img', 40], ['decor', 'decor', 20], ['desc', 'description', 400], ['about', 'about', 1500],
  ['ing', 'ing', 1500], ['bnIng', 'bn_ing', 1500], ['bnHow', 'bn_how', 1500],
];

const invalid = (field, message = `${field} is not valid`) => fail(400, 'validation_error', message, field);
const dbFailed = (what, error) => {
  console.error(`${what} failed: ${error.code || 'no code'}`);
  return fail(502, 'query_failed', 'Could not reach the database');
};

// Only pictures shipped with the site or uploaded to this project's bucket.
const isImage = (value, storageUrl) => typeof value === 'string' && value.length <= 300
  && (/^\/img\/[\w.-]+$/.test(value) || (value.startsWith(`${storageUrl}${UPLOAD_PATH}`) && !/[\s"'<>\\]/.test(value)));

const present = (entries) => Object.fromEntries(entries.filter(([, v]) => v !== null && v !== '' && v !== false && v !== undefined));

// Database row -> the shape the site already uses.
function toProduct(row) {
  return {
    ...present([...TEXT.map(([key, column]) => [key, row[column]]), ['scene', row.scene], ['sceneRatio', row.scene_ratio], ['scenePacks', row.scene_packs]]),
    id: row.id, cat: row.cat, bg: row.bg, deep: row.deep, accent: row.accent, chips: row.chips || [],
    image: row.image, packImage: row.pack_image,
    sizes: [...(row.product_sizes || [])].sort((a, b) => a.sort_order - b.sort_order)
      .map((s) => ({ g: s.g, price: s.price, ...present([['ml', s.ml], ['bulk', s.bulk], ['hot', s.hot], ['image', s.image]]) })),
  };
}

const select = (db) => db.from('products').select('*, product_sizes(*)').order('sort_order').order('id');

export async function publicProducts(db) {
  const { data, error } = await select(db).eq('hidden', false);
  if (error) return dbFailed('Listing products', error);
  return {
    status: 200,
    body: { products: data.map(toProduct).filter((p) => p.sizes.length) },
    // Netlify's CDN answers most visits; a price change appears within about a minute.
    headers: { 'Netlify-CDN-Cache-Control': 'public, durable, max-age=60, stale-while-revalidate=120', 'Netlify-Vary': 'query=v' },
  };
}

export async function adminProducts(db) {
  const { data, error } = await select(db);
  if (error) return dbFailed('Listing products', error);
  return { status: 200, body: { products: data.map((row) => ({ ...toProduct(row), hidden: row.hidden })) } };
}

const isInt = (v, max) => Number.isInteger(v) && v > 0 && v <= max;

function readProduct(input, storageUrl) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: invalid('body') };
  if (!ID_RE.test(input.id || '')) return { error: invalid('id', 'Use small letters, numbers and hyphens for the id') };

  const row = { id: input.id };
  for (const [key, column, max, required] of TEXT) {
    const value = input[key] ?? '';
    if (typeof value !== 'string' || value.trim().length > max) return { error: invalid(key) };
    if (required && !value.trim()) return { error: invalid(key, `${key} is required`) };
    row[column] = value.trim() || null;
  }

  if (!CATS.includes(input.cat)) return { error: invalid('cat') };
  row.cat = input.cat;
  for (const key of ['bg', 'deep', 'accent']) {
    if (!COLOUR_RE.test(input[key] || '')) return { error: invalid(key) };
    row[key] = input[key];
  }
  const chips = input.chips ?? [];
  if (!Array.isArray(chips) || chips.length > 6 || chips.some((c) => typeof c !== 'string' || !c.trim() || c.length > 40)) return { error: invalid('chips') };
  row.chips = chips.map((c) => c.trim());

  if (!isImage(input.image, storageUrl)) return { error: invalid('image', 'Upload a product photo') };
  row.image = input.image;
  row.pack_image = input.packImage || input.image;
  if (!isImage(row.pack_image, storageUrl)) return { error: invalid('packImage') };
  if (input.scene && !isImage(input.scene, storageUrl)) return { error: invalid('scene') };
  row.scene = input.scene || null;
  row.scene_packs = input.scenePacks === true;
  if (input.sceneRatio && !/^\d{1,5}\/\d{1,5}$/.test(input.sceneRatio)) return { error: invalid('sceneRatio') };
  row.scene_ratio = input.sceneRatio || null;

  const sizes = input.sizes;
  if (!Array.isArray(sizes) || !sizes.length || sizes.length > 8) return { error: invalid('sizes', 'Add between 1 and 8 sizes') };
  const clean = [];
  for (const s of sizes) {
    if (!s || !isInt(s.g, 100000)) return { error: invalid('sizes', 'Each size needs its weight in grams') };
    if (!isInt(s.price, 1000000)) return { error: invalid('sizes', 'Each size needs a price in whole taka') };
    if (s.ml != null && !isInt(s.ml, 5000)) return { error: invalid('sizes', 'Water must be a whole number of ml') };
    if (!s.bulk && s.ml == null) return { error: invalid('sizes', 'Each sachet size needs its water amount in ml') };
    if (s.image && !isImage(s.image, storageUrl)) return { error: invalid('sizes', 'A size picture is not valid') };
    clean.push({ g: s.g, ml: s.ml ?? null, price: s.price, bulk: s.bulk === true, hot: s.hot === true, image: s.image || null });
  }
  if (new Set(clean.map((s) => s.g)).size !== clean.length) return { error: invalid('sizes', 'Two sizes have the same weight') };
  return { row, sizes: clean };
}

export async function saveProduct(db, body, storageUrl, id) {
  const creating = id === undefined;
  const { row, sizes, error: bad } = readProduct(creating ? body : { ...body, id }, storageUrl);
  if (bad) return bad;
  const { error } = await db.rpc('save_product', { product: row, sizes, creating });
  if (error?.code === '23505') return fail(409, 'duplicate', 'A product with this id already exists', 'id');
  if (error?.code === 'P0002') return fail(404, 'not_found', 'This product no longer exists');
  if (error) return dbFailed('Saving a product', error);
  return { status: creating ? 201 : 200, body: { ok: true } };
}

export async function setHidden(db, id, body) {
  if (typeof body?.hidden !== 'boolean' || Object.keys(body).length !== 1) return invalid('hidden');
  if (body.hidden) {
    // With nothing visible the site would fall back to the bundled catalogue.
    const { count, error } = await db.from('products').select('id', { count: 'exact', head: true }).eq('hidden', false).neq('id', id);
    if (error) return dbFailed('Counting products', error);
    if (!count) return fail(409, 'last_product', 'At least one product must stay visible');
  }
  const { data, error } = await db.from('products').update({ hidden: body.hidden }).eq('id', id).select('id').maybeSingle();
  if (error) return dbFailed('Hiding a product', error);
  if (!data) return fail(404, 'not_found', 'This product no longer exists');
  return { status: 200, body: { ok: true } };
}

export async function reorderProducts(db, body) {
  const ids = body?.ids;
  if (!Array.isArray(ids) || !ids.length || ids.length > 200 || ids.some((id) => typeof id !== 'string' || !ID_RE.test(id)) || new Set(ids).size !== ids.length) return invalid('ids');
  const { error } = await db.rpc('reorder_products', { ids });
  if (error) return dbFailed('Reordering products', error);
  return { status: 200, body: { ok: true } };
}
